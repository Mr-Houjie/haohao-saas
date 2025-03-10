import { message } from 'ant-design-vue';
import axios from 'axios';

export const baseURL = 'http://192.168.110.30:8000/api';

const service = axios.create({
    baseURL,
    timeout: 10000,
});

const pendingRequests = new Map();

service.interceptors.request.use(
    (config) => {
        const requestKey = `${config.url}&${config.method}`;

        if (pendingRequests.has(requestKey)) {
            const { controller } = pendingRequests.get(requestKey);
            controller.abort();
            pendingRequests.delete(requestKey);
        }

        const currentController = new AbortController();
        config.signal = currentController.signal;

        pendingRequests.set(requestKey, {
            controller: currentController
        });

        const needToken = config.withToken !== false;

        if (needToken) {
            const token = localStorage.getItem('token');
            if (token) {
                config.headers['Authorization'] = `Bearer ${token}`;
            }
        }

        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

service.interceptors.response.use(
    (response) => {
        const requestKey = `${response.config.url}&${response.config.method}`;
        pendingRequests.delete(requestKey);
        return response.data;
    },
    async (error) => {
        if (error.response) {
            const { config, response } = error;
            const requestKey = `${config.url}&${config.method}`;
            pendingRequests.delete(requestKey);

            if (response.status === 401 && !config._retry) {
                if (!isRefreshing) {
                    isRefreshing = true;
                    try {
                        const newToken = await refreshToken();
                        config._retry = true;
                        config.headers['Authorization'] = `Bearer ${newToken}`;
                        return service(config);
                    } catch (refreshError) {
                        localStorage.removeItem('token');
                        window.location.href = '/login';
                        return Promise.reject(refreshError);
                    } finally {
                        isRefreshing = false;
                    }
                } else {
                    return new Promise((resolve) => {
                        addRequestToQueue((newToken) => {
                            config._retry = true;
                            config.headers['Authorization'] = `Bearer ${newToken}`;
                            resolve(service(config));
                        });
                    });
                }
            }
            if (response && response.data && response.data.msg) {
                message.error(response.data.msg);
            }
        } else if (error.name === 'AbortError') {
            return Promise.reject(new Error('请求已被取消'));
        }
        return Promise.reject(error);
    }
);

let isRefreshing = false;
const requestsQueue = [];

function addRequestToQueue(callback) {
    requestsQueue.push(callback);
}

function executeQueuedRequests(newToken) {
    while (requestsQueue.length) {
        const callback = requestsQueue.shift();
        callback(newToken);
    }
}

async function refreshToken() {
    const refreshToken = localStorage.getItem('refreshToken');

    if (!refreshToken) {
        throw new Error('没有可用的刷新令牌');
    }

    try {
        const { data } = await axios({
            method: 'post',
            url: '/refresh_token/',
            baseURL: service.defaults.baseURL,
            data: { refresh: refreshToken }
        });

        const { access } = data.data;
        localStorage.setItem('token', access);
        executeQueuedRequests(access);
        return access;
    } catch (error) {
        localStorage.removeItem('token');
        localStorage.removeItem('refreshToken');
        throw error;
    }
}

export default service;

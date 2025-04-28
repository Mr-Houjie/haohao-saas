import { message } from 'ant-design-vue';
import axios from 'axios';
import { API_BASE_URL } from '@/config';
import { authStorage, commonUsersStorage } from '@/utils/storage';

const service = axios.create({
    baseURL: API_BASE_URL,
    timeout: 10000,
});

// 移除 pendingRequests 相关逻辑
service.interceptors.request.use(
    (config) => {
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
        return response.data;
    },
    async (error) => {
        if (error.response) {
            const { config, response } = error;

            if (response.status === 401 && !config._retry) {
                if (!isRefreshing) {
                    isRefreshing = true;
                    try {
                        const newToken = await refreshToken();
                        config._retry = true;
                        config.headers['Authorization'] = `Bearer ${newToken}`;
                        return service(config);
                    } catch (refreshError) {
                        authStorage.clear();
                        commonUsersStorage.clear();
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
            url: '/refresh/token/',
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

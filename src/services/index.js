import request from '@/utils/request';
import { API_BASE_URL } from '@/config';

export const accountApi = {
    login: async (payload) => {
        const response = await request.post('/login/', payload, { withToken: false }).catch(() => {}); 
        if (response && response.code === 0) {
            const { access, refresh } = response.data;
            localStorage.setItem('token', access);
            localStorage.setItem('refreshToken', refresh);
        }
        return response;
    },
    logout: () => {
        localStorage.removeItem('token');
        localStorage.removeItem('refreshToken');
    },
    list: async (payload) => {
        return await request.get('/accounts/', { params: payload }).catch(() => {});
    },
    create: async (payload) => {
        return await request.post('/accounts/', payload).catch(() => {});
    },
    get: async (id = 'me') => {
        return await request.get(`/accounts/${id}/`).catch(() => {});
    },
    manage: async (id, payload) => {
        return await request.patch(`/accounts/manage/${id}/`, payload).catch(() => {});
    },
    editor: async (payload) => {
        return await request.patch(`/accounts/me/`, payload).catch(() => {});
    }
}

export const clientsApi = {
    list: async (payload) => {
        return await request.get('/clients/', payload).catch(() => {});
    },
    get: async (id) => {
        return await request.get(`/clients/${id}/`).catch(() => {});
    },
    create: async (payload) => {
        const response = await request.post('/clients/', payload).catch(() => {});
        return response.data;
    },
    update: async (id, payload) => {
        const response = await request.put(`/clients/${id}/`, payload).catch(() => {});
        return response.data;
    }
}

export const uploadUrl = `${API_BASE_URL}/upload/`;
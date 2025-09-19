import request from '@/utils/request';
import { API_BASE_URL } from '@/config';
import { authStorage, authedUsersStorage, commonUsersStorage } from '@/utils/storage';

export const accountApi = {
    login: async (payload, type = 'normal') => {
        const response = await request.post('/login/', payload, { withToken: false }).catch(() => {}); 
        if (response && response.code === 0 && type === 'normal') {
            const { access, refresh, user } = response.data;
            authStorage.save(access, refresh, user.id);
        }
        return response;
    },
    logout: () => {
        authedUsersStorage.remove(authStorage.getUserId());
        authStorage.clear();
        commonUsersStorage.clear();
    },
    signup: async (payload) => {
        return request.post('/signup/', payload).catch(() => {});
    },
    list: async (payload) => {
        return request.get('/accounts/', { params: payload }).catch(() => {});
    },
    create: async (payload) => {
        return request.post('/accounts/', payload).catch(() => {});
    },
    get: async (id = 'me') => {
        return request.get(`/accounts/${id}/`).catch(() => {});
    },
    manage: async (id, payload) => {
        return request.patch(`/accounts/manage/${id}/`, payload).catch(() => {});
    },
    update: async (payload) => {
        return request.patch(`/accounts/me/`, payload).catch(() => {});
    },
    search: async (payload) => {
        return request.get('/accounts/search/', { params: payload }).catch(() => {});
    },
    matchs: async (payload) => {
        return request.post(`/accounts/matchs/`, payload).catch(() => {});
    },
    resetPassword: async (payload) => {
        return request.post('/accounts/reset_password/', payload).catch(() => {});
    },
    favorites: {
        list: async (payload) => {
            return request.get('/my/favorites/', { params: payload }).catch(() => {});
        },
        update: async (payload) => {
            return request.post('/my/favorites/', payload).catch(() => {});
        },
    }
}

export const clientsApi = {
    list: async (payload) => {
        return request.get('/clients/', { params: payload }).catch(() => {});
    },
    detail: async (id) => {
        return request.get(`/clients/${id}/`).catch(() => {});
    },
    create: async (payload) => {
        return request.post('/clients/', payload).catch(() => {});
    },
    batchCreate: async (payload) => {
        return request.post('/clients/batch_create/', payload).catch(() => {});
    },
    update: async (id, payload) => {
        return request.put(`/clients/${id}/`, payload).catch(() => {});
    },
    requirements: async (payload) => {
        return request.post(`/client/requirements/`, payload).catch(() => {});
    },
    search: async (payload) => {
        return request.get(`/clients/search/`, { params: payload }).catch(() => {});
    },
    counter: async () => {
        return request.get(`/clients/counter/`).catch(() => {});
    },
    // 转公客
    release: async (payload) => {
        return request.post(`/clients/release/`, payload).catch(() => {});
    },
    filter:  async (page, payload) => {
        return request.post(`/clients/filter/?page=${page}`, payload).catch(() => {});
    },
    tracking: {
        list: async (payload) => {
            return request.get(`/client/trackings/`, { params: payload }).catch(() => {});
        },
        create: async (payload) => {
            return request.post(`/client/trackings/`, payload).catch(() => {});
        },
    },
    assign: async (payload) => {
        return request.post(`/clients/assign/`, payload).catch(() => {});
    },
    duplicate: async (payload) => {
        return request.post(`/clients/duplicate/`, payload).catch(() => {});
    }
}

export const housesApi = {
    list: async (payload) => {
        return request.get('/houses/', { params: payload }).catch(() => {});
    },
    detail: async (id) => {
        return request.get(`/houses/${id}/`).catch(() => {});
    },
    search: async (payload) => {
        return request.get(`/houses/search/`, { params: payload }).catch(() => {});
    },
    create: async (payload) => {
        return request.post('/houses/', payload).catch(() => {});
    },
    update: async (id, payload) => {
        return request.put(`/houses/${id}/`, payload).catch(() => {});
    },
    pubAction: async (id, payload) => {
        return request.post(`/houses/${id}/pub_action/`, payload).catch(() => {});
    },
    filter:  async (page, payload) => {
        return request.post(`/houses/filter/?page=${page}`, payload).catch(() => {});
    },
    counter: async () => {
        return request.get(`/houses/counter/`).catch(() => {});
    },
    contacts: {
        create: async (payload) => {
            return request.post(`/house/contacts/`, payload).catch(() => {});
        },
        update: async (id, payload) => {
            return request.patch(`/house/contacts/${id}/`, payload).catch(() => {});
        },
        delete: async (id) => {
            return request.delete(`/house/contacts/${id}/`).catch(() => {});
        }
    },
    key: {
        get: async (id) => {
            return request.get(`/house/key/${id}/`).catch(() => {});
        },
        create: async (payload) => {
            return request.post(`/house/key/`, payload).catch(() => {});
        },
        update: async (id, payload) => {
            return request.patch(`/house/key/${id}/`, payload).catch(() => {});
        },
        audit: async (id) => {
            return request.post(`/house/key/${id}/audit/`).catch(() => {});
        },
    },
    inspection: {
        create: async (payload) => {
            return request.post(`/house/inspection/`, payload).catch(() => {});
        },
        audit: async (id) => {
            return request.post(`/house/inspection/${id}/audit/`).catch(() => {});
        },
        delete: async (id) => {
            return request.delete(`/house/inspection/${id}/`).catch(() => {});
        }
    },
    tracking: {
        list: async (payload) => {
            return request.get(`/house/trackings/`, { params: payload }).catch(() => {});
        },
        create: async (payload) => {
            return request.post(`/house/trackings/`, payload).catch(() => {});
        },
    },
    attachments: {
        append: async (id, payload) => {
            return request.patch(`/house/attachments/${id}/`, payload).catch(() => {});
        },
        delete: async (id, payload) => {
            return request.delete(`/house/attachments/${id}/`, {
                data: payload
            }).catch(() => {});
        },
        transfer: async (id, payload) => {
            return request.post(`/house/attachments/${id}/transfer/`, payload).catch(() => {});
        },
        cover: async (id, payload) => {
            return request.post(`/house/attachments/${id}/cover/`, payload).catch(() => {});
        },
        uploadSign: async (id) => {
            return request.post(`/house/attachments/${id}/upload_sign/`).catch(() => {});
        },
        addBySignature: async (payload) => {
            return request.post('/house/attachments/add_by_signature/', payload).catch(() => {});
        },
        verifySignature: async (payload) => {
            return request.post('/house/attachments/verify_signature/', payload).catch(() => {});
        },
        sort: async (id, payload) => {
            return request.post(`/house/attachments/${id}/sort/`, payload).catch(() => {});
        },
    }
}

export const uploadUrl = `${API_BASE_URL}/upload/`;

export const proxyApi = {
    xiaoquSearch: async (payload) => {
        return request.get(`/proxy/xiaoqu/search`, { params: payload }).catch(() => {});
    },
    housePreview: async (payload) => {
        return request.post(`/proxy/house/preview`, payload).catch(() => {});
    },
    miniAppQrCode: async (payload) => {
        return request.post(`/proxy/qrcode`, payload).catch(() => {});
    }
}

export const tagsApi = {
    list: async (payload) => {
        return request.get(`/tags/`, { params: payload }).catch(() => {});
    },
    create: async (payload) => {
        return request.post(`/tags/`, payload).catch(() => {});
    },
    update: async (id, payload) => {
        return request.patch(`/tags/${id}/`, payload).catch(() => {});
    }
}

export const dashboardApi = {
    index: async () => {
        return request.get(`/dashboard/index/`).catch(() => {});
    },
    performance: async (payload) => {
        return request.get(`/dashboard/performance/`, { params: payload }).catch(() => {});
    },
    performanceDetail: async (payload) => {
        return request.get(`/dashboard/performance_detail/`, { params: payload }).catch(() => {});
    },
    news: async () => {
        return request.get(`/dashboard/news/`).catch(() => {});
    },
}

export const callsApi = {
    create: async (payload) => {
        return request.post(`/calls/`, payload).catch(() => {});
    }
}

export const notificationsApi = {
    unreadCount: async () => {
        return request.get(`/notifications/unread_count/`).catch(() => {});
    },
    list: async (payload) => {
        return request.get(`/notifications/`, { params: payload }).catch(() => {});
    },
    markRead: async (id, payload) => {
        return request.put(`/notifications/${id}/`, payload).catch(() => {});
    },
    markReadAll: async () => {
        return request.post(`/notifications/mark_all_read/`).catch(() => {});
    },
}

export const wechatApi = {
    loginQrCode: async () => {
        return request.get(`/wechat/login_qrcode/`).catch(() => {});
    },
    loginStatus: async (payload) => {
        return request.post(`/wechat/login_status/`, payload).catch(() => {});
    },
}
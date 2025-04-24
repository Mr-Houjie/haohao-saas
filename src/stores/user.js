import { ref } from 'vue'
import { defineStore } from 'pinia'
import { accountApi } from '@/services'
import { message } from 'ant-design-vue'
import { ROLE_NAMES } from '@/config'
import { authedUsersStorage } from '@/utils/storage'

export const useUserStore = defineStore('user', () => {
    const user = ref(null)

    let fetchPromise = null

    const _getUserInfo = async () => {
        if (user.value) return user.value
        
        if (fetchPromise) {
            return fetchPromise
        }

        fetchPromise = accountApi.get().then(response => {
            if (response?.code === 0) {
                const { role } = response.data
                user.value = {
                    ...response.data,
                    isAdmin: role === 'super' || role === 'admin',
                    roleName: ROLE_NAMES[role],
                    token: localStorage.getItem('token')
                }
                authedUsersStorage.setUserInfo(response.data)
                return user.value
            }
            message.error('获取用户信息失败')
        }).catch(() => {
            message.error('获取用户信息失败')
        }).finally(() => {
            fetchPromise = null
        })

        return fetchPromise
    }

    const clearUser = () => {
        user.value = null
    }

    const setUserInfo = (payload) => {
        user.value = {
            ...user.value,
            ...payload
        }
    }

    const getUser = async () => {
        if (!user.value) {
            await _getUserInfo()
        }
        return user.value
    }

    const hasPermission = async (permission) => {
        if (!user.value) {
            await _getUserInfo()
        }
        if (user.value?.isAdmin) return true
        return user.value?.permissions?.includes(permission)
    }

    _getUserInfo().catch(err => console.error('初始化用户信息失败:', err))

    return {
        user,
        getUser,
        setUserInfo,
        clearUser,
        hasPermission
    }
})
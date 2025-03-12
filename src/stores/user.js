import { ref } from 'vue'
import { defineStore } from 'pinia'
import { accountApi } from '@/services'
import { message } from 'ant-design-vue'

export const useUserStore = defineStore('user', () => {
    const user = ref(null)
    const isLoading = ref(false)

    const getUserInfo = async () => {
        if (user.value) return user.value

        isLoading.value = true

        try {
            const response = await accountApi.get()
            if (response?.code === 0) {
                const { role } = response.data
                user.value = {
                    ...response.data,
                    isAdmin: role === 'super' || role === 'admin',
                    token: localStorage.getItem('token')
                }
                return user.value
            }
            message.error('获取用户信息失败')
        } catch {
            message.error('获取用户信息失败')
        } finally {
            isLoading.value = false
        }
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

    getUserInfo().catch(err => console.error('初始化用户信息失败:', err))

    return {
        user,
        isLoading,
        getUserInfo,
        setUserInfo,
        clearUser
    }
})
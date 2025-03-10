import { ref } from 'vue'
import { defineStore } from 'pinia'
import { accountApi } from '@/services'

export const useUserStore = defineStore('user', () => {
    const user = ref(null)
    const isLoading = ref(false)
    const error = ref(null)

    const getUserInfo = async () => {
        if (user.value) return user.value

        isLoading.value = true
        error.value = null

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
            throw new Error(response?.message || '获取用户信息失败')
        } catch (err) {
            error.value = err.message
            throw err
        } finally {
            isLoading.value = false
        }
    }

    const clearUser = () => {
        user.value = null
        error.value = null
    }

    getUserInfo().catch(err => console.error('初始化用户信息失败:', err))

    return {
        user,
        isLoading,
        error,
        getUserInfo,
        clearUser
    }
})
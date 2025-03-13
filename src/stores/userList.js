import { defineStore } from 'pinia'
import { ref } from 'vue'
import { accountApi } from '@/services'

export const useUserListStore = defineStore('userList', () => {
  const users = ref([])
  const loading = ref(false)
  let searchPromise = null

  const searchUsers = async (search = '') => {
    if (search) {
      const res = await accountApi.search({ search })
      return res?.code === 0 ? res.data.results : []
    }

    if (users.value.length > 0) {
      return users.value
    }

    if (loading.value && searchPromise) {
      return searchPromise
    }

    loading.value = true
    searchPromise = accountApi.search().then(res => {
      if (res?.code === 0) {
        users.value = res.data.results
        return users.value
      }
      return []
    }).finally(() => {
      loading.value = false
      searchPromise = null
    })

    return searchPromise
  }

  return {
    users,
    loading,
    searchUsers
  }
})
import { defineStore } from 'pinia'
import { ref, onMounted, onUnmounted } from 'vue'
import { notificationsApi } from '@/services'

export const useNotificationStore = defineStore('notification', () => {
  // 未读消息数量
  const unreadCount = ref(0)
  const unreadCountGroups = ref({})
  // 定时器ID
  let pollingTimer = null
  // 轮询间隔（毫秒）
  const pollingInterval = 10000 // 默认10s

  // 获取未读消息数量
  const fetchUnreadCount = async () => {
    try {
      const response = await notificationsApi.unreadCount()
      if (response?.code === 0) {
        unreadCount.value = response.data.total_count || 0
        unreadCountGroups.value = response.data.type_counts || {}
      }
    } catch (error) {
      console.error('获取未读消息数量失败:', error)
    }
  }

  // 开始轮询
  const startPolling = () => {
    stopPolling()
    fetchUnreadCount()
    pollingTimer = setInterval(() => {
      fetchUnreadCount()
    }, pollingInterval)
  }

  const stopPolling = () => {
    if (pollingTimer) {
      clearInterval(pollingTimer)
      pollingTimer = null
    }
  }

  onMounted(() => {
    startPolling()
  })

  onUnmounted(() => {
    stopPolling()
  })

  return {
    unreadCount,
    unreadCountGroups,
    startPolling,
    stopPolling,
    update: fetchUnreadCount
  }
})
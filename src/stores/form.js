import { ref } from 'vue'
import { defineStore } from 'pinia'

export const useClientFormStore = defineStore('clientForm', () => {
  const isOpen = ref(false)
  const payload = ref({})
  
  function show(payload = {}) {
    isOpen.value = true
    payload.value = {
      ...payload
    }
  }

  function close() {
    isOpen.value = false
  }

  return { isOpen, payload, show, close }
})

export const useHouseFormStore = defineStore('houseForm', () => {
  const isOpen = ref(false)
  const payload = ref({})
  
  function show(payload = {}) {
    isOpen.value = true
    payload.value = {
      ...payload
    }
  }

  function close() {
    isOpen.value = false
  }

  return { isOpen, payload, show, close }
})


import { ref } from 'vue'
import { defineStore } from 'pinia'
import mitt from 'mitt'

export const useClientFormStore = defineStore('clientForm', () => {
  const isOpen = ref(false)
  const payload = ref(null)
  const emitter = mitt()
  
  function show(data) {
    isOpen.value = true
    payload.value = data ? {
      ...data
    } : null
  }

  function close() {
    isOpen.value = false
    payload.value = null
  }
  
  return { 
    isOpen, 
    payload, 
    show, 
    close,
    on: emitter.on,
    emit: emitter.emit,
    off: emitter.off
  }
})

export const useHouseFormStore = defineStore('houseForm', () => {
  const isOpen = ref(false)
  const payload = ref(null)
  const emitter = mitt()
  
  function show(data) {
    isOpen.value = true
    payload.value = data ? {
      ...data
    } : null
  }

  function close() {
    isOpen.value = false
    payload.value = null
  }
  
  return { 
    isOpen, 
    payload, 
    show, 
    close,
    on: emitter.on,
    emit: emitter.emit,
    off: emitter.off
  }
})

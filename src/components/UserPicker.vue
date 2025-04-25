<template>
  <a-select
    v-model:value="selectedUser"
    :loading="loading"
    show-search
    :placeholder="placeholder"
    :filter-option="false"
    :options="options"
    @search="handleSearch"
    @change="handleChange"
    :disabled="disabled"
    allowClear
    :mode="multiple ? 'multiple' : ''"
    :max-tag-count="1"
  >
    <template #option="{ label, avatar }">
      <div class="flex items-center gap-2">
        <div class="w-6 h-6 rounded-full overflow-hidden">
          <img :src="avatar || DEFAULT_AVATAR_URL" class="w-full h-full object-cover" />
        </div>
        <span>{{ label }}</span>
      </div>
    </template>
  </a-select>
</template>

<script setup>
import { ref, watch, onMounted } from 'vue'
import { DEFAULT_AVATAR_URL } from '@/config'
import { debounce } from '@/utils/helper'
import { useUserListStore } from '@/stores/userList'

const props = defineProps({
  modelValue: {
    type: [String, Number, Array],
    default: undefined
  },
  placeholder: {
    type: String,
    default: '请选择用户'
  },
  defaultUser: {
    type: Object,
    default: null
  },
  disabled: {
    type: Boolean,
    default: false
  },
  multiple: {
    type: Boolean,
    default: false
  },
  maxTagCount: {
    type: Number,
    default: null
  }
})

const emit = defineEmits(['update:modelValue', 'change'])
const userListStore = useUserListStore()

const loading = ref(false)
const options = ref([])
const selectedUser = ref(props.modelValue)

const handleSearch = debounce(async (value = '') => {
  loading.value = true
  try {
    const users = await userListStore.searchUsers(value)
    options.value = users.map(user => ({
      label: user.name,
      value: user.id,
      avatar: user.avatar
    }))
  } finally {
    loading.value = false
  }
}, 300)

onMounted(async () => {
  if (props.defaultUser) {
    if (Array.isArray(props.defaultUser)) {
      options.value = props.defaultUser.map(item => {
        return {
          label: item.name,
          value: item.id,
          avatar: item.avatar
        }
      })
    } else {
      options.value = [{
        label: props.defaultUser.name,
        value: props.defaultUser.id,
        avatar: props.defaultUser.avatar
      }]
    }
  }
  handleSearch()
})

watch(() => props.modelValue, (val) => {
  console.log('model value', val)
  selectedUser.value = val
})

watch(() => props.defaultUser, (user) => {
  if (!user) return
  if (Array.isArray(user)) {
    const list = [...options.value]
    user.forEach(item => {
      const findIndex = list.findIndex(sub => sub.value === item.id)
      if (findIndex === -1) {
        list.push({
          label: item.name,
          value: item.id,
          avatar: item.avatar
        })
      }
    })
    options.value = list
    return
  }
  const findIndex = options.value.findIndex(item => item.value === user.id)
  if (findIndex === -1) {
    options.value.push({
      label: user.name,
      value: user.id,
      avatar: user.avatar
    })
  }
})

const handleChange = (value, option) => {
  emit('update:modelValue', value)
  emit('change', value, option)
}
</script>
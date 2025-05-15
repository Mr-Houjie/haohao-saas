<template>
  <a-select
    v-model:value="selectedUser"
    :loading="loading"
    show-search
    :placeholder="placeholder"
    :filter-option="false"
    @search="handleSearch"
    @change="handleChange"
    @focus="handleFocus"
    :disabled="disabled"
    allowClear
    :mode="multiple ? 'multiple' : ''"
    :max-tag-count="maxTagCount"
    :placement="placement"
    :dropdownMatchSelectWidth="false"
  >
    <a-select-option :value="item.value" v-for="(item, index) in options" :key="index" @click="optionClicked(item)">
      <div class="flex items-center gap-2">
        <div class="w-[20px] h-[20px] rounded-full overflow-hidden shrink-0">
          <img :src="item.avatar || DEFAULT_AVATAR_URL" class="w-full h-full object-cover" />
        </div>
        <span>
          <span>{{ item.label }}</span>
          <span v-if="item.alias">({{item.alias}})</span>
        </span>
      </div>
    </a-select-option>
  </a-select>
</template>

<script setup>
import { ref, watch, onMounted } from 'vue'
import { DEFAULT_AVATAR_URL } from '@/config'
import { debounce } from '@/utils/helper'
import { useUserListStore } from '@/stores/userList'
import { commonUsersStorage } from '@/utils/storage'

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
    default: 1
  },
  placement: {
    type: String,
    default: 'bottomLeft'
  }
})

const emit = defineEmits(['update:modelValue', 'change'])
const userListStore = useUserListStore()

const loading = ref(false)
const options = ref([])
const selectedUser = ref(props.modelValue)
const searchValue = ref('')

// 把常用用户混入最前面
const mixinCommonUsers = (list) => {
  const commonUsers = commonUsersStorage.getAll()
  if (commonUsers.length === 0) return list
  const map = {}
  const newList = [...commonUsers, ...list]
  return newList.filter(item => {
    if (!map[item.value]) {
      map[item.value] = true
      return true
    }
    return false
  })
}

const handleSearch = debounce(async (value = '') => {
  loading.value = true
  searchValue.value = value
  try {
    const results = await userListStore.searchUsers(value)
    const users = results.map(item => {
      return {
        label: item.name,
        value: item.id,
        avatar: item.avatar,
        alias: item.alias
      }
    })
    if (!value) {
      options.value = mixinCommonUsers(users)
    } else {
      options.value = users
    }
  } finally {
    loading.value = false
  }
}, 300)

const handleDefaultUser = (defaultUser) => {
  let list = []
  if (defaultUser) {
    if (Array.isArray(defaultUser)) {
      list = defaultUser.map(item => {
        return {
          label: item.name,
          value: item.id,
          avatar: item.avatar
        }
      })
    } else {
      list = [{
        label: defaultUser.name,
        value: defaultUser.id,
        avatar: defaultUser.avatar
      }]
    }
  }
  options.value = mixinCommonUsers([...list, ...options.value])
}
onMounted(async () => {
  handleDefaultUser(props.defaultUser)
  handleSearch()
})

watch(() => props.modelValue, (val) => {
  selectedUser.value = val
})

watch(() => props.defaultUser, (user) => {
  if (!user) return
  handleDefaultUser(props.defaultUser)
})

const optionClicked = (option) => {
  commonUsersStorage.set(option)
}
const handleChange = (value, option) => {
  emit('update:modelValue', value)
  emit('change', value, option)
}
const handleFocus = () => {
  options.value = mixinCommonUsers(options.value)
}
</script>
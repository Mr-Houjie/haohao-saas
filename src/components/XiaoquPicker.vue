<template>
  <a-select
    v-model:value="selectedXiaoqu"
    :loading="loading"
    show-search
    :placeholder="placeholder"
    :filter-option="false"
    :options="options"
    @search="handleSearch"
    @change="handleChange"
    :disabled="disabled"
    allowClear
    :dropdownMatchSelectWidth="200"
  >
    <template #option="{ label, groupName }">
      <div class="flex items-center gap-2 font-medium">
        <span>{{ label }}</span>
      </div>
      <div class="text-gray-500 text-[12px] font-normal">{{ groupName }}</div>
    </template>
  </a-select>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'
import { debounce } from '@/utils/helper'
import { proxyApi } from '@/services'
import { useUserStore } from '@/stores/user'

const props = defineProps({
  modelValue: {
    type: [String, Number],
    default: undefined
  },
  placeholder: {
    type: String,
    default: '请选择用户'
  },
  disabled: {
    type: Boolean,
    default: false
  },
  defaultXiaoqu: {
    type: Object,
    default: null
  }
})

const emit = defineEmits(['update:modelValue', 'change'])

const loading = ref(false)
const options = ref([])
const selectedXiaoqu = ref(props.modelValue)
const userStore = useUserStore()

const handleSearch = debounce(async (value = '') => {
  if (!value) {
    options.value = []
    return
  }
  loading.value = true
  try {
    const city = userStore.user?.org_info?.city || 'cd'
    const res = await proxyApi.xiaoquSearch({
      city,
      kw: value
    })
    if (res && res.code === 0) {
      options.value = res.data.results.map(item => {
        const groupName = []

        if (item.nav_info?.district?.name) {
          groupName.push(item.nav_info?.district?.name)
        }
        if (item.nav_info?.area?.name) {
          groupName.push(item.nav_info?.area?.name)
        }

        return {
          value: item.zhuge_id,
          label: item.name,
          groupName: groupName.join('-')
        }
      })
    }
  } finally {
    loading.value = false
  }
}, 300)

const updateDefaultXiaoqu = () => {
  if (props.defaultXiaoqu) {
    const { id, name } = props.defaultXiaoqu
    options.value = [{
      value: id,
      label: name,
      groupName: ''
    }]
    selectedXiaoqu.value = id
  } else {
    options.value = []
    selectedXiaoqu.value = null
  }
}

watch(() => props.defaultXiaoqu, () => {
  updateDefaultXiaoqu()
}, { deep: true })

onMounted(async () => {
  if (props.defaultXiaoqu) {
    updateDefaultXiaoqu()
  }
})

const handleChange = (value, option) => {
  emit('update:modelValue', value)
  emit('change', value, option)
}
</script>
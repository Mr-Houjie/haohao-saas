<template>
    <a-mentions :rows="rows" v-model:value="modalValue" :loading="loading" @search="onSearch">
        <a-mentions-option v-for="(item, index) in users" :key="index" :value="item.label">
           <div class="flex gap-x-[6px] min-w-[100px]">
                <img :src="item.avatar || DEFAULT_AVATAR_URL" alt="头像" class="w-[20px] h-[20px] rounded-full" />
                <span>{{ item.label }}</span>
           </div>
        </a-mentions-option>
    </a-mentions>
</template>
<script setup>
import { debounce } from 'lodash-es';
import { ref, computed } from 'vue';
import { useUserListStore } from '@/stores/userList'
import { DEFAULT_AVATAR_URL } from '@/config';
import { Mentions } from 'ant-design-vue'
const { getMentions } = Mentions;

const props = defineProps({
    value: {
        type: String,
        default: '',
    },
    rows: {
        type: String,
        default: '3',
    }
})

const emit = defineEmits(['update:value', 'update'])

const modalValue = computed({
    get: () => props.value,
    set: (val) => {
        console.log(getMentions(val))
        emit('update:value', val)
    }
})

const loading = ref(false);
const users = ref([]);
const search = ref('');

const userListStore = useUserListStore()

const handleSearch = debounce(async (value = '') => {
  loading.value = true
  try {
    const results = await userListStore.searchUsers(value)
    const userList = results.map(item => {
      return {
        label: item.name,
        value: item.id,
        avatar: item.avatar,
        alias: item.alias
      }
    })
    users.value = userList
  } finally {
    loading.value = false
  }
}, 300)

const onSearch = searchValue => {
    search.value = searchValue;
    loading.value = !!searchValue;
    handleSearch(searchValue);
};
</script>
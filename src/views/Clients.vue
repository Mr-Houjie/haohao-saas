<script setup>
</script>

<template>
  <section class="px-[20px]">
    <nav
      class="sticky flex justify-between w-full top-0 px-[6px] py-[20px] bg-(--color-bg)/95 z-10 leading-none backdrop-blur">
      <div class="text-[20px] font-bold leading-[30px]">
        <span>客源中心</span>
      </div>
      <div>
        <div
          class="flex items-center gap-[4px] rounded-full px-[12px] py-[8px] font-bold cursor-pointer text-white bg-black text-[14px] transition-transform hover:scale-105"
          @click="formStore.show()">
          <IconBase width="18" height="18" name="plus" />
          <span>添加客源</span>
        </div>
      </div>
    </nav>
    <div class="bg-white px-[20px] py-[12px] mb-[16px] rounde border-1 border-gray-100">
      <div class="items-center justify-between gap-x-4">
        <div class="w-[300px]">
          <a-input-search enter-button v-model:value="formState.user" placeholder="输入名字或电话或备注进行搜索" />
        </div>
      </div>
    </div>
    <div class="bg-white rounded px-[20px] py-[12px] border-1 border-gray-100">
      <h5>客源列表<span v-if="totalCount">({{ totalCount }})</span></h5>
      <div class="mt-[12px]">
        <a-table :columns="columns" :data-source="clientList" bordered>
          <template #bodyCell="{ column, text, record }">
            <template v-if="column.dataIndex === 'no'">
              <div class="flex gap-x-[4px] text-gray-500">
                <FieldNumberOutlined style="font-size:16px;color:#333;" />
                <span>{{ record.no }}</span>
              </div>
            </template>
            <template v-if="column.dataIndex === 'status'">
              <span :class="'client-status-' + record.status">{{ statusConst.get(record.status || 0)?.label }}</span>
            </template>
            <template v-if="column.dataIndex === 'owner'">
              <div class="flex items-center whitespace-nowrap gap-x-[4px]" v-if="record.owner">
                <Avatar class="rounded-full block w-[18px] h-[18px]" :src="record.owner.avatar" />
                <span class="text-gray-600">{{ record.owner.name }}</span>
              </div>
            </template>
            <template v-if="column.dataIndex === 'name'">
              <a style="color:var(--color-primary);font-weight: 500;" @click="showProfile(record)">{{ text }}</a>
            </template>
          </template>
        </a-table>
      </div>
    </div>
  </section>
  <Profile v-model:open="profileState.show" :id="profileState.id" />
</template>

<script setup>
import { reactive, onMounted, ref } from 'vue';
import { useClientFormStore } from '@/stores/form';
import { clientsApi } from '@/services'
import Loading from '@/components/Loading'
import Profile from '@/components/client/Profile.vue'
import { FieldNumberOutlined } from '@ant-design/icons-vue'
import { statusConst } from '@/components/client/constants'
import { formatTimeAgo } from '@/utils/helper'

const hasNext = ref(false)
// const page = ref(1)
const clientList = ref([])
const totalCount = ref(null)
const profileState = reactive({
  show: false,
  id: null
})

onMounted(() => {
  fetchList()
})

const fetchList = async (page = 1) => {
  const loading = Loading.show({
    text: '加载中...',
    mask: false
  })
  const res = await clientsApi.list({ page })
  if (res && res.code === 0) {
    const { results, next, count } = res.data
    hasNext.value = !!next
    clientList.value = [...clientList.value, ...results]
    totalCount.value = count
  }
  loading.close()
}

const formStore = useClientFormStore()
const columns = [
  {
    title: '编号',
    dataIndex: 'no',
    fixed: true
  },
  {
    title: '姓名',
    dataIndex: 'name',
    fixed: true
  },
  {
    title: '状态',
    dataIndex: 'status',
  },
  {
    title: '电话',
    dataIndex: 'phone',
  },
  {
    title: '归属人',
    dataIndex: 'owner'
  },
  {
    title: '最新跟进',
    dataIndex: 'latest_tracking_at',
    customRender: ({ text }) => {
      return text ? formatTimeAgo(text): '-'
    }
  },
];

const formState = reactive({
  user: '',
  password: '',
});

const showProfile = (record) => {
  profileState.show = true
  profileState.id = record.id
}
</script>

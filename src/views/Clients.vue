<script setup>
</script>

<template>
  <section class="pr-[20px]">
    <nav
      class="sticky flex justify-between w-full top-0 px-[6px] py-[20px] bg-(--color-bg)/95 z-10 leading-none backdrop-blur">
      <div class="text-[20px] font-bold leading-[30px]">
        <span>客源中心</span>
      </div>
      <div>
        <div
          class="flex items-center gap-[4px] rounded-full px-[12px] py-[8px] font-bold cursor-pointer text-white bg-black text-[14px] transition-transform hover:scale-105"
          @click="formStore.show">
          <IconBase width="18" height="18" name="plus" />
          <span>添加客源</span>
        </div>
      </div>
    </nav>
    <div class="bg-white px-[20px] py-[12px] mb-[16px] rounded">
      <div class="items-center justify-between gap-x-4">
        <a-input-search enter-button v-model:value="formState.user" placeholder="输入名字或电话或备注进行搜索" />
      </div>
    </div>
    <div class="bg-white rounded px-[20px] py-[12px]">
      <h5>客源列表(0)</h5>

      <div class="mt-[20px]">
        <a-table :columns="columns" :data-source="clientList" bordered>
          <template #bodyCell="{ column, text }">
            <template v-if="column.dataIndex === 'name'">
              <a style="color:var(--color-primary);font-weight: 500;">{{ text }}</a>
            </template>
          </template>
        </a-table>
      </div>
    </div>
  </section>
</template>

<script setup>
import { reactive, onMounted, ref } from 'vue';
import { useClientFormStore } from '@/stores/form';
import { clientsApi } from '@/services'
import Loading from '@/components/Loading'

const hasNext = ref(false)
// const page = ref(1)
const clientList = ref([])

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
    const { results, next } = res.data
    hasNext.value = !!next
    clientList.value = [...clientList.value, ...results]
  }
  loading.close()
}

const formStore = useClientFormStore()
const columns = [
  {
    title: '姓名',
    dataIndex: 'name',
    fixed: true
  },
  {
    title: '电话',
    dataIndex: 'phone',
  },
  {
    title: '归属人',
    dataIndex: 'owner',
    customRender: ({ record }) => {
      return record?.owner ? record.owner.name : ''
    }
  },
  {
    title: '首录人',
    dataIndex: 'creator',
    customRender: ({ record }) => {
      return record?.creator ? record.creator.name : ''
    }
  },
  {
    title: '备注',
    dataIndex: 'remark',
  },
  {
    title: '创建时间',
    dataIndex: 'created_at',
    customRender: ({ record }) => {
      const date = new Date(record.created_at)
      return date.toLocaleString()
    }
  },
];

const formState = reactive({
  user: '',
  password: '',
});
const handleFinish = values => {
  console.log(values, formState);
};
const handleFinishFailed = errors => {
  console.log(errors);
};
</script>

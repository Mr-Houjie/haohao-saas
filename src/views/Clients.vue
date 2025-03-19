<script setup>
</script>

<template>
  <section class="px-[20px] leading-none">
    <nav class="sticky flex justify-between w-full top-0 px-[6px] py-[20px] bg-(--color-bg)/85 z-10 backdrop-blur">
      <div class="text-[20px] font-bold leading-[30px]">
        <span>客源中心</span>
      </div>
      <div class="flex gap-x-[20px] items-center whitespace-nowrap">
        <a-auto-complete
          style="width: 250px"
          v-model:value="searchKeyword"
          placeholder="请输入客源名字/电话/备注信息"
          :options="suggestResults"
          @search="handleSearch"
          @select="onSeachResultSelected"
          class="rounded-autocomplete"
          allowClear
          popupClassName="search-result-popup"
        >
          <template #option="{ name, id, status }">
            <div class="flex justify-between items-center" @click="onSeachResultSelected(id)">
              <span class="text-gray-800 font-medium">{{ name }}</span>
              <span :class="'client-status-' + status">
                {{ statusConst.get(status)?.label }}
              </span>
            </div>
          </template>
        </a-auto-complete>
        <a-popover trigger="click" placement="topRight">
          <template #content>
            <div class="w-[535px] p-[10px] max-h-[80vh] overflow-scroll mr-[-10px] pr-[20px]">
              <div class="flex justify-between items-center leading-none">
                <span class="font-medium text-[16px]">筛选条件</span>
                <span class="cursor-pointer text-gray-700 text-[13px] flex items-center gap-x-[4px] hover:text-black" @click="resetFilter">
                  <ClearOutlined />
                  <span>重置</span>
                </span>
              </div>
              <div class="mt-[12px]">
                <div class="flex flex-col gap-y-[16px] mt-[12px] pt-[12px]">
                  <div class="flex gap-[24px]">
                    <div class="font-medium min-w-[45px]">状态</div>
                    <a-checkbox-group v-model:value="filterState.status" name="checkboxgroup"
                      :options="statusConst.options" />
                  </div>
                  <div class="flex gap-[24px] items-center">
                    <div class="font-medium min-w-[45px]">归属人</div>
                    <UserPicker style="width: 300px;" placeholder="请选择归属人" v-model="filterState.owner_id" />
                  </div>
                  <!-- <div class="flex gap-[24px] items-center">
                    <div class="font-medium min-w-[45px]">来源人</div>
                    <UserPicker style="width: 400px;" placeholder="请选择来源人" v-model="filterState.source_id" />
                  </div> -->
                  <div class="flex gap-[24px]">
                    <div class="font-medium min-w-[45px]">跟进</div>
                    <a-radio-group v-model:value="filterState.has_tracking" :options="hasTrackingConst.options" />
                  </div>
                </div>

                <div class="flex flex-col gap-y-[16px] border-t mt-[16px] pt-[16px] border-gray-100">
                  <div class="flex gap-[24px]">
                    <div class="font-medium min-w-[45px]">需求</div>
                    <a-checkbox-group v-model:value="filterState.demands" name="checkboxgroup"
                      :options="demandConst.options" />
                  </div>
                  <div class="flex gap-[24px]">
                    <div class="font-medium min-w-[45px]">总价</div>
                    <a-checkbox-group v-model:value="filterState.prices" name="checkboxgroup"
                      :options="priceConst.options" />
                  </div>
                  <div class="flex gap-[24px]">
                    <div class="font-medium min-w-[45px]">面积</div>
                    <a-checkbox-group v-model:value="filterState.areas" name="checkboxgroup"
                      :options="areaConst.options" />
                  </div>
                  <div class="flex gap-[24px]">
                    <div class="font-medium min-w-[45px]">房型</div>
                    <a-checkbox-group v-model:value="filterState.rooms" name="checkboxgroup"
                      :options="roomConst.options" />
                  </div>
                  <div class="flex gap-[24px]">
                    <div class="font-medium min-w-[45px]">楼层</div>
                    <a-checkbox-group v-model:value="filterState.floors" name="checkboxgroup"
                      :options="floorConst.options" />
                  </div>
                  <div class="flex gap-[24px]">
                    <div class="font-medium min-w-[45px]">朝向</div>
                    <a-checkbox-group v-model:value="filterState.directions" name="checkboxgroup"
                      :options="directionConst.options" />
                  </div>
                  <div class="flex gap-[24px]">
                    <div class="font-medium min-w-[45px]">装修</div>
                    <a-checkbox-group v-model:value="filterState.decorations" name="checkboxgroup"
                      :options="decorationConst.options" />
                  </div>
                  <div class="flex gap-[24px]">
                    <div class="font-medium min-w-[45px]">房龄</div>
                    <a-checkbox-group v-model:value="filterState.ages" name="checkboxgroup"
                      :options="ageConst.options" />
                  </div>
                </div>
              </div>
            </div>
          </template>
          <div
            class="relative flex items-center gap-[4px] rounded-full px-[12px] py-[8px] font-bold cursor-pointer outline-2 -outline-offset-1 text-gray-700 bg-white text-[14px] transition-transform hover:scale-103"
          >
            <IconBase width="16" height="16" name="filter" />
            <span>筛选客源</span>
            <div class="absolute right-[-8px] top-[-8px] bg-red-500 text-white px-[4px] py-[2px] rounded-full text-[11px]" v-if="isActiveFilter">选中</div>
          </div>
        </a-popover>
        <div
          class="flex items-center gap-[4px] rounded-full px-[12px] py-[8px] font-bold cursor-pointer text-white bg-black text-[14px] transition-transform hover:scale-103"
          @click="formStore.show()">
          <IconBase width="18" height="18" name="plus" />
          <span>添加客源</span>
        </div>
      </div>
    </nav>
    <div class="bg-white rounded p-[20px] border-1 border-gray-100 mb-[12px]" v-if="pinnedList.length">
      <h5>置顶客源 ({{ pinnedTotalCount }})</h5>
      <div class="flex items-start gap-[12px] text-[14px] mt-[12px]">
        <div
          class="border border-dashed border-gray-400 bg-gray-50 px-[8px] py-[6px] rounded cursor-pointer hover:border-gray-600"
          v-for="(item, index) in pinnedList" :key="index" @click="showProfile({ id: item.client_id })">
          <div class="text-(--color-primary) flex items-center gap-x-[4px]">
            <IconBase width="16" height="16" name="user" />
            <span class="font-medium text-[14px]">{{ item.client_info.name }}</span>
          </div>
        </div>
      </div>
    </div>
    <div class="bg-white rounded p-[20px] border-1 border-gray-100">
      <h5>客源列表<span v-if="totalCount">({{ totalCount }})</span></h5>
      <div class="mt-[12px]">
        <a-table
          :columns="columns"
          :data-source="clientList"
          bordered
          :loading="tableLoading"
          :pagination="{
            total: totalCount,
            current: currentPage,
            pageSize: 30,
            showTotal: (total) => `共 ${total} 条`,
            onChange: handlePageChange
          }"
        >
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
            <template v-if="column.dataIndex === 'source'">
              <div class="flex items-center whitespace-nowrap gap-x-[4px]" v-if="record.source">
                <Avatar class="rounded-full block w-[18px] h-[18px]" :src="record.source.avatar" />
                <span class="text-gray-600">{{ record.source.name }}</span>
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
  <Profile v-model:open="profileState.show" :id="profileState.id" @update="onUpdate" />
</template>

<script setup>
import { reactive, onMounted, ref, watch } from 'vue';
import { useClientFormStore } from '@/stores/form';
import { clientsApi } from '@/services'
import Profile from '@/components/client/Profile.vue'
import { FieldNumberOutlined, ClearOutlined } from '@ant-design/icons-vue'
import {
  statusConst, priceConst, demandConst, areaConst,
  roomConst, floorConst, directionConst,
  decorationConst, ageConst, hasTrackingConst,
} from '@/components/client/constants'
import { formatTimeAgo } from '@/utils/helper'
import UserPicker from '@/components/UserPicker.vue'

const hasNext = ref(false)
const currentPage = ref(1)
const clientList = ref([])
const totalCount = ref(null)
const profileState = reactive({
  show: false,
  id: null
})
const pinnedList = ref([])
const pinnedTotalCount = ref(0)
const tableLoading = ref(true)
const isActiveFilter = ref(false)

const defaultFilterValues = {
  owner_id: null,
  status: [],
  prices: [],
  areas: [],
  rooms: [],
  floors: [],
  directions: [],
  decorations: [],
  ages: [],
  has_tracking: null,
  demands: []
}
const filterState = ref({
  ...defaultFilterValues
})

const suggestResults = ref([])
const searchKeyword = ref('')

const handleSearch = async (val) => {
  if (!val) {
    suggestResults.value = []
    return
  }
  const res = await clientsApi.search({
    keyword: val
  })
  if (res?.code === 0) {
    suggestResults.value = res.data.results
  }
}
const onSeachResultSelected = (id) => {
  showProfile({ id })
}

onMounted(() => {
  fetchPinndList()
  fetchList()
})

const fetchList = async () => {
  tableLoading.value = true
  const res = await clientsApi.list({ page: currentPage.value })
  if (res && res.code === 0) {
    const { results, next, count } = res.data
    hasNext.value = !!next
    clientList.value = [...clientList.value, ...results]
    totalCount.value = count
  }
  tableLoading.value = false
}

const fetchPinndList = async () => {
  const res = await clientsApi.pinned.list()
  if (res && res.code === 0) {
    const { results, count } = res.data
    pinnedList.value = results
    pinnedTotalCount.value = count
  }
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
    title: '来源人',
    dataIndex: 'source'
  },
  {
    title: '最新跟进',
    dataIndex: 'latest_tracking_at',
    customRender: ({ text }) => {
      return text ? formatTimeAgo(text): '-'
    }
  },
  {
    title: '录入时间',
    dataIndex: 'created_at',
    customRender: ({ text }) => {
      return text ? formatTimeAgo(text): '-'
    }
  }
];

const showProfile = (record) => {
  profileState.show = true
  profileState.id = record.id
}

const onUpdate = (type) => {
  if (type === 'pinned') {
    fetchPinndList()
  } else {
    fetchList()
  }
}

const fetchClientsByFilter = async () => {
  tableLoading.value = true
  const res = await clientsApi.filter(currentPage.value, {
    ...filterState.value
  })
  if (res && res.code === 0) {
    const { results, next, count } = res.data
    hasNext.value =!!next
    clientList.value = results
    totalCount.value = count
  }
  tableLoading.value = false
}

const hasActiveFilters = () => {
  if (filterState.value.owner_id) return true

  if (filterState.value.has_tracking !== null) return true
  
  // 检查数组类型的筛选条件是否有值
  const arrayFilters = ['status', 'prices', 'areas', 'rooms', 'floors', 
    'directions', 'decorations', 'ages', 'demands']
  
  return arrayFilters.some(key => filterState.value[key]?.length > 0)
}

const resetFilter = () => {
  filterState.value = {
    ...defaultFilterValues
  }
}

const handlePageChange = (page) => {
  currentPage.value = page
  if (hasActiveFilters()) {
    fetchClientsByFilter()
  } else {
    fetchList()
  }
}

watch(filterState, () => {
  currentPage.value = 1
  isActiveFilter.value = hasActiveFilters()
  fetchClientsByFilter()
}, { deep: true })

</script>


<template>
  <section class="pr-[20px] leading-none">
    <nav class="sticky flex justify-between w-full top-0 px-[6px] py-[20px] bg-(--color-bg)/85 z-10 backdrop-blur">
      <div class="text-[20px] font-bold leading-[30px]">
        <span>房源中心</span>
      </div>
      <div class="flex gap-x-[20px] items-center whitespace-nowrap">
        <a-auto-complete style="width: 250px" v-model:value="searchKeyword" placeholder="请输入房源名字/电话/备注信息"
          :options="suggestResults" @search="handleSearch" @select="onSeachResultSelected" class="rounded-autocomplete"
          allowClear popupClassName="search-result-popup">
          <template #option="{ name, id, status }">
            <div class="flex justify-between items-center py-[2px] gap-x-[4px]" @click="onSeachResultSelected(id)">
              <span class="text-gray-600 font-medium text-ellipsis overflow-hidden">{{ name }}</span>
              <span :class="'client-status-' + status">
                {{ houseStatusConst.get(status)?.label }}
              </span>
            </div>
          </template>
        </a-auto-complete>
        <a-popover trigger="click" placement="topRight">
          <template #content>
            <div class="w-[535px] p-[10px] max-h-[calc(100vh-120px)] overflow-scroll mr-[-10px] pr-[20px]">
              <div class="flex justify-between items-center leading-none">
                <span class="font-medium text-[16px]">筛选条件</span>
                <span class="cursor-pointer text-gray-700 text-[13px] flex items-center gap-x-[4px] hover:text-black"
                  @click="resetFilter">
                  <ClearOutlined />
                  <span>重置</span>
                </span>
              </div>
              <div class="mt-[12px]">
                <div class="flex flex-col gap-y-[16px] mt-[12px] pt-[12px]">
                  <div class="flex gap-[24px]">
                    <div class="font-medium min-w-[45px]">客池</div>
                    <a-checkbox-group v-model:value="filterState.pools" :options="poolConst.options"
                      style="display: flex; column-gap: 22px;" />
                  </div>
                  <div class="flex gap-[24px]">
                    <div class="font-medium min-w-[45px]">状态</div>
                    <a-checkbox-group v-model:value="filterState.status" :options="houseStatusConst.options" />
                  </div>
                  <div class="flex gap-[24px] items-center">
                    <div class="font-medium min-w-[45px]">归属人</div>
                    <UserPicker style="width: 400px;" placeholder="请选择归属人" v-model="filterState.owner_id" />
                  </div>
                  <!-- <div class="flex gap-[24px] items-center">
                    <div class="font-medium min-w-[45px]">来源人</div>
                    <UserPicker style="width: 400px;" placeholder="请选择来源人" v-model="filterState.source_id" />
                  </div> -->
                  <div class="flex gap-[24px]">
                    <div class="font-medium min-w-[45px]">跟进</div>
                    <a-checkbox-group v-model:value="filterState.trackings" :options="hasTrackingConst.options" />
                  </div>
                </div>

                <div class="flex flex-col gap-y-[16px] border-t mt-[16px] pt-[16px] border-gray-100">
                  <div class="flex gap-[24px]">
                    <div class="font-medium min-w-[45px]">需求</div>
                    <a-checkbox-group v-model:value="filterState.demands" :options="demandConst.options" />
                  </div>
                  <div class="flex gap-[24px]">
                    <div class="font-medium min-w-[45px]">总价</div>
                    <a-checkbox-group v-model:value="filterState.prices" :options="priceConst.options" />
                  </div>
                  <div class="flex gap-[24px]">
                    <div class="font-medium min-w-[45px]">面积</div>
                    <a-checkbox-group v-model:value="filterState.areas" :options="areaConst.options" />
                  </div>
                  <div class="flex gap-[24px]">
                    <div class="font-medium min-w-[45px]">房型</div>
                    <a-checkbox-group v-model:value="filterState.rooms" :options="roomConst.options" />
                  </div>
                  <div class="flex gap-[24px]">
                    <div class="font-medium min-w-[45px]">楼层</div>
                    <a-checkbox-group v-model:value="filterState.floors" :options="floorConst.options" />
                  </div>
                  <div class="flex gap-[24px]">
                    <div class="font-medium min-w-[45px]">朝向</div>
                    <a-checkbox-group v-model:value="filterState.directions" :options="directionConst.options" />
                  </div>
                  <div class="flex gap-[24px]">
                    <div class="font-medium min-w-[45px]">装修</div>
                    <a-checkbox-group v-model:value="filterState.decorations" :options="decorationConst.options" />
                  </div>
                  <div class="flex gap-[24px]">
                    <div class="font-medium min-w-[45px]">房龄</div>
                    <a-checkbox-group v-model:value="filterState.ages" :options="ageConst.options" />
                  </div>
                </div>
              </div>
            </div>
          </template>
          <div
            class="relative flex items-center gap-[4px] rounded-full px-[12px] py-[8px] font-bold cursor-pointer outline-2 -outline-offset-1 text-gray-700 bg-white text-[14px] transition-transform hover:scale-103">
            <IconBase width="16" height="16" name="filter" />
            <span>筛选房源</span>
            <div
              class="absolute right-[-8px] top-[-8px] bg-red-500 text-white px-[4px] py-[2px] rounded-full text-[11px]"
              v-if="isActiveFilter">选中</div>
          </div>
        </a-popover>
        <div
          class="flex items-center gap-[4px] rounded-full px-[12px] py-[8px] font-bold cursor-pointer text-white bg-black text-[14px] transition-transform hover:scale-103"
          @click="formStore.show()">
          <IconBase width="18" height="18" name="plus" />
          <span>添加房源</span>
        </div>
      </div>
    </nav>
    <div class="bg-white rounded px-[20px] py-[16px] border-1 border-gray-100 mb-[12px]" v-if="favoriteList.length">
      <h5 class="text-[16px]">置顶房源 ({{ favoriteTotalCount }})</h5>
      <div class="flex items-start gap-[12px] text-[14px] mt-[12px]">
        <div
          class="border border-dashed border-gray-400 bg-gray-50 px-[8px] py-[6px] rounded cursor-pointer hover:border-gray-600"
          v-for="(item, index) in favoriteList" :key="index" @click="showProfile({ id: item.info.id })">
          <div class="text-(--color-primary) flex items-center gap-x-[4px]">
            <IconBase width="16" height="16" name="user" />
            <span class="font-medium text-[14px]">{{ item.info.name }}</span>
          </div>
        </div>
      </div>
    </div>
    <div class="bg-white rounded  px-[20px] py-[16px] border-1 border-gray-100">
      <h5 class="relative flex items-center gap-x-[12px] text-[16px]">
        <div>房源列表<span v-if="totalCount">({{ totalCount }})</span></div>
        <div class="cursor-pointer text-[14px] mt-[1px]" :class="{ 'animate-spin': isRefreshing }"
          @click="handleRefresh" title="刷新">
          <ReloadOutlined />
        </div>
      </h5>
      <div class="mt-[12px]">
        <a-table bordered :columns="columns" :data-source="houseList" :loading="tableLoading" :pagination="{
          total: totalCount,
          current: currentPage,
          pageSize: 30,
          showTotal: (total) => `共 ${total} 条`,
          onChange: handlePageChange
        }" :scroll="{ x: 1130 }">
          <template #bodyCell="{ column, text, record }">
            <template v-if="column.dataIndex === 'name'">
              <div class="cursor-pointer justify-between items-center flex gap-x-[12px] overflow-hidden" @click="showProfile(record)">
                <div class="w-[80px] h-[50px] rounded bg-gray-100 text-center">
                  <!-- <img class="w-full h-full block rounded object-cover"
                  src="https://cdn.amillion.cn/trade/f4037b541643d8e35803bae1bccec228.png" /> -->
                  <span class="text-gray-300 leading-[50px] text-[12px]">无图片</span>
                </div>
                <div class="flex-1 overflow-hidden">
                  <div class="font-bold text-blue-500 ml-[-6px] whitespace-nowrap overflow-hidden text-ellipsis">【{{record.xiaoqu_name }}】</div>
                  <div class="inline-flex leading-none text-black border-b whitespace-nowrap">
                    <span><span class="font-medium mx-[2px]">{{ record.building_no }}</span>栋</span>
                    <span><span class="font-medium mx-[2px]">{{ record.unit_no }}</span>单元</span>
                    <span><span class="font-medium mx-[2px]">{{ record.room_no }}</span>号</span>
                  </div>
                </div>
              </div>
            </template>
            <template v-if="column.dataIndex === 'status'">
              <span :class="'client-status-' + record.status">{{ houseStatusConst.get(record.status || 0)?.label
                }}</span>
            </template>
            <template v-if="column.dataIndex === 'price'">
              <span class="font-medium">{{ record.price }}<span class="ml-[2px] font-normal text-[12px] text-gray-400">万</span></span>
            </template>
            <template v-if="column.dataIndex === 'area'">
              <span class="font-medium">{{ record.area }}<span class="ml-[2px] font-normal text-[12px] text-gray-400">m²</span></span>
            </template>
            <template v-if="column.dataIndex === 'unit_price'">
              <span class="font-medium">{{ record.price ? (record.price * 10000 / record.area).toFixed(0) : '-' }}<span class="ml-[2px] font-normal text-[12px] text-gray-400">元/m²</span></span>
            </template>
            <template v-if="column.dataIndex === 'layout'">
              <span class="text-gray-600">
                <span><span class="font-medium">{{ record.room_num }}</span>室/</span>
                <span><span class="font-medium">{{ record.hall_num }}</span>厅/</span>
                <span><span class="font-medium">{{ record.bath_num }}</span>卫/</span>
                <span><span class="font-medium">{{ record.balcony_num }}</span>阳台</span>
              </span>
            </template>
            <template v-if="column.dataIndex === 'owner'">
              <div class="flex items-center whitespace-nowrap gap-x-[4px]" v-if="record.related_users.owner">
                <Avatar class="rounded-full block w-[18px] h-[18px]" :src="record.related_users.owner.avatar" />
                <span class="text-gray-600 text-[13px]">{{ record.related_users.owner.name }}</span>
              </div>
            </template>
            <template v-if="column.dataIndex === 'created_at'">
              <span class="text-gray-500 text-[13px]">{{ formatTimeAgo(text) }}</span>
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
import { useHouseFormStore } from '@/stores/form';
import { useUserStore } from '@/stores/user';
import { housesApi, accountApi } from '@/services'
import Profile from '@/components/house/Profile.vue'
import { FieldNumberOutlined, ClearOutlined, CheckCircleOutlined, ReloadOutlined } from '@ant-design/icons-vue'
import {
  houseStatusConst, priceConst, demandConst, areaConst,
  roomConst, floorConst, directionConst, poolConst,
  decorationConst, ageConst, hasTrackingConst,
  getBriefLabels
} from '@/constants/form'
import { formatTimeAgo } from '@/utils/helper'
import UserPicker from '@/components/UserPicker.vue'
import { message } from 'ant-design-vue'

const userStore = useUserStore()
const hasNext = ref(false)
const currentPage = ref(1)
const houseList = ref([])
const totalCount = ref(null)
const profileState = reactive({
  show: false,
  id: null
})

const favoriteList = ref([])
const favoriteTotalCount = ref(0)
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
  trackings: [],
  demands: [],
  pools: []
}
const filterState = ref({
  ...defaultFilterValues
})

const suggestResults = ref([])
const searchKeyword = ref('')
const isRefreshing = ref(false)

const handleSearch = async (val) => {
  if (!val) {
    setTimeout(() => {
      suggestResults.value = []
    }, 0)
    return
  }
  const res = await housesApi.search({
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
  fetchFavoriteList()
  fetchList()
})

const fetchList = async () => {
  tableLoading.value = true
  const res = await housesApi.list({ page: currentPage.value })
  if (res && res.code === 0) {
    const { results, next, count } = res.data
    hasNext.value = !!next
    houseList.value = results
    totalCount.value = count
  }
  tableLoading.value = false
}

const fetchFavoriteList = async () => {
  const res = await accountApi.favorites.list({
    type: 'house'
  })
  if (res && res.code === 0) {
    const { results, count } = res.data
    favoriteList.value = results
    favoriteTotalCount.value = count
  }
}

const formStore = useHouseFormStore()
const columns = [
  {
    title: '名称',
    dataIndex: 'name',
    fixed: true
  },
  {
    title: '状态',
    dataIndex: 'status',
    width: 70
  },
  {
    title: '售价',
    dataIndex: 'price',
    width: 90
  },
  {
    title: '单价',
    dataIndex: 'unit_price',
    width: 110,
    customRender: ({ record }) => {
      return record.price ? (record.price * 10000 / record.area).toFixed(0) : '-'
    },
  },
  {
    title: '面积',
    dataIndex: 'area',
    width: 100
  },
  {
    title: '户型',
    dataIndex: 'layout',
    width: 160
  },
  {
    title: '朝向',
    dataIndex: 'direction',
    width: 70,
    customRender: ({ text }) => {
      return directionConst.get(text)?.label || '-'
    }
  },
  {
    title: '装修',
    dataIndex: 'decoration',
    width: 80,
    customRender: ({ text }) => {
      return decorationConst.get(text)?.label || '-'
    }
  },
  {
    title: '出售方',
    dataIndex: 'owner',
    width: 80
  },
  {
    title: '录入时间',
    dataIndex: 'created_at',
    customRender: ({ text }) => {
      return text ? formatTimeAgo(text) : '-'
    },
    width: 120
  }
];

const showProfile = (record) => {
  profileState.show = true
  profileState.id = record.id
}

const onUpdate = (type) => {
  if (type === 'favorite') {
    fetchFavoriteList()
  } else {
    fetchList()
  }
}

const fetchHousesByFilter = async () => {
  tableLoading.value = true
  const payload = {
    ...filterState.value
  }

  const trackings = filterState.value.trackings
  payload.has_tracking = trackings.length === 1 ? trackings[0] : null
  delete payload.trackings

  const pools = filterState.value.pools
  payload.pool = pools.length === 1 ? pools[0] : null
  delete payload.pools

  const res = await housesApi.filter(currentPage.value, payload)
  if (res && res.code === 0) {
    const { results, next, count } = res.data
    hasNext.value = !!next
    houseList.value = results
    totalCount.value = count
  }
  tableLoading.value = false
}

const hasActiveFilters = () => {
  if (filterState.value.owner_id) return true

  // 检查数组类型的筛选条件是否有值
  const arrayFilters = ['status', 'prices', 'areas', 'rooms', 'floors',
    'directions', 'decorations', 'ages', 'demands', 'trackings', 'pools']

  return arrayFilters.some(key => filterState.value[key]?.length > 0)
}

const resetFilter = () => {
  filterState.value = {
    ...defaultFilterValues
  }
}

const handlePageChange = (page) => {
  currentPage.value = page
  if (isActiveFilter.value) {
    fetchHousesByFilter()
  } else {
    fetchList()
  }
}

const handleRefresh = async () => {
  if (isRefreshing.value) return
  isRefreshing.value = true
  await fetchList()
  setTimeout(() => {
    isRefreshing.value = false
  }, 1000)
}

watch(filterState, () => {
  currentPage.value = 1
  isActiveFilter.value = hasActiveFilters()
  fetchHousesByFilter()
}, { deep: true })

</script>

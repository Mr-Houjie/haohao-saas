<template>
  <section class="pr-[20px] h-full overflow-y-auto" v-loadmore="loadMore" :loadMore-disabled="!hasNext"
    :loadmore-distance="100">
    <nav
      class="sticky flex justify-between w-full top-0 px-[6px] py-[20px] bg-[#fafafad9] z-[10] leading-none backdrop-blur">
      <div class="text-[20px] font-bold flex items-center leading-[30px]">
        <span>工作统计</span>
      </div>
      <div>
        <div class="flex items-center gap-x-[12px]">
          <div>
            <UserPicker style="width:250px;" placeholder="请选择要查看的人员" multiple :max-tag-count="1"
              v-model="formState.user_ids" placement="topLeft" />
          </div>
          <div
            class="flex border text-[13px] border-[#d9d9d9] bg-white text-gray-500 rounded cursor-pointer font-medium overflow-hidden">
            <span class="py-[9px] px-[12px] border-r border-[#d9d9d9]" @click="setDateRange(-1)"
              :class="{ '!text-white bg-gray-900': activeRangeTab === -1 }">昨天</span>
            <span class="py-[9px] px-[12px] border-r border-[#d9d9d9]" @click="setDateRange(-7)"
              :class="{ '!text-white bg-gray-900': activeRangeTab === -7 }">过去7天</span>
            <span class="py-[9px] px-[12px]" @click="setDateRange(-30)"
              :class="{ '!text-white bg-gray-900': activeRangeTab === -30 }">过去30天</span>
          </div>
          <a-range-picker style="width:250px;" v-model:value="formState.dateRange"
            :disabled-date="(current) => current && current > dayjs().endOf('day')" @change="onPickerChange" />
        </div>
      </div>
    </nav>
    <div class="bg-white rounded p-[20px] min-h-[calc(100vh-120px)] border border-1 border-gray-100">
      <div class="flex items-center justify-center">
        <ul class="flex flex-wrap gap-x-[16px] gap-y-[8px] items-center justify-center">
          <li class="min-w-[500px] relative p-[12px] leading-none bg-gray-50/50 rounded border border-gray-100 overflow-hidden hover:border-gray-200" v-for="(item, index) in userList" :key="index">
            <div
              class="absolute top-0 left-0 leading-none rounded-br font-medium px-[4px] py-[2px] text-[10px] bg-gray-400 text-white"
              :class="{'!bg-red-400': index === 0, '!bg-green-500': index === 1, '!bg-blue-400': index === 2}"
              v-if="index < 3 && userList.length > 3 && item.total_count > 0"
            >
              Top {{ index + 1 }}
            </div>
            <div class="flex items-center justify-between gap-x-[12px]">
              <div class="flex flex-col items-center min-w-[60px]">
                <div class="w-[42px] h-[42px] flex-none rounded-full bg-gray-100">
                  <Avatar class="w-full h-full rounded-full object-cover" :src="item.avatar" />
                </div>
                <div class="text-[14px] text-gray-600 mt-[6px] font-medium">
                  <span>{{ item.name }}</span>
                </div>
              </div>
              <div class="flex-1">
                <div class="flex gap-x-[24px]">
                  <div class="flex items-center gap-x-[12px]">
                    <div class="border border-transparent py-[8px] px-[12px] rounded text-gray-600"
                      :class="{ 'bg-blue-50 !border-blue-200 cursor-pointer': item.clients.created > 0 }"
                      @click="itemDetailClicked(item.id, 'client_create', item.clients.created)">
                      <div class="text-[15px]">客户录入</div>
                      <div class="flex items-baseline justify-between mt-[8px]">
                        <div>
                          <span class="text-[20px] font-bold text-black">{{ item.clients.created }}</span>
                          <span class="ml-[3px] text-gray-400 text-[12px]">个</span>
                        </div>
                        <div class="ml-[8px] text-[12px]" v-if="item.clients.created > 0">
                          <RightCircleOutlined />
                        </div>
                      </div>
                    </div>
                    <div class="border border-transparent py-[8px] px-[12px] rounded text-gray-600"
                      :class="{ 'bg-blue-50 !border-blue-200 cursor-pointer': item.clients.tracking > 0 }"
                      @click="itemDetailClicked(item.id, 'client_tracking', item.clients.tracking)">
                      <div class="text-[15px]">客户跟进</div>
                      <div class="flex items-baseline justify-between mt-[8px]">
                        <div>
                          <span class="text-[20px] font-bold text-black">{{ item.clients.tracking }}</span>
                          <span class="ml-[3px] text-gray-400 text-[12px]">条</span>
                        </div>
                        <div class="ml-[8px] text-[12px]" v-if="item.clients.tracking > 0">
                          <RightCircleOutlined />
                        </div>
                      </div>
                    </div>
                    <div class="border border-transparent py-[8px] px-[12px] rounded text-gray-600"
                      :class="{ 'bg-blue-50 !border-blue-200 cursor-pointer': item.houses.created > 0 }"
                      @click="itemDetailClicked(item.id, 'house_create', item.houses.created)">
                      <div class="text-[15px]">房源录入</div>
                      <div class="flex items-baseline justify-between mt-[8px]">
                        <div>
                          <span class="text-[20px] font-bold text-black">{{ item.houses.created }}</span>
                          <span class="ml-[3px] text-gray-400 text-[12px]">套</span>
                        </div>
                        <div class="ml-[8px] text-[12px]" v-if="item.houses.created > 0">
                          <RightCircleOutlined />
                        </div>
                      </div>
                    </div>
                    <div class="border border-transparent py-[8px] px-[12px] rounded text-gray-600"
                      :class="{ 'bg-blue-50 !border-blue-200 cursor-pointer': item.houses.tracking > 0 }"
                      @click="itemDetailClicked(item.id, 'house_tracking', item.houses.tracking)">
                      <div class="text-[15px]">房源跟进</div>
                      <div class="flex items-baseline justify-between mt-[8px]">
                        <div>
                          <span class="text-[20px] font-bold text-black">{{ item.houses.tracking }}</span>
                          <span class="ml-[3px] text-gray-400 text-[12px]">条</span>
                        </div>
                        <div class="ml-[8px] text-[12px]" v-if="item.houses.tracking > 0">
                          <RightCircleOutlined />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </li>
          <li class="min-w-[500px]" v-if="userList.length >= 3"></li>
          <li class="min-w-[500px]" v-if="userList.length >= 3"></li>
        </ul>
      </div>
    </div>
  </section>
  <a-drawer v-model:open="isOpen" :title="detailInfo?.title" placement="right" width="50vw"
    :header-style="{ border: 'none', background: 'var(--color-bg)' }"
    :body-style="{ paddingTop: 0, background: 'var(--color-bg)' }" :mask-style="{ backdropFilter: 'blur(2px)' }"
    @close="close" :closable="false">
    <div v-if="detailInfo">
      <template v-if="['client_create', 'house_create'].includes(detailInfo.type)">
        <div class="py-[8px] border-t border-gray-100" v-for="(item, index) in detailInfo.results" :key="index">
          <div class="text-[13px] text-gray-500 leading-none">{{ item.created_at }}</div>
          <div class="text-black font-medium mt-[4px]">
            <span class="text-blue-500 ml-[-4px]">【录入】</span>
            <span class="text-gray-600 mr-[8px]">{{ detailInfo.type === 'client_create' ? '客户' : '房源' }}</span>
            <span class="border-b border-black">{{ item.detail.name }}</span>
          </div>
        </div>
      </template>
      <template v-if="['house_tracking', 'client_tracking'].includes(detailInfo.type)">
        <div class="py-[8px] border-t border-gray-100" v-for="(item, index) in detailInfo.results" :key="index">
          <div class="text-[13px] text-gray-500 leading-none">{{ item.created_at }}</div>
          <div class="text-gray-600 font-medium mt-[4px]">
            <span class="text-blue-500 ml-[-6px]">【{{ item.detail.label }}】</span>
            <span>
              {{ detailInfo.type === 'house_tracking' ? '房源' : '客户' }}
            </span>
            <span class="text-black border-b border-black mx-[6px]">{{ item.name }}</span>
            <!-- <span class="text-blue-500">【{{ item.detail.label }}】</span> -->
          </div>
          <div class="bg-gray-100 rounded px-[12px] py-[6px] mt-[6px]">
            <div class="text-gray-700 leading-[20px] text-[13px]">
              {{ item.detail.content }}
            </div>
            <div class="flex gap-[12px] mt-[6px]" v-if="item.detail.attachments.length">
              <a-image-preview-group>
                <a-image :width="80" :height="80" :style="{ objectFit: 'cover', borderRadius: '4px' }"
                  :src="image + '?imageMogr2/thumbnail/200x'" :preview="{ src: image }"
                  v-for="(image, index) in item.detail.attachments" :key="index" />
              </a-image-preview-group>
            </div>
          </div>
        </div>
      </template>

      <div class="text-center leading-none pt-[12px]" v-if="detailInfo.has_next">
        <span class="inline-block border px-[12px] py-[5px] rounded cursor-pointer" @click="loadDetailMore">
          {{ !isDetailLoading ? '点击加载更多' : '正在加载中...' }}
        </span>
      </div>
    </div>
    <div
      class="absolute text-gray-100 top-[4px] left-[-30px] cursor-pointer hover:text-white transition-transform hover:scale-[1.05] active:scale-[.98]"
      @click="close">
      <IconBase width="24" height="24" name="close" />
    </div>
  </a-drawer>
</template>

<script setup>
import { ref, reactive, onMounted, watch } from "vue"
import dayjs from 'dayjs'
import { dashboardApi } from '@/services'
import Loading from '@/components/loading'
// import { message, Modal } from 'ant-design-vue'
import UserPicker from '@/components/UserPicker.vue'
import { RightCircleOutlined } from '@ant-design/icons-vue'

const typeConfigs = {
  client_create: {
    title: '客户录入',
  },
  client_tracking: {
    title: '客户跟进',
  },
  house_create: {
    title: '房源录入',
  },
  house_tracking: {
    title: '房源跟进',
  }
}

const hasNext = ref(false)
const page = ref(1)
const userList = ref([])
const formState = reactive({
  user_ids: [],
  dateRange: [dayjs().startOf('day'), dayjs().endOf('day')]
})
const activeRangeTab = ref(null)

const isOpen = ref(false)
const detailInfo = ref(null)
const detailPage = ref(1)
const isDetailLoading = ref(false)

const close = () => {
  isOpen.value = false
  detailInfo.value = null
  detailPage.value = 1
}

const fetchList = async (page = 1) => {
  let loading
  if (page === 1) {
    loading = Loading.show({
      mask: false,
      offsetX: 115
    })
  }
  const payload = {
    page
  }
  if (formState.user_ids.length > 0) {
    payload.user_ids = formState.user_ids.join(',')
  }
  if (formState.dateRange && formState.dateRange.length > 0) {
    const [start, end] = formState.dateRange
    payload.date_range = [start.startOf('day').valueOf(), end.endOf('day').valueOf()].join(',')
  }
  const res = await dashboardApi.performance(payload)
  if (res && res.code === 0) {
    const { results, has_next } = res.data
    hasNext.value = has_next
    if (page === 1) {
      userList.value = results
    } else {
      userList.value = [...userList.value, ...results]
    }
  }
  loading && loading.close()
}

const fetchDetail = async (userId, type = 'client_create', page) => {
  let loading
  if (page === 1) {
    loading = Loading.show({
      mask: false
    })
  }
  const payload = {
    page,
    user_id: userId,
    type
  }
  if (formState.dateRange && formState.dateRange.length > 0) {
    const [start, end] = formState.dateRange
    payload.date_range = [start.startOf('day').valueOf(), end.endOf('day').valueOf()].join(',')
  }
  const res = await dashboardApi.performanceDetail(payload)
  if (res && res.code === 0) {
    const { results, total, has_next } = res.data
    const list = [...detailInfo.value?.results || [], ...results]
    detailInfo.value = {
      title: `${typeConfigs[type].title}(${total})`,
      type,
      userId,
      results: list,
      has_next
    }
    isOpen.value = true
  }
  loading && loading.close()
}

const itemDetailClicked = (userId, type, count) => {
  if (!count) {
    return
  }
  fetchDetail(userId, type, 1)
}

const loadDetailMore = async () => {
  if (isDetailLoading.value) {
    return
  }
  isDetailLoading.value = true
  const { userId, type } = detailInfo.value
  detailPage.value += 1
  await fetchDetail(userId, type, detailPage.value)
  isDetailLoading.value = false
}

const loadMore = () => {
  page.value += 1
  fetchList(page.value)
}

onMounted(async () => {
  fetchList()
})

watch(() => formState, async () => {
  page.value = 1
  detailPage.value = 1
  fetchList()
}, { deep: true })

const setDateRange = (days) => {
  if (activeRangeTab.value === days) {
    activeRangeTab.value = null
    formState.dateRange = [dayjs().startOf('day'), dayjs().endOf('day')]
    return
  }

  const end = dayjs().subtract(1, 'day').endOf('day')
  let start

  if (days === -1) {
    start = end.startOf('day')
  } else if (days === -7) {
    start = end.subtract(6, 'day').startOf('day')
  } else if (days === -30) {
    start = end.subtract(29, 'day').startOf('day')
  }

  activeRangeTab.value = days

  formState.dateRange = [start, end]
}
const onPickerChange = () => {
  activeRangeTab.value = null
}
</script>
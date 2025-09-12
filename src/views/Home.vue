<template>
  <section class="pr-[20px] leading-none min-w-[1000px]" v-if="dashboard">
    <nav
      class="sticky flex items-center justify-between w-full top-0 px-[6px] py-[20px] bg-[#fafafad9] z-[10] leading-none backdrop-blur">
      <div class="text-[20px] font-bold leading-[30px]">
        <span>数据看板</span>
      </div>
    </nav>
    <div class="flex gap-[24px]">
      <div
        class="flex-1 flex flex-row bg-white rounded p-[12px] border border-1 border-gray-100 bg-gradient-to-br from-[#ebecffc7] to-70% to-[transparent]">
        <div
          class="flex flex-col justify-center items-center px-[24px] py-[10px] rounded outline-2 outline-dotted text-blue-600 bg-blue-600/3">
          <div class="rounded-full">
            <IconBase class="w-[32px] h-[32px]" name="userAdd" />
          </div>
          <div class="mt-[4px] text-[16px] font-medium tracking-wider">
            客源
          </div>
        </div>
        <div
          class="flex items-center pl-[20px] gap-[6px] flex-wrap flex-1 justify-start md:justify-around md:gap-[20px]">
          <div>
            <div class="text-[16px] font-medium text-gray-500">今日客源</div>
            <div class="flex place-items-baseline font-bold mt-[12px]">
              <span class="text-[32px] text-black">{{ dashboard.clients.today_count }}</span>
              <span class="ml-[6px] text-green-500 text-[15px]"
                :class="{ '!text-red-500': dashboard.clients.today_change < 0 }"
                v-if="dashboard.clients.today_change !== null">
                {{ dashboard.clients.today_change > 0 ? '+' : '' }}{{ dashboard.clients.today_change }}%
              </span>
            </div>
          </div>
          <div>
            <div class="text-[16px] font-medium text-gray-500">今日跟进</div>
            <div class="flex place-items-baseline font-bold mt-[12px]">
              <span class="text-[32px] text-black">{{ dashboard.clients.totay_tracking_count }}</span>
            </div>
          </div>
          <div>
            <div class="text-[16px] font-medium text-gray-500">本周客源</div>
            <div class="flex place-items-baseline font-bold mt-[12px]">
              <span class="text-[32px] text-black">{{ dashboard.clients.week_count }}</span>
              <span class="ml-[6px] text-green-500 text-[15px]"
                :class="{ '!text-red-500': dashboard.clients.week_change < 0 }"
                v-if="dashboard.clients.week_change !== null">
                {{ dashboard.clients.week_change > 0 ? '+' : '' }}{{ dashboard.clients.week_change }}%
              </span>
            </div>
          </div>
          <div>
            <div class="text-[16px] font-medium text-gray-500">总客源</div>
            <div class="flex place-items-baseline font-bold mt-[12px]">
              <span class="text-[32px] text-black">{{ dashboard.clients.total_count }}</span>
            </div>
          </div>
        </div>
      </div>
      <div
        class="flex-1 flex flex-row bg-white rounded p-[12px] border border-1 border-gray-100 bg-gradient-to-br from-[#ebecffc7] to-70% to-[transparent]">
        <div
          class="flex flex-col justify-center items-center px-[24px] py-[10px] rounded outline-2 outline-dotted text-blue-600 bg-blue-600/3">
          <div class="rounded-full">
            <IconBase class="w-[32px] h-[32px]" name="userAdd" />
          </div>
          <div class="mt-[4px] text-[16px] font-medium tracking-wider">
            房源
          </div>
        </div>
        <div
          class="flex items-center pl-[20px] gap-[6px] flex-wrap flex-1 justify-start md:justify-around md:gap-[20px]">
          <div>
            <div class="text-[16px] font-medium text-gray-500">今日房源</div>
            <div class="flex place-items-baseline font-bold mt-[12px]">
              <span class="text-[32px] text-black">{{ dashboard.houses.today_count }}</span>
              <span class="ml-[6px] text-green-500 text-[15px]"
                :class="{ '!text-red-500': dashboard.houses.today_change < 0 }"
                v-if="dashboard.houses.today_change !== null">
                {{ dashboard.houses.today_change > 0 ? '+' : '' }}{{ dashboard.houses.today_change }}%
              </span>
            </div>
          </div>
          <div>
            <div class="text-[16px] font-medium text-gray-500">今日跟进</div>
            <div class="flex place-items-baseline font-bold mt-[12px]">
              <span class="text-[32px] text-black">{{ dashboard.houses.totay_tracking_count }}</span>
            </div>
          </div>
          <div>
            <div class="text-[16px] font-medium text-gray-500">本周房源</div>
            <div class="flex place-items-baseline font-bold mt-[12px]">
              <span class="text-[32px] text-black">{{ dashboard.houses.week_count }}</span>
              <span class="ml-[6px] text-green-500 text-[15px]"
                :class="{ '!text-red-500': dashboard.houses.week_change < 0 }"
                v-if="dashboard.houses.week_change !== null">
                {{ dashboard.houses.week_change > 0 ? '+' : '' }}{{ dashboard.houses.week_change }}%
              </span>
            </div>
          </div>
          <div>
            <div class="text-[16px] font-medium text-gray-500">总房源</div>
            <div class="flex place-items-baseline font-bold mt-[12px]">
              <span class="text-[32px] text-black">{{ dashboard.houses.total_count }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="mt-[18px] flex gap-[24px]">
      <!-- <div class="flex-1 bg-white rounded p-[24px] border border-1 border-gray-100">
        <div class="relative flex-1 bg-white rounded p-[24px] border border-1 border-gray-100 flex flex-col">
        <svg class="absolute inset-0 size-full stroke-gray-900/10" fill="none">
          <defs>
            <pattern id="pattern-e14a" x="0" y="0" width="10" height="10" patternUnits="userSpaceOnUse">
              <path d="M-3 13 15-5M-5 5l18-18M-1 21 17 3"></path>
            </pattern>
          </defs>
          <rect stroke="none" fill="url(#pattern-e14a)" width="100%" height="100%"></rect>
        </svg>
        <div class="text-[18px] font-medium text-[var(--color-text)] relative">
          今日待办
        </div>
          <h1 class="flex flex-1 flex-col text-center text-gray-200 items-center justify-center relative">
            <div class="text-6xl mb-[20px]">👷🏾‍♂️</div>
            <div class="text-3xl">正在建设中...</div>
          </h1>
          <div class="mt-[8px]">
            <ul role="list" class="divide-y divide-gray-100">
              <li class="py-3 sm:py-4">
                <div class="flex items-center space-x-4">
                  <div class="flex-shrink-0">
                    <img class="w-8 h-8 rounded-full"
                      src="https://flowbite.com/docs/images/people/profile-picture-1.jpg" alt="Neil image" />
                  </div>
                  <div class="flex-1 min-w-0">
                    <p class="text-sm font-medium text-gray-900 truncate">
                      Neil Sims
                    </p>
                    <p class="text-sm text-gray-500 truncate dark:text-gray-400">
                      email@windster.com
                    </p>
                  </div>
                  <div class="inline-flex items-center text-base font-semibold text-gray-900">
                    $320
                  </div>
                </div>
              </li>
              <li class="py-3 sm:py-4">
                <div class="flex items-center space-x-4">
                  <div class="flex-shrink-0">
                    <img class="w-8 h-8 rounded-full"
                      src="https://flowbite.com/docs/images/people/profile-picture-3.jpg" alt="Bonnie image" />
                  </div>
                  <div class="flex-1 min-w-0">
                    <p class="text-sm font-medium text-gray-900 truncate">
                      Bonnie Green
                    </p>
                    <p class="text-sm text-gray-500 truncate">
                      email@windster.com
                    </p>
                  </div>
                  <div class="inline-flex items-center text-base font-semibold text-gray-900">
                    $3467
                  </div>
                </div>
              </li>
              <li class="py-3 sm:py-4">
                <div class="flex items-center space-x-4">
                  <div class="flex-shrink-0">
                    <img class="w-8 h-8 rounded-full"
                      src="https://flowbite.com/docs/images/people/profile-picture-2.jpg" alt="Michael image" />
                  </div>
                  <div class="flex-1 min-w-0">
                    <p class="text-sm font-medium text-gray-900 truncate">
                      Michael Gough
                    </p>
                    <p class="text-sm text-gray-500 truncate dark:text-gray-400">
                      email@windster.com
                    </p>
                  </div>
                  <div class="inline-flex items-center text-base font-semibold text-gray-900">
                    $67
                  </div>
                </div>
              </li>
              <li class="py-3 sm:py-4">
                <div class="flex items-center space-x-4">
                  <div class="flex-shrink-0">
                    <img class="w-8 h-8 rounded-full"
                      src="https://flowbite.com/docs/images/people/profile-picture-4.jpg" alt="Lana image" />
                  </div>
                  <div class="flex-1 min-w-0">
                    <p class="text-sm font-medium text-gray-900 truncate">
                      Lana Byrd
                    </p>
                    <p class="text-sm text-gray-500 truncate dark:text-gray-400">
                      email@windster.com
                    </p>
                  </div>
                  <div class="inline-flex items-center text-base font-semibold text-gray-900">
                    $367
                  </div>
                </div>
              </li>
              <li class="py-3 sm:py-4">
                <div class="flex items-center space-x-4">
                  <div class="flex-shrink-0">
                    <img class="w-8 h-8 rounded-full"
                      src="https://flowbite.com/docs/images/people/profile-picture-4.jpg" alt="Lana image" />
                  </div>
                  <div class="flex-1 min-w-0">
                    <p class="text-sm font-medium text-gray-900 truncate">
                      Lana Byrd
                    </p>
                    <p class="text-sm text-gray-500 truncate dark:text-gray-400">
                      email@windster.com
                    </p>
                  </div>
                  <div class="inline-flex items-center text-base font-semibold text-gray-900">
                    $367
                  </div>
                </div>
              </li>
              <li class="pt-3 pb-0 sm:pt-4">
                <div class="flex items-center space-x-4">
                  <div class="flex-shrink-0">
                    <img class="w-8 h-8 rounded-full"
                      src="https://flowbite.com/docs/images/people/profile-picture-5.jpg" alt="Thomas image" />
                  </div>
                  <div class="flex-1 min-w-0">
                    <p class="text-sm font-medium text-gray-900 truncate">
                      Thomes Lean
                    </p>
                    <p class="text-sm text-gray-500 truncate dark:text-gray-400">
                      email@windster.com
                    </p>
                  </div>
                  <div class="inline-flex items-center text-base font-semibold text-gray-900">
                    $2367
                  </div>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div> -->
      <div
        class="relative flex-1 bg-white rounded p-[24px] border border-1 border-gray-100 flex flex-col min-h-[500px]">
        <div class="relative flex justify-between">
          <div class="text-[18px] font-medium text-[var(--color-text)]">{{ durationOptions[activeDurationIndex].label}}之星</div>
          <div
            class="flex border text-[12px] outline-1 outline-[#d9d9d9] bg-white rounded cursor-pointer overflow-hidden translate-y-[-5px]">
            <span class="py-[5px] px-[10px]" @click="handleDurationChange(item.value)"
              :class="{ '!text-white bg-gray-700': activeDurationIndex === index, 'border-r': index !== durationOptions.length - 1 }"
              v-for="(item, index) in durationOptions" :key="item.value">{{ item.label }}</span>
          </div>
        </div>
        <div>
          <ul role="list" class="flex flex-col gap-y-[6px] mt-[12px]">
            <template v-for="(item, index) in starUserList" :key="index">
              <li
                class="relative flex p-[10px] py-[6px] bg-[#f9f9f9] rounded border border-1 border-gray-100"
                v-if="item.total_count > 0"
              >
                <div class="flex items-center">
                  <div class="w-[42px] h-[42px] flex-none rounded-full bg-gray-50">
                    <Avatar class="w-full h-full rounded-full object-cover" :src="item.avatar" />
                  </div>
                  <div class="ml-[12px]">
                    <p class="flex items-center text-[15px] font-medium text-gray-900">
                      <span>{{ item.name }}<span class="text-gray-400 text-[13px]" v-if="item.alias">({{ item.alias }})</span></span>
                    </p>
                    <div class="inline-block text-[12px] text-red-400 font-medium mt-[6px]">🔥 活跃度 <span class="font-bold">{{item.total_count}}°</span></div>
                  </div>
                  <div class="absolute right-[10px] top-1/2 -translate-y-1/2 size-[24px] text-center">
                    <img src="https://cdn.amillion.cn/miniapp/dist/1.7d40f8955c.png" class="w-full h-full block object-contain" v-if="index === 0" />
                    <img src="https://cdn.amillion.cn/miniapp/dist/2.8ab5e8126d.png" class="w-full h-full block object-contain" v-else-if="index === 1" />
                    <img src="https://cdn.amillion.cn/miniapp/dist/3.32a67b7dad.png" class="w-full h-full block object-contain" v-else-if="index === 2" />
                    <div class="rounded-full size-[20px] font-medium text-gray-500 text-[13px] leading-[20px]" v-else>{{ index + 1 }}</div>
                  </div>
                </div>
              </li>
              <li class="relative flex p-[10px] py-[6px] bg-[#f9f9f9] rounded border-dashed border border-1 border-gray-200" v-else>
                <div class="flex items-center">
                  <div class="w-[42px] h-[42px] flex-none rounded-full bg-gray-200/50 outline-dashed outline-1 outline-gray-200"></div>
                  <div class="ml-[12px] flex-1">
                    <p class="flex items-center text-[15px] font-medium bg-gray-200/50 h-[15px] w-[120px] outline-dashed outline-1 outline-gray-200"></p>
                    <div class="text-[12px] text-red-400 font-medium mt-[6px] bg-red-100/40 h-[12px] w-[90px] outline-dashed outline-1 outline-red-100"></div>
                  </div>
                </div>
                <div class="absolute right-[10px] top-1/2 -translate-y-1/2 rounded-full bg-gray-200/50 text-white size-[24px] text-center leading-[24px] font-bold"></div>
              </li>
            </template>
          </ul>
        </div>
      </div>
      <div class="relative flex-1 bg-white rounded p-[24px] border border-1 border-gray-100 flex flex-col overflow-hidden">
        <div class="text-[18px] font-medium text-[var(--color-text)] relative">
          最新动态
        </div>
        <div class="mt-[12px] flex flex-col divide-y divide-gray-100/50">
          <div class="py-[12px]" v-for="(item, index) in newsList" :key="index">
            <div class="flex text-gray-600 text-[13px]">
              <div class="w-[32px] h-[32px] shrink-0">
                <Avatar class="w-full h-full rounded-full object-cover" :src="item.creator.avatar" />
              </div>
              <div class="ml-[8px] overflow-hidden">
                <div class="text-[13px] text-gray-500">
                  <span class="font-medium">{{ item.creator.name }}<span class="text-[12px] text-gray-400" v-if="item.creator.alias">({{ item.creator.alias }})</span></span>
                  <span class="ml-[12px] text-[12px]">{{ formatTimeAgo(item.created_at) }}</span>
                </div>
                <div class="text-[12px] mt-[6px] text-gray-700 leading-[1.2] font-medium">{{ item.content }}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="relative flex-1 bg-white rounded p-[24px] border border-1 border-gray-100 flex flex-col">
        <svg class="absolute inset-0 size-full stroke-gray-900/10" fill="none">
          <defs>
            <pattern id="pattern-e14a" x="0" y="0" width="10" height="10" patternUnits="userSpaceOnUse">
              <path d="M-3 13 15-5M-5 5l18-18M-1 21 17 3"></path>
            </pattern>
          </defs>
          <rect stroke="none" fill="url(#pattern-e14a)" width="100%" height="100%"></rect>
        </svg>
        <div class="text-[18px] font-medium text-[var(--color-text)] relative">
          今日待办
        </div>
        <h1 class="flex flex-1 flex-col text-center text-gray-200 items-center justify-center relative">
          <div class="text-6xl mb-[20px]">👷🏾‍♂️</div>
          <div class="text-3xl">正在建设中...</div>
        </h1>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { dashboardApi } from '@/services'
import { formatTimeAgo } from '@/utils/helper'

const dashboard = ref(null)

const durationOptions = [
  {
    label: '今日',
    value: 'today'
  },
  {
    label: '本周',
    value: 'week'
  },
  {
    label: '本月',
    value: 'month'
  }
]

const activeDurationIndex = ref(0)
const starUserList = ref([])
const newsList = ref([])
const fetchNewsListTimer = ref(null)

const handleDurationChange = (value) => {
  if (value === durationOptions[activeDurationIndex.value].value) {
    return
  }
  activeDurationIndex.value = durationOptions.findIndex(item => item.value === value)
  fetchStarList()
}

const fetchData = async () => {
  const res = await dashboardApi.index()
  if (res && res.code === 0) {
    dashboard.value = res.data
  }
}

const fetchStarList = async () => {
  const type = durationOptions[activeDurationIndex.value].value
  let date_range = ''
  if (type === 'week') {
    // 取本周开始、结束时间戳
    date_range = [
      new Date().setDate(new Date().getDate() - new Date().getDay()),
      new Date().setDate(new Date().getDate() + (6 - new Date().getDay()))
    ].join(',')
  } else if (type === 'month') {
    // 取本月开始、结束时间戳
    date_range = [
      new Date(new Date().getFullYear(), new Date().getMonth(), 1).getTime(),
      new Date(new Date().getFullYear(), new Date().getMonth() + 1, 0).getTime()
    ].join(',')
  }
  const payload = {
    page_size: 10
  }
  if (date_range) {
    payload.date_range = date_range
  }
  const res = await dashboardApi.performance(payload)
  if (res && res.code === 0) {
    starUserList.value = res.data.results
  }
}

const fetchNews = async () => {
  const res = await dashboardApi.news()
  if (res && res.code === 0) {
    newsList.value = res.data.results
  }
}

onMounted(async () => {
  fetchData()
  fetchStarList()
  fetchNews()
  fetchNewsListTimer.value = setInterval(() => {
    fetchNews()
  }, 10000)
})

onUnmounted(() => {
  clearInterval(fetchNewsListTimer.value)
})
</script>

<template>
  <section class="pr-[20px] leading-none" v-if="dashboard">
    <nav
      class="sticky flex items-center justify-between w-full top-0 px-[6px] py-[20px] bg-[#fafafad9] z-[10] leading-none backdrop-blur">
      <div class="text-[20px] font-bold leading-[30px]">
        <span>数据看板</span>
      </div>
    </nav>
    <div class="flex gap-[24px]">
      <div class="flex-1 flex flex-row bg-white rounded p-[12px] border border-1 border-gray-100 bg-gradient-to-br from-[#ebecffc7] to-70% to-[transparent]">
        <div class="flex flex-col justify-center items-center px-[24px] py-[10px] rounded outline-2 outline-dotted text-blue-600 bg-blue-600/3">
          <div class="rounded-full">
            <IconBase class="w-[32px] h-[32px]" name="userAdd" />
          </div>
          <div class="mt-[4px] text-[16px] font-medium tracking-wider">
            客源
          </div>
        </div>
        <div class="flex items-center pl-[20px] gap-[6px] flex-wrap flex-1 justify-start md:justify-around md:gap-[20px]">
          <div>
            <div class="text-[16px] font-medium text-gray-500">今日客源</div>
            <div class="flex place-items-baseline font-bold mt-[12px]">
              <span class="text-[32px] text-black">{{ dashboard.clients.today_count }}</span>
              <span class="ml-[6px] text-green-500 text-[15px]" :class="{'!text-red-500': dashboard.clients.today_change < 0}" v-if="dashboard.clients.today_change !== null">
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
              <span class="ml-[6px] text-green-500 text-[15px]" :class="{'!text-red-500': dashboard.clients.week_change < 0}" v-if="dashboard.clients.week_change !== null">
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
      <div class="flex-1 flex flex-row bg-white rounded p-[12px] border border-1 border-gray-100 bg-gradient-to-br from-[#ebecffc7] to-70% to-[transparent]">
        <div class="flex flex-col justify-center items-center px-[24px] py-[10px] rounded outline-2 outline-dotted text-blue-600 bg-blue-600/3">
          <div class="rounded-full">
            <IconBase class="w-[32px] h-[32px]" name="userAdd" />
          </div>
          <div class="mt-[4px] text-[16px] font-medium tracking-wider">
            房源
          </div>
        </div>
        <div class="flex items-center pl-[20px] gap-[6px] flex-wrap flex-1 justify-start md:justify-around md:gap-[20px]">
          <div>
            <div class="text-[16px] font-medium text-gray-500">今日房源</div>
            <div class="flex place-items-baseline font-bold mt-[12px]">
              <span class="text-[32px] text-black">{{ dashboard.houses.today_count }}</span>
              <span class="ml-[6px] text-green-500 text-[15px]" :class="{'!text-red-500': dashboard.houses.today_change < 0}" v-if="dashboard.houses.today_change !== null">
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
              <span class="ml-[6px] text-green-500 text-[15px]" :class="{'!text-red-500': dashboard.houses.week_change < 0}" v-if="dashboard.houses.week_change !== null">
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
      <div class="relative flex-1 bg-white rounded p-[24px] border border-1 border-gray-100 flex flex-col min-h-[500px]">
        <svg class="absolute inset-0 size-full stroke-gray-900/10" fill="none">
          <defs>
            <pattern id="pattern-e14a" x="0" y="0" width="10" height="10" patternUnits="userSpaceOnUse">
              <path d="M-3 13 15-5M-5 5l18-18M-1 21 17 3"></path>
            </pattern>
          </defs>
          <rect stroke="none" fill="url(#pattern-e14a)" width="100%" height="100%"></rect>
        </svg>
        <div class="text-[18px] font-medium text-[var(--color-text)] relative">
          今日之星
        </div>
        <h1 class="flex flex-1 flex-col text-center text-gray-200 items-center justify-center relative">
          <div class="text-6xl mb-[20px]">👷🏾‍♂️</div>
          <div class="text-3xl">正在建设中...</div>
        </h1>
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
      <div class="relative flex-1 bg-white rounded p-[24px] border border-1 border-gray-100 flex flex-col">
        <svg class="absolute inset-0 size-full" fill="none">
          <defs>
            <pattern id="pattern-e14a" x="0" y="0" width="10" height="10" patternUnits="userSpaceOnUse">
              <path d="M-3 13 15-5M-5 5l18-18M-1 21 17 3"></path>
            </pattern>
          </defs>
          <rect stroke="none" fill="url(#pattern-e14a)" width="100%" height="100%"></rect>
        </svg>
        <div class="text-[18px] font-medium text-[var(--color-text)] relative">
          最新动态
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
import { ref, onMounted } from 'vue'
import { dashboardApi } from '@/services'

const dashboard = ref(null)

const fetchData = async () => {
  const res = await dashboardApi.index()
  if (res && res.code === 0) {
    dashboard.value = res.data
  }
}

onMounted(async () => {
  fetchData()
})
</script>

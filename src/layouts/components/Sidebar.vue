<template>
  <aside class="relative w-[230px] flex flex-col justify-between">
    <div class="flex-1 px-[20px] py-[12px] overflow-auto">
      <h1 class="flex items-center text-xl pt-[8px] pl-[0px] text-gray-900 mb-0">
        <img class="block w-[36px] h-[36px] mr-[12px]" src="https://admin.amillion.cn/logo.svg" />
        <div class="leading-none">
          <div>好好选房</div>
        </div>
      </h1>
      <div class="flex w-full flex-col gap-y-2 mt-[24px] font-bold text-gray-600">
        <router-link :to="item.path" v-slot="{ isActive }" class="rounded" v-for="(item, index) in mainMenus"
          :key="index">
          <div class="flex items-center py-[8px] px-[16px]">
            <div class="w-[32px] h-[32px] bg-white rounded flex items-center justify-center shadow"
              :class="{ '!bg-blue-500 text-white shadow-none': isActive }">
              <IconBase width="24" height="24" :name="item.icon" />
            </div>
            <div class="ml-[20px] leading-none">{{ item.name }}</div>
          </div>
        </router-link>
      </div>
      <div class="font-bold mt-[24px] mb-[12px] text-[18px] text-gray-400">账户</div>
      <div class="flex flex-col gap-y-4 font-bold text-gray-600">
        <router-link :to="item.path" v-slot="{ isActive }" class="rounded" v-for="(item, index) in accountMenus"
          :key="index">
          <div class="flex items-center py-[8px] px-[16px]">
            <div class="w-[32px] h-[32px] bg-white rounded flex items-center justify-center shadow"
              :class="{ '!bg-blue-500 text-white shadow-none': isActive }">
              <IconBase width="24" height="24" :name="item.icon" />
            </div>
            <div class="ml-[20px] leading-none">{{ item.name }}</div>
          </div>
        </router-link>
      </div>
      <div class="font-bold mt-[24px] mb-[12px] text-[18px] text-gray-400">快捷操作</div>
      <div class="flex flex-col gap-y-4 font-bold text-gray-600">
        <a class="group rounded-full cursor-pointer hover:bg-white hover:text-black hover:inset-ring-2"
          v-for="(item, index) in shortcutsMenus" :key="index" @click="shortcutsMenuClicked(item)">
          <div class="flex items-center py-[8px] px-[16px]">
            <div
              class="w-[32px] h-[32px] bg-white rounded flex items-center justify-center shadow group-hover:shadow-none">
              <IconBase width="24" height="24" :name="item.icon" />
            </div>
            <div class="ml-[20px] leading-none">{{ item.name }}</div>
          </div>
        </a>
      </div>
    </div>
    <div class="leading-none px-[16px] py-[10px]">
      <a-popover trigger="click">
        <template #content>
          <div class="w-[170px]">
            <div class="text-center py-[2px] color-black font-bold cursor-pointer hover:text-blue-500" @click="hide">退出登录</div>
          </div>
        </template>
        <div class="flex items-center cursor-pointer p-[6px] rounded-full hover:bg-gray-200">
          <div class="w-[48px] h-[48px] rounded-full bg-gray-300 shrink-0"></div>
          <div class="ml-[12px] overflow-hidden">
            <div class="text-[16px] font-bold">房好好</div>
            <div class="text-[12px] mt-[6px] text-gray-400 whitespace-nowrap overflow-hidden text-ellipsis">心选好房房产中介公司</div>
          </div>
        </div>
      </a-popover>
    </div>
  </aside>
</template>

<script setup>
import { useHouseFormStore, useClientFormStore } from '@/stores/form';
const houseFormStore = useHouseFormStore()
const clientFormStore = useClientFormStore()

const shortcutsMenuClicked = (item) => {
  if (item.id === 'newHouse') {
    houseFormStore.show()
  } else if (item.id === 'newClient') {
    clientFormStore.show()
  }
}

const mainMenus = [
  {
    name: '首页',
    path: '/',
    icon: 'home'
  },
  {
    name: '房源',
    path: '/houses',
    icon: 'building'
  },
  {
    name: '客源',
    path: '/clients',
    icon: 'users'
  }
]
const accountMenus = [
  {
    name: '账号中心',
    path: '/accounts',
    icon: 'userGroup'
  },
  {
    name: '消息提醒',
    path: '/notifications',
    icon: 'notification'
  },
  {
    name: '设置',
    path: '/settings',
    icon: 'setting'
  }
]

const shortcutsMenus = [
  {
    id: 'newHouse',
    name: '新增房源',
    path: '/',
    icon: 'userAdd'
  },
  {
    id: 'newClient',
    name: '新增客源',
    path: '/',
    icon: 'houseAdd'
  },
]
</script>

<style scoped>
.router-link-active {
  color: #141414;
  background-color: #fff;
  box-shadow: 0 20px 27px rgba(0, 0, 0, .05);
}

.activeIcons {
  background-color: blue;
}
</style>

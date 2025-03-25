<template>
  <aside class="relative w-[230px] flex flex-col justify-between">
    <div class="flex-1 px-[20px] py-[10px] overflow-auto">
      <h1 class="flex items-center text-[22px] pt-[8px] text-black mb-0 pb-[16px] border-b border-gray-100">
        <img class="block w-[36px] h-[36px] mr-[12px]" src="https://cdn.amillion.cn/saas/assets/haohao-logo.svg" />
        <div class="leading-none pt-[2px]">
          <img class="block h-[32px] mr-[12px]" src="https://cdn.amillion.cn/saas/assets/logo-text.png" />
        </div>
      </h1>
      <div class="flex w-full flex-col gap-y-[8px] mt-[16px] font-bold text-gray-600">
        <router-link :to="item.path" v-slot="{ isActive }" v-for="(item, index) in mainMenus" :key="index">
          <div class="flex items-center rounded py-[8px] px-[16px]"
            :class="{ 'text-black bg-white shadow-xl shadow-black/2': isActive }">
            <div class="w-[32px] h-[32px] bg-white rounded flex items-center justify-center shadow shadow-black/6"
              :class="{ '!bg-(--color-primary) text-white shadow-none': isActive }">
              <IconBase width="24" height="24" :name="item.icon" />
            </div>
            <div class="ml-[20px] leading-none">{{ item.name }}</div>
          </div>
        </router-link>
      </div>
      <div class="font-bold mt-[24px] mb-[12px] text-[18px] text-gray-400">账户</div>
      <div class="flex flex-col gap-y-[8px] font-bold text-gray-600">
        <router-link :to="item.path" v-slot="{ isActive }" v-for="(item, index) in accountMenus" :key="index">
          <div class="flex items-center py-[8px] px-[16px]"
            :class="{ 'text-black bg-white shadow-xl shadow-black/2': isActive }">
            <div class="w-[32px] h-[32px] bg-white rounded flex items-center justify-center shadow shadow-black/6"
              :class="{ '!bg-(--color-primary) text-white shadow-none': isActive }">
              <IconBase width="24" height="24" :name="item.icon" />
            </div>
            <div class="relative ml-[20px] leading-none">
              <span>{{ item.name }}</span>
              <span class="absolute top-[50%] right-[-32px] translate-y-[-50%] rounded-full text-white bg-red-500 px-[4px] text-[11px] min-w-[24px] h-[16px] text-center leading-[16px]" v-if="item.path === '/notifications'">10</span>
            </div>
          </div>
        </router-link>
      </div>
      <div class="font-bold mt-[24px] mb-[12px] text-[18px] text-gray-400">快捷操作</div>
      <div class="flex flex-col gap-y-[8px] font-bold text-gray-600">
        <a class="group rounded-full cursor-pointer hover:bg-white hover:text-black hover:inset-ring-2"
          v-for="(item, index) in shortcutsMenus" :key="index" @click="shortcutsMenuClicked(item)">
          <div class="flex items-center py-[8px] px-[16px]">
            <div
              class="w-[32px] h-[32px] bg-white rounded flex items-center justify-center shadow shadow-black/6 group-hover:shadow-none">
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
            <div class="flex justify-center py-[2px] color-black font-bold cursor-pointer hover:text-(--color-primary)"
              @click="logout">
              <IconBase width="20" height="20" name="logout" />
              <span class="ml-[8px]">退出登录</span>
            </div>
          </div>
        </template>
        <div class="flex items-center cursor-pointer p-[6px] rounded-full hover:bg-gray-200" v-if="userStore.user">
          <div class="w-[48px] h-[48px] rounded-full bg-gray-300 shrink-0">
            <img class="w-full h-full object-cover rounded-full" :src="userStore.user.avatar || DEFAULT_AVATAR_URL" />
          </div>
          <div class="ml-[12px] overflow-hidden">
            <div class="text-[16px] font-bold">{{  userStore.user.name  }}</div>
            <div class="text-[12px] mt-[6px] text-gray-400 whitespace-nowrap overflow-hidden text-ellipsis">
              {{ userStore.user.org_info.name }}
            </div>
          </div>
        </div>
      </a-popover>
    </div>
  </aside>
</template>

<script setup>
import { accountApi } from '@/services'
import { useUserStore } from '@/stores/user'
import { DEFAULT_AVATAR_URL } from '@/config'
import { useHouseFormStore, useClientFormStore } from '@/stores/form';
const houseFormStore = useHouseFormStore()
const clientFormStore = useClientFormStore()

const userStore = useUserStore()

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
    name: '客源',
    path: '/clients',
    icon: 'users'
  },
  {
    name: '房源',
    path: '/houses',
    icon: 'building'
  }
]
const accountMenus = [
  {
    name: '消息通知',
    path: '/notifications',
    icon: 'notification'
  },
  {
    name: '个人设置',
    path: '/settings',
    icon: 'setting'
  },
  {
    name: '账号中心',
    path: '/accounts',
    icon: 'userGroup'
  },
]

const shortcutsMenus = [
  {
    id: 'newClient',
    name: '新增客源',
    path: '/',
    icon: 'userAdd'
  },
  {
    id: 'newHouse',
    name: '新增房源',
    path: '/',
    icon: 'houseAdd'
  },
]

const logout = () => {
  accountApi.logout()
  location.replace('/login')
}
</script>

<script setup>
</script>

<template>
  <section class="pr-[20px] h-full overflow-y-auto" v-loadmore="loadMore" :loadMore-disabled="!hasNext"
    :loadmore-loading="loading" :loadmore-distance="100">
    <nav
      class="sticky flex justify-between w-full top-0 px-[6px] py-[20px] bg-(--color-bg)/95 z-10 leading-none backdrop-blur">
      <div class="text-[20px] font-bold flex items-center leading-[30px]">
        <span>账号中心</span>
      </div>
      <div @click="showModal" v-if="userStore.user && userStore.user.isAdmin">
        <div
          class="flex items-center gap-[4px] rounded-full px-[12px] py-[8px] font-bold cursor-pointer text-white bg-black text-[14px] transition-transform hover:scale-105">
          <IconBase width="18" height="18" name="plus" />
          <span>添加账号</span>
        </div>
      </div>
    </nav>
    <div class="bg-white rounded p-[20px] h-[2000px]">
      <div class="max-w-[800px] m-auto">
        <ul role="list" class="divide-y divide-gray-100">
          <li class="flex justify-between gap-x-6 py-5" v-for="(item, index) in userList" :key="index">
            <div class="flex min-w-0 gap-x-4 px-2">
              <div class="w-[48px] h-[48px] flex-none rounded-full bg-gray-100">
                <img class="block w-full h-full rounded-full" :src="item.avatar" v-if="item.avatar">
              </div>
              <div class="min-w-0 flex-auto">
                <p class="flex items-center text-[16px] font-semibold text-gray-900">
                  <span :class="{ 'text-gray-500': !item.is_active }">{{ item.name }}</span>
                  <span class="ml-[12px] text-[12px] bg-red-400 px-[6px] text-white rounded-[2px]"
                    v-if="!item.is_active">已停用</span>
                </p>
                <p class="mt-1 truncate text-[13px] text-gray-500">{{ rolesMap[item.role] }}</p>
              </div>
            </div>
            <div class="hidden shrink-0 sm:flex sm:flex-col sm:items-end">
              <a-popover title="更多操作" :open="activeMoreMenu === index" @openChange="onMoreMenuPopoverChange"
                trigger="click">
                <template #content>
                  <div class="leading-none text-[12px] flex flex-col gap-y-[8px]">
                    <div
                      class="px-[12px] py-[8px] border text-gray-600 font-medium rounded text-center cursor-pointer hover:opacity-90"
                      v-if="item.role !== 'user'" @click="onChangeRole(index, 'user')">
                      设为普通角色</div>
                    <div
                      class="px-[12px] py-[8px] border text-gray-600 font-medium rounded text-center cursor-pointer hover:opacity-90"
                      v-if="item.role !== 'admin'" @click="onChangeRole(index, 'admin')">
                      设为管理员</div>
                    <div
                      class="px-[12px] py-[8px] bg-blue-500 text-white font-medium rounded text-center cursor-pointer hover:opacity-90"
                      v-if="userStore.user.role === 'super'" @click="onChangeRole(index, 'super')">
                      设为超级管理员</div>
                    <div
                      class="px-[12px] py-[8px] bg-red-400 text-white font-medium rounded text-center cursor-pointer hover:opacity-90"
                      @click="onChangeAccountStatus(index)">
                      {{ item.is_active ? '停用该账号' : '启用该账号' }}
                    </div>
                  </div>
                </template>
                <div class="cursor-default text-gray-300"
                  :class="{ '!text-gray-600 !cursor-pointer hover:text-black': canChangeThisAccount(item.role) }"
                  @click="showMoreMenu(index)">
                  <IconBase width="18" height="18" name="more" />
                </div>
              </a-popover>
            </div>
          </li>
        </ul>
      </div>
    </div>
    <a-modal v-model:open="isModalOpen" title="创建账号" ok-text="创建" cancel-text="取消" @ok="handleOk">
      <div class="my-[20px]">
        <a-form layout="vertical" :model="formState">
          <a-form-item label="姓名">
            <a-input size="large" v-model:value="formState.name" placeholder="请输入姓名" :maxlength="6" />
          </a-form-item>
          <a-form-item label="角色">
            <a-radio-group v-model:value="formState.is_admin">
              <a-radio-button value="0">普通</a-radio-button>
              <a-radio-button value="1">管理员</a-radio-button>
            </a-radio-group>
          </a-form-item>
        </a-form>
      </div>
    </a-modal>
  </section>
</template>

<script setup>
import { ref, reactive } from "vue";
import { onMounted } from 'vue'
import { accountApi } from '@/services'
import { useUserStore } from '@/stores/user'
import { message } from 'ant-design-vue'

const loading = ref(false)
const hasNext = ref(false)
const page = ref(1)
const userList = ref([])
const userStore = useUserStore()
const formState = reactive({
  name: '',
  is_admin: '0',
})
const activeMoreMenu = ref(null);
const showMoreMenu = (index) => {
  if (canChangeThisAccount(userList.value[index].role)) {
    activeMoreMenu.value = index
  }
}
const closeMoreMenu = () => {
  activeMoreMenu.value = null
}
const onMoreMenuPopoverChange = (val) => {
  if (!val) {
    closeMoreMenu()
  }
}

const onChangeRole = (index, role) => {
  closeMoreMenu()
  const payload = { role }
  if (role === 'super') {
    payload.is_superuser = true
  } else if (role === 'admin') {
    payload.is_admin = true
  } else if (role === 'user') {
    payload.is_admin = false
    payload.is_superuser = false
  }
  updateAccount(index, payload)
}

const updateAccount = async (index, payload) => {
  closeMoreMenu()
  const item = userList.value[index]
  const res = await accountApi.manage(item.id, payload)
  if (res && res.code === 0) {
    userList.value[index] = {
      ...item,
      ...payload
    }
    message.success('修改成功')
  }
}

const onChangeAccountStatus = async (index) => {
  const item = userList.value[index]
  updateAccount(index, {
    is_active: !item.is_active,
  })
}

const canChangeThisAccount = (role) => {
  if (role === 'super') {
    return false
  }
  if (userStore.user.role === 'super') {
    return true
  }
  if (userStore.user.role ==='admin') {
    return role === 'user'
  }
  return true
}

const rolesMap = {
  'super': '超级管理员',
  'admin': '管理员',
  'user': '普通用户',
}

const fetchList = async (page = 1) => {
  loading.value = true
  const res = await accountApi.list({ page })
  if (res && res.code === 0) {
    const { results, next } = res.data
    hasNext.value = !!next
    userList.value = [...userList.value, ...results]
  }
  loading.value = false
}

const loadMore = () => {
  page.value += 1
  fetchList(page.value)
}

onMounted(async () => {
  fetchList()
})

const isModalOpen = ref(false);
const showModal = () => {
  isModalOpen.value = true;
}
const handleOk = () => {
  isModalOpen.value = false;
}
</script>

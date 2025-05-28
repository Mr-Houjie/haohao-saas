<template>
  <section class="pr-[20px] h-full overflow-y-auto"
      v-loadmore="loadMore"
      :loadMore-disabled="!hasNext"
      :loadmore-distance="100"
      @scroll="onScroll"
    >
    <nav
      class="sticky flex justify-between w-full top-0 px-[6px] py-[20px] bg-[#fafafad9] z-[10] leading-none backdrop-blur">
      <div class="text-[20px] font-bold flex items-center leading-[30px]">
        <span>账号中心</span>
        <span class="ml-1" v-if="totalUserCount"> ({{ totalUserCount }})</span>
      </div>
      <div @click="showModal" v-if="userStore.user && userStore.user.isAdmin">
        <div
          class="flex items-center gap-[4px] rounded-full px-[12px] py-[8px] font-bold cursor-pointer text-white bg-black text-[14px] transition-transform hover:scale-[1.05]">
          <IconBase width="18" height="18" name="plus" />
          <span>新增账号</span>
        </div>
      </div>
    </nav>
    <div class="bg-white rounded p-[20px] min-h-[calc(100vh-120px)] border border-1 border-gray-100">
      <div class="max-w-[800px] m-auto">
        <ul role="list" class="divide-y divide-gray-100">
          <li class="flex justify-between gap-x-6 py-5" v-for="(item, index) in userList" :key="index">
            <div class="flex min-w-0 gap-x-4 px-2">
              <div class="w-[48px] h-[48px] flex-none rounded-full bg-gray-100">
                <Avatar class="w-full h-full rounded-full object-cover" :src="item.avatar" />
              </div>
              <div class="min-w-0 flex-auto">
                <p class="flex items-center text-[16px] font-semibold text-gray-900">
                  <span :class="{ 'text-gray-500': !item.is_active }">
                    {{ item.name }}
                    <span class="text-gray-400" v-if="item.alias">({{ item.alias }})</span>
                  </span>
                  <span class="ml-[12px] text-[12px] bg-red-400 px-[6px] text-white rounded-[2px]"
                    v-if="!item.is_active">已停用</span>
                </p>
                <div class="mt-1 truncate text-[13px] text-gray-500">
                  [{{ ROLE_NAMES[item.role] }}<span v-if="item.permissionTexts">：{{ item.permissionTexts }}</span>] 
                  <span>@{{ item.username }}</span>
                </div>
              </div>
            </div>
            <div class="hidden shrink-0 sm:flex sm:flex-col sm:items-end" v-if="userStore.user && userStore.user.role !== 'user'">
              <a-popover title="" :open="activeMoreMenu === index" @openChange="onMoreMenuPopoverChange"
                trigger="click">
                <template #content>
                  <div class="leading-none text-[13px] flex flex-col gap-y-[7px] min-w-[160px]">
                    <div
                      class="px-[12px] py-[8px] border bg-gray-800 text-white font-medium rounded text-center cursor-pointer hover:opacity-90"
                      v-if="item.role === 'user' || userStore.user.role === 'super'" @click="editPermissions(index, item)">
                      编辑权限</div>
                    <!-- <div
                      class="px-[12px] py-[8px] border text-gray-600 font-medium rounded text-center cursor-pointer hover:opacity-90"
                      v-if="item.role !== 'user'" @click="onChangeRole(index, 'user')">
                      设为普通角色</div>
                    <div
                      class="px-[12px] py-[8px] border text-gray-600 font-medium rounded text-center cursor-pointer hover:opacity-90"
                      v-if="item.role !== 'admin' && item.is_active" @click="onChangeRole(index, 'admin')">
                      设为管理员</div> -->
                    <div
                      class="px-[12px] py-[8px] bg-blue-500 text-white font-medium rounded text-center cursor-pointer hover:opacity-90"
                      v-if="userStore.user.role === 'super' && item.is_active" @click="onChangeRole(index, 'super')">
                      转移超级管理员</div>
                    <div
                      class="px-[12px] py-[8px] bg-gray-400 text-white font-medium rounded text-center cursor-pointer hover:opacity-90"
                      v-if="userStore.user.role === 'super' && item.is_active" @click="onResetPassword(index)">
                      重置为默认密码</div>
                    <div
                      class="px-[12px] py-[8px] bg-red-400 text-white font-medium rounded text-center cursor-pointer hover:opacity-90"
                      @click="onChangeAccountStatus(index)">
                      {{ item.is_active ? '停用该账号' : '启用该账号' }}
                    </div>
                  </div>
                </template>
                <div class="cursor-default text-gray-200"
                  :class="{ 'text-gray-500 !cursor-pointer hover:text-black': canChangeThisAccount(item.role), 'text-black': activeMoreMenu === index }"
                  @click="showMoreMenu(index)">
                  <IconBase width="18" height="18" name="more" />
                </div>
              </a-popover>
            </div>
          </li>
        </ul>
      </div>
    </div>
    <a-modal v-model:open="isModalOpen" title="创建账号" ok-text="创建" cancel-text="取消" @ok="handleCreateUser">
      <div class="my-[20px]">
        <a-form :model="formState">
          <a-form-item label="">
            <div class="mb-2 font-medium text-sm">姓名</div>
            <a-input v-model:value="formState.name" placeholder="请输入姓名" :maxlength="6" />
          </a-form-item>
          <a-form-item label="">
            <div class="mb-2 font-medium text-sm">角色</div>
            <a-radio-group v-model:value="formState.is_admin" :options="rolesByCreate" />
          </a-form-item>
          <div class="bg-gray-100 p-[12px] rounded mt-[-12px]" v-if="!formState.is_admin">
            <div class="mb-2 font-medium text-[13px] text-gray-500">配置权限</div>
            <a-checkbox-group v-model:value="formState.permissions" :options="permissionConst.options" />
          </div>
        </a-form>
      </div>
    </a-modal>
    <a-modal v-model:open="permissionModalVisible" title="编辑权限" ok-text="确认" cancel-text="取消" @ok="handlePermisson">
      <div class="my-[20px]">
        <a-form :model="permissionFormState">
          <a-form-item label="">
            <div class="mb-2 font-medium text-sm">角色</div>
            <a-radio-group v-model:value="permissionFormState.is_admin" :options="rolesByCreate" />
          </a-form-item>
          <div class="bg-gray-100 p-[12px] rounded mt-[-12px]" v-if="!permissionFormState.is_admin">
            <div class="mb-2 font-medium text-[13px] text-gray-500">配置权限</div>
            <a-checkbox-group v-model:value="permissionFormState.permissions" :options="permissionConst.options" />
          </div>
        </a-form>
      </div>
    </a-modal>
    <a-modal v-model:open="isUserInfoModalOpen" :maskClosable="false" :width="350" title="" :footer="null">
      <div class="my-[20px] px-[24px]">
        <div class="flex items-center text-[18px] font-bold leading-none">
          <IconBase width="20" height="20" name="user" />
          <span class="ml-[8px]">账号登录信息</span>
        </div>
        <div class="my-[24px] p-[20px] bg-gray-100 rounded">
          <div class="flex text-[15px]">
            <div class="font-bold min-w-[60px]">企业码</div>
            <div class="text-gray-600">{{ createdUserInfo.org_info.id }}</div>
          </div>
          <div class="flex mt-[12px] text-[15px]">
            <div class="font-bold min-w-[60px]">姓名</div>
            <div class="text-gray-600">{{ createdUserInfo.name }}</div>
          </div>
          <div class="flex mt-[12px] text-[15px]">
            <div class="font-bold min-w-[60px]">密码</div>
            <div class="text-gray-600">{{ createdUserInfo.password }}</div>
          </div>
        </div>
        <div class="text-gray-500 text-[12px] mt-[24px]">请将该信息发送给对方进行登录</div>
        <div class="mt-[8px]">
          <button
            class="w-full rounded-md cursor-pointer bg-blue-600 px-3 py-2 font-semibold !text-white shadow-xs hover:bg-blue-500"
            @click="copyUserInfo(createdUserInfo)"
          >复制账户信息给对方</button>
        </div>
      </div>
    </a-modal>
  </section>
</template>

<script setup>
import { ref, reactive } from "vue";
import { onMounted } from 'vue'
import { debounce } from '@/utils/helper'
import { accountApi } from '@/services'
import { useUserStore } from '@/stores/user'
import { ROLE_NAMES } from '@/config'
import Loading from '@/components/loading'
import { message, Modal } from 'ant-design-vue'
import { permissionConst } from "@/constants/form";

const hasNext = ref(false)
const page = ref(1)
const userList = ref([])
const totalUserCount = ref(null)
const userStore = useUserStore()
const formState = reactive({
  name: '',
  is_admin: false,
  permissions: [],
})
const permissionFormState = reactive({})
const permissionModalVisible = ref(false)
const activeMoreMenu = ref(null);
const isModalOpen = ref(false);
const isUserInfoModalOpen = ref(false)
const createdUserInfo = ref({})

const rolesByCreate = [
  {
    label: '普通账号',
    value: false
  },
  {
    label: '管理员',
    value: true
  }
]

const showMoreMenu = (index) => {
  if (canChangeThisAccount(userList.value[index].role)) {
    activeMoreMenu.value = index
  } else {
    message.warning('你没有权限修改该账号')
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

const editPermissions = (index, item) => {
  closeMoreMenu()
  permissionModalVisible.value = true
  permissionFormState.index = index
  permissionFormState.is_admin = item.role === 'admin'
  permissionFormState.permissions = item.permissions
}

const onResetPassword = (index) => {
  Modal.confirm({
    title: '提示',
    content: '确认将该账号密码重置为Aa123456？',
    okText: '确认',
    cancelText: '取消',
    onOk: async () => {
      const { id } = userList.value[index]
      const res = await accountApi.resetPassword({ id })
      if (res.code === 0) {
        message.success('重置成功')
      }
    }
  })
}

const handlePermisson = async () => {
  const { is_admin, permissions, index } = permissionFormState
  await updateAccount(index, {
    is_admin,
    permissions: is_admin ? [] : permissions,
    role: is_admin? 'admin' : 'user',
  })
  permissionModalVisible.value = false
  fetchList()
}

const onChangeRole = (index, role) => {
  closeMoreMenu()
  const payload = { role }
  let content = ''
  const name = userList.value[index].name
  if (role === 'super') {
    payload.is_admin = true
    payload.is_superuser = true
    content = `是否将超级管理员权限转移给「${name}」？转移后您将失去超级管理员权限`
  } else if (role === 'admin') {
    content = `是否确认给「${name}」添加管理员权限？`
    payload.is_admin = true
  } else if (role === 'user') {
    content = `是否确认将「${name}」设为普通账号？`
    payload.is_admin = false
    payload.is_superuser = false
  }
  Modal.confirm({
    title: '提示',
    content,
    okText: '确认',
    cancelText: '取消',
    onOk: () => {
      updateAccount(index, payload)
    }
  })
}

const updateAccount = async (index, payload) => {
  const item = userList.value[index]
  const res = await accountApi.manage(item.id, payload)
  if (res && res.code === 0) {
    // 如果是转移超级管理员，去掉自己的超级管理员身份
    if (payload.is_superuser) {
      const findIndex = userList.value.findIndex(item => item.id === userStore.user?.id)
      userList.value[findIndex]['role'] = 'admin'
      userStore.setUserInfo({
        role: 'admin'
      })
    }
    userList.value[index] = {
      ...item,
      ...payload
    }
    message.success('修改成功')
  }
}

const onChangeAccountStatus = async (index) => {
  closeMoreMenu()
  const item = userList.value[index]
  Modal.confirm({
    title: '提示',
    content: `是否确认${item.is_active ? '停用' : '启用'}该账号`,
    okText: '确认',
    cancelText: '取消',
    onOk: () => {
      updateAccount(index, {
        is_active: !item.is_active,
      })
    }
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

const fetchList = async (page = 1) => {
  const loading = Loading.show({
    text: '加载中...',
    mask: false
  })
  const res = await accountApi.list({ page })
  if (res && res.code === 0) {
    const { results, next, count } = res.data
    hasNext.value = !!next
    const resultUsers = results.map(item => {
      item.permissionTexts = item.permissions.map(permission => {
        return permissionConst.get(permission)?.label
      }).join(' & ')
      return item
    })
    if (page === 1) {
      userList.value = resultUsers
    } else {
      userList.value = [...userList.value, ...resultUsers]
    }
    totalUserCount.value = count
  }
  loading.close()
}

const loadMore = () => {
  page.value += 1
  fetchList(page.value)
}

onMounted(async () => {
  fetchList()
})

const showModal = () => {
  isModalOpen.value = true;
}
const handleCreateUser = async () => {
  const { name, is_admin, permissions } = formState
  if (!name || !name.trim().length) {
    message.error('请输入姓名')
    return
  }
  const res = await accountApi.create({ 
    name,
    is_admin: !!is_admin,
    permissions: is_admin ? [] : permissions
  })
  if (res && res.code === 0) {
    message.success('创建成功')
    isModalOpen.value = false
    createdUserInfo.value = res.data
    isUserInfoModalOpen.value = true
    fetchList()
  }
}

const onScroll = debounce(() => {
  if (activeMoreMenu.value !== null) {
    closeMoreMenu()
  }
}, 50)

const copyUserInfo = (info) => {
  const text = `账号登录信息：
企业码：${info.org_info.id}
姓名：${info.name}
密码：${info.password}

登录链接：
${window.location.origin}/login?orgid=${info.org_info.id}`;

  try {
    navigator.clipboard.writeText(text).then(() => {
      message.success('已复制到剪贴板');
    });
  } catch {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand('copy');
    document.body.removeChild(textarea);
    message.success('已复制到剪贴板');
  }
}
</script>
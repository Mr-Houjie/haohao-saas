<script setup>
import { useRoute } from "vue-router";
import { ref, onMounted } from "vue";
import { useUserStore } from "@/stores/user";
import Uploader from "@/components/Uploader.vue";
import { accountApi } from "@/services";
import { message } from "ant-design-vue";
import { DEFAULT_AVATAR_URL } from "@/config";

const route = useRoute();
const userStore = useUserStore();
const isModalOpen = ref(false);
const editFormData = ref({})
const isPassworkModalOpen = ref(false)
const passwordFormData = ref({})

const showEditProfileModal = async (trigger) => {
  isModalOpen.value = true
  const userinfo = await userStore.getUser()
  editFormData.value = {
    setup: trigger === 'setup',
    alias: userinfo.alias,
    fileList: userinfo.avatar ? [{ url: userinfo.avatar }] : [],
    username: userinfo.username,
    phone: userinfo.phone
  }
}

const handleOk = async () => {
  const { username, phone, fileList, alias } = editFormData.value;
  const avatar = fileList.length ? (fileList[0].url || fileList[0].response?.data.url || '') : null
  const res = await accountApi.update({ username, phone, avatar, alias });
  if (res && res.code === 0) {
    message.success({ content: "保存成功!", duration: 2 });
    isModalOpen.value = false;
    userStore.setUserInfo({ username, phone, avatar });
  }
}

const showResetPasswordModal = async () => {
  isPassworkModalOpen.value = true
  passwordFormData.value = {
    password: '',
    newPassword: '',
    repeatPassword: ''
  }
}

const resetPassword = async () => {
  const { password, newPassword, repeatPassword } = passwordFormData.value
  if (!password || !newPassword || !repeatPassword) {
    message.error('请输入完整信息')
    return
  }
  if (newPassword !== repeatPassword) {
    message.error('两次新密码输入不一样，请重新输入')
    return
  }

  if (newPassword.trim().length < 8) {
    message.error('密码长度不低于8位')
    return
  }

  const res = await accountApi.update({ pwd: password, new_pwd: newPassword });
  if (res && res.code === 0) {
    message.success({ content: "密码修改成功!", duration: 2 });
    isPassworkModalOpen.value = false;
  }
}

onMounted(async () => {
  const showModal = route.query.setup === '1';
  if (showModal) {
    showEditProfileModal('setup')
  }
});

</script>

<template>
  <section class="pr-[20px]" v-if="userStore.user">
    <div class="bg-white rounded p-[20px] mt-[20px] border border-1 border-gray-100">
      <div class="max-w-[800px] m-auto relative">
        <div class="px-4 sm:px-0">
          <h3 class="text-[16px] font-semibold text-gray-900">个人资料</h3>
          <div class="text-[12px] text-gray-400">查看或修改个人信息</div>
        </div>
        <div class="flex justify-end leading-none">
          <div
            class="absolute top-0 right-0 flex items-center gap-[4px] rounded-full px-[12px] py-[8px] font-bold cursor-pointer text-white bg-black text-[14px] transition-transform hover:scale-[1.05]"
            @click="showEditProfileModal()">
            <IconBase width="16" height="16" name="setting" />
            <span>编辑账号</span>
          </div>
        </div>
        <div class="mt-6 border-t border-gray-100" v-if="userStore.user">
          <dl class="divide-y divide-gray-100">
            <div class="px-4 py-6 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0">
              <dt class="text-sm/6 font-medium text-gray-900">姓名</dt>
              <dd class="mt-1 text-sm/6 text-gray-700 sm:col-span-2 sm:mt-0">
                {{ userStore.user.name }}
              </dd>
            </div>
            <div class="px-4 py-6 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0">
              <dt class="text-sm/6 font-medium text-gray-900">绰号</dt>
              <dd class="mt-1 text-sm/6 text-gray-700 sm:col-span-2 sm:mt-0">
                {{ userStore.user.alias || "-" }}
              </dd>
            </div>
            <div class="px-4 py-6 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0">
              <dt class="text-sm/6 font-medium text-gray-900">头像</dt>
              <dd class="mt-1 text-sm/6 text-gray-700 sm:col-span-2 sm:mt-0">
                <div class="w-[72px] h-[72px] rounded-full overflow-hidden" v-if="userStore.user">
                  <img class="w-full h-full object-cover" :src="userStore.user.avatar || DEFAULT_AVATAR_URL" alt="avatar" />
                </div>
              </dd>
            </div>
            <div class="px-4 py-6 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0">
              <dt class="text-sm/6 font-medium text-gray-900">账号</dt>
              <dd class="mt-1 text-sm/6 text-gray-700 sm:col-span-2 sm:mt-0">
                {{ userStore.user.username }}
              </dd>
            </div>
            <div class="px-4 py-6 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0">
              <dt class="text-sm/6 font-medium text-gray-900">所属企业</dt>
              <dd class="mt-1 text-sm/6 text-gray-700 sm:col-span-2 sm:mt-0">
                {{ userStore.user.org_info.name }}
              </dd>
            </div>
            <div class="px-4 py-6 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0">
              <dt class="text-sm/6 font-medium text-gray-900">企业码</dt>
              <dd class="mt-1 text-sm/6 text-gray-700 sm:col-span-2 sm:mt-0">
                {{ userStore.user.org_info.id }}
              </dd>
            </div>
            <div class="px-4 py-6 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0">
              <dt class="text-sm/6 font-medium text-gray-900">手机号</dt>
              <dd class="mt-1 text-sm/6 text-gray-700 sm:col-span-2 sm:mt-0">
                {{ userStore.user.phone || "-" }}
              </dd>
            </div>
            <div class="px-4 py-6 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0">
              <dt class="text-sm/6 font-medium text-gray-900">角色</dt>
              <dd class="mt-1 text-sm/6 text-gray-700 sm:col-span-2 sm:mt-0">
                {{ userStore.user.roleName }}
              </dd>
            </div>
            <div class="px-4 py-6 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0">
              <dt class="text-sm/6 font-medium text-gray-900">密码</dt>
              <dd class="mt-1 text-sm/6 text-gray-700 sm:col-span-2 sm:mt-0 underline cursor-pointer font-medium" @click="showResetPasswordModal">
                点击修改密码
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
    <a-modal
      v-model:open="isModalOpen"
      :title="editFormData.setup ? '完善个人信息' : '修改个人信息'"
      ok-text="保存"
      cancel-text="取消"
      @ok="handleOk"
      :mask-closable="!editFormData.setup"
      :closable="!editFormData.setup"
      :cancelButtonProps="{ style: { display: editFormData.setup ? 'none' : '' } }"
    >
      <div class="my-[20px]">
        <a-form layout="vertical">
          <a-form-item label="账号ID" >
            <a-input v-model:value="editFormData.username" placeholder="请输入账号（字母、数字和下划线）" />
          </a-form-item>
          <a-form-item label="真名" >
            <a-input :value="userStore.user.name" disabled />
          </a-form-item>
          <a-form-item label="绰号" >
            <a-input v-model:value="editFormData.alias" placeholder="请输入江湖绰号" />
          </a-form-item>
          <a-form-item label="电话号码">
            <a-input v-model:value="editFormData.phone" placeholder="请输入电话号码" />
          </a-form-item>
          <a-form-item label="头像">
            <Uploader v-model:file-list="editFormData.fileList" name="file" list-type="picture-card" accept="image/*"
              :max-count="1" :show-upload-list="true"></Uploader>
          </a-form-item>
        </a-form>
      </div>
    </a-modal>
    <a-modal v-model:open="isPassworkModalOpen" title="修改密码" ok-text="保存" cancel-text="取消" @ok="resetPassword">
      <div class="my-[20px]">
        <a-form layout="vertical">
          <a-form-item label="原密码">
            <a-input-password v-model:value="passwordFormData.password" placeholder="请输入原密码" />
          </a-form-item>
          <a-form-item label="新密码">
            <a-input-password v-model:value="passwordFormData.newPassword" placeholder="请输入新密码" />
          </a-form-item>
          <a-form-item label="确认密码">
            <a-input-password v-model:value="passwordFormData.repeatPassword" placeholder="请再次输入新密码" />
          </a-form-item>
        </a-form>
      </div>
    </a-modal>
  </section>
</template>

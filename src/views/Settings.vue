<script setup>
import { useRoute } from "vue-router";
import { reactive, ref, onMounted, watch } from "vue";
import { useUserStore } from "@/stores/user";
import Uploader from "@/components/Uploader.vue";
import { accountApi } from "@/services";
import { message } from "ant-design-vue";
const route = useRoute();
const userStore = useUserStore();
const isModalOpen = ref(false);
const formState = reactive({});
const fileList = ref([]);
onMounted(() => {
  const shows = route.query.show;
  if (shows) {
    isModalOpen.value = true;
  }
  console.log(userStore, "userStore");
});
watch(
  () => userStore.user?.avatar,
  (newAvatar) => {
    if (newAvatar) {
      fileList.value = [{ url: newAvatar }];
    } else {
      fileList.value = [];
    }
  },
  { immediate: true }
);
const handleOk = async () => {
  const { username, phone } = userStore.user;
  const avatar =
    fileList.value[0]?.response?.data?.url || userStore.user.avatar;
  const res = await accountApi.editor({ username, phone, avatar });
  if (res && res.code === 0) {
    message.success({ content: "保存成功!", duration: 2 });
    isModalOpen.value = false;
    userStore.setUserInfo({ username, phone, avatar });
  }
};
</script>
<style scoped>
.edit {
  display: flex;
  align-items: center;
}
</style>

<template>
  <section class="pr-[20px]" v-if="userStore.user">
    <div class="bg-white rounded p-[20px] mt-[20px]">
      <div class="max-w-[800px] m-auto relative">
        <div class="px-4 sm:px-0">
          <h3 class="text-base/7 font-semibold text-gray-900">个人信息</h3>
          <p class="mt-1 max-w-2xl text-sm/6 text-gray-500 text-[12px]">
            请完善你的个人信息
          </p>
        </div>
        <div class="flex justify-end leading-none">
          <div
            class="absolute top-0 right-0 flex items-center gap-[4px] rounded-full px-[12px] py-[8px] font-bold cursor-pointer text-white bg-black text-[14px] transition-transform hover:scale-105"
            @click="isModalOpen = true"
          >
            <IconBase width="16" height="16" name="setting" />
            <span>编辑账号</span>
          </div>
        </div>
        <div class="mt-6 border-t border-gray-100">
          <dl class="divide-y divide-gray-100">
            <div class="px-4 py-6 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0">
              <dt class="text-sm/6 font-medium text-gray-900">姓名</dt>
              <dd class="mt-1 text-sm/6 text-gray-700 sm:col-span-2 sm:mt-0">
                {{ userStore.user?.name }}
              </dd>
            </div>

            <div class="px-4 py-6 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0">
              <dt class="text-sm/6 font-medium text-gray-900">头像</dt>
              <dd class="mt-1 text-sm/6 text-gray-700 sm:col-span-2 sm:mt-0">
                <div
                  class="w-18 h-18 rounded-full overflow-hidden"
                  v-if="userStore.user.avatar"
                >
                  <img
                    class="w-full h-full object-cover"
                    :src="userStore.user.avatar"
                    alt="avatar"
                  />
                </div>
                <span
                  v-else
                  class="mt-1 text-sm/6 text-gray-700 sm:col-span-2 sm:mt-0"
                  >-</span
                >
              </dd>
            </div>
            <div class="px-4 py-6 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0">
              <dt class="text-sm/6 font-medium text-gray-900">用户名</dt>
              <dd class="mt-1 text-sm/6 text-gray-700 sm:col-span-2 sm:mt-0">
                {{ userStore.user.username }}
              </dd>
            </div>
            <div class="px-4 py-6 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0">
              <dt class="text-sm/6 font-medium text-gray-900">所属组织</dt>
              <dd class="mt-1 text-sm/6 text-gray-700 sm:col-span-2 sm:mt-0">
                {{ userStore.user?.org_info.name }}
              </dd>
            </div>
            <div class="px-4 py-6 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0">
              <dt class="text-sm/6 font-medium text-gray-900">电话号码</dt>
              <dd class="mt-1 text-sm/6 text-gray-700 sm:col-span-2 sm:mt-0">
                {{ userStore.user.phone || "-" }}
              </dd>
            </div>
            <div class="px-4 py-6 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0">
              <dt class="text-sm/6 font-medium text-gray-900">角色</dt>
              <dd class="mt-1 text-sm/6 text-gray-700 sm:col-span-2 sm:mt-0">
                {{
                  userStore.user.role === "super" ? "超级管理员" : userStore.user.role === 'user' ? '普通用户' : '管理员'
                }}
              </dd>
            </div>
            <div class="px-4 py-6 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0">
              <dt class="text-sm/6 font-medium text-gray-900">密码</dt>
              <dd
                class="mt-1 text-sm/6 text-gray-700 sm:col-span-2 sm:mt-0 underline cursor-pointer"
              >
                点击重置密码
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
    <a-modal
      v-model:open="isModalOpen"
      title="完善个人信息"
      ok-text="保存"
      cancel-text="取消"
      @ok="handleOk"
    >
      <div class="my-[20px]">
        <a-form layout="vertical" :model="userStore.user">
          <a-form-item label="用户名">
            <a-input
              size="large"
              v-model:value="userStore.user.username"
              placeholder="请输入姓名"
            />
          </a-form-item>
          <a-form-item label="电话号码">
            <a-input
              size="large"
              v-model:value="userStore.user.phone"
              placeholder="请输入电话号码"
              type="number"
            />
          </a-form-item>
          <a-form-item label="头像上传">
            <Uploader
              v-model:file-list="fileList"
              name="file"
              list-type="picture-card"
              accept="image/*"
              :max-count="1"
              :show-upload-list="true"
            ></Uploader>
          </a-form-item>
        </a-form>
      </div>
    </a-modal>
  </section>
</template>

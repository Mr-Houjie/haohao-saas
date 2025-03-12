<script setup>
import { useRoute } from "vue-router";
import { reactive, ref, onMounted,watch } from "vue";
import { EditOutlined } from "@ant-design/icons-vue";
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
  const show = JSON.parse(route.query.showModel);
  if (show) {
    isModalOpen.value = true;
  }
});
watch(
  () => userStore.user,
  (newUser) => {
    for (const key in newUser) {
      formState[key] = newUser[key];
    }
    fileList.value=[{url:formState?.avatar}]
  },
  { immediate: true, deep: true }
);
const handleOk = async () => {
  const { username, phone } = formState;
  const avatar = fileList.value[0]?.response?.data?.url;
  const res = await accountApi.editor({ username, phone, avatar });
  if (res && res.code === 0) {
    message.success({ content: "保存成功!", duration: 2 });
    isModalOpen.value = false;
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
  <section class="pr-[20px]">
    <div class="bg-white rounded p-[20px] mt-[20px]">
      <div class="max-w-[800px] m-auto">
        <div class="px-4 sm:px-0">
          <h3 class="text-base/7 font-semibold text-gray-900">个人信息</h3>
          <p class="mt-1 max-w-2xl text-sm/6 text-gray-500 text-[12px]">
            请完善你的个人信息
          </p>
        </div>
        <div class="mt-2 border-gray-100 flex justify-end">
          <a-button
            type="primary"
            class="edit"
            size="small"
            @click="isModalOpen = true"
          >
            <template #icon><EditOutlined /></template>
            编辑
          </a-button>
        </div>
        <div class="mt-6 border-t border-gray-100">
          <dl class="divide-y divide-gray-100">
            <div class="px-4 py-6 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0">
              <dt class="text-sm/6 font-medium text-gray-900">姓名</dt>
              <dd class="mt-1 text-sm/6 text-gray-700 sm:col-span-2 sm:mt-0">
                {{ formState.name }}
              </dd>
            </div>

            <div class="px-4 py-6 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0">
              <dt class="text-sm/6 font-medium text-gray-900">头像</dt>
              <dd class="mt-1 text-sm/6 text-gray-700 sm:col-span-2 sm:mt-0">
                <div class="w-18 h-18 rounded-full overflow-hidden"  v-if="formState.avatar" >
                  <img
                    class="w-full h-full object-cover"
                    :src="formState.avatar"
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
                {{ formState.username }}
              </dd>
            </div>
            <div class="px-4 py-6 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0">
              <dt class="text-sm/6 font-medium text-gray-900">所属组织</dt>
              <dd class="mt-1 text-sm/6 text-gray-700 sm:col-span-2 sm:mt-0">
                {{ formState.org_info?.name }}
              </dd>
            </div>
            <div class="px-4 py-6 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0">
              <dt class="text-sm/6 font-medium text-gray-900">电话号码</dt>
              <dd class="mt-1 text-sm/6 text-gray-700 sm:col-span-2 sm:mt-0">
                {{ formState.phone || "-" }}
              </dd>
            </div>
            <div class="px-4 py-6 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0">
              <dt class="text-sm/6 font-medium text-gray-900">角色</dt>
              <dd class="mt-1 text-sm/6 text-gray-700 sm:col-span-2 sm:mt-0">
                {{ formState.role === "super" ? "超级管理员" : "普通用户" }}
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
        <a-form layout="vertical" :model="formState">
          <a-form-item label="用户名">
            <a-input
              size="large"
              v-model:value="formState.username"
              placeholder="请输入姓名"
            />
          </a-form-item>
          <a-form-item label="电话号码">
            <a-input
              size="large"
              v-model:value="formState.phone"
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

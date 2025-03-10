<script setup>
import { useRouter, useRoute } from "vue-router";
import { reactive, ref, onMounted } from "vue";
import {
  PlusOutlined,
  LoadingOutlined,
  EditOutlined,
} from "@ant-design/icons-vue";
import { useUserStore } from "@/stores/user";
import { accountApi } from "@/services";
const router = useRouter();
const route = useRoute();
const userStore = useUserStore();
const isModalOpen = ref(false);
const formState = reactive({});
const loading = ref(false);
const fileList = ref([]);
const handleOk = () => {}; // 上传前的验证
// const beforeUpload = (file) => {
//       const isImage = file.type.startsWith('image/');
//       if (!isImage) {
//         message.error('只能上传图片文件!');
//         return false;
//       }
//       const isLt2M = file.size / 1024 / 1024 < 2;
//       if (!isLt2M) {
//         message.error('图片大小不能超过 2MB!');
//         return false;
//       }
//       return true;
//     };

//     const handleChange = (info) => {
//       if (info.file.status === 'uploading') {
//         loading.value = true;
//         return;
//       }
//       if (info.file.status === 'done') {
//         loading.value = false;
//         formState.value.avatar = info.file.response.url;
//         message.success('上传成功!');
//       }
//       if (info.file.status === 'error') {
//         loading.value = false;
//         message.error('上传失败!');
//       }
//     };
onMounted(() => {
  for (const key in userStore.user) {
    formState[key] = userStore.user[key];
  }
  console.log(formState);

  const show = JSON.parse(route.query.showModel);
  if (show) {
    isModalOpen.value = true;
  }
});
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
                Backend Developer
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
            <a-upload
              v-model:file-list="fileList"
              name="file"
              list-type="picture-card"
              class="avatar-uploader"
              :show-upload-list="false"
              :action="accountApi.upload"
              :before-upload="beforeUpload"
              @change="handleChange"
            >
              <img
                v-if="formState.avatar"
                :src="formState.avatar"
                alt="avatar"
              />
              <div v-else>
                <loading-outlined v-if="loading"></loading-outlined>
                <plus-outlined v-else></plus-outlined>
                <div class="ant-upload-text">选择照片</div>
              </div>
            </a-upload>
          </a-form-item>
        </a-form>
      </div>
    </a-modal>
  </section>
</template>

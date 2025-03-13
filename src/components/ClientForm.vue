<template>
    <a-drawer
      :title="!store.payload.id ? '添加客源' : '编辑客源'"
      :width="720"
      :open="store.isOpen"
      :footer-style="{ textAlign: 'right' }"
      @close="store.close"
      :mask-closable="false"
      :header-style="{ border: 'none' }"
      :body-style="{ paddingTop: 0 }"
    >
      <a-form
        :model="formState"
        :rules="rules"
        layout="vertical"
        autocomplete="off"
        ref="formRef"
      >
        <div class="font-medium text-[16px] mb-[8px] text-gray-400">基本信息</div>
        <a-row :gutter="16">
          <a-col :span="8">
            <a-form-item label="姓名" name="name">
              <a-input v-model:value="formState.name" placeholder="请输入姓名" />
            </a-form-item>
          </a-col>
          <a-col :span="8">
            <a-form-item label="电话" name="phone">
              <a-input v-model:value="formState.phone" placeholder="请输入电话" />
            </a-form-item>
          </a-col>
          <a-col :span="8">
            <a-form-item label="性别" name="gender">
              <a-select v-model:value="formState.gender" placeholder="请选择性别" allowClear>
                <a-select-option value="0">男</a-select-option>
                <a-select-option value="1">女</a-select-option>
              </a-select>
            </a-form-item>
          </a-col>
        </a-row>
        <a-row :gutter="16">
          <a-col :span="8">
            <a-form-item label="来源方" name="source_id">
              <UserPicker placeholder="请选择来源方" v-model="formState.source_id" />
            </a-form-item>
          </a-col>
          <a-col :span="8">
            <a-form-item label="来源渠道" name="source_channel">
              <a-input v-model:value="formState.source_channel" placeholder="请输入来源渠道" />
            </a-form-item>
          </a-col>
          <a-col :span="8">
            <a-form-item label="微信号" name="weixin">
              <a-input v-model:value="formState.weixin" placeholder="请输入微信号" />
            </a-form-item>
          </a-col>
        </a-row>
        <a-row :gutter="16">
          <a-col :span="24">
            <a-form-item label="备注" name="remark">
              <a-textarea
                v-model:value="formState.remark"
                :autosize="{ minRows: 2, maxRows: 6 }"
                placeholder="请输入备注内容"
              />
            </a-form-item>
          </a-col>
        </a-row>
        <div class="font-medium text-[16px] mb-[8px] text-gray-400">相关人员</div>
        <a-row :gutter="16">
          <a-col :span="8">
            <a-form-item label="首录人">
              <a-input :value="userStore.user?.name" disabled />
            </a-form-item>
          </a-col>
          <a-col :span="8">
           <a-form-item label="归属人" name="owner_id">
              <UserPicker placeholder="请选择归属人" v-model="formState.owner_id" />
            </a-form-item>
          </a-col>
        </a-row>
        
      </a-form>
      <template #extra>
        <div
          class="flex items-center gap-[6px] leading-none rounded-full px-[32px] py-[8px] font-bold cursor-pointer shadow outline-black text-white bg-black text-[15px] transition-transform hover:scale-105"
          @click="onSubmit">
          <span>保存</span>
        </div>
      </template>
    </a-drawer>
  </template>
  <script setup>
  import { reactive, ref } from 'vue';
  import { message } from 'ant-design-vue';
  import { useUserStore } from '@/stores/user';
  import { useClientFormStore } from '@/stores/form';
  import UserPicker from '@/components/UserPicker.vue';
  import Loading from '@/components/Loading';
  import { clientsApi } from '@/services';

  const store = useClientFormStore()
  const userStore = useUserStore()

  const formState = reactive({
    name: '',
    phone: '',
    gender: '',
    source_id: '',
    owner_id: '',
    creator_name: '',
    remark: '',
    weixin: '',
    source_channel: ''
  });

  const formRef = ref(null);

  const rules = {
    name: [
      {
        required: true,
        message: '',
      },
    ],
    phone: [
      {
        required: true,
        message: '',
      },
    ],
    source_id: [
      {
        required: true,
        message: '',
      },
    ],
  };

  const onSubmit = async () => {
    formRef.value.validate().then(async (values) => {
      const loading = Loading.show({
        text: '正在提交中...'
      })
      const res = await clientsApi.create(values).catch(() => {})
      console.log(res)
      if (res && res.code === 0) {
        message.success('添加成功')
        store.close()
      } 
      loading.close()
    }).catch(() => {})
  };
  </script>
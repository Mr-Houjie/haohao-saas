<template>
  <a-modal v-model:open="formStore.isOpen" :title="!formStore.payload ? '添加客源' : '编辑客源'" :width="720"
    :mask-closable="false" ok-text="保存" cancel-text="取消" @ok="onSubmit" @close="formStore.close" :zIndex="1001">
    <a-form :model="formState" :rules="rules" layout="vertical" autocomplete="off" ref="formRef">
      <div class="font-medium text-[15px] mb-[8px] mt-[20px] text-gray-400">基本信息</div>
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
          <a-form-item label="微信号" name="weixin">
            <a-input v-model:value="formState.weixin" placeholder="请输入微信号" />
          </a-form-item>
        </a-col>
      </a-row>
      <a-row :gutter="16">
        <a-col :span="8">
          <a-form-item label="性别" name="gender">
            <a-select v-model:value="formState.gender" :options="genderConst.options" placeholder="请选择性别"
              allowClear></a-select>
          </a-form-item>
        </a-col>
        <a-col :span="8">
          <a-form-item label="来源渠道" name="source_channel">
            <a-auto-complete v-model:value="formState.source_channel" :options="channelConst.options" placeholder="请选择来源渠道" />
          </a-form-item>
        </a-col>
        <a-col :span="8">
          <a-form-item label="来源人" name="source_id">
            <UserPicker 
              placeholder="请选择来源人" 
              v-model="formState.source_id" 
              :defaultUser="formState.source"
              :disabled="!!formStore.payload" 
            />
          </a-form-item>
        </a-col>
      </a-row>
      <a-row :gutter="16">
        <a-col :span="8">
          <a-form-item label="等级" name="level">
            <a-select v-model:value="formState.level" :options="clientLevelConst.options" placeholder="请选择等级"
              allowClear></a-select>
          </a-form-item>
        </a-col>
        <a-col :span="8">
          <a-form-item label="标签" name="tags">
            <a-select v-model:value="formState.tags" mode="tags" :maxTagCount="1" :options="clientTagConst.options"
                placeholder="请选择或输入标签" allowClear></a-select>
          </a-form-item>
        </a-col>
      </a-row>
      <a-row :gutter="16">
        <a-col :span="24">
          <a-form-item label="备注" name="remark">
            <a-textarea v-model:value="formState.remark" :autoSize="{ minRows: 2, maxRows: 6 }" placeholder="请输入备注内容" />
          </a-form-item>
        </a-col>
      </a-row>
      <div class="font-medium text-[15px] mb-[8px] text-gray-400">相关人员</div>
      <a-row :gutter="16">
        <a-col :span="8">
          <a-form-item label="首录人">
            <a-input :value="formState.creator?.name" disabled />
          </a-form-item>
        </a-col>
        <a-col :span="8">
          <a-form-item label="归属人" name="owner_id">
            <UserPicker placeholder="请选择归属人" v-model="formState.owner_id" :default-user="formState.owner" :disabled="!formState.canChangeOwner"  />
          </a-form-item>
        </a-col>
      </a-row>
    </a-form>
  </a-modal>
</template>
<script setup>
import { ref } from 'vue';
import { message } from 'ant-design-vue';
import { useUserStore } from '@/stores/user';
import { useClientFormStore } from '@/stores/form';
import UserPicker from '@/components/UserPicker.vue';
import Loading from '@/components/loading';
import { clientsApi } from '@/services';
import { genderConst, channelConst, clientLevelConst, clientTagConst } from '@/constants/form'

const formStore = useClientFormStore()
const userStore = useUserStore()

const formState = ref({
  name: '',
  phone: '',
  gender: '',
  source_id: null,
  owner_id: null,
  remark: '',
  weixin: '',
  source_channel: '',
  canChangeOwner: true
});

formStore.$subscribe(async (_, state) => {
  const { isOpen, payload } = state
  if (isOpen) {
    if (payload) {
      formState.value = {
        ...payload,
        owner_id: payload.owner?.id,
        source_id: payload.source?.id,
        canChangeOwner: userStore.user.isAdmin || payload.owner?.id === userStore.user.id,
      }
    } else {
      const userInfo = await userStore.getUserInfo()
      formState.value = {
        name: '',
        phone: '',
        gender: null,
        source_id: null,
        owner_id: null,
        remark: '',
        weixin: '',
        source_channel: '',
        creator: {
          id: userInfo.id,
          name: userInfo.name
        },
        canChangeOwner: true
      }
    }
  }
})

const formRef = ref(null);

const rules = {
  name: [
    {
      required: true,
      message: '',
    },
  ],
  source_channel: [
    {
      required: true,
      message: '',
    },
  ]
};

const onSubmit = async () => {
  formRef.value.validate().then(async (values) => {
    if (!values.phone && !values.weixin) {
      message.error('电话和微信号必填其一')
      return
    }
    const loading = Loading.show({
      text: '正在提交中...'
    })
    let res = null
    if (formState.value.id) {
      res = await clientsApi.update(formState.value.id, values)
    } else {
      res = await clientsApi.create(values)
    }
    if (res && res.code === 0) {
      message.success('提交成功')
      formStore.emit('success')
      formStore.close()
    }
    loading.close()
  }).catch(() => { })
};
</script>
<template>
  <a-modal v-model:open="formStore.isOpen" :title="!formStore.payload ? '添加房源' : '编辑房源'" :width="720"
    :mask-closable="false" ok-text="保存" cancel-text="取消" @ok="onSubmit" @close="formStore.close" :zIndex="1001"
    :mask-style="{backgroundColor: 'rgba(0, 0, 0, .5)', backdropFilter: 'blur(8px)' }"
    class="house-basic-form-modal">
    <a-form :model="formState" :rules="rules" layout="vertical" autocomplete="off" ref="formRef">
      <div class="mt-[16px] mb-[8px] ml-[-12px]">
        <span class=" text-blue-500 py-[2px] px-[4px] font-medium text-[15px]">【基本信息】</span>
      </div>
      <a-row :gutter="16">
        <a-col :span="10">
          <a-form-item label="小区" name="xiaoqu">
            <a-input v-model:value="formState.xiaoqu" placeholder="请输入小区名字" />
          </a-form-item>
        </a-col>
        <a-col :span="14">
          <a-form-item label="房屋所在" name="location">
            <a-input-group compact>
              <a-input style="width: 33.3%" v-model:value="formState.phone" placeholder="楼栋" />
              <a-input style="width: 33.3%;" v-model:value="formState.phone" placeholder="单元" />
              <a-input style="width: 33.3%;" v-model:value="formState.phone" placeholder="门牌号" />
            </a-input-group>
          </a-form-item>
        </a-col>
      </a-row>
      <a-row :gutter="16">
        <a-col :span="24">
          <a-form-item label="户型" name="house_detail">
            <a-input-group>
              <a-row :gutter="8">
                <a-col :span="6">
                  <a-input v-model:value="formState.phone" placeholder="几" addonAfter="室" />
                </a-col>
                <a-col :span="6">
                  <a-input v-model:value="formState.phone" placeholder="几" addonAfter="厅" />
                </a-col>
                <a-col :span="6">
                  <a-input v-model:value="formState.phone" placeholder="几" addonAfter="卫" />
                </a-col>
                <a-col :span="6">
                  <a-input v-model:value="formState.phone" placeholder="几" addonAfter="阳台" />
                </a-col>
              </a-row>
            </a-input-group>
          </a-form-item>
        </a-col>
      </a-row>
      <a-row :gutter="16">
        <a-col :span="8">
          <a-form-item label="建筑面积" name="area">
            <a-input v-model:value="formState.area" placeholder="请输入建筑面积" addonAfter="m²" />
          </a-form-item>
        </a-col>
        <a-col :span="8">
          <a-form-item label="售价" name="price">
            <a-input v-model:value="formState.price" placeholder="请输入售价" addonAfter="万" />
          </a-form-item>
        </a-col>
        <a-col :span="8">
          <a-form-item label="套内面积" name="inner_area">
            <a-input v-model:value="formState.inner_area" placeholder="请输入套内面积" addonAfter="m²" />
          </a-form-item>
        </a-col>
      </a-row>
      <a-row :gutter="16">
        <a-col :span="8">
          <a-form-item label="朝向" name="direction">
            <a-input v-model:value="formState.area" placeholder="请输入建筑面积" />
          </a-form-item>
        </a-col>
        <a-col :span="8">
          <a-form-item label="装修" name="decoration">
            <a-input v-model:value="formState.price" placeholder="请输入售价" />
          </a-form-item>
        </a-col>
      </a-row>

      <div class="mt-[16px] mb-[8px] ml-[-16px]">
        <span class=" text-blue-500 py-[2px] px-[4px] font-medium text-[15px]">【业主/联系人】</span>
      </div>
      <a-row :gutter="16">
        <a-col :span="6">
          <a-form-item label="姓名" name="contact_name">
            <a-input v-model:value="formState.area" placeholder="请输入姓名" />
          </a-form-item>
        </a-col>
        <a-col :span="6">
          <a-form-item label="电话" name="contact_phone">
            <a-input v-model:value="formState.area" placeholder="请输入电话" />
          </a-form-item>
        </a-col>
        <a-col :span="6">
          <a-form-item label="微信" name="contact_weixin">
            <a-input v-model:value="formState.area" placeholder="请输入微信" />
          </a-form-item>
        </a-col>
        <a-col :span="6">
          <a-form-item label="性别" name="contact_gender">
            <a-select v-model:value="formState.gender" :options="genderConst.options" placeholder="请选择性别"
              allowClear></a-select>
          </a-form-item>
        </a-col>
      </a-row>
      <a-row :gutter="16">
        <a-col :span="24">
          <a-form-item label="备注" name="contact_remark">
            <a-textarea v-model:value="formState.remark" :autoSize="{ minRows: 2, maxRows: 6 }" placeholder="请输入备注内容" />
          </a-form-item>
        </a-col>
      </a-row>

      <div class="mt-[16px] mb-[8px] ml-[-12px]">
        <span class=" text-blue-500 py-[2px] px-[4px] font-medium text-[15px]">【相关方】</span>
      </div>
      <a-row :gutter="16">
        <a-col :span="6">
          <a-form-item label="首录方">
            <a-input :value="formState.creator?.name" disabled />
          </a-form-item>
        </a-col>
        <a-col :span="6">
          <a-form-item label="出售方" name="owner_id">
            <UserPicker placeholder="请选择出售" v-model="formState.owner_id" :default-user="formState.owner"
              :disabled="!formState.canChangeOwner" />
          </a-form-item>
        </a-col>
        <a-col :span="6">
          <a-form-item label="实堪方" name="owner_id">
            <UserPicker placeholder="请选择实堪方" v-model="formState.owner_id" :default-user="formState.owner"
              :disabled="!formState.canChangeOwner" />
          </a-form-item>
        </a-col>
        <a-col :span="6">
          <a-form-item label="钥匙方" name="owner_id">
            <UserPicker placeholder="请选择钥匙方" v-model="formState.owner_id" :default-user="formState.owner"
              :disabled="!formState.canChangeOwner" />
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
import { useHouseFormStore } from '@/stores/form';
import UserPicker from '@/components/UserPicker.vue';
import Loading from '@/components/loading';
import { clientsApi } from '@/services';
import { genderConst } from './constants.js'

const formStore = useHouseFormStore()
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
  xiaoqu: [
    {
      required: true,
      message: '',
    },
  ],
  location: [
    {
      required: true,
      message: '',
    },
  ],
  house_detail: [
    {
      required: true,
      message: '',
    },
  ],
  area: [
    {
      required: true,
      message: '',
    },
  ],
  price: [
    {
      required: true,
      message: '',
    },
  ],
  contact_name: [
    {
      required: true,
      message: '',
    },
  ],
  contact_phone: [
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
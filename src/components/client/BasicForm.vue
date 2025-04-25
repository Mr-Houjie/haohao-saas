<template>
  <a-modal v-model:open="formStore.isOpen" :title="!formStore.payload ? '添加客源' : '编辑客源'" :width="780"
    :mask-closable="false" ok-text="保存" cancel-text="取消" @ok="onSubmit" @close="formStore.close" :zIndex="1001"
    :class="{ 'long-form-modal': true }">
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
            <a-select v-model:value="formState.source_channel" :options="channelConst.options" placeholder="请选择来源渠道" />
          </a-form-item>
        </a-col>
        <a-col :span="8">
          <a-form-item label="标签" name="tags">
            <a-select v-model:value="formState.tags" mode="multiple" :maxTagCount="1" :options="clientTags"
              placeholder="请选择标签" allowClear></a-select>
          </a-form-item>
        </a-col>
      </a-row>
      <a-row :gutter="16">
        <a-col :span="8">
          <a-form-item label="状态" name="status">
            <a-select v-model:value="formState.status" :options="statusConst.options" placeholder="请选择状态"
              allowClear></a-select>
          </a-form-item>
        </a-col>
        <a-col :span="8">
          <a-form-item label="等级" name="level">
            <a-select v-model:value="formState.level" :options="clientLevelConst.options" placeholder="请选择等级"
              allowClear></a-select>
          </a-form-item>
        </a-col>
        <a-col :span="8">
          <a-form-item label="录入时间" name="created_at">
            <a-date-picker style="width:100%;" v-model:value="formState.created_at" placeholder="请选择录入时间" />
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
        <a-col :span="6">
          <a-form-item label="首录人">
            <a-input :value="formState.creator?.name" disabled />
          </a-form-item>
        </a-col>
        <a-col :span="6">
          <a-form-item label="来源人" name="source_id">
            <UserPicker placeholder="请选择来源人" v-model="formState.source_id" :defaultUser="formState.source"
              :disabled="!!formStore.payload" />
          </a-form-item>
        </a-col>
        <a-col :span="6">
          <a-form-item label="咨询师" name="consultant_id">
            <UserPicker placeholder="请选择咨询师" v-model="formState.consultant_id" :defaultUser="formState.consultant"
              :disabled="!!formStore.payload" />
          </a-form-item>
        </a-col>
        <a-col :span="6">
          <a-form-item label="归属人" name="owner_ids">
            <UserPicker placeholder="请选择归属人" multiple :max-tag-count="1" v-model="formState.owner_ids" :default-user="formState.owners"
              :disabled="!formState.canChangeOwner" />
          </a-form-item>
        </a-col>
      </a-row>
      <div class="font-medium text-[15px] mb-[8px] text-gray-400">客户当前住所</div>
      <a-row :gutter="16">
        <a-col :span="8">
          <a-form-item label="小区" name="current_xiaoqu_id">
            <XiaoquPicker placeholder="搜索小区名字/拼音/首字母" v-model="formState.current_xiaoqu_id" @change="onXiaoquChange" :default-xiaoqu="formState.current_xiaoqu" />
          </a-form-item>
        </a-col>
        <a-col :span="16">
          <a-row :gutter="8">
            <a-col :span="8">
              <a-form-item name="current_building" label="户室号">
                <a-input-number v-model:value="formState.current_building" :min="0" placeholder="楼栋" addonAfter="栋" />
              </a-form-item>
            </a-col>
            <a-col :span="8">
              <a-form-item name="current_unit" label=" ">
                <a-input-number v-model:value="formState.current_unit" :min="0" placeholder="单元" addonAfter="单元" />
              </a-form-item>
            </a-col>
            <a-col :span="8">
              <a-form-item name="current_room" label=" ">
                <a-input v-model:value="formState.current_room" :maxlength="5" placeholder="门牌号" addonAfter="号" />
              </a-form-item>
            </a-col>
          </a-row>
        </a-col>
      </a-row>
    </a-form>
  </a-modal>
</template>
<script setup>
import { ref, onMounted } from 'vue';
import { message } from 'ant-design-vue';
import { useUserStore } from '@/stores/user';
import { useTagsStore } from '@/stores/tags';
import { useClientFormStore } from '@/stores/form';
import UserPicker from '@/components/UserPicker.vue';
import XiaoquPicker from '@/components/XiaoquPicker.vue';
import Loading from '@/components/loading';
import { clientsApi } from '@/services';
import {
  genderConst, channelConst, clientLevelConst, statusConst
} from '@/constants/form'

const formStore = useClientFormStore()
const userStore = useUserStore()
const tagsStore = useTagsStore()
const clientTags = ref([])

tagsStore.$subscribe((_, state) => {
  if (state.tags && state.tags['client']) {
    clientTags.value = state.tags['client'].map(item => ({
      value: item.id,
      label: item.label
    }))
  } else {
    clientTags.value = []
  }
})

const formState = ref({
  status: 0,
  name: '',
  phone: '',
  gender: null,
  source_id: null,
  owner_ids: null,
  remark: '',
  weixin: '',
  source_channel: null,
  canChangeOwner: true
});

formStore.$subscribe(async (_, state) => {
  const { isOpen, payload } = state
  if (isOpen) {
    if (payload) {
      const current_xiaoqu = payload.current_xiaoqu_id ? {
        id: payload.current_xiaoqu_id,
        name: payload.current_xiaoqu_name
      } : null
      const owner_ids = payload.owners?.map(item => item.id) || []
      formState.value = {
        ...payload,
        owner_ids: owner_ids,
        source_id: payload.source?.id,
        consultant_id: payload.consultant?.id,
        canChangeOwner: userStore.user.isAdmin || owner_ids.includes(userStore.user.id) || payload.creator?.id === userStore.user.id,
        current_xiaoqu,
        created_at: null
      }
    } else {
      const userInfo = await userStore.getUser()
      formState.value = {
        status: 0,
        name: '',
        phone: '',
        gender: null,
        source_id: null,
        owner_id: null,
        consultant_id: null,
        remark: '',
        weixin: '',
        source_channel: null,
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

const onXiaoquChange = (val, option) => {
  formState.value = {
    ...formState.value,
    current_xiaoqu_name: option?.label
  }
}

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
    if (values.tags) {
      values.tags = values.tags.map(item => {
        if (typeof item === 'object' && item.value) {
          return item.value
        }
        return item
      })
    }
    if (values.current_xiaoqu_id) {
      values.current_xiaoqu_name = formState.value.current_xiaoqu_name
    }
    if (values['created_at']) {
      values['created_at'] = values['created_at'].startOf('day').format('YYYY-MM-DD HH:mm:ss.SSSSSS')
    } else {
      delete values.created_at
    }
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
}

onMounted(() => {
  tagsStore.getTags()
})
</script>
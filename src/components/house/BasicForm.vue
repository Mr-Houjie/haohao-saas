<template>
  <a-modal v-model:open="formStore.isOpen" :title="mode === 'create' ? '添加房源' : '编辑房源'" :width="860"
    :mask-closable="false" ok-text="保存" cancel-text="取消" @ok="onSubmit" @close="formStore.close" :zIndex="1001"
    :class="{'long-form-modal': !editGroups.length }">
    <a-form :model="formState" layout="vertical" autocomplete="off" ref="formRef" v-if="formState">
      <template v-if="!editGroups.length ||editGroups.includes('basic')">
        <div class="mt-[16px] mb-[8px] ml-[-12px]">
          <span class=" text-blue-500 py-[2px] px-[4px] font-medium text-[15px]">【基本信息】</span>
        </div>
        <a-row :gutter="16">
          <a-col :span="12">
            <a-form-item label="小区" name="xiaoqu_id" :rules="{ required: true, message: '' }">
              <XiaoquPicker placeholder="搜索小区：名字/拼音/首字母" v-model="formState.xiaoqu_id" @change="onXiaoquChange"
                :disabled="!!formState.xiaoqu" :default-xiaoqu="formState.xiaoqu" />
            </a-form-item>
          </a-col>
          <a-col :span="12">
            <a-row :gutter="8">
                <a-col :span="8">
                  <a-form-item name="building_no" label="户室号" :rules="{ required: true, message: '' }">
                    <a-input-number v-model:value="formState.building_no" placeholder="楼栋" addonAfter="栋" />
                  </a-form-item>
                </a-col>
                <a-col :span="8">
                  <a-form-item name="unit_no" label=" " :rules="{ required: true, message: '' }">
                    <a-input-number v-model:value="formState.unit_no" placeholder="单元" addonAfter="单元" />
                  </a-form-item>
                </a-col>
                <a-col :span="8">
                  <a-form-item name="room_no" label=" " :rules="{ required: true, message: '' }">
                    <a-input v-model:value="formState.room_no" placeholder="门牌号" addonAfter="号" />
                  </a-form-item>
                </a-col>
              </a-row>
          </a-col>
        </a-row>
        <a-row :gutter="16">
          <a-col :span="12">
            <a-row :gutter="8">
              <a-col :span="12">
                <a-form-item name="floor_index" label="楼层" :rules="{ required: true, message: '' }">
                  <a-input-number v-model:value="formState.floor_index" :controls="false" placeholder="几"
                  addonBefore="第" addonAfter="层" style="text-align: center;" />
                </a-form-item>
              </a-col>
              <a-col :span="12">
                <a-form-item name="floor_total" label=" " :rules="{ required: true, message: '' }">
                  <a-input-number v-model:value="formState.floor_total" :controls="false" placeholder="总楼层"
                  addonBefore="共" addonAfter="层" />
                </a-form-item>
              </a-col>
            </a-row>
          </a-col>
          <a-col :span="12">
            <a-row :gutter="0">
              <a-col :span="6">
                <a-form-item name="room_num" label="户型" :rules="{ required: true, message: '' }">
                  <a-input-group compact>
                    <a-select style="width:60%" v-model:value="formState.room_num" :options="numberConst.options"
                      placeholder="几" />
                    <span class="px-[8px] leading-[30px] border border-gray-300">室</span>
                  </a-input-group>
                </a-form-item>
              </a-col>
              <a-col :span="6">
                <a-form-item name="hall_num" label=" " :rules="{ required: true, message: '' }">
                  <a-input-group compact>
                    <a-select style="width:60%" v-model:value="formState.hall_num" :options="numberConst.options"
                      placeholder="几" />
                    <span class="px-[8px] leading-[30px] border border-gray-300">厅</span>
                  </a-input-group>
                </a-form-item>
              </a-col>
              <a-col :span="6">
                <a-form-item name="bath_num" label=" " :rules="{ required: true, message: '' }">
                  <a-input-group compact>
                    <a-select style="width:60%" v-model:value="formState.bath_num" :options="numberConst.options"
                      placeholder="几" />
                    <span class="px-[8px] leading-[30px] border border-gray-300">卫</span>
                  </a-input-group>
                </a-form-item>
              </a-col>
              <a-col :span="6">
                <a-form-item name="balcony_num" label=" " :rules="{ required: true, message: '' }">
                  <a-input-group compact>
                    <a-select style="width:60%" v-model:value="formState.balcony_num" :options="numberConst.options"
                      placeholder="几" />
                    <span class="px-[4px] leading-[30px] border border-gray-300">阳台</span>
                  </a-input-group>
                </a-form-item>
              </a-col>
            </a-row>
          </a-col>
        </a-row>
        <a-row :gutter="16">
          <a-col :span="6">
            <a-form-item label="售价" name="price" :rules="{ required: true, message: '' }">
              <a-input-number v-model:value="formState.price" placeholder="请输入售价" addonAfter="万" />
            </a-form-item>
          </a-col>
          <a-col :span="6">
            <a-form-item label="建筑面积" name="area" :rules="{ required: true, message: '' }">
              <a-input-number v-model:value="formState.area" placeholder="建筑面积" addonAfter="m²" />
            </a-form-item>
          </a-col>
          <a-col :span="6">
            <a-form-item label="套内面积" name="inner_area">
              <a-input-number v-model:value="formState.inner_area" placeholder="套内面积" addonAfter="m²" />
            </a-form-item>
          </a-col>
          <a-col :span="6">
            <a-form-item label="朝向" name="direction">
              <a-select v-model:value="formState.direction" :options="directionConst.options" placeholder="请选择朝向"
                allowClear></a-select>
            </a-form-item>
          </a-col>
        </a-row>
        <a-row :gutter="16">
          <a-col :span="6">
            <a-form-item label="装修" name="decoration">
              <a-select v-model:value="formState.decoration" :options="decorationConst.options" placeholder="请选择装修"
                allowClear></a-select>
            </a-form-item>
          </a-col>
          <a-col :span="6">
            <a-form-item label="入住情况" name="occupancy">
              <a-select v-model:value="formState.occupancy" :options="occupancyConst.options" placeholder="请选择入住情况"
                allowClear></a-select>
            </a-form-item>
          </a-col>
          <a-col :span="6">
            <a-form-item label="看房时间" name="viewing_time">
              <a-select v-model:value="formState.viewing_time" :options="viewingTimeConst.options" placeholder="请选择看房时间"
                allowClear></a-select>
            </a-form-item>
          </a-col>
          <a-col :span="6">
            <a-form-item label="房源特色" name="tags">
              <a-select v-model:value="formState.tags" mode="tags" :maxTagCount="1" :options="houseTagConst.options"
                placeholder="请选择或输入房源特色标签" allowClear></a-select>
            </a-form-item>
          </a-col>
        </a-row>
        <a-row :gutter="16">
          <a-col :span="6" v-if="mode === 'create'">
            <a-form-item label="状态" name="status">
                <a-select v-model:value="formState.status" :options="houseStatusConst.options" placeholder="请选择状态" />
            </a-form-item>
          </a-col>
          <a-col :span="6">
            <a-form-item label="等级" name="level">
              <a-select v-model:value="formState.level" :options="houseLevelConst.options" placeholder="请选择等级"
                allowClear></a-select>
            </a-form-item>
          </a-col>
          <a-col :span="6">
            <a-form-item label="房源标签" name="marks">
              <a-select v-model:value="formState.marks" mode="multiple" :maxTagCount="1" :options="houseTags"
                placeholder="请选择房源标签" allowClear></a-select>
            </a-form-item>
          </a-col>
          <a-col :span="6">
            <a-form-item label="贝壳房源编号" name="ke_house_id">
              <a-input v-model:value="formState.ke_house_id" placeholder="请输入贝壳房源编号" />
            </a-form-item>
          </a-col>
        </a-row>
        <a-row :gutter="16">
          <a-col :span="24">
            <a-form-item label="房源备注" name="remark">
              <a-textarea v-model:value="formState.remark" :autoSize="{ minRows: 2, maxRows: 5 }"
                placeholder="请输入房源备注" />
            </a-form-item>
          </a-col>
          <a-col :span="24">
            <a-form-item label="房源推荐语(用户可见)" name="evaluation">
              <a-textarea v-model:value="formState.evaluation" :autoSize="{ minRows: 2, maxRows: 5 }"
                placeholder="请输入房源推荐语" />
            </a-form-item>
          </a-col>
        </a-row>
      </template>
      <template v-if="mode === 'create' || editGroups.includes('contact')">
        <div class="mt-[16px] mb-[8px] ml-[-16px]">
          <span class="text-blue-500 py-[2px] px-[4px] font-medium text-[15px]">【联系人】</span>
          <span class="border rounded cursor-pointer px-[4px] py-[2px] text-[12px] font-medium text-gray-500 hover:text-black" @click="addContact">
            <PlusOutlined />
            <span>添加</span>
          </span>
        </div>
        <div v-for="(contact, index) in formState.contacts" :key="index">
          <div class="flex items-center justify-start leading-none text-gray-400 mb-[8px]" v-if="formState.contacts.length > 1">
            <span class="text-[14px]">联系人 #{{ index + 1 }}</span>
            <span class="ml-[12px] cursor-pointer hover:text-red-500" title="删除" @click="removeContact(index)">
              <DeleteOutlined />
            </span>
          </div>
          <a-row :gutter="16">
            <a-col :span="6">
              <a-form-item label="姓名" :name="['contacts', index, 'name']" :rules="{ required: true, message: '' }">
                <a-input v-model:value="contact.name" placeholder="请输入姓名" :disabled="formState.edit_disabled" />
              </a-form-item>
            </a-col>
            <a-col :span="6">
              <a-form-item label="电话" :name="['contacts', index, 'phone']" :rules="{ required: true, message: '' }">
                <a-input v-model:value="contact.phone" placeholder="请输入电话" :disabled="formState.edit_disabled" />
              </a-form-item>
            </a-col>
            <a-col :span="6">
              <a-form-item label="微信" :name="['contacts', index, 'weixin']">
                <a-input v-model:value="contact.weixin" placeholder="请输入微信" :disabled="formState.edit_disabled" />
              </a-form-item>
            </a-col>
            <a-col :span="6">
              <a-form-item label="性别" :name="['contacts', index, 'gender']">
                <a-select v-model:value="contact.gender" :options="genderConst.options" placeholder="请选择性别" 
                  :disabled="formState.edit_disabled" allowClear>
                </a-select>
              </a-form-item>
            </a-col>
          </a-row>
          <a-row :gutter="16">
            <a-col :span="24">
              <a-form-item label="备注" :name="['contacts', index, 'remark']">
                <a-textarea v-model:value="contact.remark" :autoSize="{ minRows: 1, maxRows: 5 }"
                  placeholder="请输入联系人相关备注内容" :disabled="formState.edit_disabled" />
              </a-form-item>
            </a-col>
          </a-row>
        </div>
      </template>
      <template v-if="!editGroups.length ||editGroups.includes('related_user')">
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
              <UserPicker placeholder="请选择出售方" v-model="formState.owner_id" :default-user="formState.owner" :disabled="formState.edit_disabled" />
            </a-form-item>
          </a-col>
          <!-- <a-col :span="6">
            <a-form-item label="实堪方" name="inspector_id">
              <UserPicker placeholder="请选择实堪方" v-model="formState.inspector_id" :default-user="formState.inspector" />
            </a-form-item>
          </a-col>
          <a-col :span="6">
            <a-form-item label="钥匙方" name="keyholder_id">
              <UserPicker placeholder="请选择钥匙方" v-model="formState.keyholder_id" :default-user="formState.keyholder" />
            </a-form-item>
          </a-col> -->
        </a-row>
      </template>
      <template v-if="!editGroups.length ||editGroups.includes('related_trading')">
        <div class="mt-[16px] mb-[8px] ml-[-12px]">
          <span class=" text-blue-500 py-[2px] px-[4px] font-medium text-[15px]">【交易相关】</span>
        </div>
        <a-row :gutter="16">
          <a-col :span="5">
            <a-form-item label="核验码" name="verify_code">
              <a-input v-model:value="formState.verify_code" placeholder="请输入核验码" />
            </a-form-item>
          </a-col>
          <a-col :span="5">
            <a-form-item label="房本年限" name="holding_years">
              <a-select v-model:value="formState.holding_years" :options="propertyYearConst.options"
                placeholder="请选择" allowClear></a-select>
            </a-form-item>
          </a-col>
          <a-col :span="4">
            <a-form-item label="是否唯一" name="is_unique">
              <a-select v-model:value="formState.is_unique" :options="boolConst.options" placeholder="请选择"
                allowClear></a-select>
            </a-form-item>
          </a-col>
          <a-col :span="4">
            <a-form-item label="有无贷款" name="is_loan">
              <a-select v-model:value="formState.is_loan" :options="boolConst.options" placeholder="请选择"
                allowClear></a-select>
            </a-form-item>
          </a-col>
          <a-col :span="6">
            <a-form-item label="是否抵押" name="is_mortgage">
              <a-select v-model:value="formState.is_mortgage" :options="boolConst.options" placeholder="请选择"
                allowClear></a-select>
            </a-form-item>
          </a-col>
        </a-row>
        <a-row :gutter="16">
          <a-col :span="24">
            <a-form-item label="出售原因" name="sell_reason">
              <a-textarea
                v-model:value="formState.sell_reason"
                :autoSize="{ minRows: 2, maxRows: 6 }"
                :maxLength="200"
                placeholder="请输入出售原因" />
            </a-form-item>
          </a-col>
        </a-row>
      </template>
    </a-form>
  </a-modal>
</template>
<script setup>
import { ref, onMounted } from 'vue';
import { message } from 'ant-design-vue';
import { PlusOutlined, DeleteOutlined } from '@ant-design/icons-vue';
import { useUserStore } from '@/stores/user';
import { useHouseFormStore } from '@/stores/form';
import { useTagsStore } from '@/stores/tags';
import UserPicker from '@/components/UserPicker.vue';
import XiaoquPicker from '@/components/XiaoquPicker.vue';
import Loading from '@/components/loading';
import { housesApi } from '@/services';
import {
  genderConst, numberConst, directionConst, decorationConst,
  propertyYearConst, viewingTimeConst, boolConst,
  occupancyConst, houseTagConst, houseStatusConst, houseLevelConst
} from '@/constants/form';

const formStore = useHouseFormStore()
const userStore = useUserStore()
const tagsStore = useTagsStore()
const houseTags = ref([])

const formState = ref(null);
const mode = ref('create')
const editGroups = ref([])

tagsStore.$subscribe((_, state) => {
  if (state.tags && state.tags['house']) {
    houseTags.value = state.tags['house'].map(item => ({
      value: item.id,
      label: item.label
    }))
  } else {
    houseTags.value = []
  }
})

formStore.$subscribe(async (_, state) => {
  const { isOpen, payload } = state
  const userInfo = await userStore.getUser()
  if (isOpen) {
    if (payload) {
      const { related_users } = payload
      const disabled = !userInfo.isAdmin && userInfo.id!== related_users.creator?.id && userInfo.id!== related_users.owner?.id
      formState.value = {
        ...payload,
        ...related_users,
        xiaoqu: {
          id: payload.xiaoqu_id,
          name: payload.xiaoqu_name
        },
        is_loan: boolConst.transValue(payload.is_loan),
        is_mortgage: boolConst.transValue(payload.is_mortgage),
        is_unique: boolConst.transValue(payload.is_unique),
        creator_id: related_users.creator?.id,
        owner_id: related_users.owner?.id,
        edit_disabled: disabled
      }
      mode.value = 'edit'
      editGroups.value = payload.editGroups || []
    } else {
      formState.value = {
        status: 1,
        contacts: [{
          name: '',
          phone: '',
          weixin: '',
          gender: null,
          remark: ''
        }],
        creator: {
          id: userInfo.id,
          name: userInfo.name
        }
      }
      mode.value = 'create'
      editGroups.value = []
    }
  } else {
    formState.value = null
  }
})

const onXiaoquChange = (val, option) => {
  formState.value = {
    ...formState.value,
    xiaoqu_name: option?.label
  }
}

const addContact = () => {
  if (!formState.value.contacts) {
    formState.value.contacts = [];
  }
  formState.value.contacts.push({
    name: '',
    phone: '',
    weixin: '',
    gender: null,
    remark: ''
  });
}

const removeContact = (index) => {
  formState.value.contacts.splice(index, 1);
}

const formRef = ref(null);

const onSubmit = async () => {
  formRef.value.validate().then(async (values) => {
    const payload = {
      ...values
    }
    if (values.xiaoqu_id) {
      payload.xiaoqu_name = formState.value.xiaoqu_name
    }
    // 没有编辑权限的账户，去除不能编辑的字段
    if (payload.disabled) {
      delete payload.contact_gender
      delete payload.contact_name
      delete payload.contact_phone
      delete payload.contact_weixin
    }
    if (payload.marks) {
      payload.marks = payload.marks.map(item => {
        if (typeof item === 'object' && item.value) {
          return item.value
        }
        return item
      })
    }
    const loading = Loading.show({
      text: '正在提交中...'
    })
    let res = null
    if (formState.value.id) {
      res = await housesApi.update(formState.value.id, payload)
    } else {
      res = await housesApi.create(payload)
    }
    if (res && res.code === 0) {
      message.success('提交成功')
      formStore.emit('success')
      formStore.close()
    }
    loading.close()
  }).catch(() => { })
};

onMounted(() => {
  tagsStore.getTags()
})
</script>

<style scoped>
:deep(.ant-input-group.ant-input-group-compact>*:not(:last-child)) {
  border-width: 0 !important;
}
</style>
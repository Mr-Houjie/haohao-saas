<template>
  <a-modal v-model:open="formStore.isOpen" :title="!formStore.payload ? '添加房源' : '编辑房源'" :width="720"
    :mask-closable="false" ok-text="保存" cancel-text="取消" @ok="onSubmit" @close="formStore.close" :zIndex="1001"
    :mask-style="{ backgroundColor: 'rgba(0, 0, 0, .5)', backdropFilter: 'blur(8px)' }" class="house-basic-form-modal">
    <a-form :model="formState" :rules="rules" layout="vertical" autocomplete="off" ref="formRef">
      <div class="mt-[16px] mb-[8px] ml-[-12px]">
        <span class=" text-blue-500 py-[2px] px-[4px] font-medium text-[15px]">【基本信息】</span>
      </div>
      <a-row :gutter="16">
        <a-col :span="10">
          <a-form-item label="小区" name="xiaoqu_id">
            <XiaoquPicker placeholder="搜索小区：名字/拼音/首字母" v-model="formState.xiaoqu_id" @change="onXiaoquChange" />
          </a-form-item>
        </a-col>
        <a-col :span="14">
          <a-form-item label="房屋所在" :rules="{ required: true }">
            <a-input-group compact>
              <a-input-number style="width: 25%" v-model:value="formState.building_no" placeholder="楼栋" />
              <a-input-number style="width: 25%;" v-model:value="formState.unit_no" placeholder="单元" />
              <a-input style="width: 25%;" v-model:value="formState.room_no" placeholder="门牌号" />
              <a-input-number style="width: 25%;" v-model:value="formState.floor_no" placeholder="楼层" />
            </a-input-group>
          </a-form-item>
        </a-col>
      </a-row>
      <a-row :gutter="16">
        <a-col :span="24">
          <a-form-item label="户型" :rules="{ required: true }">
            <a-row :gutter="8">
              <a-col :span="6">
                <a-input-group compact>
                  <a-select style="width:70%" v-model:value="formState.room_num" :options="numberConst.options"
                  placeholder="几" />
                  <a-button>室</a-button>
                </a-input-group>
              </a-col>
              <a-col :span="6">
                <a-input-group compact>
                  <a-select style="width:70%" v-model:value="formState.hall_num" :options="numberConst.options"
                  placeholder="几" />
                  <a-button>厅</a-button>
                </a-input-group>
              </a-col>
              <a-col :span="6">
                <a-input-group compact>
                  <a-select style="width:70%" v-model:value="formState.bath_num" :options="numberConst.options"
                  placeholder="几" />
                  <a-button>卫</a-button>
                </a-input-group>
              </a-col>
              <a-col :span="6">
                <a-input-group compact>
                  <a-select style="width:60%" v-model:value="formState.balcony_num" :options="numberConst.options"
                  placeholder="几" />
                  <a-button>阳台</a-button>
                </a-input-group>
              </a-col>
            </a-row>
          </a-form-item>
        </a-col>
      </a-row>
      <a-row :gutter="16">
        <a-col :span="8">
          <a-form-item label="建筑面积" name="area">
            <a-input-number v-model:value="formState.area" placeholder="请输入建筑面积" addonAfter="m²" />
          </a-form-item>
        </a-col>
        <a-col :span="8">
          <a-form-item label="售价" name="price">
            <a-input-number v-model:value="formState.price" placeholder="请输入售价" addonAfter="万" />
          </a-form-item>
        </a-col>
        <a-col :span="8">
          <a-form-item label="套内面积" name="inner_area">
            <a-input-number v-model:value="formState.inner_area" placeholder="请输入套内面积" addonAfter="m²" />
          </a-form-item>
        </a-col>
      </a-row>
      <a-row :gutter="16">
        <a-col :span="8">
          <a-form-item label="朝向" name="direction">
            <a-select v-model:value="formState.direction" :options="directionConst.options" placeholder="请选择朝向" allowClear></a-select>
          </a-form-item>
        </a-col>
        <a-col :span="8">
          <a-form-item label="装修" name="decoration">
            <a-select v-model:value="formState.decoration" :options="decorationConst.options" placeholder="请选择修" allowClear></a-select>
          </a-form-item>
        </a-col>
      </a-row>

      <div class="mt-[16px] mb-[8px] ml-[-16px]">
        <span class=" text-blue-500 py-[2px] px-[4px] font-medium text-[15px]">【业主/联系人】</span>
      </div>
      <a-row :gutter="16">
        <a-col :span="6">
          <a-form-item label="姓名" name="contact_name">
            <a-input v-model:value="formState.contact_name" placeholder="请输入姓名" />
          </a-form-item>
        </a-col>
        <a-col :span="6">
          <a-form-item label="电话" name="contact_phone">
            <a-input v-model:value="formState.contact_phone" placeholder="请输入电话" />
          </a-form-item>
        </a-col>
        <a-col :span="6">
          <a-form-item label="微信" name="contact_weixin">
            <a-input v-model:value="formState.contact_weixin" placeholder="请输入微信" />
          </a-form-item>
        </a-col>
        <a-col :span="6">
          <a-form-item label="性别" name="contact_gender">
            <a-select v-model:value="formState.contact_gender" :options="genderConst.options" placeholder="请选择性别"
              allowClear></a-select>
          </a-form-item>
        </a-col>
      </a-row>
      <a-row :gutter="16">
        <a-col :span="24">
          <a-form-item label="备注" name="contact_remark">
            <a-textarea v-model:value="formState.contact_remark" :autoSize="{ minRows: 2, maxRows: 6 }" placeholder="请输入备注内容" />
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
            <UserPicker placeholder="请选择出售" v-model="formState.owner_id" :default-user="formState.owner" />
          </a-form-item>
        </a-col>
        <a-col :span="6">
          <a-form-item label="实堪方" name="owner_id">
            <UserPicker placeholder="请选择实堪方" v-model="formState.owner_id" :default-user="formState.owner" />
          </a-form-item>
        </a-col>
        <a-col :span="6">
          <a-form-item label="钥匙方" name="owner_id">
            <UserPicker placeholder="请选择钥匙方" v-model="formState.owner_id" :default-user="formState.owner" />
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
import XiaoquPicker from '@/components/XiaoquPicker.vue';
import Loading from '@/components/loading';
import { clientsApi } from '@/services';
import { genderConst, numberConst, directionConst, decorationConst } from '@/constants/form';

const formStore = useHouseFormStore()
const userStore = useUserStore()

const formState = ref({});

formStore.$subscribe(async (_, state) => {
  const { isOpen, payload } = state
  if (isOpen) {
    if (payload) {
      formState.value = {
        ...payload
      }
    } else {
      const userInfo = await userStore.getUserInfo()
      formState.value = {
        creator: {
          id: userInfo.id,
          name: userInfo.name
        }
      }
    }
  }
})

const onXiaoquChange = (val, option) => {
  formState.value = {
    ...formState.value,
    xiaoqu_name: option?.label
  }
}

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
    console.log(formState.value)
    return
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
<template>
  <a-modal v-model:open="isOpen" :title="payload?.id ? '编辑需求信息' : '添加需求信息'" :width="720" :mask-closable="false"
    ok-text="保存" cancel-text="取消" @ok="onSubmit" @close="close">
    <a-form :model="formState" :rules="rules" layout="vertical" autocomplete="off" ref="formRef">
      <a-row :gutter="16" class="mt-[24px]">
        <a-col :span="8">
          <a-form-item label="类型" name="demand">
            <a-select v-model:value="formState.demands" :options="demandConst.options" placeholder="请选择需求类型" mode="multiple"
              allowClear></a-select>
          </a-form-item>
        </a-col>
        <a-col :span="8">
          <a-form-item label="总价" name="prices">
            <a-select v-model:value="formState.prices" :options="priceConst.options" mode="multiple">
              <template #dropdownRender="{ menuNode: menu }">
                <v-nodes :vnodes="menu" />
                <div class="border-t border-gray-100 mt-[12px] pb-[8px]">
                  <div class="text-gray-600 font-bold text-[13px] py-[4px] pl-[4px]">自定义</div>
                  <div class="flex px-[4px] gap-[4px] justify-between">
                    <div class="flex items-center gap-[4px]">
                      <a-input-number v-model:value="customPriceRange[0]" size="small" placeholder="最小"
                        style="width: 60px;" :controls="false" />
                      <span class="text-gray-300 text-[12px]">至</span>
                      <a-input-number v-model:value="customPriceRange[1]" size="small" placeholder="最大"
                        style="width: 60px;" :controls="false" />
                    </div>
                    <a-button type="link" size="small" @click="addCustomPrice">确认</a-button>
                  </div>
                </div>
              </template>
            </a-select>
          </a-form-item>
        </a-col>
        <a-col :span="8">
          <a-form-item label="面积" name="areas">
            <a-select v-model:value="formState.areas" :options="areaConst.options" mode="multiple">
              <template #dropdownRender="{ menuNode: menu }">
                <v-nodes :vnodes="menu" />
                <div class="border-t border-gray-100 mt-[12px] pb-[8px]">
                  <div class="text-gray-600 font-bold text-[13px] py-[4px] pl-[4px]">自定义</div>
                  <div class="flex px-[4px] gap-[4px] justify-between">
                    <div class="flex items-center gap-[4px]">
                      <a-input-number v-model:value="customAreaRange[0]" size="small" placeholder="最小"
                        style="width: 60px;" :controls="false" />
                      <span class="text-gray-300 text-[12px]">至</span>
                      <a-input-number v-model:value="customAreaRange[1]" size="small" placeholder="最大"
                        style="width: 60px;" :controls="false" />
                    </div>
                    <a-button type="link" size="small" @click="addCustomArea">确认</a-button>
                  </div>
                </div>
              </template>
            </a-select>
          </a-form-item>
        </a-col>
      </a-row>
      <a-row :gutter="16">
        <a-col :span="8">
          <a-form-item label="房型" name="rooms">
            <a-select v-model:value="formState.rooms" :options="roomConst.options" placeholder="请选择房型" mode="multiple"
              allowClear></a-select>
          </a-form-item>
        </a-col>
        <a-col :span="8">
          <a-form-item label="楼层" name="floors">
            <a-select v-model:value="formState.floors" :options="floorConst.options" placeholder="请选择楼层" mode="multiple"
              allowClear></a-select>
          </a-form-item>
        </a-col>
        <a-col :span="8">
          <a-form-item label="朝向" name="directions">
            <a-select v-model:value="formState.directions" :options="directionConst.options" placeholder="请选择朝向"
              mode="multiple" allowClear></a-select>
          </a-form-item>
        </a-col>
      </a-row>
      <a-row :gutter="16">
        <a-col :span="8">
          <a-form-item label="装修" name="decorations">
            <a-select v-model:value="formState.decorations" :options="decorationConst.options" placeholder="请选择装修"
              mode="multiple" allowClear></a-select>
          </a-form-item>
        </a-col>
        <a-col :span="8">
          <a-form-item label="房龄" name="ages">
            <a-select v-model:value="formState.ages" :options="ageConst.options" placeholder="请选择房龄" mode="multiple"
              allowClear></a-select>
          </a-form-item>
        </a-col>
      </a-row>
      <a-row :gutter="16">
        <a-col :span="24">
          <a-form-item label="需求备注" name="remark">
            <a-textarea v-model:value="formState.remark" :autoSize="{ minRows: 2, maxRows: 6 }" placeholder="请输入备注内容" />
          </a-form-item>
        </a-col>
      </a-row>
    </a-form>
  </a-modal>
</template>
<script setup>
import { reactive, ref, computed, defineComponent } from 'vue';
import { message } from 'ant-design-vue';
import Loading from '@/components/loading';
import { clientsApi } from '@/services';
import {
  priceConst, demandConst, areaConst,
  roomConst, floorConst, directionConst,
  decorationConst, ageConst
} from '@/constants/form'

const props = defineProps({
  open: Boolean,
  id: String,
  payload: Object
})

const VNodes = defineComponent({
  props: {
    vnodes: {
      type: Object,
      required: true,
    },
  },
  render() {
    return this.vnodes;
  },
});

const emit = defineEmits(['update:open', 'update'])

const isOpen = computed({
  get: () => props.open,
  set: (val) => emit('update:open', val)
})

const close = () => {
  emit('update:open', false)
}

const customPriceRange = ref([])
const addCustomPrice = () => {
  const [min, max] = customPriceRange.value
  if (!min && !min) {
    message.warning('请输入价格区间')
    return
  }

  if (min >= max) {
    message.warning('最小值必须小于最大值')
    return
  }

  let priceRange, label

  if (!min) {
    priceRange = `[,${max}]`
    label = `${max}万以内`
  } else if (!max) {
    priceRange = `[${min},]`
    label = `${min}万以上`
  } else {
    priceRange = `[${min},${max}]`
    label = `${min}-${max}万`
  }

  formState.prices = [...(formState.prices || []), {
    label,
    value: priceRange
  }]

  customPriceRange.value = []
}

const customAreaRange = ref([])
const addCustomArea = () => {
  const [min, max] = customAreaRange.value
  if (!min && !min) {
    message.warning('请输入面积区间')
    return
  }

  if (min >= max) {
    message.warning('最小值必须小于最大值')
    return
  }

  let areas, label

  if (!min) {
    areas = `[,${max}]`
    label = `${max}m²以内`
  } else if (!max) {
    areas = `[${min},]`
    label = `${min}m²以上`
  } else {
    areas = `[${min},${max}]`
    label = `${min}-${max}m²`
  }

  formState.areas = [...(formState.areas || []), {
    label,
    value: areas
  }]

  customAreaRange.value = []
}

function getSelected(values = [], get) {
  const res = []
  values.forEach(val => {
    const item = get(val)
    if (item) {
      res.push(item)
    }
  })
  return res
}

const formState = reactive({
  demands: getSelected(props.payload?.demands, demandConst.get),
  prices: getSelected(props.payload?.prices, priceConst.get),
  areas: getSelected(props.payload?.areas, areaConst.get),
  rooms: getSelected(props.payload?.rooms, roomConst.get),
  floors: getSelected(props.payload?.floors, floorConst.get),
  directions: getSelected(props.payload?.directions, directionConst.get),
  decorations: getSelected(props.payload?.decorations, decorationConst.get),
  ages: getSelected(props.payload?.ages, ageConst.get),
  remark: props.payload?.remark || ''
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
  const loading = Loading.show({
    text: '正在提交中...'
  })

  const extractValues = (arr) => {
    return arr?.map(item => item.value ?? item)
  }
  
  const payload = {
    demands: extractValues(formState.demands),
    prices: extractValues(formState.prices),
    areas: extractValues(formState.areas),
    rooms: extractValues(formState.rooms),
    floors: extractValues(formState.floors),
    directions: extractValues(formState.directions),
    decorations: extractValues(formState.decorations),
    ages: extractValues(formState.ages),
    remark: formState.remark
  }

  const res = await clientsApi.requirements({
    client_id: props.id,
    ...payload
  }).catch(() => { })
  loading.close()
  if (res && res.code === 0) {
    emit('update')
    message.success('提交成功')
    close()
  }
};
</script>
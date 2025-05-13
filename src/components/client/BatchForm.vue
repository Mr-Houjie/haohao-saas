<template>
  <a-modal v-model:open="isOpen" :title="'批量添加' + (isParsed ? '(' + formState.clients.length + ')' : '')" :width="780"
    :mask-closable="false" :ok-text="isParsed ? '提交保存' : '开始解析'" cancel-text="取消" @ok="onSubmit" @close="close" :zIndex="1001"
    class="long-form-modal"
  >
    <div class="my-[24px]" v-if="!isParsed">
      <div class="text-[14px] absolute bottom-[20px]">
        <a href="https://cdn.amillion.cn/saas/assets/批量添加客源模板.xlsx"
          target="_blank"
          class="inline-block font-bold leading-none pb-[2px] !text-gray-600 border-b">
          <FileTextOutlined />
          <span class="ml-[2px]">下载批量添加客源模板.xlsx</span>
        </a>
      </div>
      <a-textarea v-model:value="patchContent" :autoSize="{ minRows: 10, maxRows: 12 }" placeholder="请复制你表格中的内容直接粘贴到这里" />
    </div>
    
    <a-form :model="formState" layout="vertical" autocomplete="off" ref="formRef" v-if="formState.clients && formState.clients.length">
      <div class="relative border-b border-gray-100 pt-[12px]" :class="{'!border-0': index === formState.clients.length - 1}" v-for="(item, index) in formState.clients" :key="index">
        <div class="bg-blue-500 text-white inline-block px-[8px] py-[2px] leading-none rounded font-medium"># {{ index + 1 }}</div>
        <span class="absolute right-0 text-[12px] cursor-pointer p-[2px] text-gray-400 hover:text-gray-600" @click="remove(index)"><DeleteOutlined /></span>
        <a-row :gutter="8">
          <a-col :span="5">
            <a-form-item label="姓名" :name="['clients', index, 'name']" :rules="{ required: true, message: '' }">
              <a-input v-model:value="formState.clients[index].name" placeholder="请输入姓名" />
            </a-form-item>
          </a-col>
          <a-col :span="5">
            <a-form-item label="电话" :name="['clients', index, 'phone']">
              <a-input v-model:value="formState.clients[index].phone" placeholder="请输入电话" />
            </a-form-item>
          </a-col>
          <a-col :span="4">
            <a-form-item label="微信号" :name="['clients', index, 'weixin']">
              <a-input v-model:value="formState.clients[index].weixin" placeholder="请输入微信号" />
            </a-form-item>
          </a-col>
          <a-col :span="5">
            <a-form-item label="来源渠道" :name="['clients', index, 'source_channel']" :rules="{ required: true, message: '' }">
              <a-select v-model:value="formState.clients[index].source_channel" :options="channelConst.options" placeholder="请选择来源渠道" />
            </a-form-item>
          </a-col>
          <a-col :span="5">
            <a-form-item label="来源人" :name="['clients', index, 'source_id']">
              <UserPicker placeholder="请选择来源人" v-model="formState.clients[index].source_id" :defaultUser="item.source" placement="topLeft" />
            </a-form-item>
          </a-col>
          <a-col :span="24">
            <a-form-item label="" :name="['clients', index, 'remark']">
              <a-textarea v-model:value="formState.clients[index].remark" :autoSize="{ minRows: 1, maxRows: 6 }" placeholder="请输入备注内容" />
            </a-form-item>
          </a-col>
        </a-row>
      </div>
    </a-form>
  </a-modal>
</template>
<script setup>
import { ref, computed, watch, reactive, h } from 'vue';
import { message, notification } from 'ant-design-vue';
import UserPicker from '@/components/UserPicker.vue';
import Loading from '@/components/loading';
import { accountApi, clientsApi } from '@/services';
import { channelConst } from '@/constants/form'
import { parseExcelContent } from '@/utils/helper'
import { DeleteOutlined, FileTextOutlined } from '@ant-design/icons-vue';

const props = defineProps({
    open: Boolean
})

const isParsed = ref(false)
const patchContent = ref('')
const formRef = ref(null);

const formState = reactive({
  clients: [],
})


const emit = defineEmits(['update:open', 'update'])

const isOpen = computed({
    get: () => props.open,
    set: (val) => emit('update:open', val)
})

const close = () => {
  emit('update:open', false)
}

watch(() => props.open, (val) => {
  if (!val) {
    isParsed.value = false
    formState.clients = []
    patchContent.value = ''
  }
})

const onParse = async () => {
  const content = patchContent.value
  if (!content) {
    message.error('请粘贴客源信息')
    return
  }

  let list = null
  try {
    const source_names = []
    const parsedList = parseExcelContent(content)
    // 如果第一条是表头
    if (parsedList[0]) {
      const [name, phone] = parsedList[0]
      if (name === '客户姓名' && phone === '电话') {
        parsedList.shift()
      }
    }
    list = parsedList.map((item, index) => {
      if (item.length < 5) {
        throw new Error('')
      }
      let [name, phone, weixin, source_channel, remark, source_name] = item
      if (source_name && !source_names.includes(source_name)) {
        source_names.push(source_name)
      }

      if (source_channel) {
        if (!channelConst.get(source_channel)) {
          notification.error({
            message: `【#${index + 1}】来源渠道错误`,
            description: `来源渠道【${source_channel}】不存在`,
            duration: null
          })
          source_channel = null
        }
      }

      return {
        name,
        phone,
        weixin,
        source_channel,
        remark: remark.replace(/\n/g, ''),
        source_name
      }
    })

    if (source_names.length > 0) {
      const res = await accountApi.matchs({
        names: source_names
      })
      if (res && res.code === 0) {
        const { results } = res.data
        list.forEach((item, index) => {
          if (item.source_name) {
            const source = results.find(user => user.name === item.source_name || user.alias === item.source_name)
            if (source) {
              item.source_id = source.id
              item.source = source
            } else {
              notification.error({
                message: `【#${index + 1}】来源人错误`,
                description: `来源人【${item.source_name}】不存在`,
                duration: null
              })
            }
          }
        })
      }
    }
  } catch {
    message.error('客源信息格式错误')
    return
  }
  if (!list || list.length === 0) {
    message.error('客源信息格式错误')
    return
  }
  formState.clients = list
  isParsed.value = true
}

const validateValues = (values) => {
  let passed = true
  let phones = {}
  for (let i = 0; i < values.length; i++) {
    const item = values[i]
    if (!item.name) {
      message.error(`第${i + 1}个客户：姓名不能为空`)
      return false
    }
    if (!item.phone && !item.weixin) {
      message.error(`第${i + 1}个客户：电话和微信号必填其一`)
      return false
    }
    if (!item.source_channel) {
      message.error(`第${i + 1}个客户：来源渠道不能为空`)
      return false
    }
    
    if (item.phone) {
      if (phones[item.phone]) {
        message.error(`电话号码重复：【${item.phone}】`)
        return false
      }
      phones[item.phone] = true
    }
  }
  return passed
}

const remove = (index) => {
  formState.clients.splice(index, 1)
}

const onSubmit = async () => {
  if (!isParsed.value) {
    onParse()
    return
  }
  formRef.value.validate().then(async (values) => {
    const clients = values.clients
    if (!validateValues(clients)) return
    const loading = Loading.show({
      text: '正在提交中...'
    })
    const res = await clientsApi.batchCreate({
      clients
    })
    loading.close()
    if (res && res.code === 0) {
      const { failed = [] } = res.data
      if (failed.length == 0) {
        message.success('全部创建成功')
        emit('update')
        close()
        return
      }

      const errorMsgs = []
      failed.forEach(item => {
        const msg = Object.values(item.errors).join(' ')
        errorMsgs.push(`客户 #${item.index + 1}： ${msg}`)
      })

      notification.error({
        message: `客户创建失败`,
        description: h('div', {
          style: {
            whiteSpace: 'pre-line'
          }
        }, errorMsgs.join('\n')),
        duration: null
      })
    }
    loading.close()
  }).catch(() => {})
}
</script>
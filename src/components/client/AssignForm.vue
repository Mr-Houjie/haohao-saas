<template>
    <a-modal v-model:open="isOpen" title="分配客源" :width="500" :mask-closable="false" ok-text="确定"
        cancel-text="取消" @ok="handleAssign" @close="close">
        <div class="flex flex-col gap-[12px] py-[24px]">
            <div class="font-medium text-[14px]">
                <span class="mr-[4px]">将客户「</span>
                <span v-for="(item, index) in payload?.users" :key="index">
                    <span class="text-red-500">{{ item.name }}</span>
                    <span v-if="index !== payload?.users.length - 1">、</span>
                </span>
                <span class="ml-[4px]">」分配给：</span>
            </div>
            <UserPicker placeholder="请选择归属人" multiple :max-tag-count="10" v-model="formState.ownerIds" :default-user="payload.owners" placement="topLeft" />
        </div>
    </a-modal>
  </template>
  <script setup>
  import { computed, watch, reactive } from 'vue';
  import { message } from 'ant-design-vue';
  import UserPicker from '@/components/UserPicker.vue';
  import Loading from '@/components/loading';
  import { clientsApi } from '@/services';
  
  const props = defineProps({
      open: Boolean,
      payload: Object,
  })

  const formState = reactive({
    ownerIds: [],
    ids: []
  })
  
  watch(() => props.payload, (payload) => {
    formState.ownerIds = payload.owners.map((item) => item.id)
    formState.ids = payload.users.map((item) => item.id)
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
      formState.ownerIds = []
      formState.ids = []
    }
  })

  const handleAssign = async () => {
    const { ownerIds, ids } = formState
    if (!ownerIds.length) {
        message.error('请选择归属人')
        return
    }
    const loading = Loading.show()
    const res = await clientsApi.assign({
        ids,
        owner_id: ownerIds.join(',')
    })
    if (res && res.code === 0) {
        message.success('分配成功')
        emit('update', 'assign')
    }
    loading.close()
    close()
}
</script>
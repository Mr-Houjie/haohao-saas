<template>
    <a-modal v-model:open="isOpen" title="二维码" :width="400" :mask-closable="false" :footer="null" @close="close" @cancel="close">
        <div class="w-[200px] h-[200px] border border-gray-100 my-[32px] m-auto">
            <div v-if="QrcodeComponent">
                <component :is="QrcodeComponent" :value="value"
                  :color="{
                    dark: '#000',
                    light: '#fff',
                  }"
                  type="image/png"
                />
            </div>
        </div>
        <div class="text-center text-[15px] text-gray-400">请使用手机扫码后上传</div>
        <div class="text-center text-[15px] text-gray-400 mb-[24px]">二维码有效期为1小时</div>
    </a-modal>
</template>
<script setup>
import { message } from 'ant-design-vue';
import { computed, ref, defineAsyncComponent, watch, markRaw } from 'vue';

const props = defineProps({
    open: Boolean,
    value: String
})

const emit = defineEmits(['update:open', 'update'])

const isOpen = computed({
    get: () => props.open,
    set: (val) => emit('update:open', val)
})

const close = () => {
    emit('update:open', false)
    emit('update')
    console.log('close')
}

const QrcodeComponent = ref(null);
const isLoading = ref(false);

const loadModule = async () => {
  if (QrcodeComponent.value) return
  
  isLoading.value = true;
  
  try {
    const module = await import('vue-qrcode');
    
    QrcodeComponent.value = markRaw(defineAsyncComponent(() => 
      Promise.resolve(module.default || module)
    ))
  } catch {
    message.error('加载二维码失败');
  } finally {
    isLoading.value = false;
  }
};

watch(() => props.open, (val) => {
  if (val) {
    loadModule();
  }
})
</script>
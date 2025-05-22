<template>
    <a-modal v-model:open="isOpen" :title="title" :width="300" :mask-closable="false" :footer="null" @close="close">
        <div>
            <img :src="qrcodeUrl" style="width: 100%;" />
        </div>
        <div class="mt-[20px] text-center text-[15px]">请使用手机微信扫码</div>
    </a-modal>
</template>
<script setup>
import { computed} from 'vue'

const props = defineProps({
    open: Boolean,
    qrcodeUrl: String,
    title: String
})


const emit = defineEmits(['update:open'])

const isOpen = computed({
    get: () => props.open,
    set: (val) => emit('update:open', val)
})

const close = () => {
    emit('update:open', false)
}
</script>
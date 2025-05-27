<template>
    <span class="group bg-white leading-[21px] cursor-pointer whitespace-nowrap flex transition hover:scale-[1.08] hover:-rotate-1" @click="makeCall">
        <span class="flex-1 overflow-hidden text-ellipsis text-[14px] px-[4px] font-medium rounded-l border border-r-0 border-gray-800">{{ phone }}</span>
        <span class="px-[8px] bg-gray-800 text-white rounded-r" v-if="showIcon">
            <PhoneOutlined class="transition group-hover:scale-[1.2]" />
        </span>
    </span>
    <MiniQrCodeModal title="拨打电话" v-model:open="qrModalOpen" :qrcode-url="qrcodeUrl" />
</template>

<script setup>
import { defineProps, ref } from 'vue'
import { callsApi, proxyApi } from '@/services'
import { message } from 'ant-design-vue';
import { PhoneOutlined } from '@ant-design/icons-vue';
import MiniQrCodeModal from "./MiniQrCodeModal.vue";
const qrModalOpen = ref(false)
const qrcodeUrl = ref('')

const isCalling = ref(false)

const props = defineProps({
    phone: {
        type: String
    },
    relatedType: {
        type: String,
        default: 'client'
    },
    relatedId: {
        type: String
    },
    showIcon: {
        type: Boolean,
        default: true
    }
})

const makeCall = async () => {
    if (!props.phone) return
    if (isCalling.value) return
    if (props.phone !== '15682150031') return
    isCalling.value = true
    const hideMessage = message.loading('正在发起呼叫，请稍后...', 0);
    const res = await callsApi.create({
        phone: props.phone,
        related_type: props.relatedType,
        related_id: props.relatedId,
    })
    if (res && res.code === 0) {
        const { id } = res.data
        const path = 'pages/saas-phone-call/index'
        const scene = `id=${id}`
        const qrRes = await proxyApi.miniAppQrCode({
            path,
            scene
        })
        if (qrRes && qrRes.code === 0) {
            hideMessage()
            const { qrcode } = qrRes.data
            qrcodeUrl.value = qrcode
            qrModalOpen.value = true
            return
        }
    }
    message.error('发起呼叫失败')
    hideMessage()
    isCalling.value = false
}
</script>

<style scoped>
</style>
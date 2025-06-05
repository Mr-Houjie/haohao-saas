<template>
    <a-popover title="" :mouse-enter-delay="0.5">
        <template #content>
           <div class="text-[30px] font-bold tracking-wider px-[12px]">{{ formatPhone }}</div>
        </template>
        <span class="group cursor-pointer whitespace-nowrap flex hover:underline" @click="makeCall">
            <span class="flex-1 overflow-hidden text-ellipsis text-[14px] font-medium">{{ phone }}</span>
            <!-- <span class="px-[8px]  text-black rounded-r text-[12px]" v-if="showIcon">
                <PhoneOutlined />
            </span> -->
        </span>
    </a-popover>
    <MiniQrCodeModal title="拨打电话" v-model:open="qrModalOpen" :qrcode-url="qrcodeUrl" />
</template>

<script setup>
import { computed, defineProps, ref } from 'vue'
import { callsApi, proxyApi } from '@/services'
import { message } from 'ant-design-vue';
import { PhoneOutlined, CopyOutlined } from '@ant-design/icons-vue';
import MiniQrCodeModal from "./MiniQrCodeModal.vue";
import { copyText } from "@/utils/helper";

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

const formatPhone = computed(() => {
    if (!props.phone) return ''
    const phone = props.phone.replace(/\s/g, '')
    return phone.replace(/(\d{3})(\d{4})(\d{4})/, '$1 - $2 - $3')
})

const makeCall = async () => {
    // 复制电话号码到剪贴板
    if (props.phone) {
        const phone = props.phone
        await copyText(phone)
        message.success('已复制电话号码')
    }

    // if (!props.phone) return
    // if (isCalling.value) return
    // if (props.phone !== '15682150031') return
    // isCalling.value = true
    // const hideMessage = message.loading('正在发起呼叫，请稍后...', 0);
    // const res = await callsApi.create({
    //     phone: props.phone,
    //     related_type: props.relatedType,
    //     related_id: props.relatedId,
    // })
    // if (res && res.code === 0) {
    //     const { id } = res.data
    //     const path = 'pages/saas-phone-call/index'
    //     const scene = `id=${id}`
    //     const qrRes = await proxyApi.miniAppQrCode({
    //         path,
    //         scene
    //     })
    //     if (qrRes && qrRes.code === 0) {
    //         hideMessage()
    //         const { qrcode } = qrRes.data
    //         qrcodeUrl.value = qrcode
    //         qrModalOpen.value = true
    //         return
    //     }
    // }
    // message.error('发起呼叫失败')
    // hideMessage()
    // isCalling.value = false
}
</script>

<style scoped>
</style>
<template>
    <a-upload v-bind="attrs" :headers="headers" :action="uploadUrl" @change="handleChange">
        <div v-if="showUploadButton">
            <loading-outlined v-if="loading"></loading-outlined>
            <plus-outlined v-else></plus-outlined>
            <div class="ant-upload-text">上传</div>
        </div>
    </a-upload>
</template>

<script setup>
import { useAttrs, ref, computed } from 'vue'
import { useUserStore } from '@/stores/user'
import {
    PlusOutlined,
    LoadingOutlined,
} from "@ant-design/icons-vue";
import { uploadUrl } from "@/services";

const props = defineProps({
    maxCount: {
        type: Number,
        default: Number.MAX_VALUE
    },
    fileList: {
        type: Array,
        default: () => []
    }
})

const userStore = useUserStore()

const headers = computed(() => {
    if (!userStore.user) {
        return {}
    }
    return {
        'X-Requested-With': null,
        'Authorization': `Bearer ${userStore.user.token}`
    }
})

const loading = ref(false)
const attrs = useAttrs()

const showUploadButton = computed(() => {
    return props.fileList.length < props.maxCount
})

const handleChange = (info) => {
    loading.value = info.file.status === 'uploading'
    if (info.file.status === 'done') {
        info.file.url = info.file.response.data.url
    }
}
</script>
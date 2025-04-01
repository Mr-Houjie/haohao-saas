<template>
    <div class="w-full overflow-x-auto">
        <a-tabs v-model:activeKey="activeKey" type="card">
            <a-tab-pane :key="item.value" :tab="item.label + '(' + attachments[item.value || keyForAll].length + ')'"
                v-for="item in tabs" />
        </a-tabs>
    </div>
    <div class="min-h-[100px] p-[12px] py-0">
        <div class="flex">
            <div class="hao-btn-outline cursor-pointer !rounded" @click="showUploader">
                <CloudUploadOutlined />
                <span class="ml-[6px]" v-if="type === 'file'">上传附件</span>
                <span class="ml-[6px]" v-else>上传{{ activeKey === 'videos' ? '视频' : '照片' }}</span>
            </div>
        </div>
        <div class="flex flex-wrap gap-[12px] mt-[12px]" v-if="attachments[activeKey || keyForAll].length">
            <div class="relative group cursor-pointer w-[120px] h-[80px] rounded overflow-hidden border border-gray-100 hover:border-gray-300"
                v-for="(item, index) in attachments[activeKey || keyForAll]" :key="index"
                @click="showPhotoPreviewImage(index)">
                <img class="block w-full h-full object-cover rounded" :src="item.url"
                    v-if="!item.type || item.type === 'img'" />
                <div class="flex flex-col h-full items-center justify-center text-[30px] text-gray-300 px-[12px]"
                    v-else>
                    <VideoCameraOutlined v-if="item.type === 'video'" />
                    <FileOutlined v-else />
                    <div class="w-full text-[12px] text-gray-500 mt-[6px] text-ellipsis overflow-hidden whitespace-nowrap"
                        :title="item.url">{{ item.name }}</div>
                </div>
                <div
                    class="absolute left-0 right-0 bottom-0 bg-black/50 text-white text-[12px] leading-none flex justify-between items-center">
                    <span class="font-medium px-[6px] py-[2px]">
                        {{ item.label }}
                    </span>
                    <span class="hidden group-hover:block">
                        <span class="px-[4px] py-[2px] hover:text-blue-600" title="转移">
                            <SwapOutlined />
                        </span>
                        <span class="px-[4px] py-[2px] hover:text-blue-600" title="删除" @click.stop="onDelete(item)">
                            <DeleteOutlined />
                        </span>
                    </span>
                </div>
            </div>
            <div style="display: none">
                <a-image-preview-group
                    :preview="{ visible: previewerVisible, current: previewerIndex, onVisibleChange: visible => (previewerVisible = visible) }">
                    <a-image :src="item.url"
                        v-for="(item, index) in attachments[activeKey || keyForAll].filter(item => !item.type || item.type === 'img')"
                        :key="index" />
                </a-image-preview-group>
            </div>
        </div>
        <a-empty description="暂无内容" :image="Empty.PRESENTED_IMAGE_SIMPLE" v-else />
    </div>
    <UploadModal v-model:open="isUploaderOpen" :title="uploaderModalData.title" :accept="uploaderModalData.accept"
        :payload="uploaderModalData.payload" @update="onUploaderDone" />
</template>
<script setup>
import { ref } from 'vue'
import { Empty, Modal, message } from 'ant-design-vue'
import { CloudUploadOutlined, FileOutlined, VideoCameraOutlined, DeleteOutlined, SwapOutlined } from '@ant-design/icons-vue'
import UploadModal from './UploadModal.vue'
import { housesApi } from '@/services'

const props = defineProps({
    id: {
        type: String,
        default: ''
    },
    tabs: {
        type: Array,
        default: () => []
    },
    attachments: {
        type: Object,
        default: () => ({})
    },
    type: {
        type: String,
        default: 'image'
    }
})
const keyForAll = '_all_'
const activeKey = ref('')
const previewerVisible = ref(false)
const previewerIndex = ref(0)
const uploaderModalData = ref({})
const isUploaderOpen = ref(false)
const emit = defineEmits(['update'])

const onUploaderDone = () => {
    emit('update')
}
const showUploader = () => {
    const key = activeKey.value
    const type = props.type
    let label = ''
    if (key) {
        label = props.tabs.find(item => item.value === key).label
    }
    const title = `上传${label}${type === 'image'? '照片' : '附件'}`
    let accept = 'image/*'
    let maxCount = 100
    if (type === 'file') {
        accept = '*/*'
    }
    if (key === 'videos') {
        accept = 'video/*'
        maxCount = 1
    }
    uploaderModalData.value = {
        payload: {
            id: props.id,
            key: key || props.tabs[props.tabs.length - 1].value
        },
        title,
        accept,
        maxCount
    }
    isUploaderOpen.value = true
}
const showPhotoPreviewImage = (index) => {
    const item = props.attachments[activeKey.value || keyForAll][index]
    if (!item.type || item.type === 'img') {
        previewerVisible.value = true
        const images = props.attachments[activeKey.value || keyForAll].filter(elem => !elem.type || elem.type === 'img')
        const index = images.findIndex(elem => elem.url === item.url)
        previewerIndex.value = index
        return
    }
    window.open(item.url)
}
const doDelete = async (item) => {
    const res = await housesApi.attachments.delete(props.id, {
        key: item.key,
        values: [item.url]
    })
    if (res && res.code === 0) {
        message.success('删除成功')
        emit('update')
    } else {
        message.error(res.msg || '删除失败')
    }
}
const onDelete = (item) => {
    Modal.confirm({
        title: '提示',
        content: '确认删除吗？',
        okText: '确认',
        cancelText: '取消',
        onOk: () => {
            doDelete(item)
        }
    })
    return false
}
</script>

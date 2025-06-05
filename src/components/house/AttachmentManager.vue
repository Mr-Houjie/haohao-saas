<template>
    <div>
        <a-tabs v-model:activeKey="activeKey" type="card">
            <a-tab-pane 
                v-for="item in tabs" 
                :key="item.value" 
                :tab="tabContent(item)"
            />
        </a-tabs>
    </div>
    <div class="min-h-[100px] p-[12px] py-0">
        <div class="flex items-center">
            <div class="hao-btn-outline cursor-pointer !rounded" @click="showUploader">
                <CloudUploadOutlined />
                <span class="ml-[6px]" v-if="type === 'file'">上传附件</span>
                <span class="ml-[6px]" v-else>
                    <span v-if="activeKey === 'videos'">上传视频</span>
                    <span v-else-if="activeKey === 'vrs'">上传VR</span>
                    <span v-else>上传照片</span>
                </span>
            </div>
            <div class="cursor-pointer !rounded ml-[12px] text-blue-500 text-[13px]" @click="showUploadQrcode" v-if="activeKey !== 'vrs'">
                <MobileOutlined />
                <span class="ml-[2px]">手机上传</span>
            </div>
            <span class="ml-[12px] text-[13px] text-gray-400" v-if="type === 'image'">提示: 可将下方上传内容拖动到上面分类栏中来修改分类哦～ ⬆️</span>
            <div class="flex flex-1 justify-end text-[13px] text-blue-500" v-if="type=== 'image' && (!activeKey || activeKey === key4all)">
                <span class="font-medium cursor-pointer" @click="showImagesOrderModal">
                    <SortDescendingOutlined class="text-[14px]" />
                    <span class="ml-[2px]">调整照片顺序</span>
                </span>
            </div>
        </div>
        <div class="flex flex-wrap gap-[8px] mt-[12px]" v-if="attachments[activeKey || key4all].length">
            <div class="relative group cursor-pointer w-[120px] h-[85px] rounded overflow-hidden border border-gray-100 hover:border-gray-200"
                v-for="(item, index) in attachments[activeKey || key4all]" :key="index"
                :class="{'outline-2 outline-blue-600 outline-dashed opacity-80': item.url === draggedImage?.url}"
                @click="showPhotoPreviewImage(index)"
                draggable="true" 
                @dragstart="handleDragStart($event, item)"
                @dragend="handleDragEnd"
            >
                <img
                    class="block w-full h-full object-cover rounded transition-transform duration-300 group-hover:scale-[1.05]"
                    :class="{'cursor-zoom-in': item.type === 'img'}"
                    :src="item.thumbnail"
                    v-if="!item.type || item.type === 'img' || item.cover" />
                <div class="flex flex-col h-full items-center justify-center text-[20px] text-gray-500 px-[12px]" v-else>
                    <VideoCameraOutlined v-if="item.type === 'video'" />
                    <LinkOutlined v-else-if="item.type === 'vr'" />
                    <FileOutlined v-else />
                    <div class="w-full text-[12px] text-gray-500 mt-[6px] text-center text-ellipsis overflow-hidden whitespace-nowrap"
                        :title="item.url">{{ item.name }}</div>
                </div>
                <div
                    class="absolute left-1/2 -translate-x-1/2 bottom-[3px] bg-black/45 rounded-full text-white text-[12px] leading-none flex justify-between items-center scale-[.9]">
                    <span class="font-medium px-[6px] py-[2px] whitespace-nowrap">
                        {{ item.label }}
                    </span>
                </div>
                <div class="absolute top-0 right-0 text-[12px] hidden bg-black/50 text-white group-hover:flex">
                    <div class="whitespace-nowrap py-[2px] px-[4px] text-[12px] hover:bg-gray-800"
                        @click.stop="showCoverUploader(item)"
                        v-if="['video', 'vr'].includes(item.type)"
                    >{{ item.type === 'video' ? '视频' : 'VR'}}封面</div>
                    <div class="whitespace-nowrap py-[2px] px-[4px] text-[12px] hover:bg-blue-500" v-else-if="type=== 'image' && item.type === 'img'" @click.stop="setCover(item)">设封面</div>
                    <div class="px-[4px] py-[2px] hover:bg-red-400" title="删除" @click.stop="onDelete(item)" v-if="editable">
                        <DeleteOutlined />
                    </div>
                </div>
            </div>
            <div style="display: none" v-if="previewerVisible">
                <a-image-preview-group
                    :preview="{ visible: previewerVisible, current: previewerIndex, onVisibleChange: visible => (previewerVisible = visible) }">
                    <a-image :src="item.url"
                        v-for="(item, index) in attachments[activeKey || key4all].filter(item => !item.type || item.type === 'img')"
                        :key="index" />
                </a-image-preview-group>
            </div>
        </div>
        <a-empty description="暂无内容" :image="Empty.PRESENTED_IMAGE_SIMPLE" v-else />
    </div>
    <UploadModal v-model:open="isUploaderOpen" :title="uploaderModalData.title"
        :maxCount="uploaderModalData.maxCount" :accept="uploaderModalData.accept"
        :action="uploaderModalData.action" :payload="uploaderModalData.payload" @update="onUpdate" />
    <QrcodeModal v-model:open="isQrcodeModalOpen" :value="qrcodeValue" @update="onUpdate" />
    <ImagesOrder v-model:open="isImagesOrderOpen" :id="props.id" :images="orderImages" @update="onUpdate" v-if="type === 'image'" />
</template>
<script setup>
import { ref, h } from 'vue'
import { Empty, Modal, message } from 'ant-design-vue'
import {
    CloudUploadOutlined, FileOutlined,
    VideoCameraOutlined, DeleteOutlined,
    LinkOutlined, MobileOutlined, SortDescendingOutlined
 } from '@ant-design/icons-vue'
import UploadModal from './UploadModal.vue'
import { housesApi } from '@/services'
import { key4all, photoConst } from '@/constants/form'
import QrcodeModal from "@/components/QrcodeModal.vue";
import ImagesOrder from './ImagesOrder.vue'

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
    },
    editable: {
        type: Boolean,
        default: false
    }
})
const activeKey = ref('')
const previewerVisible = ref(false)
const previewerIndex = ref(0)
const uploaderModalData = ref({})
const isUploaderOpen = ref(false)
const isQrcodeModalOpen = ref(false)
const qrcodeValue = ref('')
const isImagesOrderOpen = ref(false)
const orderImages = ref([])

const emit = defineEmits(['update', 'transfer'])

const draggedImage = ref(null);
const activeDropZone = ref(null)

const showUploadQrcode = async () => {
    const res = await housesApi.attachments.uploadSign(props.id)
    if (res && res.code === 0) {
        const key = activeKey.value || props.tabs[props.tabs.length - 1].value
        qrcodeValue.value = `${location.origin}/uploader?key=${key}&sign=${res.data.sign}`
    }
    isQrcodeModalOpen.value = true
}

const showImagesOrderModal = () => {
    const sortable_types = photoConst.options.filter(item => item.sortable).map(item => item.value)
    const list = []
    props.attachments[key4all].map(item => {
        if (sortable_types.includes(item.key)) {
            list.push(item)
        }
    })
    if (list.length === 0) {
        message.warning('请先上传房源照片')
        return
    }
    orderImages.value = list
    isImagesOrderOpen.value = true
}

const setCover = async (item) => {
    const res = await housesApi.update(props.id, {
        'cover_img': item.url
    })
    if (res && res.code === 0) {
        message.success('设置封面成功')
        emit('update')
    }
}

const tabContent = (item) => {
    return h('div', {
        class: ['tab-title', { 'drag-target': activeDropZone.value === item.value }],
        style: 'width: 100%; height: 100%; padding: 2px 4px;', 
        onDragover: (e) => {
            e.preventDefault()
            if (activeKey.value !== item.value && draggedImage.value) {
                activeDropZone.value = item.value
            }
        },
        onDragleave: () => {
            activeDropZone.value = null
        },
        onDrop: (e) => handleDrop(e, item.value)
    }, `${item.label} (${props.attachments[item.value || key4all].length})`)
}

const doTransfer = async (payload) => {
    const res = await housesApi.attachments.transfer(props.id, payload)
    if (res && res.code === 0) {
        message.success('转移成功')
        emit('update')
    } else {
        message.error(res.msg || '转移失败')
    }
}

const handleDrop = async (event, targetKey) => {
    event.preventDefault()
    activeDropZone.value = null

    const attachment = draggedImage.value

    targetKey = targetKey || props.tabs[props.tabs.length - 1].value
    
    if (!attachment || attachment.key === targetKey || targetKey === activeKey.value) {
        draggedImage.value = null
        return
    }

    const forbidden = ['videos', 'vr']
    if (forbidden.includes(targetKey) || forbidden.includes(attachment.key)) {
        message.error('类型不符，不允许转移')
        return
    }
    

    Modal.confirm({
        title: '提示',
        content: '是否确认转移吗？',
        okText: '确认',
        cancelText: '取消',
        onOk: () => {
            doTransfer({
                source_key: attachment.key,
                target_key: targetKey,
                values: [attachment.url]
            })
        }
    })
    
    draggedImage.value = null
}

const handleDragStart = (event, image) => {
    draggedImage.value = image;
    event.dataTransfer.setData('text/plain', image.url);
    event.dataTransfer.effectAllowed = 'move';
    
    // 创建更小、更简洁的拖动预览
    const dragIcon = document.createElement('div');
    dragIcon.style.position = 'absolute';
    dragIcon.style.top = '-1000px';
    dragIcon.innerHTML = `<div style="opacity: 0.8; width: 50px; height: 30px; background: #3b82f6; color: white; border-radius: 4px; display: flex; align-items: center; justify-content: center; font-size: 12px; box-shadow: none;">移动至</div>`;
    document.body.appendChild(dragIcon);
    
    // 使用更小的偏移量，减少拖动时的"尾巴"
    event.dataTransfer.setDragImage(dragIcon.firstChild, 20, 15);
    
    setTimeout(() => {
        document.body.removeChild(dragIcon);
    }, 0);
};

const handleDragEnd = () => {
    draggedImage.value = null;
    activeDropZone.value = null;
};

const onUpdate = () => {
    emit('update')
}
const showCoverUploader = (item) => {
    const key = item.key
    uploaderModalData.value = {
        payload: {
            id: props.id,
            key,
            url: item.url
        },
        action: 'updateCover',
        title: `上传${key === 'videos'? '视频封面' : 'VR封面'}`,
        accept: 'image/*',
        maxCount: 1
    }
    isUploaderOpen.value = true
}
const showUploader = () => {
    const key = activeKey.value
    const type = props.type
    let label = ''
    if (key) {
        label = props.tabs.find(item => item.value === key).label
    }
    let title = `上传${label}${type === 'image' ? '照片' : '附件'}`
    let accept = 'image/*'
    let maxCount = 100
    if (type === 'file') {
        accept = '*/*'
    }
    if (key === 'videos') {
        accept = 'video/*'
        maxCount = 1
        title = `上传视频`
    } else if (key === 'vrs') {
        maxCount = 1
        title = '添加VR'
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
    const item = props.attachments[activeKey.value || key4all][index]
    if (!item.type || item.type === 'img') {
        previewerVisible.value = true
        const images = props.attachments[activeKey.value || key4all].filter(elem => !elem.type || elem.type === 'img')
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
}
</script>

<style scoped>
.tab-title {
    padding: 2px 4px;
    border-radius: 4px;
}
.tab-title.drag-target {
    background-color: rgba(59, 130, 246, 0.1);
    outline: 2px dashed #3b82f6;
}

:deep(.ant-tabs-nav) {
    z-index: 5;
}
:deep(.ant-tabs-tab) {
    padding: 4px !important;
}
:deep(.ant-tabs-tab-btn) {
    width: 100%;
    padding: 0 !important;
}
:deep(.ant-tabs-tab:hover) {
    background-color: rgba(0, 0, 0, 0.02);
}
</style>

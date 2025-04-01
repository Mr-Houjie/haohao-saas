<template>
    <a-drawer v-model:open="isOpen" :title="(house && house.name ? '#' + house.name : '')" placement="right"
        width="90vw" :header-style="{ border: 'none', background: 'var(--color-bg)' }"
        :body-style="{ paddingTop: 0, background: 'var(--color-bg)' }" :mask-style="{ backdropFilter: 'blur(2px)' }"
        :closable="false">
        <a-spin :spinning="loading">
            <div class="min-h-[80vh] leading-none">
                <div class="flex gap-x-[12px] items-start" v-if="house">
                    <div class="sticky top-0 left-0">
                        <div class="px-[18px] py-[12px] leading-[20px] rounded bg-white w-[260px] bg-linear-to-b from-[#f0f5ffc0] to-30% to-[transparent] border border-gray-100"
                            :class="{ 'from-[#fff6fead]': house.contact_gender === 1 }">
                            <div
                                class=" text-gray-600 text-[15px] font-medium border-b border-gray-100 pb-[12px] mb-[8px]">
                                联系人/业主</div>
                            <div class="flex items-center">
                                <div class="min-w-[65px] text-gray-400">姓名</div>
                                <div class="font-medium">
                                    <span>{{ house.contact_name }}</span>
                                    <span class="text-gray-400 text-[12px] ml-[4px]"
                                        v-if="[0, 1].includes(house.contact_gender)">
                                        ({{ genderConst.get(house.contact_gender).label }})
                                    </span>
                                </div>
                            </div>
                            <div class="flex flex-col mt-[8px] gap-y-[8px]">
                                <div class="flex">
                                    <div class="min-w-[65px] text-gray-400">电话</div>
                                    <div class="font-medium" :class="{ 'text-gray-400': !house.contact_phone }">{{
        house.contact_phone || '-' }}</div>
                                </div>
                                <div class="flex">
                                    <div class="min-w-[65px] text-gray-400">微信号</div>
                                    <div class="font-medium"
                                        :class="{ 'text-gray-400 font-normal': !house.contact_weixin }">
                                        {{ house.weixin || '-' }}
                                    </div>
                                </div>
                                <div class="flex">
                                    <div class="min-w-[65px] text-gray-400">最新跟进</div>
                                    <div v-if="house.latest_tracking">
                                        <a-tooltip placement="topLeft" :title="house.latest_tracking.created_at">
                                            <span class="font-medium">{{ formatTimeAgo(house.latest_tracking.created_at)
                                                }}</span>
                                            <InfoCircleOutlined class="ml-[4px] !text-gray-300 text-[12px]" />
                                        </a-tooltip>
                                    </div>
                                </div>
                                <div class="flex">
                                    <div class="min-w-[65px] text-gray-400">录入时间</div>
                                    <div>
                                        <a-tooltip placement="topLeft" :title="house.created_at">
                                            <span class="font-medium">{{ formatTimeAgo(house.created_at) }}</span>
                                            <InfoCircleOutlined class="ml-[4px] !text-gray-300 text-[12px]" />
                                        </a-tooltip>
                                    </div>
                                </div>
                                <div class="flex">
                                    <div class="min-w-[65px] text-gray-400">备注</div>
                                    <div class="font-medium"
                                        :class="{ 'text-gray-400 font-normal': !house.contact_remark }">
                                        {{ house.contact_remark || '-' }}
                                    </div>
                                </div>
                                <div
                                    class=" text-gray-600 text-[15px] font-medium border-t border-gray-100 pt-[12px] mt-[8px]">
                                    相关方</div>
                                <div class="flex flex-col gap-y-[12px]">
                                    <div class="flex flex-1">
                                        <div class="min-w-[65px] text-gray-400">出售方</div>
                                        <div class="font-medium flex items-center gap-x-[6px]"
                                            :class="{ 'text-gray-400 font-normal': !house.related_users.owner }">
                                            <Avatar :src="house.related_users.owner.avatar"
                                                class="rounded-full block w-[18px] h-[18px]"
                                                v-if="house.related_users.owner" />
                                            <span>{{ house.related_users.owner?.name || '-' }}</span>
                                        </div>
                                    </div>
                                    <div class="flex flex-1">
                                        <div class="min-w-[65px] text-gray-400">实堪方</div>
                                        <div class="font-medium flex items-center gap-x-[6px]"
                                            :class="{ 'text-gray-400 font-normal': !house.inspector }">
                                            <Avatar :src="house.related_users.inspector.avatar"
                                                class="rounded-full block w-[18px] h-[18px]"
                                                v-if="house.related_users.inspector" />
                                            <span>{{ house.related_users.inspector?.name || '-' }}</span>
                                        </div>
                                    </div>
                                    <div class="flex flex-1">
                                        <div class="min-w-[65px] text-gray-400">钥匙方</div>
                                        <div class="font-medium flex items-center gap-x-[6px]"
                                            :class="{ 'text-gray-400 font-normal': !house.related_users.keyholder }">
                                            <Avatar :src="house.related_users.keyholder.avatar"
                                                class="rounded-full block w-[18px] h-[18px]"
                                                v-if="house.related_users.keyholder" />
                                            <span>{{ house.related_users.keyholder?.name || '-' }}</span>
                                        </div>
                                    </div>
                                    <div class="flex">
                                        <div class="min-w-[65px] text-gray-400">首录方</div>
                                        <div class="font-medium flex items-center gap-x-[6px]">
                                            <Avatar :src="house.related_users.creator.avatar"
                                                class="rounded-full block w-[18px] h-[18px]"
                                                v-if="house.related_users.creator" />
                                            <span>{{ house.related_users.creator?.name || '-' }}</span>
                                        </div>
                                    </div>
                                </div>
                                <div
                                    class=" text-gray-600 text-[15px] font-medium border-t border-gray-100 pt-[12px] mt-[8px]">
                                    快捷操作</div>

                                <div class="flex gap-[10px] whitespace-nowrap flex-wrap text-[13px]">
                                    <div class="hao-btn-outline flex gap-x-[4px] !text-blue-500"
                                        @click="onFavoriteChange">
                                        <VerticalAlignTopOutlined />
                                        <span>{{ house.is_favorite ? '取消置顶' : '置顶' }}</span>
                                    </div>
                                    <div class="hao-btn-outline flex gap-x-[4px] !text-[#c57efc]">
                                        <LogoutOutlined />
                                        <span>上传照片</span>
                                    </div>
                                    <!-- <div class="hao-btn-outline flex gap-x-[4px] !text-red-400" v-if="house.status !== 2"
                                    @click="showDisableStatusForm">
                                    <WarningOutlined />
                                    <span>无效房源</span>
                                </div> -->
                                    <div class="hao-btn-outline flex gap-x-[4px] !text-gray-600" @click="onSubmit">
                                        <HistoryOutlined />
                                        <span>操作记录</span>
                                    </div>
                                </div>
                            </div>


                        </div>
                        <div class="border border-gray-100 mt-[12px] bg-white rounded p-[18px]">
                            <div class="font-medium">房源维护完善度</div>
                        </div>
                    </div>
                    <div class="flex flex-1 flex-col gap-y-[12px] min-w-0">
                        <div
                            class="border-1 border-gray-100 py-[12px] px-[20px] rounded bg-white bg-linear-to-b from-[#e4faec48] to-40% to-[transparent]">
                            <div class="flex items-center justify-between">
                                <div class="text-[16px] font-medium flex items-center gap-x-[8px]">
                                    <span>房源信息</span>
                                    <span :class="'client-status-' + house.status">{{ house.statusLabel }}</span>
                                    <div class="flex gap-x-[6px] text-[13px] font-normal">
                                        <span class="bg-gray-200 px-[6px] py-[4px] rounded">满二</span>
                                        <span class="bg-gray-200 px-[6px] py-[4px] rounded">必看好房</span>
                                        <span class="bg-gray-200 px-[6px] py-[4px] rounded">近地铁</span>
                                    </div>
                                </div>
                                <div class="cursor-pointer text-[12px] px-[10px] py-[4px] rounded-full hover:outline"
                                    @click="showRequirementForm">
                                    <IconBase width="12" height="12" name="setting" />
                                    <span class="ml-[4px] font-medium">编辑</span>
                                </div>
                            </div>
                            <div class="text-[14px] text-gray-600 mt-[12px] min-h-[100px] flex flex-col gap-[12px]">
                                <div class="flex">
                                    <div class="w-[180px] h-[110px] bg-gray-200 rounded shrink-0">
                                        <a-image-preview-group v-if="house.cover_img">
                                            <a-image :width="180" :height="110"
                                                :style="{ objectFit: 'cover', borderRadius: '4px' }"
                                                :src="house.cover_img" />
                                        </a-image-preview-group>
                                        <div class="text-center leading-[110px] text-gray-400" v-else>无封面图</div>
                                    </div>
                                    <div class="flex flex-1 pl-[12px] gap-x-[12px]">
                                        <div
                                            class="flex-3 border border-gray-100 rounded px-[12px] py-[8px] leading-[20px] whitespace-nowrap max-w-[280px]">
                                            <div class="flex gap-x-[4px]">
                                                <div class="flex-3">
                                                    <div class="text-[20px] font-bold text-red-400">
                                                        <span>{{ house.price }}</span>
                                                        <span class="text-[12px] font-normal">万</span>
                                                    </div>
                                                    <div class="text-gray-400 text-[12px]">总价</div>
                                                </div>
                                                <div class="flex-3">
                                                    <div class="text-[16px] font-medium">
                                                        <span>{{ house.unit_price }}</span>
                                                        <span class="text-[12px] font-normal">元/m²</span>
                                                    </div>
                                                    <div class="text-gray-400 text-[12px]">单价</div>
                                                </div>
                                                <div class="flex-2">
                                                    <div class="text-[16px] font-medium">
                                                        <span>{{ house.area }}</span>
                                                        <span class="text-[12px] font-normal">m²</span>
                                                    </div>
                                                    <div class="text-gray-400 text-[12px]">面积</div>
                                                </div>
                                            </div>
                                            <div class="flex mt-[8px] gap-x-[4px]">
                                                <div class="flex-3">
                                                    <div class="text-[14px] font-medium">
                                                        {{ house.room_num }}室{{ house.hall_num }}厅{{ house.bath_num }}卫
                                                    </div>
                                                    <div class="text-gray-400 text-[12px]">房型</div>
                                                </div>
                                                <div class="flex-3">
                                                    <div class="text-[16px] font-medium" v-if="house.inner_area">
                                                        <span>{{ house.floor_no }}</span>
                                                    </div>
                                                    <div class="text-gray-400" v-else>-</div>
                                                    <div class="text-gray-400 text-[12px]">楼层</div>
                                                </div>
                                                <div class="flex-2">
                                                    <div class="text-[16px] font-medium" v-if="house.inner_area">
                                                        <span>80</span>
                                                        <span class="text-[12px] font-normal">%</span>
                                                    </div>
                                                    <div class="text-gray-400" v-else>-</div>
                                                    <div class="text-gray-400 text-[12px]">得房率</div>
                                                </div>
                                            </div>
                                        </div>

                                        <div class="flex-4 border border-gray-100 p-[10px]">
                                            <div class="flex flex-col gap-y-[12px] ">
                                                <div class="flex flex-1 whitespace-nowrap">
                                                    <div class="flex flex-1 gap-x-[6px] w-[33%]">
                                                        <span class="text-gray-400">套内面积:</span>
                                                        <span class="font-medium">{{ house.inner_area }}m²</span>
                                                    </div>
                                                    <div class="flex flex-1 gap-x-[6px] w-[33%]">
                                                        <span class="text-gray-400">朝向:</span>
                                                        <span class="font-medium">东南</span>
                                                    </div>
                                                    <div class="flex flex-1 gap-x-[6px] w-[33%]">
                                                        <span class="text-gray-400">装修:</span>
                                                        <span class="font-medium">精装</span>
                                                    </div>
                                                </div>
                                                <div class="flex">
                                                    <div class="flex flex-1 gap-x-[6px]">
                                                        <span class="text-gray-400">房本年限:</span>
                                                        <span class="font-medium">满二</span>
                                                    </div>
                                                    <div class="flex flex-1 gap-x-[6px]">
                                                        <span class="text-gray-400">是否唯一:</span>
                                                        <span class="font-medium">是</span>
                                                    </div>
                                                    <div class="flex flex-1 gap-x-[6px]">
                                                        <span class="text-gray-400">入住情况:</span>
                                                        <span class="font-medium">自住</span>
                                                    </div>
                                                </div>
                                                <div class="flex overflow-hidden">
                                                    <div class="flex flex-1 gap-x-[6px]">
                                                        <span class="text-gray-400">看房时间:</span>
                                                        <span class="font-medium">随时可看</span>
                                                    </div>
                                                    <div
                                                        class="flex flex-2 gap-x-[6px] overflow-hidden whitespace-nowrap">
                                                        <span class="text-gray-400">出售原因:</span>
                                                        <span
                                                            class="text-[12px] leading-[14px] overflow-hidden text-ellipsis">出售原因出售原因出售原因出售原因出售原因出售原因</span>
                                                    </div>
                                                </div>
                                            </div>
                                            <div class="mt-[12px]">
                                                <div class="flex flex-1 gap-x-[6px]">
                                                    <div class="text-gray-400 shrink-0">房源备注:</div>
                                                    <div class="text-[12px] leading-[14px] text-ellipsis line-clamp-1">
                                                        出售原因出售原因出售原因出售原因出售原因出售原因出售原因出售原因出售原因出售原因出售原因出售原因出售原因出售原因出售原因出售原因出售原因出售原因
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div
                            class="border border-gray-100 p-[18px] rounded bg-white bg-linear-to-b from-[#fdebe448] to-[80px] to-[transparent]">
                            <div class="flex items-center justify-between">
                                <div class="text-[16px] font-medium">跟进记录</div>
                                <div class="cursor-pointer text-[12px] px-[10px] py-[4px] rounded-full hover:outline">
                                </div>
                            </div>
                            <div class="text-[14px] text-gray-600 mt-[12px]">
                                <div class="border-b border-gray-100 py-[12px] last:border-0"
                                    v-for="(item, index) in tracking" :key="index">
                                    <div class="text-blue-500">
                                        <CheckCircleOutlined />
                                        <span class="font-medium">【{{ item.label }}】</span>
                                    </div>
                                    <div class="mt-[12px] text-gray-700 leading-[18px]">
                                        {{ item.content }}
                                    </div>
                                    <div class="flex gap-[12px] mt-[12px]" v-if="item.attachments.length">
                                        <a-image-preview-group>
                                            <a-image :width="80" :height="80" :src="image"
                                                :style="{ objectFit: 'cover', borderRadius: '4px' }"
                                                v-for="(image, index) in item.attachments" :key="index" />
                                        </a-image-preview-group>
                                    </div>
                                    <div class="flex items-center mt-[10px] text-gray-400 text-[13px]">
                                        <div class="flex items-center gap-x-[8px]">
                                            <Avatar :src="item.creator.avatar"
                                                class="rounded-full block w-[18px] h-[18px]" />
                                            <span>{{ item.creator.name }}</span>
                                        </div>
                                        <div class="ml-[12px]">
                                            <span class="mr-[12px]">{{ formatTimeAgo(item.created_at) }}</span>
                                            <span>{{ item.created_at }}</span>
                                        </div>
                                    </div>
                                </div>

                                <div class="my-[24px]" v-if="tracking.length === 0">
                                    <div class="text-center text-gray-400 mt-[24px] text-[12px]">🍃 暂无跟进记录</div>
                                </div>
                            </div>
                        </div>

                        <div class="border border-gray-100 p-[18px] rounded bg-white">
                            <div class="flex items-center justify-between">
                                <div class="text-[16px] font-medium">相册信息</div>
                            </div>
                            <div class="text-[14px] text-gray-600 mt-[12px]">
                                <AttachmentsManager type="image" :id="props.id" :attachments="groupPhotos" :tabs="photoConst.options" @update="onUpdate" />
                            </div>
                        </div>

                        <div class="border border-gray-100 p-[18px] rounded bg-white">
                            <div class="flex items-center justify-between">
                                <div class="text-[16px] font-medium">附件信息</div>
                            </div>
                            <div class="text-[14px] text-gray-600 mt-[12px]">
                                <AttachmentsManager type="file" :id="props.id" :attachments="groupFiles" :tabs="fileConst.options" @update="onUpdate" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </a-spin>
        <template #extra>
            <div class="flex gap-[12px] text-[14px] leading-none">
                <div class="hao-btn flex items-center gap-[6px] !bg-red-400" @click="showStatusForm">
                    <SwapOutlined />
                    <span>改状态</span>
                </div>
                <div class="hao-btn flex items-center gap-[6px] !text-black !bg-white outline">
                    <IconBase width="14" height="14" name="setting" />
                    <span>编辑资料</span>
                </div>
                <div class="hao-btn flex items-center gap-[6px] !bg-black" @click="showTrackingForm">
                    <FormOutlined />
                    <span>写跟进</span>
                </div>
            </div>
            <div class="absolute text-gray-100 top-[4px] left-[-30px] cursor-pointer hover:text-white transition-transform hover:scale-105 active:scale-98"
                @click="close">
                <IconBase width="24" height="24" name="close" />
            </div>
        </template>
    </a-drawer>
    <StatusForm v-model:open="isStatusOpen" @update="onStatusUpdate" :id="props.id" :payload="statusFormPayload"
        v-if="house" />
    <TrackingForm v-model:open="isTrackingOpen" @update="onTrackingUpdate" :id="props.id" />
    <UploadModal v-model:open="isUploaderOpen" :title="uploaderModalData.title" :accept="uploaderModalData.accept" :payload="uploaderModalData.payload" @update="onUploaderDone" />
</template>

<script setup>
import { housesApi, accountApi } from "@/services";
import { ref, watch, computed, onMounted } from 'vue';
import { genderConst } from '@/constants/form';
import { message } from 'ant-design-vue';
import {
    VerticalAlignTopOutlined, WarningOutlined, HistoryOutlined,
    SwapOutlined, FormOutlined, InfoCircleOutlined, CheckCircleOutlined,
    LogoutOutlined, CloudUploadOutlined, FileOutlined
} from '@ant-design/icons-vue'
import { formatTimeAgo, fileType } from '@/utils/helper'
import StatusForm from './StatusForm.vue'
import TrackingForm from './TrackingForm.vue'
import { useHouseFormStore } from '@/stores/form'
import UploadModal from "./UploadModal.vue"
import AttachmentsManager from "./AttachmentManager.vue";

import {
    priceConst, demandConst, areaConst,
    roomConst, floorConst, directionConst,
    decorationConst, ageConst, statusConst,
    houseStatusConst,
    photoConst, fileConst
} from '@/constants/form'

const props = defineProps({
    open: Boolean,
    id: String
})

const isStatusOpen = ref(false)
const isTrackingOpen = ref(false)
const loading = ref(false)
const house = ref(null)
const tracking = ref([])
const statusFormPayload = ref({})
const isUploaderOpen = ref(false)
const photoTabActiveKey = ref('')
const fileTabActiveKey = ref('')
const uploaderModalData = ref({})
const groupPhotos = ref({})
const groupFiles = ref({})

const previewPhotoVisible = ref(false)
const previewPhotoIndex = ref(0)

const previewFileVisible = ref(false)
const previewFileIndex = ref(0)

const showPhotoPreviewImage = (index) => {
    previewPhotoIndex.value = index
    previewPhotoVisible.value = true
}

const showUploader = (type) => {
    let key = '', label = ''
    if (type === 'files') {
        key = fileTabActiveKey.value || 'other_files'
        label = '附件'
    } else {
        key = photoTabActiveKey.value || 'other_imgs'
        label = '照片'
    }
    uploaderModalData.value = {
        payload: {
            id: props.id,
            key
        },
        title: '上传' + label,
        accept: type === 'files' ? '*/*': 'image/*'
    }
    isUploaderOpen.value = true
}
const onUploaderDone = (payload) => {
    statusFormPayload.value = payload
    isStatusOpen.value = false
}

const showStatusForm = () => {
    statusFormPayload.value = {
        status: house.value.status
    }
    isStatusOpen.value = true
}
const showTrackingForm = () => {
    isTrackingOpen.value = true
}

const houseBasicFromStore = useHouseFormStore()
const showBasicFormModal = () => {
    houseBasicFromStore.show({
        ...house.value
    })
}

const emit = defineEmits(['update:open', 'update'])

const isOpen = computed({
    get: () => props.open,
    set: (val) => emit('update:open', val)
})

const close = () => {
    emit('update:open', false)
}

function getSelectedLabels(values = [], get) {
    const res = []
    values.forEach(val => {
        const item = get(val)
        if (item) {
            res.push(`${item.label}`)
        }
    })
    return res.join('｜')
}

const fetchHouseInfo = async () => {
    if (!props.id) return

    loading.value = true
    try {
        const res = await housesApi.detail(props.id)
        if (res?.code === 0) {
            const { xiaoqu_name, building_no, unit_no, room_no, price, area } = res.data
            house.value = res.data
            house.value.name = `【${xiaoqu_name}】${building_no}栋${unit_no}单元${room_no}号`
            house.value.unit_price = price ? (price * 10000 / area).toFixed(0) : '-'
            // if (res.data.requirements) {
            //     const { demands, prices, areas, rooms, floors, directions, decorations, ages, remark } = res.data.requirements
            //     house.value.formatedRequirements = {
            //         demands: getSelectedLabels(demands, demandConst.get),
            //         prices: getSelectedLabels(prices, priceConst.get),
            //         areas: getSelectedLabels(areas, areaConst.get),
            //         rooms: getSelectedLabels(rooms, roomConst.get),
            //         floors: getSelectedLabels(floors, floorConst.get),
            //         directions: getSelectedLabels(directions, directionConst.get),
            //         decorations: getSelectedLabels(decorations, decorationConst.get),
            //         ages: getSelectedLabels(ages, ageConst.get),
            //         remark: remark || ''
            //     }
            // }

            const groupAllPhotos = []
            photoConst.options.forEach(option => {
                if (option.value) {
                    const photos = (res.data[option.value] || []).map(item => ({
                        url: item,
                        key: option.value,
                        type: fileType(item),
                        name: item.split('/').pop(),
                        label: option.label
                    }))
                    groupPhotos.value[option.value] = photos
                    groupAllPhotos.push(...photos)
                }
            })
            console.log(groupPhotos.value)
            groupPhotos.value['_all_'] = groupAllPhotos

            const groupAllFiles = []
            fileConst.options.forEach(option => {
                if (option.value) {
                    const files = (res.data[option.value] || []).map(item => ({
                        url: item,
                        key: option.value,
                        type: fileType(item),
                        name: item.split('/').pop(),
                        label: option.label
                    }))
                    groupFiles.value[option.value] = files
                    groupAllFiles.push(...files)
                }
            })
            groupFiles.value['_all_'] = groupAllFiles

            house.value.statusLabel = houseStatusConst.get(res.data.status || 0).label
        }
    } finally {
        loading.value = false
    }
}

const fetchTracking = async (page = 1) => {
    if (!props.id) return
    const res = await housesApi.tracking.list({
        house_id: props.id,
        page
    }).catch(() => { })
    if (res?.code === 0) {
        tracking.value = [...tracking.value, ...res.data.results]
    }
}

watch(() => props.open, (val) => {
    if (val) {
        fetchHouseInfo()
        // fetchTracking()
    } else {
        house.value = null
        tracking.value = []
    }
})

const onUpdate = (triggerUpdate = true) => {
    fetchHouseInfo()
    triggerUpdate && emit('update')
}

const onTrackingUpdate = (triggerUpdate = true) => {
    tracking.value = []
    fetchTracking()
    triggerUpdate && emit('update')
}

const onStatusUpdate = () => {
    onUpdate(false)
    onTrackingUpdate(false)
    emit('update', 'status')
}

const onFavoriteChange = async () => {
    const res = await accountApi.favorites.update({
        type: 'house',
        id: props.id,
        status: !house.value.is_favorite
    })
    if (res?.code === 0) {
        house.value.is_favorite = !house.value.is_favorite
        message.success('操作成功')
        emit('update', 'favorite')
    }
}

onMounted(() => {
    houseBasicFromStore.on('success', () => {
        fetchHouseInfo()
        emit('update', 'updateBasicInfo')
    })
})
</script>
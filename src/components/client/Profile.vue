<template>
    <a-drawer v-model:open="isOpen" :title="'客户资料' + (client ? ' #' + client.no : '')" placement="right" width="75vw"
        :header-style="{ border: 'none', background: 'var(--color-bg)' }"
        :body-style="{ paddingTop: 0, background: 'var(--color-bg)' }" :mask-style="{ backdropFilter: 'blur(2px)' }"
        :closable="false">
        <a-spin :spinning="loading">
            <div class="min-h-[80vh] leading-none">
                <div class="flex gap-x-[12px] items-start" v-if="client">
                    <div class="sticky top-0 left-0 p-[18px] leading-[20px] rounded bg-white w-[260px] bg-gradient-to-b from-[#f0f5ffc0] to-30% to-[transparent] border border-gray-100"
                        :class="{ 'from-[#fff6fead]': client.gender === 1 }">
                        <div class="leading-none absolute top-0 left-0 whitespace-nowrap text-white text-[11px] bg-purple-400/75 py-[2px] px-[4px] rounded-[2px] rounded-bl-none" v-if="client.is_open">公客</div>
                        <div class="flex items-start justify-between">
                            <div class="text-[18px] font-medium">
                                <span class="highlight">{{ client.name }}</span>
                                <span class="text-gray-400 text-[12px] ml-[4px]" v-if="[0,1].includes(client.gender)">({{ genderConst.get(client.gender).label }})</span>
                            </div>
                            <div class="cursor-pointer text-[12px] rounded-full hover:text-black"
                                @click="showBasicFormModal" v-if="editable">
                                <IconBase width="12" height="12" name="setting" />
                            </div>
                        </div>
                        <div class="flex flex-col mt-[20px] gap-y-[8px]">
                            <div class="flex items-center">
                                <div class="min-w-[65px] text-gray-400">状态</div>
                                <div :class="'client-status-' + client.status">
                                    {{ client.statusLabel }}
                                </div>
                            </div>
                            <div class="flex">
                                <div class="min-w-[65px] text-gray-400">电话</div>
                                <PhoneCall :phone="client.phone" :related-id="client.id" v-if="client.phone" />
                                <div class="font-medium text-gray-400" v-else>-</div>
                            </div>
                            <div class="flex">
                                <div class="min-w-[65px] text-gray-400">微信号</div>
                                <div class="font-medium" :class="{ 'text-gray-400 font-normal': !client.weixin }">
                                    {{ client.weixin || '-' }}
                                </div>
                            </div>
                            <div class="flex">
                                <div class="min-w-[65px] text-gray-400">来源渠道</div>
                                <div class="font-medium"
                                    :class="{ 'text-gray-400 font-normal': !client.source_channel }">
                                    {{ client.source_channel || '-' }}
                                </div>
                            </div>
                            <div class="flex">
                                <div class="min-w-[65px] text-gray-400">等级</div>
                                <div class="font-medium"
                                    :class="{ 'text-gray-400 font-normal': !client.levelLabel }">
                                    {{ client.levelLabel || '-' }}
                                </div>
                            </div>
                            <div class="flex">
                                <div class="min-w-[65px] text-gray-400">标签</div>
                                <div class="font-medium flex gap-[4px] flex-wrap" v-if=" client.tags_info.length">
                                    <span class="border border-black rounded text-[12px] px-[4px]" v-for="(item, index) in client.tags_info" :key="index">{{ item.label }}</span>
                                </div>
                                <div class="text-gray-400 font-normal" v-else>-</div>
                            </div>
                            <div class="flex">
                                <div class="min-w-[65px] text-gray-400">最新跟进</div>
                                <div v-if="client.latest_tracking">
                                    <a-tooltip placement="topLeft" :title="client.latest_tracking.created_at">
                                        <span class="font-medium">{{ formatTimeAgo(client.latest_tracking.created_at)
                                            }}</span>
                                        <InfoCircleOutlined class="ml-[6px] !text-gray-300 text-[12px]" />
                                    </a-tooltip>
                                </div>
                                <div class="text-gray-400 font-normal" v-else>-</div>
                            </div>
                            <div class="flex">
                                <div class="min-w-[65px] text-gray-400">录入时间</div>
                                <div>
                                    <a-tooltip placement="topLeft" :title="client.created_at">
                                        <span class="font-medium">{{ formatTimeAgo(client.created_at) }}</span>
                                        <InfoCircleOutlined class="ml-[6px] !text-gray-300 text-[12px]" />
                                    </a-tooltip>
                                </div>
                            </div>
                            <div class="flex" v-if="client.current_xiaoqu_name">
                                <div class="min-w-[65px] text-gray-400">住所</div>
                                <div>
                                    <span>{{ client.current_xiaoqu_name }}</span>
                                    <span v-if="client.current_building">{{ client.current_building }}栋</span>
                                    <span v-if="client.current_unit">{{ client.current_unit }}单元</span>
                                    <span v-if="client.current_room">{{ client.current_room }}号</span>
                                </div>
                            </div>
                            <div class=" text-gray-600 text-[15px] font-medium border-t border-gray-100 pt-[12px] mt-[8px]">备注</div>
                            <div class="text-[12px] leading-[16px] cursor-pointer line-clamp-3" @click="showContent('备注', client.remark)" v-if="client.remark">
                                {{ client.remark }}
                            </div>
                            <div class="text-[12px] leading-[16px] text-gray-400 font-normal" v-else>
                                没有留下任何备注～
                            </div>
                            <div
                                class=" text-gray-600 text-[15px] font-medium border-t border-gray-100 pt-[12px] mt-[8px]">
                                相关员工</div>
                            <div class="flex flex-col gap-y-[12px]">
                                <div class="flex flex-1 overflow-hidden">
                                    <div class="min-w-[65px] text-gray-400">归属人</div>
                                    <div class="font-medium flex items-center gap-x-[6px]">
                                        <div class="flex flex-wrap gap-x-[8px]" v-if="client.owners.length">
                                            <User :user="item" :show-name="client.owners.length <= 2" :show-alias="client.owners.length === 1" v-for="(item, index) in client.owners" :key="index" />
                                        </div>
                                        <span class="text-gray-400 font-normal" v-else>-</span>
                                    </div>
                                </div>
                                <div class="flex flex-1 overflow-hidden">
                                    <div class="min-w-[65px] text-gray-400">来源人</div>
                                    <div class="font-medium flex items-center gap-x-[6px]">
                                        <User :user="client.source" show-alias v-if="client.source" />
                                        <span class="text-gray-400 font-normal" v-else>-</span>
                                    </div>
                                </div>
                                <div class="flex flex-1 overflow-hidden">
                                    <div class="min-w-[65px] text-gray-400">咨询师</div>
                                    <div class="font-medium flex items-center gap-x-[6px]">
                                        <User :user="client.consultant" show-alias v-if="client.consultant" />
                                        <span class="text-gray-400 font-normal" v-else>-</span>
                                    </div>
                                </div>
                                <div class="flex flex-1 overflow-hidden">
                                    <div class="min-w-[65px] text-gray-400">首录人</div>
                                    <div class="font-medium flex items-center gap-x-[6px]">
                                        <User :user="client.creator" show-alias v-if="client.creator" />
                                        <span class="text-gray-400 font-normal" v-else>-</span>
                                    </div>
                                </div>
                            </div>
                            <div
                                class=" text-gray-600 text-[15px] font-medium border-t border-gray-100 pt-[12px] mt-[8px]">
                                操作</div>

                            <div class="flex gap-[10px] whitespace-nowrap flex-wrap text-[13px]">
                                <div class="hao-btn-outline flex gap-x-[4px] !text-blue-500 !bg-blue-50/50 !px-[8px]" @click="onFavoriteChange">
                                    <StarFilled v-if="client.is_favorite" />
                                    <StarOutlined v-else  />
                                    <span>{{ client.is_favorite ? '取消收藏' : '收藏' }}</span>
                                </div>
                                <div class="hao-btn-outline flex gap-x-[4px] !text-red-500 !bg-red-50/50 !px-[8px]" @click="showAssignForm" v-if="editable">
                                    <UserSwitchOutlined />
                                    <span>重新分配归属人</span>
                                </div>
                                <div class="hao-btn-outline flex gap-x-[4px] !text-[#c57efc] !bg-purple-50/50 !px-[8px]" @click="transToPublic" v-if="editable">
                                    <LogoutOutlined />
                                    <span>转为公客</span>
                                </div>
                                <!-- <div class="hao-btn-outline flex gap-x-[4px] !text-gray-500 !bg-gray-50/50 !px-[8px]" v-if="editable && client.status !== 2"
                                    @click="showDisableStatusForm">
                                    <WarningOutlined />
                                    <span>无效客户</span>
                                </div> -->
                                <div class="hao-btn-outline flex gap-x-[4px] !text-gray-500 !bg-gray-50 !px-[8px]" @click="onDuplicateClicked" v-if="duplicatable">
                                    <SnippetsOutlined />
                                    <span>重复录入❗️</span>
                                </div>
                                <!-- <div class="hao-btn-outline flex gap-x-[4px] !text-gray-600" @click="onSubmit">
                                    <HistoryOutlined />
                                    <span>操作记录</span>
                                </div> -->
                            </div>
                        </div>
                    </div>
                    <div class="flex flex-1 flex-col gap-y-[12px]">
                        <div
                            class="border border-1 border-gray-100 p-[18px] rounded bg-white bg-gradient-to-b from-[#e4faec48] to-40% to-[transparent]">
                            <div class="flex items-center justify-between">
                                <div class="text-[16px] font-medium">需求信息</div>
                                <div class="cursor-pointer text-[12px] px-[10px] py-[4px] rounded-full hover:outline hover:outline-1"
                                    @click="showRequirementForm" v-if="editable">
                                    <IconBase width="12" height="12" name="setting" />
                                    <span class="ml-[4px] font-medium">{{ client.requirements ? '编辑' : '添加' }}</span>
                                </div>
                            </div>
                            <div class="text-[14px] text-gray-600 mt-[24px] min-h-[100px] flex flex-col gap-[12px]">
                                <template v-if="client.requirements">
                                    <div class="flex gap-x-[8px]">
                                        <div class="flex flex-1 items-start gap-x-[12px]">
                                            <div class="min-w-[40px] text-gray-400">类型</div>
                                            <div class="font-medium"
                                                :class="{ 'text-gray-400 font-normal': !client.formatedRequirements.demands }">
                                                {{ client.formatedRequirements.demands || '-' }}
                                            </div>
                                        </div>
                                        <div class="flex flex-1 items-start gap-x-[12px]">
                                            <div class="min-w-[40px] text-gray-400">总价</div>
                                            <div class="font-medium"
                                                :class="{ 'text-gray-400 font-normal': !client.formatedRequirements.prices }">
                                                {{ client.formatedRequirements.prices || '-' }}
                                            </div>
                                        </div>
                                        <div class="flex flex-1 items-start gap-x-[12px]">
                                            <div class="min-w-[40px] text-gray-400">面积</div>
                                            <div class="font-medium"
                                                :class="{ 'text-gray-400 font-normal': !client.formatedRequirements.areas }">
                                                {{ client.formatedRequirements.areas || '-' }}
                                            </div>
                                        </div>
                                    </div>
                                    <div class="flex gap-x-[8px]">
                                        <div class="flex flex-1 items-start gap-x-[12px]">
                                            <div class="min-w-[40px] text-gray-400">房型</div>
                                            <div class="font-medium"
                                                :class="{ 'text-gray-400 font-normal': !client.formatedRequirements.rooms }">
                                                {{ client.formatedRequirements.rooms || '-' }}
                                            </div>
                                        </div>
                                        <div class="flex flex-1 items-start gap-x-[12px]">
                                            <div class="min-w-[40px] text-gray-400">楼层</div>
                                            <div class="font-medium"
                                                :class="{ 'text-gray-400 font-normal': !client.formatedRequirements.floors }">
                                                {{ client.formatedRequirements.floors || '-' }}
                                            </div>
                                        </div>
                                        <div class="flex flex-1 items-start gap-x-[12px]">
                                            <div class="min-w-[40px] text-gray-400">朝向</div>
                                            <div class="font-medium"
                                                :class="{ 'text-gray-400 font-normal': !client.formatedRequirements.directions }">
                                                {{ client.formatedRequirements.directions || '-' }}
                                            </div>
                                        </div>
                                    </div>
                                    <div class="flex gap-x-[8px]">
                                        <div class="flex flex-1 items-start gap-x-[12px]">
                                            <div class="min-w-[40px] text-gray-400">装修</div>
                                            <div class="font-medium"
                                                :class="{ 'text-gray-400 font-normal': !client.formatedRequirements.decorations }">
                                                {{ client.formatedRequirements.decorations || '-' }}
                                            </div>
                                        </div>
                                        <div class="flex flex-1 items-start gap-x-[12px]">
                                            <div class="min-w-[40px] text-gray-400">房龄</div>
                                            <div class="font-medium"
                                                :class="{ 'text-gray-400 font-normal': !client.formatedRequirements.ages }">
                                                {{ client.formatedRequirements.ages || '-' }}</div>
                                        </div>
                                        <div class="flex flex-1"></div>
                                    </div>
                                    <div>
                                        <div class="flex flex-1 gap-x-[12px] leading-[18px]">
                                            <div class="min-w-[40px] text-gray-400">其它</div>
                                            <div class="font-medium whitespace-pre-wrap break-all"
                                                :class="{ 'text-gray-400 font-normal': !client.formatedRequirements.remark }">
                                                {{ client.formatedRequirements.remark || '-' }}
                                            </div>
                                        </div>
                                    </div>
                                </template>
                                <div v-else>
                                    <a-skeleton />
                                    <div class="text-center text-gray-400 mt-[8px] text-[12px]">🍃 暂无需求信息</div>
                                </div>
                            </div>
                        </div>
                        <div
                            class="border border-gray-100 p-[18px] rounded bg-white bg-gradient-to-b from-[#fdebe448] to-[80px] to-[transparent]">
                            <div class="flex items-center justify-between">
                                <div class="text-[16px] font-medium">
                                    <span>跟进记录</span>
                                    <span v-if="totalTrackingCount">({{totalTrackingCount}})</span>
                                </div>
                                <div class="cursor-pointer text-[12px] px-[10px] py-[4px] rounded-full hover:outline">
                                </div>
                            </div>
                            <div class="text-[14px] text-gray-600 mt-[12px] min-h-[300px]">
                                <div class="border-t border-gray-100 py-[12px]"
                                    v-for="(item, index) in tracking" :key="index">
                                    <template v-if="item.type === 2">
                                        <div class="text-red-400/90">
                                            <PhoneOutlined />
                                            <span class="font-medium">【拨打电话】</span>
                                        </div>
                                        <div class="mt-[12px] text-gray-700 leading-[18px]">
                                            <div class="flex leading-none">
                                                <AudioPlayer :src="item.call_info.audio_url" />
                                            </div>
                                        </div>
                                    </template>
                                    <template v-else>
                                        <div class="text-blue-500">
                                            <CheckCircleOutlined />
                                            <span class="font-medium">【{{ item.label }}】</span>
                                        </div>
                                        <div class="mt-[12px] text-gray-700 leading-[18px]">
                                            <span v-for="(content, index) in item.contents" :key="index">
                                                <template v-if="content?.type == '@'">
                                                    <User type="@" :user="item.mentions[content.name]" />
                                                </template>
                                                <template v-else>
                                                    {{ content }}
                                                </template>
                                            </span>
                                        </div>
                                        <div class="flex gap-[12px] mt-[12px]" v-if="item.attachments.length">
                                            <a-image-preview-group>
                                                <a-image :width="80" :height="80"
                                                    :style="{ objectFit: 'cover', borderRadius: '4px' }"
                                                    :src="image + '?imageMogr2/thumbnail/200x'" :preview="{ src: image }"
                                                    v-for="(image, index) in item.attachments" :key="index" />
                                            </a-image-preview-group>
                                        </div>
                                    </template>
                                    <div class="flex items-center mt-[10px] text-gray-400 text-[13px]">
                                        <div class="flex items-center gap-x-[8px]">
                                            <User :user="item.creator" show-alias />
                                        </div>
                                        <div class="ml-[12px]">
                                            <span class="mr-[12px]">{{ formatTimeAgo(item.created_at) }}</span>
                                            <span>{{ item.created_at }}</span>
                                        </div>
                                    </div>
                                </div>

                                <div class="mt-[24px]" v-if="totalTrackingCount === 0">
                                    <a-skeleton />
                                    <div class="text-center text-gray-400 mt-[24px] text-[12px]">🍃 暂无跟进记录</div>
                                </div>

                                <div class="mt-[12px] text-right" v-if="totalTrackingCount > 10">
                                    <a-pagination size="small" v-model:current="currentTrackingPage" :pageSize="10"
                                        :total="totalTrackingCount" show-less-items
                                        @change="onTrackingPageChange" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </a-spin>
        <template #extra>
            <div class="flex gap-[12px] text-[14px] leading-none">
                <!-- <div class="hao-btn flex items-center gap-[6px] !text-black !bg-white outline">
                    <IconBase width="14" height="14" name="setting" />
                    <span>编辑资料</span>
                </div> -->
                <div class="hao-btn flex items-center gap-[6px] !bg-red-400" @click="showStatusForm" v-if="editable">
                    <SwapOutlined />
                    <span>改状态</span>
                </div>
                <div class="hao-btn flex items-center gap-[6px] !bg-black" @click="showTrackingForm">
                    <FormOutlined />
                    <span>写跟进</span>
                </div>
            </div>
            <div class="absolute text-gray-100 top-[4px] left-[-30px] cursor-pointer hover:text-white transition-transform hover:scale-[1.05] active:scale-[.98]"
                @click="close">
                <IconBase width="24" height="24" name="close" />
            </div>
        </template>
    </a-drawer>
    <RequirementForm v-model:open="isRequirementOpen" @update="onUpdate" :id="props.id" :payload="client.requirements"
        v-if="client" />
    <StatusForm v-model:open="isStatusOpen" @update="onStatusUpdate" :id="props.id" :payload="statusFormPayload"
        v-if="client" />
    <TrackingForm v-model:open="isTrackingOpen" @update="onTrackingUpdate" :id="props.id" />

    <AssignForm v-model:open="isAssignOpen" :payload="assignFormPayload" @update="onUpdate" v-if="client" />
</template>

<script setup>
import { clientsApi, accountApi } from "@/services";
import { ref, watch, computed, onMounted, h } from 'vue';
import { genderConst } from '@/constants/form';
import { message, Modal } from 'ant-design-vue';
import {
    SnippetsOutlined, StarOutlined, StarFilled, PhoneOutlined,
    SwapOutlined, FormOutlined, InfoCircleOutlined, CheckCircleOutlined,
    LogoutOutlined, UserSwitchOutlined, MessageOutlined
} from '@ant-design/icons-vue'
import { formatTimeAgo, parseContentMentions } from '@/utils/helper'
import RequirementForm from './RequirementForm.vue'
import StatusForm from './StatusForm.vue'
import TrackingForm from './TrackingForm.vue'
import AssignForm from './AssignForm.vue'
import { useClientFormStore } from '@/stores/form'
import { useUserStore } from '@/stores/user';

import {
    priceConst, demandConst, areaConst,
    roomConst, floorConst, directionConst,
    decorationConst, ageConst, statusConst,
    clientLevelConst
} from '@/constants/form'
import AudioPlayer from '@/components/AudioPlayer.vue'

const props = defineProps({
    open: Boolean,
    id: String
})

const userStore = useUserStore()

const isRequirementOpen = ref(false)
const isStatusOpen = ref(false)
const isTrackingOpen = ref(false)
const loading = ref(false)
const client = ref(null)
const tracking = ref([])
const statusFormPayload = ref({})
const editable = ref(false)
const duplicatable = ref(false)
const isAssignOpen = ref(false)
const assignFormPayload = ref({})
const currentTrackingPage = ref(1)
const totalTrackingCount = ref(0)

const showRequirementForm = () => {
    isRequirementOpen.value = true
}
const showStatusForm = () => {
    statusFormPayload.value = {
        status: client.value.status
    }
    isStatusOpen.value = true
}
// const showDisableStatusForm = () => {
//     statusFormPayload.value = {
//         status: 2
//     }
//     isStatusOpen.value = true
// }

const showTrackingForm = () => {
    isTrackingOpen.value = true
}
const showAssignForm = () => {
    assignFormPayload.value = {
        owners: client.value.owners,
        users: [{
            id: client.value.id,
            name: client.value.name
        }]
    }
    isAssignOpen.value = true
}

const clientBasicFromStore = useClientFormStore()
const showBasicFormModal = () => {
    clientBasicFromStore.show({
        ...client.value
    })
}

const onDuplicateClicked = () => {
    Modal.confirm({
        title: '提示',
        content: '是否将该客户标记为重复录入客户？该操作不可撤销，请谨慎操作',
        okText: '确认',
        cancelText: '取消',
        onOk: async () => {
            const res = await clientsApi.duplicate({
                client_id: props.id
            })
            if (res?.code === 0) {
                message.success('操作成功')
                emit('update')
                close()
            }
        }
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

const fetchClientInfo = async () => {
    if (!props.id) return

    loading.value = true
    try {
        const res = await clientsApi.detail(props.id)
        if (res?.code === 0) {
            client.value = res.data
            if (res.data.requirements) {
                const { demands, prices, areas, rooms, floors, directions, decorations, ages, remark } = res.data.requirements
                client.value.formatedRequirements = {
                    demands: getSelectedLabels(demands, demandConst.get),
                    prices: getSelectedLabels(prices, priceConst.get),
                    areas: getSelectedLabels(areas, areaConst.get),
                    rooms: getSelectedLabels(rooms, roomConst.get),
                    floors: getSelectedLabels(floors, floorConst.get),
                    directions: getSelectedLabels(directions, directionConst.get),
                    decorations: getSelectedLabels(decorations, decorationConst.get),
                    ages: getSelectedLabels(ages, ageConst.get),
                    remark: remark || ''
                }
            }
            client.value.statusLabel = statusConst.get(res.data.status || 0).label
            client.value.levelLabel = res.data.level ? clientLevelConst.get(res.data.level)?.label : null

            const { creator, owners, source, consultant } = res.data
            const userInfo = userStore.user
            let canEdit = userInfo.isAdmin || userInfo.id === creator?.id || userInfo.id === consultant?.id || userInfo.id === source?.id
            if (!canEdit) {
                canEdit = owners.some(item => item.id === userInfo.id)
            }
            editable.value = canEdit
            duplicatable.value = userInfo.isAdmin || userInfo.id === creator?.id
        } else {
            close()
        }
    } finally {
        loading.value = false
    }
}

const fetchTracking = async (page = 1) => {
    if (!props.id) return
    const res = await clientsApi.tracking.list({
        client_id: props.id,
        page
    }).catch(() => { })
    if (res?.code === 0) {
        const results = res.data.results.map(item => {
            if (item.mentions) {
                const keys = Object.keys(item.mentions)
                item.contents = parseContentMentions(item.content, keys)
            } else {
                item.contents = [item.content]
            }
            
            return item
        })
        tracking.value = results
        totalTrackingCount.value = res.data.count
    }
}

const onTrackingPageChange = (page) => {
    fetchTracking(page)
}

watch(() => props.open, (val) => {
    if (val) {
        fetchClientInfo()
        fetchTracking()
    } else {
        client.value = null
        tracking.value = []
    }
})

const onUpdate = (triggerUpdate = true) => {
    fetchClientInfo()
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
        type: 'client',
        id: client.value.id,
        status: !client.value.is_favorite
    })
    if (res?.code === 0) {
        client.value.is_favorite = !client.value.is_favorite
        message.success('操作成功')
        emit('update', 'favorite')
    }
}

const transToPublic = async () => {
    Modal.confirm({
        title: '提示',
        content: '是否确认将该客户转为公客？',
        okText: '确认',
        cancelText: '取消',
        onOk: async () => {
            const res = await clientsApi.release({
                client_id: props.id,
            })
            if (res?.code === 0) {
                message.success('转公客成功')
                emit('update', 'transToPublic')
            }
        }
    })
}

const showContent = (title, content) => {
  Modal.info({
    icon: h(MessageOutlined),
    title,
    content
  });
}

onMounted(() => {
    clientBasicFromStore.on('success', () => {
        fetchClientInfo()
        emit('update', 'updateBasicInfo')
    })
})
</script>
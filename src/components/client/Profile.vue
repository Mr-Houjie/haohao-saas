<template>
    <a-drawer v-model:open="isOpen" :title="'客户资料' + (client ? ' #' + client.no : '')" placement="right" width="75vw"
        :header-style="{ border: 'none', background: 'var(--color-bg)' }"
        :body-style="{ paddingTop: 0, background: 'var(--color-bg)' }" :closable="false">
        <a-spin :spinning="loading">
            <div class="min-h-[80vh] leading-none">
                <div class="flex gap-x-[12px] items-start" v-if="client">
                    <div class="sticky top-0 left-0 p-[18px] leading-[20px] rounded bg-white w-[260px] bg-linear-to-b from-[#f0f5ffc0] to-30% to-[transparent] border border-gray-100"
                        :class="{ 'from-[#fff6fead]': client.gender === 1 }">
                        <div class="flex items-center justify-between">
                            <div class="text-[18px] font-medium">
                                <span class="highlight">{{ client.name }}</span>
                                <span class="text-gray-400 text-[12px] ml-[4px]" v-if="client.gender !== ''">({{ genderConst.get(client.gender).label }})</span>
                            </div>
                            <div class="cursor-pointer text-[12px] rounded-full hover:text-black">
                                <IconBase width="12" height="12" name="setting" />
                            </div>
                        </div>
                        <div class="flex flex-col mt-[20px] gap-y-[8px]">
                            <div class="flex items-center">
                                <div class="min-w-[65px] text-gray-400">状态</div>
                                <div class="text-white bg-red-400 px-[12px] py-[6px] rounded text-[13px] leading-none">求购</div>
                            </div>
                            <div class="flex">
                                <div class="min-w-[65px] text-gray-400">电话</div>
                                <div class="font-medium" :class="{ 'text-gray-400': !client.phone }">{{ client.phone || '无' }}</div>
                            </div>
                            <div class="flex">
                                <div class="min-w-[65px] text-gray-400">微信号</div>
                                <div class="font-medium" :class="{ 'text-gray-400 font-normal': !client.weixin }">
                                    {{ client.weixin || '无' }}
                                </div>
                            </div>
                            <div class="flex">
                                <div class="min-w-[65px] text-gray-400">最新跟进</div>
                                <div>
                                    <a-tooltip placement="topLeft" :title="client.created_at">
                                        <span class="font-medium">{{ formatTimeAgo(client.created_at) }}</span>
                                        <InfoCircleOutlined class="ml-[4px] !text-gray-300 text-[12px]" />
                                    </a-tooltip>
                                </div>
                            </div>
                            <div class="flex">
                                <div class="min-w-[65px] text-gray-400">创建日期</div>
                                <div>
                                    <a-tooltip placement="topLeft" :title="client.created_at">
                                        <span class="font-medium">{{ formatTimeAgo(client.created_at) }}</span>
                                        <InfoCircleOutlined class="ml-[4px] !text-gray-300 text-[12px]" />
                                    </a-tooltip>
                                </div>
                            </div>
                            <div
                                class=" text-gray-600 text-[15px] font-medium border-t border-gray-100 pt-[20px] mt-[8px]">
                                相关员工</div>
                            <div class="flex flex-col gap-y-[12px]">
                                <div class="flex flex-1">
                                    <div class="min-w-[65px] text-gray-400">归属人</div>
                                    <div class="font-medium flex items-center gap-x-[6px]"
                                        :class="{ 'text-gray-400 font-normal': !client.owner }">
                                        <Avatar :src="client.owner.avatar" class="rounded-full block w-[18px] h-[18px]" v-if="client.owner" />
                                        <span>{{ client.owner?.name || '无' }}</span>
                                    </div>
                                </div>
                                <div class="flex flex-1">
                                    <div class="min-w-[65px] text-gray-400">来源方</div>
                                    <div class="font-medium flex items-center gap-x-[6px]"
                                        :class="{ 'text-gray-400 font-normal': !client.source }">
                                        <Avatar :src="client.source.avatar" class="rounded-full block w-[18px] h-[18px]" v-if="client.source" />
                                        <span>{{ client.source?.name || '无' }}</span>
                                    </div>
                                </div>
                                <div class="flex">
                                    <div class="min-w-[65px] text-gray-400">首录人</div>
                                    <div class="font-medium flex items-center gap-x-[6px]">
                                        <Avatar :src="client.creator.avatar" class="rounded-full block w-[18px] h-[18px]" v-if="client.creator" />
                                        <span>{{ client.creator?.name || '无' }}</span>
                                    </div>
                                </div>
                            </div>
                            <div
                                class=" text-gray-600 text-[15px] font-medium border-t border-gray-100 pt-[20px] mt-[8px]">
                                备注</div>
                            <div class="text-[13px]" :class="{ 'text-gray-400 font-normal': !client.remark }">{{
        client.remark ||
        '没有留下任何备注～' }}</div>


                            <div
                                class=" text-gray-600 text-[15px] font-medium border-t border-gray-100 pt-[20px] mt-[8px]">
                                快捷操作</div>

                            <div class="flex gap-[12px] whitespace-nowrap flex-wrap text-[13px]">
                                <div class="hao-btn-outline flex gap-x-[4px] !text-blue-500" @click="onSubmit">
                                    <VerticalAlignTopOutlined />
                                    <span>置顶</span>
                                </div>
                                <div class="hao-btn-outline flex gap-x-[4px] !text-red-400" @click="onSubmit">
                                    <WarningOutlined />
                                    <span>无效客户</span>
                                </div>
                                <div class="hao-btn-outline flex gap-x-[4px] !text-gray-600" @click="onSubmit">
                                    <HistoryOutlined />
                                    <span>操作记录</span>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="flex flex-1 flex-col gap-y-[12px]">
                        <div
                            class="border-1 border-gray-100 p-[18px] rounded bg-white bg-linear-to-b from-[#e4faec48] to-40% to-[transparent]">
                            <div class="flex items-center justify-between">
                                <div class="text-[16px] font-medium">需求信息</div>
                                <div class="cursor-pointer text-[12px] px-[10px] py-[4px] rounded-full hover:outline" @click="showRequirementForm">
                                    <IconBase width="12" height="12" name="setting" />
                                    <span class="ml-[4px] font-medium">编辑</span>
                                </div>
                            </div>
                            <div class="text-[14px] text-gray-600 mt-[24px] min-h-[100px] flex flex-col gap-[12px]">
                                <div class="flex">
                                    <div class="flex flex-1 items-center gap-x-[12px]">
                                        <div class="min-w-[55px] text-gray-400">类型</div>
                                        <div class="font-medium">二手</div>
                                    </div>
                                    <div class="flex flex-1 items-center gap-x-[12px]">
                                        <div class="min-w-[55px] text-gray-400">总价</div>
                                        <div class="font-medium">100-150万</div>
                                    </div>
                                    <div class="flex flex-1 items-center gap-x-[12px]">
                                        <div class="min-w-[55px] text-gray-400">面积段</div>
                                        <div class="font-medium">100-130m²</div>
                                    </div>
                                </div>
                                <div class="flex">
                                    <div class="flex flex-1 items-center gap-x-[12px]">
                                        <div class="min-w-[55px] text-gray-400">房型</div>
                                        <div class="font-medium">套三</div>
                                    </div>
                                    <div class="flex flex-1 items-center gap-x-[12px]">
                                        <div class="min-w-[55px] text-gray-400">楼层</div>
                                        <div class="font-medium">1-5楼</div>
                                    </div>
                                    <div class="flex flex-1 items-center gap-x-[12px]">
                                        <div class="min-w-[55px] text-gray-400">朝向</div>
                                        <div class="font-medium">南</div>
                                    </div>
                                </div>
                                <div class="flex">
                                    <div class="flex flex-1 items-center gap-x-[12px]">
                                        <div class="min-w-[55px] text-gray-400">装修</div>
                                        <div class="font-medium">清水</div>
                                    </div>
                                    <div class="flex flex-1 items-center gap-x-[12px]">
                                        <div class="min-w-[55px] text-gray-400">房龄</div>
                                        <div class="font-medium">5年以内</div>
                                    </div>
                                    <div class="flex flex-1"></div>
                                </div>
                                <div>
                                    <div class="flex flex-1 gap-x-[12px] leading-[18px]">
                                        <div class="min-w-[55px] text-gray-400">需求备注</div>
                                        <div class="font-medium" :class="{ 'text-gray-400 font-normal': true }">没有留下任何备注～
                                        </div>
                                    </div>
                                </div>
                                <!-- <a-skeleton /> -->
                            </div>
                        </div>
                        <div
                            class="border-1 border-gray-100 p-[18px] rounded bg-white bg-linear-to-b from-[#fdebe448] to-30% to-[transparent]">
                            <div class="flex items-center justify-between">
                                <div class="text-[16px] font-medium">跟进记录</div>
                                <div class="cursor-pointer text-[12px] px-[10px] py-[4px] rounded-full hover:outline">
                                </div>
                            </div>
                            <div class="text-[14px] text-gray-600 mt-[12px] min-h-[350px]">
                                <div class="border-b border-gray-100 py-[12px] last:border-0">
                                    <div class="ml-[-6px]">
                                        <span class="font-bold text-gray-500">【拨打电话】</span>
                                    </div>
                                    <div class="mt-[12px] text-gray-700 leading-[18px]">详细跟进记录信息详细跟进记录信息详细跟进记录信息详细跟进记录信息
                                    </div>
                                    <div class="flex items-center mt-[10px] text-gray-400">
                                        <div class="flex items-center gap-x-[8px] text-[13px]">
                                            <img class="rounded-full" width="24" height="24"
                                                src="https://cdn.amillion.cn/saas/d0a60b401a764092b9eda3047288b1c0.png" />
                                            <span>李诚</span>
                                        </div>
                                        <div class="ml-[20px]">{{ client.created_at }}</div>
                                    </div>
                                </div>
                                <div class="border-b border-gray-100 py-[12px] last:border-0">
                                    <div class="ml-[-6px]">
                                        <span class="font-bold text-gray-500">【拨打电话】</span>
                                    </div>
                                    <div class="mt-[12px] text-gray-700 leading-[18px]">详细跟进记录信息详细跟进记录信息详细跟进记录信息详细跟进记录信息
                                    </div>
                                    <div class="flex items-center mt-[10px] text-gray-400">
                                        <div class="flex items-center gap-x-[8px] text-[13px]">
                                            <img class="rounded-full" width="24" height="24"
                                                src="https://cdn.amillion.cn/saas/d0a60b401a764092b9eda3047288b1c0.png" />
                                            <span>李诚</span>
                                        </div>
                                        <div class="ml-[20px]">{{ client.created_at }}</div>
                                    </div>
                                </div>
                                <div class="border-b border-gray-100 py-[12px] last:border-0">
                                    <div class="ml-[-6px]">
                                        <span class="font-bold text-gray-500">【拨打电话】</span>
                                    </div>
                                    <div class="mt-[12px] text-gray-700 leading-[18px]">
                                        详细跟进记录信息详细跟进记录信息详细跟进记录信息详细跟进记录信息详细跟进记录信息详细跟进记录信息详细跟进记录信息详细跟进记录信息</div>
                                    <div class="flex items-center mt-[10px] text-gray-400 text-[13px]">
                                        <div class="flex items-center gap-x-[8px]">
                                            <img class="rounded-full" width="24" height="24"
                                                src="https://cdn.amillion.cn/saas/d0a60b401a764092b9eda3047288b1c0.png" />
                                            <span>李诚</span>
                                        </div>
                                        <div class="ml-[20px]">{{ client.created_at }}</div>
                                    </div>
                                </div>
                                <!-- <div class="mt-[24px]">
                                    <a-skeleton />
                                </div> -->
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </a-spin>
        <template #extra>
            <div class="flex gap-[12px] text-[14px] leading-none">
                <div class="hao-btn flex items-center gap-[6px] !text-black !bg-white outline" @click="onSubmit">
                    <IconBase width="14" height="14" name="setting" />
                    <span>编辑资料</span>
                </div>
                <div class="hao-btn flex items-center gap-[6px] !bg-red-400" @click="onSubmit">
                    <SwapOutlined />
                    <span>改状态</span>
                </div>
                <div class="hao-btn flex items-center gap-[6px] !bg-black" @click="onSubmit">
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
    <RequirementForm v-model:open="isRequirementOpen" :id="props.id" :payload="client.requirements" v-if="client" />
</template>

<script setup>
import { clientsApi } from "@/services";
import { ref, watch, computed } from 'vue';
import { genderConst } from './constants'
import { VerticalAlignTopOutlined, HistoryOutlined, WarningOutlined, SwapOutlined, FormOutlined, InfoCircleOutlined } from '@ant-design/icons-vue'
import { formatTimeAgo } from '@/utils/helper'
import RequirementForm from './RequirementForm.vue'

const props = defineProps({
    open: Boolean,
    id: String
})

const isRequirementOpen = ref(false)

const showRequirementForm = () => {
    console.log(isRequirementOpen)
    isRequirementOpen.value = true
}

const emit = defineEmits(['update:open'])

const isOpen = computed({
    get: () => props.open,
    set: (val) => emit('update:open', val)
})

const close = () => {
    emit('update:open', false)
}

const loading = ref(false)
const client = ref(null)

const fetchClientInfo = async () => {
    if (!props.id) return

    loading.value = true
    try {
        const res = await clientsApi.detail(props.id)
        if (res?.code === 0) {
            client.value = res.data
        }
    } finally {
        loading.value = false
    }
}

watch(() => props.open, (val) => {
    if (val) {
        fetchClientInfo()
    } else {
        client.value = null
    }
})
</script>
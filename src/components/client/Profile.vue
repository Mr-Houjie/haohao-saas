<template>
    <a-drawer v-model:open="isOpen" :title="'客户资料' + (client ? ' #' + client.no : '')" placement="right" width="75vw"
        :header-style="{ border: 'none', background: 'var(--color-bg)' }"
        :body-style="{ paddingTop: 0, background: 'var(--color-bg)' }" :closable="false">
        <a-spin :spinning="loading">
            <div class="min-h-[80vh] leading-none">
                <div class="flex gap-x-[12px] items-start" v-if="client">
                    <div
                        class=" p-[18px] rounded bg-white w-[260px] bg-linear-to-b from-[#ebf2fe3e] to-30% to-[transparent] border border-gray-100">
                        <div class="flex items-center justify-between">
                            <div class="text-[18px] font-medium">{{ client.name }}
                                <span class="text-gray-400 text-[12px]">({{ genderConst.get('0') }})</span>
                            </div>
                            <div class="cursor-pointer text-[12px] rounded-full hover:text-black">
                                <IconBase width="12" height="12" name="setting" />
                            </div>
                        </div>
                        <div class="flex flex-col mt-[20px] gap-y-[15px]">
                            <div class="flex items-center">
                                <div class="min-w-[65px] text-gray-400">状态</div>
                                <div class="text-white bg-red-400 px-[12px] py-[4px] rounded text-[13px]">求购</div>
                            </div>
                            <div class="flex">
                                <div class="min-w-[65px] text-gray-400">电话</div>
                                <div class="font-medium" :class="{ 'text-gray-400': !client.phone }">{{ client.phone ||
        '无' }}</div>
                            </div>
                            <div class="flex">
                                <div class="min-w-[65px] text-gray-400">微信号</div>
                                <div class="font-medium" :class="{ 'text-gray-400 font-normal': !client.weixin }">{{ client.weixin
        ||
        '无' }}</div>
                            </div>
                            <div class="flex">
                                <div class="min-w-[65px] text-gray-400">创建日期</div>
                                <div class="font-medium">{{ client.created_at }}</div>
                            </div>
                            <div class="flex">
                                <div class="min-w-[65px] text-gray-400">最新跟进</div>
                                <div class="font-medium">{{ client.created_at }}</div>
                            </div>
                            <div
                                class=" text-gray-600 text-[15px] font-medium border-t border-gray-100 pt-[20px] mt-[8px]">
                                相关员工</div>
                            <div class="flex flex-1">
                                <div class="min-w-[65px] text-gray-400">归属人</div>
                                <div class="font-medium" :class="{ 'text-gray-400 font-normal': !client.owner }">{{
        client.owner?.name || '无' }}</div>
                            </div>
                            <div class="flex flex-1">
                                <div class="min-w-[65px] text-gray-400">来源方</div>
                                <div class="font-medium">{{ client.source?.name }} {{ client.source_channel || '' }}
                                </div>
                            </div>
                            <div class="flex">
                                <div class="min-w-[65px] text-gray-400">首录人</div>
                                <div class="font-medium">{{ client.creator.name }}</div>
                            </div>
                            <div
                                class=" text-gray-600 text-[15px] font-medium border-t border-gray-100 pt-[20px] mt-[8px]">
                                备注</div>
                            <div class="text-[13px]" :class="{ 'text-gray-400 font-normal': !client.remark }">{{ client.remark ||
                                '没有留下任何备注哦～' }}</div>


                            <div
                                class=" text-gray-600 text-[15px] font-medium border-t border-gray-100 pt-[20px] mt-[8px]">
                                快捷操作</div>

                            <div class="flex gap-x-[12px]">
                                <div class="leading-none rounded px-[14px] py-[7px] font-medium cursor-pointer outline-gary-400 text-red-400 outline"
                                    @click="onSubmit">
                                    <span>无效客户</span>
                                </div>
                                <div class="leading-none rounded px-[14px] py-[7px] font-medium cursor-pointer outline-blue-400 text-blue-400 outline"
                                    @click="onSubmit">
                                    <span>查看操作记录</span>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="flex flex-1 flex-col gap-y-[12px]">
                        <div
                            class="border-1 border-gray-100 p-[18px] rounded bg-white bg-linear-to-b from-[#e4faec48] to-40% to-[transparent]">
                            <div class="flex items-center justify-between">
                                <div class="text-[16px] font-medium">需求信息</div>
                                <div class="cursor-pointer text-[12px] px-[10px] py-[4px] rounded-full hover:outline">
                                    <IconBase width="12" height="12" name="setting" />
                                    <span class="ml-[4px] font-medium">编辑</span>
                                </div>
                            </div>
                            <div class="text-[14px] text-gray-600 mt-[24px] min-h-[200px]">
                                <a-skeleton />
                            </div>
                        </div>
                        <div
                            class="border-1 border-gray-100 p-[18px] rounded bg-white bg-linear-to-b from-[#fdebe448] to-40% to-[transparent]">
                            <div class="flex items-center justify-between">
                                <div class="text-[16px] font-medium">跟进记录</div>
                                <div class="cursor-pointer text-[12px] px-[10px] py-[4px] rounded-full hover:outline">
                                </div>
                            </div>
                            <div class="text-[14px] text-gray-600 mt-[24px] min-h-[200px]">
                                <a-skeleton />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </a-spin>
        <template #extra>
            <div class="flex gap-[12px] text-[14px] leading-none">
                <div class="flex items-center gap-[6px] rounded-full px-[20px] py-[8px] font-bold cursor-pointer text-black bg-white outline transition-transform hover:scale-102"
                    @click="onSubmit">
                    <IconBase width="14" height="14" name="setting" />
                    <span>编辑资料</span>
                </div>
                <div class="flex items-center gap-[6px] rounded-full px-[20px] py-[8px] font-bold cursor-pointer text-white bg-red-400 transition-transform hover:scale-102"
                    @click="onSubmit">
                    <IconBase width="14" height="14" name="setting" />
                    <span>改状态</span>
                </div>
                <div class="flex items-center gap-[6px] rounded-full px-[20px] py-[8px] font-bold cursor-pointer text-white bg-black transition-transform hover:scale-102"
                    @click="onSubmit">
                    <IconBase width="14" height="14" name="setting" />
                    <span>写跟进</span>
                </div>
            </div>
            <div class="absolute text-gray-100 top-[4px] left-[-30px] cursor-pointer hover:text-white" @click="close">
                <IconBase width="24" height="24" name="close" />
            </div>
        </template>
    </a-drawer>
</template>

<script setup>
import { clientsApi } from "@/services";
import { ref, watch, computed } from 'vue';
import { genderConst } from './constants.js'

const props = defineProps({
    open: Boolean,
    id: String
})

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
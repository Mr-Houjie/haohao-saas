<template>
    <section class="pr-[20px]">
        <div class="bg-white rounded p-[20px] mt-[20px] border border-1 border-gray-100">
            <div class="max-w-[800px] m-auto relative">
                <div class="px-4 sm:px-0">
                    <h3 class="text-[20px] font-semibold text-gray-900">企业配置</h3>
                    <div class="text-[12px] text-gray-400">个性化企业配置</div>
                </div>
                <div class="mt-6 border-t border-gray-100 py-[24px]">
                    <div>
                        <div class="flex justify-between items-center">
                            <span>
                                <span class="font-semibold text-[16px]">客源标签</span>
                                <span class="text-gray-400 ml-[8px] text-[13px]">自定义客源标签，创建客源时可从里面进行选择</span>
                            </span>
                            <span class="hao-btn-outline !py-[5px] !px-[12px] !text-[13px] !rounded-full" @click="showCreateModal('client')" v-if="editable">+ 添加客源标签</span>
                        </div>
                        <div class="flex flex-wrap items-start content-start border border-gray-100 rounded mt-[12px] p-[16px] gap-[12px] gap-y-[8px] font-medium bg-gray-50 min-h-[200px]">
                            <div class="flex items-center justify-between gap-x-[16px] max-w-[300px] overflow-hidden bg-white rounded py-[2px] px-[8px] border" v-for="(item, index) in clientTags" :key="index">
                                <span class="whitespace-nowrap overflow-hidden text-ellipsis">{{ item.label }}</span>
                                <a-switch size="small" :checked="item.is_active" @change="onToggle(item)" v-if="editable"/>
                            </div>
                        </div>
                    </div>
                    <div class="mt-[38px]">
                        <div class="flex justify-between items-center">
                            <span>
                                <span class="font-semibold text-[16px]">房源标签</span>
                                <span class="text-gray-400 ml-[8px] text-[13px]">自定义房源标签，创建房源时可从里面进行选择</span>
                            </span>
                            <span class="hao-btn-outline !py-[5px] !px-[12px] !text-[13px] !rounded-full" @click="showCreateModal('house')" v-if="editable">+ 添加房源标签</span>
                        </div>
                        <div class="flex flex-wrap items-start content-start border border-gray-100 rounded mt-[12px] p-[16px] gap-[12px] gap-y-[8px] font-medium bg-gray-50 min-h-[200px]">
                            <div class="flex items-center justify-between gap-x-[16px] max-w-[300px] overflow-hidden bg-white rounded py-[2px] px-[8px] border" v-for="(item, index) in houseTags" :key="index">
                                <span class="whitespace-nowrap overflow-hidden text-ellipsis">{{ item.label }}</span>
                                <a-switch size="small" :checked="item.is_active" @change="onToggle(item)" v-if="editable" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
    <a-modal v-model:open="isModalOpen" :title="formState.type === 'client' ? '创建客源标签' : '创建房源标签'" ok-text="创建" cancel-text="取消" @ok="handleCreate">
      <div class="my-[20px]">
        <a-form :model="formState">
          <a-form-item label="">
            <div class="mb-2 font-medium text-sm">标签名称</div>
            <a-input v-model:value="formState.label" placeholder="请输入标签名称" :maxlength="30" />
          </a-form-item>
        </a-form>
      </div>
    </a-modal>
</template>
<script setup>
import { ref, onMounted } from "vue";
import { tagsApi } from "@/services";
import { message } from "ant-design-vue";
import { useTagsStore } from "@/stores/tags";
import { useUserStore } from "@/stores/user";

const userStore = useUserStore()
const tagsStore = useTagsStore()
const isModalOpen = ref(false);
const formState = ref({
    label: '',
    type: 'client'
})
const clientTags = ref([])
const houseTags = ref([])
const editable = ref(false)

const showCreateModal = (type) => {
    formState.value.type = type
    isModalOpen.value = true
}

const fetchTags = async () => {
    const res = await tagsApi.list()
    if (res && res.code === 0) {
        const list = res.data.results
        const clientType = []
        const houseType = []
        list.forEach(item => {
            if (item.type === 'client') {
                clientType.push(item)
            } else if (item.type === 'house')  {
                houseType.push(item)
            }
        })
        clientTags.value = clientType
        houseTags.value = houseType
    }
}

const onToggle = async (item) => {
    const res = await tagsApi.update(item.id, {
        is_active: !item.is_active
    })
    if (res && res.code === 0) {
        message.success('修改成功')
        tagsStore.getTags()
        fetchTags()
    }
}

const handleCreate = async () => {
    let { label } = formState.value
    label = label.trim()
    if (!label) {
        message.warning('请输入标签名称')
        return
    }
    const res = await tagsApi.create({
        label,
        type: formState.value.type
    })
    if (res && res.code === 0) {
        message.success('创建成功')
        isModalOpen.value = false
        fetchTags()
        tagsStore.getTags()
    }
}

onMounted(async () => {
    if (userStore.user) {
        editable.value = userStore.user.isAdmin
    }
    
    // 监听变化
    userStore.$subscribe((_, state) => {
        if (state.user) {
            editable.value = state.user.isAdmin
        }
    })
    fetchTags()
})
</script>

<template>
    <a-modal v-model:open="isOpen" :title="title" :width="700" :mask-closable="false" ok-text="保存" cancel-text="取消"
        @ok="onSubmit" @close="close">
        <div class="mt-[24px]">
            <div v-if="action === 'create' && payload && payload.key === 'vrs'">
                <div class="mb-[4px] font-medium">VR链接</div>
                <a-input v-model:value="extra" placeholder="请输入VR链接" />
                <div class="mb-[4px] font-medium mt-[12px]">VR封面</div>
            </div>
            
            <Uploader v-model:file-list="list" name="file" list-type="picture-card" :accept="accept" :max-count="maxCount" multiple
                :show-upload-list="true" />
        </div>
    </a-modal>
</template>
<script setup>
import { ref, computed } from 'vue';
import { message } from 'ant-design-vue';
import Uploader from '@/components/Uploader.vue';
import { housesApi } from '@/services';

const props = defineProps({
    title: {
        type: String,
        default: '上传图片'
    },
    accept: {
        type: String,
        default: 'image/*, video/*'
    },
    open: Boolean,
    maxCount: {
        type: Number,
        default: 100
    },
    action: {
        type: String,
        default: 'create'
    },
    payload: Object
})
const list = ref([])
const extra = ref('')

const emit = defineEmits(['update:open', 'update'])

const isOpen = computed({
    get: () => props.open,
    set: (val) => emit('update:open', val)
})

const close = () => {
    emit('update:open', false)
    list.value = []
    extra.value = ''
}

const onSubmit = async () => {
    const action = props.action
    const { key, id, url } = props.payload
    let values = list.value.map((item) => item.url || item.response.data.url)
    let res = null
    if (action === 'updateCover') {
        res = await housesApi.attachments.cover(id, {
           key,
           url,
           cover: values[0] 
        })
    } else {
        if (key === 'vrs') {
            if (!extra.value || !/^https?:\/\//.test(extra.value)) {
                message.error('请输入正确的VR链接')
                return
            }
            if (values.length) {
                values = values.map((item) => ({
                    url: extra.value,
                    cover: item
                }))
            } else {
                values = [{
                    url: extra.value,
                    cover: ''
                }]
            }
        } else if (key === 'videos') {
            values = values.map((item) => ({
                url: item,
                cover: ''
            }))
        }
        res = await housesApi.attachments.append(id, {
            key,
            values
        })
    }
    if (res && res.code === 0) {
        message.success('保存成功')
        emit('update')
        close()
    } else {
        message.error(res?.msg || '保存失败')
    }
};
</script>
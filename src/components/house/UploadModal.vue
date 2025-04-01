<template>
    <a-modal v-model:open="isOpen" :title="title" :width="700" :mask-closable="false" ok-text="保存" cancel-text="取消"
        @ok="onSubmit" @close="close">
        <div class="mt-[24px]">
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
    payload: Object
})
const list = ref([])

const emit = defineEmits(['update:open', 'update'])

const isOpen = computed({
    get: () => props.open,
    set: (val) => emit('update:open', val)
})

const close = () => {
    emit('update:open', false)
    list.value = []
}

const onSubmit = async () => {
    const { key, id } = props.payload
    const res = await housesApi.attachments.append(id, {
        key,
        values: list.value.map((item) => item.response.data.url)
    })
    if (res && res.code === 0) {
        message.success('保存成功')
        emit('update')
        close()
    } else {
        message.error(res?.msg || '保存失败')
    }
};
</script>
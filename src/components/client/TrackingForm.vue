<template>
    <a-modal v-model:open="isOpen" title="写跟进" :width="500" :mask-closable="false" ok-text="保存" cancel-text="取消"
        @ok="onSubmit" @close="close">
        <a-form :model="formState" :rules="rules" layout="vertical" autocomplete="off" ref="formRef">
            <a-row :gutter="16" class="mt-[24px]">
                <a-col :span="8">
                    <a-form-item label="跟进目的" name="label">
                        <a-select style="width: 250px" v-model:value="formState.label" :options="clientTrackingConst.options" placeholder="请选择跟进目的" />
                    </a-form-item>
                </a-col>
            </a-row>
            <a-row :gutter="16">
                <a-col :span="24">
                    <a-form-item label="跟进内容" name="content">
                        <!-- <a-textarea v-model:value="formState.content" :autoSize="{ minRows: 2, maxRows: 6 }"
                            placeholder="请输入修改理由" /> -->
                        <MentionInput v-model:value="formState.content" rows="3" placeholder="请输入修改理由，试试@功能" />
                    </a-form-item>
                </a-col>
            </a-row>
            <a-row :gutter="16">
                <a-col :span="24">
                    <a-form-item label="附件" name="files">
                        <Uploader v-model:file-list="formState.files" name="file" list-type="picture-card" accept="image/*"
                        :max-count="9" :show-upload-list="true"></Uploader>
                    </a-form-item>
                </a-col>
            </a-row>
        </a-form>
    </a-modal>
</template>
<script setup>
import { ref, computed, reactive } from 'vue';
import { message } from 'ant-design-vue';
import Loading from '@/components/loading';
import { clientsApi } from '@/services';
import { clientTrackingConst } from '@/constants/form';
import Uploader from "@/components/Uploader.vue";
import MentionInput from '@/components/MentionInput.vue';

const props = defineProps({
    open: Boolean,
    id: String,
    payload: Object
})

const formState = reactive({
    label: null,
    content: '',
    files: []
});

const emit = defineEmits(['update:open', 'update'])

const isOpen = computed({
    get: () => props.open,
    set: (val) => emit('update:open', val)
})

const close = () => {
    emit('update:open', false)
}

const formRef = ref(null);

const rules = {
    label: [
        {
            required: true,
            message: '',
        },
    ],
    content: [
        {
            required: true,
            message: '',
        },
    ]
};

const onSubmit = async () => {
    formRef.value.validate().then(async (values) => {
        const loading = Loading.show({
            text: '正在提交中...'
        })
        const res = await clientsApi.tracking.create({
            client_id: props.id,
            attachments: formState.files.map(item => item.url || item.response?.data.url),
            ...values
        })
        if (res && res.code === 0) {
            message.success('提交成功')
            emit('update')
            close()
        }
        loading.close()
    }).catch(() => { })
};
</script>
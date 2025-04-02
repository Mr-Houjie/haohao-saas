<template>
    <a-modal v-model:open="isOpen" title="修改客户状态" :width="500" :mask-closable="false" ok-text="保存" cancel-text="取消"
        @ok="onSubmit" @close="close">
        <a-form :model="formState" :rules="rules" layout="vertical" autocomplete="off" ref="formRef">
            <a-row :gutter="16" class="mt-[24px]">
                <a-col :span="8">
                    <a-form-item label="状态" name="status">
                        <a-select style="width: 250px;" v-model:value="formState.status" :options="houseStatusConst.options" placeholder="请选择状态" />
                    </a-form-item>
                </a-col>
            </a-row>
            <a-row :gutter="16">
                <a-col :span="24">
                    <a-form-item label="理由" name="content">
                        <a-textarea v-model:value="formState.content" :autoSize="{ minRows: 2, maxRows: 6 }"
                            placeholder="请输入修改理由" />
                    </a-form-item>
                </a-col>
            </a-row>
        </a-form>
    </a-modal>
</template>
<script setup>
import { ref, computed, reactive, watch} from 'vue';
import { message } from 'ant-design-vue';
import Loading from '@/components/loading';
import { housesApi } from '@/services';
import { houseStatusConst } from '@/constants/form'

const props = defineProps({
    open: Boolean,
    id: String,
    payload: Object
})

const formState = reactive({
    status: props.payload?.status || 0,
    content: ''
});

watch(() => props.payload?.status, (newVal) => {
    formState.status = newVal || 0
})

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
    status: [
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
        const label = houseStatusConst.get(values.status).label
        const res = await housesApi.update(props.id, {
            ...values,
            label: `转${label}`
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
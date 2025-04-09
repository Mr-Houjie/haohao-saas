<template>
    <a-modal v-model:open="isOpen" title="修改房源价格" :width="500" :mask-closable="false" ok-text="保存" cancel-text="取消"
        @ok="onSubmit" @close="close">
        <a-form :model="formState" layout="vertical" autocomplete="off" ref="formRef">
            <a-row :gutter="16" class="mt-[24px]">
                <a-col :span="24">
                    <a-form-item label="售价" name="price">
                        <a-input-number v-model:value="formState.price" style="width:100%;" placeholder="请输入售价" addonAfter="万" />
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

const props = defineProps({
    open: Boolean,
    id: String,
    payload: Object
})

const formState = reactive({
    price: props.payload?.price
});

watch(() => props.payload?.price, (newVal) => {
    formState.price = newVal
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

const onSubmit = async () => {
    formRef.value.validate().then(async (values) => {
        const loading = Loading.show({
            text: '正在提交中...'
        })
        const res = await housesApi.update(props.id, values)
        if (res && res.code === 0) {
            message.success('修改成功')
            emit('update')
            close()
        }
        loading.close()
    }).catch(() => { })
};
</script>
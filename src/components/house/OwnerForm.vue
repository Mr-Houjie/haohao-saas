<template>
    <a-modal v-model:open="isOpen" title="修改出售方" :width="500" :mask-closable="false" ok-text="保存" cancel-text="取消"
        @ok="onSubmit" @close="close">
        <a-form :model="formState" layout="vertical" autocomplete="off" ref="formRef">
            <a-row :gutter="16" class="mt-[24px]">
                <a-col :span="24">
                    <a-form-item label="出售方" name="owner_id">
                        <UserPicker placeholder="请选择出售方" v-model="formState.owner_id" :default-user="formState.owner" />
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
import UserPicker from '@/components/UserPicker.vue';

const props = defineProps({
    open: Boolean,
    id: String,
    payload: Object
})

const formState = reactive({
    owner_id: props.payload && props.payload.owner ? props.payload.owner.id : null,
    owner: props.payload?.owner
});

watch(() => props.payload?.owner, (owner) => {
    formState.owner_id = owner?.id
    formState.owner = owner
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
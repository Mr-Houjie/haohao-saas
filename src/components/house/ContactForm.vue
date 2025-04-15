<template>
    <a-modal
        v-model:open="isOpen"
        :title="payload?.id ? '编辑联系人' : '新增联系人'"
        :width="700"
        :mask-closable="false" 
        ok-text="保存" cancel-text="取消"
        @ok="onSubmit"
        @close="close"
    >
        <a-form :model="formState" :rules="rules" layout="vertical" autocomplete="off" ref="formRef">
            <a-row :gutter="16">
                <a-col :span="6">
                    <a-form-item label="姓名" name="name" :rules="{ required: true, message: '' }">
                        <a-input v-model:value="formState.name" placeholder="请输入姓名"  />
                    </a-form-item>
                </a-col>
                <a-col :span="6">
                    <a-form-item label="电话" name="phone" :rules="{ required: true, message: '' }">
                        <a-input v-model:value="formState.phone" placeholder="请输入电话" />
                    </a-form-item>
                </a-col>
                <a-col :span="6">
                    <a-form-item label="微信" name="weixin">
                        <a-input v-model:value="formState.weixin" placeholder="请输入微信" />
                    </a-form-item>
                </a-col>
                <a-col :span="6">
                    <a-form-item label="性别" name="gender">
                        <a-select v-model:value="formState.gender" :options="genderConst.options" placeholder="请选择性别" allowClear>
                        </a-select>
                    </a-form-item>
                </a-col>
            </a-row>
            <a-row :gutter="16">
                <a-col :span="24">
                    <a-form-item label="备注" name="remark">
                        <a-textarea v-model:value="formState.remark" :autoSize="{ minRows: 2, maxRows: 5 }"
                            placeholder="请输入业主/联系人相关备注内容" />
                    </a-form-item>
                </a-col>
            </a-row>
        </a-form>
    </a-modal>
</template>
<script setup>
import { ref, computed, watch } from 'vue';
import { message } from 'ant-design-vue';
import { housesApi } from '@/services';
import Loading from '@/components/loading';
import { genderConst } from '@/constants/form';

const props = defineProps({
    open: Boolean,
    id: String,
    payload: {
        type: Object,
        default: () => ({})
    }
})

const formState = ref(props.payload);

watch(() => props.payload, (newVal) => {
    formState.value = newVal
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
    formRef.value.validate().then(async () => {
        const loading = Loading.show({
            text: '正在提交中...'
        })
        let res = null
        if (formState.value.id) {
            res = await housesApi.contacts.update(formState.value.id, formState.value)
        } else {
            res = await housesApi.contacts.create({
                ...formState.value,
                house_id: props.id
            })
        }
        if (res && res.code === 0) {
            message.success('提交成功')
            emit('update')
            close()
        }
        loading.close()
    }).catch(() => { })
};
</script>
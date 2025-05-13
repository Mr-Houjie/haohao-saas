<template>
    <a-modal v-model:open="isOpen" :title="titleMaps[payload?.mode]" :width="560" :mask-closable="false"
        :ok-text="payload?.mode === 'audit' ? '通过审核' : '确定'"
        cancel-text="取消" @ok="onSubmit" @close="close">
        <template v-if="payload.mode === 'create'">
            <a-form :model="formState" autocomplete="off" ref="formRef" layout="vertical">
                <a-row :gutter="16" class="mt-[32px]">
                    <a-col :span="24">
                        <a-form-item label="实堪证明" name="proof_files" :rules="{ required: true, message: '' }">
                            <Uploader v-model:file-list="formState.proof_files" name="file" list-type="picture-card"
                                accept="image/*" :show-upload-list="true" />
                        </a-form-item>
                    </a-col>
                </a-row>
                <a-row :gutter="16">
                    <a-col :span="24">
                        <a-form-item label="实堪备注" name="remark">
                            <a-textarea v-model:value="formState.remark" :autoSize="{ minRows: 2, maxRows: 6 }"
                                placeholder="请输入备注信息" />
                        </a-form-item>
                    </a-col>
                </a-row>
            </a-form>
        </template>
        <template v-if="payload.mode === 'audit'">
            <div class="p-[12px] bg-gray-100 my-[12px] rounded">
                <div class="flex gap-x-[24px]">
                    <div class="text-gray-500 min-w-[80px]">实堪方</div>
                    <div class="text-black flex items-center gap-x-[6px]">
                       <User :user="payload.data.user" :avatar-style="{width: '24px', height: '24px'}" />
                    </div>
                </div>
                <div class="flex gap-x-[24px] mt-[24px]" v-if="payload.data.proof_files.length">
                    <div class="text-gray-500 min-w-[80px]">实堪证明</div>
                    <div class="flex flex-wrap gap-[6px]">
                        <div class="border w-[76px] h-[76px] border-gray-100 rounded overflow-hidden"
                            v-for="(item, index) in payload.data.proof_files" :key="index">
                            <a-image :width="76" :height="76" class="object-cover" :src="item" />
                        </div>
                    </div>
                </div>
                <div class="flex gap-x-[24px] mt-[24px]" v-if="payload.data.remark">
                    <div class="text-gray-500 min-w-[80px]">实堪备注</div>
                    <div class="text-black">{{ payload.data.remark }}</div>
                </div>
            </div>
        </template>
    </a-modal>
</template>
<script setup>
import { ref, computed } from 'vue';
import { message } from 'ant-design-vue';
import Loading from '@/components/loading';
import { housesApi } from '@/services';
import Uploader from "@/components/Uploader.vue";

const props = defineProps({
    open: Boolean,
    id: String,
    inspectionId: String,
    payload: Object
})

const titleMaps = {
    create: '实堪方',
    audit: '实堪方审核'
}

const formState = ref({
    remark: '',
    proof_files: []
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

const onAudit = async () => {
    const res = await housesApi.inspection.audit(props.inspectionId)
    if (res && res.code === 0) {
        message.success('审核成功')
        emit('update')
        close()
    }
}

const onSubmit = async () => {
    if (props.payload.mode === 'audit') {
        onAudit()
        return
    }
    formRef.value.validate().then(async (values) => {
        const payload = {
            ...values
        }
        payload.proof_files = payload.proof_files.map(item => item.url).filter(item => !!item)
        if (!payload.proof_files.length) {
            message.error('请上传实堪证明')
            return
        }
        payload.house_id = props.id
        const loading = Loading.show({
            text: '正在提交中...'
        })
        const res = await housesApi.inspection.create(payload)
        if (res && res.code === 0) {
            message.success('提交成功')
            emit('update')
            close()
        }
        loading.close()
    }).catch(() => { })
};
</script>
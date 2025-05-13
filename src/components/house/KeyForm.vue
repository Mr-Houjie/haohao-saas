<template>
    <a-modal v-model:open="isOpen" :title="titleMaps[mode]" :width="560" :mask-closable="false"
        :ok-text="mode === 'audit' ? '审核通过' : '确定'" cancel-text="取消"
        @ok="onSubmit" @close="close">
        <template v-if="isLoading">
            <div class="min-h-[300px] flex items-center justify-center">
                <span class="text-[16px] text-gray-300">加载中......</span>
            </div>
        </template>
        <template v-if="(mode === 'view' || mode === 'audit') && isLoading === false">
            <div class="flex flex-col gap-y-[18px] text-[15px] my-[18px] py-[24px] pl-[32px] bg-gray-100 rounded">
                <div class="flex gap-x-[24px]">
                    <div class="text-gray-500 min-w-[80px]">钥匙类型</div>
                    <div class="text-black">{{ keyTypeConst.get(formState.type)?.label }}</div>
                </div>
                <div class="flex gap-x-[24px]" v-if="formState.type === 1">
                    <div class="text-gray-500 min-w-[80px]">钥匙编号</div>
                    <div class="text-black">{{ formState.no || '-' }}</div>
                </div>
                <div class="flex gap-x-[24px]" v-if="formState.type === 1">
                    <div class="text-gray-500 min-w-[80px]">钥匙数量</div>
                    <div class="text-black">{{ formState.quantity }}把</div>
                </div>
                <div class="flex gap-x-[24px]" v-if="formState.type === 2">
                    <div class="text-gray-500 min-w-[80px]">钥匙密码</div>
                    <div class="text-black">{{ formState.pwd }}</div>
                </div>
                <div class="flex gap-x-[24px]">
                    <div class="text-gray-500 min-w-[80px]">钥匙方</div>
                    <div class="text-black flex items-center gap-x-[6px]">
                       <User :user="formState.user" :avatar-style="{width: '24px', height: '24px'}" />
                    </div>
                </div>
                <div class="flex gap-x-[24px]" v-if="formState.attachments.length">
                    <div class="text-gray-500 min-w-[80px]">附件</div>
                    <div class="flex flex-wrap gap-[6px]">
                        <div class="border w-[76px] h-[76px] border-gray-100 rounded overflow-hidden" v-for="(item, index) in formState.attachments" :key="index">
                            <a-image :width="76" :height="76" class="object-cover" :src="item.url" />
                        </div>
                    </div>
                </div>
                <div class="flex gap-x-[24px]" v-if="formState.remark">
                    <div class="text-gray-500 min-w-[80px]">备注</div>
                    <div class="text-black">{{ formState.remark }}</div>
                </div>
            </div>
        </template>
        <template v-if="(mode === 'create' || mode === 'edit') && isLoading === false">
            <a-form :model="formState" autocomplete="off" :label-col="{ style: { minWidth: '80px', marginRight: '10px' } }" ref="formRef">
                <a-row :gutter="16" class="mt-[24px]">
                    <a-col :span="16">
                        <a-form-item label="钥匙类型" name="type">
                            <a-radio-group v-model:value="formState.type" :options="keyTypeConst.options" />
                        </a-form-item>
                    </a-col>
                </a-row>
                <template v-if="formState.type === 1">
                    <a-row :gutter="16">
                        <a-col :span="24">
                            <a-form-item label="钥匙编号" name="no">
                                <a-input v-model:value="formState.no" />
                            </a-form-item>
                        </a-col>
                    </a-row>
                    <a-row :gutter="16">
                        <a-col :span="24">
                            <a-form-item label="钥匙数量" name="quantity" :rules="{ required: true, message: '' }">
                                <a-input-number style="width:100%;" v-model:value="formState.quantity" addonAfter="把" :min="1" />
                            </a-form-item>
                        </a-col>
                    </a-row>
                </template>

                <template v-if="formState.type === 2">
                    <a-row :gutter="16">
                        <a-col :span="24">
                            <a-form-item label="钥匙密码" name="pwd" :rules="{ required: true, message: '' }">
                                <a-input-password style="width:100%;" v-model:value="formState.pwd" />
                            </a-form-item>
                        </a-col>
                    </a-row>
                    <a-row :gutter="16">
                        <a-col :span="24">
                            <a-form-item label="确认密码" name="repwd" :rules="{ required: true, message: '' }">
                                <a-input-password style="width:100%;" v-model:value="formState.repwd" />
                            </a-form-item>
                        </a-col>
                    </a-row>
                </template>
                
                <a-row :gutter="16">
                    <a-col :span="24">
                        <a-form-item label="钥匙方" name="user_id" :rules="{ required: true, message: '' }">
                            <UserPicker placeholder="请选择钥匙方" v-model="formState.user_id" :default-user="formState.user" />
                        </a-form-item>
                    </a-col>
                </a-row>
                <a-row :gutter="16">
                    <a-col :span="24">
                        <a-form-item label="附件" name="attachments">
                            <Uploader v-model:file-list="formState.attachments" name="file" list-type="picture-card" accept="image/*" :show-upload-list="true" />
                        </a-form-item>
                    </a-col>
                </a-row>
                <a-row :gutter="16">
                    <a-col :span="24">
                        <a-form-item label="备注" name="remark">
                            <a-textarea v-model:value="formState.remark" :autoSize="{ minRows: 2, maxRows: 6 }"
                                placeholder="请输入备注信息" />
                        </a-form-item>
                    </a-col>
                </a-row>
            </a-form>
        </template>
    </a-modal>
</template>
<script setup>
import { ref, computed, watch} from 'vue';
import { message } from 'ant-design-vue';
import Loading from '@/components/loading';
import { housesApi } from '@/services';
import UserPicker from '@/components/UserPicker.vue';
import Uploader from "@/components/Uploader.vue";
import { keyTypeConst } from '@/constants/form'

const props = defineProps({
    open: Boolean,
    id: String,
    keyId: String,
    mode: String
})

const titleMaps = {
    create: '添加钥匙',
    edit: '编辑钥匙',
    view: '钥匙信息',
    audit: '审核钥匙信息'
}

const formState = ref({
    type: 1,
    no: '',
    quantity: 1,
    pwd: '',
    remark: '',
    attachments: []
});

const isLoading = ref(null);

const fetchData = async () => {
    isLoading.value = true;
    const res = await housesApi.key.get(props.keyId)
    if (res && res.code === 0) {
        formState.value = {
            ...res.data,
            repwd: res.data.pwd,
            attachments: res.data.attachments.map(item => ({
                uid: item,
                name: item,
                status: 'done',
                url: item
            })),
            user_id: res.data.user?.id
        }
    }
    isLoading.value = false;
}

watch(() => props.open, (open) => {
    if (open && props.keyId) {
        fetchData()
    } else {
        isLoading.value = false
    }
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

const onAudit = async () => {
    const res = await housesApi.key.audit(props.keyId)
    if (res && res.code === 0) {
        message.success('审核成功')
        emit('update')
        close()
    }
}

const onSubmit = async () => {
    if (props.mode === 'audit') {
        onAudit()
        return
    }
    formRef.value.validate().then(async (values) => {
        const payload = {
            ...values
        }
        payload.attachments = payload.attachments.map(item => item.url)
        payload.house_id = props.id
        if (values.pwd !== values.repwd) {
            message.error('密码不一致')
            return
        }
        const loading = Loading.show({
            text: '正在提交中...'
        })
        let res = null
        if (props.keyId) {
            res = await housesApi.key.update(props.keyId, payload)
        } else {
            res = await housesApi.key.create(payload)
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
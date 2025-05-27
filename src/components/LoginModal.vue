<template>
    <a-modal v-model:open="isOpen" title="账号登录" :width="420" :mask-closable="false" :footer="null" @close="close"
        @cancel="close">
        <div>
            <div class="flex flex-1 items-center w-full mt-[30px]">
                <div class="w-full">
                    <a-form ref="loginForm" :model="loginFormState" layout="vertical" :hide-required-mark="true">
                        <a-form-item label="企业码" name="orgid" :rules="[{ required: true, message: '请输入企业码' }]">
                            <a-input size="middle" v-model:value="loginFormState.orgid" />
                        </a-form-item>

                        <a-form-item label="账号" name="userid" :rules="[{ required: true, message: '请输入账号' }]">
                            <a-input v-model:value="loginFormState.userid" autocomplete="username"
                                placeholder="用户名/姓名/电话" />
                        </a-form-item>

                        <a-form-item label="密码" name="password" :rules="[{ required: true, message: '请输入密码' }]">
                            <a-input-password autocomplete="current-password" v-model:value="loginFormState.password"
                                @pressEnter="onLogin" />
                        </a-form-item>
                        <div class="w-full bg-[var(--color-primary)] text-center text-white py-[10px] pb-[10px] rounded-lg cursor-pointer font-bold mt-[50px]"
                            @click="onLogin">
                            登录
                        </div>
                    </a-form>
                </div>
            </div>
        </div>
    </a-modal>
</template>
<script setup>
import { computed, reactive, ref } from 'vue';
import { message } from 'ant-design-vue';
import { accountApi } from "@/services";
import { authedUsersStorage } from '@/utils/storage'
import Loading from '@/components/loading'

const props = defineProps({
    open: Boolean,
    value: String
})
const loginForm = ref(null);
const loginFormState = reactive({
    userid: "",
    password: "",
    orgid: "",
    orgname: ""
});

const emit = defineEmits(['update:open', 'update'])

const isOpen = computed({
    get: () => props.open,
    set: (val) => emit('update:open', val)
})

const close = () => {
    emit('update:open', false)
    emit('update')
}

const onLogin = async () => {
    loginForm.value
    .validate()
    .then(async (values) => {
        const loading = Loading.show({
            text: '正在登录中...'
        })
        const res = await accountApi.login(values, 'modal');
        if (res && res.code === 0) {
            message.success('添加账号成功');
            authedUsersStorage.set(res.data)
            close()
        }
        loading.close()
    })
}
</script>
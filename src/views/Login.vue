<template>
  <div class="relative w-full h-full">
    <img src="https://cdn.amillion.cn/saas/assets/bg.png" class="absolute h-full w-full object-cover bottom-0 left-0" />
    <div
      class="absolute top-[30px] right-[40px] bottom-[30px] bg-white pt-[30px] pr-[70px] pl-[70px] pb-[30px] min-w-[425px] overflow-auto">
      <img src="https://cdn.amillion.cn/saas/assets/logo.png" class="w-[93px] h-[30px] mb-[32px]" />

      <div>
        <div class="text-[34px] font-bold text-black">
          <div>欢迎登录</div>
          <div>SaaS后台管理系统</div>
        </div>
        <div class="flex flex-1 items-center w-full mt-[30px]">
          <div class="w-full">
            <a-form ref="loginForm" :model="loginFormState" layout="vertical" :hide-required-mark="true">
              <a-form-item label="企业码" name="orgid" :rules="[{ required: true, message: '请输入企业码' }]">
                <a-input v-model:value="loginFormState.orgid" />
              </a-form-item>

              <a-form-item label="账号" name="userid" :rules="[{ required: true, message: '请输入账号' }]">
                <a-input v-model:value="loginFormState.userid" autocomplete="username" placeholder="用户名/姓名/电话" />
              </a-form-item>

              <a-form-item label="密码" name="password" :rules="[{ required: true, message: '请输入密码' }]">
                <a-input-password autocomplete="current-password" v-model:value="loginFormState.password"
                  @pressEnter="onLogin" />
              </a-form-item>
              <div class="flex gap-[8px]">
                <div
                  class="bg-green-600/85 flex items-center justify-center w-[60px] text-[var(--color-primary)] rounded-lg cursor-pointer hover:bg-green-600"
                  @click="onWechatLogin">
                  <img src="https://cdn.amillion.cn/saas/icon-wechat.png" class="w-[26px] h-[26px]" />
                </div>
                <div
                  class="w-full bg-[var(--color-primary)] text-center text-white py-[10px] pb-[10px] rounded-lg cursor-pointer font-bold"
                  @click="onLogin">
                  登录
                </div>
              </div>
            </a-form>
            <!-- <div class="text-[14px] text-black pt-2">
              没有账号?
              <span class="text-[var(--color-primary)] underline cursor-pointer" @click="showRegisterModal">立即注册</span>
            </div> -->
          </div>
        </div>
      </div>
      <img src="https://cdn.amillion.cn/saas/assets/footer.png" class="w-[120px] h-[40px] absolute bottom-[30px] left-1/2 ml-[-60px] z-[0]" />
    </div>
  </div>
  <a-modal v-model:open="registerModalVisible" :footer="null" @close="closeRegisterModal" :width="450" :centered="true">
    <div class="px-[12px] pb-[12px]">
      <div class="text-[34px] font-bold text-black">
        <div>欢迎注册</div>
      </div>
      <div class="flex flex-1 items-center w-full mt-[12px]">
        <div class="w-full">
          <a-form ref="registerForm" :model="registerFormState" layout="vertical"
            :label-col="{ style: { width: '80px' } }" :hide-required-mark="true">
            <a-form-item label="企业名称" name="orgname" :rules="[{ required: true, message: '请输入你的组织名称' }]">
              <a-input size="large" v-model:value="registerFormState.orgname" />
            </a-form-item>
            <a-form-item label="用户名" name="username" :rules="[
              { required: true, message: '请输入用户名' },
              { pattern: /^[a-zA-Z0-9_]+$/, message: '用户名只能包含字母、数字和下划线' }
            ]">
              <a-input v-model:value="registerFormState.username" autocomplete="username" />
            </a-form-item>
            <a-form-item label="姓名" name="name" :rules="[{ required: true, message: '请输入您的真实姓名' }]">
              <a-input v-model:value="registerFormState.name" autocomplete="name" />
            </a-form-item>
            <a-form-item label="密码" name="password" :rules="[{ required: true, message: '请输入密码' }]">
              <a-input-password autocomplete="new-password" v-model:value="registerFormState.password" />
            </a-form-item>
            <a-form-item label="确认密码" name="confirm_password" :rules="[
              { required: true, message: '请输入确认密码' },
              { validator: validateconfirmPassword },
            ]" @pressEnter="onRegister">
              <a-input-password v-model:value="registerFormState.confirm_password" autocomplete="new-password" />
            </a-form-item>
            <div
              class="w-full mt-[32px] bg-[var(--color-primary)] text-center text-white py-[10px] pb-[10px] rounded-lg cursor-pointer font-bold"
              @click="onRegister">
              立即注册
            </div>
          </a-form>
        </div>
      </div>
    </div>
  </a-modal>
  <a-modal v-model:open="wechatLoginModalVisible" title="微信登录" :footer="null" @cancel="closeWechatLoginModal" :maskClosable="false" :keyboard="false" :width="360" :centered="true">
    <div class="w-[240px] h-[240px] my-[30px] mx-auto relative">
      <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" v-if="wechatLoginModalData.loading">
        <a-spin></a-spin>
      </div>
      <img :src="wechatLoginModalData.qrcode" class="w-full h-full" v-else />
    </div>
    <div class="text-center text-[16px] font-bold min-h-[26px]">{{ wechatLoginStatusText }}</div>
    <div class="text-center text-[15px] mt-[12px]">请使用微信扫码登录</div>
  </a-modal>
</template>

<script setup>
import { useRouter, useRoute } from "vue-router";
import { reactive, ref, onMounted } from "vue";
import { accountApi, wechatApi } from "@/services";
import { message, Modal } from "ant-design-vue";
import { organizationStorage, authedUsersStorage, authStorage } from "@/utils/storage";
import Loading from '@/components/loading'

const loginFormState = reactive({
  userid: "",
  password: "",
  orgid: "",
  orgname: ""
});

const registerFormState = reactive({
  orgname: "",
  username: "",
  name: "",
  password: "",
  confirm_password: "",
});

const route = useRoute()

onMounted(() => {
  const { orgid } = route.query
  const org = organizationStorage.get()
  if (org) {
    loginFormState.orgid = org.id
    loginFormState.orgname = org.name
  } else {
    loginFormState.orgid = orgid
  }
})

const registerModalVisible = ref(false);
const loginForm = ref(null);
const router = useRouter();
const onLogin = async () => {
  loginForm.value
    .validate()
    .then(async (values) => {
      const loading = Loading.show({
        text: '正在登录中...'
      })
      const res = await accountApi.login(values);
      if (res && res.code === 0) {
        message.success('登录成功');
        const { user } = res.data
        organizationStorage.set(user.org_info)
        authedUsersStorage.set(res.data)
        // 去完善个人信息
        if (!user.avatar || !user.phone) {
          router.replace("/settings?setup=1");
          return
        }
        router.replace("/");
      }
      loading.close()
    }).catch(() => {});
};

const wechatLoginModalVisible = ref(false);
const wechatLoginModalData = ref({})
const wechatLoginCheckTimer = ref(null)
const wechatLoginStatusText = ref('')
const closeWechatLoginModal = () => {
  wechatLoginModalVisible.value = false;
  clearInterval(wechatLoginCheckTimer.value)
}

const statusTextMap = {
  'pending': '等待扫码...',
  'scanned': '已扫码',
  'canceled': '已取消登录',
  'confirm': '确认登录',
  'expired': '登录码已过期',
}

const fetchWechatLoginStatus = async (payload) => {
  const res = await wechatApi.loginStatus(payload)
  if (res && res.code === 0) {
    const { status, code, msg } = res.data
    if (code !== 1) {
      clearInterval(wechatLoginCheckTimer.value)
      closeWechatLoginModal()
      
      if (code !== 0) {
        Modal.error({
          title: '微信登录',
          content: msg
        })
      }
    }

    wechatLoginStatusText.value = statusTextMap[status]
    
    // 登录成功
    if (code === 0) {
      message.success('登录成功')
      closeWechatLoginModal()

      const { access, refresh, user } = res.data
      authStorage.save(access, refresh, user.id)
      organizationStorage.set(user.org_info)
      authedUsersStorage.set(res.data)

      if (!user.avatar || !user.phone) {
        router.replace("/settings?setup=1");
        return
      }
      router.replace("/");
    }
  }
}

const onWechatLogin = async () => {
  wechatLoginModalVisible.value = true;
  wechatLoginModalData.value = {
    loading: true
  }
  const res = await wechatApi.loginQrCode()
  if (res && res.code === 0) {
    wechatLoginModalData.value = {
      loading: false,
      qrcode: res.data.qrcode
    }
    wechatLoginCheckTimer.value && clearInterval(wechatLoginCheckTimer.value)
    // 轮询登录状态
    wechatLoginCheckTimer.value = setInterval(async () => {
      fetchWechatLoginStatus({
        ticket: res.data.ticket
      })
    }, 1500)
    return
  }

  wechatLoginModalData.value = {
    loading: false
  }
}

// const showRegisterModal = () => {
//   registerModalVisible.value = true;
// };
const closeRegisterModal = () => {
  registerModalVisible.value = false;
};
const registerForm = ref(null);
const onRegister = async () => {
  registerForm.value
    .validate()
    .then(async (values) => {
      const loading = Loading.show({
        text: '正在注册中...'
      })
      delete values.confirm_password;
      const res = await accountApi.signup(values);
      if (res && res.code === 0) {
        const { org_info } = res.data;
        message.success("注册成功, 请登录");
        organizationStorage.set(org_info);
        closeRegisterModal();
        router.go(0)
      }
      loading.close()
    }).catch(() => {});
};
const validateconfirmPassword = (rule, value) => {
  return new Promise((resolve, reject) => {
    if (value !== registerFormState.password) {
      reject("两次输入的密码不一致");
    } else {
      resolve();
    }
  });
};
</script>

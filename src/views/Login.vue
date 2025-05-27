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
                <a-input size="middle" v-model:value="loginFormState.orgid" />
              </a-form-item>

              <a-form-item label="账号" name="userid" :rules="[{ required: true, message: '请输入账号' }]">
                <a-input v-model:value="loginFormState.userid" autocomplete="username" placeholder="用户名/姓名/电话" />
              </a-form-item>

              <a-form-item label="密码" name="password" :rules="[{ required: true, message: '请输入密码' }]">
                <a-input-password autocomplete="current-password" v-model:value="loginFormState.password"
                  @pressEnter="onLogin" />
              </a-form-item>
              <div
                class="w-full bg-[var(--color-primary)] text-center text-white py-[10px] pb-[10px] rounded-lg cursor-pointer font-bold"
                @click="onLogin">
                登录
              </div>
            </a-form>
            <!-- <div class="text-[14px] text-black pt-2">
              没有账号?
              <span class="text-[var(--color-primary)] underline cursor-pointer" @click="showRegisterModal">立即注册</span>
            </div> -->
          </div>
        </div>
      </div>
      <img src="https://cdn.amillion.cn/saas/assets/footer.png" class="w-[120px] h-[40px] m-auto mt-[24px]" />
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
              <a-input v-model:value="registerFormState.orgname" />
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
</template>

<script setup>
import { useRouter, useRoute } from "vue-router";
import { reactive, ref, onMounted } from "vue";
import { accountApi } from "@/services";
import { message } from "ant-design-vue";
import { organizationStorage, authedUsersStorage } from "@/utils/storage";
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
        organizationStorage.set(res.data.user.org_info)
        authedUsersStorage.set(res.data)
        const { user } = res.data;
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

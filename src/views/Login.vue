<template>
  <!-- <div class="w-full h-full bg-white flex items-center">
    <div class="flex flex-1 h-full items-center">
      <img src="../assets/images/login.jpg" class="max-h-full max-w-full" alt="" />
    </div>
    <div class="flex flex-1 items-center">
      <div class="w-3/5">
        <h1 class="mb-15 text-3xl">登录</h1>
        <h5 class="!mb-[20px]">Enter your userid and password to sign in</h5>
        <a-form :model="formState" autocomplete="off" layout="vertical" @finish="onFinish" @finishFailed="onFinishFailed">
          <a-form-item label="组织" name="orgid"
            :rules="[{ required: true, message: 'Please input your username!' }]">
            <a-input v-model:value="formState.orgid" />
          </a-form-item>

          <a-form-item label="用户名" name="userid"
            :rules="[{ required: true, message: 'Please input your username!' }]">
            <a-input v-model:value="formState.userid" />
          </a-form-item>

          <a-form-item label="密码" name="password"
            :rules="[{ required: true, message: 'Please input your password!' }]">
            <a-input-password v-model:value="formState.password" />
          </a-form-item>

          <a-form-item>
            <a-button type="primary" html-type="submit">Submit</a-button>
          </a-form-item>
        </a-form>
        <p class="font-semibold text-muted">Don't have an account? <router-link to="/sign-in"
            class="font-bold text-dark">Sign Up</router-link></p>
      </div>
    </div>
  </div> -->
  <div class="relative w-full h-full">
    <img
      src="../assets/images/bg.png"
      class="absolute h-full w-full object-cover bottom-0 left-0"
    />
    <div
      class="absolute top-[4%] right-[6%] bottom-[4%] bg-white pt-[30px] pr-[70px] pl-[70px] pb-[30px]"
    >
      <img
        src="../assets/images/logo.png"
        class="w-[93px] h-[30px] mb-[32px]"
      />

      <div v-if="!showSignRef">
        <p class="text-[34px] font-bold text-[#000000]">
          <span class="block">欢迎登录</span>
          <span class="block">SaaS后台管理系统</span>
        </p>
        <div class="flex flex-1 items-center w-full mt-[30px]">
          <div class="w-full">
            <a-form
              ref="loginForm"
              :model="formState"
              autocomplete="off"
              layout="vertical"
            >
              <a-form-item
                label="组织"
                name="orgid"
                :rules="[{ required: true, message: '请输入你的组织!' }]"
              >
                <a-input v-model:value="formState.orgid" />
              </a-form-item>

              <a-form-item
                label="用户名"
                name="userid"
                :rules="[{ required: true, message: '请输入用户名!' }]"
              >
                <a-input v-model:value="formState.userid" />
              </a-form-item>

              <a-form-item
                label="密码"
                name="password"
                :rules="[{ required: true, message: '请输入密码!' }]"
              >
                <a-input-password v-model:value="formState.password" />
              </a-form-item>
              <p
                class="w-full bg-[#5667FC] text-center text-white py-[10px] pb-[10px] rounded-lg cursor-pointer"
                @click="onFinish"
              >
                登录
              </p>
            </a-form>
            <p class="text-[14px] text-[#000000] pt-2">
              没有账号?
              <span
                class="text-[#5667FC] cursor-pointer underline cursor-pointer"
                @click="showSign"
                >立即注册</span
              >
            </p>
          </div>
        </div>
      </div>

      <div v-else>
        <p class="text-[34px] font-bold text-[#000000]">
          <span class="block">欢迎注册</span>
          <span class="block">SaaS后台管理系统</span>
        </p>
        <div class="flex flex-1 items-center w-full mt-[30px]">
          <div class="w-full">
            <a-form
              ref="registerForm"
              :model="formState"
              autocomplete="off"
              layout="horizontal"
            >
              <a-form-item
                label="组织名称"
                name="orgname"
                :rules="[{ required: true, message: '请输入你的组织名称!' }]"
              >
                <a-input v-model:value="formState.orgname" />
              </a-form-item>

              <a-form-item
                label="用户名"
                name="username"
                :rules="[{ required: true, message: '请输入用户名!' }]"
              >
                <a-input v-model:value="formState.username" />
              </a-form-item>
              <a-form-item
                label="姓名"
                name="name"
                :rules="[{ required: true, message: '请输入您的真实姓名!' }]"
              >
                <a-input v-model:value="formState.name" />
              </a-form-item>

              <a-form-item
                label="密码"
                name="password"
                :rules="[{ required: true, message: '请输入密码!' }]"
              >
                <a-input-password v-model:value="formState.password" />
              </a-form-item>
              <a-form-item
                label="请确认密码"
                name="confirm_password"
                :rules="[
                  { required: true, message: '' },
                  { validator: validateconfirmPassword },
                ]"
              >
                <a-input-password v-model:value="formState.confirm_password" />
              </a-form-item>
              <p
                class="w-full bg-[#5667FC] text-center text-white py-[10px] pb-[10px] rounded-lg cursor-pointer"
                @click="register"
              >
                注册
              </p>
            </a-form>
          </div>
        </div>
      </div>
      <img
        src="../assets/images/logo2.png"
        alt=""
        class="w-[120px] h-[40px] absolute left-[50%] translate-x-[-50%] bottom-[10%]"
      />
    </div>
  </div>
</template>

<script setup>
import { useRouter } from "vue-router";
import { reactive, ref, onMounted } from "vue";
import { accountApi } from "@/services";
import { message } from "ant-design-vue";
import { getOverflowOptions } from "ant-design-vue/es/_util/placements";

const formState = reactive({
  userid: "",
  password: "",
  orgid: "",
  orgname: "",
  username: "",
  name: "",
  confirm_password: "",
});
const showSignRef = ref(false);
const loginForm = ref(null);
const router = useRouter();
const onFinish = async () => {
  //登录
  loginForm.value
    .validate() // 验证表单
    .then(async (values) => {
      console.log(values);
      const res = await accountApi.login(values);
      if (res && res.code === 0) {
        router.replace("/");
      }
    });
};

const showSign = () => {
  showSignRef.value = true;
};
const registerForm = ref(null);
const key = "updatable";
const register = async () => {
  //注册
  registerForm.value
    .validate() // 验证表单
    .then(async (values) => {
      console.log(values);
      delete values.confirm_password;
      const res = await accountApi.signup(values);
      if (res && res.code === 0) {
        const { org_info } = res.data;
        message.success({ content: "注册成功!", key, duration: 2 });
        setTimeout(() => {
          showSignRef.value = false;
          localStorage.setItem("orgid", org_info.id);
          formState.orgid = org_info.id;
          formState.password = ''
        }, 1000);
      }
    });
};
const validateconfirmPassword = (rule, value, callback) => {
  return new Promise((resolve, reject) => {
    if (value !== formState.password) {
      reject("两次输入的密码不一致！"); // 验证失败
    } else {
      resolve(); // 验证成功
    }
  });
};
onMounted(() => {
  const orgid = localStorage.getItem('orgid');
  if(localStorage.getItem('orgid')){
    formState.orgid = orgid;
  }
})
</script>

<style scoped></style>

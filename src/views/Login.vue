<template>
  <div class="w-full h-full bg-white flex items-center">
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
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { reactive } from 'vue';
import { accountApi } from '@/services'

const formState = reactive({
  userid: '',
  password: '',
  orgid: '',
});

const router = useRouter()
const onFinish = async values => {
  const res = await accountApi.login(values)
  if (res && res.code === 0) {
    router.replace('/')
  }
};
const onFinishFailed = errorInfo => {
  console.log('Failed:', errorInfo);
};
</script>

<style></style>
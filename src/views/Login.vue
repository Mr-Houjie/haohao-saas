<template>
  <div class="w-full h-full bg-white flex items-center">
    <div class="flex flex-1 h-full items-center">
      <img src="../assets/images/login.jpg" class="max-h-full max-w-full" alt="" />
    </div>
    <div class="flex flex-1 items-center">
      <div class="w-3/5">
        <h1 class="mb-15 text-3xl">Sign In</h1>
        <h5 class="!mb-[20px]">Enter your email and password to sign in</h5>
        <a-form :form="form" @submit="handleSubmit"
          :hideRequiredMark="true" layout="vertical">
          <a-form-item class="mb-10" label="Email" :colon="false">
            <a-input v-decorator="[
          'email',
          { rules: [{ required: true, message: 'Please input your email!' }] },
        ]" size="large" placeholder="Email" />
          </a-form-item>
          <a-form-item class="mb-5" label="Password" :colon="false">
            <a-input v-decorator="[
          'password',
          { rules: [{ required: true, message: 'Please input your password!' }] },
        ]" type="password" size="large" placeholder="Password" />
          </a-form-item>
          <a-form-item>
            <a-button type="primary" size="large" block html-type="submit">
              登陆
            </a-button>
          </a-form-item>
        </a-form>
        <p class="font-semibold text-muted">Don't have an account? <router-link to="/sign-in"
            class="font-bold text-dark">Sign Up</router-link></p>
      </div>
    </div>
  </div>
</template>

<script>
</script>

<style></style>
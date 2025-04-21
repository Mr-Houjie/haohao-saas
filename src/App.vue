<template>
  <a-config-provider :theme="theme" :locale="zhCN">
    <component :is="layout"></component>
  </a-config-provider>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import zhCN from 'ant-design-vue/es/locale/zh_CN';
import dayjs from 'dayjs';
import 'dayjs/locale/zh-cn';
dayjs.locale('zh-cn');

const theme = {
  "token": {
    "colorPrimary": "#333333",
    "colorInfo": "#333333",
    "colorPrimaryTextHover": "#404040",
    "colorPrimaryTextActive": "#0d0d0d",
    "colorPrimaryBg": "#e5e5e5"
  }
}

const route = useRoute()
const layout = computed(() => {
  return ('layout-' + (route.meta.layout || 'default')).toLocaleLowerCase()
})
</script>

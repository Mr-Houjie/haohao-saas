<template>
  <component :is="layout"></component>
</template>

<script setup>
  import { computed } from 'vue'
  import { useRoute } from 'vue-router'

  const route = useRoute()
  const layout = computed(() => {
    return ('layout-' + (route.meta.layout || 'default')).toLocaleLowerCase()
  })
</script>

<style lang="scss">

</style>
<template>
    <img class="object-cover" v-bind="$attrs" :src="props.src || DEFAULT_AVATAR_URL" />
</template>

<script setup>
import { DEFAULT_AVATAR_URL } from '@/config'

const props = defineProps({
    src: {
        type: String,
        default: ''
    }
})


</script>

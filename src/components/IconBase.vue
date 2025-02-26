<template>
    <svg xmlns="http://www.w3.org/2000/svg" :width="width" :height="height" viewBox="0 0 24 24" fill="none"
        :aria-labelledby="name" role="presentation">
        <g :fill="color">
            <component :is="Icons[componentName]" />
        </g>
    </svg>
</template>

<script setup>
import { computed } from 'vue'
import AllIcons from './icons'
const Icons = {
    ...AllIcons
}
const props = defineProps({
    name: {
        type: String,
        default: 'box'
    },
    width: {
        type: [Number, String],
        default: 18
    },
    height: {
        type: [Number, String],
        default: 18
    },
    color: {
        type: String,
        default: 'currentColor'
    }
})
const componentName = computed(() => {
    return `Icon${props.name.charAt(0).toUpperCase() + props.name.slice(1)}`
})
</script>
<style scoped>
svg {
    display: inline-block;
    vertical-align: baseline;
    margin-bottom: -2px;
}
</style>
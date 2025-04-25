<template>
    <a-popover title="" trigger="hover">
        <template #content>
            <div class="leading-none text-[12px] w-[150px] py-[12px] relative">
                <img class="absolute top- right-0 bottom-0 left-0 blur-[20px] opacity-20" :src="user.avatar" v-if="user.avatar" />
                <div class="relative">
                    <img class="object-cover rounded-full w-[100px] h-[100px] m-auto" :src="user.avatar || DEFAULT_AVATAR_URL" />
                    <div class="text-center mt-[18px]">
                        <div class="font-bold text-[18px]">{{ user.name }}</div>
                        <div class="text-[15px] mt-[12px] font-medium text-gray-600" v-if="user.phone">{{ user.phone }}</div>
                        <div class="text-[13px] mt-[12px] font-medium text-gray-400" v-else>无电话号码</div>
                    </div>
                </div>
            </div>
        </template>
        <div class="flex items-center whitespace-nowrap gap-x-[6px]" :style="rootStyle">
            <img class="object-cover rounded-full block w-[20px] h-[20px] max-w-none" :src="user.avatar || DEFAULT_AVATAR_URL" :style="avatarStyle" />
            <span class="cursor-default" v-if="showName">{{ user.name }}</span>
        </div>
    </a-popover>
</template>

<script setup>
import { DEFAULT_AVATAR_URL } from '@/config';
defineProps({
    user: {
        type: Object,
        default: () => ({})
    },
    rootStyle: {
        type: Object,
        default: () => ({})
    },
    avatarStyle: {
        type: Object,
        default: () => ({})
    },
    showName: {
        type: Boolean,
        default: true
    }
})
</script>

<style></style>
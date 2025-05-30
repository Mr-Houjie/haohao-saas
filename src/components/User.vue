<template>
    <a-popover title="" trigger="hover" :mouse-enter-delay="0.3">
        <template #content>
            <div class="leading-none text-[12px] w-[150px] relative">
                <!-- <img class="absolute top- right-0 bottom-0 left-0 blur-[20px] opacity-20" :src="user.avatar" v-if="user.avatar" /> -->
                <div>
                    <img class="object-cover rounded w-[150px] h-[150px] m-auto" :src="user.avatar || DEFAULT_AVATAR_URL" />
                    <div class="text-center mt-[12px] pb-[4px]">
                        <div class="font-bold text-[17px]">
                            {{ user.name }}
                            <span class="text-gray-500 font-normal" v-if="user.alias">({{ user.alias }})</span>
                        </div>
                        <div class="text-[15px] mt-[8px] font-medium text-gray-600" v-if="user.phone">{{ user.phone }}</div>
                        <div class="text-[13px] mt-[8px] font-medium text-gray-300" v-else>无电话号码</div>
                    </div>
                </div>
            </div>
        </template>
        <span v-if="type === '@'">
            <span class="cursor-default px-[3px] py-[1px] bg-purple-50 border border-purple-100 rounded-sm text-purple-500 whitespace-nowrap overflow-hidden text-ellipsis">@{{ user.name }}</span>
        </span>
        <div class="flex items-center whitespace-nowrap gap-x-[6px]" :style="rootStyle" v-else>
            <img class="object-cover shrink-0 rounded-full block w-[20px] h-[20px] max-w-none" :src="user.avatar || DEFAULT_AVATAR_URL" :style="avatarStyle" />
            <span class="cursor-default whitespace-nowrap overflow-hidden text-ellipsis" v-if="showName">
                {{ user.name }}
                <span class="opacity-65 font-normal" v-if="showAlias && user.alias">({{ user.alias }})</span>
            </span>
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
    },
    showAlias: {
        type: Boolean,
        default: false
    },
    type: {
        type: String,
        default: ''
    }
})
</script>

<style></style>
<template>
    <Transition name="fade">
        <div v-if="visible" class="relative" :style="{ zIndex }">
            <div 
                v-if="mask"
                class="fixed inset-0"
                :style="{ 
                    backgroundColor: background
                }"
            ></div>
            <div
                class="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center"
                :style="{marginLeft: offsetX + 'px'}"
            >
                <!-- 圆形加载器 -->
                <div v-if="type === 'circle'"
                    class="inline-block h-12 w-12 animate-spin rounded-full border-4 border-solid border-current border-opacity-25"
                    :style="{
                        borderTopColor: color,
                        borderRightColor: 'transparent',
                        borderBottomColor: color,
                        borderLeftColor: 'transparent'
                    }" role="status" aria-label="loading">
                </div>

                <!-- 脉冲加载器 -->
                <div v-else-if="type === 'pulse'" class="flex space-x-2">
                    <div class="h-3 w-3 animate-pulse rounded-full" :style="{ backgroundColor: color }"></div>
                    <div class="h-3 w-3 animate-pulse rounded-full animation-delay-200"
                        :style="{ backgroundColor: color }"></div>
                    <div class="h-3 w-3 animate-pulse rounded-full animation-delay-400"
                        :style="{ backgroundColor: color }"></div>
                </div>

                <!-- 点加载器 -->
                <div v-else-if="type === 'dot'" class="flex items-center justify-center space-x-1">
                    <div class="h-3 w-3 animate-bounce rounded-full"
                        :style="{ backgroundColor: color, animationDelay: '0ms' }"></div>
                    <div class="h-3 w-3 animate-bounce rounded-full"
                        :style="{ backgroundColor: color, animationDelay: '150ms' }"></div>
                    <div class="h-3 w-3 animate-bounce rounded-full"
                        :style="{ backgroundColor: color, animationDelay: '300ms' }"></div>
                </div>

                <!-- 旋转加载器 -->
                <div v-else-if="type === 'spin'" class="inline-block h-12 w-12 animate-spin" role="status">
                    <svg class="h-full w-full" viewBox="0 0 24 24" fill="none">
                        <circle class="opacity-25" cx="12" cy="12" r="10" :stroke="color" stroke-width="4"></circle>
                        <path class="opacity-75" :fill="color"
                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z">
                        </path>
                    </svg>
                </div>

                <!-- 加载文本 -->
                <div v-if="text" class="mt-2 text-normal font-bold" :style="{ color: textColor }">
                    {{ text }}
                </div>
            </div>
        </div>
    </Transition>
</template>

<script>
export default {
    name: 'VLoading',
    props: {
        visible: {
            type: Boolean,
            default: true
        },
        mask: {
            type: Boolean,
            default: true
        },
        fullscreen: {
            type: Boolean,
            default: true
        },
        text: {
            type: String,
            default: '努力加载中...'
        },
        background: {
            type: String,
            default: 'rgba(0, 0, 0, 0.35)'
        },
        color: {
            type: String,
            default: '#ffffff'
        },
        textColor: {
            type: String,
            default: '#ffffff'
        },
        customClass: {
            type: String,
            default: ''
        },
        type: {
            type: String,
            default: 'dot'
        },
        zIndex: {
            type: Number,
            default: 9999
        },
        offsetX: {
            type: Number,
            default: 0
        },
    }
}
</script>

<style>
/* 为动画延迟添加自定义类 */
.animation-delay-200 {
    animation-delay: 200ms;
}

.animation-delay-400 {
    animation-delay: 400ms;
}

/* 过渡动画 */
.fade-enter-active,
.fade-leave-active {
    transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
    opacity: 0;
}
</style>
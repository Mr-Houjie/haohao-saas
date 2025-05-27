<template>
    <div>
        <audio
            ref="audioElement"
            :src="src"
            preload="metadata"
            @timeupdate="onTimeUpdate"
            @loadedmetadata="onLoadedMetadata"
            @ended="onEnded"
            class="hidden"
        />
        <div class="flex select-none">
            <div class="relative flex justify-between items-center border w-[350px] h-[30px] rounded-full border-red-100 px-[10px] bg-red-50 cursor-pointer overflow-hidden bg-gradient-to-b from-red-50" @click="togglePlay">
                <div class="absolute top-0 left-0 bottom-0 bg-red-100" :style="{'width': progress + '%'}"></div>
                <span class="relative text-[18px] text-red-400 transition hover:scale-[1.05]" v-if="!isPlaying" @click.stop="togglePlay">
                    <PlayCircleFilled />
                </span>
                <span class="relative text-red-300" v-if="!isPlaying">
                    <IconBase width="20" height="20" name="voice" />
                </span>
                <Transition name="slide">
                    <span class="relative flex items-center text-[17px] text-red-400" v-if="isPlaying">
                        <img class="block w-[18px] h-[18px] transition hover:-translate-y-0.5" title="后退10秒" src="@/assets/images/backward-10s.png" @click.stop="backward" />
                        <PauseCircleFilled class="text-[22px] mx-[8px] transition hover:-translate-y-0.5" @click.stop="togglePlay" />
                        <img class="block w-[18px] h-[18px] transition hover:-translate-y-0.5" title="前进30秒" src="@/assets/images/forward-30s.png" @click.stop="forward" />
                    </span>
                </Transition>
                <span class="relative text-[12px] font-medium text-red-400">{{remainingTime}}''</span>
            </div>
            <div class="bg-gray-50 text-gray-500 text-[13px] font-medium rounded-full flex items-center px-[8px] ml-[8px] border border-gray-200 cursor-pointer hover:bg-gray-100">
                文
            </div>
        </div>
    </div>
</template>
  
<script setup>
import { ref, computed, onUnmounted } from 'vue';
import { PlayCircleFilled, PauseCircleFilled } from '@ant-design/icons-vue';

defineProps({
    src: {
        type: String,
        required: true
    }
});

const emit = defineEmits(['play', 'pause', 'ended', 'timeupdate'])

const audioElement = ref(null);
const isPlaying = ref(false);
const currentTime = ref(0);
const duration = ref(0);
const remainingTime = computed(() => {
    return parseInt(duration.value - currentTime.value) || 0;
});
const progress = computed(() => {
    return duration.value > 0 
        ? (currentTime.value / duration.value) * 100 
        : 0;
});

const togglePlay = () => {
    if (isPlaying.value) {
        audioElement.value.pause();
    } else {
        audioElement.value.play();
    }
    isPlaying.value = !isPlaying.value;
}

const forward = () => {
    if (audioElement.value) {
        audioElement.value.currentTime = Math.min(
            audioElement.value.currentTime + 30,
            duration.value
        );
    }
};

const backward = () => {
    if (audioElement.value) {
        audioElement.value.currentTime = Math.max(
            audioElement.value.currentTime - 10,
            0
        );
    }
};

// 音频事件处理函数
const onTimeUpdate = () => {
    if (audioElement.value) {
        currentTime.value = audioElement.value.currentTime;
        emit('timeupdate', currentTime.value);
    }
};
  
const onLoadedMetadata = () => {
    if (audioElement.value) {
        duration.value = audioElement.value.duration;
    }
};
  
const onEnded = () => {
    isPlaying.value = false;
    currentTime.value = 0;
    emit('ended');
};

onUnmounted(() => {
    if (audioElement.value && !audioElement.value.paused) {
        audioElement.value.pause();
    }
})

</script>

<style scoped>
.slide-enter-active {
  transition: transform 0.5s ease;
}

.slide-leave-active {
    display: none;
}


.slide-enter-from,
.slide-leave-to {
  transform: translateX(-100%);
}
</style>
  
  
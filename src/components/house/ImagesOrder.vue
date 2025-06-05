<template>
  <a-modal v-model:open="isOpen" title="调整照片顺序" :width="700" :mask-closable="false" ok-text="保存" cancel-text="取消"
    @ok="onSubmit" @close="close">
    <div class="flex flex-wrap gap-[16px] px-[12px] py-[24px] relative" v-if="sortableImages && sortableImages.length">
      <div
        class="relative cursor-move w-[144px] h-[102px] rounded"
        v-for="(item, index) in sortableImages"
        :key="index"
      >

        <div v-if="dropTargetIndex === index && draggedIndex !== -1"
          class="absolute -left-[10px] top-0 w-[4px] h-full bg-orange-500 z-100 rounded-full"></div>

        <div class="rounded outline outline-gray-100 overflow-hidden hover:outline-gray-200 w-full h-full"
          :class="{ 'opacity-50': draggedIndex === index }"
          draggable="true"
          @dragstart="onDragStart($event, index)"
          @dragover="onDragOver($event, index)"
          @dragenter="onDragEnter($event, index)" @drop="onDrop($event, index)"
          @dragend="onDragEnd"
        >
          <img class="block w-full h-full object-cover rounded pointer-events-none" :src="item.thumbnail || item.url" />
          <div
            class="absolute left-1/2 -translate-x-1/2 bottom-[3px] bg-black/45 rounded-full text-white text-[12px] leading-none flex justify-between items-center scale-[.9]">
            <span class="font-medium px-[6px] py-[2px] whitespace-nowrap">
              {{ item.label }}
            </span>
          </div>
        </div>

        <div
          v-if="(index === sortableImages.length - 1) && dropTargetIndex === sortableImages.length && draggedIndex !== -1"
          class="absolute -right-[10px] top-0 w-[4px] h-full bg-orange-500 z-100 rounded-full"></div>
      </div>
    </div>
  </a-modal>
</template>
<script setup>
import { ref, computed, watch } from 'vue';
import { message } from 'ant-design-vue';
import { housesApi } from '@/services';

const props = defineProps({
  id: String,
  open: Boolean,
  images: Array
})

// 拖拽相关状态
const sortableImages = ref([])
const draggedIndex = ref(-1)
const dropTargetIndex = ref(-1)

const emit = defineEmits(['update:open', 'update'])

const isOpen = computed({
  get: () => props.open,
  set: (val) => emit('update:open', val)
})

// 监听images变化，初始化可排序的图片数组
watch(() => props.images, (newImages) => {
  if (newImages && newImages.length) {
    sortableImages.value = [...newImages]
  }
}, { immediate: true })

// 拖拽开始
const onDragStart = (event, index) => {
  draggedIndex.value = index
  event.dataTransfer.effectAllowed = 'move'
}

// 拖拽经过
const onDragOver = (event, index) => {
  event.preventDefault()
  event.dataTransfer.dropEffect = 'move'

  const rect = event.currentTarget.getBoundingClientRect()
  const mouseX = event.clientX
  const elementCenterX = rect.left + rect.width / 2

  if (mouseX < elementCenterX) {
    dropTargetIndex.value = index
  } else {
    dropTargetIndex.value = index + 1
  }
}

const onDragEnter = (event) => {
  event.preventDefault()
}

const handleDropEnd = () => {
  const sourceIndex = draggedIndex.value
  let insertIndex = dropTargetIndex.value

  if (sourceIndex !== -1 && insertIndex !== -1 && sourceIndex !== insertIndex && sourceIndex !== insertIndex - 1) {
    // 执行数组重排序
    const newImages = [...sortableImages.value]
    const draggedItem = newImages[sourceIndex]

    // 移除拖拽的元素
    newImages.splice(sourceIndex, 1)

    // 调整插入位置（如果原位置在插入位置之前，插入位置需要减1）
    if (sourceIndex < insertIndex) {
      insertIndex--
    }

    // 在目标位置插入
    newImages.splice(insertIndex, 0, draggedItem)

    sortableImages.value = newImages
  }

  // 重置状态
  draggedIndex.value = -1
  dropTargetIndex.value = -1
}

// 放置
const onDrop = (event) => {
  event.preventDefault()
}

// 拖拽结束
const onDragEnd = (event) => {
  event.preventDefault()
  handleDropEnd()
}

const close = () => {
  emit('update:open', false)
  draggedIndex.value = -1
  dropTargetIndex.value = -1
}

const onSubmit = async () => {
  const list = sortableImages.value.map((item) => {
    return {
      type: item.key,
      url: item.url,
    }
  })
  const res = await housesApi.attachments.sort(props.id, {
    list
  })

  if (res && res.code === 0) {
    message.success('调整成功')
    emit('update')
    close()
  }
};
</script>
<template>
  <section class="flex flex-col pr-[20px] h-full">
    <nav
      class="sticky flex justify-between w-full top-0 px-[6px] py-[20px] bg-[#fafafad9] z-[10] leading-none backdrop-blur">
      <div class="text-[20px] font-bold flex items-center leading-[30px]">
        <span>消息中心</span>
      </div>
      <div>
        <div
          class="flex items-center gap-[4px] rounded-full px-[12px] py-[8px] font-bold cursor-pointer text-white bg-black text-[14px] transition-transform hover:scale-[1.05]"
          @click="markReadAll">
          <IconBase width="18" height="18" name="check" />
          <span>全部标记为已读</span>
        </div>
      </div>
    </nav>
    <div class="bg-white rounded p-[16px] pb-0 border border-1 border-gray-100">
      <div class="relative">
        <div class="w-[700px] m-auto">
          <div class="pb-[12px] text-center border-b border-gray-100">
            <div class="inline-flex bg-gray-100 border border-gray-200 rounded-full text-gray-600">
              <div
                class="flex items-center font-medium text-[15px] px-[16px] py-[4px] rounded-l-full cursor-pointer"
                :class="{ 'bg-white text-black': activeGroupId === 'system' }"
                @click="onGroupChange('system')"
              >
                <MessageOutlined class="mr-[6px] text-black" />
                <span>系统通知</span>
                <span
                  class="text-[12px] ml-[4px] inline-block leading-none font-medium bg-red-500 min-w-[16px] text-center py-[2px] px-[4px] rounded-full text-white"
                  v-if="notificationStore?.unreadCountGroups['system'] > 0"
                >
                  {{ notificationStore?.unreadCountGroups['system'] }}
                </span>
              </div>
              <div
                class="flex items-center font-medium text-[15px] px-[16px] py-[4px] rounded-r-full cursor-pointer"
                :class="{ 'bg-white text-black': activeGroupId === 'mention' }"
                @click="onGroupChange('mention')"
              >
                <img class="w-[16px] h-[16px] mr-[6px]"
                  src="@/assets/images/icon-mention.png" />
                <span>提到我的</span>
                <span
                  class="text-[12px] ml-[4px] inline-block leading-none  font-medium bg-red-500 min-w-[16px] text-center py-[2px] rounded-full text-white"
                  v-if="notificationStore?.unreadCountGroups['mention'] > 0"
                >
                  {{ notificationStore?.unreadCountGroups['mention'] }}
                </span>
              </div>
            </div>
          </div>

          <div
            class="h-[calc(100vh-150px)] overflow-auto"
            v-loadmore="loadMore"
            :loadMore-disabled="!hasNextPage"
            :loadmore-distance="100"
          >
            <ul role="list" class="divide-y divide-gray-100 border-gray-100" v-if="list.length">
              <li
                class="relative flex justify-between gap-x-6 p-[12px] cursor-pointer hover:bg-gray-50/70"
                @click="itemClicked(item)"
                v-for="(item, index) in list" :key="index"
              >
                <div class="flex flex-1 gap-x-4">
                  <img class="size-11 flex-none rounded-full bg-gray-50 object-cover"
                    :src="item.sender.avatar || DEFAULT_AVATAR_URL"
                    alt="" v-if="item.sender">
                  <div class="flex-1">
                    <div class="flex justify-between items-center">
                      <div
                        class="flex items-center text-[14px] font-medium text-gray-700"
                        :class="{ '!text-gray-500': item.is_read }"
                      >
                        <span class="text-blue-500 mr-[6px]" v-if="item.sender">{{ item.sender.name }}</span>
                        <span v-html="item.title"></span>
                        <div class="rounded-full bg-red-500/20 p-[3px] ml-[8px]" v-if="!item.is_read">
                          <div class="size-[6px] rounded-full bg-red-400"></div>
                        </div>
                      </div>
                      <p class="text-[12px] text-gray-400">
                        <span>{{ item.created_at }}</span>
                        <span class="ml-[6px]">({{ formatTimeAgo(item.created_at) }})</span>
                      </p>
                    </div>
                    <p class="mt-[2px] text-[13px] text-gray-500">{{ item.content }}</p>
                  </div>
                </div>
              </li>
            </ul>

            <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" v-if="totalCount === 0">
              <a-empty :image="Empty.PRESENTED_IMAGE_SIMPLE" description="你还没有消息通知哦~" />
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
  <ClientProfile v-model:open="clientProfileState.show" :id="clientProfileState.id" v-if="clientProfileState" />
  <HouseProfile v-model:open="houseProfileState.show" :id="houseProfileState.id" v-if="houseProfileState" />
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { notificationsApi } from '@/services'
import Loading from '@/components/loading'
import { Empty, Modal } from 'ant-design-vue';
import ClientProfile from '@/components/client/Profile.vue'
import HouseProfile from '@/components/house/Profile.vue'
import { useNotificationStore } from '@/stores/notification'
import { DEFAULT_AVATAR_URL } from '@/config'
import { MessageOutlined } from '@ant-design/icons-vue';
import { formatTimeAgo } from '@/utils/helper';

const notificationStore = useNotificationStore()

const list = ref([])
const totalCount = ref(null)
const clientProfileState = ref({
  show: false,
  id: null
})
const houseProfileState = ref({
  show: false,
  id: null
})
const activeGroupId = ref('system')
const page = ref(1)

const onGroupChange = (id) => {
  activeGroupId.value = id
  page.value = 1
  fetchList()
}
const hasNextPage = ref(false)

const loadMore = () => {
  page.value += 1
  fetchList()
}

const showClientProfile = (id) => {
  clientProfileState.value.show = true
  clientProfileState.value.id = id
}

const showHouseProfile = (id) => {
  houseProfileState.value.show = true
  houseProfileState.value.id = id
}
const itemClicked = async (item) => {
  if (item.related_type === 'client' && item.related_id) {
    showClientProfile(item.related_id)
  }
  if (item.related_type === 'house' && item.related_id) {
    showHouseProfile(item.related_id)
  }
  // 标记为已读
  if (!item.is_read) {
    await notificationsApi.markRead(item.id)
    fetchList()
    notificationStore.update()
  }
}

const fetchList = async () => {
  const loading = Loading.show({
    mask: false,
    offsetX: 115
  })
  const res = await notificationsApi.list({
    type: activeGroupId.value,
    page: page.value
  })
  if (res && res.code === 0) {
    const { results, count, next } = res.data
    const currentList = results.map(item => {
      item.title =
        item.title.replace(/\u200B(.*?)\u200B/g, '<span style="border-bottom: 1px solid;margin:0 4px;">$1</span>')
      return item
    })

    if (page.value === 1) {
      list.value = currentList
    } else {
      list.value = [...list.value, ...currentList]
    }
    totalCount.value = count
    hasNextPage.value = !!next
  }
  loading.close()
}

const markReadAll = async () => {
  if (totalCount.value === 0) {
    return
  }
  Modal.confirm({
    title: '提示',
    content: '是否确认将所有消息标记为已读？',
    okText: '确认',
    cancelText: '取消',
    onOk: async () => {
      const loading = Loading.show({
        mask: false,
        offsetX: 115
      })
      const res = await notificationsApi.markReadAll()
      if (res && res.code === 0) {
        fetchList()
        notificationStore.update()
      }
      loading.close()
    }
  })
}

onMounted(() => {
  fetchList()
})
</script>

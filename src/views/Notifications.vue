<script setup>
</script>

<template>
  <section class="pr-[20px]">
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
    <div class="bg-white rounded p-[20px] border border-1 border-gray-100">
      <div class="relative max-w-[800px] m-auto min-h-[600px] flex justify-center">
        <div class="w-[700px]">
          <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" v-if="totalCount === 0">
            <a-empty :image="Empty.PRESENTED_IMAGE_SIMPLE" description="你还没有消息通知哦~" />
          </div>
          <div class="flex items-center font-medium text-[18px]" v-if="totalCount > 0">
            <img class="w-[18px] h-[18px] bg-gray-50 mr-[6px]"
              src="@/assets/images/icon-mention.png" />
            <span>提到我的</span>
            <span class="ml-[2px] mt-[-1px]">({{ totalCount }})</span>
          </div>

          <ul role="list" class="divide-y divide-gray-100 mt-[12px] border-t border-gray-100" v-if="list.length">
            <li
              class="relative flex justify-between gap-x-6 p-[12px] cursor-pointer hover:bg-gray-50"
              @click="itemClicked(item)"
              v-for="(item, index) in list" :key="index"
            >
              <div class="flex flex-1 gap-x-4">
                <img class="size-11 flex-none rounded-full bg-gray-50 object-cover"
                  :src="item.sender.avatar || DEFAULT_AVATAR_URL"
                  alt="">
                <div class="flex-1">
                  <div class="flex justify-between items-center">
                    <div class="flex items-center text-[14px] font-medium text-gray-700">
                      <span class="text-blue-500 mr-[6px]" v-if="item.sender">{{ item.sender.name }}</span>
                      <span v-html="item.title"></span>
                      <div class="rounded-full bg-red-500/20 p-1 ml-[8px]" v-if="!item.is_read">
                        <div class="size-1.5 rounded-full bg-red-500"></div>
                      </div>
                    </div>
                    <p class="text-[12px] text-gray-400">{{ item.created_at }}</p>
                  </div>
                  <p class="mt-[4px] text-[13px] text-gray-500">{{ item.content }}</p>
                </div>
              </div>
            </li>
          </ul>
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
    text: '加载中...',
    mask: false
  })
  const res = await notificationsApi.list()
  if (res && res.code === 0) {
    const { results, count } = res.data
    list.value = results.map(item => {
      item.title =
        item.title.replace(/<related>(.*?)<\/related>/g, '<span style="border-bottom: 1px solid #333;margin:0 4px;">$1</span>')
      return item
    })
    totalCount.value = count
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
        text: '加载中...',
        mask: false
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

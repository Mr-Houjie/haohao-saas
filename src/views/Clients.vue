<template>
  <section class="pr-[20px] leading-none">
    <nav class="sticky flex justify-between w-full top-0 px-[6px] py-[20px] bg-[#fafafad9] z-[10] backdrop-blur">
      <div class="text-[20px] font-bold leading-[30px]">
        <span>客源中心</span>
      </div>
      <div class="flex gap-x-[12px] items-center whitespace-nowrap">
        <a-auto-complete style="width: 250px" v-model:value="searchKeyword" placeholder="请输入客源名字/电话/微信/备注信息"
          :options="suggestResults" @search="handleSearch" @select="onSeachResultSelected" class="rounded-autocomplete"
          allowClear popupClassName="search-result-popup">
          <template #option="{ name, id, status }">
            <div class="flex items-center justify-center py-[24px] gap-x-[8px] text-gray-400" v-if="!id">
              <FileSearchOutlined />
              <span>没有搜索结果</span>
            </div>
            <div class="flex justify-between items-center py-[2px] gap-x-[4px]" @click="onSeachResultSelected(id)" v-else>
              <span class="text-gray-600 font-medium text-ellipsis overflow-hidden">{{ name }}</span>
              <span :class="'client-status-' + status">
                {{ statusConst.get(status)?.label }}
              </span>
            </div>
          </template>
        </a-auto-complete>
        <div class="ml-[12px]">
          <a-popover trigger="click" placement="topRight">
            <template #content>
              <div class="w-[600px] px-[10px] max-h-[calc(100vh-120px)] overflow-scroll mr-[-10px] pr-[20px]">
                <div class="flex py-[10px] justify-between items-center leading-none sticky top-0 bg-white/95 z-[1]">
                  <span class="font-medium text-[16px] flex-1">筛选条件</span>
                  <span class="cursor-pointer text-gray-700 text-[13px] flex items-center gap-x-[4px] hover:text-black"
                    @click="resetFilter">
                    <ClearOutlined />
                    <span>重置</span>
                  </span>
                </div>
                <div>
                  <div class="flex flex-col gap-y-[16px] pt-[12px]">
                    <div class="flex gap-[24px] gap-x-[16px]">
                      <div class="font-medium min-w-[56px]">客池</div>
                      <a-checkbox-group v-model:value="filterState.pools" :options="poolConst.options"
                        style="display: flex; column-gap: 22px;" />
                    </div>
                    <div class="flex gap-[24px] gap-x-[16px]">
                      <div class="font-medium min-w-[56px]">状态</div>
                      <a-checkbox-group v-model:value="filterState.status" :options="statusConst.options" />
                    </div>
                    <div class="flex gap-[24px] gap-x-[16px]">
                      <div class="font-medium min-w-[56px]">等级</div>
                      <a-checkbox-group v-model:value="filterState.level" :options="clientLevelConst.options" />
                    </div>
                    <div class="flex gap-[24px] gap-x-[16px] items-center">
                      <div class="font-medium min-w-[56px]">跟进</div>
                      <a-checkbox-group v-model:value="filterState.trackings" :options="hasTrackingConst.options" />
                    </div>
                    <div class="flex gap-[24px] gap-x-[16px]">
                      <div class="font-medium min-w-[56px] leading-[36px]">相关人</div>
                      <div class="flex gap-x-[8px] items-start">
                        <UserPicker style="width: 160px;" placeholder="首录人" v-model="filterState.creator_id" />
                        <UserPicker multiple style="width: 160px;" placeholder="归属人" v-model="filterState.owner_ids" />
                        <UserPicker style="width: 160px;" placeholder="来源人" v-model="filterState.source_id" />
                      </div>
                    </div>
                    <div class="flex gap-[24px] gap-x-[16px] items-center">
                      <div class="font-medium min-w-[56px]">录入时间</div>
                      <div class="flex flex-1 items-center leading-none justify-between">
                        <div class="flex border text-[13px] border-[#d9d9d9] bg-white rounded cursor-pointer overflow-hidden">
                          <span class="py-[9px] px-[10px] border-r border-[#d9d9d9]" @click="setDateRange(0)" :class="{'!text-white bg-gray-700': filterState.activeCreatedTimeTab === 0}">今天</span>
                          <span class="py-[9px] px-[10px] border-r border-[#d9d9d9]" @click="setDateRange(-1)" :class="{'!text-white bg-gray-700': filterState.activeCreatedTimeTab === -1}">昨天</span>
                          <span class="py-[9px] px-[10px] border-r border-[#d9d9d9]" @click="setDateRange(-7)" :class="{'!text-white bg-gray-700': filterState.activeCreatedTimeTab === -7}">过去7天</span>
                          <span class="py-[9px] px-[10px]" @click="setDateRange(-30)" :class="{'!text-white bg-gray-700': filterState.activeCreatedTimeTab === -30}">过去30天</span>
                        </div>
                        <a-range-picker
                          style="width:250px;"
                          v-model:value="filterState.created_at_range"
                          :disabled-date="(current) => current && current > dayjs().endOf('day')"
                          @change="onFilterDatePickerChange"
                        />
                      </div>
                    </div>
                  </div>

                  <div class="flex flex-col gap-y-[16px] border-t mt-[16px] pt-[16px] border-gray-100" v-if="clientTags.length">
                    <div class="flex gap-[24px] gap-x-[16px] items-center">
                      <div class="font-medium min-w-[56px]">标签</div>
                      <a-checkbox-group v-model:value="filterState.tags" :options="clientTags" />
                    </div>
                  </div>

                  <!-- <div class="flex flex-col gap-y-[16px] border-t mt-[16px] pt-[16px] border-gray-100">
                    <div class="flex gap-[24px] gap-x-[16px] items-center">
                      <div class="font-medium min-w-[56px] whitespace-nowrap">住所</div>
                      <div class="flex gap-x-[8px]">
                        <XiaoquPicker style="width: 170px;" placeholder="小区名字/拼音/首字母" v-model="filterState.current_xiaoqu_id" />
                        <div class="flex gap-x-[4px]">
                          <a-input-number style="width:100px;" :controls="false" v-model:value="filterState.current_building" placeholder="楼栋" addonAfter="栋" />
                          <a-input-number style="width:110px;" :controls="false" v-model:value="filterState.current_unit" placeholder="单元" addonAfter="单元" />
                          <a-input style="width:110px;" v-model:value="filterState.current_room" placeholder="门牌号" addonAfter="号" />
                        </div>
                      </div>
                    </div>
                  </div> -->

                  <div class="flex flex-col gap-y-[16px] border-t mt-[16px] pt-[16px] border-gray-100">
                    <div class="flex gap-[24px] gap-x-[16px]">
                      <div class="font-medium min-w-[56px]">需求</div>
                      <a-checkbox-group v-model:value="filterState.demands" :options="demandConst.options" />
                    </div>
                    <div class="flex gap-[24px] gap-x-[16px]">
                      <div class="font-medium min-w-[56px]">总价</div>
                      <a-checkbox-group v-model:value="filterState.prices" :options="priceConst.options" />
                    </div>
                    <div class="flex gap-[24px] gap-x-[16px]">
                      <div class="font-medium min-w-[56px]">面积</div>
                      <a-checkbox-group v-model:value="filterState.areas" :options="areaConst.options" />
                    </div>
                    <div class="flex gap-[24px] gap-x-[16px]">
                      <div class="font-medium min-w-[56px]">房型</div>
                      <a-checkbox-group v-model:value="filterState.rooms" :options="roomConst.options" />
                    </div>
                    <div class="flex gap-[24px] gap-x-[16px]">
                      <div class="font-medium min-w-[56px]">楼层</div>
                      <a-checkbox-group v-model:value="filterState.floors" :options="floorConst.options" />
                    </div>
                    <div class="flex gap-[24px] gap-x-[16px]">
                      <div class="font-medium min-w-[56px]">朝向</div>
                      <a-checkbox-group v-model:value="filterState.directions" :options="directionConst.options" />
                    </div>
                    <div class="flex gap-[24px] gap-x-[16px]">
                      <div class="font-medium min-w-[56px]">装修</div>
                      <a-checkbox-group v-model:value="filterState.decorations" :options="decorationConst.options" />
                    </div>
                    <div class="flex gap-[24px] gap-x-[16px]">
                      <div class="font-medium min-w-[56px]">房龄</div>
                      <a-checkbox-group v-model:value="filterState.ages" :options="ageConst.options" />
                    </div>
                  </div>
                </div>
              </div>
            </template>
            <div
              class="relative flex items-center gap-[4px] rounded-full px-[12px] py-[8px] font-bold cursor-pointer outline outline-2 outline-black -outline-offset-1 text-gray-700 bg-white text-[14px] transition-transform hover:scale-[1.03]">
              <IconBase width="16" height="16" name="filter" />
              <span>筛选客源</span>
              <div
                class="absolute right-[-8px] top-[-8px] bg-red-500 text-white px-[4px] py-[2px] rounded-full text-[11px]"
                v-if="isActiveFilter">选中</div>
            </div>
          </a-popover>
        </div>
        <div
          class="flex items-center gap-[4px] rounded-full px-[12px] py-[8px] font-bold cursor-pointer text-white bg-black text-[14px] transition-transform hover:scale-[1.03]"
          @click="formStore.show()">
          <IconBase width="18" height="18" name="plus" />
          <span>添加客源</span>
        </div>
        <div
          class=" flex items-center gap-[4px] rounded-full px-[8px] py-[7px] font-bold cursor-pointer outline-2 -outline-offset-1 text-gray-600 bg-white text-[14px] transition-transform hover:scale-[1.03]"
          @click="showBatchForm">
          <AppstoreAddOutlined class="text-[18px]" />
          <!-- <span>批量</span> -->
        </div>
      </div>
    </nav>
    <div class="bg-white rounded px-[20px] py-[16px] border border-1 border-gray-100 mb-[12px]" ref="favoriteContainer" v-if="favoriteList.length">
      <h5 class="text-[16px]">收藏客源 ({{ favoriteTotalCount }})</h5>
      <div class="flex items-start gap-[12px] text-[14px] mt-[12px] flex-wrap">
        <div
          class="border border-dashed border-gray-400 bg-gray-50 px-[8px] py-[6px] rounded cursor-pointer hover:border-gray-600"
          v-for="(item, index) in favoriteList" :key="index" @click="showProfile({ id: item.info.id })">
          <div class="text-[var(--color-primary)] flex items-center gap-x-[4px]">
            <IconBase width="16" height="16" name="user" />
            <span class="font-medium text-[14px]">{{ item.info.name }}</span>
          </div>
        </div>
      </div>
    </div>
    <div class="relative bg-white rounded  px-[20px] py-[16px] border border-1 border-gray-100">
      <div class="relative text-[16px] flex justify-between">
        <div class="flex items-center gap-x-[12px]">
          <div>客源列表<span v-if="totalCount">({{ totalCount }})</span></div>
          <div class="cursor-pointer text-[14px] mt-[1px]" :class="{ 'animate-spin': isRefreshing }"
            @click="handleRefresh" title="刷新">
            <ReloadOutlined />
          </div>
          <!-- <div
            class="flex text-[14px] ml-[12px] items-center gap-x-[4px] text-red-500 border-b border-red-400 p-[4px] cursor-pointer"
            :class="{ '!border-solid !border-red-200 !bg-red-100': activeGroup['pools'] === 5 }"
            @click="activeGroupToggle('pools', 5)"
          >
            <ExceptionOutlined />
            <span>你有10个客户今日转公</span>
          </div> -->
        </div>
        <div class="flex items-center gap-x-[12px] text-[14px] mt-[-4px]" v-if="counters">
          <div
            class="flex items-center gap-x-[4px] border border-black border-dashed rounded px-[8px] py-[4px] bg-gray-50 cursor-pointer"
            :class="{ '!border-solid !border-blue-500 !bg-blue-500 text-white scale-[1.05]': activeGroup['pools'] === 0 }"
            @click="activeGroupToggle('pools', 0)"
          >
            <span>公客</span>
            <span
              class="bg-white border border-black text-center text-black text-[12px] font-medium leading-[16px] min-w-[18px] h-[18px] px-[2px] rounded-full"
              :class="{ '!text-blue-500 !bg-white !border-blue-500': activeGroup['pools'] === 0 }"
            >{{ counters.open_count }}</span>
          </div>
          <div
            class="flex items-center gap-x-[4px] border border-black border-dashed rounded px-[8px] py-[4px] bg-gray-50 cursor-pointer"
            :class="{ '!border-solid !border-blue-500 !bg-blue-500 text-white scale-[1.05]': activeGroup['pools'] === 3 }"
            @click="activeGroupToggle('pools', 3)"
            v-if="hasAssignPermission"
          >
            <span>待分配</span>
            <span
              class="bg-white border border-black text-center text-black text-[12px] font-medium leading-[16px] min-w-[18px] h-[18px] px-[2px] rounded-full"
              :class="{ '!text-blue-500 !bg-white !border-blue-500': activeGroup['pools'] === 3 }"
            >
              {{ counters.unassigned_count }}</span>
          </div>
          <div class="w-[1px] bg-gray-200 h-[70%]"></div>
          <div>
            <a-dropdown :trigger="['click']" placement="bottomRight">
              <a
                class="border border-black rounded flex items-center justify-end whitespace-nowrap overflow-hidden gap-x-[8px] px-[12px] py-[6px] text-[15px] transition-[width] duration-300 cursor-pointer bg-gray-100 text-black w-[80px]"
                :class="{ '!text-blue-600 !border-blue-600 !bg-blue-50': activeSorter }"
                :style="{ width: activeSorter ? '140px' : '80px'}"
                @click.prevent
              >
                <span v-if="activeSorter">{{ activeSorter.label }}</span>
                <span v-else>排序</span>
                <DownCircleFilled class="text-[13px]" />
              </a>
              <template #overlay>
                <a-menu>
                  <a-menu-item :key="index" v-for="(item, index) in clientSortConst.options" @click="sortItemClicked(item)">
                    <div
                      class="text-[15px] flex justify-between items-center gap-x-[12px] min-w-[110px] text-gray-700"
                      :class="{ '!text-blue-500': activeSorter && activeSorter.value === item.value }"
                    >
                      <span>{{ item.label }}</span>
                      <CheckOutlined class="text-[12px]" v-if="activeSorter && activeSorter.value === item.value" />
                    </div>
                  </a-menu-item>
                </a-menu>
              </template>
            </a-dropdown>
          </div>
        </div>
      </div>
      <div class="mt-[12px]">
        <a-table bordered
          :columns="columns"
          :data-source="clientList" :loading="tableLoading"
          :pagination="{
            total: totalCount,
            current: currentPage,
            pageSize: 30,
            showSizeChanger: false,
            showTotal: (total) => `共 ${total} 条`,
            onChange: handlePageChange
          }"
          :rowSelection="hasAssignPermission ? rowSelection : null"
          :rowKey="(record) => record.id" :scroll="{ x: 1700 }"
          :row-class-name="(record) => record.id === activeRowId ? 'active-table-row' : ''"
        >
          <template #bodyCell="{ column, text, record, index }">
            <template v-if="column.dataIndex === 'no'">
              <div class="relative flex gap-x-[4px] text-gray-500">
                <span
                  class="leading-none absolute top-[-27px] left-[-17px] whitespace-nowrap text-white text-[11px] bg-purple-400/75 py-[2px] px-[3px] rounded-r-[2px]"
                  v-if="record.is_open"
                >公客</span>
                <FieldNumberOutlined style="font-size:16px;color:#333;" />
                <span>{{ index + 1 }}</span>
              </div>
            </template>
            <template v-if="column.dataIndex === 'status'">
              <span :class="'client-status-' + record.status">{{ statusConst.get(record.status || 0)?.label }}</span>
            </template>
            <template v-if="column.dataIndex === 'phone'">
              <PhoneCall :phone="record.phone" :related-id="record.id" :show-icon="false" v-if="record.phone" />
            </template>
            <template v-if="column.dataIndex === 'public_at'">
              <span
                class="text-[13px] text-gray-600 flex items-center gap-x-[4px] leading-none"
                :class="{ '!text-[#e11b25]': record.public_at_days < 2 }"
                v-if="record.public_at">
                <ClockCircleOutlined />
                <span>{{ record.public_at }}</span>
              </span>
            </template>
            <template v-if="column.dataIndex === 'owners'">
              <div class="flex items-center flex-wrap gap-[4px]" v-if="record.owners.length">
                <User :user="item" :show-name="record.owners.length < 2" v-for="(item, index) in record.owners" :key="index" />
              </div>
            </template>
            <template v-if="column.dataIndex === 'source'">
              <div class="flex items-center whitespace-nowrap gap-x-[4px]" v-if="record.source">
                <User :user="record.source" />
              </div>
            </template>
            <template v-if="column.dataIndex === 'name'">
              <a class="!text-[var(--color-primary)] font-medium inline-block leading-[16px] break-all" @click="showProfile(record)">{{
          text }}</a>
            </template>
            <template v-if="column.dataIndex === 'created_at'">
              <span class="text-gray-500 text-[13px]">{{ formatDate(text) }}</span>
            </template>
            <template v-if="column.dataIndex === 'remark'">
              <span class="text-gray-500 text-[13px] cursor-pointer" @click="showContent('备注', text)">{{ text }}</span>
            </template>
            <template v-if="column.dataIndex === 'requirements'">
              <span class="text-gray-500 text-[13px]" v-if="record.requirements">{{ getBriefLabels(record.requirements)
                }}</span>
            </template>
            <template v-if="column.dataIndex === 'tags_info'">
              <div class="flex flex-col items-start overflow-hidden leading-none gap-y-[3px]">
                <span class="max-w-full text-gray-600 text-[13px] p-[2px] border border-black whitespace-nowrap rounded-sm overflow-hidden text-ellipsis" :title="item.label" v-for="(item, index) in record.tags_info" :key="index">{{ item.label }}</span>
              </div>
            </template>
            <template v-if="column.dataIndex === 'latest_tracking'">
              <a-popover :mouse-enter-delay="0.3" v-if="record.latest_tracking">
                <template #content>
                  <div class="max-w-[250px]">
                    <div class="text-blue-500 text-[14px]">
                      <CheckCircleOutlined />
                      <span class="font-medium">【{{ record.latest_tracking.label }}】</span>
                    </div>
                    <div class="mt-[4px] text-gray-700 leading-[18px] text-[13px]">
                      {{ record.latest_tracking.content }}
                    </div>
                    <div class="flex items-center mt-[8px] text-gray-400 text-[12px]">
                      <div class="flex items-center gap-x-[8px]">
                        <Avatar :src="record.latest_tracking.creator.avatar"
                          class="rounded-full block w-[18px] h-[18px]" />
                        <span>{{ record.latest_tracking.creator.name }}</span>
                      </div>
                      <div class="ml-[20px]">{{ record.latest_tracking.created_at }}</div>
                    </div>
                  </div>
                </template>
                <div class="cursor-default leading-none text-[12px]">
                  <div class="text-gray-500 mb-[4px]">{{ formatTimeAgo(record.latest_tracking.created_at) }}</div>
                  <div class="inline-block bg-gray-100 rounded-[2px] px-[5px] py-[3px] text-blue-500 font-medium">
                    <CheckCircleOutlined />
                    <span class="ml-[3px]">{{ record.latest_tracking.label }}</span>
                  </div>
                </div>
              </a-popover>
            </template>
          </template>
        </a-table>
      </div>
      <Transition name="slide">
        <div class="fixed bottom-[50px] z-[10] left-1/2 transition r" v-if="selectedRows.length">
          <div class="flex px-[16px] py-[8px] bg-gray-600/70 rounded-full shadow">
            <span class="hao-btn flex items-center !bg-white !py-[8px] !px-[16px] !text-[15px] !text-gray-400" @click="cancelAssign">取消分配</span>
            <a class="relative hao-btn flex items-center !bg-blue-600 !py-[8px] !px-[16px] !text-[15px] ml-[12px]"
              @click="showAssignModal">
              <DeploymentUnitOutlined class="text-[16px]" />
              <span class="text-white font-bold ml-[6px]">开始分配</span>
              <span
                class="absolute top-[-4px] right-[-6px] bg-red-400 text-white text-[13px] leading-[12px] rounded-full px-[4px] py-[3px] min-w-[18px] text-center font-medium">{{
              selectedRows.length }}</span>
            </a>
          </div>
        </div>
      </Transition>
    </div>
  </section>
  <Profile v-model:open="profileState.show" :id="profileState.id" @update="onUpdate" />
  <BatchForm v-model:open="batchFormVisible" @update="onUpdate" />
  <AssignForm v-model:open="isAssignOpen" :payload="assignFormPayload" @update="onUpdate" />
</template>

<script setup>
import { reactive, onMounted, ref, watch, h } from 'vue';
import dayjs from 'dayjs'
import { Modal } from 'ant-design-vue';
import { useClientFormStore } from '@/stores/form';
import { useUserStore } from '@/stores/user';
import { useTagsStore } from '@/stores/tags';
import { clientsApi, accountApi } from '@/services'
import Profile from '@/components/client/Profile.vue'
import BatchForm from '@/components/client/BatchForm.vue'
import AssignForm from '@/components/client/AssignForm.vue'
import {
  FieldNumberOutlined, ClearOutlined, CheckCircleOutlined,
  FileSearchOutlined, ReloadOutlined, DeploymentUnitOutlined,
  DownCircleFilled, CheckOutlined, ClockCircleOutlined,
  MessageOutlined, AppstoreAddOutlined
} from '@ant-design/icons-vue'
import {
  statusConst, priceConst, demandConst, areaConst,
  roomConst, floorConst, directionConst, poolConst,
  decorationConst, ageConst, hasTrackingConst,
  getBriefLabels, clientLevelConst, clientSortConst
} from '@/constants/form'
import { formatDate, formatTimeAgo, formatTimeRemaining } from '@/utils/helper'
import UserPicker from '@/components/UserPicker.vue'
import { PERMISSIONS } from '@/config'

const userStore = useUserStore()
const tagsStore = useTagsStore()

const hasNext = ref(false)
const currentPage = ref(1)
const clientList = ref([])
const totalCount = ref(null)
const clientTags = ref([])
const profileState = reactive({
  show: false,
  id: null
})
// 是否有分配权限
const hasAssignPermission = ref(false)

const favoriteList = ref([])
const favoriteTotalCount = ref(0)
const tableLoading = ref(true)
const isActiveFilter = ref(false)
const activeRowId = ref(null)
const counters = ref(null)
const activeGroup = ref({})
const favoriteContainer = ref(null)
const batchFormVisible = ref(false)

const defaultFilterValues = {
  owner_ids: [],
  source_id: null,
  creator_id: null,
  status: [],
  prices: [],
  areas: [],
  rooms: [],
  floors: [],
  directions: [],
  decorations: [],
  ages: [],
  trackings: [],
  demands: [],
  pools: [],
  activeCreatedTimeTab: null
}
const filterState = ref({
  ...defaultFilterValues
})

const suggestResults = ref([])
const searchKeyword = ref('')
const isRefreshing = ref(false)

const selectedRows = ref([]);
const selectedUsers = ref([]);
const rowSelection = reactive({
  selectedRowKeys: selectedRows,
  onChange: (keys, rows) => {
    selectedRows.value = keys;
    selectedUsers.value = rows.map(item => {
      return {
        id: item.id,
        name: item.name
      }
    })
  },
  getCheckboxProps: record => ({
    disabled: record.owners.length > 0 || record.is_open
  }),
})
const activeSorter = ref(null)
const isAssignOpen = ref(false)
const assignFormPayload = ref({})

tagsStore.$subscribe((_, state) => {
  if (state.tags && state.tags['client']) {
    clientTags.value = state.tags['client'].map(item => ({
      value: item.id,
      label: item.label
    }))
  } else {
    clientTags.value = []
  }
})

const showBatchForm = () => {
  batchFormVisible.value = true
}

const sortItemClicked = (item) => {
  if (activeSorter.value && activeSorter.value.value === item.value) {
    activeSorter.value = null
  } else {
    activeSorter.value = item
  }
  currentPage.value = 1
  if (isActiveFilter.value) {
    fetchClientsByFilter()
  } else {
    fetchList()
  }
}

const showAssignModal = () => {
  assignFormPayload.value = {
    users: selectedUsers.value || [],
    owners: []
  }
  isAssignOpen.value = true
}
const cancelAssign = () => {
  selectedRows.value = []
  rowSelection.selectedRowKeys = []
}

const handleSearch = async (val) => {
  if (!val) {
    setTimeout(() => {
      suggestResults.value = []
    }, 0)
    return
  }
  const res = await clientsApi.search({
    keyword: val
  })
  if (res?.code === 0) {
    if (res.data.results.length) {
      suggestResults.value = res.data.results
    } else {
      suggestResults.value = [{}]
    }
  }
}
const onSeachResultSelected = (id) => {
  showProfile({ id })
}

onMounted(async () => {
  tagsStore.getTags()
  fetchFavoriteList()
  fetchList()
  fetchCounters()
  hasAssignPermission.value = await userStore.hasPermission(PERMISSIONS.CLIENT_ASSIGN)
})

const fetchList = async () => {
  tableLoading.value = true
  const payload = {
    page: currentPage.value
  }
  if (activeSorter.value) {
    payload.sort = activeSorter.value.value
  }
  const res = await clientsApi.list(payload)
  if (res && res.code === 0) {
    const { results, next, count } = res.data
    hasNext.value = !!next
    clientList.value = results.map(item => {
      if (item.latest_tracking_at && !item.is_open && !([3, 5].includes(item.status)) && item.owners.length) {
        const duration = item.latest_tracking?.type === 3 ? 1 : 7
        const remain = formatTimeRemaining(item.latest_tracking_at, duration, 'dd天hh小时')
        item.public_at = remain.label
        item.public_at_days = remain.days
      }
      return item
    })
    totalCount.value = count
  }
  tableLoading.value = false
}

const fetchCounters = async () => {
  const res = await clientsApi.counter()
  if (res && res.code === 0) {
    counters.value = res.data
  }
}

const fetchFavoriteList = async () => {
  const res = await accountApi.favorites.list({
    type: 'client'
  })
  if (res && res.code === 0) {
    const { results, count } = res.data
    favoriteList.value = results
    favoriteTotalCount.value = count
  }
}

const formStore = useClientFormStore()
const columns = [
  {
    title: '序号',
    dataIndex: 'no',
    fixed: true,
    width: 70
  },
  {
    title: '姓名',
    dataIndex: 'name',
    fixed: true,
    width: 120
  },
  {
    title: '状态',
    dataIndex: 'status',
    width: 100
  },
  {
    title: '电话',
    dataIndex: 'phone',
    width: 130
  },
  {
    title: '归属人',
    dataIndex: 'owners',
    width: 105,
  },
  {
    title: '等级',
    dataIndex: 'level',
    width: 95,
    customRender: ({ text }) => {
      return text ? h('div', {}, [
        h('span', {}, clientLevelConst.get(text)?.value),
        h('span', {class: 'text-[11px] text-gray-500'}, `(${clientLevelConst.get(text)?.text})`),
      ]) : ''
    },
  },
  {
    title: '标签',
    dataIndex: 'tags_info',
    width: 120,
  },
  {
    title: '最新跟进',
    dataIndex: 'latest_tracking',
    width: 150
  },
  {
    title: '倒计时',
    dataIndex: 'public_at',
    width: 120
  },
  {
    title: '备注',
    dataIndex: 'remark',
    width: 160,
    ellipsis: {
      showTitle: true
    }
  },
  {
    title: '来源渠道',
    dataIndex: 'source_channel',
    width: 110
  },
  {
    title: '来源人',
    dataIndex: 'source'
  },
  {
    title: '录入时间',
    dataIndex: 'created_at',
    width: 120
  },
  {
    title: '需求信息',
    dataIndex: 'requirements',
    width: 160,
    ellipsis: {
      showTitle: true
    }
  }
];

const showProfile = (record) => {
  profileState.show = true
  profileState.id = record.id
  activeRowId.value = record.id
}

const onUpdate = (type) => {
  if (type === 'favorite') {
    fetchFavoriteList()
  } else {
    if (isActiveFilter.value) {
      fetchClientsByFilter()
    } else {
      fetchList()
    }
  }
  if (type === 'assign') {
    cancelAssign()
  } 
  fetchCounters()
}

const fetchClientsByFilter = async () => {
  tableLoading.value = true
  const payload = {
    ...filterState.value
  }
  if (activeSorter.value) {
    payload.sort = activeSorter.value.value
  }

  if (payload.created_at_range && payload.created_at_range.length > 1) {
    payload.created_at_range = [payload.created_at_range[0].startOf('day').valueOf(), payload.created_at_range[1].endOf('day').valueOf()]
  }

  const trackings = filterState.value.trackings
  payload.has_tracking = trackings.length === 1 ? trackings[0] : null
  delete payload.trackings

  const res = await clientsApi.filter(currentPage.value, payload)
  if (res && res.code === 0) {
    const { results, next, count } = res.data
    hasNext.value = !!next
    clientList.value = results.map(item => {
      if (item.latest_tracking_at && !item.is_open && !([3, 5].includes(item.status)) && item.owners.length) {
        const remain = formatTimeRemaining(item.latest_tracking_at, 7, 'dd天hh小时')
        item.public_at = remain.label
        item.public_at_days = remain.days
      }
      return item
    })
    totalCount.value = count
  }
  tableLoading.value = false
}

const hasActiveFilters = () => {
  if (
    filterState.value.owner_ids.length || 
    filterState.value.source_id ||
    filterState.value.creator_id
  ) return true

  // 检查数组类型的筛选条件是否有值
  const arrayFilters = ['status', 'prices', 'areas', 'rooms', 'floors',
    'directions', 'decorations', 'ages', 'demands', 'trackings', 'pools', 'tags', 'level',
    'current_xiaoqu_id', 'current_unit', 'current_building', 'current_room', 'created_at_range'
  ]

  return arrayFilters.some(key => {
    const value = filterState.value[key]
    return Array.isArray(value) ? value.length > 0 : !!value
  })
}

const resetFilter = () => {
  filterState.value = {
    ...defaultFilterValues
  }
  isActiveFilter.value = false
  activeGroup.value = {}
}

const handlePageChange = (page) => {
  currentPage.value = page
  if (isActiveFilter.value) {
    fetchClientsByFilter()
  } else {
    fetchList()
  }

  let top = 0
  if (favoriteContainer.value) {
    top = favoriteContainer.value.clientHeight
  }
  document.getElementById('mainScroll')?.scrollTo({
    top
  })
}

const handleRefresh = async () => {
  if (isRefreshing.value) return
  isRefreshing.value = true
  if (isActiveFilter.value) {
    await fetchClientsByFilter()
  } else {
    await fetchList()
  }
  fetchCounters()
  setTimeout(() => {
    isRefreshing.value = false
  }, 1000)
  selectedRows.value = []
  rowSelection.selectedRowKeys = []
  activeRowId.value = null
}

const activeGroupToggle = (type, value) => {
  if (value !== activeGroup.value[type]) {
    activeGroup.value = {
      [type]: value
    }
    filterState.value['pools'] = [value]
  } else {
    activeGroup.value = {}
    filterState.value['pools'] = []
  }
}

watch(filterState, () => {
  currentPage.value = 1
  isActiveFilter.value = hasActiveFilters()
  if (isActiveFilter.value) {
    fetchClientsByFilter()
  } else {
    fetchList()
  }
  selectedRows.value = []
  rowSelection.selectedRowKeys = []
  activeRowId.value = null
}, { deep: true })

const showContent = (title, content) => {
  Modal.info({
    icon: h(MessageOutlined),
    title,
    content
  });
}

const setDateRange = (days) => {
  if (filterState.value.activeCreatedTimeTab === days) {
    filterState.value.activeCreatedTimeTab = null
    filterState.value.created_at_range = []
    return
  }
  let end = dayjs().subtract(1, 'day').endOf('day')
  let start
  
  if (days === 0) {
    start = dayjs().startOf('day')
    end = dayjs().endOf('day')
  } else if(days === -1) {
    start = end.startOf('day')
  } else if (days === -7) {
    start = end.subtract(6, 'day').startOf('day')
  } else if (days === -30) {
    start = end.subtract(29, 'day').startOf('day')
  }

  filterState.value.activeCreatedTimeTab = days
  
  filterState.value.created_at_range = [start, end]
}

const onFilterDatePickerChange = () => {
  filterState.value.activeCreatedTimeTab = null
}
</script>

<style scoped>
.slide-enter-active,
.slide-leave-active {
  transition: bottom 0.5s ease;
}

.slide-enter-from,
.slide-leave-to {
  bottom: -100px;
}
</style>

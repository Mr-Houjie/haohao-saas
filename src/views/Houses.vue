<template>
  <section class="pr-[20px] leading-none">
    <nav class="sticky flex justify-between w-full top-0 px-[6px] py-[20px] bg-[#fafafad9] z-[10] backdrop-blur">
      <div class="text-[20px] font-bold leading-[30px]">
        <span>房源中心</span>
      </div>
      <div class="flex gap-x-[20px] items-center whitespace-nowrap">
        <a-auto-complete style="width:300px" v-model:value="searchKeyword" placeholder="请输入小区/房号/完整房号(如3-2-1203)"
          :options="suggestResults" @search="handleSearch" @select="onSeachResultSelected" class="rounded-autocomplete"
          allowClear popupClassName="search-result-popup" listHeight="400">
          <template #option="record">
            <div
              class="cursor-pointer items-center flex gap-x-[12px] overflow-hidden rounded-sm"
              @click="showProfile(record)">
              <div class="relative w-[72px] h-[50px] rounded bg-gray-100 text-center">
                <img class="w-full h-full block rounded object-cover"
                :src="record.cover_img + '?imageMogr2/thumbnail/500x'" v-if="record.cover_img" />
                <span class="text-gray-300 leading-[50px] text-[12px]" v-else>无封面</span>
              </div>
              <div class="flex-1 overflow-hidden text-[12px]">
                <div class="font-bold text-blue-500 ml-[-6px] whitespace-nowrap overflow-hidden text-ellipsis">
                  <span>【{{record.xiaoqu_name }}】</span>
                  <span :class="'house-status-' + record.status + ' text-[10px] p-[2px] rounded-sm'">
                    {{ houseStatusConst.get(record.status || 0)?.label }}
                  </span>
                </div>
                <div class="inline-flex leading-none text-black border-black border-b whitespace-nowrap">
                  <span><span class="font-medium mx-[2px]">{{ record.building_no }}</span>栋</span>
                  <span><span class="font-medium mx-[2px]">{{ record.unit_no }}</span>单元</span>
                  <span v-if="record.room_no"><span class="font-medium mx-[2px]">{{ record.room_no }}</span>号</span>
                </div>
                <div class="flex gap-[8px] items-center">
                  <span class="font-medium text-[#c00] rounded-sm whitespace-nowrap">{{ record.price }}<span class="ml-[1px] font-normal text-[11px]">万</span></span>
                  <span class="font-medium text-[#333] rounded-sm whitespace-nowrap">{{ record.area }}<span class="ml-[1px] font-normal text-[11px]">m²</span></span>
                </div>
              </div>
            </div>
          </template>
        </a-auto-complete>
        <a-popover trigger="click" placement="topRight">
          <template #content>
            <div class="w-[535px] px-[10px] max-h-[calc(100vh-120px)] overflow-scroll mr-[-10px] pr-[20px]">
              <div class="flex justify-between items-center leading-none py-[10px] sticky top-0 bg-white/95 z-[1]">
                <span class="font-medium text-[16px]">筛选条件</span>
                <span class="cursor-pointer text-gray-700 text-[13px] flex items-center gap-x-[4px] hover:text-black"
                  @click="resetFilter">
                  <ClearOutlined />
                  <span>重置</span>
                </span>
              </div>
              <div>
                <div class="flex flex-col gap-y-[16px] pt-[12px]">
                  <div class="flex gap-[24px]">
                    <div class="font-medium min-w-[45px]">状态</div>
                    <a-checkbox-group v-model:value="filterState.status" :options="houseStatusConst.options" />
                  </div>
                  <div class="flex gap-[24px]">
                    <div class="font-medium min-w-[45px]">等级</div>
                    <a-checkbox-group v-model:value="filterState.level" :options="houseLevelConst.options" />
                  </div>
                  <div class="flex gap-[24px]">
                    <div class="font-medium min-w-[45px]">发布</div>
                    <a-checkbox-group v-model:value="filterState.publish_status" :options="publishStatusConst.options" />
                  </div>
                  <div class="flex gap-[24px] items-center">
                    <div class="font-medium min-w-[45px]">小区</div>
                    <div class="flex gap-[12px] items-center">
                      <XiaoquPicker style="width: 205px;" placeholder="小区名字/拼音/首字母" v-model:value="filterState.xiaoqu_id" />
                      <a-input-number style="width: 100px;"  v-model:value="filterState.building_no" :precision="0" addonAfter="栋" />
                      <a-input-number style="width: 110px;" v-model:value="filterState.unit_no" :precision="0" addonAfter="单元" />
                    </div>
                  </div>
                  <div class="flex gap-[24px] items-center">
                    <div class="font-medium min-w-[45px]">相关方</div>
                    <div class="flex gap-[6px]">
                      <UserPicker style="width: 105px;" placeholder="首录方" v-model="filterState.creator_id" />
                      <UserPicker style="width: 105px;" placeholder="出售方" v-model="filterState.owner_id" />
                      <UserPicker style="width: 105px;" placeholder="实堪方" v-model="filterState.inspector_id" />
                      <UserPicker style="width: 105px;" placeholder="钥匙方" v-model="filterState.keyholder_id" />
                    </div>
                  </div>
                </div>

                <div class="flex flex-col gap-y-[16px] border-t mt-[16px] pt-[16px] border-gray-100" v-if="houseTags.length">
                  <div class="flex gap-[24px]">
                    <div class="font-medium min-w-[45px]">标签</div>
                    <a-checkbox-group v-model:value="filterState.marks" :options="houseTags" />
                  </div>
                </div>

                <div class="flex flex-col gap-y-[16px] border-t mt-[16px] pt-[16px] border-gray-100">
                  <div class="flex gap-[24px]">
                    <div class="font-medium min-w-[45px]">价格</div>
                    <a-checkbox-group v-model:value="filterState.price_change" :options="priceChangeConst.options" />
                  </div>
                  <div class="flex gap-[24px]">
                    <div class="font-medium min-w-[45px]">总价</div>
                    <a-checkbox-group v-model:value="filterState.prices" :options="priceConst.options" />
                  </div>
                  <div class="flex gap-[24px]">
                    <div class="font-medium min-w-[45px]">面积</div>
                    <a-checkbox-group v-model:value="filterState.areas" :options="areaConst.options" />
                  </div>
                  <div class="flex gap-[24px]">
                    <div class="font-medium min-w-[45px]">房型</div>
                    <a-checkbox-group v-model:value="filterState.rooms" :options="roomConst.options" />
                  </div>
                  <div class="flex gap-[24px]">
                    <div class="font-medium min-w-[45px]">楼层</div>
                    <a-checkbox-group v-model:value="filterState.floors" :options="floorFilterConst.options" />
                  </div>
                  <div class="flex gap-[24px]">
                    <div class="font-medium min-w-[45px]">朝向</div>
                    <a-checkbox-group v-model:value="filterState.directions" :options="directionConst.options" />
                  </div>
                  <div class="flex gap-[24px]">
                    <div class="font-medium min-w-[45px]">装修</div>
                    <a-checkbox-group v-model:value="filterState.decorations" :options="decorationConst.options" />
                  </div>
                </div>
              </div>
            </div>
          </template>
          <div
            class="relative flex items-center gap-[4px] rounded-full px-[12px] py-[8px] font-bold cursor-pointer outline outline-2 -outline-offset-1 text-gray-700 bg-white text-[14px] transition-transform hover:scale-[1.03]">
            <IconBase width="16" height="16" name="filter" />
            <span>筛选房源</span>
            <div
              class="absolute right-[-8px] top-[-8px] bg-red-500 text-white px-[4px] py-[2px] rounded-full text-[11px]"
              v-if="isActiveFilter">选中</div>
          </div>
        </a-popover>
        <div
          class="flex items-center gap-[4px] rounded-full px-[12px] py-[8px] font-bold cursor-pointer text-white bg-black text-[14px] transition-transform hover:scale-[1.03]"
          @click="formStore.show()">
          <IconBase width="18" height="18" name="plus" />
          <span>添加房源</span>
        </div>
      </div>
    </nav>
    <div class="bg-white rounded px-[20px] py-[16px] border border-1 border-gray-100 mb-[12px]" ref="favoriteContainer" v-if="favoriteList.length">
      <h5 class="text-[16px]">收藏房源 ({{ favoriteTotalCount }})</h5>
      <div class="flex items-start gap-x-[12px] gap-y-[8px] text-[14px] mt-[12px] flex-wrap">
        <div
          class="border border-dashed border-gray-400 bg-gray-50 px-[8px] py-[6px] rounded cursor-pointer hover:border-gray-600"
          v-for="(item, index) in favoriteList" :key="index">
          <div class="cursor-pointer justify-between items-center flex gap-x-[12px] overflow-hidden" @click="showProfile(item.info)">
            <div class="w-[90px] h-[60px] rounded bg-gray-100 text-center">
              <img class="w-full h-full block rounded object-cover"
              :src="item.info.cover_img + '?imageMogr2/thumbnail/500x'" v-if="item.info.cover_img" />
              <span class="text-gray-300 leading-[60px] text-[12px]" v-else>无封面</span>
            </div>
            <div class="flex-1 overflow-hidden">
              <div class="font-bold text-blue-500 ml-[-6px] whitespace-nowrap overflow-hidden text-ellipsis">【{{item.info.xiaoqu_name }}】</div>
              <div class="inline-flex leading-none text-black border-black border-b whitespace-nowrap mt-[4px]">
                <span><span class="font-medium mx-[2px]">{{ item.info.building_no }}</span>栋</span>
                <span><span class="font-medium mx-[2px]">{{ item.info.unit_no }}</span>单元</span>
                <span v-if="item.info.room_no"><span class="font-medium mx-[2px]">{{ item.info.room_no }}</span>号</span>
                <span v-else>****</span>
              </div>
              <div class="flex items-center gap-x-[6px] mt-[6px]">
                <div class="flex items-center">
                  <span class="text-red-400 text-[16px] font-bold ">{{ item.info.price }}</span>
                  <span class="text-[13px] text-gray-500 ml-[1px]">万</span>
                </div>
                <div class="flex items-center">
                  <span class="text-gray-700 text-[14px] font-medium ">{{ item.info.area }}</span>
                  <span class="text-[13px] text-gray-500 ml-[1px]">m²</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="bg-white rounded  px-[20px] py-[16px] border border-1 border-gray-100">
      <div class="relative flex justify-between text-[16px]">
        <div class="flex items-center gap-x-[12px]">
          <div>房源列表<span v-if="totalCount">({{ totalCount }})</span></div>
          <div class="cursor-pointer text-[14px] mt-[1px]" :class="{ 'animate-spin': isRefreshing }"
            @click="handleRefresh" title="刷新">
            <ReloadOutlined />
          </div>
        </div>
        <div class="flex items-center gap-x-[12px] text-[14px] mt-[-4px]" v-if="counters">
          <div
            class="flex items-center gap-x-[4px] border border-black border-dashed rounded px-[8px] py-[4px] bg-gray-50 cursor-pointer"
            :class="{ 'border-solid border-blue-500 !bg-blue-500 text-white scale-[1.05]': activeGroup['publish_status'] === 99 }"
            @click="activeGroupToggle('publish_status', 99)"
          >
            <span>转公房源</span>
            <span
              class="bg-white border border-black text-center text-black text-[12px] font-medium leading-[16px] min-w-[18px] h-[18px] px-[2px] rounded-full"
              :class="{ 'text-blue-500 !bg-white border-blue-500': activeGroup['publish_status'] === 99 }"
            >
              {{ counters.public }}</span>
          </div>
          <div
            class="flex items-center gap-x-[4px] border border-black border-dashed rounded px-[8px] py-[4px] bg-gray-50 cursor-pointer"
            :class="{ 'border-solid border-blue-500 !bg-blue-500 text-white scale-[1.05]': activeGroup['publish_status'] === 0 }"
            @click="activeGroupToggle('publish_status', 0)"
          >
            <span>未上架</span>
            <span
              class="bg-white border border-black text-center text-black text-[12px] font-medium leading-[16px] min-w-[18px] h-[18px] px-[2px] rounded-full"
              :class="{ 'text-blue-500 !bg-white border-blue-500': activeGroup['publish_status'] === 0 }"
            >
              {{ counters.unpublished }}</span>
          </div>
          <div>
            <a-dropdown :trigger="['click']" placement="bottomRight">
              <a
                class="flex items-center border border-black border-dashed rounded px-[8px] py-[4px] bg-gray-50 cursor-pointer"
                :class="{ '!text-blue-600 !border-blue-600 !bg-blue-50': activeAudit }"
                @click.prevent
              >
                <span class="flex items-center" v-if="activeAudit">
                  <span>{{ activeAudit.label }}</span>
                  <span
                    class="border bg-white border-blue-500 text-center text-blue-500 text-[12px] font-medium leading-[16px] min-w-[18px] h-[18px] px-[2px] rounded-full ml-[4px]"
                  >
                    {{ counters.auditions[activeAudit.value] || 0 }}</span>
                </span>
                <span class="flex items-center" v-else>
                  <span>待审核</span>
                  <span
                    class="bg-white border border-black text-center text-black text-[12px] font-medium leading-[16px] min-w-[18px] h-[18px] px-[2px] rounded-full ml-[4px]"
                    :class="{ 'text-white !bg-red-400 border-red-500': counters.auditions['all'] > 0 }"
                  >
                    {{ counters.auditions['all'] || 0 }}</span>
                </span>
                <DownCircleFilled class="ml-[8px] text-[13px]" />
              </a>
              <template #overlay>
                <a-menu>
                  <a-menu-item :key="index" v-for="(item, index) in houseAuditConst.options" @click="auditItemClicked(item)">
                    <div
                      class="text-[15px] flex justify-between items-center gap-x-[12px] min-w-[110px] text-gray-700"
                      :class="{ '!text-blue-500': activeAudit && activeAudit.value === item.value }"
                    >
                      <span class="flex items-center">
                        <span>{{ item.label }}</span>
                        <span
                          class="bg-white border border-[currentColor] text-center text-[12px] font-medium leading-[16px] min-w-[18px] h-[18px] px-[2px] rounded-full ml-[8px]"
                        >{{ counters.auditions[item.value] || 0 }}</span>
                      </span>
                      <CheckOutlined class="text-[12px]" v-if="activeAudit && activeAudit.value === item.value" />
                    </div>
                  </a-menu-item>
                </a-menu>
              </template>
            </a-dropdown>
          </div>
          <div
            class="flex items-center gap-x-[4px] border border-black border-dashed rounded px-[8px] py-[4px] bg-gray-50 cursor-pointer"
            :class="{ 'border-solid border-blue-500 !bg-blue-500 text-white scale-[1.05]': activeGroup['publish_status'] === 2 }"
            @click="activeGroupToggle('publish_status', 2)"
          >
            <span>已上架</span>
            <span
              class="bg-white border border-black text-center text-black text-[12px] font-medium leading-[16px] min-w-[18px] h-[18px] px-[2px] rounded-full"
              :class="{ 'text-blue-500 !bg-white border-blue-500': activeGroup['publish_status'] === 2 }"
            >{{ counters.published }}</span>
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
                  <a-menu-item :key="index" v-for="(item, index) in houseSortConst.options" @click="sortItemClicked(item)">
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
        <a-table bordered :columns="columns" :data-source="houseList" :loading="tableLoading"
          :pagination="{
            total: totalCount,
            current: currentPage,
            pageSize: 30,
            showSizeChanger: false,
            showTotal: (total) => `共 ${total} 条`,
            onChange: handlePageChange
          }"
          :scroll="{ x: 1700 }"
          :row-class-name="(record) => record.id === activeRowId ? 'active-table-row' : ''"
        >
          <template #bodyCell="{ column, text, record }">
            <template v-if="column.dataIndex === 'name'">
              <div
                class="cursor-pointer justify-between items-center flex gap-x-[12px] overflow-hidden rounded-sm outline outline-transparent outline-offset-[6px]"
                :class="{'!outline-dashed !outline-purple-300': false}"
                @click="showProfile(record)">
                <div class="relative w-[90px] h-[64px] rounded bg-gray-100 text-center">
                  <img class="w-full h-full block rounded object-cover"
                  :src="record.cover_img + '?imageMogr2/thumbnail/500x'" v-if="record.cover_img" />
                  <span class="text-gray-300 leading-[60px] text-[12px]" v-else>无封面</span>
                  <span
                    class="leading-[15px] absolute top-0 left-0 font-medium text-white text-[10px] bg-red-500/90 px-[3px] rounded-sm"
                    v-if="record.is_open"
                  >转公房源</span>
                </div>
                <div class="flex-1 overflow-hidden">
                  <div class="font-bold text-blue-500 ml-[-6px] whitespace-nowrap overflow-hidden text-ellipsis">【{{record.xiaoqu_name }}】</div>
                  <div class="inline-flex leading-none text-black border-black border-b whitespace-nowrap">
                    <span><span class="font-medium mx-[2px]">{{ record.building_no }}</span>栋</span>
                    <span><span class="font-medium mx-[2px]">{{ record.unit_no }}</span>单元</span>
                    <span v-if="record.room_no"><span class="font-medium mx-[2px]">{{ record.room_no }}</span>号</span>
                    <span v-else>****</span>
                  </div>
                  <div class="flex items-center text-[12px] font-normal text-white mt-[4px] leading-none opacity-[.8] whitespace-nowrap grayscale-[.3] overflow-x-auto hide-scrollbar">
                    <span class="px-[4px] py-[2px] rounded bg-[#f85db0] scale-[.9]" v-if="record.videos.length">视频</span>
                    <span class="px-[4px] py-[2px] rounded bg-purple-400 scale-[.9]" v-if="record.vrs.length">VR</span>
                    <span class="px-[4px] py-[2px] rounded bg-[#b98a61] scale-[.9]" v-if="record.layout_imgs.length">户型图</span>
                    <span class="px-[4px] py-[2px] rounded bg-blue-400 scale-[.9]" v-if="record.totalImgCount">图片({{ record.totalImgCount }})</span>
                    <span class="px-[4px] py-[2px] rounded bg-red-400 scale-[.9]" v-if="record.publish_status !== 0 && !record.certificate_files.length">无房产证</span>
                  </div>
                </div>
              </div>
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
            <template v-if="column.dataIndex === 'status'">
              <span :class="'house-status-' + record.status">
                {{ houseStatusConst.get(record.status || 0)?.label }}
              </span>
              <div class="mt-[6px]">
                <span class="inline-flex items-center gap-x-[2px]" :class="'house-publish-status-' + record.publish_status">
                  <MobileOutlined />
                  <span>
                    {{  publishStatusConst.get(record.publish_status || 0)?.label }}
                  </span>
                </span>
              </div>
            </template>
            <template v-if="column.dataIndex === 'price'">
              <div class="flex items-center gap-x-[4px] leading-none">
                <span class="font-medium outline-[#c00] outline outline-1 text-[#c00] rounded-sm px-[4px] py-[3px] whitespace-nowrap">
                  {{ record.price }}<span class="ml-[2px] font-normal text-[12px]">万</span>
                </span>
                <span class="leading-none inline-flex items-center gap-x-[2px] text-[12px] font-medium scale-[.92] rounded px-[4px] py-[4px] whitespace-nowrap text-green-500 bg-green-100/70" :class="{'text-red-400 bg-red-100/70': record.price_change > 0 }" v-if="record.price_change">
                  <ArrowUpOutlined class="text-[10px]" :class="{'rotate-180': record.price_change < 0 }" />
                  <span>
                    {{ Math.abs(record.price_change) }}万
                  </span>
                </span>
              </div>
              <div class="text-[13px] mt-[3px]">
                <span class="font-medium">
                  {{ record.price ? (record.price * 10000 / record.area).toFixed(0) : '-' }}
                  <span class="font-normal text-[12px] text-gray-500">元/m²</span>
                </span>
              </div>
            </template>
            <template v-if="column.dataIndex === 'floor'">
              <span class="flex items-center text-[14px]">
                <span>{{ record.floor_index }}</span>
                <span class="text-gray-400 text-[12px] mx-[2px]">/</span>
                <span class="text-gray-600">{{ record.floor_total }}</span>
              </span>
            </template>
            <template v-if="column.dataIndex === 'area'">
              <span class="font-medium outline outline-[#333] outline-1 text-[#333] rounded-sm px-[4px]">{{ record.area }}<span class="ml-[2px] font-normal text-[12px]">m²</span></span>
              <div>
                <span class="text-gray-600 text-[13px]">
                  <span><span class="font-medium">{{ record.room_num }}</span>室/</span>
                  <span><span class="font-medium">{{ record.hall_num }}</span>厅/</span>
                  <span><span class="font-medium">{{ record.bath_num }}</span>卫/</span>
                  <span><span class="font-medium">{{ record.balcony_num }}</span>阳台</span>
                </span>
              </div>
            </template>
            <template v-if="column.dataIndex === 'marks_info'">
              <div class="flex flex-col items-start overflow-hidden leading-none gap-y-[3px]">
                <span class="max-w-full text-gray-600 text-[13px] p-[2px] border border-black whitespace-nowrap rounded-sm overflow-hidden text-ellipsis" :title="item.label" v-for="(item, index) in record.marks_info" :key="index">{{ item.label }}</span>
              </div>
            </template>
            <template v-if="column.dataIndex === 'owner'">
              <div class="flex items-center whitespace-nowrap gap-x-[4px]" v-if="record.related_users.owner">
                <User :user="record.related_users.owner" />
              </div>
            </template>
            <template v-if="column.dataIndex === 'keyholder'">
              <div class="flex items-center whitespace-nowrap gap-x-[4px]" v-if="record.related_users.keyholder">
                <User :user="record.related_users.keyholder" />
              </div>
            </template>
            <template v-if="column.dataIndex === 'creator'">
              <div class="flex items-center whitespace-nowrap gap-x-[4px]" v-if="record.related_users.creator">
                <User :user="record.related_users.creator" />
              </div>
            </template>
            <template v-if="column.dataIndex === 'created_at'">
              <span class="text-gray-500 text-[13px]">{{ formatDate(text) }}</span>
            </template>
          </template>
        </a-table>
      </div>
    </div>
  </section>
  <Profile v-model:open="profileState.show" :id="profileState.id" @update="onUpdate" />
</template>

<script setup>
import { reactive, onMounted, ref, watch } from 'vue';
import { useHouseFormStore } from '@/stores/form';
import { useTagsStore } from '@/stores/tags';
import { housesApi, accountApi } from '@/services'
import Profile from '@/components/house/Profile.vue'
import {
  ClearOutlined, CheckCircleOutlined,
  ReloadOutlined, MobileOutlined, DownCircleFilled,
  CheckOutlined, ArrowUpOutlined, ClockCircleOutlined
} from '@ant-design/icons-vue'
import {
  houseStatusConst, priceConst, areaConst,
  roomConst, directionConst, houseLevelConst, houseSortConst,
  decorationConst, floorFilterConst, publishStatusConst,
  priceChangeConst, houseAuditConst
} from '@/constants/form'
import { formatTimeAgo, formatDate, formatTimeRemaining } from '@/utils/helper'
import UserPicker from '@/components/UserPicker.vue'
import XiaoquPicker from '@/components/XiaoquPicker.vue'

const tagsStore = useTagsStore()
const houseTags = ref([])

const hasNext = ref(false)
const currentPage = ref(1)
const houseList = ref([])
const totalCount = ref(null)
const profileState = reactive({
  show: false,
  id: null
})

const favoriteList = ref([])
const favoriteTotalCount = ref(0)
const tableLoading = ref(true)
const isActiveFilter = ref(false)
const isRefreshing = ref(false)
const activeGroup = ref({})
const favoriteContainer = ref(null)
const activeSorter = ref(null)
const activeAudit = ref(null)
const activeRowId = ref(null)

const defaultFilterValues = {
  owner_id: null,
  creator_id: null,
  source_id: null,
  keyholder_id: null,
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
  price_change: [],
}
const filterState = ref({
  ...defaultFilterValues
})

const suggestResults = ref([])
const searchKeyword = ref('')

const handleSearch = async (val) => {
  val = val?.trim()
  if (!val) {
    setTimeout(() => {
      suggestResults.value = []
    }, 0)
    return
  }
  const res = await housesApi.search({
    keyword: val
  })
  if (res?.code === 0) {
    suggestResults.value = res.data.results
  }
}
const onSeachResultSelected = (id) => {
  showProfile({ id })
}
tagsStore.$subscribe((_, state) => {
  if (state.tags && state.tags['house']) {
    houseTags.value = state.tags['house'].map(item => ({
      value: item.id,
      label: item.label
    }))
  } else {
    houseTags.value = []
  }
})

const sortItemClicked = (item) => {
  if (activeSorter.value && activeSorter.value.value === item.value) {
    activeSorter.value = null
  } else {
    activeSorter.value = item
  }
  currentPage.value = 1
  if (isActiveFilter.value) {
    fetchHousesByFilter()
  } else {
    fetchList()
  }
}

const auditItemClicked = (item) => {
  if (activeAudit.value && activeAudit.value.value === item.value) {
    activeAudit.value = null
  } else {
    activeAudit.value = item
  }
  currentPage.value = 1
  if (isActiveFilter.value) {
    fetchHousesByFilter()
  } else {
    fetchList()
  }
}

const activeGroupToggle = (type, value) => {
  if (value !== activeGroup.value[type]) {
    activeGroup.value = {
      [type]: value
    }
    filterState.value['publish_status'] = [value]
  } else {
    activeGroup.value = {}
    filterState.value['publish_status'] = []
  }
}

onMounted(() => {
  tagsStore.getTags()
  fetchFavoriteList()
  fetchList()
  fetchCounters()
})

const fetchList = async () => {
  tableLoading.value = true
  const payload = {
    page: currentPage.value
  }
  if (activeSorter.value) {
    payload.sort = activeSorter.value.value
  }

  if (activeAudit.value) {
    payload.audit = activeAudit.value.value
  }

  const res = await housesApi.list(payload)
  if (res && res.code === 0) {
    const { results, next, count } = res.data
    hasNext.value = !!next
    houseList.value = results.map(item => {
      item.totalImgCount = [
        'livingroom_imgs',
        'bedroom_imgs',
        'diningroom_imgs',
        'kitchen_imgs',
        'bathroom_imgs',
        'balcony_imgs',
        'exterior_imgs',
        'other_imgs'
      ].reduce((total, key) => total + item[key].length, 0)

      if (item.latest_tracking_at && !item.is_open && item.publish_status === 2) {
        const duration = 14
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

const fetchFavoriteList = async () => {
  const res = await accountApi.favorites.list({
    type: 'house'
  })
  if (res && res.code === 0) {
    const { results, count } = res.data
    favoriteList.value = results
    favoriteTotalCount.value = count
  }
}
const counters = ref(null)
const fetchCounters = async () => {
  const res = await housesApi.counter()
  if (res && res.code === 0) {
    counters.value = res.data
  }
}

const formStore = useHouseFormStore()
const columns = [
  {
    title: '名称',
    dataIndex: 'name',
    fixed: true,
    width: 265
  },
  {
    title: '状态',
    dataIndex: 'status',
    width: 100
  },
  {
    title: '价格',
    dataIndex: 'price',
    width: 125
  },
  {
    title: '面积',
    dataIndex: 'area',
    width: 145
  },
  {
    title: '楼层',
    dataIndex: 'floor',
    width: 80
  },
  // {
  //   title: '倒计时',
  //   dataIndex: 'public_at',
  //   width: 120
  // },
  {
    title: '标签',
    dataIndex: 'marks_info',
    width: 120,
  },
  {
    title: '等级',
    dataIndex: 'level',
    width: 65
  },
  {
    title: '朝向',
    dataIndex: 'direction',
    width: 70,
    customRender: ({ text }) => {
      return directionConst.get(text)?.label || '-'
    }
  },
  {
    title: '装修',
    dataIndex: 'decoration',
    width: 80,
    customRender: ({ text }) => {
      return decorationConst.get(text)?.label || '-'
    }
  },
  {
    title: '最新跟进',
    dataIndex: 'latest_tracking',
    width: 150
  },
  {
    title: '出售方',
    dataIndex: 'owner',
    width: 100
  },
  {
    title: '钥匙方',
    dataIndex: 'keyholder',
    width: 100
  },
  {
    title: '首录方',
    dataIndex: 'creator',
    width: 100
  },
  {
    title: '录入时间',
    dataIndex: 'created_at',
    width: 120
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
      fetchHousesByFilter()
    } else {
      fetchList()
    }
  }
  fetchCounters()
}

const fetchHousesByFilter = async () => {
  tableLoading.value = true
  const payload = {
    ...filterState.value
  }
  if (activeSorter.value) {
    payload.sort = activeSorter.value.value
  }

  if (activeAudit.value) {
    payload.audit = activeAudit.value.value
  }

  const res = await housesApi.filter(currentPage.value, payload)
  if (res && res.code === 0) {
    const { results, next, count } = res.data
    hasNext.value = !!next
    houseList.value = results.map(item => {
      item.totalImgCount = [
        'livingroom_imgs',
        'bedroom_imgs',
        'diningroom_imgs',
        'kitchen_imgs',
        'bathroom_imgs',
        'balcony_imgs',
        'exterior_imgs',
        'other_imgs'
      ].reduce((total, key) => total + item[key].length, 0)

      if (item.latest_tracking_at && !item.is_open && !([0, 4].includes(item.status))) {
        const duration = 14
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

const hasActiveFilters = () => {
  if (
    filterState.value.owner_id ||
    filterState.value.creator_id ||
    filterState.value.inspector_id ||
    filterState.value.keyholder_id ||
    filterState.value.xiaoqu_id ||
    filterState.value.building_no ||
    filterState.value.unit_no
  ) return true

  // 检查数组类型的筛选条件是否有值
  const arrayFilters = [
    'status', 'ower_id', 'prices', 'areas', 'rooms', 'floors',
    'directions', 'decorations', 'marks', 'publish_status', 'level', 'price_change'
  ]

  return arrayFilters.some(key => filterState.value[key]?.length > 0)
}

const resetFilter = () => {
  filterState.value = {
    ...defaultFilterValues
  }
  isActiveFilter.value = false
}

const handlePageChange = (page) => {
  currentPage.value = page
  if (isActiveFilter.value) {
    fetchHousesByFilter()
  } else {
    fetchList()
  }
  fetchCounters()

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
    await fetchHousesByFilter()
  } else {
    await fetchList()
  }
  fetchCounters()
  setTimeout(() => {
    isRefreshing.value = false
  }, 1000)
}

watch(filterState, () => {
  currentPage.value = 1
  isActiveFilter.value = hasActiveFilters()
  if (isActiveFilter.value) {
    fetchHousesByFilter()
  } else {
    fetchList()
  }
  fetchCounters()
}, { deep: true })

</script>

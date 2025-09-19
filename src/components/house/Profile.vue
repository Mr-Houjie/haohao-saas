<template>
    <a-drawer v-model:open="isOpen" :title="house?.name" placement="right"
        width="90vw" :header-style="{ border: 'none', background: 'var(--color-bg)' }"
        :body-style="{ paddingTop: 0, background: 'var(--color-bg)' }" :mask-style="{ backdropFilter: 'blur(2px)' }"
        :closable="false">
        <a-spin :spinning="loading">
            <div class="min-h-[80vh] leading-none">
                <div v-if="house">
                    <div class="relative border border-1 border-gray-100 py-[12px] px-[20px] rounded bg-white">
                        <div class="cursor-pointer absolute right-[10px] top-[10px] p-[2px] text-gray-500 hover:text-gray-700"
                            @click="showBasicFormModal(['basic', 'related_trading'])" v-if="editable">
                            <IconBase width="12" height="12" name="setting" />
                        </div>
                        <div class="flex items-center">
                            <div class="text-[16px] font-medium flex items-center">
                                <span :class="'house-status-' + house.status">{{ house.statusLabel }}</span>
                                <div class="inline-flex items-center gap-x-[2px] ml-[6px]"
                                    :class="'house-publish-status-' + house.publish_status">
                                    <MobileOutlined />
                                    <span>
                                        {{ publishStatusConst.get(house.publish_status || 0)?.label }}
                                    </span>
                                </div>
                                <div
                                    class="flex items-center gap-x-[6px] text-[12px] font-normal text-gray-500 [&:not(:empty)]:before:content-['|'] before:text-gray-200 before:ml-[6px]">
                                    <span class="bg-white px-[6px] py-[3px] rounded border border-black text-black font-medium"
                                        v-for="(item, index) in house.marks_info" :key="index">{{ item.label }}</span>
                                </div>
                                <div
                                    class="flex items-center gap-x-[6px] text-[12px] font-normal text-white [&:empty]:hidden [&:not(:empty)]:before:content-['|'] before:text-gray-200 before:ml-[6px]">
                                    <span class="px-[6px] py-[4px] rounded bg-[#f85db0]"
                                        v-if="house.videos.length">视频</span>
                                    <span class="px-[6px] py-[4px] rounded bg-purple-400"
                                        v-if="house.vrs.length">VR</span>
                                    <span class="px-[6px] py-[4px] rounded bg-[#b98a61]"
                                        v-if="house.layout_imgs.length">户型图</span>
                                    <span class="px-[6px] py-[4px] rounded bg-blue-400" v-if="house.totalImgCount">图片({{
                                        house.totalImgCount }})</span>
                                </div>
                                <div
                                    class="flex items-center gap-x-[6px] text-[12px] font-normal text-gray-500 [&:not(:empty)]:before:content-['|'] before:text-gray-200 before:ml-[6px]">
                                    <span class="bg-gray-100 px-[6px] py-[4px] rounded"
                                        v-if="house.selectedLabel.holding_years">{{ house.selectedLabel.holding_years
                                        }}</span>
                                    <span class="bg-gray-100 px-[6px] py-[4px] rounded"
                                        v-for="(item, index) in house.tags" :key="index">{{ item }}</span>
                                </div>
                            </div>
                        </div>
                        <div class="text-[14px] text-gray-600 mt-[8px] min-h-[100px] flex flex-col gap-[12px]">
                            <div class="flex">
                                <div class="w-[180px] h-[110px] bg-gray-100 rounded shrink-0 overflow-hidden">
                                    <a-image-preview-group v-if="house.groupPreviewImages.length">
                                        <a-image :width="index === 0 ? 180 : 0" :height="index === 0 ? 110 : 0"
                                            :style="{ objectFit: 'cover', borderRadius: '4px', display: index === 0 ? 'block' : 'none' }"
                                            :src="item.url + '?imageMogr2/thumbnail/500x'" :preview="{ src: item.url }"
                                            v-for="(item, index) in house.groupPreviewImages" :key="index" />
                                    </a-image-preview-group>
                                    <div class="text-center leading-[110px] text-gray-400" v-else>无封面图</div>
                                </div>
                                <div class="flex flex-1 pl-[12px] gap-x-[12px] overflow-hidden">
                                    <div
                                        class="flex-[3] border border-gray-100 rounded px-[12px] py-[8px] leading-[20px] whitespace-nowrap max-w-[280px]">
                                        <div class="flex gap-x-[4px]">
                                            <div class="flex-[3]">
                                                <div class="text-[20px] font-bold text-red-400">
                                                    <span>{{ house.price }}</span>
                                                    <span class="text-[12px] font-normal">万</span>
                                                </div>
                                                <div class="text-gray-400 text-[12px] cursor-pointer flex gap-x-[3px] items-center"
                                                    @click="showPriceHistory">
                                                    <span>总价</span>
                                                    <span class="text-red-400">
                                                        <LineChartOutlined />
                                                    </span>
                                                </div>
                                            </div>
                                            <div class="flex-[3]">
                                                <div class="text-[15px] font-medium">
                                                    <span>{{ house.unit_price }}</span>
                                                    <span class="text-[12px] font-normal">元/m²</span>
                                                </div>
                                                <div class="text-gray-400 text-[12px]">单价</div>
                                            </div>
                                            <div class="flex-[2]">
                                                <div class="text-[15px] font-medium">
                                                    <span>{{ house.area }}</span>
                                                    <span class="text-[12px] font-normal">m²</span>
                                                </div>
                                                <div class="text-gray-400 text-[12px]">面积</div>
                                            </div>
                                        </div>
                                        <div class="flex mt-[8px] gap-x-[4px]">
                                            <div class="flex-[3]">
                                                <div class="text-[15px] font-medium">
                                                    {{ house.room_num }}室{{ house.hall_num }}厅{{ house.bath_num }}卫
                                                </div>
                                                <div class="text-gray-400 text-[12px]">房型</div>
                                            </div>
                                            <div class="flex-[3]">
                                                <div class="text-[15px] font-medium" v-if="house.floor_total">
                                                    <span>{{ house.floor_index }}/{{ house.floor_total }}</span>
                                                </div>
                                                <div class="text-gray-400" v-else>-</div>
                                                <div class="text-gray-400 text-[12px]">楼层</div>
                                            </div>
                                            <div class="flex-[2]">
                                                <div class="text-[15px] font-medium" v-if="house.defangRation">
                                                    <span>{{  house.defangRation }}</span>
                                                    <span class="text-[12px] font-normal">%</span>
                                                </div>
                                                <div class="text-gray-400" v-else>-</div>
                                                <div class="text-gray-400 text-[12px]">得房率</div>
                                            </div>
                                        </div>
                                    </div>
                                    <div class="flex flex-[4] gap-x-[12px] w-full overflow-x-auto shrink-0 hide-scrollbar">
                                        <div class="flex-[4] border border-gray-100 p-[10px] min-w-[380px] rounded">
                                            <div class="flex flex-col gap-y-[12px] text-[13px]">
                                                <div class="flex flex-1 whitespace-nowrap">
                                                    <div class="flex flex-1 gap-x-[6px] w-[33%]">
                                                        <span class="text-gray-400 min-w-[55px]">套内面积:</span>
                                                        <span class="font-medium" v-if="house.inner_area">{{
                                                            house.inner_area }}m²</span>
                                                        <span class="text-gray-400" v-else>-</span>
                                                    </div>
                                                    <div class="flex flex-1 gap-x-[6px] w-[33%]">
                                                        <span class="text-gray-400 min-w-[55px]">朝向:</span>
                                                        <span class="font-medium"
                                                            v-if="house.selectedLabel.direction">{{
                                                                house.selectedLabel.direction }}</span>
                                                        <span class="text-gray-400" v-else>-</span>
                                                    </div>
                                                    <div class="flex flex-1 gap-x-[6px] w-[33%]">
                                                        <span class="text-gray-400 min-w-[55px]">装修:</span>
                                                        <span class="font-medium"
                                                            v-if="house.selectedLabel.decoration">{{
                                                                house.selectedLabel.decoration }}</span>
                                                        <span class="text-gray-400" v-else>-</span>
                                                    </div>
                                                </div>
                                                <div class="flex">
                                                    <div class="flex flex-1 gap-x-[6px]">
                                                        <span class="text-gray-400 min-w-[55px]">房本年限:</span>
                                                        <span class="font-medium"
                                                            v-if="house.selectedLabel.holding_years">{{
                                                                house.selectedLabel.holding_years }}</span>
                                                        <span class="text-gray-400" v-else>-</span>
                                                    </div>
                                                    <div class="flex flex-1 gap-x-[6px]">
                                                        <span class="text-gray-400 min-w-[55px]">是否唯一:</span>
                                                        <span class="font-medium"
                                                            v-if="house.selectedLabel.is_unique">{{
                                                                house.selectedLabel.is_unique }}</span>
                                                        <span class="text-gray-400" v-else>-</span>
                                                    </div>
                                                    <div class="flex flex-1 gap-x-[6px]">
                                                        <span class="text-gray-400 min-w-[55px]">入住情况:</span>
                                                        <span class="font-medium"
                                                            v-if="house.selectedLabel.occupancy">{{
                                                                house.selectedLabel.occupancy }}</span>
                                                        <span class="text-gray-400" v-else>-</span>
                                                    </div>
                                                </div>
                                                <div class="flex">
                                                    <div class="flex flex-1 gap-x-[6px]">
                                                        <span class="text-gray-400 min-w-[55px]">看房时间:</span>
                                                        <span class="font-medium"
                                                            v-if="house.selectedLabel.viewing_time">{{
                                                                house.selectedLabel.viewing_time }}</span>
                                                        <span class="text-gray-400" v-else>-</span>
                                                    </div>
                                                    <div class="flex flex-1 gap-x-[6px]">
                                                        <span class="text-gray-400 min-w-[55px]">有无贷款:</span>
                                                        <span class="font-medium" v-if="house.selectedLabel.is_loan">{{
                                                            house.selectedLabel.is_loan }}</span>
                                                        <span class="text-gray-400" v-else>-</span>
                                                    </div>
                                                    <div class="flex flex-1 gap-x-[6px]">
                                                        <span class="text-gray-400 min-w-[55px]">是否抵押:</span>
                                                        <span class="font-medium"
                                                            v-if="house.selectedLabel.is_mortgage">{{
                                                                house.selectedLabel.is_mortgage }}</span>
                                                        <span class="text-gray-400" v-else>-</span>
                                                    </div>
                                                </div>
                                                <div class="flex">
                                                    <div class="flex flex-1 gap-x-[6px]">
                                                        <span class="text-gray-400 min-w-[55px]">优质等级:</span>
                                                        <span class="font-medium"
                                                            v-if="house.selectedLabel.level">{{
                                                                house.selectedLabel.level }}</span>
                                                        <span class="text-gray-400" v-else>-</span>
                                                    </div>
                                                    <div class="flex flex-[2] gap-x-[6px] overflow-hidden">
                                                        <span
                                                            class="text-gray-400 min-w-[55px] whitespace-nowrap">出售原因:</span>
                                                        <span
                                                            class=" text-gray-600 cursor-pointer whitespace-nowrap overflow-hidden text-ellipsis"
                                                            @click="showContent('出售原因', house.sell_reason)"
                                                            v-if="house.sell_reason">{{ house.sell_reason }}</span>
                                                        <span class="text-gray-300 text-[12px]" v-else>暂无内容</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div
                                            class="relative flex-1 border border-gray-100 p-[10px] rounded min-w-[200px] pt-[24px]">
                                            <div
                                                class="text-gray-600 mb-[4px] text-[12px] font-medium absolute top-0 left-0 bg-gray-100 py-[3px] px-[5px]">
                                                房源备注</div>
                                            <div class="text-[12px] text-gray-500 leading-[14px] text-ellipsis line-clamp-5 cursor-pointer"
                                                @click="showContent('房源备注', house.remark)" v-if="house.remark">{{
                                                    house.remark }}</div>
                                            <div class="text-gray-300 text-[12px] text-center leading-[70px]" v-else>🍃
                                                暂无内容
                                            </div>
                                        </div>
                                        <div
                                            class="relative flex-1 border border-gray-100 p-[10px] rounded min-w-[200px] pt-[24px]">
                                            <div
                                                class="text-gray-600 mb-[4px] text-[12px] font-medium absolute top-0 left-0 bg-gray-100 py-[3px] px-[5px]">
                                                房源推荐语</div>
                                            <div class="text-[12px] text-gray-500 leading-[14px] text-ellipsis line-clamp-5 cursor-pointer"
                                                @click="showContent('房源推荐语', house.evaluation)" v-if="house.evaluation">
                                                {{
                                                    house.evaluation }}</div>
                                            <div class="text-gray-300 text-[12px] text-center leading-[70px]" v-else>🍃
                                                暂无内容
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="flex gap-x-[12px] items-start mt-[12px]">
                        <div class="sticky top-0 left-0 w-[270px]">
                            <div
                                class="relative px-[12px] py-[12px] leading-[20px] rounded bg-red-50 border border-red-100 mb-[12px] overflow-hidden"
                                v-if="hasAuditMissons"
                            >
                                <div class="leading-none text-[12px] absolute left-0 top-0 bg-red-400 text-white px-[4px] py-[2px] rounded-br">请审核</div>
                                <div class="flex flex-wrap gap-[6px] pt-[12px]">
                                    <div class="hao-btn-outline w-full justify-center flex gap-x-[8px] !text-white !bg-red-500/80 !py-[7px]"
                                        @click="publishToggle(2)"
                                        v-if="house.publish_status === 1"
                                    >
                                        <MobileOutlined />
                                        <span>房源上架审核</span>
                                    </div>
                                    <div class="hao-btn-outline w-full justify-center flex gap-x-[8px] !text-white !bg-red-500/80 !py-[7px]"
                                        @click="showAuditInspection"
                                        v-if="house.inspection_info && !house.inspection_info.is_verified"
                                    >
                                        <VideoCameraOutlined />
                                        <span>实堪方资格审核</span>
                                    </div>
                                    <div class="hao-btn-outline w-full justify-center flex gap-x-[8px] !text-white !bg-red-500/80 !py-[7px]"
                                        @click="showKeyForm('audit')"
                                        v-if="house.key_info && !house.key_info.is_verified"
                                    >
                                        <KeyOutlined />
                                        <span>钥匙方资格审核</span>
                                    </div>
                                </div>
                            </div>
                            <div
                                class="px-[18px] py-[12px] leading-[20px] rounded bg-white border border-gray-100">
                                <div
                                    class="leading-none flex items-center justify-between border-b border-gray-100 pt-[4px] pb-[8px] mb-[8px]">
                                    <div class="text-[15px] font-medium">
                                        <span>联系人({{ house.contacts.length }})</span>
                                        <span
                                            class="cursor-pointer ml-[4px] px-[4px] py-[2px] text-[14px] font-medium text-blue-500 hover:text-blue-600"
                                            @click="addContact" v-if="editable">
                                            <PlusCircleOutlined />
                                        </span>
                                    </div>
                                    <div class="flex items-center">
                                        <div class="text-[12px]" v-if="house.contacts.length > 1">
                                            <span class="text-gray-300"
                                                :class="{ 'cursor-pointer !text-black': activeContactIndex > 0 }"
                                                @click="prevContact">
                                                <LeftOutlined />
                                            </span>
                                            <span class="ml-[2px] text-gray-300"
                                                :class="{ 'cursor-pointer !text-black': activeContactIndex < house.contacts.length - 1 }"
                                                @click="nextContact">
                                                <RightOutlined />
                                            </span>
                                        </div>
                                    </div>
                                </div>
                                <div class="relative" v-if="house.contacts.length">
                                    <div class="absolute right-0 top-0" v-if="editable">
                                        <a-dropdown :trigger="['click']">
                                            <a class="flex text-[18px] !text-gray-600" @click.prevent>
                                                <EllipsisOutlined />
                                            </a>
                                            <template #overlay>
                                                <a-menu>
                                                    <a-menu-item @click="editContact">
                                                        <a class="font-medium px-[24px]">编辑</a>
                                                    </a-menu-item>
                                                    <a-menu-item @click="delContact">
                                                        <a class="font-medium px-[24px] !text-red-400">删除</a>
                                                    </a-menu-item>
                                                </a-menu>
                                            </template>
                                        </a-dropdown>
                                    </div>
                                    <div class="flex flex-col gap-y-[8px]">
                                        <div class="flex items-center">
                                            <div class="min-w-[65px] text-gray-400">姓名</div>
                                            <div>
                                                <span>{{ house.contacts[activeContactIndex].name }}</span>
                                                <span class="text-gray-400 text-[12px] ml-[4px]"
                                                    v-if="[0, 1].includes(house.contacts[activeContactIndex].gender)">
                                                    ({{ genderConst.get(house.contacts[activeContactIndex].gender).label
                                                    }})
                                                </span>
                                            </div>
                                        </div>
                                        <div class="flex">
                                            <div class="min-w-[65px] text-gray-400">电话</div>
                                            <div
                                                :class="{ 'text-gray-400': !house.contacts[activeContactIndex].phone }">
                                                {{ house.contacts[activeContactIndex].phone || '-' }}</div>
                                        </div>
                                        <div class="flex">
                                            <div class="min-w-[65px] text-gray-400">微信号</div>
                                            <div
                                                :class="{ 'text-gray-400 font-normal': !house.contacts[activeContactIndex].weixin }">
                                                {{ house.contacts[activeContactIndex].weixin || '-' }}
                                            </div>
                                        </div>
                                        <div class="flex">
                                            <div class="min-w-[65px] text-gray-400">联系备注</div>
                                            <div class="whitespace-nowrap overflow-hidden text-ellipsis cursor-pointer"
                                                @click="showContent('联系备注', house.contacts[activeContactIndex].remark)"
                                                v-if="house.contacts[activeContactIndex].remark">
                                                {{ house.contacts[activeContactIndex].remark }}
                                            </div>
                                            <div class="text-gray-400" v-else>-</div>
                                        </div>
                                    </div>
                                </div>
                                <div class="relative">
                                    <div
                                        class="text-[15px] font-medium border-b border-gray-100 pb-[8px] mb-[8px] mt-[12px]">
                                        相关方</div>
                                    <!-- <div class="cursor-pointer absolute leading-none right-0 top-0 p-[2px] text-gray-500 hover:text-gray-700"
                                        @click="showBasicFormModal(['related_user'])" v-if="editable">
                                        <IconBase width="12" height="12" name="setting" />
                                    </div> -->
                                    <div class="flex flex-col gap-y-[8px]">
                                        <div class="flex flex-1">
                                            <div class="min-w-[65px] text-gray-400">出售方</div>
                                            <div class="flex flex-1 items-center gap-x-[6px] justify-between">
                                                <User :user="house.related_users.owner" show-alias v-if="house.related_users.owner" />
                                                <span class="text-gray-400 font-normal" v-else>-</span>
                                                <div class="cursor-pointer leading-none p-[2px] text-gray-400 hover:text-gray-700"
                                                    @click="showOwnerForm" v-if="editable">
                                                    <IconBase width="12" height="12" name="setting" />
                                                </div>
                                            </div>
                                        </div>
                                        <div class="flex flex-1">
                                            <div class="min-w-[65px] text-gray-400">实堪方</div>
                                            <div class="flex flex-1 items-center gap-x-[6px] justify-between">
                                                <div class="relative" v-if="house.related_users.inspector">
                                                    <div
                                                        class="absolute top-[-1px] bottom-[-1px] right-[-3px] left-[-3px] outline-gray-400 outline-dashed rounded-full bg-gray-100"
                                                        v-if="house.inspection_info && !house.inspection_info.is_verified"
                                                    >
                                                        <span class="leading-none absolute right-[-20px] top-[-10px] text-[12px] bg-gray-400 text-white rounded-full py-[2px] px-[4px] scale-[.8]">审核中</span>
                                                    </div>
                                                    <User class="relative" :user="house.related_users.inspector" show-alias />
                                                </div>
                                                <span class="leading-none text-blue-400 font-medium text-[13px] flex gap-x-[6px] cursor-pointer border-b border-transparent hover:border-blue-400"
                                                    @click="showInspectorForm"
                                                    v-else
                                                >
                                                    <VideoCameraOutlined />
                                                    <span>我是实堪方</span>
                                                </span>
                                                <span class="cursor-pointer leading-none p-[2px] text-gray-400 hover:text-red-500"
                                                    @click="removeInspector"
                                                    v-if="house.related_users.inspector && canDeleteInspector"
                                                >
                                                    <DeleteOutlined />
                                                </span>
                                            </div>
                                        </div>
                                        <div class="flex flex-1 items-center">
                                            <div class="min-w-[65px] text-gray-400">钥匙方</div>
                                            <div class="flex flex-1 items-center gap-x-[6px] justify-between leading-none">
                                                <div class="relative" v-if="house.related_users.keyholder">
                                                    <div
                                                        class="absolute top-[-1px] bottom-[-1px] right-[-3px] left-[-3px] outline outline-gray-400 outline-dashed rounded-full bg-gray-100"
                                                        v-if="house.key_info && !house.key_info.is_verified"
                                                    >
                                                        <span class="leading-none absolute right-[-20px] top-[-10px] text-[12px] bg-gray-400 text-white rounded-full py-[2px] px-[4px] scale-[.8]">审核中</span>
                                                    </div>
                                                    <User class="relative" :user="house.related_users.keyholder" />
                                                </div>
                                                <div class="text-blue-400 font-medium text-[12px] flex gap-x-[6px]">
                                                    <span class="flex gap-x-[6px] text-[13px] cursor-pointer border-b border-transparent hover:border-blue-400" @click="showKeyForm('create')" v-if="!house.key_id">
                                                        <KeyOutlined />
                                                        <span>添加钥匙</span>
                                                    </span>
                                                    <template v-if="house.key_id && canViewAndEditHouseKey">
                                                        <span class="cursor-pointer border-b border-transparent hover:border-blue-400" @click="showKeyForm('view')">查看</span>
                                                        <span class="cursor-pointer border-b border-transparent hover:border-blue-400" @click="showKeyForm('edit')">编辑</span>
                                                    </template>
                                                </div>
                                            </div>
                                        </div>
                                        <div class="flex">
                                            <div class="min-w-[65px] text-gray-400">首录方</div>
                                            <div class="flex items-center gap-x-[6px]">
                                                <User :user="house.related_users.creator" show-alias v-if="house.related_users.creator" />
                                                <span class="text-gray-400 font-normal" v-else>-</span>
                                            </div>
                                        </div>
                                        <div class="border-t border-gray-100 pt-[12px] flex flex-col gap-y-[8px]">
                                            <div class="flex">
                                                <div class="min-w-[65px] text-gray-400">录入时间</div>
                                                <div>
                                                    <a-tooltip placement="topLeft" :title="house.created_at">
                                                        <span class="font-medium">{{ formatTimeAgo(house.created_at) }}</span>
                                                        <InfoCircleOutlined class="ml-[6px] !text-gray-300 text-[12px]" />
                                                    </a-tooltip>
                                                </div>
                                            </div>
                                            <div class="flex">
                                                <div class="min-w-[65px] text-gray-400">最新跟进</div>
                                                <div class="flex items-center gap-x-[6px]">
                                                    <a-tooltip placement="topLeft" :title="house.latest_tracking.created_at" v-if="house.latest_tracking">
                                                        <span class="font-medium">{{ formatTimeAgo(house.latest_tracking.created_at) }}</span>
                                                        <InfoCircleOutlined class="ml-[6px] !text-gray-300 text-[12px]" />
                                                    </a-tooltip>
                                                    <span class="text-gray-400" v-else>无跟进</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div
                                    class=" text-gray-600 text-[15px] font-medium border-t border-gray-100 pt-[8px] mt-[12px] mb-[8px]">
                                    快捷操作</div>

                                <div class="flex gap-[10px] whitespace-nowrap flex-wrap text-[13px]">
                                    <div class="hao-btn-outline flex gap-x-[4px] !text-blue-500 !bg-blue-50/50"
                                        @click="onFavoriteChange">
                                        <StarFilled v-if="house.is_favorite" />
                                        <StarOutlined v-else />
                                        <span>{{ house.is_favorite ? '取消收藏' : '收藏' }}</span>
                                    </div>
                                    <div class="hao-btn-outline flex gap-x-[4px] !text-red-400 !bg-red-50/50"
                                        @click="showStatusForm" v-if="editable">
                                        <SwapOutlined />
                                        <span>改状态</span>
                                    </div>
                                    <!-- <div class="hao-btn-outline flex gap-x-[4px] !text-red-400" v-if="house.status !== 2"
                                            @click="showDisableStatusForm">
                                            <WarningOutlined />
                                            <span>无效房源</span>
                                        </div> -->
                                    <!-- <div class="hao-btn-outline flex gap-x-[4px] !text-gray-600" @click="onSubmit">
                                            <HistoryOutlined />
                                            <span>操作记录</span>
                                        </div> -->
                                </div>
                                <div
                                    class="border-t border-gray-100 pt-[8px] mt-[12px] flex justify-between items-center">
                                    <span class="text-gray-600 text-[15px] font-medium ">
                                        <span>小程序</span>
                                    </span>
                                </div>

                                <div class="flex gap-[6px] whitespace-nowrap flex-wrap text-[13px] pt-[8px]">
                                    <div class="hao-btn-outline flex gap-x-[4px] !text-purple-600 !bg-purple-50/100 !py-[7px]"
                                        @click="publishToggle(1)" v-if="house.publish_status === 0 && editable">
                                        <MobileOutlined />
                                        <span>申请上架房源到小程序</span>
                                    </div>
                                    <div class="flex flex-1 gap-x-[4px] text-gray-400"
                                        v-if="house.publish_status === 1">
                                        <span>房源上架审核中......</span>
                                    </div>
                                    <div class="hao-btn-outline flex gap-x-[4px] !text-blue-400 !bg-blue-50 !py-[7px] px-[12px] rounded"
                                        v-if="house.publish_status === 2" @click="showPreviewQrcode">
                                        <QrcodeOutlined />
                                        <span>房源已上架｜点击预览</span>
                                    </div>
                                    <div class="hao-btn-outline flex gap-x-[4px] !text-purple-600 !bg-purple-50/100 !py-[7px]"
                                        @click="publishToggle(0)"
                                        v-if="house.publish_status === 2 && editable">
                                        <MobileOutlined />
                                        <span>从小程序下架该房源</span>
                                    </div>
                                </div>
                            </div>
                            <!-- <div class="border border-gray-100 mt-[12px] bg-white rounded p-[18px]">
                                <div class="font-medium">房源维护完善度</div>
                            </div> -->

                            <div class="mt-[12px] text-gray-300 text-[13px]" v-if="house.verify_code">
                                <span>房源核验码</span>
                                <span class="ml-[8px]">{{ house.verify_code }}</span>
                            </div>
                        </div>
                        <div class="flex flex-1 flex-col gap-y-[12px] min-w-0">

                            <div class="border border-gray-100 p-[18px] rounded bg-white">
                                <div class="flex items-center justify-between">
                                    <div class="text-[16px] font-medium">跟进记录({{ totalTrackingCount }})</div>
                                    <div
                                        class="cursor-pointer text-[12px] px-[10px] py-[4px] rounded-full hover:outline">
                                    </div>
                                </div>
                                <div class="text-[14px] text-gray-600 mt-[12px]">
                                    <div class="border-b border-gray-100 py-[12px] last:border-0"
                                        v-for="(item, index) in tracking" :key="index">
                                        <div class="text-blue-500">
                                            <CheckCircleOutlined />
                                            <span class="font-medium">【{{ item.label }}】</span>
                                        </div>
                                        <div class="mt-[12px] text-gray-700 leading-[18px]">
                                            <span v-for="(content, index) in item.contents" :key="index">
                                                <template v-if="content?.type == '@'">
                                                    <User type="@" :user="item.mentions[content.name]" />
                                                </template>
                                                <template v-else>
                                                    {{ content }}
                                                </template>
                                            </span>
                                        </div>
                                        <div class="flex gap-[12px] mt-[12px]" v-if="item.attachments.length">
                                            <a-image-preview-group>
                                                <a-image :width="80" :height="80"
                                                    :style="{ objectFit: 'cover', borderRadius: '4px' }"
                                                    :src="image + '?imageMogr2/thumbnail/200x'" :preview="{ src: image }"
                                                    v-for="(image, index) in item.attachments" :key="index" />
                                            </a-image-preview-group>
                                        </div>
                                        <div class="flex items-center mt-[10px] text-gray-400 text-[13px]">
                                            <div class="flex items-center gap-x-[8px]">
                                                <User :user="item.creator" show-alias />
                                            </div>
                                            <div class="ml-[12px]">
                                                <span class="mr-[12px]">{{ formatTimeAgo(item.created_at) }}</span>
                                                <span>{{ item.created_at }}</span>
                                            </div>
                                        </div>
                                    </div>

                                    <div class="my-[24px]" v-if="tracking.length === 0">
                                        <div class="text-center text-gray-300 mt-[24px] text-[12px]">🍃 暂无跟进记录</div>
                                    </div>
                                    <div class="mt-[12px] text-right" v-if="totalTrackingCount > 3">
                                        <a-pagination size="small" v-model:current="currentTrackingPage" :pageSize="3"
                                            :total="totalTrackingCount" show-less-items
                                            @change="onTrackingPageChange" />
                                    </div>
                                </div>
                            </div>

                            <div class="border border-gray-100 p-[18px] rounded bg-white">
                                <div class="flex items-center justify-between">
                                    <div class="text-[16px] font-medium">相册信息</div>
                                </div>
                                <div class="text-[14px] text-gray-600 mt-[12px]">
                                    <AttachmentManager type="image" :id="props.id" :attachments="groupPhotos"
                                        :tabs="photoConst.options" :editable="editable" @update="onUpdate" />
                                </div>
                            </div>

                            <div class="border border-gray-100 p-[18px] rounded bg-white">
                                <div class="flex items-center justify-between">
                                    <div class="text-[16px] font-medium">附件信息</div>
                                </div>
                                <div class="text-[14px] text-gray-600 mt-[12px]">
                                    <AttachmentManager type="file" :id="props.id" :attachments="groupFiles"
                                        :tabs="fileConst.options" :editable="editable" @update="onUpdate" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </a-spin>
        <template #extra>
            <div class="flex gap-[12px] text-[14px] leading-none">
                <div class="hao-btn flex items-center gap-[6px] text-white"
                    :class="{ '!text-blue-300 !bg-blue-100': house.publish_status !== 2 }" title="小程序预览"
                    @click="showPreviewQrcode" v-if="house">
                    <QrcodeOutlined />
                    <!-- <span>预览</span> -->
                </div>
                <div class="hao-btn flex items-center gap-[6px] !bg-red-400" @click="showPriceForm" v-if="editable">
                    <MoneyCollectOutlined />
                    <span>调价格</span>
                </div>
                <div class="hao-btn flex items-center gap-[6px] !text-black !bg-white outline outline-2 -outline-offset-1"
                    @click="showBasicFormModal()" v-if="editable">
                    <IconBase width="14" height="14" name="setting" />
                    <span>编辑资料</span>
                </div>
                <div class="hao-btn flex items-center gap-[6px] !bg-black" @click="showTrackingForm">
                    <FormOutlined />
                    <span>写跟进</span>
                </div>
            </div>
            <div class="absolute text-gray-100 top-[4px] left-[-30px] cursor-pointer hover:text-white transition-transform hover:scale-[1.05] active:scale-[.98]"
                @click="close">
                <IconBase width="24" height="24" name="close" />
            </div>
        </template>
    </a-drawer>
    <StatusForm v-model:open="isStatusOpen" @update="onStatusUpdate" :id="house.id" :payload="statusFormPayload"
        v-if="house" />
    <TrackingForm v-model:open="isTrackingOpen" @update="onTrackingUpdate" :id="house.id" v-if="house" />
    <PriceForm v-model:open="isPriceModalOpen" @update="onUpdate" :id="house.id" :payload="priceFormPayload"
        v-if="house" />
    <ContactForm v-model:open="isContactModalOpen" @update="onUpdate" :id="house.id" :payload="contactFormPayload"
        v-if="house" />
    <MiniQrCodeModal title="小程序预览" v-model:open="isPreviewQrcodeOpen" :qrcode-url="previewQrcodeUrl" />
    <KeyForm v-model:open="isKeyFormModalOpen" @update="onUpdate" :id="house.id" :key-id="house.key_id" :mode="keyFormMode" v-if="house" />
    <OwnerForm v-model:open="isOwerFormModalOpen" @update="onUpdate" :id="house.id" :payload="ownerFormPayload" v-if="house" />
    <InspectorForm v-model:open="isInspectorFormModalOpen" :payload="inspectionFormPayload" @update="onUpdate" :id="house.id" :inspection-id="house.inspection_id" v-if="house" />
</template>

<script setup>
import { housesApi, accountApi, proxyApi } from "@/services";
import { ref, watch, computed, onMounted, h } from 'vue';
import { genderConst, houseLevelConst, key4all } from '@/constants/form';
import { message, Modal } from 'ant-design-vue';
import {
    StarOutlined, StarFilled,
    SwapOutlined, FormOutlined, CheckCircleOutlined,
    MobileOutlined, MoneyCollectOutlined, KeyOutlined,
    LineChartOutlined, MessageOutlined, EllipsisOutlined,
    QrcodeOutlined, LeftOutlined, RightOutlined, PlusCircleOutlined,
    VideoCameraOutlined, DeleteOutlined, InfoCircleOutlined
} from '@ant-design/icons-vue'
import { formatTimeAgo, fileType, formatDate, parseContentMentions } from '@/utils/helper'
import StatusForm from './StatusForm.vue'
import TrackingForm from './TrackingForm.vue'
import ContactForm from './ContactForm.vue'
import KeyForm from './KeyForm.vue';
import { useHouseFormStore } from '@/stores/form'
import AttachmentManager from "./AttachmentManager.vue"
import PriceForm from "./PriceForm.vue"
import MiniQrCodeModal from "../MiniQrCodeModal.vue";
import OwnerForm from "./OwnerForm.vue";
import { useUserStore } from '@/stores/user';

import {
    directionConst,
    decorationConst,
    houseStatusConst,
    photoConst, fileConst, boolConst,
    occupancyConst,
    viewingTimeConst,
    propertyYearConst,
    publishStatusConst
} from '@/constants/form'
import { PERMISSIONS } from "@/config";
import InspectorForm from "./InspectorForm.vue";

const props = defineProps({
    open: Boolean,
    id: String
})

const userStore = useUserStore()

const isStatusOpen = ref(false)
const isTrackingOpen = ref(false)
const isPriceModalOpen = ref(false)
const priceFormPayload = ref({})
const isContactModalOpen = ref(false)
const contactFormPayload = ref({})
const isKeyFormModalOpen = ref(false)
const ownerFormPayload = ref({})
const isOwerFormModalOpen = ref(false)
const keyFormMode = ref('')
const isInspectorFormModalOpen = ref(false)
const inspectionFormPayload = ref({})

const loading = ref(false)
const house = ref(null)
const tracking = ref([])
const statusFormPayload = ref({})
const groupPhotos = ref({})
const groupFiles = ref({})
const currentTrackingPage = ref(1)
const totalTrackingCount = ref(0)

const isPreviewQrcodeOpen = ref(false)
const previewQrcodeUrl = ref('')
const editable = ref(false)
const activeContactIndex = ref(0)
const hasHouseAuditPermisson = ref(false)
const hasAuditMissons = ref(false)
const canViewAndEditHouseKey = ref(false)
const canDeleteInspector = ref(false)

const prevContact = () => {
    if (activeContactIndex.value > 0) {
        activeContactIndex.value--
    }
}

const nextContact = () => {
    if (activeContactIndex.value < house.value.contacts.length - 1) {
        activeContactIndex.value++
    }
}

const addContact = () => {
    contactFormPayload.value = {}
    isContactModalOpen.value = true
}
const editContact = () => {
    const contactInfo = house.value.contacts[activeContactIndex.value]
    contactFormPayload.value = contactInfo
    isContactModalOpen.value = true
}

const delContact = () => {
    const contact = house.value.contacts[activeContactIndex.value]
    Modal.confirm({
        title: '确认',
        content: `确认删除联系人【${contact.name}】吗？`,
        okText: '确认删除',
        okType: 'danger',
        cancelText: '取消',
        onOk: async () => {
            const res = await housesApi.contacts.delete(contact.id)
            if (res && res.code === 0) {
                message.success('删除成功')
                activeContactIndex.value = 0
                onUpdate(false)
            }
        }
    })
}

const removeInspector = () => {
    Modal.confirm({
        title: '确认',
        content: `确认删除本房源实堪方吗？`,
        okText: '确认删除',
        okType: 'danger',
        cancelText: '取消',
        onOk: async () => {
            const res = await housesApi.inspection.delete(house.value.inspection_id)
            if (res && res.code === 0) {
                message.success('删除成功')
                onUpdate(false)
            }
        }
    })
}

const showStatusForm = () => {
    statusFormPayload.value = {
        status: house.value.status
    }
    isStatusOpen.value = true
}
const showTrackingForm = () => {
    isTrackingOpen.value = true
}
const showPriceForm = () => {
    priceFormPayload.value = {
        price: house.value.price
    }
    isPriceModalOpen.value = true
}

const showKeyForm = (mode) => {
    keyFormMode.value = mode
    isKeyFormModalOpen.value = true
}

const showOwnerForm = () => {
    ownerFormPayload.value = {
        owner: house.value.related_users?.owner
    }
    isOwerFormModalOpen.value = true
}

const showInspectorForm = () => {
    inspectionFormPayload.value = {
        mode: 'create'
    }
    isInspectorFormModalOpen.value = true
}

const showAuditInspection = () => {
    inspectionFormPayload.value = {
        mode: 'audit',
        data: house.value.inspection_info
    }
    isInspectorFormModalOpen.value = true
}

const showPreviewQrcode = async () => {
    if (house.value.publish_status !== 2) {
        showContent('小程序预览', '请先提交房源上架申请，通过后可进行预览')
        return
    }
    housesApi.attachments.uploadSign(props.id)
    const res = await proxyApi.housePreview({
        id: props.id
    })
    if (res && res.code === 0 && res.data.qrcode) {
        previewQrcodeUrl.value = res.data.qrcode
        isPreviewQrcodeOpen.value = true
    } else {
        message.error(res?.data.msg)
    }
}

const houseBasicFromStore = useHouseFormStore()
const showBasicFormModal = (groups = []) => {
    houseBasicFromStore.show({
        ...house.value,
        editGroups: groups
    })
}

const showContent = (title, content) => {
    Modal.info({
        icon: h(MessageOutlined),
        title,
        content
    });
}

const publishToggle = (status) => {
    let content = ''
    if (status === 0) {
        content = '确定将该房源从小程序里下架吗？'
    } else if (status === 1) {
        const images = house.value.groupPreviewImages
        if (!images || images.length === 0) {
            showContent('提示', '缺少房源图片，请补充相关资料后再提交申请')
            return
        }
        if (!house.value.related_users?.owner) {
            showContent('提示', '缺少出售方信息，请补充相关信息后再提交申请')
            return
        }
        content = '确定提交房源上架申请吗？'
    } else if (status === 2) {
        content = '确定通过该房源的上架申请吗？'
    }
    if (!content) {
        return
    }
    Modal.confirm({
        title: '提示',
        content,
        okText: '确定',
        cancelText: '取消',
        onOk: async () => {
            const res = await housesApi.pubAction(house.value.id, {
                status
            })
            if (res && res.code === 0) {
                message.success('操作成功')
                onUpdate()
            }
        }
    })
}

const showPriceHistory = () => {
    const priceHistory = house.value.price_his || []
    if (priceHistory.length === 0) {
        showContent('调价记录', '暂无价格变更记录')
        return
    }
    const content = priceHistory.map((item) => {
        const [created_at, price] = item
        const timedate = formatDate(created_at)
        const timeAgo = formatTimeAgo(created_at)
        return `<div style="display:flex;margin-bottom:4px;white-space:nowrap;justify-content:space-between;">
            <div style="color:#888;">
               <span style="display:inline-block;">${timedate}</span>
               <span style="display:inline-block;margin-left:4px;">(${timeAgo})</span>
            </div>
            <div style="font-weight:medium;"><span>【${price}万】</span></div>
        </div>`
    }).join('')
    showContent(`调价记录(${priceHistory.length})`, h('div', {
        innerHTML: content
    }))
}

const emit = defineEmits(['update:open', 'update'])

const isOpen = computed({
    get: () => props.open,
    set: (val) => emit('update:open', val)
})

const close = () => {
    emit('update:open', false)
}

const fetchHouseInfo = async () => {
    if (!props.id) return

    loading.value = true
    try {
        const res = await housesApi.detail(props.id)
        if (res?.code === 0) {
            const {
                xiaoqu_name, building_no, unit_no, room_no, price, area,
                is_loan, is_mortgage, occupancy, is_unique, decoration,
                viewing_time, direction, holding_years, related_users,
                key_info, inspection_info
            } = res.data

            if (!related_users?.keyholder && key_info) {
                res.data.related_users.keyholder = key_info.user
            }

            if (!related_users?.inspector && inspection_info) {
                res.data.related_users.inspector = inspection_info.user
            }

            house.value = res.data
            house.value.name = `【${xiaoqu_name}】${building_no}栋${unit_no}单元${room_no ? room_no + '号' : '****'}`
            house.value.unit_price = price ? (price * 10000 / area).toFixed(0) : '-'
            house.value.selectedLabel = {
                direction: directionConst.get(direction)?.label,
                decoration: decorationConst.get(decoration)?.label,
                is_loan: boolConst.get(is_loan)?.label,
                is_mortgage: boolConst.get(is_mortgage)?.label,
                is_unique: boolConst.get(is_unique)?.label,
                occupancy: occupancyConst.get(occupancy)?.label,
                viewing_time: viewingTimeConst.get(viewing_time)?.label,
                holding_years: propertyYearConst.get(holding_years)?.label,
                level: houseLevelConst.get(house.value.level)?.label,
            }
            if (res.data.inner_area) {
                house.value.defangRation = (res.data.inner_area / res.data.area * 100).toFixed(1)
            }
            const groupAllPhotos = []
            const imgs_order = res.data.imgs_order || []
            const sortable_types = photoConst.options.filter(item => item.sortable).map(item => item.value)
            const sortable_images = []
            photoConst.options.forEach(option => {
                if (option.value) {
                    const photos = (res.data[option.value] || []).map((item, index) => {
                        let url = item,
                            type = '',
                            name = '',
                            cover = '',
                            order = 0
                        
                        if (typeof item === 'object') {
                            url = item.url
                            cover = item.cover
                        }
                        const key = option.value
                        if (key === 'vrs') {
                            type = 'vr'
                            name = 'https://...' + url.split('/').pop().slice(-8)
                        } else {
                            type = fileType(url)
                            name = url.split('/').pop().slice(-12)
                        }
                        const thumbnail = (cover || url) + '?imageMogr2/thumbnail/500x'

                        const order_index = imgs_order.indexOf(`${key}.${index}`)
                        if (order_index !== -1) {
                            order = imgs_order.length - order_index
                        }
                        return {
                            url,
                            key,
                            type,
                            name,
                            cover,
                            thumbnail,
                            label: option.label,
                            order
                        }
                    }).sort((a, b) => b.order - a.order)
                    groupPhotos.value[option.value] = photos
                    if (sortable_types.includes(option.value)) {
                        sortable_images.push(...photos)
                    } else {
                        groupAllPhotos.push(...photos)
                    }
                }
            })
            groupPhotos.value[key4all] = groupAllPhotos.concat(sortable_images.sort((a, b) => b.order - a.order))

            // 用于预览
            const groupPreviewImages = groupAllPhotos.filter(item => item.type === 'img')
            if (house.value.cover_img) {
                const findIndex = groupPreviewImages.findIndex(item => item.url === house.value.cover_img)
                if (findIndex !== -1) {
                    groupPreviewImages.splice(findIndex, 1)
                }
                groupPreviewImages.unshift({
                    url: house.value.cover_img,
                })
            }
            house.value.groupPreviewImages = groupPreviewImages

            house.value.totalImgCount = [
                'livingroom_imgs',
                'bedroom_imgs',
                'diningroom_imgs',
                'kitchen_imgs',
                'bathroom_imgs',
                'balcony_imgs',
                'exterior_imgs',
                'other_imgs'
            ].reduce((total, key) => total + res.data[key].length, 0)

            const groupAllFiles = []
            fileConst.options.forEach(option => {
                if (option.value) {
                    const files = (res.data[option.value] || []).map(item => ({
                        url: item,
                        key: option.value,
                        type: fileType(item),
                        name: item.split('/').pop().slice(-12),
                        label: option.label,
                        thumbnail: item + '?imageMogr2/thumbnail/500x'
                    }))
                    groupFiles.value[option.value] = files
                    groupAllFiles.push(...files)
                }
            })
            groupFiles.value[key4all] = groupAllFiles

            house.value.status = res.data.status || 0
            house.value.statusLabel = houseStatusConst.get(res.data.status || 0).label
            house.value.marks_info = (res.data.marks_info || []).map(item => {
                return {
                    value: item.id,
                    label: item.label
                }
            })

            const userInfo = userStore.user
            editable.value = userInfo.isAdmin || userInfo.id === related_users.creator?.id || userInfo.id === related_users.owner?.id
            hasHouseAuditPermisson.value = await userStore.hasPermission(PERMISSIONS.HOUSE_AUDIT)
            if (hasHouseAuditPermisson.value) {
                hasAuditMissons.value = (
                    key_info && !key_info.is_verified ||
                    inspection_info &&!inspection_info.is_verified ||
                    res.data.publish_status === 1
                )
            }
            canViewAndEditHouseKey.value = userInfo.isAdmin || userInfo.id === key_info?.user.id
            canDeleteInspector.value = userInfo.isAdmin || userInfo.id === inspection_info?.user.id
        }
    } finally {
        loading.value = false
    }
}

const fetchTracking = async (page = 1) => {
    if (!props.id) return
    const res = await housesApi.tracking.list({
        house_id: props.id,
        page
    }).catch(() => { })
    if (res?.code === 0) {
        tracking.value = res.data.results.map(item => {
            if (item.mentions) {
                const keys = Object.keys(item.mentions)
                item.contents = parseContentMentions(item.content, keys)
            } else {
                item.contents = [item.content]
            }
            
            return item
        })
        totalTrackingCount.value = res.data.count
    }
}

const onTrackingPageChange = (page) => {
    fetchTracking(page)
}

watch(() => props.open, (val) => {
    if (val) {
        fetchHouseInfo()
        fetchTracking()
    } else {
        house.value = null
        tracking.value = []
    }
})

const onUpdate = (triggerUpdate = true) => {
    fetchHouseInfo()
    triggerUpdate && emit('update')
}

const onTrackingUpdate = () => {
    onUpdate()
    fetchTracking()
}

const onStatusUpdate = () => {
    onUpdate()
    fetchTracking()
}

const onFavoriteChange = async () => {
    const res = await accountApi.favorites.update({
        type: 'house',
        id: house.value.id,
        status: !house.value.is_favorite
    })
    if (res?.code === 0) {
        house.value.is_favorite = !house.value.is_favorite
        message.success('操作成功')
        emit('update', 'favorite')
    }
}

onMounted(() => {
    houseBasicFromStore.on('success', () => {
        fetchHouseInfo()
        emit('update', 'updateBasicInfo')
    })
})
</script>
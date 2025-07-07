<template>
    <div class="pb-[120px] pt-[36px]" v-if="isVerifed === true">
        <div class="fixed flex items-center gap-x-[6px] top-0 left-0 right-0 px-[20px] py-[12px] leading-none bg-[#fafafad9] backdrop-blur-[10px] z-[10] font-bold text-[18px] border-b border-gray-100">
            <div>{{ houseInfo.xiaoqu_name }}</div>
            <div class="rounded px-[6px] py-[2px] font-normal bg-blue-500 text-white">{{ houseInfo.name }}</div>
        </div>
        <div class="px-[6px]">
            <file-pond class="hidden-filepond" name="file" ref="pond" allow-multiple="true"
                :accepted-file-types="acceptType"
                :server="{
                    url: uploadUrl,
                    revert: null,
                    process: {
                        onload: (res) => {
                            const response = JSON.parse(res);
                            return response.data.url;
                        }
                    }
                }"
                v-model="files" credits=""
                @processfile="updateFiles"
                @removefile="updateFiles"
                @processfilerevert="updateFiles"
                @processfileabort="updateFiles"
                @addfilestart="handleUploadStart"
            />
        </div>
        <div class="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-center" v-if="!files.length && !isUploading">
            <div>
                <img src="@/assets/images/placeholder.svg" class="w-[150px]" />
            </div>
            <div class="text-gray-400 mt-[16px] text-[13px]">点击下方按钮进行上传</div>
        </div>
        <div class="fixed bottom-0 left-0 right-0 px-[12px] py-[12px] bg-[#fafafad9] backdrop-blur-[10px]">
            <div class="padding-safe-bottom flex gap-x-[8px] leading-none">
                <div class="bg-gray-100 rounded-full text-[20px] w-[40px] h-[40px] text-center leading-[40px] text-gray-600" @click="showDrawer">
                    <AppstoreOutlined />
                </div>
                <div
                    class="flex flex-1 items-center justify-center border-2 rounded-full py-[8px] text-[15px] font-bold"
                    @click="triggerUpload"
                >
                    <PlusOutlined />
                    <span>上传{{ uploadTypeLabel }}</span>
                </div>
                <div class="flex w-1/3 items-center justify-center gap-x-[6px] border-2 rounded-full py-[10px] text-[15px] font-bold border-gray-200 cursor-pointer text-gray-400 transition-width duration-300"
                    :class="{
                        '!w-1/2 bg-white': files.length > 0 || isUploading,
                        '!bg-blue-500 !border-blue-500 text-white': files.length > 0 && !isUploading 
                    }"
                    @click="onSubmit"
                >
                    <span>{{ isUploading ? '上传中...' : `保存 (${files.length})` }}</span>
                </div>
            </div>
        </div>
    </div>
    <div class="p-[24px] fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" v-if="isVerifed === false">
        <div class="border-1 border-red-200 px-[32px] py-[18px] rounded bg-red-100 leading-none whitespace-nowrap">
            <div class="font-bold text-[18px] text-red-400 flex items-center gap-x-[8px]">
                <MehOutlined />
                <span>参数错误</span>
            </div>
            <div class="mt-[12px] text-gray-700">链接已过期，请重新扫码上传</div>
        </div>
    </div>
    <a-drawer
        title="Basic Drawer"
        placement="bottom"
        :open="open"
        :headerStyle="{ display: 'none' }"
        :contentWrapperStyle="{ borderRadius: '18px 18px 0 0', overflow: 'hidden' }"
        :mask-style="{ backdropFilter: 'blur(5px)', background: 'rgba(255, 255, 255, .1)' }"
        @close="onClose"
    >
        <div class="text-[18px] font-bold">选择对应上传内容</div>
        <div class="text-[16px] font-medium mt-[12px]">相册信息</div>
        <div class="flex gap-y-[6px] flex-wrap mt-[8px] text-blue-500">
            <div class="w-[25%] h-[38px] px-[3px]" v-for="(item, index) in photoGroupOptions" :key="index" @click="optionClicked(item)">
                <div
                    class="text-center leading-[36px] border border-gray-200 rounded font-medium"
                    :class="{'bg-blue-500 text-white !border-blue-500': activeKey === item.value }"
                >
                    {{ item.label }}
                </div>
            </div>
        </div>
        <div class="text-[16px] font-medium mt-[24px]">附件信息</div>
        <div class="flex gap-y-[6px] flex-wrap mt-[8px] text-blue-500">
            <div class="w-[25%] h-[38px] px-[3px]" v-for="(item, index) in fileGroupOptions" :key="index"  @click="optionClicked(item)">
                <div
                    class="text-center leading-[36px] border border-gray-200 rounded font-medium"
                    :class="{'bg-blue-500 text-white !border-blue-500': activeKey === item.value }"
                >
                    {{ item.label }}
                </div>
            </div>
        </div>
    </a-drawer>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { uploadUrl } from "@/services";
import { setOptions } from 'filepond';
import vueFilePond from 'vue-filepond';
import { useRoute } from "vue-router";
import { message } from 'ant-design-vue';
import { housesApi } from '@/services';
import FilePondPluginFileValidateType from 'filepond-plugin-file-validate-type'
import FilePondPluginImagePreview from 'filepond-plugin-image-preview';
import zhCN from '@/locales/filepond-zh-CN.js';

import 'filepond/dist/filepond.min.css';
import 'filepond-plugin-image-preview/dist/filepond-plugin-image-preview.css';
import { PlusOutlined, AppstoreOutlined, MehOutlined } from '@ant-design/icons-vue';
import Loading from '@/components/loading';
import { photoConst, fileConst } from '@/constants/form'

const photoGroupOptions = photoConst.options.filter((item) => item.value && item.value !== 'vrs');
const fileGroupOptions = fileConst.options.filter((item) => item.value);

const route = useRoute();

const FilePond = vueFilePond(
    FilePondPluginFileValidateType,
    FilePondPluginImagePreview
);

const pond = ref(null);
const files = ref([]);
const isUploading = ref(false);
const uploadTypeLabel = ref('');
const acceptType = ref('');
const isLoading = ref(false);
const isVerifed = ref(null);
const activeKey = ref('');
const houseInfo = ref(null);

const open = ref(false);
const showDrawer = () => {
  open.value = true;
};
const onClose = () => {
  open.value = false;
};

const optionClicked = (item) => {
    const key = item.value;
    activeKey.value = item.value;
    uploadTypeLabel.value = item.label;
    if (key === 'videos') {
        acceptType.value = 'video/*';
    } else {
        acceptType.value = 'image/*';
    }
    onClose();
}

const triggerUpload = () => {
    if (isLoading.value) {
        return;
    }
    if (pond.value) {
        const input = pond.value.$el.querySelector('input[type="file"]');
        if (input) {
            input.click();
        }
    }
}

const handleUploadStart = () => {
    isUploading.value = true;
}

const updateFiles = () => {
    if (!pond.value) return;
    
    const allFiles = pond.value.getFiles();
    isUploading.value = allFiles.some(f => f.status >= 1 && f.status <= 3);
    
    const processedFiles = allFiles
        .filter(f => f.status === 5)
        .map(f => f.serverId);
    files.value = processedFiles;
}


const onSubmit = async () => {
    if (isLoading.value || !files.value.length || isUploading.value) {
        return;
    }
    isLoading.value = true;
    const loadingIns = Loading.show({
        text: '正在提交中...'
    })
    const { sign } = route.query;
    let values = files.value;
    const key = activeKey.value;
    if (key === 'videos') {
        values = values.map((item) => ({
            url: item,
            cover: ''
        }))
    }
    const res = await housesApi.attachments.addBySignature({
        sign,
        key,
        values
    })
    if (res && res.code === 0) {
        message.success('上传成功');
        files.value = [];
        if (pond.value) {
            pond.value.removeFiles();
        }
    }
    isLoading.value = false;
    loadingIns.close();
}

const verifySignature = async () => {
    const { sign } = route.query;
    const res = await housesApi.attachments.verifySignature({
        sign
    })
    if (res && res.code === 0) {
        isVerifed.value = true;
        houseInfo.value = res.data.extra;
        return true;
    } else {
        isVerifed.value = false;
        return false;
    }
}

onMounted(async () => {
    const { sign, key } = route.query;
    if (!sign || !key) {
        isVerifed.value = false;
        return
    }
    const loadingIns = Loading.show({
        mask: false
    })
    setOptions(zhCN);
    await verifySignature();
    loadingIns.close();

    let findItem = [...photoGroupOptions, ...fileGroupOptions].find((item) => item.value === key);
    
    if (!findItem) {
        findItem = photoGroupOptions[photoGroupOptions.length - 1];
    }

    optionClicked(findItem);
})
</script>

<style>
.uploader-page {
    overscroll-behavior: none;
}
.filepond--panel-root {
    background-color: #fafafa;
}

.hidden-filepond .filepond--drop-label {
    min-height: 0;
    padding: 0;
    border: none;
    font-size: 0;
    background: transparent;
}
</style>
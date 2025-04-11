<template>
    <div class="pb-[120px]" v-if="isVerifed">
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
        <div class="fixed left-1/2 top-1/2 -translate-1/2" v-if="!files.length && !isUploading">
            <a-empty :image="Empty.PRESENTED_IMAGE_SIMPLE">
                <template #description>
                    <div class="text-gray-400 mt-[12px]">点击下方按钮进行上传</div>
                </template>
            </a-empty>
        </div>
        <div class="fixed bottom-0 left-0 right-0 px-[24px] py-[12px] bg-[#fafafad9] backdrop-blur-[10px]">
            <div class="padding-safe-bottom flex gap-x-[12px]">
                <div
                    class="flex flex-1 items-center justify-center gap-x-[4px] border-2 rounded-full py-[8px] text-[15px] font-bold"
                    @click="triggerUpload"
                >
                    <PlusOutlined />
                    <span>上传{{ uploadTypeLabel }}</span>
                </div>
                <div class="flex w-1/3 items-center justify-center gap-x-[6px] border-2 rounded-full py-[8px] text-[15px] font-bold border-gray-200 cursor-pointer text-gray-400 transition-width duration-300"
                    :class="{
                        '!w-2/3': files.length > 0 || isUploading,
                        'bg-blue-500 !border-blue-500 text-white': files.length > 0 && !isUploading 
                    }"
                    @click="onSubmit"
                >
                    <span>{{ isUploading ? '上传中...' : `保存 (${files.length})` }}</span>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { uploadUrl } from "@/services";
import { setOptions } from 'filepond';
import vueFilePond from 'vue-filepond';
import { useRoute } from "vue-router";
import { message, Empty } from 'ant-design-vue';
import { housesApi } from '@/services';
import FilePondPluginFileValidateType from 'filepond-plugin-file-validate-type'
import FilePondPluginImagePreview from 'filepond-plugin-image-preview';
import zhCN from '@/locales/filepond-zh-CN.js';

import 'filepond/dist/filepond.min.css';
import 'filepond-plugin-image-preview/dist/filepond-plugin-image-preview.css';
import { PlusOutlined } from '@ant-design/icons-vue';
import Loading from '@/components/loading';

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
const isVerifed = ref(false);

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
    const { sign, key } = route.query;
    let values = files.value;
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
        return true;
    }
}

onMounted(() => {
    const { sign, key } = route.query;
    if (!sign || !key) {
        message.error('参数错误');
        return
    }

    setOptions(zhCN);
    verifySignature();

    if (key === 'videos') {
        uploadTypeLabel.value = '视频';
        acceptType.value = 'video/*';
    } else {
        uploadTypeLabel.value = '图片';
        acceptType.value = 'image/*';
    }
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
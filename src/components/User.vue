<template>
    <a-popover title="用户信息" trigger="hover">
        <template #content>
            <div class="leading-none text-[12px] flex flex-col gap-y-[8px]">
                
            </div>
        </template>
        <div class="cursor-default text-gray-200"
            :class="{ 'text-gray-500 !cursor-pointer hover:text-black': canChangeThisAccount(item.role), 'text-black': activeMoreMenu === index }"
            @click="showMoreMenu(index)">
            <IconBase width="18" height="18" name="more" />
        </div>
    </a-popover>
</template>

<script setup>
</script>

<style></style>
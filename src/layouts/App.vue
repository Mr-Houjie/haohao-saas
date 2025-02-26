<template>
	<div class="flex w-full h-full">
		<Sidebar />
		<main class="overflow-scroll h-full flex-1">
			<RouterView />
		</main>
	</div>
</template>

<script setup>
import Sidebar from './components/Sidebar.vue'
</script>
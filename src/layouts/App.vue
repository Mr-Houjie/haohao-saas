<template>
	<div class="flex w-full h-full">
		<Sidebar />
		<main class="overflow-auto h-full flex-1 min-w-[700px]" id="mainScroll">
			<RouterView />
		</main>
	</div>
	<ClientBasicForm />
	<HouseBasicForm />
</template>

<script setup>
import Sidebar from './components/Sidebar.vue';
import HouseBasicForm from '@/components/house/BasicForm.vue';
import ClientBasicForm from '@/components/client/BasicForm.vue';
</script>
<template>
	<div class="flex w-full h-full">
		<Sidebar />
		<main class="overflow-auto h-full flex-1" id="mainScroll">
			<RouterView />
		</main>
	</div>
	<HouseForm />
	<ClientBasicForm />
</template>

<script setup>
import Sidebar from './components/Sidebar.vue';
import HouseForm from '@/components/house/CreateForm.vue';
import ClientBasicForm from '@/components/client/BasicForm.vue';
</script>
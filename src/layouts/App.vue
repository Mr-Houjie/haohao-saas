<template>
	<div class="flex w-full h-full">
		<Sidebar />
		<main class="overflow-auto h-full flex-1">
			<RouterView />
		</main>
	</div>
	<HouseForm />
	<ClientForm />
</template>

<script setup>
import Sidebar from './components/Sidebar.vue';
import HouseForm from '@/components/HouseForm.vue';
import ClientForm from '@/components/ClientForm.vue';
import { useUserStore } from '@/stores/user'

useUserStore()
</script>
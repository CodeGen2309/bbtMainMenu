<script setup>
import apirator from '@/lib/apirator';
import { onMounted, ref, toRaw } from 'vue';


const menu = ref()


onMounted(async () => {
  menu.value = await apirator.getMenuItems().then(res => res.text())
})
</script>



<template>
<section class="menu">
  <pre>{{ menu }}</pre>
</section>
</template>



<style scoped>

</style>
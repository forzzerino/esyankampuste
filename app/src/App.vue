<script setup>
import { ref, onMounted } from 'vue';
import { useStore } from 'vuex';

const store = useStore();

onMounted(() => {
  store.dispatch('initializeAuth');
});

</script>

<template>
  <div class="appcontent">
    <router-view />
  </div>
</template>

<style scoped></style>

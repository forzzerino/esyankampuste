<script setup>
import { ArrowUpCircleIcon } from "@heroicons/vue/20/solid";

function scrolltop() {
  window.scroll({
    top: 100,
  });
}
</script>

<template>
  <ArrowUpCircleIcon
    @click="scrolltop"
    class="floating hover:text-indigo-500 fixed right-0 z-50 text-indigo-600 m-10 h-12 w-12 top-[calc(100vh-10rem)] hover:cursor-pointer"
  >
  </ArrowUpCircleIcon>
</template>

<style scoped>
.floating {
  transform: translateY(-10%);
  animation: floater 1.5s infinite;
  transition: ease 0.5s;
}

@keyframes floater {
  0% {
    transform: translateY(-10%);
    transition: ease 0.5s;
  }

  50% {
    transform: translateY(10%);
    transition: ease 0.5s;
  }
}
</style>

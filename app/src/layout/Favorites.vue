<script setup>
import { StarIcon } from "@heroicons/vue/24/outline";
</script>

<template>
  <div class="w-full">
    <div class="w-full bg-white p-4 rounded-xl border border-gray-300 mb-6 flex justify-between items-center">
      <span class="font-bold text-lg text-gray-800">Favorilerim</span>
    </div>

    <div class="min-h-[400px] flex items-center justify-center border border-gray-300 rounded-xl bg-white p-8">
      <div class="flex-col flex items-center text-gray-400">
        <StarIcon class="w-16 h-16 text-gray-300 mb-2" />
        <p class="text-lg font-medium text-gray-500">Favoriniz yok.</p>
        <p class="text-sm text-gray-400 mt-1">Beğendiğiniz ilanlar burada listelenecektir.</p>
      </div>
    </div>
  </div>
</template>

<style scoped></style>

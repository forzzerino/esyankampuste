<script setup>
import { defineProps } from "vue";
const props = defineProps([
  "id",
  "userid",
  "title",
  "description",
  "published_date",
  "price",
  "islost",
  "isactive",
  "img_url",
  "slug",
]);
</script>

<template>
  <div
    class="w-full p-4 pl-8 bg-gray-50 rounded-b-xl border-b border-gray-300 lg:flex gap-4"
  >
    <div class="border-2 my-auto">
      <img
        :src="img_url"
        alt="product image"
        class="h-28 w-auto p-1 object-contain"
      />
    </div>
    <div class="px-4 max-w-6xl flex flex-col gap-2 leading-normal">
      <div class="">
        {{ title }}
        <p class="text-gray-700 text-sm">{{ price }}TL</p>
      </div>
      <p class="text-gray-700 text-sm">{{ description }}</p>
    </div>
  </div>
</template>
<style scoped></style>

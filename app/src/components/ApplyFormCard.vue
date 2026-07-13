<script setup>

import { defineProps } from "vue";

const props = defineProps([
  "id",
  "user_id",
  "product_ad_id",
  "price",
  "is_accepted",
  "description",
  "img_url",
  "name",
  "surname",
  "email",
  "phone",
  "applyDate",
  "applyHour",
]);
</script>

<template>
  <div
    class="applyformcard border-2 border-gray-400 rounded-xl text-xs shadow-lg bg-white"
    :class="{
      'border-orange-400  ': !is_accepted,
      'border-green-700  ': is_accepted,
    }"
  >
    <div
      class="top border-b grid grid-cols-3 border-gray-500 justify-between mb-2 rounded-t-xl p-2"
    >
      <div class="">
        Başvuru Tarihi: <span class="highlight">{{ applyDate }}</span> <br />
        Başvuru Saati: <span class="highlight">{{ applyHour }}</span>
      </div>
      <div class="my-auto flex justify-center">
        Durum:
        <span v-if="is_accepted" class="text-emerald-600"
          >&nbsp;&nbsp;&#x25cf; Kabul Edildi</span
        >
        <span v-else class="text-orange-500"
          >&nbsp;&nbsp;&#x25cf; Bekliyor</span
        >
      </div>
      <div class="buttons flex justify-end gap-2" v-if="!is_accepted">
        <button
          class="btn-primary bg-green-500 text-green-900 font-bold border-green-700 hover:bg-green-600 border"
        >
          Kabul Et
        </button>
        <button
          class="btn-secondary bg-red-300 border-red-500 border hover:bg-red-400"
        >
          Reddet
        </button>
      </div>
    </div>
    <div class="grid grid-cols-2 gap-2 pb-2">
      <div class="col-span-1 px-4 p-1">
        <div class="underline highlight pb-1">Başvuran Kişi:</div>
        <div class="">
          Adı: <span class="highlight">{{ name }}&nbsp;{{ surname }}</span>
        </div>
        <div class="">
          Telefon Numarası: <span class="highlight">{{ phone }}</span>
        </div>
        <div class="">
          E-Postası: <span class="highlight">{{ email }}</span>
        </div>
      </div>
      <div class="col-span-1 p-1">
        <div class="underline highlight pb-1">Başvuru Bilgileri:</div>
        <div class="flex-row flex gap-4">
          <div class="image">
            <img
              src="../assets/headphones.png"
              alt="Başvurulmuş Ürün Fotoğrafı"
              class="w-24 border border-gray-400 p-1"
            />
          </div>
          <div class="">
            <div>
              Teklif Fiyat:
              <span v-if="price" class="highlight">{{ price }} TL</span>
              <span v-else class="highlight">Girilmemiş</span>
            </div>
            <div class="text-gray-800">
              <p v-if="description">{{ description }}</p>
              <p v-else>Açıklama Yok</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.highlight {
  @apply text-gray-800;
}
</style>

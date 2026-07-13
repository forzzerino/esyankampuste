<script setup>
import { ref, onMounted } from "vue";
import { useMyApplys } from "../composables/useMyApplys";
import ProductReviewCard from "../components/ProductReviewCard.vue";
import { PuzzlePieceIcon } from "@heroicons/vue/20/solid";

const { appliedforms, fetchMyApplys } = useMyApplys();
onMounted(() => {
  fetchMyApplys();
});
</script>

<template>
  <div class="w-full">
    <div class="w-full bg-white p-4 rounded-xl border border-gray-300 mb-6 flex justify-between items-center">
      <span class="font-bold text-lg text-gray-800">Başvurularım</span>
    </div>

    <div v-if="appliedforms && appliedforms.length > 0" class="space-y-6">
      <div v-for="(item, id) in appliedforms" :key="id" class="border border-gray-300 rounded-xl overflow-hidden bg-white shadow-sm">
        <div class="p-4 flex justify-between text-xs border-b border-gray-300 bg-gray-50 text-gray-600">
          <div>
            İlan Türü<br />
            <span class="font-bold text-gray-800">
              {{ item.basvurulanUrun && item.basvurulanUrun.islost ? 'Kayip Esya' : 'Takaslik Esya' }}
            </span>
          </div>
          <div>
            Başvuru Tarihi<br />
            <span class="font-bold text-gray-800">
              {{ item.date || item.applyDate || 'Belirtilmemis' }}
            </span>
          </div>
          <div>
            Durum<br />
            <span class="font-bold text-indigo-600">
              {{ item.is_accepted ? 'Kabul Edildi' : 'Beklemede' }}
            </span>
          </div>
          <div class="flex items-center">
            <router-link
              class="px-3 py-1.5 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-all font-semibold"
              :to="item.basvurulanUrun && item.basvurulanUrun.islost ? `/products/lost-items/${item.basvurulanUrun.slug}` : `/products/trading-items/${item.basvurulanUrun.slug}`"
              target="_blank"
            >
              İlanı Gör
            </router-link>
          </div>
        </div>
        <div>
          <ProductReviewCard
            v-if="item.basvurulanUrun"
            :id="item.basvurulanUrun.id"
            :userid="item.basvurulanUrun.user_id"
            :published_date="item.basvurulanUrun.published_date"
            :title="item.basvurulanUrun.title"
            :description="item.basvurulanUrun.description"
            :price="item.basvurulanUrun.price"
            :islost="item.basvurulanUrun.islost"
            :isactive="item.basvurulanUrun.isactive"
            :img_url="item.basvurulanUrun.img_url"
            :slug="item.basvurulanUrun.slug"
          />
        </div>
      </div>
    </div>
    
    <div
      class="h-64 border flex items-center justify-center border-gray-300 rounded-xl bg-gray-50"
      v-else
    >
      <div class="flex-col flex items-center text-gray-400">
        <PuzzlePieceIcon class="w-16 h-16 text-gray-300 mb-2" />
        <p class="text-lg font-medium">Başvurunuz bulunmuyor.</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
</style>

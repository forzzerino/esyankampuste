<script setup>
import { ref, watch } from "vue";
import { useRoute, useRouter } from "vue-router";
import { ChevronLeftIcon, ChevronRightIcon, MagnifyingGlassIcon } from "@heroicons/vue/20/solid";
import ProductCard from "../components/ProductCard.vue";
import ProductModal from "./ProductModal.vue";
import { useProducts } from "../composables/useProduct";

const route = useRoute();
const router = useRouter();
const { products, selectedProduct, isModalOpen, paginationInfo, closeModal } = useProducts();

const searchQuery = ref(route.query.search || "");

const handleSearch = () => {
  router.push({
    query: {
      ...route.query,
      search: searchQuery.value || undefined,
      page: 1,
    },
  });
};

watch(
  () => route.query.search,
  (newVal) => {
    searchQuery.value = newVal || "";
  }
);

const changePage = (pageNumber) => {
  if (pageNumber < 1) return;
  router.push({
    query: {
      ...route.query,
      page: pageNumber,
    },
  });
};
</script>

<template>
  <div class="mx-auto pt-8 rounded-3xl">
    <div class="max-w-7xl mx-auto">
      <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b pb-6 mb-6">
        <h4 class="text-3xl font-bold text-gray-800">Takaslık Ürünler</h4>
        
        <form @submit.prevent="handleSearch" class="relative max-w-md w-full">
          <input
            v-model="searchQuery"
            type="text"
            placeholder="Takaslik ilanlarda arayin..."
            class="w-full border rounded-2xl pl-10 pr-4 py-2.5 text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 bg-white outline-none transition-all shadow-sm"
          />
          <MagnifyingGlassIcon class="w-5 h-5 text-gray-400 absolute left-3 top-3" />
        </form>
      </div>
      
      <div v-if="products.length === 0" class="text-center py-12 text-gray-500 bg-white rounded-2xl border border-dashed border-gray-300">
        Aradığınız kriterlere uygun takaslık ilan bulunamadı.
      </div>

      <div class="product-list py-2">
        <router-link
          :to="{ path: `/products/trading-items/${product.slug}`, query: route.query }"
          v-for="product in products"
          :key="product.id"
        >
          <ProductCard
            :title="product.title"
            :description="product.description"
            :price="product.price"
            :img_url="product.img_url"
            :slug="product.slug"
            :date="product.date"
          />
        </router-link>
      </div>

      <div v-if="paginationInfo && paginationInfo.totalPages > 1" class="flex justify-center items-center gap-2 mt-8 pt-4 border-t">
        <button
          :disabled="!paginationInfo.previous"
          @click="changePage(paginationInfo.current.page - 1)"
          class="p-2 border rounded-xl bg-white hover:bg-gray-100 disabled:opacity-50 transition-all"
        >
          <ChevronLeftIcon class="w-5 h-5 text-gray-600" />
        </button>
        
        <button
          v-for="pageNo in paginationInfo.totalPages"
          :key="pageNo"
          @click="changePage(pageNo)"
          :class="[
            pageNo === paginationInfo.current.page
              ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm'
              : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50',
            'px-4 py-2 border text-sm font-semibold rounded-xl transition-all'
          ]"
        >
          {{ pageNo }}
        </button>

        <button
          :disabled="!paginationInfo.next"
          @click="changePage(paginationInfo.current.page + 1)"
          class="p-2 border rounded-xl bg-white hover:bg-gray-100 disabled:opacity-50 transition-all"
        >
          <ChevronRightIcon class="w-5 h-5 text-gray-600" />
        </button>
      </div>
    </div>
  </div>
  <ProductModal
    v-if="selectedProduct"
    :isModalOpen="isModalOpen"
    :title="selectedProduct.title"
    :description="selectedProduct.description"
    :price="selectedProduct.price"
    :img_url="selectedProduct.img_url"
    :date="selectedProduct.date"
    :product_id="selectedProduct.id"
    :owner_id="selectedProduct.user_id"
    @close="closeModal"
  />
</template>

<style scoped>
#myImg {
  min-width: 200px;
  min-height: 200px;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.product-list {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
}
</style>

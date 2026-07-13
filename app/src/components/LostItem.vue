<script setup>
import axios from "axios";
import { onMounted, ref, watch } from "vue";
import { useRoute, useRouter } from "vue-router";
import { ChevronLeftIcon, ChevronRightIcon, MagnifyingGlassIcon } from "@heroicons/vue/20/solid";
import LostProductCard from "../components/LostProductCard.vue";
import ProductModal from "./ProductModal.vue";
import { DEMO_MODE, mockLostProducts } from "../mock/mockData";

const route = useRoute();
const router = useRouter();
const products = ref([]);
const selectedProduct = ref(null);
const isModalOpen = ref(false);
const paginationInfo = ref(null);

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

// get product_ad_list
const fetchProducts = async () => {
  if (DEMO_MODE) {
    const search = (route.query.search || "").toLowerCase();
    let filtered = mockLostProducts;
    if (search) {
      filtered = mockLostProducts.filter(
        (p) =>
          p.title.toLowerCase().includes(search) ||
          p.description.toLowerCase().includes(search)
      );
    }
    products.value = filtered;
    paginationInfo.value = null;
    checkForSlug();
    return;
  }

  try {
    const search = route.query.search || "";
    const page = route.query.page || 1;
    const limit = 8;

    const response = await axios.get(
      `http://localhost:3000/productads/product-ads?islost=true&limit=${limit}&page=${page}&search=${search}`
    );
    if (response.data.success) {
      products.value = response.data.data.map((item) => {
        const date = new Date(item.published_date);
        const formattedDate = date.toLocaleDateString("tr-TR");
        return {
          ...item,
          date: formattedDate,
        };
      });
      paginationInfo.value = response.data.pagination;
      checkForSlug();
    } else {
      console.log("Veri alınamadı");
    }
  } catch (error) {
    console.error("API hata:", error);
    router.push("/login");
  }
};


onMounted(fetchProducts);

const checkForSlug = () => {
  if (route.params.slug && products.value.length > 0) {
    selectedProduct.value = products.value.find(
      (p) => p.slug === route.params.slug
    );
    if (selectedProduct.value) {
      isModalOpen.value = true;
    }
  }
};

const closeModal = () => {
  isModalOpen.value = false;
  selectedProduct.value = null;
  router.push({
    path: "/products/lost-items",
    query: route.query,
  });
};

const changePage = (pageNumber) => {
  if (pageNumber < 1) return;
  router.push({
    query: {
      ...route.query,
      page: pageNumber,
    },
  });
};

watch(
  () => [route.query.search, route.query.page],
  () => {
    fetchProducts();
  }
);

watch(
  () => route.params.slug,
  (newSlug) => {
    if (newSlug && products.value.length > 0) {
      selectedProduct.value = products.value.find((p) => p.slug === newSlug);
      if (selectedProduct.value) {
        isModalOpen.value = true;
      }
    } else {
      isModalOpen.value = false;
      selectedProduct.value = null;
    }
  }
);
</script>

<template>
  <div class="mx-auto pt-8 rounded-3xl">
    <div class="max-w-7xl mx-auto">
      <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b pb-6 mb-6">
        <h4 class="text-3xl font-bold text-gray-800">Kayıp Eşyalar</h4>
        
        <form @submit.prevent="handleSearch" class="relative max-w-md w-full">
          <input
            v-model="searchQuery"
            type="text"
            placeholder="Kayip ilanlarda arayin..."
            class="w-full border rounded-2xl pl-10 pr-4 py-2.5 text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 bg-white outline-none transition-all shadow-sm"
          />
          <MagnifyingGlassIcon class="w-5 h-5 text-gray-400 absolute left-3 top-3" />
        </form>
      </div>
      
      <!-- No Products Alert -->
      <div v-if="products.length === 0" class="text-center py-12 text-gray-500 bg-white rounded-2xl border border-dashed border-gray-300">
        Aradığınız kriterlere uygun kayıp ilan bulunamadı.
      </div>

      <div class="product-list py-2">
        <router-link
          :to="{ path: `/products/lost-items/${product.slug}`, query: route.query }"
          v-for="product in products"
          :key="product.id"
        >
          <LostProductCard
            :title="product.title"
            :description="product.description"
            :price="product.price"
            :img_url="product.img_url"
            :date="product.date"
          />
        </router-link>
      </div>

      <!-- Pagination Block -->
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
    :islost="true"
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
  gap: 20px;
  justify-content: center;
}
</style>

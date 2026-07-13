<script setup>
import ListComponent from "../components/ListComponent.vue";
import { onMounted, ref, watch } from "vue";
const response = ref(null);
const profileInfo = ref(null);
import { fetchProfile } from "../composables/FetchProfile";
import { useRouter } from "vue-router";
import { useMyProducts } from "../composables/useMyProducts";
import SkleletonLoader from "../components/SkleletonLoader.vue";

const router = useRouter();
const { myproducts, fetchMyProducts } = useMyProducts();
const count = ref("");

onMounted(async () => {
  await fetchMyProducts();
  try {
    const res = await fetchProfile();
    response.value = res;
    profileInfo.value = res.data.data;
  } catch (error) {
    console.error("Profil yüklenemedi");
    router.push("/login");
  }
});

watch(myproducts, (val) => {
  count.value = val.length;
});
</script>

<template>
  <div class="mx-auto bg-gray-50/50 min-h-screen">
    <!-- Profile Info Header -->
    <section name="profileinfo" class="bg-white border-b border-gray-200">
      <div v-if="profileInfo" class="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div class="flex flex-col sm:flex-row justify-between items-center gap-6">
          <div class="flex flex-col sm:flex-row items-center gap-6 text-center sm:text-left">
            <img
              :src="profileInfo.profile_img || '/public/example/avatar-placeholder.png'"
              alt="Profil Resmi"
              class="w-24 h-24 rounded-full bg-indigo-50 border-2 border-indigo-200 object-cover shadow-sm"
            />
            <div>
              <h2 class="text-2xl font-bold text-gray-900">{{ profileInfo.name }} {{ profileInfo.surname }}</h2>
              <div class="flex gap-6 mt-2 justify-center sm:justify-start text-sm text-gray-500">
                <span><strong>{{ count }}</strong> İlan</span>
                <span><strong>0</strong> Favori</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div v-else class="text-center py-8 text-gray-500 font-medium">Profil bilgileri yükleniyor...</div>
    </section>

    <!-- Side Menu & Subviews -->
    <div class="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8 flex flex-col md:flex-row gap-8">
      <nav class="w-full md:w-64 flex-shrink-0">
        <div class="sticky top-4 bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden">
          <div class="border-b border-gray-200 py-3.5 px-6 font-bold text-gray-800 text-sm bg-gray-50/50">Profil Menüsü</div>
          <ListComponent :adcount="count" />
        </div>
      </nav>
      <section name="productcontent" class="flex-grow">
        <router-view />
      </section>
    </div>
  </div>
</template>

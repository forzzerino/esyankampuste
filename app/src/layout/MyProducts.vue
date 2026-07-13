<script setup>
import { Disclosure, DisclosureButton, DisclosurePanel } from "@headlessui/vue";
import axios from "axios";
import { ref, onMounted, computed } from "vue";
import ProductReviewCard from "../components/ProductReviewCard.vue";
import {
  ArchiveBoxIcon,
  ArrowDownCircleIcon,
  PuzzlePieceIcon,
  PencilSquareIcon,
  TrashIcon,
  ArrowPathIcon
} from "@heroicons/vue/20/solid";
import { useMyProducts } from "../composables/useMyProducts";
import ApplyFormCard from "../components/ApplyFormCard.vue";

const { myproducts, fetchMyProducts } = useMyProducts();
onMounted(() => {
  fetchMyProducts();
});

const activeFilter = ref("all");

const setFilter = (filter) => {
  activeFilter.value = filter;
};

const buttonClass = (filter) => {
  return activeFilter.value === filter
    ? "bg-indigo-500 text-white px-4 py-2 rounded transition-all"
    : "bg-gray-200 text-black px-4 py-2 rounded hover:bg-gray-300 transition-all";
};

const filters = computed(() => {
  if (!myproducts.value) return [];
  switch (activeFilter.value) {
    case "withApplications":
      return myproducts.value.filter(
        (item) => item.gelen_basvurular && item.gelen_basvurular.length > 0
      );
    case "withoutApplications":
      return myproducts.value.filter(
        (item) => !item.gelen_basvurular || item.gelen_basvurular.length === 0
      );
    case "islost":
      return myproducts.value.filter((item) => item.islost);
    case "istrade":
      return myproducts.value.filter((item) => !item.islost);
    case "active":
      return myproducts.value.filter((item) => item.isactive);
    case "inactive":
      return myproducts.value.filter((item) => !item.isactive);
    default:
      return myproducts.value;
  }
});

// Edit & Delete 
const deleteAd = async (id) => {
  if (confirm("Bu ilanı silmek istediğinize emin misiniz?")) {
    try {
      const token = localStorage.getItem("access_token");
      await axios.delete(`http://localhost:3000/productads/myproductads/${id}/delete`, {
        headers: {
          Authorization: `Bearer: ${token}`,
        },
        withCredentials: true,
      });
      alert("İlan başarıyla silindi.");
      fetchMyProducts();
    } catch (error) {
      console.error("İlan silinirken hata:", error);
      alert("İlan silinemedi.");
    }
  }
};

const toggleArchive = async (item) => {
  try {
    const token = localStorage.getItem("access_token");
    await axios.put(
      `http://localhost:3000/productads/${item.id}/edit`,
      {
        isactive: !item.isactive,
      },
      {
        headers: {
          Authorization: `Bearer: ${token}`,
        },
        withCredentials: true,
      }
    );
    alert(item.isactive ? "İlan arşivlendi." : "İlan yayına alındı.");
    fetchMyProducts();
  } catch (error) {
    console.error("İlan güncellenirken hata:", error);
    alert("İlan güncellenemedi.");
  }
};

const showEditModal = ref(false);
const editingItem = ref(null);
const editForm = ref({
  title: "",
  description: "",
  price: 0,
});

const openEditModal = (item) => {
  editingItem.value = item;
  editForm.value = {
    title: item.title,
    description: item.description,
    price: item.price,
  };
  showEditModal.value = true;
};

const submitEdit = async () => {
  try {
    const token = localStorage.getItem("access_token");
    await axios.put(
      `http://localhost:3000/productads/${editingItem.value.id}/edit`,
      {
        title: editForm.value.title,
        description: editForm.value.description,
        price: editForm.value.price,
      },
      {
        headers: {
          Authorization: `Bearer: ${token}`,
        },
        withCredentials: true,
      }
    );
    alert("İlan başarıyla güncellendi.");
    showEditModal.value = false;
    fetchMyProducts();
  } catch (error) {
    console.error("İlan güncellenirken hata:", error);
    alert("İlan güncellenemedi.");
  }
};
</script>

<template>
  <div class="flex flex-col lg:flex-row gap-6 w-full">
    <div class="content flex-grow">
      <div
        class="w-full transition-all bg-white p-4 rounded-xl border border-gray-300 mb-4 flex justify-between items-center"
      >
        <span class="font-bold text-lg text-gray-800">İlanlarım</span>
        <button @click="fetchMyProducts" class="text-indigo-600 hover:text-indigo-800 flex gap-1 items-center text-sm">
          <ArrowPathIcon class="w-4 h-4" /> Yenile
        </button>
      </div>
      <div class="flex gap-4 mb-4 text-xs p-4 sticky top-0 blurred">
        <button @click="setFilter('all')" :class="buttonClass('all')">
          Tüm İlanlar
        </button>
        <button
          @click="setFilter('withApplications')"
          :class="buttonClass('withApplications')"
        >
          Başvurusu Olanlar
        </button>
        <button
          @click="setFilter('withoutApplications')"
          :class="buttonClass('withoutApplications')"
        >
          Başvurusu Olmayanlar
        </button>
        <button @click="setFilter('istrade')" :class="buttonClass('istrade')">
          Takaslık Eşya
        </button>
        <button @click="setFilter('islost')" :class="buttonClass('islost')">
          Kayıp Eşya
        </button>
        <button @click="setFilter('active')" :class="buttonClass('active')">
          Aktif
        </button>
        <button @click="setFilter('inactive')" :class="buttonClass('inactive')">
          Arşivli
        </button>
      </div>
      <div v-if="filters" class="relative overflow-x-auto">
        <div v-for="(item, id) in filters" :key="id">
          <div
            class="mb-8 border-r border-t border-l border-gray-300 rounded-xl bg-gray-100"
          >
            <div
              class="p-4 flex justify-between text-xs border-b border-gray-300 text-gray-600 rounded-t-xl"
            >
              <div class="">
                İlan Türü<br />
                <span class="font-bold text-gray-800">
                  {{ item.islost ? 'Kayıp Eşya' : 'Takaslık Eşya' }}
                </span>
              </div>
              <div class="">
                İlan tarihi <br />
                {{ item.date }}
              </div>
              <div class="">
                Durum<br />
                <span :class="item.isactive ? 'text-green-600 font-semibold' : 'text-red-500 font-semibold'">
                  {{ item.isactive ? 'Aktif (Yayında)' : 'Arşivli' }}
                </span>
              </div>
              <div class="flex gap-2">
                <router-link
                  class="btn-primary my-auto text-xs px-3 py-1.5 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-all"
                  :to="item.islost ? `/products/lost-items/${item.slug}` : `/products/trading-items/${item.slug}`"
                  target="_blank"
                >
                  İlanı Gör
                </router-link>
                
                <button
                  @click="openEditModal(item)"
                  class="p-1.5 border border-gray-400 rounded-lg hover:bg-gray-200 transition-all flex items-center gap-1 text-xs"
                  title="Düzenle"
                >
                  <PencilSquareIcon class="w-4 h-4 text-blue-600" /> Düzenle
                </button>
                
                <button
                  @click="toggleArchive(item)"
                  class="p-1.5 border border-gray-400 rounded-lg hover:bg-gray-200 transition-all flex items-center gap-1 text-xs"
                  title="Arşivle / Yayına Al"
                >
                  <ArchiveBoxIcon class="w-4 h-4 text-yellow-600" />
                  {{ item.isactive ? 'Arşivle' : 'Yayına Al' }}
                </button>

                <button
                  @click="deleteAd(item.id)"
                  class="p-1.5 border border-gray-400 rounded-lg hover:bg-red-50 transition-all flex items-center gap-1 text-xs"
                  title="Sil"
                >
                  <TrashIcon class="w-4 h-4 text-red-600" /> Sil
                </button>
              </div>
            </div>
            <div class="card">
              <ProductReviewCard
                :id="item.id"
                :userid="item.user_id"
                :published_date="item.published_date"
                :title="item.title"
                :description="item.description"
                :price="item.price"
                :islost="item.islost"
                :isactive="item.isactive"
                :img_url="item.img_url"
                :slug="item.slug"
              />
            </div>
            <Disclosure
              v-slot="{ open }"
              v-if="item.gelen_basvurular && item.gelen_basvurular.length"
            >
              <DisclosureButton
                class="flex w-full border-b border-b-gray-300 gap-2 rounded-lg px-4 py-2 text-left text-sm font-medium focus:outline-none"
              >
                <ArrowDownCircleIcon
                  :class="
                    open
                      ? 'rotate-180 transform transition-all ease-in-out'
                      : ''
                  "
                  class="h-6 transition-all ease-in-out"
                />
                <span class="my-auto"
                  >Gelen Başvurular :
                  <span class="font-bold">{{
                    item.gelen_basvurular.length
                  }}</span>
                </span>
              </DisclosureButton>
              <Transition
                enter-active-class="transition ease-out duration-100"
                enter-from-class="transform opacity-0 scale-90"
                enter-to-class="transform opacity-100 scale-100"
                leave-active-class="transition ease-in duration-150"
                leave-from-class="transform opacity-100 scale-100"
                leave-to-class="transform opacity-0 scale-90"
              >
                <DisclosurePanel
                  class="px-4 pb-2 text-sm rounded-b-xl border-b border-b-gray-300 text-gray-500"
                >
                  <div class="py-4" v-for="apply in item.gelen_basvurular" :key="apply.id">
                    <ApplyFormCard
                      :id="apply.id"
                      :product_ad_id="apply.product_ad_id"
                      :price="apply.price"
                      :is_accepted="apply.is_accepted"
                      :description="apply.description"
                      :img_url="apply.img_url"
                      :title="apply.title"
                      :name="apply.name"
                      :surname="apply.surname"
                      :email="apply.email"
                      :phone="apply.phone"
                      :applyDate="apply.applyDate"
                      :applyHour="apply.applyHour"
                    />
                  </div>
                </DisclosurePanel>
              </Transition>
            </Disclosure>
          </div>
        </div>
      </div>
      <div
        class="h-64 border flex items-center mb-8 justify-center border-gray-300 rounded-xl bg-gray-100"
        v-if="filters && filters.length == 0"
      >
        <div class="flex-col flex items-center text-gray-800">
          <PuzzlePieceIcon class="w-24 text-indigo-500" />
          <p class="nopr text-xl">Hiç ilan yok.</p>
        </div>
      </div>
    </div>
    
    <div
      class="rightbar border rounded-xl border-gray-300 p-4 bg-gray-50 h-fit w-full lg:w-64 flex-shrink-0"
    >
      <div class="lg:sticky lg:top-4 text-xs space-y-2">
        <h3 class="font-bold text-sm text-gray-700 border-b pb-2">İlan İstatistikleri</h3>
        <p>Toplam ilan sayısı: <strong>{{ myproducts ? myproducts.length : 0 }}</strong></p>
        <p>Aktif ilanlar: <strong>{{ myproducts ? myproducts.filter(i => i.isactive).length : 0 }}</strong></p>
        <p>Arşivlenmiş ilanlar: <strong>{{ myproducts ? myproducts.filter(i => !i.isactive).length : 0 }}</strong></p>
      </div>
    </div>
  </div>

  <!-- Edit Modal -->
  <div v-if="showEditModal" class="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 bg-black/50">
    <div class="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl relative">
      <h3 class="text-lg font-bold mb-4 text-gray-900 border-b pb-2">İlanı Düzenle</h3>
      
      <div class="space-y-4">
        <div>
          <label class="block text-xs font-semibold text-gray-600 mb-1">İlan Başlığı</label>
          <input v-model="editForm.title" type="text" class="w-full border rounded-lg p-2 text-sm focus:ring-2 focus:ring-indigo-500 outline-none" />
        </div>
        
        <div>
          <label class="block text-xs font-semibold text-gray-600 mb-1">Açıklama</label>
          <textarea v-model="editForm.description" rows="3" class="w-full border rounded-lg p-2 text-sm focus:ring-2 focus:ring-indigo-500 outline-none resize-none"></textarea>
        </div>
        
        <div v-if="editingItem && !editingItem.islost">
          <label class="block text-xs font-semibold text-gray-600 mb-1">Fiyat (TL)</label>
          <input v-model.number="editForm.price" type="number" min="0" class="w-full border rounded-lg p-2 text-sm focus:ring-2 focus:ring-indigo-500 outline-none" />
        </div>
      </div>
      
      <div class="mt-6 flex justify-end gap-2">
        <button @click="showEditModal = false" class="px-4 py-2 border rounded-lg text-sm text-gray-700 hover:bg-gray-100 transition-all">İptal</button>
        <button @click="submitEdit" class="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-semibold hover:bg-indigo-700 transition-all">Kaydet</button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.blurred {
  z-index: 1;
  background-color: rgba(255, 255, 255, 0.025);
  backdrop-filter: blur(8px);
}
</style>

<script setup>
import { ref, onMounted } from "vue";
import axios from "axios";
import { fetchProfile } from "../composables/FetchProfile";

const profileData = ref({
  name: "",
  surname: "",
  email: "",
  phone: "",
  university_number: "",
});

const isSubmitting = ref(false);

const loadProfile = async () => {
  try {
    const res = await fetchProfile();
    if (res && res.data && res.data.data) {
      const user = res.data.data;
      profileData.value = {
        name: user.name || "",
        surname: user.surname || "",
        email: user.email || "",
        phone: user.phone || "",
        university_number: user.university_number || "",
      };
    }
  } catch (error) {
    console.error("Profil bilgisi yüklenemedi:", error);
  }
};

onMounted(loadProfile);

const handleUpdate = async () => {
  isSubmitting.value = true;
  try {
    const token = localStorage.getItem("access_token");
    await axios.put(
      "http://localhost:3000/authorization/edit",
      profileData.value,
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer: ${token}`,
        },
        withCredentials: true,
      }
    );
    alert("Profil bilgileriniz başarıyla güncellendi.");
    loadProfile();
  } catch (error) {
    console.error("Profil güncellenirken hata:", error);
    alert("Profil bilgileri güncellenemedi.");
  } finally {
    isSubmitting.value = false;
  }
};
</script>

<template>
  <div class="max-w-xl bg-white p-6 rounded-2xl border border-gray-300 shadow-sm">
    <h3 class="text-lg font-bold text-gray-800 border-b pb-3 mb-6">Hesap Ayarları</h3>
    
    <form @submit.prevent="handleUpdate" class="space-y-4 text-sm">
      <div class="grid grid-cols-2 gap-4">
        <div>
          <label class="block text-xs font-semibold text-gray-600 mb-1">Adınız</label>
          <input required v-model="profileData.name" type="text" class="w-full border rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-indigo-500 transition-all" />
        </div>
        <div>
          <label class="block text-xs font-semibold text-gray-600 mb-1">Soyadınız</label>
          <input required v-model="profileData.surname" type="text" class="w-full border rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-indigo-500 transition-all" />
        </div>
      </div>
      
      <div>
        <label class="block text-xs font-semibold text-gray-600 mb-1">E-Posta</label>
        <input required v-model="profileData.email" type="email" class="w-full border rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-indigo-500 transition-all" />
      </div>
      
      <div>
        <label class="block text-xs font-semibold text-gray-600 mb-1">Telefon Numarası</label>
        <input required v-model="profileData.phone" type="tel" class="w-full border rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-indigo-500 transition-all" placeholder="0555XXXXXXX" />
      </div>
      
      <div>
        <label class="block text-xs font-semibold text-gray-600 mb-1">Öğrenci Numarası</label>
        <input required v-model="profileData.university_number" type="text" class="w-full border rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-indigo-500 transition-all" />
      </div>
      
      <button :disabled="isSubmitting" type="submit" class="w-full py-2.5 bg-indigo-600 text-white rounded-lg font-semibold hover:bg-indigo-700 disabled:bg-gray-400 transition-all shadow-md mt-6">
        {{ isSubmitting ? 'Güncelleniyor...' : 'Değişiklikleri Kaydet' }}
      </button>
    </form>
  </div>
</template>

<script setup>
import axios from "axios";
import { onMounted, reactive, ref, defineExpose } from "vue";
import { fetchProfile } from "../composables/FetchProfile";
import { useProducts } from "../composables/useProduct";
import { PhotoIcon } from "@heroicons/vue/20/solid";
import { useUploadPhoto } from "../composables/uploadPhoto";
const { file, previewUrl, handleDragOver, handleDrop, handleFileUpload } =
  useUploadPhoto();
const emit = defineEmits(["closeform"]);
const props = defineProps({
  price: Number,
  description: String,
  title: String,
  date: String,
  img_url: String,
  product_id: Number,
  owner_id: Number,
});

const { closeModal } = useProducts();
const filenew = ref(file);
const sliderValue = ref(props.price);
const textarea_description = ref("");
const isOwnListing = ref(false);
//applyform
const profileInfo = ref({});
onMounted(async () => {
  try {
    profileInfo.value = (await fetchProfile()).data.data;
    if (profileInfo && profileInfo.value) {
      applyform_data.user_id = profileInfo.value.id;
      applyform_data.name = profileInfo.value.name;
      applyform_data.surname = profileInfo.value.surname;
      applyform_data.phone = profileInfo.value.phone;
      applyform_data.email = profileInfo.value.email;
      applyform_data.price = sliderValue;
      applyform_data.product_id = props.product_id || "boş";
      
      if (profileInfo.value.id === props.owner_id) {
        isOwnListing.value = true;
      }
      console.log("profil getirildi");
    } else {
      console.error("API yanıtı beklenmedik bir formatta:", profileInfo.value);
    }
  } catch (error) {
    console.error("Profil bilgisi alınamadı:", error);
  }
});
const applyform_data = reactive({
  description: textarea_description,
  img_url: "imgurl",
});
import { toast } from "vue3-toastify";
import "vue3-toastify/dist/index.css";

const notify = () => {
  toast.success("Başvurun Gönderildi!", {
    autoClose: 3000,
    newestOnTop: true,
    pauseOnHover: false,
    pauseOnFocusLoss: false,
  });
};

const submitForm = async () => {
  try {
    const token = localStorage.getItem("access_token");
    const formData = new FormData();
    formData.append("user_id", applyform_data.user_id);
    formData.append("product_ad_id", applyform_data.product_id);
    formData.append("price", applyform_data.price);
    formData.append("description", applyform_data.description);
    formData.append("img_url", applyform_data.img_url);
    formData.append("name", applyform_data.name);
    formData.append("surname", applyform_data.surname);
    formData.append("email", applyform_data.email);
    formData.append("phone", applyform_data.phone);

    if (file.value) {
      formData.append("image", filenew.value); // 'image' backend'de kullanılan anahtar adı
    } else {
      formData.append("img_url", ""); // Resim yoksa boş bir img_url gönder
    }
    const data = await axios.post(
      "http://localhost:3000/applied_forms/apply",
      formData,
      {
        headers: {
          Authorization: `Bearer: ${token}`,
          "Content-Type": "multipart/form-data", // multipart form-data kullanarak dosya ve diğer verileri gönderiyoruz
        },
      }
    );
    closeModal();
    setTimeout(() => {
      notify();
    }, 100);
  } catch (error) {
    if (error.response) {
      console.error("Sunucu Hatası:", error.response.data);
    } else if (error.request) {
      console.error("Sunucudan Cevap Alınamadı:", error.request);
    } else {
      console.error("İstek Hatası:", error.message);
    }
  }
};
</script>

<template>
  <!-- <pre class="bg-green-300">formdata: <br>{{ applyform_data }}</pre> -->
  <div
    class="relative transform overflow-hidden rounded-lg bg-white text-left transition-all sm:w-full sm:max-w-sm"
  >
    <p class="mt-2 text-2xl text-center font-bold leading-7 text-gray-900">
      Başvuru Formu
    </p>

    <div class="bg-white px-4 pt-4 sm:p-6 border-b mb-4 text-sm">
      <div class="sm:flex sm:items-start">
        <div class="content">
          <h3 class="mb-4 underline font-medium">
            Başvuru yapmak istediğiniz ürün:
          </h3>
          <div class="flex gap-4">
            <img :src="img_url" alt="Item Image" class="w-20 h-20" />
            <div>
              <p class=""><strong> Adı:</strong> {{ title }}</p>
              <p class=""><strong> Fiyatı:</strong> {{ price }} TL</p>
              <p class=""><strong> Açıklaması:</strong> {{ description }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="border rounded-xl py-2 px-2 text-sm">
      <p class="text-red-800">Profil Bilgileri</p>

      <p class="inline-flex mr-4">
        İsminiz:&nbsp; <b> {{ profileInfo.name }} </b>
      </p>
      <p class="inline-flex">
        Soyisminiz:&nbsp; <b> {{ profileInfo.surname }} </b>
      </p>
      <p>
        Telefon Numaranız:&nbsp;
        <b> {{ profileInfo.phone }} </b>
      </p>
      <p>
        E-Postanız:&nbsp; <b> {{ profileInfo.email }}</b>
      </p>
      <p class="text-red-800 underline pt-2 text-xs">
        Bu bilgiler karşı taraf ile paylaşılacaktır.
      </p>
    </div>
    <div class="mt-4">
      <form action="" @submit.prevent="submitForm">
        <!-- slider -->
        <div class="col-span-full">
          <label
            for="price"
            class="text-sm block font-medium leading-6 text-gray-900"
            >Teklif Fiyat:
            <span class="text-xs font-light"
              >(Max {{ props.price }} TL)</span
            ></label
          >
          <div class="col-span-full">
            <input
              v-model="sliderValue"
              type="range"
              min="0"
              :max="props.price"
              class="slider w-full bg-gray-300 rounded-full mb-2 appearance-none"
              :style="{
                background:
                  'linear-gradient(to right, #6366f0 ' +
                  (sliderValue / props.price) * 100 +
                  '%, #ddd 0%)',
              }"
            />

            <br />
            <div
              class="flex rounded-md shadow-sm ring-1 ring-inset ring-gray-300 focus-within:ring-2 focus-within:ring-inset focus-within:ring-indigo-600 sm:max-w-md"
            >
              <input
                type="number"
                min="0"
                :max="props.price"
                v-model="sliderValue"
                id="price"
                name="price"
                class="block flex-1 border-0 bg-transparent py-1.5 pl-2 text-gray-900 focus:ring-0 sm:text-sm/6"
              />
              <span
                class="flex select-none pr-4 items-center text-gray-500 sm:text-sm"
                >TL</span
              >
            </div>
          </div>
          <br />
        </div>
        <!-- desc -->
        <div class="col-span-full">
          <label
            for="formdescription"
            class="block text-sm font-medium leading-6 text-gray-900"
            >Eklemek istedikleriniz:</label
          >
          <div class="relative">
            <textarea
              v-model="textarea_description"
              placeholder="Eklemek istediklerinizi girin."
              id="formdescription"
              name="about"
              rows="4"
              maxlength="300"
              class="resize-none block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
            />
            <span class="opacity-40 text-xs absolute right-1 bottom-0"
              >{{ textarea_description.length }}/300</span
            >
          </div>
          <br />
        </div>
        <!-- fileupload -->
        <div class="col-span-full">
          <label
            for="cover-photo"
            class="text-sm font-medium leading-6 text-gray-900"
            >Takaslanacak Eşyanın Fotoğrafı:</label
          >
          <div
            @dragover="handleDragOver"
            @drop="handleDrop"
            class="flex justify-center rounded-lg border border-dashed border-gray-900/25 px-2 py-2"
          >
            <div class="text-center">
              <PhotoIcon
                v-if="!previewUrl"
                class="mx-auto h-12 w-12 text-gray-300"
                aria-hidden="true"
              />
              <div
                v-if="!previewUrl"
                class="flex justify-center text-sm leading-6 text-gray-600"
              >
                <label
                  for="file-upload"
                  class="relative cursor-pointer rounded-md bg-white font-semibold text-indigo-600 focus-within:outline-none focus-within:ring-2 focus-within:ring-indigo-600 focus-within:ring-offset-2 hover:text-indigo-500"
                >
                  <p>Fotoğraf yükleyin.</p>
                  <input
                    id="file-upload"
                    name="file-upload"
                    accept=".png, .jpeg, .jpg"
                    type="file"
                    class="sr-only"
                    @change="handleFileUpload"
                  />
                </label>
              </div>

              <div v-if="previewUrl" class="relative group mt-2">
                <p class="text-gray-700 text-sm font-semibold">Önizleme:</p>
                <div class="relative inline-block">
                  <img
                    :src="previewUrl"
                    alt="Önizleme"
                    class="max-h-20 mx-auto border border-gray-300 rounded-lg shadow-sm"
                  />
                  <button type="button" @click="previewUrl = null; file = null" class="absolute -top-2 -right-2 bg-red-600 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs hover:bg-red-700 shadow-md">
                    X
                  </button>
                </div>
              </div>
              <div
                v-if="previewUrl"
                class="flex flex-col text-sm leading-6 text-gray-600 mt-2"
              >
                <label
                  for="file-upload"
                  class="relative cursor-pointer rounded-md bg-white font-semibold text-indigo-600 focus-within:outline-none focus-within:ring-indigo-600 focus-within:ring-offset-2 hover:text-indigo-500"
                >
                  <span class="text-xs">Başka bir fotoğraf yükleyin</span>
                  <input
                    id="file-upload"
                    name="file-upload"
                    accept=".png, .jpeg, .jpg"
                    type="file"
                    class="sr-only"
                    @change="handleFileUpload"
                  />
                </label>
              </div>
              <p class="text-xs leading-5 text-gray-600">
                PNG, JPG en fazla 5MB
              </p>
            </div>
          </div>
        </div>
      </form>
      <div v-if="isOwnListing" class="mt-4 p-3 bg-red-100 border border-red-200 text-red-700 rounded-lg text-sm font-semibold text-center">
        Kendi ilaninizda basvuramazsiniz!
      </div>
      <div class="mt-4 flex justify-between">
        <button type="button" class="btn-secondary" @click="$emit('closeform')">
          Geri
        </button>
        <button v-if="!isOwnListing" type="button" class="btn-primary" @click="submitForm">
          Gönder
        </button>
      </div>
    </div>
  </div>
</template>

<style>
.slider::-webkit-slider-runnable-track {
  height: 10px;
}

.slider::-webkit-slider-thumb {
  position: relative;
  top: -6px;
  appearance: none;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  @apply bg-[#4338ca];
  border: none;
  cursor: pointer;
}

.slider::-moz-range-thumb {
  width: 20px;
  height: 20px;
  border-radius: 50%;
  @apply bg-indigo-500;
  border: none;
  cursor: pointer;
}

.slider::-ms-thumb {
  width: 20px;
  height: 20px;
  border-radius: 50%;
  @apply bg-indigo-500;
  border: none;
  cursor: pointer;
}
.btn-primary {
  background-color: #4f46e5;
  color: white;
  padding: 8px 16px;
  border-radius: 6px;
  transition: 0.3s;
}
.btn-primary:hover {
  background-color: #4338ca;
}

.btn-secondary {
  background-color: #e5e7eb;
  color: #374151;
  padding: 8px 16px;
  border-radius: 6px;
  transition: 0.3s;
}
.btn-secondary:hover {
  background-color: #d1d5db;
}
</style>

<script setup>
import { PhotoIcon, UserCircleIcon } from '@heroicons/vue/24/solid'
import { reactive, ref, onMounted } from 'vue';
const islost = ref(null)
import axios from 'axios';
import ProductCard from '../components/ProductCard.vue';
import LostProductCard from '../components/LostProductCard.vue';

import { fetchProfile } from '../composables/FetchProfile';
import { useRouter } from 'vue-router';
const router = useRouter();

const exampleimage = "/public/example/example.jpg"
const currentdate = new Date().toLocaleString()
const splitDate = currentdate.split(" ")

//profil bilgileri
const profileInfo = ref(null);
const profileData = reactive({})
onMounted(async () => {
  try {
    const profile_response = await fetchProfile();
    profileInfo.value = profile_response.data; // 'data' kısmını profileInfo'ya ata
    profileData.user_id = profileInfo.value.data.id;
    profileData.name = profileInfo.value.data.name;
    profileData.surname = profileInfo.value.data.surname;
    profileData.phone = profileInfo.value.data.phone;
    profileData.email = profileInfo.value.data.email;
  } catch (error) {
    console.error('Profil yüklenemedi:', error);
    router.push("/login")
  }
});


const rawPrice = ref('');       // Backend'e gönderilecek ham değer
const formattedPrice = ref(''); // Kullanıcıya gösterilecek biçimlendirilmiş değer

function formatCurrency(event) {
  // Girilen değerden yalnızca rakamları al
  let numericInput = event.target.value.replace(/[^0-9]/g, '');

  // 10 karakter sınırını kontrol et
  if (numericInput.length > 10) {
    numericInput = numericInput.slice(0, 10); // İlk 10 karakteri al
  }

  rawPrice.value = numericInput;

  // Sayıyı virgüllü formatta gösterim için biçimlendir (₺ simgesi olmadan)
  formattedPrice.value = new Intl.NumberFormat('tr-TR', {
    minimumFractionDigits: 0,
  }).format(rawPrice.value);
}

//applyform
const applyform_data = reactive({
  title: 'Eşya Başlığı',
  description: 'Eşyanın Açıklaması',
  img_url: 'imgurl',
  price: '',
  islost: true
});
const submitForm = async () => {
  try {
    const token = localStorage.getItem("access_token")
    const formData = new FormData();
    formData.append('user_id', profileData.user_id)
    formData.append('title', applyform_data.title)
    formData.append('description', applyform_data.description);
    formData.append('price', rawPrice.value ? rawPrice.value : 0)
    formData.append('islost', applyform_data.islost);
    formData.append('img_url', applyform_data.img_url); // img_url sabit olarak eklenmiş
    if (file.value) {
      formData.append('image', file.value); // 'image' backend'de kullanılan anahtar adı
    }
    const data = await axios.post('http://localhost:3000/productads/addproduct', formData, {
      headers: {
        Authorization: `Bearer: ${token}`,
        "Content-Type": "multipart/form-data", // multipart form-data kullanarak dosya ve diğer verileri gönderiyoruz
      }
    });
    console.log(data);
    router.push("/")
  } catch (error) {
    if (error.response) {
      // Sunucu hatası
      console.error('Sunucu Hatası:', error.response.data);
    } else if (error.request) {
      // İstek gönderildi ama cevap alınamadı
      console.error('Sunucudan Cevap Alınamadı:', error.request);

    } else {
      console.log(islost.value);

      // İstek oluşturulurken hata oluştu
      console.error('İstek Hatası:', error.message);
    }
  }
};








//fileuplad
const file = ref(null);
const previewUrl = ref(null);
const handleFileUpload = (event) => {
  const uploadedFile = event.target.files[0];
  console.log(uploadedFile);
  previewImage(uploadedFile);
};
const previewImage = (imageFile) => {
  file.value = imageFile;
  previewUrl.value = URL.createObjectURL(imageFile);
};
const handleDrop = (event) => {
  event.preventDefault();
  const droppedFile = event.dataTransfer.files[0];
  previewImage(droppedFile);
};
const handleDragOver = (event) => {
  event.preventDefault();
};
</script>



<template>
  <div class="flex flex-col lg:flex-row lg:justify-center items-start gap-12 py-10 px-4 max-w-[1600px] mx-auto overflow-hidden">
    <div class="max-w-lg w-full md:border mx-auto lg:mx-0 rounded-2xl md:p-10  bg-slate-100 shadow-sm "> 
      <form @submit.prevent="submit">
        <div class="space-y-2">
          <div class="border-b border-gray-900/10 pb-6">
            <div class="pb-6 text-center">
              <h2 class="text-2xl font-bold leading-7 text-gray-900">İlan Oluştur</h2>
              <p class="mt-1 text-sm leading-6 text-gray-600">Listelemek istediğiniz eşya hakkındaki bilgileri girin.
              </p>
            </div>
            <fieldset class="p-2 md:text-base text-sm">
              <div class="grid grid-cols-8 gap-2">
                <p class="text-md col-span-2 font-semibold leading-6 text-gray-900 "> İlanın türü:</p>
                <div class="flex items-center col-span-3 gap-x-1 justify-center">
                  <input v-model="applyform_data.islost" id="lostitem" name="productadtype" type="radio" :value="true"
                    class="h-4 w-4 border-gray-300 text-indigo-600 focus:ring-indigo-600" />
                  <label for="lostitem" class="block  text-sm font-medium leading-6 text-gray-900">Kayıp
                    Eşya</label>
                </div>
                <div class="flex items-center col-span-3 gap-x-1 justify-center">
                  <input v-model="applyform_data.islost" type="radio" id="tradingitem" :value="false" name="productadtype"
                    class="h-4 w-4 border-gray-300 text-indigo-600 focus:ring-indigo-600" />
                  <label for="tradingitem" class="block  text-sm font-medium leading-6 text-gray-900">Takaslık
                    Eşya</label>
                </div>
              </div>
            </fieldset>
            <div class="mt-4">
              <div id="title" class="relative">
                <div class="mt-2">
                  <label for="title" class="text-sm">Eşya Adı</label>
                  <input v-model="applyform_data.title" type="text" name="" placeholder="Eşya Başlığı" maxlength="30"
                    class="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6" />
                </div>
              </div>
              <div id="price" v-if="!applyform_data.islost" class="relative">
                <div class="mt-2">
                <label for="price" class="text-sm">Eşyanın Fiyatı</label>
                  <input id="price" type="number" name="name" placeholder="Eşyanın Fiyatı (TL)" min="0" @input="formatCurrency"
                    v-model="rawPrice" maxlength="10"
                    class="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6" />
                </div>
              </div>
              <div id="description" class="relative mt-2">
                <label for="phone" class="text-sm">Eşya Bilgileri</label>
                <textarea v-model="applyform_data.description" id="formdescription" name="about" rows="3"
                  maxlength="300" value="Eşya Açıklaması"
                  class="resize-none block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6" />
              </div>
              <div id="photo" class="relative mt-2 ">
                <label for="phone" class="text-sm">Eşyanın Fotoğrafı</label>
                <div @dragover="handleDragOver" @drop="handleDrop"
                  class="flex bg-white justify-center rounded-md border-0 shadow-sm ring-1 ring-inset ring-gray-300 px-2 py-2 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6">
                  <div class="text-center">
                    <PhotoIcon v-if="!previewUrl" class="mx-auto h-12 w-12 text-gray-300" aria-hidden="true" />
                    <div v-if="!previewUrl" class=" flex justify-center text-sm leading-6 text-gray-600">
                      <label for="file-upload"
                        class="relative cursor-pointer rounded-md bg-white font-semibold text-indigo-600 focus-within:outline-none focus-within:ring-2 focus-within:ring-indigo-600 focus-within:ring-offset-2 hover:text-indigo-500">
                        <p>Eşyanın fotoğrafını yükleyin.</p>
                        <input id="file-upload" name="file-upload" accept=".png, .jpeg, .jpg" type="file"
                          class="sr-only" @change="handleFileUpload" />
                      </label>
                    </div>


                    <!-- Önizleme -->
                    <div v-if="previewUrl" class="relative group mt-2">
                      <p class="text-gray-700 text-sm font-semibold">Önizleme:</p>
                      <div class="relative inline-block">
                        <img :src="previewUrl" alt="Önizleme" class="max-h-40 border border-gray-300 rounded-lg shadow" />
                        <button type="button" @click="previewUrl = null; file = null" class="absolute -top-2 -right-2 bg-red-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs hover:bg-red-700 shadow-md">
                          X
                        </button>
                      </div>
                    </div>
                    <div v-if="previewUrl" class="flex flex-col text-sm leading-6 text-gray-600">
                      <label for="file-upload"
                        class="relative cursor-pointer rounded-md bg-white font-semibold text-indigo-600 focus-within:outline-none  focus-within:ring-indigo-600 focus-within:ring-offset-2 hover:text-indigo-500">
                        <span>Başka bir fotoğraf yükleyin</span>
                        <input id="file-upload" name="file-upload" accept=".png, .jpeg, .jpg" type="file"
                          class="sr-only" @change="handleFileUpload" />
                      </label>

                    </div>
                    <p class="text-xs leading-5 text-gray-600">PNG, JPG en fazla 5MB</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class=" px-4 py-3 sm:flex sm:flex-row-reverse sm:px-6">
          <button type="submit" @click="submitForm"
            class="inline-flex w-full justify-center bg-indigo-500 rounded-md px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-700 sm:ml-3 sm:w-auto">Gönder</button>
          <button type="button"
            class="mt-3 inline-flex w-full justify-center rounded-md bg-white px-3 py-2 text-sm font-semibold text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-100 sm:mt-0 sm:w-auto">İptal</button>
        </div>
      </form>
    </div>
    <div id="examplecard" class=" lg:mt-12 w-full  lg:w-5/12 mx-auto">
      <div class="text-center text-2xl font-bold block p-1 mb-4">
        <p v-if="applyform_data.islost" class="">Kayıp Eşya Örnek İlanı</p>
        <p v-else class="">Takaslık Eşya Örnek İlanı</p>
        <p class="text-sm text-gray-500 font-medium">
          İlanınız
          yayınlandığında alttaki
          gibi
          görünecektir.
        </p>
      </div>
      
      <div class="flex pointer-events-none" v-if="!applyform_data.islost" id="tradingitem-card">
        <ProductCard class="mx-auto" :title="applyform_data.title" :description="applyform_data.description" :price="Number(rawPrice) || 0"
          :img_url="previewUrl? previewUrl : exampleimage" />
      </div>

      <div class="flex pointer-events-none" v-else id="lostitem-card">
        <LostProductCard :title="applyform_data.title"
                :description="applyform_data.description" :img_url="previewUrl? previewUrl : exampleimage" :date="splitDate[0]" />
      </div>
      <!-- <div id="lostitem-card" v-else class="bg-gray-300 lg:w-3/5 mx-auto flex ">
        <div class="md:flex-shrink-0 ">
          <img v-if="previewUrl" class="object-cover" :src="previewUrl" alt="Ornek Fotograf">
          <img v-else class="object-cover" src="" alt="Ornek Fotograf">
        </div>
        <div class="p-3 flex flex-col justify-between w-full" style="background-color:#030d22;">
          <div class="top">
            <div class="flex align-middle justify-between">
              <div class="uppercase tracking-wide text-md pr-3 text-white font-semibold">{{ applyform_data.title }}
              </div>
              <span class="block mt-1 leading-tight text-gray-100 text-nowrap font-light" style="font-size: x-small;">{{
                splitDate[0] }}</span>
            </div>
            <hr>
          </div>
          <div class="bottom overflow-y-scroll break-words   md:h-20 max-h-24">
            <p class="text-xs text-gray-300">{{ applyform_data.description }}</p>
          </div>
          <div class="footer flex text-sm justify-between">
            <div class="btn bg-white font-bold hover:bg-yellow-500">
              <button class="px-2" style="color:#030d22;">Başvur</button>
            </div>
            <button class="text-white icon px-3 hover:bg-yellow-600" href="#">
              <i class="pi pi-heart w-1"></i>
            </button>
          </div>
        </div>
      </div> -->




    </div>
  </div>

</template>

<template>
    <div class="flex min-h-full flex-1 flex-col justify-center mt-16 py-12 px-8">
        <div class=" sm:mx-auto sm:w-full sm:max-w-lg mb-4">
            <div class="flex align-middle justify-center ">
                <router-link to="/" class="text-3xl md:text-5xl font-black">Eşyan Kampüste!</router-link>
            </div>
            <h2 class="text-center text-lg  leading-9 tracking-tight text-gray-600">Hesabına
                Giriş Yap
            </h2>
        </div>

        <div class="mt-5 sm:mx-auto sm:w-full sm:max-w-sm lg:grid-rows-2">
            <form @submit.prevent="submit" class="space-y-6 sm:grid-cols-6" action="#" method="POST">
                <div id="email" class="mt-2">
                    <input v-model="data.email" id="email" name="email" type="email" placeholder="E-Posta"
                        autocomplete="name"
                        class="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6" />
                </div>

                <div id="password" class="mt-2">
                    <input v-model="data.password" placeholder="Sifre" id="password" name="password" type="password"
                        autocomplete="current-password"
                        class="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6" />
                </div>
                <div id="button">
                    <button type="submit"
                        class="flex w-full justify-center rounded-md bg-indigo-600 px-3 py-1.5 text-sm font-semibold leading-6 text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600">Giriş
                        Yap</button>
                </div>
            </form>

            <p class="mt-10 text-center text-sm text-gray-500">
                Hesabın yok mu?
                <router-link to="/signup"
                    class="font-semibold leading-6 text-indigo-600 hover:text-indigo-500 underline">Kayıt
                    Ol</router-link>
            </p>
        </div>
    </div>

</template>


<script setup>
import { useRouter } from 'vue-router';
const router = useRouter();
import axios from 'axios';
import { onMounted, reactive, ref } from 'vue';
import { useStore } from 'vuex'
const store = useStore();
const message = ref('');

const data = reactive({
    email: "",
    password: ""
});

// Oturum açma fonksiyonu
const submit = async () => {
    try {
        const response = await axios.post("http://localhost:3000/authorization/login", data, {
            withCredentials: true
        });
        console.log('Giriş Başarılı:', response.data);
        await store.dispatch('setAuth', true)
        const access_token = response.data.access_token; // Token'ı doğru yanıt nesnesinden al
        localStorage.setItem('access_token', access_token);
        sessionStorage.setItem('access_token', access_token);

        // Başarılı giriş sonrası profil bilgilerini al
        router.push("/")
    } catch (error) {
        if (error.response) {
            // Sunucu hatası
            console.error('Sunucu Hatası:', error.response.data);
            message.value = 'Giriş başarısız: ' + error.response.data.message;
        } else if (error.request) {
            // İstek gönderildi ama cevap alınamadı
            console.error('Sunucudan Cevap Alınamadı:', error.request);
            message.value = 'Sunucudan cevap alınamadı.';
        } else {
            // İstek oluşturulurken hata oluştu
            console.error('İstek Hatası:', error.message);
            message.value = 'İstek hatası: ' + error.message;
        }
    }
};




</script>

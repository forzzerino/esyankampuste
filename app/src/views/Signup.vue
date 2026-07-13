<script setup>
import { useRouter } from "vue-router";
import axios from "axios";
import { reactive, ref, watch } from "vue";
import { useStore } from "vuex";
const router = useRouter();
const store = useStore();

const data = reactive({
  name: "",
  surname: "",
  email: "",
  password: "",
  university_number: "",
  phone: "",
});
const nameerror = ref("");
watch(
  () => {
    if (data.name && data.surname) {
      nameerror.value = "";
    }
  },
  { deep: true }
);
const mailerror = ref("");
watch(data, () => {
  // E-posta regex'i
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (data.email === "") {
    mailerror.value = "";
  } else if (!emailRegex.test(data.email)) {
    mailerror.value = "* E-Postanız 'ornek@ornek.com' şeklinde olmalı.";
  } else {
    mailerror.value = "";
  }
});

const passworderror = ref("");
watch(
  () => {
    if (data.password) {
      passworderror.value = "";
    }
  },
  { deep: true }
);

const initialPasswordAuth = [
  "Şifreniz en az 8 karakter olmalı.",
  "Şifre en az bir küçük karakter içermeli.",
  "Şifre en az bir büyük karakter içermeli.",
  "Şifre en az bir sayı içermeli.",
  "Şifreniz en az bir tane özel karakter içermeli.",
];

const passwordauth = ref(
  initialPasswordAuth.map((auth) => ({ text: auth, valid: false }))
);
const showPasswordAuth = ref(false);

watch(data, () => {
  validatePassword();
});

function validatePassword() {
  const password = data.password;

  passwordauth.value = passwordauth.value.map((auth, index) => {
    switch (index) {
      case 0:
        return { text: initialPasswordAuth[0], valid: password.length >= 8 };
      case 1:
        return { text: initialPasswordAuth[1], valid: /[a-z]/.test(password) };
      case 2:
        return { text: initialPasswordAuth[2], valid: /[A-Z]/.test(password) };
      case 3:
        return { text: initialPasswordAuth[3], valid: /[0-9]/.test(password) };
      case 4:
        return {
          text: initialPasswordAuth[4],
          valid: /[!@#\$%\^&\*_]/.test(password),
        };
      default:
        return auth;
    }
  });
}
function handleBlur() {
  validatePassword();
  showPasswordAuth.value = false;
}
const uninoerror = ref("");
watch(data, () => {
  if (data.university_number) {
    uninoerror.value = "";
  }
});

const submit = async () => {
  try {
    const register = await axios.post(
      "http://localhost:3000/authorization/signup",
      data
    );
    console.log("Kayıt Başarılı:", register.data);

    const userdata = {
      email: data.email,
      password: data.password,
    };

    const response = await axios.post(
      "http://localhost:3000/authorization/login",
      userdata,
      {
        withCredentials: true,
      }
    );
    console.log("Giriş Başarılı:", response.data);

    const access_token = response.data.access_token;
    localStorage.setItem("access_token", access_token);
    sessionStorage.setItem("access_token", access_token);
    await store.dispatch("setAuth", true);

    router.push("/");

    // await router.push("/login");
  } catch (error) {
    if (error.response) {
      /* mailerror.value = error.response.data.error */
      // Sunucu hatası
      if (!data.email) {
        mailerror.value = "* E-Posta doldurulması zorunludur.";
      }
      if (!(data.name && data.surname)) {
        nameerror.value = "* Ad ve Soyad doldurulması zorunludur.";
      }
      if (!data.password) {
        passworderror.value = "* Şifre doldurulması zorunludur.";
      }
      if (!data.university_number) {
        uninoerror.value = "* Üniversite numarası doldurulması zorunludur.";
      }

      if (error.response.data.error === "E-Posta sistemde kayıtlı.") {
        mailerror.value = error.response.data.error;
      }
      if (error.response.data.error === "Isim doldurulması zorunludur.") {
        nameerror.value = "* Ad ve Soyad doldurulması zorunludur.";
      }
      if (
        error.response.data.error ===
        "Şifre en az 8 karakter, bir büyük harf, bir küçük harf, bir sayı ve bir özel karakter içermelidir."
      ) {
        passworderror.value = `Şifrenizi Kontrol Edin`;
      }

      console.error("Sunucu Hatası:", error.response.data);
    } else if (error.request) {
      // İstek gönderildi ama cevap alınamadı

      console.error("Sunucudan Cevap Alınamadı:", error.request);
    } else {
      // İstek oluşturulurken hata oluştu
      console.error("İstek Hatası:", error.message);
    }
  }
};
</script>

<template>
  <div
    id="alert-3"
    class="flex items-center p-4 mb-4 text-green-800 rounded-lg bg-green-50 dark:bg-gray-800 dark:text-green-400"
    role="alert"
  >
    <svg
      class="flex-shrink-0 w-4 h-4"
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
      fill="currentColor"
      viewBox="0 0 20 20"
    >
      <path
        d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5ZM9.5 4a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3ZM12 15H8a1 1 0 0 1 0-2h1v-3H8a1 1 0 0 1 0-2h2a1 1 0 0 1 1 1v4h1a1 1 0 0 1 0 2Z"
      />
    </svg>
    <span class="sr-only">Info</span>
    <div class="ms-3 text-sm font-medium">
      Kaydınız başarıyla oluşturuldu. Giriş yapabilirsiniz.
    </div>
    <button
      type="button"
      class="ms-auto -mx-1.5 -my-1.5 bg-green-50 text-green-500 rounded-lg focus:ring-2 focus:ring-green-400 p-1.5 hover:bg-green-200 inline-flex items-center justify-center h-8 w-8 dark:bg-gray-800 dark:text-green-400 dark:hover:bg-gray-700"
      data-dismiss-target="#alert-3"
      aria-label="Close"
    >
      <span class="sr-only">Close</span>
      <svg
        class="w-3 h-3"
        aria-hidden="true"
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 14 14"
      >
        <path
          stroke="currentColor"
          stroke-linecap="round"
          stroke-linejoin="round"
          stroke-width="2"
          d="m1 1 6 6m0 0 6 6M7 7l6-6M7 7l-6 6"
        />
      </svg>
    </button>
  </div>
  <div
    id="register"
    class="flex min-h-full flex-1 flex-col justify-center mt-16 py-12 px-8"
  >
    <div class="sm:mx-auto sm:w-full sm:max-w-lg mb-4">
      <div class="flex align-middle justify-center">
        <router-link to="/" class="text-3xl md:text-5xl font-black"
          >Eşyan Kampüste!</router-link
        >
      </div>
      <h2 class="text-center text-lg leading-9 tracking-tight text-gray-600">
        Hesabına Giriş Yap
      </h2>
    </div>

    <div class="mt-5 sm:mx-auto sm:w-full sm:max-w-sm lg:grid-rows-2">
      <form
        @submit.prevent="submit"
        ref="form"
        class="space-y-6 sm:grid-cols-6"
        method="POST"
        action="/"
      >
        <div class="grid grid-cols-2 gap-4">
          <div id="name" class="relative">
            <p
              class="absolute -top-2 text-xs text-red-600 font-medium text-nowrap"
            >
              {{ nameerror }}
            </p>
            <div class="mt-2">
              <input
                v-model="data.name"
                type="text"
                name="name"
                placeholder="Ad"
                class="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
              />
            </div>
          </div>
          <div id="surname">
            <div class="mt-2 sm:col-span-3">
              <input
                v-model="data.surname"
                name="surname"
                type="text"
                placeholder="Soyad"
                class="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
              />
            </div>
          </div>
        </div>
        <div id="email" class="relative mt-2">
          <p v-if="mailerror" class="absolute -top-4 text-xs text-red-600">
            {{ mailerror }}
          </p>
          <input
            v-model="data.email"
            name="email"
            type="email"
            minlength="5"
            maxlength="30"
            placeholder="E-Posta"
            :class="{
              'border-spacing-1.5 border-1 border-red-500  focus:ring-red-600':
                mailerror,
            }"
            class="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
          />
        </div>

        <div id="password" class="relative mt-2">
          <p v-if="passworderror" class="absolute -top-4 text-xs text-red-600">
            {{ passworderror }}
          </p>
          <input
            v-model="data.password"
            @focus="showPasswordAuth = true"
            @blur="showPasswordAuth = false"
            type="password"
            placeholder="Şifre"
            class="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
          />
          <div
            v-if="showPasswordAuth"
            class="rounded absolute -right-72 -top-10 bg-indigo-50 p-2 border-2 border-indigo-600"
          >
            <p
              v-for="(item, index) in passwordauth"
              :key="index"
              :class="{
                'text-green-600': item.valid,
                'text-red-600': !item.valid,
              }"
              class="text-xs leading-5"
            >
              {{ item.text }} <span v-if="item.valid">✔</span>
            </p>
          </div>
        </div>
        <div id="unino">
          {{ data.university_number }}
          <div class="relative mt-2">
            <p v-if="uninoerror" class="absolute -top-4 text-xs text-red-600">
              {{ uninoerror }}
            </p>
            <input
              v-model="data.university_number"
              name="university_number"
              type="text"
              placeholder="Universite Numarası"
              class="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
            />
          </div>
        </div>
        <div id="phone">
          <div class="mt-2">
            <input
              v-model="data.phone"
              name="phone"
              type="tel"
              placeholder="Telefon"
              class="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
            />
          </div>
        </div>
        <div id="button">
          <button
            type="submit"
            class="flex w-full justify-center rounded-md bg-indigo-600 px-3 py-1.5 text-sm font-semibold leading-6 text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
          >
            Kayıt Ol
          </button>
        </div>
      </form>

      <p class="mt-10 text-center text-sm text-gray-500">
        Hesabın var mı?
        {{ " " }}
        <router-link
          to="/login"
          class="font-semibold leading-6 text-indigo-600 hover:text-indigo-500 underline"
          >Giriş Yap</router-link
        >
      </p>
    </div>
  </div>
</template>
<style></style>

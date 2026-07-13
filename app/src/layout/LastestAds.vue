<script setup>
import axios from "axios";
import { onMounted, ref } from "vue";
import { useStore } from "vuex";
import { computed } from "vue";
import { latestProducts } from "../composables/getLatestProducts"; // Composable'ı içeri alıyoruz
const { latestdata, loading } = latestProducts();

const store = useStore();
const auth = computed(() => store.state.authenticated);

import { ArrowRightCircleIcon } from "@heroicons/vue/20/solid";
</script>

<template>
  <!-- <pre>{{ latestdata }}</pre> -->
  <div class="mx-auto bg-gray-900">
    <div
      class="max-w-[1920px] mx-auto relative isolate overflow-hidden px-4 lg:px-16 py-8 text-sm md:text-md shadow-2xl flex justify-around flex-col xl:flex-row"
    >
      <svg
        viewBox="0 0 1024 1024"
        class="absolute -z-10 h-[64rem] w-[64rem] -translate-y-1/2 [mask-image:radial-gradient(closest-side,white,transparent)] sm:left-full sm:-ml-80 lg:-top-3/4 lg:left-3/4 lg:ml-0 lg:translate-y-0"
        aria-hidden="true"
      >
        <circle
          cx="512"
          cy="512"
          r="512"
          fill="url(#759c1415-0410-454c-8f7c-9a820de03641)"
          fill-opacity="1"
        />
        <defs>
          <radialGradient id="759c1415-0410-454c-8f7c-9a820de03641">
            <stop stop-color="#7775D6" />
            <stop offset="1" stop-color="#E935C1" />
          </radialGradient>
        </defs>
      </svg>
      <div
        class="text-center lg:mx-0 my-auto lg:mr-16 xl:text-left leading-tight"
      >
        <h2
          class="text-4xl pb-2 font-bold tracking-tight text-white md:text-4xl lg:text-7xl"
        >
          Son listelenen ürünler.
        </h2>
        <p
          v-if="!auth"
          class="text-2xl font-bold tracking-tight text-white lg:text-4xl"
        >
          Eşyan Kampüste'ye hemen kaydol.
          <span style="color: #eab308">Eşyalarını ara.</span>
        </p>
        <p
          v-else
          class="text-2xl font-bold tracking-tight text-white lg:text-4xl"
        >
          <span style="color: #eab308">Eşyalarını buradan bulabilirsin.</span>
        </p>
        <p
          class="mt-6 lg:text-lg text-gray-300 [text-shadow:_0_1px_0_rgb(0_0_0_/_70%)]"
        >
          İlanların devamını görmek için ilan sayfasına gitmeniz gerekmektedir.
        </p>
        <div v-if="!auth" class="mt-10 gap-x-6 lg:justify-center">
          <a
            href="/signup"
            class="group px-2.5 py-2.5 pr-10 lg:text-xl font-bold hover:pr-12 duration-300 hover:bg-yellow-500 transition-all rounded-full text-sm text-gray-900 shadow-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 bg-white focus-visible:outline-white"
          >
            İlanlara git
            <ArrowRightCircleIcon
              class="ml-1.5 w-6 lg:w-7 absolute inline top text-indigo-600 transition-transform duration-300 group-hover:translate-x-2"
              aria-hidden="true"
            />
          </a>
        </div>
        <div v-if="auth" class="mt-10 gap-x-6 lg:justify-center">
          <a
            href="/products"
            class="group px-2.5 py-2.5 pr-10 lg:text-xl font-bold hover:pr-12 duration-300 hover:bg-yellow-500 transition-all rounded-full text-sm text-gray-900 shadow-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 bg-white focus-visible:outline-white"
          >
            İlanlara git
            <ArrowRightCircleIcon
              class="ml-1.5 w-6 lg:w-7 absolute inline top text-indigo-600 transition-transform duration-300 group-hover:translate-x-2"
              aria-hidden="true"
            />
          </a>
        </div>

        <div
          class="absolute -z-20 top-[50%] opacity-50 left-[14%] w-[30rem] overflow-hidden"
        >
          <img src="../assets/Saly-26.png" />
        </div>
      </div>

      <div class="py-12 md:px-16">
        <table class="w-full text-white">
          <thead class="md:text-xl text-sm">
            <tr>
              <th scope="col" class="text-left">
                <span class="sr-only">Image</span>
              </th>
              <th scope="col" class="text-left">Eşya</th>
              <!-- <th scope="col" class="text-left">
                Açıklama
              </th> -->
              <th scope="col" class="text-left py-4 px-2">İlan Türü</th>
            </tr>
          </thead>
          <tbody
            class="md:text-base text-xs"
            v-for="(product, index) in latestdata"
            :key="index"
          >
            <tr>
              <td class="py-2">
                <img
                  id="listImg"
                  :src="product.img_url"
                  class="w-16 h-16 md:w-32 md:h-32 rounded-md object-cover"
                  alt="Product Image"
                />
              </td>
              <td>
                <div class="ml-2">{{ product.title }}</div>
              </td>
              <!--  <td>
                <div class="max-w-xs">{{ product.description }}</div>
              </td> -->
              <td>
                <div v-if="product.islost" class="max-w-xs px-2">
                  Kayıp Eşya
                </div>
                <div v-else class="max-w-xs px-2">Takaslık Eşya</div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
  <!-- <div class="mx-auto max-w-[1800px]">
    <div
      class="relative isolate overflow-hidden bg-gray-900 px-16 py-8 text-sm md:text-md shadow-2xl sm:rounded-3xl  flex justify-around flex-col md:flex-row">
      <svg viewBox="0 0 1024 1024"
        class="absolute -z-10 h-[64rem] w-[64rem] -translate-y-1/2 [mask-image:radial-gradient(closest-side,white,transparent)] sm:left-full sm:-ml-80 lg:-top-3/4 lg:left-3/4 lg:ml-0  lg:translate-y-0"
        aria-hidden="true">
        <circle cx="512" cy="512" r="512" fill="url(#759c1415-0410-454c-8f7c-9a820de03641)" fill-opacity="0.7" />
        <defs>
          <radialGradient id="759c1415-0410-454c-8f7c-9a820de03641">
            <stop stop-color="#7775D6" />
            <stop offset="1" stop-color="#E935C1" />
          </radialGradient>
        </defs>
      </svg>
      <div class=" text-center lg:mx-0 my-auto lg:text-left ">
        <h2 class=" text-3xl font-bold tracking-tight text-white md:text-4xl lg:text-7xl">Son listelenen ürünler.
        </h2>
        <h2 v-if="!auth" class="text-2xl max-w-xl font-bold tracking-tight text-white  lg:text-4xl">Eşyan
          Kampüste'ye hemen kaydol. <span style="color:#eab308 ;">Eşyalarını ara.</span>
        </h2>
        <h2 v-else class="text-2xl max-w-xl font-bold tracking-tight text-white  lg:text-4xl"><span
            style="color:#eab308 ;">Eşyalarını buradan bulabilirsin.</span>
        </h2>
        <p class="mt-6 text-sm lg:text-lg leading-tight text-gray-300 [text-shadow:_0_1px_0_rgb(0_0_0_/_70%)]">
          İlanların devamını
          görmek için ilan sayfasına
          gitmeniz
          gerekmektedir.</p>
        <div v-if="!auth" class="mt-10 gap-x-6  lg:justify-center">
          <a href="/signup"
            class="group px-2.5 py-2.5 pr-10 lg:text-xl font-bold hover:pr-12 duration-300 hover:bg-yellow-500  transition-all rounded-full   text-sm  text-gray-900 shadow-sm 
            focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 bg-white  focus-visible:outline-white">
            İlanlara git
            <ArrowRightCircleIcon
              class=" ml-1.5 w-6 lg:w-7 absolute inline top text-indigo-600 transition-transform duration-300 group-hover:translate-x-2"
              aria-hidden="true" />
          </a>
        </div>
        <div v-if="auth" class="mt-10 gap-x-6  lg:justify-center">
          <a href="/product-list"
            class="group px-2.5 py-2.5 pr-10 lg:text-xl font-bold hover:pr-12 duration-300 hover:bg-yellow-500  transition-all rounded-full   text-sm  text-gray-900 shadow-sm 
            focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 bg-white  focus-visible:outline-white">
            İlanlara git
            <ArrowRightCircleIcon
              class=" ml-1.5 w-6 lg:w-7 absolute inline top text-indigo-600 transition-transform duration-300 group-hover:translate-x-2"
              aria-hidden="true" />
          </a>
        </div>


        <div class="absolute -z-20 top-[50%]  opacity-50 left-[14%] w-[30rem] overflow-hidden"><img
            src="../assets/Saly-26.png">
        </div>

      </div>
      <div class="py-12">
        <table class="w-full">
          <thead class="text-white">
            <tr>
              <th scope="col" class="">
                <span class="sr-only ">Image</span>
              </th>
              <th scope="col" class="text-left">
                Ürün
              </th>
              <th scope="col" class="text-left">
                Açıklama
              </th>
              <th scope="col" class="text-left  py-4 px-2">
                İlan Türü
              </th>
            </tr>
          </thead>
          <tbody v-for="(product, index) in latestdata" :key="index">
            <tr class="text-white font-light text-xs lg:text-md">
              <td class=" py-2 pr-10">
                <img id="listImg" :src="product.img_url" class="w-[5rem] rounded-md object-cover" alt="Product Image">
              </td>
              <td>
                <div class="max-w-xs"> {{ product.name }}</div>
              </td>
              <td>
                <div class="max-w-xs">{{ product.description }}</div>
              </td>
              <td>
                <div class="max-w-xs px-2"> {{ product.type }}</div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

    </div>
  </div> -->
</template>

<style scoped>
th {
  border-bottom: 1px solid rgba(255, 255, 255, 0.2);
}

tr {
  border-bottom: 1px solid rgba(255, 255, 255, 0.2);
}
</style>

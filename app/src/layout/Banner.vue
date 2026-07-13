<script setup>
import { computed } from "vue";
import { useStore } from "vuex";
const store = useStore();
const auth = computed(() => store.state.authenticated);

import { onMounted, ref } from "vue";
import { ArrowRightIcon } from "@heroicons/vue/20/solid";
const response = ref(null);
import { fetchProfile } from "../composables/FetchProfile"; // Fonksiyonu import et

onMounted(async () => {
  try {
    response.value = await fetchProfile(); // Import edilen fonksiyonu çağır
  } catch (error) {
    console.error("Profil yüklenemedi:", error);
  }
});
</script>
<template>
  <div class="max-w-[1920px] mx-auto text-center">
    <div
      class="bg-white overflow-hidden lg:h-[900px] md:h-[800px] sm:h-[600px]"
    >
      <div class="relative isolate px-4 lg:px-8">
        <div
          class="absolute inset-x-0 -top-40 transform-gpu overflow-hidden blur-3xl sm:-top-80"
          aria-hidden="true"
        >
          <div
            class="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-[#ff80b5] to-[#9089fc] opacity-30 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem]"
            style="
              clip-path: polygon(
                74.1% 44.1%,
                100% 61.6%,
                97.5% 26.9%,
                85.5% 0.1%,
                80.7% 2%,
                72.5% 32.5%,
                60.2% 62.4%,
                52.4% 68.1%,
                47.5% 58.3%,
                45.2% 34.5%,
                27.5% 76.7%,
                0.1% 64.9%,
                17.9% 100%,
                27.6% 76.8%,
                76.1% 97.7%,
                74.1% 44.1%
              );
            "
          />
        </div>
        <div class="mx-auto py-32 sm:py-48 lg:py-56">
          <div
            class="text-xs mb-3 md:text-base sm:mb-8 sm:flex sm:justify-center"
          >
            <div
              v-if="!auth"
              class="relative inline rounded-full px-3 py-1 leading-6 text-gray-600 ring-1 ring-gray-900/10 hover:ring-gray-900/60 transition-all cursor-pointer"
            >
              Aramıza hoş geldin.<a
                href="#latest"
                class="font-semibold text-indigo-600"
              >
                Son eklenen eşyalar için tıkla.</a
              >
            </div>
            <div
              v-if="auth"
              class="relative inline rounded-full px-3 py-1 leading-6 text-gray-600 ring-1 ring-gray-900/10 hover:ring-gray-900/60 transition-all cursor-pointer"
            >
              Hoş geldin
              <strong v-if="response">{{ response.data.data.name }}</strong
              >.<a href="#latest" class="font-semibold text-indigo-600">
                Son eklenen eşyalar için tıkla.</a
              >
            </div>
          </div>
          <div>
            <h1
              class="mx-auto font-bold tracking-tight text-gray-900 text-4xl sm:text-6xl md:text-7xl lg:text-9xl"
            >
              Eşya'n artık
              <strong>Kampüs</strong>'<strong>te!</strong>
            </h1>
            <!-- <p class="parag rounded-full mt-6 p-1 text-lg leading-8 text-gray-600">
              Öğrencilerin efor sarfetmeden diğer öğrenciler ile etkileşime girerek <br> eşya ihtiyaçlarını gidermesini
              amaçlıyoruz.
            </p> -->
            <div
              class="mt-10 flex items-center justify-center gap-x-6 text-sm md:text-xl"
            >
              <router-link
                to="/products"
                class="group transition-all rounded-full shadow-md"
                ><button
                  class="rounded-full transition-all bg-indigo-600 px-3.5 py-2.5 font-light shadow-2xl text-white hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
                >
                  Eşyalarını bul
                </button></router-link
              >
              <a
                href="#info"
                class="group border border-gray-800 px-2.5 py-2.5 pr-10 font-bold hover:pr-16 duration-300 transition-all rounded-full text-gray-900 shadow-md"
              >
                Dahası
                <ArrowRightIcon
                  class="ml-1.5 w-6 lg:w-7 absolute inline top transition-transform duration-300 group-hover:translate-x-6"
                  aria-hidden="true"
                />
              </a>
              <!-- <a href="#info"
                class="rounded-full transition-all  px-3.5 py-2.5  focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 hover:scale-105 border border-gray-800 hover:border-spacing-3  ">Dahası
                <span aria-hidden="true">→</span></a> -->
            </div>
          </div>
        </div>
        <div
          class="absolute inset-x-0 top-[calc(100%-13rem)] -z-10 transform-gpu overflow-hidden blur-3xl sm:top-[calc(100%-30rem)]"
          aria-hidden="true"
        >
          <div
            class="relative left-[calc(50%+3rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 bg-gradient-to-tr from-[#ff80b5] to-[#9089fc] opacity-30 sm:left-[calc(50%+36rem)] sm:w-[72.1875rem]"
            style="
              clip-path: polygon(
                74.1% 44.1%,
                100% 61.6%,
                97.5% 26.9%,
                85.5% 0.1%,
                80.7% 2%,
                72.5% 32.5%,
                60.2% 62.4%,
                52.4% 68.1%,
                47.5% 58.3%,
                45.2% 34.5%,
                27.5% 76.7%,
                0.1% 64.9%,
                17.9% 100%,
                27.6% 76.8%,
                76.1% 97.7%,
                74.1% 44.1%
              );
            "
          />
        </div>
        <div class="media overflow-hidden">
          <div
            class="img absolute -z-50 lg:top-[-25rem] lg:right-[-50rem] lg:scale-[45%] md:top-[-18rem] md:right-[-45rem] md:scale-[45%] sm:scale-[0%]"
            style="z-index: -5; rotate: -40deg"
          >
            <img src="../assets/Saly-8.png" alt="okey"
          </div>
        </div>
        <div
          class="img absolute lg:top-[-17rem] lg:left-[-40rem] md:scale-[50%] md:top-[-8rem] md:left-[-30rem] sm:scale-[0%]"
          style="z-index: -4"
        >
          <img src="../assets/Saly-35.png" alt="okey" />
        </div>
      </div>
    </div>
  </div>
</template>

<style>
.parag {
  background-color: rgba(71, 47, 47, 0.025);
  backdrop-filter: blur(8px);
  border-bottom: 1px solid rgba(255, 255, 255, 0.4);
  border-top: 1px solid rgba(252, 249, 249, 0.1);
}
</style>

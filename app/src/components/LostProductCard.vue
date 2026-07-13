<script setup>
const props = defineProps({
  title: String,
  description: String,
  price: Number,
  img_url: String,
  date: String,
});
import { StarIcon } from '@heroicons/vue/24/outline';
import { useStore } from 'vuex'
import { computed } from 'vue';

const store = useStore();
const auth = computed(() => store.state.authenticated)
</script>

<template>
  <div class="w-full md:w-[800px] max-w-[800px] bg-white border border-gray-200 rounded-2xl shadow-sm hover:shadow-[0_0_20px_rgba(0,0,0,0.2)] hover:scale-[1.02] transition-all duration-300 overflow-hidden flex flex-col md:flex-row items-center gap-6 p-4 cursor-pointer group">
    <!-- Image -->
    <div class="w-full md:w-48 h-48 flex-shrink-0 rounded-xl overflow-hidden bg-gray-50 border">
      <img :src="img_url" alt="Esya Resmi" class="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" />
    </div>

    <!-- Info -->
    <div class="flex-grow w-full flex flex-col justify-between md:h-48 py-1">
      <div>
        <div class="flex justify-between items-start gap-4 mb-2">
          <h3 class="text-lg font-bold text-gray-900 line-clamp-1">{{ title }}</h3>
          <span class="text-xs text-gray-500 font-medium whitespace-nowrap bg-gray-100 px-2.5 py-1 rounded-full">{{ date }}</span>
        </div>
        <p class="text-sm text-gray-600 line-clamp-3 leading-relaxed">{{ description }}</p>
      </div>

      <!-- Action Footer -->
      <div class="flex justify-between items-center mt-4 pt-3 border-t border-gray-100">
        <button v-if="auth" class="px-5 py-2 bg-indigo-600 text-white rounded-xl text-sm font-semibold hover:bg-indigo-700 transition-all shadow-sm">
          Detaylara Bak
        </button>
        <a v-else href="/login" class="px-5 py-2 bg-indigo-600 text-white rounded-xl text-sm font-semibold hover:bg-indigo-700 transition-all shadow-sm">
          Detaylara Bak
        </a>

        <button @click.stop="" class="p-2 border border-gray-200 rounded-full hover:bg-yellow-50 text-gray-400 hover:text-yellow-500 transition-all">
          <component :is="StarIcon" class="w-5 h-5" aria-hidden="true" />
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
</style>
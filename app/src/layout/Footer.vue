<script setup>
</script>

<template>
  <footer class="bg-gray-50 border-t border-gray-200 py-12 mt-12">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex flex-col md:flex-row justify-between items-center gap-6">
        <div class="text-center md:text-left">
          <span class="text-xl font-bold text-gray-900">EsyanKampuste!</span>
          <p class="mt-2 text-sm text-gray-500">Öğrenciler arasi güvenli ve kolay esya paylasim platformu.</p>
        </div>
        <div class="flex flex-wrap justify-center gap-6 text-sm text-gray-500">
          <a href="/#info" class="hover:text-indigo-600 transition-colors">Hakkımızda</a>
          <router-link to="/products" class="hover:text-indigo-600 transition-colors">İlanlar</router-link>
        </div>
      </div>
      <div class="border-t border-gray-200 mt-8 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-gray-400">
        <p>&copy; 2024 EsyanKampuste. Tüm Hakları Saklıdır.</p>
        <p>Can Öztürk tarafından geliştirilmiştir.</p>
      </div>
    </div>
  </footer>
</template>

<style scoped></style>

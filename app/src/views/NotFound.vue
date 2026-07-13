<template>
  <main class="grid min-h-screen place-items-center bg-white px-6 py-24 sm:py-32 lg:px-8">
    <div class="text-center">
      <p class="text-3xl font-extrabold text-indigo-600">404</p>
      <h1 class="mt-4 text-5xl font-bold tracking-tight text-balance text-gray-900 sm:text-7xl">
        Sayfa Bulunamadı
      </h1>
      <p class="mt-6 text-lg font-medium text-pretty text-gray-500 sm:text-xl/8">
        Üzgünüz, aradığınız sayfaya ulaşamıyoruz. Adres satırını kontrol edebilir veya ana sayfaya dönebilirsiniz.
      </p>
      <div class="mt-10 flex items-center justify-center gap-x-6">
        <router-link
          to="/"
          class="rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-md hover:bg-indigo-500 transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
        >
          Ana Sayfaya Dön
        </router-link>
        <router-link to="/" class="text-sm font-semibold text-gray-900 hover:text-indigo-600 transition-all">
          Ana Sayfa <span aria-hidden="true">&rarr;</span>
        </router-link>
      </div>
    </div>
  </main>
</template>

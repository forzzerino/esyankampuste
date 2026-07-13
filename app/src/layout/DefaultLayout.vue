<script setup>

import Navbar from './Navbar.vue'
import Footer from './Footer.vue';
import ScrollTop from '../components/ScrollTop.vue';

</script>

<template>

  <main>
    <ScrollTop />
    <Navbar />
    <router-view />
    <Footer />
  </main>
</template>

<style></style>

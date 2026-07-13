<script setup>
import {
  PlusCircleIcon,
  Cog6ToothIcon,
  CursorArrowRippleIcon,
  EnvelopeIcon,
  StarIcon,
} from "@heroicons/vue/20/solid";

import { useRoute } from "vue-router";
const route = useRoute();

const routes = [
  {
    name: "İlanlar",
    to: "/profil/ilanlarim",
    icon: CursorArrowRippleIcon,
    badge: 12,
  },
  {
    name: "Başvurular",
    to: "/profil/basvurular",
    icon: EnvelopeIcon,
  },
  { name: "Favoriler", to: "/profil/favoriler", icon: StarIcon },
  {
    name: "Hesap Ayarları",
    to: "/profil/ayarlar",
    icon: Cog6ToothIcon,
  },
];
</script>

<template>
  <div class="p-2">
    <div v-for="item in routes" key="item.name" class="my-1 rounded">
      <router-link
        :to="item.to"
        class="group rounded hover:bg-gray-100 hover:text-gray-600"
        :class="[
          route.path === item.to ? 'bg-gray-200 border ' : 'text-gray-600',
          'flex w-full gap-0.5 px-4 py-2 text-sm transition-colors duration-200 ',
        ]"
      >
        <component
          :is="item.icon"
          class="w-5 inline group-hover:text-indigo-600 group-hover:scale-110 mr-1 transition-all"
          :class="[route.path === item.to ? `text-indigo-600 ` : ``]"
          aria-hidden="true"
        />
        <p>{{ item.name }}</p>
        <!-- <span
          v-if="item.badge"
          class="ml-1 px-1 rounded-md bg-indigo-100 text-[12px] text-indigo-700 ring-indigo-500/80 border border-indigo-500"
          >{{ item.badge }}</span
        > -->
      </router-link>
    </div>
  </div>
</template>

<style scoped></style>

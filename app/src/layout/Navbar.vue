<script setup>
import dropdown from "../components/dropdown.vue";
import { Switch } from "@headlessui/vue";
import axios from "axios";
import { ref } from "vue";
const enabled = ref(false);
import { Menu, MenuButton, MenuItem, MenuItems } from "@headlessui/vue";
//newnavnbar
import {
  Dialog,
  DialogPanel,
  Popover,
  PopoverButton,
  PopoverGroup,
  PopoverPanel,
} from "@headlessui/vue";

import {
  Bars3Icon,
  CursorArrowRaysIcon,
  FingerPrintIcon,
  XMarkIcon,
  ArrowLeftStartOnRectangleIcon,
  ArrowRightEndOnRectangleIcon,
  ChevronDownIcon,
  PlayCircleIcon,
  PlusCircleIcon,
  UserIcon,
  Cog6ToothIcon,
  CursorArrowRippleIcon,
  EnvelopeIcon,
  InformationCircleIcon,
  SparklesIcon,
  UserCircleIcon,
  StarIcon,
  ClipboardDocumentListIcon,
  InboxIcon,
} from "@heroicons/vue/20/solid";

const products = [
  {
    name: "Takaslık Eşyalar",
    description: "Listelenmiş takaslık eşyalar.",
    to: "/products/trading-items",
    icon: CursorArrowRaysIcon,
  },
  {
    name: "Kayıp Eşyalar",
    description: "Listelenmiş kayıp eşyalar.",
    to: "/products",
    icon: FingerPrintIcon,
  },
  {
    name: "Son Gelenler",
    description: "En son yayınlanmış 5 eşya.",
    href: "/#latest",
    icon: PlayCircleIcon,
  },
  { name: "Hakkımızda", href: "/#info", icon: InformationCircleIcon },
];

const mobileUserRoutes = [
  { name: "Profil", to: "/profil", icon: UserIcon },
  { name: "İlanlar", to: "/profil/ilanlarim", icon: CursorArrowRippleIcon },
  {
    name: "Başvurular",
    to: "/profil/gelen-basvurular",
    icon: CursorArrowRaysIcon,
  },
  { name: "Favoriler", to: "/profil/favoriler", icon: StarIcon },
  { name: "İlan Oluştur", to: "/newad", icon: PlusCircleIcon },
];

const mobileMenuOpen = ref(false);

//logincontrol
import { computed } from "vue";
import { useStore } from "vuex";
import ListComponent from "../components/ListComponent.vue";
const store = useStore();
const auth = computed(() => store.state.authenticated);
const logout = async () => {
  try {
    const access_token = localStorage.getItem("access_token");
    console.log(access_token);
    const response = await axios.get(
      "http://localhost:3000/authorization/logout",
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer: ${access_token}`, 
        },
        withCredentials: true, // credentials: 'include'
      }
    );
    localStorage.removeItem("access_token");
    sessionStorage.removeItem("access_token");

    console.log("Çıkış Başarılı:");
    window.location.reload();
  } catch (error) {
    if (error.response) {
      console.error("Sunucu Hatası:", error.response.data);
    } else if (error.request) {
      console.error("Sunucudan Cevap Alınamadı:", error.request);
    } else {
      console.error("İstek Hatası:", error.message);
    }
  }
};
</script>

<template>
  <header class="bg-white border-b">
    <nav
      class="mx-auto flex max-w-7xl items-center justify-between p-6 lg:px-8"
      aria-label="Global"
    >
      <div class="flex lg:flex-1">
        <a href="/" class="-m-1.5 text-2xl font-bold text-center p-1.5"
          >EşyanKampüste!</a
        >
      </div>
      <PopoverGroup class="hidden lg:flex lg:gap-x-12">
        <router-link to="/products/trading-items" class="navbaritem group">
          <CursorArrowRaysIcon class="navbaritemicon" />Takaslık Eşyalar
        </router-link>
        <router-link to="/products/lost-items" class="navbaritem group">
          <FingerPrintIcon class="navbaritemicon" />Kayıp Eşyalar
        </router-link>
        <router-link to="/newad" v-if="auth" class="navbaritem group">
          <PlusCircleIcon class="navbaritemicon" />İlan Oluştur
        </router-link>
        <a href="/#info" class="navbaritem group">
          <InformationCircleIcon class="navbaritemicon" />Hakkımızda
        </a>
      </PopoverGroup>
      <!-- mobil -->
      <div class="flex lg:hidden">
        <button
          type="button"
          class="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-gray-700"
          @click="mobileMenuOpen = true"
        >
          <span class="sr-only">Menüyü Aç</span>
          <Bars3Icon class="h-6 w-6" aria-hidden="true" />
        </button>
      </div>
      <div class="hidden lg:flex lg:flex-1 lg:justify-end">
        <Menu v-if="auth" as="div" class="relative inline-block text-left">
          <div class="navbaritem group">
            <MenuButton
              class="inline-flex w-full justify-center gap-x-1 px-3 py-2 text-sm"
            >
              <UserCircleIcon class="navbaritemicon" />Hesap
              <ChevronDownIcon class="navbaritemicon" aria-hidden="true" />
            </MenuButton>
          </div>

          <transition
            enter-active-class="transition ease-out duration-100"
            enter-from-class="transform opacity-0 scale-95"
            enter-to-class="transform opacity-100 scale-100"
            leave-active-class="transition ease-in duration-75"
            leave-from-class="transform opacity-100 scale-100"
            leave-to-class="transform opacity-0 scale-95"
          >
            <MenuItems
              class="absolute right-0 z-50 mt-2 w-56 origin-top-right rounded-xl bg-white shadow-2xl ring-1 ring-black/5 focus:outline-none divide-y divide-gray-100 overflow-hidden border border-gray-100"
            >
              <div class="p-1">
                <MenuItem v-slot="{ active }">
                  <router-link
                    to="/profil/ilanlarim"
                    :class="[
                      active ? 'bg-indigo-50 text-indigo-600' : 'text-gray-700',
                      'group flex w-full items-center rounded-lg px-4 py-2 text-sm font-medium transition-colors'
                    ]"
                  >
                    <ClipboardDocumentListIcon class="w-5 h-5 mr-2 text-gray-400 group-hover:text-indigo-600 transition-colors" />
                    İlanlarım
                  </router-link>
                </MenuItem>
                <MenuItem v-slot="{ active }">
                  <router-link
                    to="/profil/basvurular"
                    :class="[
                      active ? 'bg-indigo-50 text-indigo-600' : 'text-gray-700',
                      'group flex w-full items-center rounded-lg px-4 py-2 text-sm font-medium transition-colors'
                    ]"
                  >
                    <InboxIcon class="w-5 h-5 mr-2 text-gray-400 group-hover:text-indigo-600 transition-colors" />
                    Başvurularım
                  </router-link>
                </MenuItem>
                <MenuItem v-slot="{ active }">
                  <router-link
                    to="/newad"
                    :class="[
                      active ? 'bg-indigo-50 text-indigo-600' : 'text-gray-700',
                      'group flex w-full items-center rounded-lg px-4 py-2 text-sm font-medium transition-colors'
                    ]"
                  >
                    <PlusCircleIcon class="w-5 h-5 mr-2 text-gray-400 group-hover:text-indigo-600 transition-colors" />
                    İlan Oluştur
                  </router-link>
                </MenuItem>
                <MenuItem v-slot="{ active }">
                  <router-link
                    to="/profil/ayarlar"
                    :class="[
                      active ? 'bg-indigo-50 text-indigo-600' : 'text-gray-700',
                      'group flex w-full items-center rounded-lg px-4 py-2 text-sm font-medium transition-colors'
                    ]"
                  >
                    <Cog6ToothIcon class="w-5 h-5 mr-2 text-gray-400 group-hover:text-indigo-600 transition-colors" />
                    Hesap Ayarları
                  </router-link>
                </MenuItem>
              </div>
              <div class="p-1">
                <MenuItem v-slot="{ active }">
                  <button
                    @click="logout"
                    :class="[
                      active ? 'bg-red-50 text-red-700' : 'text-gray-700',
                      'group flex w-full items-center rounded-lg px-4 py-2.5 text-sm transition-colors duration-150 font-medium'
                    ]"
                  >
                    <ArrowLeftStartOnRectangleIcon
                      class="w-5 h-5 mr-2 text-gray-400 group-hover:text-red-500 transition-colors"
                      aria-hidden="true"
                    />
                    Çıkış Yap
                  </button>
                </MenuItem>
              </div>
            </MenuItems>
          </transition>
        </Menu>
        <router-link to="/login" v-if="!auth" class="navbaritem group">
          <UserCircleIcon class="navbaritemicon" />&nbsp;Giriş Yap
        </router-link>
      </div>
    </nav>
    <Dialog
      class="lg:hidden z-20"
      @close="mobileMenuOpen = false"
      :open="mobileMenuOpen"
    >
      <div class="fixed inset-0 z-10" />
      <DialogPanel
        class="fixed inset-y-0 right-0 z-10 w-full overflow-y-auto bg-white px-6 py-6 sm:max-w-sm sm:ring-1 sm:ring-gray-900/10"
      >
        <div class="flex items-center justify-between">
          <a href="#" class="-m-1.5 p-1.5">
            <a href="/" class="font-bold underline underline-offset-4"
              >EşyanKampüste!</a
            >
          </a>
          <button
            type="button"
            class="-m-2.5 rounded-md p-2.5 text-gray-700"
            @click="mobileMenuOpen = false"
          >
            <span class="sr-only">Menüyü Kapat</span>
            <XMarkIcon class="h-6 w-6" aria-hidden="true" />
          </button>
        </div>
        <div class="mt-6 flow-root">
          <div v-for="item in products" :key="item.name">
            <router-link
              v-if="item.to"
              @click="mobileMenuOpen = false"
              :to="item.to"
              class="mobilenavbaritem group"
            >
              <component
                :is="item.icon"
                class="navbaritemicon"
                aria-hidden="true"
              />
              {{ item.name }}
            </router-link>
            <a
              v-if="item.href"
              :href="item.href"
              class="mobilenavbaritem group"
            >
              <component
                :is="item.icon"
                class="navbaritemicon"
                aria-hidden="true"
              />
              {{ item.name }}
            </a>
          </div>

          <div v-if="auth">
            <div class="border-b border-gray-400 my-2"></div>
            <div v-for="item in mobileUserRoutes" key="item.name" class="group">
              <router-link
                :to="item.to"
                @click="mobileMenuOpen = false"
                class="mobilenavbaritem"
              >
                <component
                  :is="item.icon"
                  class="navbaritemicon"
                  aria-hidden="true"
                />
                {{ item.name }}
              </router-link>
            </div>
          </div>
          <div class="border-b border-gray-400 my-2"></div>

          <router-link v-if="auth" class="group mobilenavbaritem" to="/">
            <Cog6ToothIcon class="navbaritemicon" />
            Hesap Ayları
          </router-link>
          <a
            href="#"
            v-if="auth"
            @click="logout"
            class="group mobilenavbaritem"
          >
            <ArrowLeftStartOnRectangleIcon class="navbaritemicon" /> Çıkış Yap
          </a>
          <router-link to="/login" v-if="!auth" class="group mobilenavbaritem">
            <UserCircleIcon class="navbaritemicon" />
            Giriş Yap
          </router-link>
        </div>
      </DialogPanel>
    </Dialog>
  </header>
</template>

<style scoped>
nav {
  position: relative;
  z-index: 1;
  background-color: rgba(255, 255, 255, 0.025);
  backdrop-filter: blur(8px);
  border-bottom: 1px solid rgba(255, 255, 255, 0.4);
}

li:hover {
  box-shadow: inset 0px 0px 0px 1px #9ba3ac;
}

.navbaritem {
  @apply text-sm font-semibold leading-6 text-gray-900 hover:scale-105 transition-all;
}

.navbaritemicon {
  @apply w-5 inline text-gray-600 group-hover:text-indigo-600 group-hover:scale-110 mr-1 transition-all;
}

.mobilenavbaritem {
  @apply -mx-3 block rounded-lg px-3 py-2 text-base font-semibold leading-7 text-gray-900 hover:bg-gray-100;
}
</style>

<script setup>
import ApplyForm from "./ApplyForm.vue";
import { ref, computed, onRenderTracked, onMounted, watch } from "vue";
import { useStore } from "vuex";
const store = useStore();
const auth = computed(() => store.state.authenticated);
import {
  EllipsisVerticalIcon,
  HeartIcon,
  ShareIcon,
} from "@heroicons/vue/20/solid";

import {
  TransitionRoot,
  TransitionChild,
  Dialog,
  DialogPanel,
  DialogTitle,
} from "@headlessui/vue";

const props = defineProps([
  "isModalOpen",
  "title",
  "description",
  "price",
  "img_url",
  "date",
  "product_id",
  "islost",
  "owner_id"
]);

const isApplicationForm = ref(false); // Başvuru moduna geçiş
const openApplicationForm = () => {
  isApplicationForm.value = true;
};
const closeApplicationForm = () => {
  isApplicationForm.value = false;
};
</script>

<template>
  <TransitionRoot appear :show="isModalOpen" as="template">
    <Dialog as="div" @close="$emit('close')" class="relative z-10">
      <TransitionChild
        as="template"
        enter="duration-300 ease-out"
        enter-from="opacity-0"
        enter-to="opacity-100"
        leave="duration-200 ease-in"
        leave-from="opacity-100"
        leave-to="opacity-0"
      >
        <div class="fixed inset-0 bg-black/50" />
      </TransitionChild>

      <div class="fixed inset-0 overflow-y-auto">
        <div
          class="flex min-h-full items-center justify-center p-4 text-center"
        >
          <TransitionChild
            as="template"
            enter="duration-300 ease-out"
            enter-from="opacity-0 scale-95"
            enter-to="opacity-100 scale-100"
            leave="duration-200 ease-in"
            leave-from="opacity-100 scale-100"
            leave-to="opacity-0 scale-95"
          >
            <DialogPanel
              class="transform md:w-fit w-full overflow-hidden rounded-2xl bg-white p-3 md:p-4 text-left align-middle shadow-xl transition-all"
            >
              <Transition name="slide">
                <div v-if="!isApplicationForm">
                  <div class="top flex gap-2 mb-2">
                    <div
                      class="w-full flex my-auto justify-between text-[.75rem] text-gray-500"
                    >
                      <div class="text-gray-800">{{ islost ? 'Kayıp Eşya' : 'Takaslık Eşya' }}</div>
                      <div class="flex gap-4 align-middle justify-center">
                        <div class="">
                          <span class="text-gray-80 bg-gray-200 px-2 py-1 rounded-xl"> {{ date }} </span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div
                    class="context mt-2 gap-4 justify-center flex lg:flex-row flex-col"
                  >
                    <img
                      :src="img_url"
                      class="object-cover rounded-xl md:max-w-[500px] md:max-h-[500px]"
                      alt="Ürün Fotoğrafı"
                    />

                    <div
                      class="lg:max-w-96 max-h-80 overflow-y-scroll lg:max-h-none text-sm lg:text-base"
                    >
                      <DialogTitle
                        as="h3"
                        class="text-lg font-medium leading-6 text-gray-900"
                      >
                        <h3 class="my-1">{{ title }}</h3>
                        <hr v-if="!islost" />
                        <h4 class="mt-2" v-if="!islost">
                          Fiyat: <span class="font-bold">{{ price }} TL</span>
                        </h4>
                      </DialogTitle>
                      <div class="">
                        <div class="mt-2">
                          <h4>Açıklama</h4>
                          <p class="text-gray-500 text-sm break-words">
                            {{ description }}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div class="mt-4 justify-between flex">
                    <button
                      v-if="auth"
                      @click="openApplicationForm"
                      class="btn-primary"
                    >
                      Başvur
                    </button>
                    <a v-else href="/login" class="btn-primary"> Başvur </a>
                    <button
                      type="button"
                      class="inline-flex justify-center rounded-md border border-transparent bg-indigo-100 px-4 py-2 text-sm font-medium text-indigo-900 hover:bg-indigo-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
                      @click="$emit('close')"
                    >
                      Kapat
                    </button>
                  </div>
                </div>

                <div v-else>
                  <ApplyForm
                    :title="title"
                    :description="description"
                    :price="price"
                    :img_url="img_url"
                    :date="date"
                    :product_id="product_id"
                    :owner_id="owner_id"
                    @closeform="closeApplicationForm"
                    @closemodal="$emit('close')"
                  />
                </div>
              </Transition>
            </DialogPanel>
          </TransitionChild>
        </div>
      </div>
    </Dialog>
  </TransitionRoot>
</template>

<style scoped>
#myImg {
  min-width: 200px;
  min-height: 200px;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.product-list {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
}

.slide-enter-active,
.slide-leave-active {
  transition: transform 0.3s ease-in-out, opacity 0.3s ease-in-out;
}
.slide-enter-from {
  opacity: 0;
  transform: translateX(100%);
}
.slide-leave-to {
  opacity: 0;
  transform: translateX(-100%);
}

.btn-primary {
  background-color: #4f46e5;
  color: white;
  padding: 8px 16px;
  border-radius: 6px;
  transition: 0.3s;
}
.btn-primary:hover {
  background-color: #4338ca;
}

.btn-secondary {
  background-color: #e5e7eb;
  color: #374151;
  padding: 8px 16px;
  border-radius: 6px;
  transition: 0.3s;
}
.btn-secondary:hover {
  background-color: #d1d5db;
}
</style>

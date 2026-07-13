<script setup>
import {
  TransitionRoot,
  TransitionChild,
  Dialog,
  DialogPanel,
  DialogTitle,
} from "@headlessui/vue";
import {ref} from "vue";

const props = defineProps({
  product_id: Number,
  title: String,
  description: String,
  price: Number,
  img_url: String,
  index: Number,
});


//modal
const isOpen = ref(false);
function closeModal() {
  isOpen.value = false;
}
function openModal() {
  isOpen.value = true;
}


</script>

<template>
  <div class="card">
    <div class="gradient w-full h-full z-[1] absolute" @click="openModal"></div>
    <img :src="img_url" alt="Ürün Fotoğrafı" />
    <div class="info-block">
      <span class="title">{{ title }}</span>
      <span v-if="price" class="price">{{ price }} TL </span>
      <span v-if="!price" class="price">0 TL</span>
    </div>
    <div class="card-footer">
      <button  class="btn-primary">
        Başvur
      </button>
      <div class="inset-0 flex items-center justify-center">
        <button
          type="button"
          @click="openModal"
          class="rounded-xl bg-indigo-500/40 transition-all px-4 py-2 text-sm font-medium text-white hover:bg-white/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/75"
        >
          Detaylara Bak
        </button>
      </div>
      <TransitionRoot appear :show="isOpen" as="template">
        <Dialog as="div" @close="closeModal" class="relative z-10">
          <TransitionChild
            as="template"
            enter="duration-300 ease-out"
            enter-from="opacity-0"
            enter-to="opacity-100"
            leave="duration-200 ease-in"
            leave-from="opacity-100"
            leave-to="opacity-0"
          >
            <div class="fixed inset-0 bg-black/25" />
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
                  <div
                    class="context mt-2 gap-4 justify-center flex lg:flex-row flex-col">
                    <img 
                      :src="img_url"
                      class="object-cover rounded-xl md:max-w-[800px] md:max-h-[800px] cursor-pointer"
                      alt="Ürün Fotoğrafı"
                    />

                    <div
                      class="lg:max-w-96 max-h-80 overflow-y-scroll lg:max-h-none text-sm lg:text-base ">
                      <DialogTitle
                        as="h3"
                        class="text-lg font-medium leading-6 text-gray-900"
                      >
                        <h3 class="my-1">{{ title }}</h3>
                        <hr />
                      </DialogTitle>
                      <div class="">
                        <div class="mt-2">
                          <h4>Açıklama</h4>
                          <p class="text-gray-500 text-sm break-words">
                            {{ description }}
                          </p>
                        </div>
                        <h4 class="mt-2">
                          Fiyat:
                          <span v-if="price" class="font-bold">{{ price }} TL</span>
                          <span v-else class="font-bold">0 TL</span>
                        </h4>
                      </div>
                    </div>
                  </div>
                  <div class="mt-4 justify-end flex">
                    <button
                      type="button"
                      class="inline-flex justify-center rounded-md border border-transparent bg-indigo-100 px-4 py-2 text-sm font-medium text-indigo-900 hover:bg-indigo-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
                      @click="closeModal"
                    >
                      Kapat
                    </button>
                  </div>
                </DialogPanel>
              </TransitionChild>
            </div>
          </div>
        </Dialog>
      </TransitionRoot>
    </div>
  </div>
</template>

<style scoped>
body {
  margin: 0;
  padding: 0;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: #dfd4d4;
}

.btn-primary {
  @apply bg-indigo-500 rounded-xl;
  padding: 5px 15px;
  color: #fff;
  border: none;
}


.btn-primary:hover {
  background: #4a4af5;
}

.cards {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 20px;
}

.card {
  position: relative;
  width: 300px;
  height: 400px;
  background-color: #fff;
  border-radius: 15px;
  border: 1px solid rgba(0, 0, 0, 0.2);
  display: flex;
  flex-direction: column;
  justify-content: end;
  align-items: center;
  cursor: pointer;
  transition: all 0.3s;
}


.card img {
  border-radius: 15px;
  z-index: 0;
  position: absolute;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.gradient {
  border-radius: 15px;
  background: rgb(0, 0, 0);
  background: linear-gradient(
    0deg,
    rgba(0, 0, 0, 1) 0%,
    rgba(0, 0, 0, 1) 5%,
    rgba(0, 212, 255, 0) 43%
  );
}

.card-footer {
  z-index: 2;
  padding: 10px;
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.info-block {
  z-index: 2;
  padding: 0 15px;
  width: 100%;
  margin-top: 10px;
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.title {
  z-index: 2;
  font-size: 16px;
  font-weight: bold;
  color: white;
  text-wrap: wrap;
}

.price {
  z-index: 2;
  font-size: 14px;
  color: white;
}

</style>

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
  date:Array,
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
  
  <div class="card ">
     <!-- <span class="new-tag">Yeni Ürün</span>   -->
    <img :src="img_url" alt="Eşya Resmi" @click="openModal" />
    <div class="info-block">
      <div class="title ">
        <span class="break-words ">{{ title }}</span>
        <span class="date">{{date[0]}}</span>
      </div>
      <hr>
      <span class="sub-title">{{description}}</span> 
      <div class="card-footer">
        <button class="btn-primary">Başvur</button>
      </div> 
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
                  class="transform md:w-fit w-full overflow-hidden   transition-all"
                >
                    <img 
                      :src="img_url"
                      class="object-cover rounded-xl md:max-w-[800px] md:max-h-[800px] cursor-pointer shadow-xl"
                      alt="Ürün Fotoğrafı"
                    />
                  <div class="mt-2 bottom-0 right-0 justify-end flex">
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
.date{
  font-weight: 200;
  font-size: small;
  display: flex;
align-items: center;
padding-right: 2px;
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
  width: 1000px;
  height: 200px;
  background-color: #030d22;
  border-radius: 15px;
  display: flex;
  align-items: center;
  cursor: pointer;
  transition: all 0.3s;
  overflow: hidden;
}


.card img {
  border-top-left-radius: 15px;
  border-bottom-left-radius: 15px;
  width: 200px;
  height: 200px;
  object-fit: cover;
}


.card-footer {
  padding-top: 10px;
  padding-bottom: 10px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.info-block {
  padding: 0 15px;
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: space-between;
  flex-direction: column;
 
}
.sub-title{
  padding-top:5px;
  height:100px;
  overflow: scroll ;
  color: rgb(187, 183, 183);
  font-size: 13px;
}
.title {
  padding-top: 8px;
  padding-bottom: 8px;
  font-size: 16px;
  font-weight: bold;
  color: white;
  text-wrap: wrap;
  display: flex;
  justify-content: space-between;
}



</style>

<script setup>
import { StarIcon } from "@heroicons/vue/24/outline";
import { useStore } from "vuex";
import { useRouter, useRoute } from "vue-router";
import { ref, computed } from "vue";
const router = useRouter();
const route = useRoute();
const store = useStore();
const auth = computed(() => store.state.authenticated);
const props = defineProps({
  product_id: Number,
  title: String,
  description: String,
  price: Number,
  img_url: String,
  index: Number,
  slug: String,
  date: String,
  product_id: String,
});

//modal
const navigateToProduct = (event) => {
  event.preventDefault();
  router.push({
    path: `/products/trading-items/${props.slug}`,
    query: route.query,
  });
};
</script>

<template>
  <div @click="navigateToProduct" class="card">
    <button @click="" class="stariconbox group">
      <component :is="StarIcon" class="staricon" aria-hidden="true" />
    </button>

    <div class="gradient w-full h-full z-[1] absolute"></div>
    <img :src="img_url" alt="Ürün Fotoğrafı" />
    <div class="info-block">
      <span class="title">{{ title }}</span>
      <!-- <span class="sub-title">description</span> -->
      <span v-if="price" class="price">{{ price }} TL </span>
      <span v-if="!price" class="price">0 TL</span>
    </div>

    <div class="card-footer">
      <!-- <button v-if="auth" class="btn-primary" @click="toggleSquare(index)">
        Başvur
      </button>
      <a v-else class="btn-primary" href="/login">Başvur</a> -->
      <div class="inset-0 flex items-center justify-center">
        <button
          v-if="auth"
          type="button"
          class="rounded-xl bg-indigo-500/40 transition-all px-4 py-2 text-sm font-medium text-white hover:bg-white/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/75"
        >
          Detaylara Bak
        </button>
        <a
          v-else
          href="/login"
          class="rounded-xl bg-indigo-500/40 transition-all px-4 py-2 text-sm font-medium text-white hover:bg-white/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/75"
        >
          Detaylara Bak
        </a>
      </div>
    </div>
  </div>
</template>

<style scoped>
.btn-primary {
  @apply bg-indigo-500 rounded-xl;
  padding: 5px 15px;
  color: #fff;
  border: none;
}

.stariconbox {
  @apply absolute top-3 right-3 rounded-full z-[2] text-center border bg-black/50 border-yellow-500 text-yellow-500 hover:scale-110 transition-all;
}

.staricon {
  @apply transition-all w-6 m-1;
}

.btn-primary:hover {
  background: #4a4af5;
}

.card {
  position: relative;
  width: 250px;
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

.card:hover {
  box-shadow: 0 0 20px rgba(0, 0, 0, 0.2);
  scale: 1.02;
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

/* .sub-title {
  z-index: 2;
  font-size: 16px;
  color: rgb(143, 125, 125);
  font-weight: bold;
} */

.price {
  z-index: 2;
  font-size: 14px;
  color: white;
}

.slider::-webkit-slider-runnable-track {
  height: 10px;
}

.slider::-webkit-slider-thumb {
  position: relative;
  top: -5px;
  appearance: none;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  @apply bg-[#4338ca];
  border: none;
  cursor: pointer;
}

.slider::-moz-range-thumb {
  width: 20px;
  height: 20px;
  border-radius: 50%;
  @apply bg-indigo-500;
  border: none;
  cursor: pointer;
}

.slider::-ms-thumb {
  width: 20px;
  height: 20px;
  border-radius: 50%;
  @apply bg-indigo-500;
  border: none;
  cursor: pointer;
}
.new-tag {
  z-index: 2;
  position: absolute;
  top: 0px;
  left: 0px;
  animation: glow 1s infinite alternate;
  color: #fff;
  font-size: 12px;
  background-color: rgba(0, 0, 0, 1);
  padding: 6px;
  border-top-left-radius: 13px;
  border-bottom-right-radius: 13px;
}
</style>

import { createApp } from "vue";
import App from "./App.vue";
import router from "./router";
import store from "./store";
import "./style.css";
import "primeicons/primeicons.css";
import Toast from "vue3-toastify";
import "vue3-toastify/dist/index.css";

createApp(App).use(router).use(store).use(Toast).mount("#app");

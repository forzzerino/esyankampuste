import { createApp } from "vue";
import App from "./App.vue";
import router from "./router";
import store from "./store";
import "./style.css";
import "primeicons/primeicons.css";
import Toast from "vue3-toastify";
import "vue3-toastify/dist/index.css";
import { DEMO_MODE } from "./mock/mockData";

const app = createApp(App);

// Demo modunda otomatik login
if (DEMO_MODE) {
  localStorage.setItem("access_token", "demo-token");
  store.commit("SET_AUTH", true);
}

app.use(router).use(store).use(Toast).mount("#app");

import { createRouter, createWebHistory } from "vue-router";
import DefaultLayout from "../layout/DefaultLayout.vue";
import Login from "../views/Login.vue";
import Landing from "../views/Landing.vue";
import Signup from "../views/Signup.vue";
import NewProductAd from "../layout/NewProductAd.vue";
import Profile from "../views/Profile.vue";
import TradingItem from "../components/TradingItem.vue";
import LostItem from "../components/LostItem.vue";
import NotFound from "../views/NotFound.vue";
import MyProducts from "../layout/MyProducts.vue";
import ApplyForms from "../layout/ApplyForms.vue";
import ProfileSettings from "../layout/ProfileSettings.vue";
import Favorites from "../layout/Favorites.vue";
const routes = [
  {
    path: "/",
    component: DefaultLayout,
    children: [
      {
        path: "/",
        name: "landing",
        component: Landing,
      },

      {
        path: "/notfound",
        name: "NotFound",
        component: NotFound,
      },
      {
        path: "/products",
        redirect: "/products/trading-items",
      },
      {
        path: "/products/trading-items/:slug?",
        name: "TradingItems",
        component: TradingItem,
        props: true,
      },
      {
        path: "/products/lost-items/:slug?",
        name: "LostItems",
        component: LostItem,
        props: true,
      },
      {
        path: "/ilanlarim",
        name: "MyProductsDirect",
        component: MyProducts,
      },
      {
        path: "/newad",
        name: "NewAdDirect",
        component: NewProductAd,
      },
      {
        path: "/profil",
        component: Profile,
        name: "Profile",
        redirect: "/profil/ilanlarim",
        children: [
          {
            path: "ilanlarim",
            component: MyProducts,
            name: "MyProductsProfile",
          },
          {
            path: "basvurular",
            name: "ApplyForms",
            component: ApplyForms,
          },
          {
            path: "ayarlar",
            name: "ProfileSettings",
            component: ProfileSettings,
          },
          {
            path: "favoriler",
            name: "Favorites",
            component: Favorites,
          },
        ],
      },
    ],
  },
  {
    path: "/login",
    name: "login",
    component: Login,
  },
  {
    path: "/signup",
    name: "Signup",
    component: Signup,
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;

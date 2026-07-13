import { ref, watch, onMounted } from "vue";
import { useRoute, useRouter } from "vue-router";
import axios from "axios";
import { DEMO_MODE, mockProducts } from "../mock/mockData";

export function useProducts() {
  const products = ref([]);
  const selectedProduct = ref(null);
  const isModalOpen = ref(false);
  const isProductsLoaded = ref(false);
  const paginationInfo = ref(null);

  const route = useRoute();
  const router = useRouter();

  const fetchProducts = async () => {
    if (DEMO_MODE) {
      const search = (route.query.search || "").toLowerCase();
      let filtered = mockProducts;
      if (search) {
        filtered = mockProducts.filter(
          (p) =>
            p.title.toLowerCase().includes(search) ||
            p.description.toLowerCase().includes(search)
        );
      }
      products.value = filtered;
      paginationInfo.value = { total: filtered.length, page: 1, limit: 8 };
      isProductsLoaded.value = true;
      checkForSlug();
      return;
    }

    try {
      const search = route.query.search || "";
      const page = route.query.page || 1;
      const limit = 8;
      
      const response = await axios.get(
        `http://localhost:3000/productads/product-ads?islost=false&limit=${limit}&page=${page}&search=${search}`
      );
      if (response.data.success) {
        products.value = response.data.data.map((item) => {
          const date = new Date(item.published_date);
          const formattedDate = date.toLocaleDateString("tr-TR");
          return {
            ...item,
            date: formattedDate,
          };
        });
        paginationInfo.value = response.data.pagination;
        isProductsLoaded.value = true;
        checkForSlug(); 
      } else {
        console.log("Veri alınamadı");
      }
    } catch (error) {
      console.error("API hata:", error);
      router.push("/login");
    }
  };

  const checkForSlug = () => {
    if (route.params.slug && isProductsLoaded.value) {
      selectedProduct.value = products.value.find(
        (p) => p.slug === route.params.slug
      );
      if (selectedProduct.value) {
        isModalOpen.value = true;
      }
    }
  };

  const closeModal = () => {
    isModalOpen.value = false;
    selectedProduct.value = null;
    router.push({
      path: "/products/trading-items",
      query: route.query, // maintain search and page queries
    });
  };

  onMounted(fetchProducts);

  // Watch query params to re-fetch
  watch(
    () => [route.query.search, route.query.page],
    () => {
      fetchProducts();
    }
  );

  watch(
    () => route.params.slug,
    (newSlug) => {
      if (newSlug && isProductsLoaded.value) {
        selectedProduct.value = products.value.find((p) => p.slug === newSlug);
        if (selectedProduct.value) {
          isModalOpen.value = true;
        }
      } else {
        isModalOpen.value = false;
        selectedProduct.value = null;
      }
    }
  );

  return {
    products,
    selectedProduct,
    isModalOpen,
    paginationInfo,
    fetchProducts,
    checkForSlug,
    closeModal,
  };
}

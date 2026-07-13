import { ref, onMounted } from "vue";
import axios from "axios";
import { DEMO_MODE, mockProducts, mockLostProducts } from "../mock/mockData";

export function latestProducts() {
  const latestdata = ref(null);
  const loading = ref(true);

  onMounted(() => {
    if (DEMO_MODE) {
      // İlk 4 ürünü "son ilanlar" olarak döndür
      const allProducts = [...mockProducts, ...mockLostProducts];
      latestdata.value = { data: allProducts.slice(0, 4) };
      loading.value = false;
      return;
    }

    axios
      .get("http://localhost:3000/productads/latest")
      .then((response) => {
        latestdata.value = response.data;
      })
      .catch((error) => {
        console.log(error);
      })
      .finally(() => {
        loading.value = false;
      });
  });

  return { latestdata, loading };
}

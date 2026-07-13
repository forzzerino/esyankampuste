import { ref, onMounted } from "vue";
import axios from "axios";

export function latestProducts() {
  const latestdata = ref(null);
  const loading = ref(true); 

  onMounted(() => {
    axios
      .get("http://localhost:3000/productads/latest")
      .then((response) => {
        latestdata.value = response.data;
      })
      .catch((error) => {
        console.log(error);
      })
      .finally(() => {
        loading.value = false; // Veri yüklendikten sonra loading'i false yap
      });
  });

  return { latestdata, loading };
}

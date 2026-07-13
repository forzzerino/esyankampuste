import axios from "axios";
import { ref } from "vue";
import { DEMO_MODE, mockMyApplys } from "../mock/mockData";

export function useMyApplys() {
  const appliedforms = ref(null);
  const fetchMyApplys = async () => {
    if (DEMO_MODE) {
      appliedforms.value = mockMyApplys;
      return;
    }
    try {
      const token = localStorage.getItem("access_token");
      const response = await axios.get(
        "http://localhost:3000/applied_forms/forms",
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer: ${token}`,
          },
          withCredentials: true,
        }
      );
      appliedforms.value = response.data.data;
      if (appliedforms.value) {
        appliedforms.value = appliedforms.value.map((item) => {
          const date = new Date(item.apply_date);
          const formattedDate = date.toLocaleDateString("tr-TR");
          const product = (item.basvurulanUrun && item.basvurulanUrun.length > 0) ? item.basvurulanUrun[0] : null;
          return {
            ...item,
            date: formattedDate,
            basvurulanUrun: product,
          };
        });
      } else {
        console.log("time formatlamada sıkıntı.");
      }
    } catch (error) {
      console.log("Ürünler getirilemedi:", error);
    }
  };
  return {
    appliedforms,
    fetchMyApplys,
  };
}

/* if (response.data.success) {
        myproducts.value = response.data.data.map((item) => {
          const date = new Date(item.published_date);
          const formattedDate = date.toLocaleString("tr-TR");
          return {
            ...item,
            date: formattedDate,
          };
        
        )}
      
      } else {
        console.log("ürünlerim getirilemedi.");
      } */

// const myproducts = ref(null);
// onMounted(() => {
//   const token = localStorage.getItem("access_token");
//   axios
//     .get("http://localhost:3000/productads/myproductads", {
//       headers: {
//         "Content-Type": "application/json",
//         Authorization: `Bearer: ${token}`,
//       },
//       withCredentials: true,
//     })
//     .then((response) => {
//       myproducts.value = response.data;
//     })
//     .catch((error) => {
//       console.log("İlanlar Yüklenemedi:" + error);
//     });
// })

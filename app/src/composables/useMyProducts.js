import axios from "axios";
import { ref } from "vue";
import { DEMO_MODE, mockMyProducts } from "../mock/mockData";

export function useMyProducts() {
  const myproducts = ref(null);
  const fetchMyProducts = async () => {
    if (DEMO_MODE) {
      myproducts.value = mockMyProducts;
      return;
    }
    try {
      const token = localStorage.getItem("access_token");
      const response = await axios.get(
        "http://localhost:3000/productads/myproductads",
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer: ${token}`,
          },
          withCredentials: true,
        }
      );
      myproducts.value = response.data.data;
      if (myproducts.value) {
        myproducts.value = myproducts.value.map((item) => {
          const date = new Date(item.published_date);
          const formattedDate = date.toLocaleDateString("tr-TR");
          if (item.gelen_basvurular) {
            item.gelen_basvurular = item.gelen_basvurular.map((item) => {
              const applydate = new Date(item.apply_date);
              const formattedApplyDate = applydate.toLocaleDateString("tr-TR");
              const formattedApplyHour = applydate.toLocaleTimeString("tr-TR");
              return {
                applyDate: formattedApplyDate,
                applyHour: formattedApplyHour,
                ...item,
              };
            });
          }
          return {
            date: formattedDate,
            ...item,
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
    myproducts,
    fetchMyProducts,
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

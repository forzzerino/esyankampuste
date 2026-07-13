import axios from "axios";
import { DEMO_MODE, mockProducts, mockLostProducts } from "../mock/mockData";

export const fetchProdutcs = async (url) => {
  if (DEMO_MODE) {
    // URL'den islost parametresini oku
    const isLost = url.includes("islost=true");
    const data = isLost ? mockLostProducts : mockProducts;
    return { success: true, data };
  }

  try {
    const token = localStorage.getItem("access_token");
    const products = await axios.get(url, {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer: ${token}`,
      },
      withCredentials: true,
    });
    return products.data;
  } catch (error) {
    console.log(error);
    throw error;
  }
};

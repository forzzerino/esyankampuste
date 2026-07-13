import axios from "axios";

export const fetchProdutcs = async (url) => {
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
    throw error; // Hata durumunda da fırlat, böylece hata yönetilebilir
  }
};

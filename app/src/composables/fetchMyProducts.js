import axios from "axios";

export const fetchProfile = async () => {
  try {
    const token = localStorage.getItem("access_token");
    const response = await axios.get(
      "http://localhost:3000/authorization/profile",
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer: ${token}`,
        },
        withCredentials: true,
      }
    );
    return response;
  } catch (error) {
    if (error.response) {
      console.error("Profil Bilgileri Alma Hatası:", error.response.data);
    } else if (error.request) {
      console.error("Profil Bilgileri Alma Hatası:", error.request);
    } else {
      console.error("Profil Bilgileri Alma Hatası:", error.message);
    }
    throw error; // Hata durumunda da fırlat, böylece hata yönetilebilir
  }
};

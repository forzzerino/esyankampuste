<template>
  <div class="mx-auto">
    <section id="banner">
      <Banner />
    </section>
    
    <section id="latest">
      <LastestAds />
    </section>

    <section id="info">
      <Information />
    </section>
  </div>
</template>

<script setup>
import LastestAds from '../layout/LastestAds.vue';
import Banner from '../layout/Banner.vue';
import Information from '../layout/Information.vue';




/* onMounted(() => {
  fetchProfile();
})
// Profil bilgilerini alma fonksiyonu
const fetchProfile = async () => {
  try {
    const token = localStorage.getItem('access_token');
    const response = await axios.get('http://localhost:3000/authorization/profile', {
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer: ${token}` // Token'ı Authorization başlığına ekleyin
      },
      withCredentials: true // credentials: 'include'
    });
    const data = response.data;



  } catch (error) {
    if (error.response) {
      await store.dispatch('setAuth', false)
      // Sunucu hatası
      console.error('Profil Bilgileri Alma Hatası:', error.response.data);
      message.value = 'Profil bilgileri alınamadı: ' + error.response.data.message;
    } else if (error.request) {
      // İstek gönderildi ama cevap alınamadı
      console.error('Profil Bilgileri Alma Hatası:', error.request);
      message.value = 'Profil bilgileri alınamadı: Sunucudan cevap alınamadı.';
    } else {
      // İstek oluşturulurken hata oluştu
      console.error('Profil Bilgileri Alma Hatası:', error.message);
      message.value = 'Profil bilgileri alınamadı: ' + error.message;
    }
  }
}; */
</script>
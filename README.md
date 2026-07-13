# 🎓 Eşyan Kampüste

Üniversite kampüsü öğrencileri için geliştirilmiş, ikinci el eşya **alım-satım**, **takas** ve **kayıp-bulundu** platformudur. 

Proje; modern bir **Vue 3** frontend arayüzü ile JWT tabanlı kimlik doğrulama, dosya yükleme ve dinamik sorgulama özelliklerine sahip bir **Node.js/Express** REST API backend'inden oluşmaktadır.

---

## 🌟 Öne Çıkan Özellikler

*   **Çift Çalışma Modu (Hybrid):** Uygulama ister tam sürüm (PostgreSQL veritabanı bağlantısı ile) ister **Demo Modu** (backend gerektirmeksizin simüle edilmiş verilerle) çalıştırılabilir.
*   **Detaylı Teklif Sistemi:** Öğrenciler takaslık ürünlere doğrudan fiyat teklifleri ve açıklamalar içeren başvurular gönderebilir.
*   **Gelişmiş Arama & Sayfalama:** Kelime bazlı arama ve dinamik SQL sayfalama (pagination) yapısı mevcuttur.
*   **Güvenli Kimlik Doğrulama:** JWT token'ları HTTP-Only Cookie ve Authorization Header entegrasyonu ile saklanır ve doğrulanır.
*   **Dosya Yönetimi:** Kullanıcı profil resimleri ve ilan görselleri sunucu tarafında doğrulanarak (Multer) asenkron yüklenir.

---

## 📂 Proje Yapısı

```text
esyankampuste/
├── app/                  # Vue 3 Frontend Uygulaması
│   ├── src/
│   │   ├── components/   # Modallar, Kartlar ve Ortak Arayüz Bileşenleri
│   │   ├── composables/  # Axios API Haberleşme Mantığı (Hooks)
│   │   ├── layout/       # Navbar, Footer ve Sayfa Düzenleri
│   │   ├── mock/         # Demo Modu Simülasyon Verileri & Ayarları
│   │   ├── store/        # Vuex State (Auth Durumu)
│   │   └── views/        # Sayfa Görünümleri (Landing, Profile, Login vb.)
│   └── public/           # Statik Dosyalar, Görseller ve Fontlar
│
└── backend/              # Node.js + Express REST API
    ├── config/           # Veritabanı Servisi, Yardımcı Kütüphaneler (Helper)
    ├── middleware/       # JWT Auth, Multer Yükleme ve Hata Yakalama Middleware'leri
    ├── src/
    │   ├── controllers/  # İş Mantığı (Auth, Product, Apply controllers)
    │   └── routes/       # API Uç Noktaları (Routes)
    ├── schema.sql        # PostgreSQL Tablo Şeması
    └── mock_data.sql     # Örnek Veritabanı Kayıtları (Seeds)
```

---

## 💻 Kullanılan Teknolojiler

### Frontend
*   **Vue 3 (Composition API):** Reaktif arayüz geliştirme.
*   **Vite:** Hızlı geliştirme ve derleme aracı.
*   **Vuex:** Global durum yönetimi (Giriş/çıkış kontrolleri).
*   **Vue Router:** Dinamik rotalar ve slug tabanlı modal gösterimi.
*   **Tailwind CSS & Flowbite:** Responsive, modern ve şık arayüz tasarımı.
*   **Axios:** HTTP istekleri yönetimi.
*   **Vue3-Toastify:** Kullanıcı dostu bildirim pencereleri.

### Backend & Veritabanı
*   **Node.js & Express.js:** REST API mimarisi.
*   **PostgreSQL (Supabase):** Veri saklama katmanı.
*   **JWT (JSON Web Token):** Güvenli oturum kontrolü.
*   **Bcrypt:** Şifre güvenliği (hashing).
*   **Multer:** Dosya yükleme yönetimi.
*   **Nodemailer:** Şifre sıfırlama mailleri için SMTP entegrasyonu.

---

## 🚀 Çalıştırma ve Kurulum

### 1. Seçenek: Demo Modunda Başlatma (Sadece Frontend)
Uygulamayı backend ve veritabanı kurulumu yapmadan, mock veriler ve otomatik giriş yapılmış bir kullanıcıyla doğrudan denemek için:

```bash
# Frontend klasörüne girin
cd app

# Demo ortam değişkenlerini aktif edin
cp .env.demo .env.local

# Bağımlılıkları yükleyin ve çalıştırın
npm install
npm run dev
```
*Tarayıcınızda `http://localhost:5173` adresine giderek uygulamayı inceleyebilirsiniz.*

---

### 2. Seçenek: Tam Sürüm Kurulumu (Frontend + Backend)

#### A. Backend Kurulumu
1. Bağımlılıkları yükleyin:
   ```bash
   cd backend
   npm install
   ```
2. Ortam değişkenlerini yapılandırın:
   ```bash
   cp config/config.env.example config/config.env
   ```
   `config/config.env` dosyasını kendi PostgreSQL (Supabase) ve SMTP (Nodemailer) bilgilerinizle doldurun.

3. Veritabanı şemasını oluşturun:
   Supabase veya yerel PostgreSQL veritabanınızda `backend/schema.sql` dosyasındaki sorguları çalıştırın.

4. Örnek mock verileri yükleyin:
   ```bash
   node seed.js
   ```

5. Sunucuyu başlatın:
   ```bash
   npm start
   ```
   *Backend sunucusu `http://localhost:3000` portunda çalışacaktır.*

#### B. Frontend Kurulumu
1. Bağımlılıkları yükleyin ve yerel sunucuyu çalıştırın:
   ```bash
   cd app
   npm install
   npm run dev
   ```
   *Frontend uygulaması `http://localhost:5173` portunda çalışacaktır.*

---

## 🔐 Demo Hesap Bilgileri

`node seed.js` çalıştırıldıktan (veya Demo Modu aktif edildikten) sonra platforma aşağıdaki test hesaplarıyla giriş yapabilirsiniz:

| İsim | E-posta | Şifre | Rol |
|------|---------|-------|-----|
| Ahmet Yılmaz | `ahmet.yilmaz@ogr.edu.tr` | `Password123!` | İlan Sahibi / Alıcı |
| Ayşe Demir | `ayse.demir@ogr.edu.tr` | `Password123!` | İlan Sahibi / Alıcı |
| Can Özel | `can.ozel@ogr.edu.tr` | `Password123!` | İlan Sahibi / Alıcı |

---

## 🛰️ API Uç Noktaları (Endpoints)

### Kimlik Doğrulama (`/api/auth`)
*   `POST /register` - Yeni kullanıcı kaydı.
*   `POST /login` - Oturum açma (JWT üretilir).
*   `GET /logout` - Oturumu sonlandırma.
*   `POST /forgotpassword` - Şifre sıfırlama e-postası gönderimi.

### İlan Yönetimi (`/api/products`)
*   `GET /product-ads` - Tüm aktif ilanları filtreleme, arama ve sayfalama parametreleri ile getirir.
*   `POST /` - Yeni takaslık veya kayıp ilanı oluşturur (Görsel yükleme destekli).
*   `GET /myproductads` - Giriş yapmış kullanıcının kendi ilanlarını listeler.
*   `GET /latest` - Ana sayfada sergilenmek üzere en son eklenen 4 ilanı getirir.

### Başvurular (`/api/apply`)
*   `POST /` - Belirli bir ilana fiyat teklifi ve mesaj içeren başvuru gönderir.
*   `GET /forms` - Kullanıcının yaptığı tüm ilan başvurularını listeler.

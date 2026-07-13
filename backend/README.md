# EsyanKampüste — Backend API

Üniversite kampüsü öğrencileri için eşya alım-satım, takas ve kayıp-bulundu platformunun REST API'si.

## Teknolojiler

- **Node.js** + **Express.js**
- **PostgreSQL** (Supabase üzerinde)
- **JWT** ile kimlik doğrulama
- **Multer** ile dosya yükleme
- **Nodemailer** ile e-posta

## Kurulum

### 1. Bağımlılıkları Yükle

```bash
npm install
```

### 2. Ortam Değişkenlerini Ayarla

```bash
cp config/config.env.example config/config.env
```

Ardından `config/config.env` dosyasını kendi veritabanı ve SMTP bilgilerinle doldur.

### 3. Veritabanını Oluştur

Supabase veya yerel PostgreSQL'de `schema.sql` dosyasını çalıştır:

```sql
-- Supabase SQL Editor'da ya da psql ile:
\i schema.sql
```

### 4. Örnek Verileri Yükle (İsteğe Bağlı)

```bash
node seed.js
```

### 5. Sunucuyu Başlat

```bash
npm start
```

Sunucu `http://localhost:3000` adresinde çalışacak.

---

## Demo Hesapları

`seed.js` çalıştırıldıktan sonra aşağıdaki hesaplarla giriş yapabilirsiniz:

| İsim | E-posta | Şifre |
|------|---------|-------|
| Ahmet Yılmaz | ahmet.yilmaz@ogr.edu.tr | Password123! |
| Ayşe Demir | ayse.demir@ogr.edu.tr | Password123! |
| Can Özel | can.ozel@ogr.edu.tr | Password123! |

---

## API Endpointleri

| Method | Endpoint | Açıklama |
|--------|----------|----------|
| POST | `/api/auth/register` | Kayıt ol |
| POST | `/api/auth/login` | Giriş yap |
| GET | `/api/products` | Tüm ilanlar |
| POST | `/api/products` | Yeni ilan ekle |
| GET | `/api/products/:slug` | İlan detayı |
| POST | `/api/apply` | İlana başvur |
| GET | `/api/users/profile` | Profil bilgileri |

---

## Proje Yapısı

```
backend/
├── config/
│   ├── config.env.example   # Ortam değişkeni şablonu
│   ├── helpers/             # JWT, hata yönetimi vb.
│   └── services/
│       └── database.js      # PostgreSQL bağlantısı
├── middleware/              # Error handler
├── public/                  # Yüklenen dosyalar (görseller)
├── src/
│   ├── controllers/         # İş mantığı
│   └── routes/              # API rotaları
├── schema.sql               # Veritabanı şeması
├── mock_data.sql            # Örnek veriler
├── seed.js                  # Seed scripti
└── index.js                 # Giriş noktası
```

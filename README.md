# EsyanKampüste

Üniversite kampüsü öğrencileri için eşya **alım-satım**, **takas** ve **kayıp-bulundu** platformu.

## Proje Yapısı

```
esyankampuste/
├── app/        → Vue 3 + Vite frontend
└── backend/    → Node.js + Express REST API
```

## Hızlı Başlangıç

### 1. Bağımlılıkları Yükle

```bash
# Frontend
cd app && npm install

# Backend
cd backend && npm install
```

### 2. Backend Ortam Değişkenlerini Ayarla

```bash
cp backend/config/config.env.example backend/config/config.env
```

`backend/config/config.env` dosyasını kendi PostgreSQL/Supabase ve SMTP bilgilerinle doldur.

### 3. Veritabanını Oluştur

Supabase veya yerel PostgreSQL'de çalıştır:

```bash
# psql ile:
psql -U kullanici -d veritabani -f backend/schema.sql
```

### 4. Örnek Verileri Yükle

```bash
cd backend && node seed.js
```

### 5. Çalıştır

```bash
# Backend (port 3000)
cd backend && npm start

# Frontend (port 5173)
cd app && npm run dev
```

---

## Demo Hesapları

`node seed.js` çalıştırıldıktan sonra hazır gelir:

| İsim | E-posta | Şifre |
|------|---------|-------|
| Ahmet Yılmaz | ahmet.yilmaz@ogr.edu.tr | Password123! |
| Ayşe Demir | ayse.demir@ogr.edu.tr | Password123! |
| Can Özel | can.ozel@ogr.edu.tr | Password123! |

---

## Teknolojiler

**Frontend:** Vue 3 · Vite · Vuex · Vue Router · Tailwind CSS

**Backend:** Node.js · Express · PostgreSQL · JWT · Multer · Nodemailer

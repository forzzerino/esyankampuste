-- Eşyan Kampüste - Mock Data Script

-- 1. Mock Users (Passwords are bcrypt hashed for "Password123!")
INSERT INTO users (name, surname, email, password, university_number, phone, profile_img)
VALUES 
('Ahmet', 'Yılmaz', 'ahmet.yilmaz@ogr.edu.tr', '$2b$10$tMhWpP2UuC/p6W72qC8QcOB3mC.4R0yLCS6mF5d2Kj0qXv4dIomdG', '2021102030', '05551112233', 'uploads/profile_default.png'),
('Ayşe', 'Demir', 'ayse.demir@ogr.edu.tr', '$2b$10$tMhWpP2UuC/p6W72qC8QcOB3mC.4R0yLCS6mF5d2Kj0qXv4dIomdG', '2020104050', '05442223344', 'uploads/profile_default.png'),
('Can', 'Özel', 'can.ozel@ogr.edu.tr', '$2b$10$tMhWpP2UuC/p6W72qC8QcOB3mC.4R0yLCS6mF5d2Kj0qXv4dIomdG', '2019106070', '05333334455', 'uploads/profile_default.png')
ON CONFLICT (email) DO NOTHING;

-- 2. Mock Product Ads (İlanlar)
INSERT INTO product_ads (user_id, title, description, price, islost, isactive, img_url, slug)
VALUES 
(1, 'Calculus 1 Dersi Kitabı - Thomas Finney', 'Mühendislik fakültesi birinci sınıfta okutulan Calculus kitabı, temiz kullanılmıştır, üzerinde karalama yoktur.', 150.00, false, true, 'productad_5-tier-wooden-bookshelf_7.jpeg', 'calculus-1-dersi-kitabi-thomas-finney'),
(1, 'Kayıp Mavi Sırt Çantası', 'Kütüphane civarında mavi renkli bir Eastpak sırt çantası kaybolmuştur. Görenlerin iletişime geçmesini rica ederim.', 0.00, true, true, 'productad_kayip-esya-test_5.png', 'kayip-mavi-sirt-cantasi'),
(2, 'Çalışma Masası ve Sandalye Seti', 'Mezun olduğum için evimdeki çalışma masası ve tekerlekli sandalyeyi satıyorum. Nakliye alıcıya aittir.', 650.00, false, true, 'productad_ergonomic-office-chair_5.jpeg', 'calisma-masasi-ve-sandalye-seti'),
(3, 'Kampüs İçi Bisiklet', 'Bisan marka 21 vitesli dağ bisikleti. Kampüs içinde kullanıma çok uygundur, bakımları yeni yapıldı.', 1200.00, false, true, 'productad_comfortable-recliner-chair_8.jpg', 'kampus-ici-bisiklet'),

-- Ek Mock İlanlar (Takaslık Eşyalar)
(2, 'Mikrodalga Firin', 'Arselik marka mikrodalga firin, az kullanilmis, temiz durumdadir.', 800.00, false, true, 'productad_modern-tv-stand-with-storage_1.jpeg', 'mikrodalga-firin'),
(3, 'Masa Lambasi', 'Led ampullu, calisma masasi icin ideal, ayarlanabilir boyunlu masa lambasi.', 120.00, false, true, 'productad_compact-nightstand_6.jpeg', 'masa-lambasi'),
(1, 'Muzik Kulakligi', 'Sony WH-CH510 kablosuz kulak ustu kulaklik, sarj kablosuyla birlikte verilecektir.', 450.00, false, true, 'productad_noise-cancelling-headphones_1.jpeg', 'muzik-kulakligi'),
(2, 'Akustik Gitar', 'Barcelona marka akustik gitar, kilifi ve bir adet penayla birlikte.', 1500.00, false, true, 'productad_can-merso-onunde-123_5.jpeg', 'akustik-gitar'),
(3, 'Su Isitici Kettle', 'Philips metal su isitici, calisir durumda temiz kettle.', 250.00, false, true, 'productad_testpriceile_5.jpeg', 'su-isitici-kettle'),
(1, 'Akilli Saat', 'Xiaomi Mi Band 6 akilli bileklik, sarj aletiyle birlikte.', 350.00, false, true, 'productad_water-resistant-smartwatch_9.jpg', 'akilli-saat'),

-- Ek Mock İlanlar (Kayıp Eşyalar)
(2, 'Kayip USB Bellek', 'Kutuphanenin 2. katindaki calisma masalarinda uzerinde Sandisk yazan 64GB USB bellek unutulmustur.', 0.00, true, true, 'productad_ergonomic-wireless-mouse_3.jpg', 'kayip-usb-bellek'),
(3, 'Kayip Deri Cuzdan', 'Yemekhane civarinda siyah deri cuzdan kaybolmustur. Icerisinde ogrenci kimligi bulunmaktadir.', 0.00, true, true, 'productad_charlie-esyasi_5.png', 'kayip-deri-cuzdan'),
(1, 'Kayip Gozluk', 'Spor salonu soyunma odalarinda siyah cerceveli optik gozluk unutulmustur.', 0.00, true, true, 'productad_10-inch-tablet-for-reading_9.jpg', 'kayip-gozluk'),
(2, 'Kayip Anahtarlik', 'Kampus bahcesinde uzerinde kedi figuru olan 3 adet anahtardan olusan anahtarlik kaybolmustur.', 0.00, true, true, 'productad_asdas_5.png', 'kayip-anahtarlik'),
(3, 'Kayip Sarj Cihazi', 'Muhendislik B blok 102 numarali sinifta Type-C beyaz sarj aleti unutulmustur.', 0.00, true, true, 'productad_portable-bluetooth-speaker_4.jpg', 'kayip-sarj-cihazi'),
(1, 'Kayip Ogrenci Karti', 'Iletisim fakultesi yakinlarinda ogrenci kimlik karti bulunmustur, guvenlige teslim edilmistir.', 0.00, true, true, 'productad_kayip-esya-test_5.png', 'kayip-ogrenci-karti')
ON CONFLICT DO NOTHING;

-- 3. Mock Liked Products (Beğenilen İlanlar)
INSERT INTO liked_products (product_id, user_id, title, slug)
VALUES 
(1, 2, 'Calculus 1 Dersi Kitabı - Thomas Finney', 'calculus-1-dersi-kitabi-thomas-finney'),
(4, 1, 'Kampüs İçi Bisiklet', 'kampus-ici-bisiklet')
ON CONFLICT DO NOTHING;

-- 4. Mock Apply Forms (İlan Başvuruları/Teklifleri)
INSERT INTO apply_forms (user_id, product_ad_id, price, is_accepted, description, img_url, name, surname, email, phone)
VALUES 
(2, 1, 130.00, false, 'Kitap için 130 TL teklif ediyorum, yarın kütüphane önünde buluşup alabilirim.', NULL, 'Ayşe', 'Demir', 'ayse.demir@ogr.edu.tr', '05442223344'),
(1, 4, 1100.00, false, 'Bisiklet için nakit olarak 1100 TL verebilirim.', NULL, 'Ahmet', 'Yılmaz', 'ahmet.yilmaz@ogr.edu.tr', '05551112233')
ON CONFLICT DO NOTHING;

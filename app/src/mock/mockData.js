// Demo modu aktif mi?
export const DEMO_MODE = import.meta.env.VITE_DEMO_MODE === "true";

// Demo modunda görseller app/public/ altından gelir (Vite static server)
// Normal modda backend: http://localhost:3000/public/...
const IMG = (filename) =>
  DEMO_MODE
    ? `/product_ads/${filename}`
    : `http://localhost:3000/public/product_ads/${filename}`;

// Demo kullanıcısı
export const demoUser = {
  id: 1,
  name: "Ahmet",
  surname: "Yılmaz",
  email: "ahmet.yilmaz@ogr.edu.tr",
  university_number: "2021102030",
  phone: "05551112233",
  profile_img: null,
};

// Mock ilanlar (mock_data.sql ile aynı)
export const mockProducts = [
  {
    id: 1,
    user_id: 1,
    title: "Calculus 1 Dersi Kitabı - Thomas Finney",
    description:
      "Mühendislik fakültesi birinci sınıfta okutulan Calculus kitabı, temiz kullanılmıştır, üzerinde karalama yoktur.",
    price: "150.00",
    islost: false,
    isactive: true,
    img_url: IMG("productad_5-tier-wooden-bookshelf_7.jpeg"),
    slug: "calculus-1-dersi-kitabi-thomas-finney",
    published_date: "2026-07-01T10:00:00.000Z",
    date: "1.07.2026",
    owner_name: "Ahmet",
    owner_surname: "Yılmaz",
  },
  {
    id: 3,
    user_id: 2,
    title: "Çalışma Masası ve Sandalye Seti",
    description:
      "Mezun olduğum için evimdeki çalışma masası ve tekerlekli sandalyeyi satıyorum. Nakliye alıcıya aittir.",
    price: "650.00",
    islost: false,
    isactive: true,
    img_url: IMG("productad_ergonomic-office-chair_5.jpeg"),
    slug: "calisma-masasi-ve-sandalye-seti",
    published_date: "2026-07-03T14:00:00.000Z",
    date: "3.07.2026",
    owner_name: "Ayşe",
    owner_surname: "Demir",
  },
  {
    id: 4,
    user_id: 3,
    title: "Kampüs İçi Bisiklet",
    description:
      "Bisan marka 21 vitesli dağ bisikleti. Kampüs içinde kullanıma çok uygundur, bakımları yeni yapıldı.",
    price: "1200.00",
    islost: false,
    isactive: true,
    img_url: IMG("productad_comfortable-recliner-chair_8.jpg"),
    slug: "kampus-ici-bisiklet",
    published_date: "2026-07-05T09:00:00.000Z",
    date: "5.07.2026",
    owner_name: "Can",
    owner_surname: "Özel",
  },
  {
    id: 5,
    user_id: 2,
    title: "Mikrodalga Fırın",
    description: "Arçelik marka mikrodalga fırın, az kullanılmış, temiz durumdadır.",
    price: "800.00",
    islost: false,
    isactive: true,
    img_url: IMG("productad_modern-tv-stand-with-storage_1.jpeg"),
    slug: "mikrodalga-firin",
    published_date: "2026-07-06T11:00:00.000Z",
    date: "6.07.2026",
    owner_name: "Ayşe",
    owner_surname: "Demir",
  },
  {
    id: 6,
    user_id: 3,
    title: "Masa Lambası",
    description: "Led ampullü, çalışma masası için ideal, ayarlanabilir boyunlu masa lambası.",
    price: "120.00",
    islost: false,
    isactive: true,
    img_url: IMG("productad_compact-nightstand_6.jpeg"),
    slug: "masa-lambasi",
    published_date: "2026-07-07T15:00:00.000Z",
    date: "7.07.2026",
    owner_name: "Can",
    owner_surname: "Özel",
  },
  {
    id: 7,
    user_id: 1,
    title: "Müzik Kulaklığı",
    description: "Sony WH-CH510 kablosuz kulak üstü kulaklık, şarj kablosuyla birlikte verilecektir.",
    price: "450.00",
    islost: false,
    isactive: true,
    img_url: IMG("productad_noise-cancelling-headphones_1.jpeg"),
    slug: "muzik-kulakligi",
    published_date: "2026-07-08T10:00:00.000Z",
    date: "8.07.2026",
    owner_name: "Ahmet",
    owner_surname: "Yılmaz",
  },
  {
    id: 8,
    user_id: 2,
    title: "Akustik Gitar",
    description: "Barcelona marka akustik gitar, kılıfı ve bir adet penayla birlikte.",
    price: "1500.00",
    islost: false,
    isactive: true,
    img_url: IMG("productad_wooden-dining-table_8.jpeg"),
    slug: "akustik-gitar",
    published_date: "2026-07-09T12:00:00.000Z",
    date: "9.07.2026",
    owner_name: "Ayşe",
    owner_surname: "Demir",
  },
  {
    id: 10,
    user_id: 1,
    title: "Akıllı Saat",
    description: "Xiaomi Mi Band 6 akıllı bileklik, şarj aletiyle birlikte.",
    price: "350.00",
    islost: false,
    isactive: true,
    img_url: IMG("productad_water-resistant-smartwatch_9.jpg"),
    slug: "akilli-saat",
    published_date: "2026-07-10T09:00:00.000Z",
    date: "10.07.2026",
    owner_name: "Ahmet",
    owner_surname: "Yılmaz",
  },
];

// Mock kayıp ilanlar
export const mockLostProducts = [
  {
    id: 2,
    user_id: 1,
    title: "Kayıp Mavi Sırt Çantası",
    description:
      "Kütüphane civarında mavi renkli bir Eastpak sırt çantası kaybolmuştur. Görenlerin iletişime geçmesini rica ederim.",
    price: "0.00",
    islost: true,
    isactive: true,
    img_url: IMG("productad_ergonomic-wireless-mouse_3.jpg"),
    slug: "kayip-mavi-sirt-cantasi",
    published_date: "2026-07-02T10:00:00.000Z",
    date: "2.07.2026",
    owner_name: "Ahmet",
    owner_surname: "Yılmaz",
  },
  {
    id: 11,
    user_id: 2,
    title: "Kayıp USB Bellek",
    description: "Kütüphanenin 2. katındaki çalışma masalarında üzerinde Sandisk yazan 64GB USB bellek unutulmuştur.",
    price: "0.00",
    islost: true,
    isactive: true,
    img_url: IMG("productad_ergonomic-wireless-mouse_3.jpg"),
    slug: "kayip-usb-bellek",
    published_date: "2026-07-06T10:00:00.000Z",
    date: "6.07.2026",
    owner_name: "Ayşe",
    owner_surname: "Demir",
  },
  {
    id: 12,
    user_id: 3,
    title: "Kayıp Deri Cüzdan",
    description: "Yemekhane civarında siyah deri cüzdan kaybolmuştur. İçerisinde öğrenci kimliği bulunmaktadır.",
    price: "0.00",
    islost: true,
    isactive: true,
    img_url: IMG("productad_10-inch-tablet-for-reading_9.jpg"),
    slug: "kayip-deri-cuzdan",
    published_date: "2026-07-07T10:00:00.000Z",
    date: "7.07.2026",
    owner_name: "Can",
    owner_surname: "Özel",
  },
  {
    id: 13,
    user_id: 1,
    title: "Kayıp Gözlük",
    description: "Spor salonu soyunma odalarında siyah çerçeveli optik gözlük unutulmuştur.",
    price: "0.00",
    islost: true,
    isactive: true,
    img_url: IMG("productad_portable-bluetooth-speaker_4.jpg"),
    slug: "kayip-gozluk",
    published_date: "2026-07-08T10:00:00.000Z",
    date: "8.07.2026",
    owner_name: "Ahmet",
    owner_surname: "Yılmaz",
  },
  {
    id: 15,
    user_id: 3,
    title: "Kayıp Şarj Cihazı",
    description: "Mühendislik B blok 102 numaralı sınıfta Type-C beyaz şarj aleti unutulmuştur.",
    price: "0.00",
    islost: true,
    isactive: true,
    img_url: IMG("productad_compact-nightstand_6.jpeg"),
    slug: "kayip-sarj-cihazi",
    published_date: "2026-07-10T10:00:00.000Z",
    date: "10.07.2026",
    owner_name: "Can",
    owner_surname: "Özel",
  },
];

// Demo kullanıcısının (id:1 Ahmet) kendi ilanları
export const mockMyProducts = [
  mockProducts.find((p) => p.id === 1),
  mockProducts.find((p) => p.id === 7),
  mockProducts.find((p) => p.id === 10),
  mockLostProducts.find((p) => p.id === 2),
  mockLostProducts.find((p) => p.id === 13),
].filter(Boolean);

// Demo kullanıcısının başvuruları
export const mockMyApplys = [
  {
    id: 1,
    user_id: 1,
    product_ad_id: 4,
    price: "1100.00",
    is_accepted: false,
    description: "Bisiklet için nakit olarak 1100 TL verebilirim.",
    name: "Ahmet",
    surname: "Yılmaz",
    email: "ahmet.yilmaz@ogr.edu.tr",
    phone: "05551112233",
    date: "13.07.2026",
    basvurulanUrun: mockProducts.find((p) => p.id === 4),
  },
];

// Demo kullanıcısının favorileri
export const mockFavorites = [
  { product_id: 4, title: "Kampüs İçi Bisiklet", slug: "kampus-ici-bisiklet" },
];

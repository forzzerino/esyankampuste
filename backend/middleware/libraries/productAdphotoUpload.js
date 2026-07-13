const multer = require("multer");
const path = require("path");
const CustomError = require("../../config/helpers/error/CustomError");
const slugify = require("slugify");

// Multer storage ve fileFilter ayarları
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    console.log(__dirname);

    // rootDir: Gerçek dosya sistemindeki ana dizini belirtelim.
    const rootDir = path.join(__dirname, "../../"); // Sunucunun ana dizinini bulmak için __dirname kullanıyoruz.
    console.log("rootdir:" + rootDir);

    // Dosyaları 'public/product_ads' klasörüne kaydediyoruz
    cb(null, path.join(rootDir, "public", "product_ads")); // Yolu doğru bir şekilde tanımlıyoruz
  },
  filename: function (req, file, cb) {
    // Dosya uzantısını belirlemek için mimetype'ı kullanıyoruz
    const extension = file.mimetype.split("/")[1];

    const slug = slugify(req.body.title, {
      replacement: "-",
      remove: /[*+~.()'"!:@]/g,
      lower: true,
    });
    // Dosya adını kullanıcı ID'sine göre belirliyoruz
    req.img_url = "productad_" + slug + "_" + req.user.id + "." + extension;
    cb(null, req.img_url); // Dosya ismini ayarlıyoruz
  },
});

// fileFilter ile sadece belirli dosya türlerini kabul ediyoruz
const fileFilter = (req, file, cb) => {
  let allowedMimeTypes = ["image/jpg", "image/png", "image/jpeg"];
  if (!allowedMimeTypes.includes(file.mimetype)) {
    return cb(new CustomError("Yanlış dosya tipi.", 400), false);
  }
  return cb(null, true);
};

// Multer yapılandırmasını tanımlıyoruz
const productAdphotoUpload = multer({ storage, fileFilter });

module.exports = productAdphotoUpload;

const database = require("../../config/services/database");
const asyncErrorWrapper = require("express-async-handler");
const CustomError = require("../../config/helpers/error/CustomError");
const slugify = require("slugify");
const path = require("path");
const formatAdUrls = require("../../middleware/database/urlConverter");

exports.getAllTradingItems = asyncErrorWrapper(async (req, res, next) => {
  let data = await database.pool.query(
    `SELECT title,description,price,published_date FROM product_ads WHERE islost = 'false'`
  );
  return res.status(200).json(data.rows);
});

exports.getAllProductAds = async (req, res, next) => {
  console.log("Controller çalışıyor");
  return res.status(200).json(res.queryResults);
};

exports.addProductAd = asyncErrorWrapper(async (req, res, next) => {
  if (!req.body.title) {
    return res.status(401).json({ error: "Başlık boş olamaz." });
  }

  const productInfo = req.body;

  const slug = slugify(productInfo.title, {
    replacement: "-",
    remove: /[*+~.()'"!:@]/g,
    lower: true,
  });
  console.log(slug);

  const result = await database.pool.query({
    text: "INSERT INTO product_ads (user_id,title,description,price,islost,isactive,img_url,slug) VALUES ($1,$2,$3,$4,$5,$6,$7,$8) RETURNING *",
    values: [
      productInfo.user_id,
      productInfo.title,
      productInfo.description ? productInfo.description : null,
      productInfo.price ? productInfo.price : null,
      productInfo.islost === "true" ? true : false,
      true,
      req.img_url,
      slug,
    ],
  });
  console.log("yazma başarılı");

  return res.status(201).json(result.rows[0]);
});

exports.getSingleProduct = asyncErrorWrapper(async (req, res, next) => {
  const product = await database.pool.query(
    `SELECT title,description,published_date,price,img_url FROM product_ads where id= $1`,
    [req.params.id]
  );

  return res.status(200).json(product.rows);
});

exports.latestAds = asyncErrorWrapper(async (req, res, next) => {
  // SQL query to get the latest ads
  const queryString = `SELECT title, description, published_date, islost, price, img_url FROM product_ads ORDER BY published_date DESC `;
  const data = await database.pool.query(queryString);
  // console.log(data.rows[0]);

  const ad = formatAdUrls(data, "product_ads");
  /* const adsWithUrls = data.rows.map((ad) => {
    if (ad.img_url) {
      console.log(ad.img_url);

      // const relativePath = ad.img_url.split("public")[1];
      // console.log(relativePath);

      ad.img_url = `http://localhost:3000/public/product_ads/${ad.img_url}`;
    }

    return ad;
  }); */
  return res.status(200).json(ad.slice(0, 5));
});

exports.editProductAd = asyncErrorWrapper(async (req, res, next) => {
  const { id } = req.params;
  const content = req.body;
  console.log(req.params.id, content);

  const product = await database.pool.query(
    `SELECT * FROM product_ads WHERE id = $1`,
    [id]
  );

  const title = content.title || product.rows[0].title;
  const description = content.description || product.rows[0].description;
  const price = content.price || product.rows[0].price;
  const islost = content.islost || product.rows[0].islost;
  const isactive = content.isactive || product.rows[0].isactive;
  const img_url = content.img_url || product.rows[0].img_url;

  const replaceInformation = await database.pool.query(
    `UPDATE product_ads SET title = $1, description = $2, price = $3, islost = $4, isactive = $5, img_url = $6
    WHERE id = $7`,
    [title, description, price, islost, isactive, img_url, id]
  );
  return res.status(200).json("İlan bilgileri güncellendi.");
});

exports.deleteProductAd = asyncErrorWrapper(async (req, res, next) => {
  const { id } = req.params;
  const product = await database.pool.query(
    `DELETE FROM product_ads WHERE id = $1`,
    [id]
  );
  return res.status(200).json("İlan Silindi.");
});

exports.likeProductAd = asyncErrorWrapper(async (req, res, next) => {
  //id'ye göre product ad seç
  const { id } = req.params;
  const productAd = await database.pool.query(
    `SELECT user_id,title,slug FROM product_ads WHERE id = $1`,
    [id]
  );
  // console.log(productAd.rows[0]);

  //if -> like etmişse;= tablonun içinde vardır, hata döndür
  const isliked = await database.pool.query(
    `SELECT * from liked_products WHERE product_id = $1`,
    [id]
  );

  if (isliked.rows.length != 0) {
    return next(new CustomError("Bu ilan zaten beğenildi.", 400));
  }

  //like id'yle veri tabanına yaz.
  const likeProduct = await database.pool.query(
    "INSERT INTO liked_products (product_id, user_id, title, slug) VALUES ($1,$2,$3,$4) RETURNING *",
    [
      id,
      productAd.rows[0].user_id,
      productAd.rows[0].title,
      productAd.rows[0].slug,
    ]
  );

  return res.status(200).json({
    message: "İlan Beğenildi.",
    data: likeProduct.rows[0],
  });
});

exports.unlikeProductAd = asyncErrorWrapper(async (req, res, next) => {
  const { id } = req.params;

  const isliked = await database.pool.query(
    `SELECT * from liked_products WHERE product_id = $1`,
    [id]
  );

  if (isliked.rows.length === 0) {
    return next(new CustomError("Beğenilmemiş ilan kaldırılamaz.", 400));
  }

  const unlikeProduct = await database.pool.query(
    "DELETE FROM liked_products WHERE product_id = $1",
    [id]
  );

  return res.status(200).json({
    message: "İlan beğenilmesi geri çekildi.",
    data: isliked.rows[0],
  });
});

exports.myproductads = asyncErrorWrapper(async (req, res, next) => {
  const { id } = req.user;

  // İlanları al
  const myproductads = await database.pool.query(
    "SELECT * FROM product_ads WHERE user_id = $1",
    [id]
  );
  const ads = formatAdUrls(myproductads, "product_ads");

  // Tüm ilanların ID'lerini al
  const productAdIds = ads.map((ad) => ad.id);

  // Başvuruları ilan ID'lerine göre al
  const apply_forms = await database.pool.query(
    "SELECT * FROM apply_forms WHERE product_ad_id = ANY($1::int[])",
    [productAdIds]
  );

  // Her ilan için gelen başvuruları eşleştir
  const resultWithApplys = myproductads.rows.map((ad) => {
    const gelenBasvurular = apply_forms.rows.filter(
      (apply) => apply.product_ad_id === ad.id
    );
    return {
      ...ad,
      gelen_basvurular: gelenBasvurular,
    };
  });

  res.status(200).json({
    count: ads.length,
    data: resultWithApplys,
  });
});

exports.deleteproductad = asyncErrorWrapper(async (req, res, next) => {
  const { id } = req.params;
  const title = await database.pool.query(
    "SELECT title FROM product_ads WHERE id=$1",
    [id]
  );
  const baslik = title.rows[0].title;
  console.log(baslik);

  const productad = await database.pool.query(
    "DELETE FROM product_ads WHERE id=$1",
    [id]
  );
  res
    .status(200)
    .json({ message: `'${baslik}' ilanını silme işlemi başarılı` });
});

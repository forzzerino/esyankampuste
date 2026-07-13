const database = require("../../config/services/database");
const asyncErrorWrapper = require("express-async-handler");
const CustomError = require("../../config/helpers/error/CustomError");
const formatAdUrls = require("../../middleware/database/urlConverter");

exports.applied_forms = asyncErrorWrapper(async (req, res, next) => {
  const applyFormData = await database.pool.query(
    "SELECT * FROM apply_forms WHERE user_id = $1",
    [req.user.id]
  );

  const appliedProductID = applyFormData.rows.map((ad) => ad.product_ad_id);
  const applyFormDataProdutFind = await database.pool.query(
    "SELECT * FROM product_ads WHERE id = ANY($1::int[])",
    [appliedProductID]
  );
  const images = formatAdUrls(applyFormDataProdutFind, "product_ads");

  const resultWithProducts = applyFormData.rows.map((ad) => {
    const basvurulanUrun = images.filter(
      (apply) => apply.id === ad.product_ad_id
    );

    return {
      ...ad,
      basvurulanUrun: basvurulanUrun,
    };
  });

  //ilan sorguları
  res.status(200).json({
    data: resultWithProducts,
  });
});

exports.apply_to_form = asyncErrorWrapper(async (req, res, next) => {
  console.log("başvuru geldi");
  console.log(req.body);

  const applyforms = await database.pool.query({
    text: "INSERT INTO apply_forms (user_id,product_ad_id,price,is_accepted,description,img_url,name,surname,email,phone) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10) RETURNING * ",
    values: [
      req.user.id,
      req.body.product_ad_id,
      req.body.price,
      false,
      req.body.description,
      req.appliedPhoto,
      req.body.name,
      req.body.surname,
      req.body.email,
      req.body.phone,
    ],
  });
  console.log(applyforms.rows[0]);

  res.status(200).json({
    message: "ilana başvuruldu",
    data: applyforms.rows[0],
  });
});

exports.applyFormPhotoUpload = asyncErrorWrapper(async (req, res, next) => {
  //veritabanına ekleme işlemi

  const photoSet = await database.pool.query(
    `UPDATE apply_forms SET img_url= $1 WHERE id = $2`,
    [req.file.path, req.user.id]
  );

  // console.log(req.file.path);

  res.status(200).json({
    success: true,
    message: "applyform photo is set",
    data: {
      id: req.user.id,
      name: req.user.name,
    },
  });
});

exports.deleteForm = asyncErrorWrapper(async (req, res, next) => {
  const apply_form_id = req.params.id;
  const apply_form = await database.pool.query(
    "SELECT * FROM apply_forms WHERE id = $1",
    [apply_form_id]
  );
  console.log(apply_form.rows);

  return res.status(200).json("silme işlemi");
});

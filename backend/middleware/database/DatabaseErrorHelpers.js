const asyncErrorWrapper = require("express-async-handler");
const CustomError = require("../../config/helpers/error/CustomError");
const database = require("../../config/services/database");
const { use } = require("bcrypt/promises");
//useri al

exports.checkProductAdExists = asyncErrorWrapper(async (req, res, next) => {
  const adId = parseInt(req.params.id);
  if (
    isNaN(adId) ||
    parseInt(adId) <= 0 ||
    parseInt(adId) > 18446744073709551615
  ) {
    return res.status(400).json({
      success: false,
      message: "Geçersiz ilan numarası.",
    });
  }

  const productAd = await database.pool.query(
    `
    SELECT id,title,description,published_date,islost,price,img_url,slug FROM product_ads 
    where id = $1`,
    [adId]
  );
  if (productAd.rows.length === 0) {
    return next(new CustomError("Böyle bir ilan bulunamadı.", 400));
  }
  next();
});

exports.checkUserExist = asyncErrorWrapper(async (req, res, next) => {
  const userId = parseInt(req.params.id);
  if (
    isNaN(userId) ||
    parseInt(userId) <= 0 ||
    parseInt(userId) > 18446744073709551615
  ) {
    return res.status(400).json({
      success: false,
      message: "Geçersiz Kullanıcı Id'si.",
    });
  }

  const user = await database.pool.query(
    `
    SELECT id,name,surname,university_number,phone,email,profile_img,generate_date FROM users 
    where id = $1`,
    [userId]
  );
  if (user.rows.length === 0) {
    return next(new CustomError("Böyle bir kullanıcı bulunamadı.", 400));
  }
  next();
});

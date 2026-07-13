const CustomError = require("../../config/helpers/error/CustomError");
const {
  isTokenIncluded,
  getAccessTokenFromHeader,
} = require("../../config/helpers/authorization/tokenHelpers");
const jsonwebtoken = require("jsonwebtoken");
const database = require("../../config/services/database");
const asyncErrorWrapper = require("express-async-handler");

exports.getAccessToRoute = (req, res, next) => {
  const { JWT_SECRET_KEY } = process.env;

  
  // console.log("get accesstoroute");
  if (!isTokenIncluded(req)) {
    //403 forbidden == adminler girer kullanıcının yetkisi yoktur
    //401 unouthorizated == kullanıcının yetkisi olsa bile kayıtlı değildir, izin falan verilmemiştir.
    return next(new CustomError("Lütfen giriş yapın.", 401));
  }
  // console.log(req.headers);
  // console.log("auth middleware");

  const accessToken = getAccessTokenFromHeader(req);
  jsonwebtoken.verify(accessToken, JWT_SECRET_KEY, (err, decoded) => {
    if (err) {
      return next(new CustomError("Rotaya gitmek için izniniz yok.", 401));
    }

    req.user = {
      id: decoded.id,
      name: decoded.name,
    };
    

    // console.log(decoded);
    next();
  });
};

exports.getProductAdOwnerAccess = asyncErrorWrapper(async (req, res, next) => {
  const { id } = req.user;
  const adId = req.params.id;
  //sorgu ilan için

  const ProductAd = await database.pool.query(
    `SELECT * FROM product_ads where id = $1`,
    [adId]
  );

  if (ProductAd.rows[0].user_id != id) {
    return next(
      new CustomError("Sadece ilanın sahibi ilanı editleyebilir.", 403)
    );
  }
  next();
});

const router = require("express").Router();
const { FilterByPrice } = require("../controllers/FilterController");
const ProductAdsController = require("../controllers/ProductAdsController");
const {
  getAccessToRoute,
  getProductAdOwnerAccess,
} = require("../../middleware/authorization/AuthorizationMiddleware");
const DatabaseErrorHelpers = require("../../middleware/database/DatabaseErrorHelpers.js");
const { searchFunction } = require("../../aramaservisi.js");
const {
  productAdQuery,
} = require("../../middleware/query/productAdQueryMiddleware.js");
const productAdphotoUpload = require("../../middleware/libraries/productAdphotoUpload.js");
//
//
//
//
//
//
//

router.post(
  "/productads/addproduct",
  [getAccessToRoute, productAdphotoUpload.single("image")],
  ProductAdsController.addProductAd
);
/* router.get(
  "/productads/:id",
  DatabaseErrorHelpers.checkProductAdExists,
  ProductAdsController.getSingleProduct
); */
router.get(
  "/productads/product-ads",
  productAdQuery,
  ProductAdsController.getAllProductAds
);
router.get("/productads/latest", ProductAdsController.latestAds);
router.get("/productads/itemheadings", FilterByPrice);
router.get("/productads/tradingitems", ProductAdsController.getAllTradingItems);
router.put(
  "/productads/:id/edit",
  [
    getAccessToRoute,
    DatabaseErrorHelpers.checkProductAdExists,
    getProductAdOwnerAccess,
  ],
  ProductAdsController.editProductAd
);
router.delete(
  "/productads/:id/delete",
  [
    getAccessToRoute,
    DatabaseErrorHelpers.checkProductAdExists,
    getProductAdOwnerAccess,
  ],
  ProductAdsController.deleteProductAd
);
router.get(
  "/productads/:id/like",
  [getAccessToRoute, DatabaseErrorHelpers.checkProductAdExists],
  ProductAdsController.likeProductAd
);
router.delete(
  "/productads/:id/unlike",
  [getAccessToRoute, DatabaseErrorHelpers.checkProductAdExists],
  ProductAdsController.unlikeProductAd
);
router.get(
  "/productads/myproductads",
  getAccessToRoute,
  productAdQuery,
  ProductAdsController.myproductads
);

router.delete(
  "/productads/myproductads/:id/delete",
  [getAccessToRoute, DatabaseErrorHelpers.checkProductAdExists],
  ProductAdsController.deleteproductad
);

// router.get("/productads/search", searchFunction);
module.exports = router;

const express = require("express");
const router = express.Router();
const AuthController = require("../controllers/AuthController");
const AuthorizationMiddleware = require("../../middleware/authorization/AuthorizationMiddleware");
const profileImageUpload = require("../../middleware/libraries/profileImageUpload");

router.post("/authorization/signup", AuthController.signup);
router.post("/authorization/login", AuthController.login);
router.get(
  "/authorization/profile",
  AuthorizationMiddleware.getAccessToRoute,
  AuthController.profile
);
router.get(
  "/authorization/logout",
  AuthorizationMiddleware.getAccessToRoute,
  AuthController.logout
);
router.post(
  "/authorization/profileimageupload",
  [
    AuthorizationMiddleware.getAccessToRoute,
    profileImageUpload.single("profile_img"), //profile_img => postmandeki key),
  ],
  AuthController.ProfileImageUpload
);
router.post("/authorization/forgotpassword", AuthController.forgotpassword);
router.put("/authorization/resetpassword", AuthController.resetpassword);
router.put(
  "/authorization/edit",
  AuthorizationMiddleware.getAccessToRoute,
  AuthController.editDetails
);
module.exports = router;

const {
  getAccessToRoute,
} = require("../../middleware/authorization/AuthorizationMiddleware");
const {
  checkProductAdExists,
  checkUserExist,
} = require("../../middleware/database/DatabaseErrorHelpers");
const applyFormPhotoUpload = require("../../middleware/libraries/applyFormPhotoUpload");

const ApplyFormsController = require("../controllers/ApplyFormsController");
const router = require("express").Router();

router.get(
  "/applied_forms/forms",
  getAccessToRoute,
  ApplyFormsController.applied_forms
);
//
//
//
//
//
//
/* router.post(
  "/authorization/profileimageupload",
  [
    AuthorizationMiddleware.getAccessToRoute,
    profileImageUpload.single("profile_img"), //profile_img => postmandeki key),
  ],
  AuthController.ProfileImageUpload
); */

router.post(
  "/applied_forms/apply",
  [getAccessToRoute, applyFormPhotoUpload.single("image")],
  ApplyFormsController.apply_to_form
);

router.delete(
  "/applied_forms/:apply_form_id/delete",
  getAccessToRoute,
  ApplyFormsController.deleteForm
);
module.exports = router;

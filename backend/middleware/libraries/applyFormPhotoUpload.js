const math = require("mathjs");
const multer = require("multer");
const path = require("path");
const CustomError = require("../../config/helpers/error/CustomError");
//sotrage, filefilter

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    const rootDir = path.dirname(require.main.filename);
    console.log(rootDir);

    cb(null, path.join(rootDir, "/public/apply_forms"));
  },
  filename: function (req, file, cb) {
    //file= mimetype => image/png
    const extension = file.mimetype.split("/")[1];
    const random = math.random(1, 100000);
    req.appliedPhoto =
      "applyFormPhoto" + random + "_" + req.user.id + "." + extension;
    cb(null, req.appliedPhoto);
  },
});

const fileFilter = (req, file, cb) => {
  let allowedMimeTypes = ["image/jpg", "image/png", "image/jpeg"];
  if (!allowedMimeTypes.includes(file.mimetype)) {
    return cb(new CustomError("Yanlış dosya tipi.", 400), false);
  }
  return cb(null, true);
};

const applyFormPhotoUpload = multer({ storage, fileFilter });

module.exports = applyFormPhotoUpload;

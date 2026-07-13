const multer = require("multer");
const path = require("path");
const CustomError = require("../../config/helpers/error/CustomError");
//sotrage, filefilter

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    const rootDir = path.dirname(require.main.filename);
    console.log(rootDir);

    cb(null, path.join(rootDir, "/public/profiles"));
  },
  filename: function (req, file, cb) {
    //file= mimetype => image/png
    const extension = file.mimetype.split("/")[1];

    req.savedProfileImage = "profileImage_" + req.user.id + "." + extension;
    cb(null, req.savedProfileImage);
  },
});

const fileFilter = (req, file, cb) => {
  let allowedMimeTypes = ["image/jpg", "image/png", "image/jpeg"];
  if (!allowedMimeTypes.includes(file.mimetype)) {
    return cb(new CustomError("Yanlış dosya tipi.", 400), false);
  }
  return cb(null, true);
};

const profileImageUpload = multer({ storage, fileFilter });

module.exports = profileImageUpload;

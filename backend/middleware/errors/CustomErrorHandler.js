const CustomError = require("../../config/helpers/error/CustomError");

const CustomErrorHandler = (err, req, res, next) => {
  let customError = err;

  if (err.name === "SyntaxError") {
    customError = new CustomError("Syntax Hatası", 400);
  }

  if (err.name === "ValidationError") {
    customError = new CustomError(err.message, 400);
  }
  console.log(customError.message, customError.status);
  res.status(customError.status || 500).json({
    success: false,
    message: customError.message,
  });
};

module.exports = CustomErrorHandler;

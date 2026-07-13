const generateJwtFromUser = require("./generateJwtFromUser");
const crypto = require("crypto");

const sendJWTtoClient = (user, res) => {
  const { JWT_COOKIE, NODE_ENV } = process.env;

  const token = generateJwtFromUser(user.rows[0].id, user.rows[0].name);
  // console.log(token);
  // console.log(user.rows[0].id, user.rows[0].name);

  return res
    .status(200)
    .cookie("access_token", token, {
      httpOnly: true,
      expires: new Date(
        Date.now() + parseInt(JWT_COOKIE) * 1000 * 60 * 60 * 360
      ),
      secure: NODE_ENV === "development" ? false : true,
    })
    .json({
      success: true,
      access_token: token,
      data: {
        id: user.rows[0].id,
        name: user.rows[0].name,
        email: user.rows[0].email,
      },
    });
};

//
//
//
//
//
//
//
//
//
//
const isTokenIncluded = (req) => {
  return (
    req.headers.authorization && req.headers.authorization.startsWith("Bearer:")
  );
};

const getAccessTokenFromHeader = (req) => {
  const authorization = req.headers.authorization;
  const accessToken = authorization.split("Bearer: ")[1];
  // console.log(accessToken);

  return accessToken;
};

const getResetPasswordTokenFromUser = () => {
  const randomHexString = crypto.randomBytes(15).toString("hex");
  const resetPasswordToken = crypto
    .createHash("SHA256")
    .update(randomHexString)
    .digest("hex");
  console.log(resetPasswordToken);

  return resetPasswordToken;
};

module.exports = {
  getResetPasswordTokenFromUser,
  getAccessTokenFromHeader,
  sendJWTtoClient,
  isTokenIncluded,
};

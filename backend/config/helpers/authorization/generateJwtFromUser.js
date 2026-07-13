const jwt = require("jsonwebtoken");

function generateJwtFromUser(userid, username) {
  const { JWT_SECRET_KEY, JWT_EXPIRE } = process.env;
  const payload = {
    id: userid,
    name: username,
  };
  const token = jwt.sign(payload, JWT_SECRET_KEY, {
    expiresIn: JWT_EXPIRE,
  });

  return token;
}

module.exports = generateJwtFromUser;

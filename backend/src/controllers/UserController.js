const asyncErrorWrapper = require("express-async-handler");
const database = require("../../config/services/database");

const getSingleUser = asyncErrorWrapper(async (req, res, next) => {
  console.log("getsingleuser");

  const user = await database.pool.query(
    `
    SELECT name,surname,profile_img FROM users where id= $1`,
    [req.params.id]
  );

  return res.status(200).json({
    success: true,
    message: {
      name: user.rows[0].name,
      surname: user.rows[0].surname,
      profile_img: user.rows[0].profile_img,
    },
  });
});

const getAllUsers = asyncErrorWrapper(async (req, res, next) => {
  //userbul
  const users = await database.pool.query(
    `SELECT name,surname,profile_img FROM users`
  );
  return res.status(200).json({
    success: true,
    users: users.rows,
  });
});

const deleteUser = asyncErrorWrapper(async (req, res, next) => {
  const { id } = req.params;
  const removeProductAds = await database.pool.query(
    `DELETE FROM product_ads WHERE user_id = $1`,
    [id]
  );
  const removeUser = await database.pool.query(
    `DELETE FROM users WHERE id = $1`,
    [id]
  );
  return res.status(200).json({
    success: true,
    users: "Hesap silindi",
  });
});
module.exports = {
  deleteUser,
  getSingleUser,
  getAllUsers,
};

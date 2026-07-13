const router = require("express").Router();
const {
  getSingleUser,
  getAllUsers,
  deleteUser,
} = require("../controllers/UserController.js");
const DatabaseErrorHelpers = require("../../middleware/database/DatabaseErrorHelpers.js");

// router.post("/adduser", addUser);
router.get("/users", getAllUsers);
router.get("/users/:id", DatabaseErrorHelpers.checkUserExist, getSingleUser);
router.delete(
  "/users/:id/delete",
  DatabaseErrorHelpers.checkUserExist,
  deleteUser
);

module.exports = router;

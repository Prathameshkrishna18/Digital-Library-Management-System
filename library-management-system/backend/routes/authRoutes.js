const express = require("express");

const router = express.Router();

const {

  registerUser,

  registerAdmin,

  loginUser

} = require("../controllers/authController");

router.post(
  "/register",
  registerUser
);

router.post(
  "/admin-register",
  registerAdmin
);

router.post(
  "/login",
  loginUser
);

module.exports = router;
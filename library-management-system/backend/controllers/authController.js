const User = require("../models/User");

const bcrypt = require("bcryptjs");

const jwt = require("jsonwebtoken");

/* USER REGISTER */

const registerUser = async (req, res) => {

  try {

    const {
      name,
      email,
      password
    } = req.body;

    const userExists =
      await User.findOne({ email });

    if (userExists) {

      return res.status(400).json({
        message: "User Already Exists"
      });

    }

    const hashedPassword =
      await bcrypt.hash(password, 10);

    await User.create({

      name,

      email,

      password: hashedPassword

    });

    res.json({
      message: "User Registered"
    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

};

/* ADMIN REGISTER */

const registerAdmin = async (req, res) => {

  try {

    const {
      name,
      email,
      password,
      adminPassword
    } = req.body;

    if (
      adminPassword !==
      "Institute management"
    ) {

      return res.status(400).json({
        message:
          "Invalid Admin Secret Password"
      });

    }

    const adminExists =
      await User.findOne({ email });

    if (adminExists) {

      return res.status(400).json({
        message:
          "Admin Already Exists"
      });

    }

    const hashedPassword =
      await bcrypt.hash(password, 10);

    await User.create({

      name,

      email,

      password: hashedPassword,

      isAdmin: true

    });

    res.json({
      message:
        "Admin Registered Successfully"
    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

};

/* LOGIN */

const loginUser = async (req, res) => {

  try {

    const {
      email,
      password
    } = req.body;

    const user =
      await User.findOne({ email });

    if (!user) {

      return res.status(400).json({
        message: "User Not Found"
      });

    }

    const match =
      await bcrypt.compare(
        password,
        user.password
      );

    if (!match) {

      return res.status(400).json({
        message: "Invalid Password"
      });

    }

    const token = jwt.sign(

      {
        id: user._id,
        isAdmin: user.isAdmin
      },

      "secretkey",

      {
        expiresIn: "7d"
      }

    );

    res.json({

      token,

      name: user.name,

      email: user.email,

      isAdmin: user.isAdmin

    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

};

module.exports = {

  registerUser,

  registerAdmin,

  loginUser

};
const express = require("express");
const router = express.Router();

const {
  sendRegisterOTP,
  verifyRegisterOTP,
  sendLoginOTP,
  verifyLoginOTP,
} = require("../controllers/authController");

console.log("Auth Routes Loaded");

// Registration
router.post("/register/send-otp", sendRegisterOTP);
router.post("/register/verify-otp", verifyRegisterOTP);

// Login
router.post("/login/send-otp", sendLoginOTP);
router.post("/login/verify-otp", verifyLoginOTP);

module.exports = router;
console.log(router.stack.map(r => r.route?.path));
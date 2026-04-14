const express = require("express");
const router  = express.Router();

const {
    register,
    login,
    logout,
    getMe,
    forgotPassword,
    resetPassword,
    changePassword,
} = require("../controllers/authController");
const { protect } = require("../middleware/authMiddleware");

const {
    registerValidator,
    loginValidator,
    passwordResetValidator,
} = require("../utils/validators");

router.post("/register",               register);
router.post("/login",           loginValidator,           login);
router.post("/logout",          protect,                  logout);
router.get ("/me",              protect,                  getMe);
router.post("/forgot-password",                           forgotPassword);
router.put ("/reset-password/:token", passwordResetValidator, resetPassword);
router.put ("/change-password", protect,                  changePassword);

module.exports = router;
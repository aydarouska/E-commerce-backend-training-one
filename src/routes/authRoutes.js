const express = require("express");
const {
  register,
  login,
  getMe,
  verifyCode,
  resendCode,
  changePhone,
  changePassword,
  changeEmail,
  logout,
} = require("../controllers/authController");
const { registerValidator, loginValidator, changePhoneValidator, changePasswordValidator, changeEmailValidator } = require("../validators/authValidators");
const validate = require("../middleware/validate");
const { protect, isAdmin } = require("../middleware/auth");

const router = express.Router();

router.post("/register", registerValidator, validate, register); // تسجيل حساب جديد
router.post("/login", loginValidator, validate, login); // تسجيل الدخول
router.get("/me", protect, getMe); // بيانات المستخدم الحالى
router.post("/logout", protect, logout); // تسجيل الخروج

// تم الاضافه: تأكيد الايميل و الموبايل
router.post("/verify/:channel", protect, verifyCode); // تأكيد بالكود (channel = email او phone)
router.post("/verify/:channel/resend", protect, resendCode); // طلب كود جديد
router.patch("/phone", protect, changePhoneValidator, validate, changePhone); // تعديل رقم الموبايل قبل التأكيد
router.patch("/password", protect, changePasswordValidator, validate, changePassword); // تم الاضافه: تغيير الباسورد
router.patch("/email", protect, isAdmin, changeEmailValidator, validate, changeEmail); // تم الاضافه: تغيير ايميل الادمن

module.exports = router;

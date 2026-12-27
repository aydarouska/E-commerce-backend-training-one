// هو ملف لقراءه بيانات الادمن من ملف .env عشان الباسورد مايبقاش مكتوب فى الكود

// هى داله لتجهيز بيانات حساب الادمن و يتم استخدامها في seed.js و addProducts.js
const getAdminAccount = () => {
  const email = (process.env.ADMIN_EMAIL || "").trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD || "";
  // لو البيانات ناقصه او الباسورد قصير نوقف قبل ما نغير اى حاجه فى قاعده البيانات
  if (!email || password.length < 8) {
    throw new Error("اكتب ADMIN_EMAIL و ADMIN_PASSWORD (8 حروف على الاقل) فى ملف .env الاول");
  }
  return { name: "Admin User", email, password, role: "admin" };
};

module.exports = getAdminAccount;

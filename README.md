# Egypt Store API (shop1 backend)

**English** | [العربية](#العربية)

The backend of the Egypt Store. It handles accounts, products, the cart, orders, payments and store settings.

- **Live store:** https://shop1-store.vercel.app
- **Frontend repository:** [E-commerce-frontend-training-one](https://github.com/aydarouska/E-commerce-frontend-training-one)

## Try it with the demo account

The product list is public. The **cart, orders and payments need a logged-in user**, so use this demo account to try them, either on the [live store](https://shop1-store.vercel.app/login) or through the API:

| Email | Password |
| --- | --- |
| `demo@example.com` | `demo1234` |

Payments run on Paymob in **test mode**. The [frontend README](https://github.com/aydarouska/E-commerce-frontend-training-one#testing-the-payment) lists the test card and wallet.

> **Note:** everyone who reads this page shares the demo account. Do not enter real personal details and do not send real money. It is a normal customer account, so admin routes answer `403`.

## Built with

- Node.js and Express
- MongoDB and Mongoose
- JWT (`jsonwebtoken`) for login, `bcryptjs` for password hashing
- `express-validator` for input validation
- Paymob for card and wallet payments

## Setup

1. Install the packages:

   ```bash
   npm install
   ```

2. Copy the example settings file, then fill in your own values. The comments in the file explain each one:

   ```bash
   cp .env.example .env
   ```

   The API needs at least `MONGO_URI`, `JWT_SECRET` and `JWT_EXPIRE`. Never upload `.env` to GitHub.

3. Add the sample products. This does not delete anything that is already there:

   ```bash
   npm run seed:products
   ```

   If the database has no admin, this also creates one from `ADMIN_EMAIL` and `ADMIN_PASSWORD` in your `.env` file, so set them first.

4. Start the server:

   ```bash
   npm run dev
   ```

   The API runs at `http://localhost:5000/api`.

> `npm run seed` replaces the sample products and test users. Use it only on a test database.

## Endpoints

| Route | Access | What it does |
| --- | --- | --- |
| `POST /api/auth/register` | Public | Create an account (always role `user`) |
| `POST /api/auth/login` | Public | Log in and receive a token |
| `GET /api/auth/me` | Logged in | Current user |
| `POST /api/auth/logout` | Logged in | Log out |
| `POST /api/auth/verify/:channel` | Logged in | Confirm the email or phone with a code |
| `POST /api/auth/verify/:channel/resend` | Logged in | Send a new code |
| `PATCH /api/auth/phone` | Logged in | Change the phone before confirming it |
| `PATCH /api/auth/password` | Logged in | Change the password |
| `PATCH /api/auth/email` | Admin | Change the admin's email |
| `GET /api/products` | Public | Products, with `search`, `category`, `minPrice`, `maxPrice`, `sort`, `page`, `limit`, `featured` |
| `GET /api/products/categories/list` | Public | Category names |
| `GET /api/products/:id` | Public | One product |
| `POST`, `PUT`, `DELETE /api/products` | Admin | Manage products |
| `/api/cart` | Verified user | View, add, change and remove cart items |
| `/api/orders` | Verified user | Create, view and cancel orders. Admins manage all orders |
| `/api/payments/paymob/:orderId` | Verified user | Start a Paymob payment |
| `GET /api/settings` | Public | Store settings and available payment methods |
| `/api/users` | Admin | Manage users |

Send the token in the `Authorization: Bearer <token>` header. All responses have one of these shapes:

```jsonc
// success
{ "success": true, "data": { ... } }

// error
{ "success": false, "message": "Human readable message", "errors": [] }
```

## Project structure

```
server.js            # local entry point
api/index.js         # Vercel entry point
src/
  app.js             # Express setup
  config/            # database connection and paths
  models/            # Mongoose models
  controllers/       # route logic
  routes/            # /api/* routes
  middleware/        # login checks, uploads, error handling
  validators/        # input validation
  services/          # Paymob, email and SMS
  seed/              # sample data scripts
postman/             # Postman collections
```

## Postman

Import the files from the `postman/` folder, then run **Login** first. It saves the token for the other requests.

## License

All rights reserved. The code is public for viewing only and may not be used or copied without permission. See [LICENSE](LICENSE).

---

<div dir="rtl">

## العربية

الباك إند الخاص بمتجر مصر الإلكتروني. مسؤول عن الحسابات والمنتجات والسلة والطلبات والدفع وإعدادات المتجر.

- **الموقع:** https://shop1-store.vercel.app
- **مستودع الفرونت إند:** [E-commerce-frontend-training-one](https://github.com/aydarouska/E-commerce-frontend-training-one)

### جرّب بالحساب التجريبي

المنتجات متاحة لأي حد. لكن **السلة والطلبات والدفع محتاجين تسجيل دخول**، فاستخدم الحساب التجريبي ده عشان تجربهم، سواء من [الموقع](https://shop1-store.vercel.app/login) أو من الـ API:

| الإيميل | الباسورد |
| --- | --- |
| `demo@example.com` | `demo1234` |

الدفع شغال على Paymob في **وضع التجربة**، وبيانات الكارت والمحفظة التجريبية موجودة في [ريدمي الفرونت إند](https://github.com/aydarouska/E-commerce-frontend-training-one#تجربة-الدفع).

> **ملحوظة:** الحساب التجريبي مشترك بين كل اللي بيقروا الصفحة دي، فماتكتبش بياناتك الحقيقية وماتحولش فلوس حقيقية. وهو حساب عميل عادي، فروابط الأدمن بترد عليه بـ `403`.

### التقنيات المستخدمة

- Node.js و Express
- MongoDB و Mongoose
- JWT لتسجيل الدخول و `bcryptjs` لتشفير الباسورد
- `express-validator` للتحقق من البيانات
- Paymob للدفع بالكارت والمحافظ

### التشغيل

1. نزّل المكتبات:

   ```bash
   npm install
   ```

2. انسخ ملف الإعدادات واملا القيم بتاعتك. الشرح مكتوب جنب كل قيمة جوه الملف:

   ```bash
   cp .env.example .env
   ```

   أقل حاجة مطلوبة: `MONGO_URI` و `JWT_SECRET` و `JWT_EXPIRE`. ماترفعش ملف `.env` على GitHub أبدًا.

3. ضيف المنتجات التجريبية. الأمر ده مش بيمسح أي حاجة موجودة:

   ```bash
   npm run seed:products
   ```

   لو قاعدة البيانات مفيهاش أدمن، الأمر بيعمل واحد من `ADMIN_EMAIL` و `ADMIN_PASSWORD` اللي في ملف `.env`، فاكتبهم الأول.

4. شغّل السيرفر:

   ```bash
   npm run dev
   ```

   الـ API هيشتغل على `http://localhost:5000/api`.

> الأمر `npm run seed` بيستبدل المنتجات التجريبية والمستخدمين التجريبيين. استخدمه على قاعدة بيانات للتجربة بس.

### الروابط (Endpoints)

| الرابط | مين يقدر يستخدمه | بيعمل إيه |
| --- | --- | --- |
| `/api/auth` | الكل | التسجيل وتسجيل الدخول وتأكيد الحساب |
| `/api/products` | العرض للكل والتعديل للأدمن | المنتجات |
| `/api/cart` | مستخدم حسابه متأكد | السلة |
| `/api/orders` | مستخدم حسابه متأكد | الطلبات، والأدمن بيدير كل الطلبات |
| `/api/payments` | مستخدم حسابه متأكد | الدفع عن طريق Paymob |
| `/api/settings` | العرض للكل والتعديل للأدمن | إعدادات المتجر |
| `/api/users` | الأدمن | إدارة المستخدمين |

التفاصيل الكاملة لكل رابط في الجدول الإنجليزي فوق.

### Postman

استورد الملفات من فولدر `postman/`، وشغّل **Login** الأول عشان يحفظ التوكن لباقي الطلبات.

### الرخصة

جميع الحقوق محفوظة. الكود معروض للاطلاع فقط، وممنوع نسخه أو استخدامه من غير إذن. التفاصيل في ملف [LICENSE](LICENSE).

</div>

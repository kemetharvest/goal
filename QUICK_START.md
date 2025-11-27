# 🚀 دليل التشغيل السريع

## المتطلبات الأساسية

قبل تشغيل المشروع، تأكد من تثبيت:

1. **Node.js** (v18 أو أحدث)
   - تحميل من: https://nodejs.org/
   - بعد التثبيت، افتح terminal جديد

2. **PHP** (v7.4 أو أحدث)
   - تحقق من التثبيت: `php --version`

## خطوات التشغيل

### الخطوة 1: تثبيت Frontend

افتح terminal في مجلد المشروع وقم بتشغيل:

```bash
npm install
```

### الخطوة 2: تشغيل Backend (PHP)

افتح terminal جديد وقم بتشغيل:

```bash
cd backend
php -S localhost:8000 -t public
```

سترى رسالة:
```
PHP 8.x.x Development Server (http://localhost:8000) started
```

**⚠️ اترك هذا Terminal مفتوحاً!**

### الخطوة 3: تشغيل Frontend (React)

افتح terminal ثالث وقم بتشغيل:

```bash
npm run dev
```

سترى رسالة مثل:
```
  VITE v5.x.x  ready in xxx ms

  ➜  Local:   http://localhost:3000/
  ➜  Network: use --host to expose
```

### الخطوة 4: فتح المتصفح

افتح المتصفح واذهب إلى:
**http://localhost:3000**

## ✅ التحقق من أن كل شيء يعمل

1. **Backend يعمل؟**
   - افتح: http://localhost:8000/api/matches?day=today
   - يجب أن ترى JSON response

2. **Frontend يعمل؟**
   - افتح: http://localhost:3000
   - يجب أن ترى الصفحة الرئيسية

## 🐛 حل المشاكل

### مشكلة: npm غير معروف
**الحل:** قم بتثبيت Node.js من https://nodejs.org/

### مشكلة: PHP غير معروف
**الحل:** تأكد من تثبيت PHP وإضافته إلى PATH

### مشكلة: Port 8000 مستخدم
**الحل:** غيّر المنفذ في Backend:
```bash
php -S localhost:8001 -t public
```
ثم غيّر `VITE_API_URL` في `.env` إلى `http://localhost:8001`

### مشكلة: Port 3000 مستخدم
**الحل:** Vite سيستخدم منفذ آخر تلقائياً (مثل 3001)

## 📝 ملاحظات

- **يجب تشغيل Backend قبل Frontend**
- **اترك كلا Terminal مفتوحين أثناء الاستخدام**
- **لإيقاف السيرفرات:** اضغط `Ctrl + C` في كل terminal


# دليل الإعداد والتشغيل - يلا جول

## المتطلبات الأساسية

- Node.js (v18 أو أحدث)
- PHP (v7.4 أو أحدث)
- npm أو yarn

## خطوات الإعداد

### 1. تثبيت Frontend

```bash
npm install
```

### 2. إعداد ملف البيئة (اختياري)

انسخ ملف `.env.example` إلى `.env` وقم بتعديله إذا لزم الأمر:

```bash
cp .env.example .env
```

### 3. تشغيل Backend (PHP)

افتح terminal جديد وقم بتشغيل:

**Windows:**
```bash
start-backend.bat
```

**Linux/Mac:**
```bash
chmod +x start-backend.sh
./start-backend.sh
```

أو يدوياً:
```bash
cd backend
php -S localhost:8000 -t public
```

### 4. تشغيل Frontend

في terminal آخر:

```bash
npm run dev
```

## الوصول للموقع

- Frontend: http://localhost:3000
- Backend API: http://localhost:8000

## الميزات

✅ جدول المباريات (أمس/اليوم/غد)
✅ تفاصيل المباراة مع التشكيلة والأحداث
✅ تحديثات حية (Real-time) عبر SSE
✅ صفحة الأخبار
✅ دعم RTL كامل
✅ Dark/Light Mode
✅ تصميم متجاوب (Mobile First)

## ملاحظات

- البيانات الحالية هي Mock Data ويمكن استبدالها بـ API حقيقي لاحقاً
- SSE endpoints تعمل على إرسال تحديثات كل 3-5 ثوانٍ
- تأكد من تشغيل Backend قبل Frontend


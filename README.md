# يلا جول - YallaGoal ⚽

موقع كرة قدم حي (Real-time) احترافي لعرض المباريات والأخبار والتشكيلات بتصميم حديث وهوية عربية مميزة.

![YallaGoal](https://img.shields.io/badge/YallaGoal-Football%20Live-brightgreen)
![React](https://img.shields.io/badge/React-18.2-blue)
![PHP](https://img.shields.io/badge/PHP-Native-777BB4)
![TypeScript](https://img.shields.io/badge/TypeScript-5.2-blue)

## 🌟 الميزات الرئيسية

### Frontend
- ✅ **جدول المباريات** مع Tabs (أمس/اليوم/غد)
- ✅ **صفحة تفاصيل المباراة** مع:
  - Hero Section مع بانر احترافي
  - تبويبات: المحتوى + البث، التشكيلة، أحداث المباراة
  - عرض التشكيلة على ملعب افتراضي
  - Timeline للأحداث مع تحديثات حية
- ✅ **صفحة الأخبار** مع تفاصيل كاملة
- ✅ **تحديثات حية (Real-time)** عبر Server-Sent Events (SSE)
- ✅ **دعم RTL كامل** للغة العربية
- ✅ **Dark/Light Mode** مع تبديل سلس
- ✅ **تصميم متجاوب** Mobile First
- ✅ **أنيميشن سلس** باستخدام Framer Motion

### Backend
- ✅ **REST API** كامل بلغة PHP Native
- ✅ **Real-time Streaming** عبر SSE
- ✅ **بنية منظمة** (MVC بسيط)
- ✅ **Mock Data** جاهز للاستبدال بـ API حقيقي

## 🛠️ التقنيات المستخدمة

### Frontend
- **React 18** + **TypeScript**
- **Tailwind CSS** للتصميم
- **Framer Motion** للأنيميشن
- **React Query (TanStack Query)** لإدارة البيانات
- **Lucide React** للأيقونات
- **React Router** للتنقل

### Backend
- **PHP Native** (بدون framework)
- **Server-Sent Events (SSE)** للبث المباشر
- **RESTful API** مع JSON responses

## 📦 التثبيت والتشغيل

### المتطلبات الأساسية
- Node.js (v18 أو أحدث)
- PHP (v7.4 أو أحدث)
- npm أو yarn

### خطوات الإعداد

1. **تثبيت Frontend:**
```bash
npm install
```

2. **تشغيل Backend:**
```bash
# Windows
start-backend.bat

# Linux/Mac
chmod +x start-backend.sh
./start-backend.sh

# أو يدوياً
cd backend
php -S localhost:8000 -t public
```

3. **تشغيل Frontend:**
```bash
npm run dev
```

4. **الوصول للموقع:**
- Frontend: http://localhost:3000
- Backend API: http://localhost:8000

## 📁 بنية المشروع

```
yallagoal/
├── src/                    # Frontend (React)
│   ├── components/         # المكونات
│   ├── pages/              # الصفحات
│   ├── services/           # خدمات API
│   ├── contexts/           # Context API
│   ├── types/              # TypeScript Types
│   └── lib/                # Utilities
├── backend/                # Backend (PHP)
│   ├── public/             # نقطة الدخول
│   └── src/
│       ├── controllers/    # Controllers
│       ├── services/       # Services
│       ├── models/         # Models
│       └── data/           # Mock Data
└── README.md
```

## 🔌 API Endpoints

### Matches
- `GET /api/matches?day=today|yesterday|tomorrow` - قائمة المباريات
- `GET /api/matches/:id` - تفاصيل مباراة

### News
- `GET /api/news` - قائمة الأخبار
- `GET /api/news/:id` - تفاصيل خبر

### Real-time Streaming (SSE)
- `GET /api/stream/matches` - بث تحديثات المباريات
- `GET /api/stream/matchEvents?id=:id` - بث أحداث مباراة

## 🎨 الهوية البصرية

- **الألوان:** خلفية داكنة مع بطاقات فاتحة
- **الخط:** Cairo / Tajawal للعربية
- **التصميم:** Modern, Clean, Professional
- **الأنيميشن:** Smooth transitions مع Framer Motion

## 📝 ملاحظات

- البيانات الحالية هي **Mock Data** ويمكن استبدالها بـ API حقيقي لاحقاً
- SSE endpoints تعمل على إرسال تحديثات كل 3-5 ثوانٍ
- تأكد من تشغيل Backend قبل Frontend

## 📄 الترخيص

هذا المشروع مفتوح المصدر ومتاح للاستخدام الحر.

## 🤝 المساهمة

نرحب بجميع المساهمات! يرجى فتح Issue أو Pull Request.

---

**صُنع بـ ❤️ للمجتمع العربي**


# هيكل المشروع - Project Structure

## Frontend Structure

```
src/
├── components/              # المكونات القابلة لإعادة الاستخدام
│   ├── Navbar.tsx          # شريط التنقل الرئيسي
│   ├── ThemeToggle.tsx     # زر تبديل الوضع الداكن/الفاتح
│   ├── MatchCard.tsx       # بطاقة المباراة
│   ├── MatchHero.tsx       # بانر المباراة في صفحة التفاصيل
│   ├── MatchTabs.tsx       # تبويبات صفحة المباراة
│   ├── MatchContent.tsx    # محتوى المباراة (البث)
│   ├── MatchLineup.tsx     # التشكيلة
│   ├── MatchEvents.tsx     # أحداث المباراة
│   ├── MatchInfoCard.tsx   # بطاقة معلومات المباراة
│   ├── NewsCard.tsx        # بطاقة الخبر
│   └── Skeleton.tsx        # مكونات التحميل
│
├── pages/                  # الصفحات
│   ├── Home.tsx            # الصفحة الرئيسية (جدول المباريات)
│   ├── MatchDetails.tsx    # صفحة تفاصيل المباراة
│   ├── News.tsx            # صفحة الأخبار
│   └── NewsDetails.tsx     # صفحة تفاصيل الخبر
│
├── services/               # خدمات API
│   └── api.ts              # استدعاءات API و SSE
│
├── contexts/               # React Context
│   └── ThemeContext.tsx    # إدارة الوضع الداكن/الفاتح
│
├── types/                  # TypeScript Types
│   └── index.ts            # تعريفات الأنواع
│
├── lib/                    # Utilities
│   └── utils.ts            # دوال مساعدة
│
├── App.tsx                 # المكون الرئيسي
├── main.tsx                # نقطة الدخول
└── index.css               # الأنماط العامة
```

## Backend Structure

```
backend/
├── public/                 # نقطة الدخول (Document Root)
│   ├── index.php           # ملف الدخول الرئيسي
│   └── .htaccess           # إعدادات Apache
│
└── src/
    ├── controllers/        # Controllers
    │   ├── MatchController.php
    │   ├── NewsController.php
    │   └── StreamController.php
    │
    ├── services/           # Business Logic
    │   ├── MatchService.php
    │   └── NewsService.php
    │
    ├── models/             # Models
    │   └── Match.php
    │
    ├── data/               # Mock Data
    │   └── MockData.php
    │
    ├── Router.php          # Router بسيط
    └── config.php          # إعدادات
```

## تدفق البيانات (Data Flow)

### Frontend → Backend
1. المستخدم يفتح الصفحة
2. React Query يستدعي API endpoint
3. Backend يعيد JSON response
4. البيانات تُعرض في الواجهة

### Real-time Updates (SSE)
1. Frontend يفتح اتصال SSE
2. Backend يرسل تحديثات كل 3-5 ثوانٍ
3. Frontend يستقبل التحديثات ويحدث الواجهة

## إضافة API حقيقي

لإضافة API حقيقي بدلاً من Mock Data:

1. عدّل `backend/src/services/MatchService.php`
2. استبدل `MockData` بـ API calls حقيقية
3. أضف API keys في `backend/src/config.php`
4. استخدم cURL أو Guzzle للطلبات

## إضافة ميزات جديدة

### إضافة صفحة جديدة:
1. أنشئ ملف في `src/pages/`
2. أضف Route في `src/App.tsx`
3. أضف Controller في `backend/src/controllers/`
4. أضف Service في `backend/src/services/`

### إضافة مكون جديد:
1. أنشئ ملف في `src/components/`
2. استخدمه في الصفحات المطلوبة


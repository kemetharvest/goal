# Backend - YallaGoal

Backend PHP Native للمشروع.

## التثبيت والتشغيل

### باستخدام PHP Built-in Server

```bash
cd backend
php -S localhost:8000 -t public
```

### باستخدام Apache/Nginx

قم بإعداد السيرفر ليشير إلى مجلد `public` كـ Document Root.

## API Endpoints

### Matches
- `GET /api/matches?day=today|yesterday|tomorrow` - الحصول على قائمة المباريات
- `GET /api/matches/:id` - الحصول على تفاصيل مباراة

### News
- `GET /api/news` - الحصول على قائمة الأخبار
- `GET /api/news/:id` - الحصول على تفاصيل خبر

### Real-time Streaming (SSE)
- `GET /api/stream/matches` - بث تحديثات المباريات
- `GET /api/stream/matchEvents?id=:id` - بث أحداث مباراة معينة

## ملاحظات

- البيانات الحالية هي Mock Data ويمكن استبدالها بـ API حقيقي لاحقاً
- SSE endpoints تعمل على إرسال تحديثات كل 3-5 ثوانٍ
- تأكد من تفعيل CORS في الإنتاج


# العلبة الأنيقة — موقع المطبعة

موقع ثابت (HTML/CSS/JS) بدون أي بناء: افتح `index.html` أو انشره على Cloudflare Pages مباشرة.

- `img/p/` صور المنتجات (Unsplash — رخصة مجانية للاستخدام التجاري)
- `tex/` خامات النماذج ثلاثية الأبعاد
- `js/` مكتبة three.js r128

## البنية
- `index.html` + الأصول: الموقع العام (Worker مع Static Assets).
- `src/worker.js`: واجهة `/api/*` (بيانات الموقع، استقبال الطلبات، الصور، الإحصائيات).
- `admin/`: لوحة التحكم (Worker منفصل محمي بـ Cloudflare Access).
- `schema.sql`: جداول قاعدة البيانات D1.

الأسرار (تُضبط من إعدادات الـ Worker، لا تُحفظ في المستودع): `TURNSTILE_SECRET`، `RESEND_KEY`، و`MAIL_FROM` اختياري.

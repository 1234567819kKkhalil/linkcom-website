# Linkcom — Corporate Website

موقع شركة **لينكوم** — React 19 + TypeScript + Vite، مبني بمعمارية **Clean Architecture**، ثنائي اللغة (عربي RTL / English LTR)، وجاهز للنشر على **Vercel**.

---

## 🚀 التشغيل

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # بناء نسخة الإنتاج في dist/
npm run preview    # معاينة نسخة الإنتاج
npm run typecheck  # فحص TypeScript
```

> يتطلب Node.js 18.18 أو أحدث.

## ☁️ النشر على Vercel

**الطريقة 1 — من الطرفية (الأسرع):**

```bash
npm i -g vercel
vercel          # أول مرة: سجّل الدخول واختر الإعدادات الافتراضية
vercel --prod   # نشر نسخة الإنتاج
```

**الطريقة 2 — عبر GitHub:**
ارفع المشروع على GitHub → من [vercel.com/new](https://vercel.com/new) اختر الـ repo → Deploy.
Vercel يتعرّف على Vite تلقائيًا، والإعدادات موجودة في `vercel.json`.

---

## 🏛️ المعمارية (Clean Architecture)

```
src/
├── core/                  ← الطبقة الأعمق: منطق العمل فقط، بدون React
│   ├── entities/          أنواع الدومين (Service, SiteContent, ContactRequest…)
│   ├── ports/             الواجهات (ContentRepository, ContactGateway, PreferenceStore)
│   └── validation/        قواعد العمل (التحقق من نموذج التواصل)
│
├── application/           ← حالات الاستخدام (Use Cases)
│   └── useCases/          submitContactRequest: تحقق ← إرسال عبر الـ gateway
│
├── infrastructure/        ← التنفيذ الفعلي للواجهات
│   ├── content/           المحتوى: ar.ts · en.ts · company.ts
│   ├── repositories/      StaticContentRepository
│   ├── gateways/          WhatsAppContactGateway
│   └── storage/           LocalPreferenceStore (حفظ اللغة)
│
├── presentation/          ← واجهة المستخدم (React)
│   ├── providers/         DependenciesProvider · LocaleProvider
│   ├── components/ui/     Button · Icon · Logo · Reveal · Section · SpotlightCard
│   ├── sections/          Header · Hero · TechMarquee · About · Services · Process
│   │                      Sectors · WhyUs · CtaBand · Contact · Footer · FloatingActions
│   ├── hooks/             useInView · useScroll · useCountUp
│   ├── state/             serviceIntent (ربط بطاقة الخدمة بنموذج التواصل)
│   ├── pages/             HomePage
│   └── styles/            tokens.css (ألوان الهوية) · global.css
│
└── app/                   ← نقطة التجميع
    ├── di/container.ts    Composition Root — المكان الوحيد الذي يعرف التنفيذات الفعلية
    ├── AppProviders.tsx
    └── App.tsx
```

**قاعدة الاعتماد:** `presentation → application → core ← infrastructure`
الطبقة `core` لا تعرف أي شيء عن React أو المتصفح. لتغيير مصدر المحتوى (CMS / API) أو طريقة استقبال الطلبات (Email / Backend)
يكفي كتابة class جديد يطبّق الواجهة في `core/ports` وتبديله في `app/di/container.ts` — بدون لمس أي مكوّن.

---

## ✏️ تعديل المحتوى

| ماذا تريد أن تغيّر؟ | الملف |
| --- | --- |
| رقم الهاتف، واتساب، الإيميل، العنوان، روابط السوشيال | `src/infrastructure/content/company.ts` |
| النصوص العربية | `src/infrastructure/content/ar.ts` |
| النصوص الإنجليزية | `src/infrastructure/content/en.ts` |
| الألوان والخطوط والمسافات | `src/presentation/styles/tokens.css` |
| الشعارات والأيقونات | `public/brand/` |

## ✨ المزايا

- تصميم داكن فاخر مستوحى من ألوان الشعار (Mint → Teal → Navy)
- عربي/إنجليزي مع تبديل فوري وحفظ اختيار الزائر، و RTL/LTR كامل
- متجاوب بالكامل (موبايل، تابلت، ديسكتوب) مع قائمة جوال
- حركات دخول عند التمرير، عدّادات متحركة، بطاقات بإضاءة تتبع المؤشر، شريط تقدّم للتمرير
- نموذج تواصل مع تحقق، يرسل الطلب مباشرة إلى واتساب الشركة
- يحترم `prefers-reduced-motion`، روابط تخطٍّ وتسميات ARIA
- SEO: وصف، Open Graph، صورة مشاركة، favicon
- بدون مكتبات خارجية في وقت التشغيل غير React

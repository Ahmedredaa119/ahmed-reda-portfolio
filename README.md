<div dir="rtl">

# معرض أعمال أحمد رضا

موقع بلغتين (إنجليزي وعربي RTL) ووضعين (داكن وفاتح)، مبني بـ Next.js وTypeScript وCSS عادي.

## التشغيل

</div>

```bash
npm install
npm run dev
```

<div dir="rtl">

وافتح `http://localhost:3000`.

## عاوز أعدّل إيه؟ أروح فين؟

| عاوز تغيّر | الملف |
|---|---|
| الاسم، النبذة، الإيميل، حالة التوفّر، اللغات | `src/content/profile.ts` |
| المشاريع الكبيرة (دراسات الحالة) | `src/content/work.ts` |
| مشاريع التعلّم | `src/content/practice.ts` |
| الشهادات | `src/content/certificates.ts` |
| المهارات | `src/content/skills.ts` |
| التدريب والتعليم والخبرات | `src/content/timeline.ts` |
| نصوص الأزرار والعناوين | `src/content/ui.ts` |
| الألوان والخط | أول `src/app/globals.css` |
| ملف الـ CV | استبدل `public/Ahmed-Reda-CV.pdf` بنفس الاسم |

كل نص له نسختين: `en` و`ar`.

## إضافة شهادة

1. حط `my-course.webp` و`my-course.pdf` في `public/certificates`.
2. زوّد السطور دي في `certificates.ts` (العرض والارتفاع هما مقاس الصورة):

</div>

```ts
{ id: "my-course", group: "course", width: 1400, height: 990,
  title: { en: "Course name", ar: "اسم الدورة" },
  issuer: { en: "Issuer", ar: "الجهة" },
  date: { en: "January 2027", ar: "يناير 2027" } },
```

<div dir="rtl">

## إضافة مشروع كبير

1. اعمل فولدر للصور في `public/work/اسم-المشروع`.
2. انسخ أي مشروع كامل من `work.ts` وغيّر بياناته. الـ `slug` هو اسم الصفحة في اللينك.
3. الحالة (`status`) واحدة من: `live` منشور، `design` تصميم، `progress` تحت التنفيذ، `academic` دراسي.

الصفحة واللينك والـ sitemap بيتعملوا لوحدهم، والترتيب في الملف هو الترتيب في الموقع.

## قبل ما ترفع أي تعديل

</div>

```bash
npm run check
npm run lint
npm run build
```

<div dir="rtl">

`npm run check` بيقولك لو صورة ناقصة أو نص مش مترجم.

## النشر والتحديث

الموقع مربوط بـ GitHub وVercel. أي تعديل ترفعه على فرع `main` بيتنشر لوحده خلال دقيقة أو اتنين، من غير ما تفتح Vercel.

خطوات أي تعديل:

1. عدّل الملف اللي عاوزه (شوف الجدول فوق).
2. جرّب على جهازك بـ `npm run dev`.
3. شغّل الأوامر اللي في "قبل ما ترفع أي تعديل".
4. ارفع التعديل:

</div>

```bash
git add .
git commit -m "وصف قصير للتعديل"
git push
```

<div dir="rtl">

لو التعديل كبير وعاوز تشوفه قبل ما يوصل للموقع الأساسي، اعمل فرع جديد (`git checkout -b اسم-الفرع`) وارفعه. Vercel هيديك لينك معاينة منفصل، ولما يعجبك ادمجه في `main`.

- **قسم GitHub في الموقع** بيتحدّث لوحده كل 6 ساعات من حسابك، مش محتاج تعمل حاجة.
- **لو اشتريت دومين:** ضيفه من إعدادات المشروع في Vercel (Domains)، وضيف متغير `NEXT_PUBLIC_SITE_URL` بقيمة الدومين (مثال: `https://ahmedreda.dev`) علشان الـ SEO وصورة المشاركة يشتغلوا صح.
- **لو حاجة باظت بعد تعديل:** من Vercel ← Deployments اختار النسخة اللي قبلها واعمل Promote، والموقع يرجع زي ما كان فورًا.

</div>

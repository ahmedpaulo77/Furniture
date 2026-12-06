# دار — موقع أثاث (React + Vite)

موقع متعدد الصفحات لمعرض أثاث، عربي RTL، بأسعار تتغيّر لحظيًا حسب المقاس والقماش، وطلب مباشر على واتساب.

**فرونت-إند فقط** — يشتغل على GitHub Pages من غير أي سيرفر.

---

## تشغيل

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # فحص TypeScript + بناء → dist/
npm run preview    # معاينة البناء
```

## الصفحات

| المسار | الصفحة |
|---|---|
| `#/` | الرئيسية |
| `#/collection` | المعرض + فلترة (كنب / فوتيهات / طاولات) |
| `#/product/:slug` | صفحة القطعة + الكونفيجوريتور |
| `#/materials` | الأقمشة والتشطيبات |
| `#/about` | الورشة |
| `#/contact` | تواصل + الأسئلة الشائعة |

الروابط بالـ hash (`HashRouter`) عشان الصفحات تشتغل على GitHub Pages من غير أي إعداد سيرفر.

---

## تعديل المحتوى

كل حاجة في ملف واحد: `src/content/catalog.ts`

- **البراند والرقم:** `brand.phone` (بصيغة دولية بدون `+`).
- **الأقمشة:** `fabrics` — الاسم، اللون `hex`، ومعامل السعر `multiplier`.
- **القطع:** `products` — الاسم، `slug`، السعر الأساسي `base`، سعر المتر `ratePerMeter`، المقاسات، ومجموعات الاختيار.
- **الأسئلة الشائعة:** `faqs`.

## الصور

الصور في `public/images/products/` باسم الـ slug:

```
sanad.jpg   rukn.jpg   tay.jpg
mufrad.jpg  sath.jpg   lammah.jpg
```

- لتغيير صورة قطعة: استبدل الملف بنفس الاسم (يفضّل 1280×960 أو نسبة 4:3، أقل من 300KB).
- لإضافة صورة لقطعة جديدة بنفس الـ slug، أضف الاسم في `slugsWithPhoto` داخل `src/lib/assets.ts`.
- **صور الديمو الحالية مولّدة بالذكاء الاصطناعي** على خلفية استوديو. للعميل الحقيقي، استبدلها بصور كتالوجه بنفس الأسماء والأبعاد.
- لو القماش اتغيّر: السعر بيتغيّر فورًا، والصورة بتبيّن اللون الأساسي (كتان)، ومخطط الأبعاد بيتغيّر بالكامل مع اللون والمقاس. لتوفير صورة لكل قماش، ضيفها باسم `sanad-chenille.jpg` واربطها في `assets.ts`.

---

## النشر على GitHub Pages

الريبو: `github.com/ahmedpaulo77/Furniture`

```bash
git init
git add .
git commit -m "dar furniture site"
git branch -M main
git remote add origin https://github.com/ahmedpaulo77/Furniture.git
git push -u origin main
```

بعد الـ push: **Settings → Pages → Source: GitHub Actions**. الـ workflow في `.github/workflows/deploy.yml` هيبني ويرفع لوحده، والموقع يبقى على:
`https://ahmedpaulo77.github.io/Furniture/`

> `base: './'` في `vite.config.ts` بتخلي كل المسارات نسبية، فمش محتاج تعدّل أي حاجة في الإعدادات.

---

## ملاحظات

- الخطوط من Google Fonts (Almarai + IBM Plex Sans Arabic) — محتاجة إنترنت عند الزائر.
- البيانات والأسعار في الكود، مفيش باك-إند. لو عايز لوحة إدارة بعدين: Firebase (Firestore + Auth) والفرونت يفضل على Pages.

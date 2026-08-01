# דף נחיתה למעצבת גרפית

דף נחיתה בעברית (RTL) למעצבת גרפית עצמאית — עיצוב כהה עם רקע aurora, גרדיאנטים
ואפקטי זוהר, קופי ממוקד המרה וטופס יצירת קשר מלא.

בנוי כ-React + TypeScript + Tailwind + shadcn/ui, בקונבנציות של
[Lovable](https://lovable.dev), ומוכן להעלאה כפרויקט חדש.

> השם, פרטי הקשר, המחירים והפרויקטים בתיק העבודות הם **placeholder** להחלפה.

---

## מבנה

```
preview/noa-lavi-landing.html   תצוגה מקדימה עצמאית — נפתחת בדפדפן, ללא build
lovable/                        הקוד שנדחף ל-Lovable
  index.html                    lang="he" dir="rtl" + meta/OG
  tailwind.config.ts            מיפוי טוקנים + keyframes
  src/index.css                 טוקני HSL, אנימציות, מחלקות עזר
  src/lib/site.ts               כל הקופי והתוכן במקום אחד
  src/pages/Index.tsx           הרכבת הדף
  src/components/landing/       15 קומפוננטות
LOVABLE_PROMPT.md               הוראות העלאה + prompt מוכן להדבקה
```

`lovable/` הוא **קטע** מפרויקט Vite, לא פרויקט שלם — אין בו `package.json`,
`src/main.tsx` או `src/components/ui/`. הוא נועד להשתלב בפרויקט Lovable קיים או
חדש, שכבר מספק את כל אלה. ראו [LOVABLE_PROMPT.md](LOVABLE_PROMPT.md).

## תצוגה מקדימה

```bash
start preview/noa-lavi-landing.html
```

קובץ אחד, ללא תלויות וללא build. זהה ויזואלית לקומפוננטות ה-React.

## סקשנים

ניווט דביק · Hero · רצועת לקוחות · נקודות כאב · שירותים · תיק עבודות (bento) ·
תהליך עבודה · המלצות · חבילות ומחירים · שאלות נפוצות · טופס יצירת קשר · פוטר

## אפקטים

CSS ו-JS בלבד, ללא ספריות אנימציה. הכל עטוף ב-`prefers-reduced-motion`:

- רקע aurora נע (שלושה כתמי גרדיאנט מטושטשים) + רשת + טקסטורת רעש
- הילת אור שעוקבת אחרי הסמן ב-Hero
- כותרת בגרדיאנט זורם
- חשיפה בגלילה עם stagger (`IntersectionObserver`)
- זוהר שעוקב אחרי הסמן בתוך כרטיסים + מסגרות גרדיאנט
- מרקיז לקוחות, פס התקדמות גלילה, כפתורים מגנטיים, מונים מטפסים

## טופס יצירת קשר

`react-hook-form` + `zod` + רכיבי `Form` של shadcn. שבעה שדות, הודעות שגיאה
בעברית, מצבי `idle / submitting / success / error` ו-toast דרך `sonner`.

**כרגע UI בלבד.** לחיבור backend יש להחליף פונקציה אחת:

```ts
// lovable/src/components/landing/Contact.tsx
async function submitLead(values: ContactFormValues): Promise<void>
```

Supabase, Formspree או webhook — זה הקובץ היחיד שצריך לגעת בו.

## התאמה אישית

| מה | איפה |
|---|---|
| שם, מייל, טלפון, וואטסאפ, סושיאל | `lovable/src/lib/site.ts` → `brand`, `contactDetails` |
| כל הקופי (כותרות, שירותים, חבילות, FAQ) | `lovable/src/lib/site.ts` |
| צבעי המותג | `lovable/src/index.css` → `--brand-violet`, `--brand-fuchsia`, `--brand-cyan`, `--glow` |
| תמונות תיק העבודות | `lovable/src/components/landing/Portfolio.tsx` — יש הערה עם הקוד להחלפת `ProjectArt` ב-`img` |
| תמונת שיתוף לרשתות | `public/og.jpg` (1200×630) |

## נגישות ורספונסיביות

נבדק ב-375 / 430 / 768 / 1280 / 1920 ובמסך נמוך (800×500): ללא גלילה אופקית,
ללא אלמנטים מעוותים. אלמנטים מבניים נוזליים (`%`, `fr`, `clamp()`), אלמנטי תוכן
שומרים על יחס גובה-רוחב. טיפוגרפיה נוזלית, HTML סמנטי, `focus-visible` גלוי,
תוויות אמיתיות ו-`aria-invalid` בטופס.

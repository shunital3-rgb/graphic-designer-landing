# העלאה ל-Lovable — הוראות + prompt מוכן

הכל נבנה מקומית ובקונבנציות של Lovable, כדי שהסוכן **ישלב** את הקבצים ולא יבנה
מחדש. זה חוסך קרדיטים ומבטיח שהתוצאה תיראה בדיוק כמו התצוגה המקדימה.

> **הערה:** אין MCP של Lovable מחובר לסשן הזה, ולכן הדחיפה נעשית ידנית — בשתי
> דקות, בשתי דרכים אפשריות (למטה).

---

## מה יש בתיקייה

```
preview/noa-lavi-landing.html      ← תצוגה מקדימה. פותחים בדפדפן, לא מעלים ל-Lovable
lovable/index.html                 ← lang="he" dir="rtl" + meta/OG
lovable/tailwind.config.ts         ← מיפוי טוקנים + keyframes (aurora, marquee, shimmer…)
lovable/src/index.css              ← טוקני HSL, אנימציות, מחלקות עזר
lovable/src/lib/site.ts            ← כל הקופי והתוכן במקום אחד
lovable/src/pages/Index.tsx        ← הרכבת הדף
lovable/src/components/landing/    ← 15 קומפוננטות
```

---

## דרך א׳ — פרויקט חדש דרך הצ׳אט (הכי פשוט)

1. פותחים פרויקט חדש ב-Lovable (**classic / Vite SPA** — ברירת המחדל).
2. גוררים לצ׳אט את כל הקבצים מתוך `lovable/` (או מדביקים אותם אחד-אחד).
3. מדביקים את ה-prompt שלמטה.

## דרך ב׳ — GitHub sync

אם הפרויקט מסונכרן לריפו: מעתיקים את `lovable/` לשורש הריפו (הנתיבים כבר
תואמים), דוחפים, ו-Lovable מושך את השינוי. אחר כך מדביקים את ה-prompt כדי
שהסוכן ישלים את החיווט (ראוטר, התקנת חסרים).

---

## ה-prompt להדבקה

```
צרף/י את הקבצים מתוך התיקייה lovable/ ושלב אותם בפרויקט. אל תבנה מחדש —
הקומפוננטות כבר כתובות בקונבנציות של Lovable. תפקידך אינטגרציה בלבד.

מה לעשות:
1. החלף את src/index.css ואת tailwind.config.ts בקבצים המצורפים (מערכת טוקנים
   כהה חדשה + keyframes: aurora-a/b/c, shimmer, marquee, bob, pulse-ring).
2. העתק את src/lib/site.ts ואת כל הקבצים מ-src/components/landing/.
3. הצב את src/pages/Index.tsx כעמוד הבית וחבר אותו לראוטר (React Router,
   מסלול "/"). מחק את דף הפתיחה הקודם אם קיים.
4. עדכן את index.html: lang="he", dir="rtl", כותרת, meta description ותגי OG
   לפי הקובץ המצורף.
5. ודא ש-<html> נושא class="dark" (הדף מעוצב כהה בקבע).
6. ודא שהחבילות האלה מותקנות: react-hook-form, zod, @hookform/resolvers,
   lucide-react, sonner, tailwindcss-animate. ושרכיבי shadcn/ui הבאים קיימים
   ב-src/components/ui: button, input, textarea, select, checkbox, accordion,
   badge, form, sheet, sonner. אם חסר — הוסף בדרך הרגילה של shadcn.
7. ודא ש-<Toaster /> של sonner מרונדר באפליקציה (App.tsx).

כללי עבודה שחובה לשמור:
- אפס צבעים קשיחים. כל צבע דרך הטוקנים ב-index.css (--background, --foreground,
  --primary, --accent, --border, --brand-violet, --brand-fuchsia, --brand-cyan,
  --glow) והמיפוי ב-tailwind.config.ts.
- shadcn/ui לרכיבי הבסיס, alias @/ בכל ייבוא, lucide-react לאייקונים,
  cn() מ-@/lib/utils להרכבת מחלקות.
- RTL: להשתמש ב-utilities לוגיות (ps/pe/ms/me/start/end) ולא ב-pl/pr/ml/mr.
- הפונט Heebo נטען כ-@import בראש index.css וממופה ל-font-sans. אל תסיר.
- רספונסיביות: הדף ממלא את כל הוויופורט (min-h-[100dvh], בלי גלילה אופקית).
  אלמנטים מבניים (סקשנים, גרידים, רקע ה-aurora) נוזליים — %, fr, clamp().
  אלמנטי תוכן (SVG של הפורטפוליו, הלוגו, אווטארים) שומרים על יחס גובה-רוחב
  ואסור שיימתחו. Breakpoints משמשים לסידור מחדש בלבד.
- כל האנימציות עטופות ב-prefers-reduced-motion — אל תסיר את הבלוק הזה מ-index.css.

טופס יצירת הקשר:
- כרגע UI בלבד. יש פונקציה אחת בשם submitLead ב-
  src/components/landing/Contact.tsx שמדמה שליחה. אל תחליף אותה ואל תוסיף
  backend, אלא אם אבקש במפורש.
```

---

## אחרי ההעלאה — מה להחליף

| מה | איפה |
|---|---|
| שם המעצבת, מייל, טלפון, וואטסאפ, סושיאל | `src/lib/site.ts` → `brand` ו-`contactDetails` |
| כל הקופי (כותרות, שירותים, חבילות, FAQ) | `src/lib/site.ts` |
| תמונות הפורטפוליו | `src/components/landing/Portfolio.tsx` — יש שם הערה עם הקוד להחלפת `<ProjectArt>` ב-`<img>`. התמונות ל-`public/work/` |
| תמונת שיתוף לרשתות | `public/og.jpg` (1200×630) |
| חיבור הטופס ל-backend | `submitLead` ב-`src/components/landing/Contact.tsx` — הפונקציה היחידה שצריך לגעת בה |

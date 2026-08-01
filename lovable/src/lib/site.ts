/**
 * כל התוכן והקופי של דף הנחיתה במקום אחד.
 * להחלפת שם המעצבת / פרטי הקשר — לערוך כאן בלבד, הקומפוננטות רק מרנדרות.
 */

export type Service = {
  id: string;
  icon: "sparkles" | "monitor" | "instagram" | "package";
  title: string;
  tagline: string;
  bullets: string[];
};

export type Project = {
  id: string;
  name: string;
  category: string;
  year: string;
  /** שמות משתני ה-CSS לגרדיאנט ה-placeholder — טוקנים, לא צבעים קשיחים */
  from: string;
  to: string;
};

export type Step = {
  id: string;
  label: string;
  title: string;
  body: string;
};

export type Testimonial = {
  id: string;
  quote: string;
  name: string;
  role: string;
};

export type Package = {
  id: string;
  name: string;
  price: string;
  cadence: string;
  pitch: string;
  features: string[];
  featured: boolean;
};

export type FaqItem = {
  id: string;
  question: string;
  answer: string;
};

export const site = {
  brand: {
    name: "נועה לביא",
    latin: "NOA LAVI",
    monogram: "NL",
    role: "מעצבת גרפית ואסטרטגית מותג",
    location: "תל אביב · ומרחוק, מכל מקום",
  },

  contactDetails: {
    email: "hello@noalavi.studio",
    phoneDisplay: "054-000-0000",
    phoneHref: "+972540000000",
    whatsapp: "972540000000",
    instagram: "noalavi.studio",
    instagramUrl: "https://instagram.com",
    linkedinUrl: "https://linkedin.com",
    behanceUrl: "https://behance.net",
    responseTime: "מגיבה תוך יום עסקים אחד",
  },

  nav: [
    { id: "services", label: "שירותים" },
    { id: "work", label: "עבודות" },
    { id: "process", label: "תהליך" },
    { id: "packages", label: "חבילות" },
    { id: "faq", label: "שאלות" },
  ],

  hero: {
    eyebrow: "עיצוב גרפי ומיתוג",
    titleTop: "המותג שלך שווה",
    titleAccent: "הרבה יותר",
    titleBottom: "ממה שהוא נראה",
    subtitle:
      "אני בונה שפה חזותית שגורמת ללקוחות שלך להבין תוך שלוש שניות למה אתם הבחירה הנכונה — ולהיות מוכנים לשלם על זה יותר.",
    primaryCta: "בואו נדבר על המותג שלכם",
    secondaryCta: "לצפייה בעבודות",
    scrollHint: "גללו למטה",
  },

  stats: [
    { id: "brands", value: 120, suffix: "+", label: "מותגים שעוצבו" },
    { id: "years", value: 9, suffix: "", label: "שנים בתחום" },
    { id: "return", value: 96, suffix: "%", label: "לקוחות שחוזרים" },
    { id: "hours", value: 24, suffix: "ש׳", label: "זמן תגובה" },
  ],

  clients: [
    "ALMENDA",
    "FOLD",
    "רוזטה",
    "Nova Health",
    "כרמל 12",
    "MONO",
    "Tidal",
    "בית קפה שדרות",
  ],

  pain: {
    eyebrow: "נשמע מוכר?",
    title: "רוב העסקים לא סובלים מבעיית עיצוב. הם סובלים מבעיית עקביות.",
    items: [
      {
        id: "consistency",
        problem: "האתר, המצגת והאינסטגרם נראים כאילו שלושה אנשים שונים עיצבו אותם.",
        answer: "שפה חזותית אחת, מתועדת ב-Brand Book, שקשה לסטות ממנה בטעות.",
      },
      {
        id: "pricing",
        problem: "אתם מסבירים ללקוח למה אתם יקרים יותר, במקום שזה יהיה מובן מאליו.",
        answer: "עיצוב שמתמחר אתכם למעלה עוד לפני שפתחתם את הפה.",
      },
      {
        id: "time",
        problem: "כל פוסט, כל מודעה, כל מצגת — פרויקט מחדש שגוזל שעות.",
        answer: "ערכת תבניות שהצוות שלכם ממלא לבד, ותמיד יוצא במותג.",
      },
    ],
  },

  services: {
    eyebrow: "מה אני עושה",
    title: "ארבע דרכים שבהן המותג שלכם מפסיק להתנצל",
    subtitle:
      "אפשר לקחת הכל, אפשר לקחת חתיכה אחת. בכל מקרה זה מתחיל באסטרטגיה ונגמר בקבצים שאתם באמת יודעים להשתמש בהם.",
    items: [
      {
        id: "branding",
        icon: "sparkles",
        title: "מיתוג ושפה חזותית",
        tagline: "לוגו זה 10% מהעבודה. השאר זה מה שגורם לו לעבוד.",
        bullets: [
          "מחקר שוק ואסטרטגיית מותג",
          "לוגו, מערכת סימנים ווריאציות",
          "פלטה, טיפוגרפיה ו-Brand Book מלא",
        ],
      },
      {
        id: "digital",
        icon: "monitor",
        title: "עיצוב דיגיטלי",
        tagline: "אתר שנראה יקר, ומוכר בשקט בזמן שאתם ישנים.",
        bullets: [
          "אתרי תדמית, דפי נחיתה ואפליקציות",
          "Design System מסודר ב-Figma",
          "מסירה מוכנה למפתחים, ל-Webflow או ל-Lovable",
        ],
      },
      {
        id: "social",
        icon: "instagram",
        title: "סושיאל ותוכן",
        tagline: "להפסיק להמציא את הגלגל בכל פוסט מחדש.",
        bullets: [
          "ערכת תבניות ב-Figma או ב-Canva",
          "קריאייטיב לקמפיינים ומודעות",
          "מדריך שימוש קצר שהצוות באמת קורא",
        ],
      },
      {
        id: "print",
        icon: "package",
        title: "דפוס ואריזה",
        tagline: "הרגע שבו המותג נכנס פיזית ליד של הלקוח.",
        bullets: [
          "אריזות, תוויות ומדבקות",
          "קטלוגים, ברושורים וכרטיסי ביקור",
          "ליווי צמוד מול בית הדפוס עד הגרסה הסופית",
        ],
      },
    ] satisfies Service[],
  },

  work: {
    eyebrow: "עבודות נבחרות",
    title: "פרויקטים שאני עדיין גאה בהם",
    subtitle: "מבחר קטן מתוך העבודות. תיק העבודות המלא נשלח בשיחת ההיכרות.",
    projects: [
      {
        id: "almenda",
        name: "ALMENDA",
        category: "מיתוג מלא · קוסמטיקה טבעית",
        year: "2025",
        from: "--brand-violet",
        to: "--brand-fuchsia",
      },
      {
        id: "fold",
        name: "FOLD",
        category: "אתר ומערכת עיצוב · SaaS",
        year: "2025",
        from: "--brand-cyan",
        to: "--brand-violet",
      },
      {
        id: "rosetta",
        name: "רוזטה",
        category: "אריזה ותוויות · יין בוטיק",
        year: "2024",
        from: "--brand-fuchsia",
        to: "--brand-violet",
      },
      {
        id: "mono",
        name: "MONO",
        category: "זהות חזותית · אדריכלות",
        year: "2024",
        from: "--brand-violet",
        to: "--brand-cyan",
      },
      {
        id: "carmel",
        name: "כרמל 12",
        category: "תפריט ומיתוג · מסעדה",
        year: "2024",
        from: "--brand-fuchsia",
        to: "--brand-cyan",
      },
      {
        id: "nova",
        name: "Nova Health",
        category: "אפליקציה · בריאות דיגיטלית",
        year: "2023",
        from: "--brand-cyan",
        to: "--brand-fuchsia",
      },
    ] satisfies Project[],
  },

  process: {
    eyebrow: "איך זה עובד",
    title: "ארבעה שלבים, אפס הפתעות",
    subtitle: "אתם יודעים בכל רגע איפה הפרויקט עומד, מה השלב הבא ומתי הוא נגמר.",
    steps: [
      {
        id: "call",
        label: "שלב 01",
        title: "שיחת היכרות · 30 דקות",
        body: "בלי מצגת מכירה. אני שואלת, אתם מספרים, ובסוף השיחה יש לכם תמונה ברורה — גם אם התשובה היא שאנחנו לא מתאימים.",
      },
      {
        id: "strategy",
        label: "שלב 02",
        title: "אסטרטגיה ומיפוי",
        body: "לפני שנוגעים בפיקסל אחד: מי הקהל, מול מי אתם מתחרים, ואיך בדיוק אתם רוצים שירגישו כשהם רואים אתכם.",
      },
      {
        id: "design",
        label: "שלב 03",
        title: "עיצוב וזיקוק",
        body: "שני כיוונים, לא שבעה. בוחרים אחד ומזקקים אותו עד הסוף — כי בחירה מתוך שבעה כיוונים היא לא בחירה, היא בלבול.",
      },
      {
        id: "delivery",
        label: "שלב 04",
        title: "מסירה וליווי",
        body: "כל קבצי המקור, Brand Book, ושלושה חודשי ליווי בלי תשלום — כדי שמה שעיצבנו באמת ייושם ולא יישאר בתיקייה.",
      },
    ] satisfies Step[],
  },

  testimonials: {
    eyebrow: "מה אומרים",
    title: "התוצאה, לא המחמאה",
    items: [
      {
        id: "michal",
        quote:
          "העלינו מחירים ב-30% חודש אחרי ההשקה מחדש. אף לקוח לא שאל למה. זה כל מה שצריך לדעת.",
        name: "מיכל ברקת",
        role: "מייסדת · ALMENDA",
      },
      {
        id: "yonatan",
        quote:
          "בפעם הראשונה הצוות שלנו מוציא חומרים בלי לשאול אותי שאלה אחת. ה-Brand Book פשוט עובד.",
        name: "יונתן שגב",
        role: "סמנכ״ל שיווק · FOLD",
      },
      {
        id: "dana",
        quote:
          "היא הבינה את העסק שלי טוב יותר ממני תוך שיחה אחת, ואז ציירה בדיוק את זה.",
        name: "דנה אלוני",
        role: "בעלים · כרמל 12",
      },
    ] satisfies Testimonial[],
  },

  packages: {
    eyebrow: "חבילות",
    title: "מחיר ברור מראש, בלי הפתעות באמצע",
    subtitle:
      "כל הצעת מחיר סגורה ומפורטת נשלחת אחרי שיחת ההיכרות. המספרים כאן הם נקודת הפתיחה.",
    items: [
      {
        id: "refresh",
        name: "ריענון מותג",
        price: "6,500",
        cadence: "החל מ-₪",
        pitch: "יש לכם מותג, הוא פשוט התיישן. משאירים את הנכסים שעובדים ומחליפים את מה שלא.",
        features: [
          "ביקורת מותג ואבחון",
          "רענון לוגו, פלטה וטיפוגרפיה",
          "ערכת תבניות לסושיאל",
          "מדריך שימוש מקוצר",
        ],
        featured: false,
      },
      {
        id: "full",
        name: "מותג חדש",
        price: "12,000",
        cadence: "החל מ-₪",
        pitch: "הכל מאפס — מהאסטרטגיה ועד הקובץ האחרון. החבילה שרוב הלקוחות בוחרים.",
        features: [
          "מחקר ואסטרטגיית מותג",
          "לוגו ומערכת סימנים מלאה",
          "Brand Book מלא",
          "עיצוב דף נחיתה או אתר תדמית",
          "3 חודשי ליווי ללא עלות",
        ],
        featured: true,
      },
      {
        id: "retainer",
        name: "ריטיינר חודשי",
        price: "3,200",
        cadence: "לחודש, החל מ-₪",
        pitch: "מעצבת קבועה בלי עלות של משרה. כמות שעות קבועה שאתם מנתבים לאן שצריך.",
        features: [
          "מכסת שעות חודשית קבועה",
          "עדיפות בלוח הזמנים",
          "סושיאל, מודעות ומצגות",
          "שיחת סנכרון דו-שבועית",
        ],
        featured: false,
      },
    ] satisfies Package[],
  },

  faq: {
    eyebrow: "לפני שתשאלו",
    title: "השאלות שכולם שואלים בשיחה הראשונה",
    items: [
      {
        id: "price",
        question: "כמה זה בעצם עולה?",
        answer:
          "ריענון מותג מתחיל ב-₪6,500, מיתוג מלא ב-₪12,000, וריטיינר חודשי ב-₪3,200. המחיר הסופי נגזר מהיקף הנכסים ולוח הזמנים, ואני שולחת הצעת מחיר סגורה ומפורטת אחרי שיחת ההיכרות. אין תוספות באמצע הדרך.",
      },
      {
        id: "time",
        question: "כמה זמן זה לוקח?",
        answer:
          "מיתוג מלא: ארבעה עד שישה שבועות. ריענון: שניים עד שלושה. אתר או דף נחיתה: שלושה עד חמישה. אתם מקבלים לוח זמנים כתוב בתחילת הפרויקט ועדכון בכל סיום שלב.",
      },
      {
        id: "revisions",
        question: "כמה סבבי תיקונים כלולים?",
        answer:
          "שלושה סבבים בכל שלב — וזה כמעט תמיד יותר ממה שצריך, כי אנחנו מיישרים ציפיות באסטרטגיה ולא בעיצוב. אם בכל זאת צריך יותר, נדבר על זה. לא נריב על זה.",
      },
      {
        id: "ownership",
        question: "הקבצים באמת שייכים לי?",
        answer:
          "לגמרי. בסיום אתם מקבלים את כל קבצי המקור הפתוחים, את רישיונות הפונטים ואת מלוא זכויות השימוש המסחריות. אתם לא תלויים בי כדי לעשות שינוי קטן בעוד שנתיים.",
      },
      {
        id: "remote",
        question: "אפשר לעבוד מרחוק?",
        answer:
          "רוב הלקוחות שלי מעולם לא פגשו אותי פנים מול פנים. זום, Figma ותיקייה משותפת — זה כל מה שצריך. אני עובדת עם עסקים בכל הארץ וגם בחו״ל.",
      },
    ] satisfies FaqItem[],
  },

  contact: {
    eyebrow: "יצירת קשר",
    title: "בואו נבדוק אם אנחנו מתאימים",
    subtitle:
      "שיחת היכרות של 30 דקות, ללא עלות וללא מצגת מכירה. בסוף השיחה יהיה לכם כיוון ברור לגבי המותג — גם אם בסוף לא נעבוד יחד.",
    projectTypes: [
      "מיתוג מלא",
      "ריענון מותג",
      "אתר או דף נחיתה",
      "סושיאל ותוכן",
      "אריזה ודפוס",
      "עוד לא בטוח/ה",
    ],
    budgets: [
      "עד ₪5,000",
      "₪5,000 – ₪15,000",
      "₪15,000 – ₪35,000",
      "מעל ₪35,000",
      "עוד לא יודע/ת",
    ],
    submitLabel: "שליחת פנייה",
    submittingLabel: "שולחת…",
    successTitle: "הפנייה נשלחה. תודה!",
    successBody:
      "קיבלתי את הפרטים ואחזור אליכם תוך יום עסקים אחד עם כמה שאלות ראשונות ותיאום לשיחה.",
    successAction: "שליחת פנייה נוספת",
    errorTitle: "משהו השתבש בשליחה",
    errorBody: "אפשר לנסות שוב, או פשוט לכתוב לי ישירות במייל או בוואטסאפ.",
  },

  footer: {
    tagline: "עיצוב גרפי, מיתוג ושפה חזותית לעסקים שרוצים להיראות כמו שהם באמת.",
    rights: "כל הזכויות שמורות",
    credit: "עוצב ונבנה באהבה",
  },
} as const;

export type Site = typeof site;

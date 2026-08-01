/**
 * רקע aurora גלובלי — שלושה כתמי גרדיאנט מטושטשים שנעים לאט, מעליהם רשת עדינה
 * וטקסטורת רעש. שכבה מבנית טהורה: נמתחת על כל הוויופורט, מאחורי כל התוכן.
 */
const AuroraBackground = () => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-background"
    >
      {/* כתמי האור */}
      <div className="absolute -top-[22%] start-[-10%] h-[55vmax] w-[55vmax] animate-aurora-a rounded-full bg-brand-violet/25 blur-[90px]" />
      <div className="absolute top-[18%] end-[-16%] h-[48vmax] w-[48vmax] animate-aurora-b rounded-full bg-brand-fuchsia/20 blur-[100px]" />
      <div className="absolute bottom-[-18%] start-[22%] h-[52vmax] w-[52vmax] animate-aurora-c rounded-full bg-brand-cyan/16 blur-[110px]" />

      {/* רשת עדינה */}
      <div
        className="absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            "linear-gradient(to right, hsl(var(--border) / 0.5) 1px, transparent 1px), linear-gradient(to bottom, hsl(var(--border) / 0.5) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
          maskImage:
            "radial-gradient(ellipse 90% 60% at 50% 0%, #000 30%, transparent 78%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 90% 60% at 50% 0%, #000 30%, transparent 78%)",
        }}
      />

      {/* הכהיה לכיוון התחתית כדי שהטקסט תמיד יישאר קריא */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/40 to-background" />

      {/* גרעיניות */}
      <div className="grain absolute inset-0 opacity-[0.05] mix-blend-overlay" />
    </div>
  );
};

export default AuroraBackground;

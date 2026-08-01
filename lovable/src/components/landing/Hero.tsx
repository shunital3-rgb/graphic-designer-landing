import { useCallback, type MouseEvent } from "react";
import { ArrowDown, Sparkles } from "lucide-react";
import { site } from "@/lib/site";
import CountUp from "@/components/landing/CountUp";
import MagneticCta from "@/components/landing/MagneticCta";

const Hero = () => {
  /** הילת אור שעוקבת אחרי הסמן — עוברת ל-CSS דרך משתנים, בלי re-render */
  const handleMove = useCallback((event: MouseEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--mx", `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty("--my", `${event.clientY - rect.top}px`);
  }, []);

  return (
    <section
      id="top"
      onMouseMove={handleMove}
      className="relative flex min-h-[100dvh] w-full items-center overflow-hidden"
    >
      {/* הילת הסמן */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-70 transition-opacity duration-500"
        style={{
          background:
            "radial-gradient(24rem circle at var(--mx, 70%) var(--my, 30%), hsl(var(--glow) / 0.16), transparent 60%)",
        }}
      />

      <div className="section-shell relative z-10 pb-28 pt-32 sm:pt-36">
        <div className="flex max-w-[52rem] flex-col items-start gap-7">
          {/* תג זמינות */}
          <div className="reveal is-visible inline-flex items-center gap-2.5 rounded-full border border-border/70 bg-card/50 py-2 pe-4 ps-3 text-sm text-muted-foreground backdrop-blur-xl">
            <span className="relative flex h-2 w-2">
              <span className="absolute inset-0 animate-pulse-ring rounded-full bg-accent" />
              <span className="relative h-2 w-2 rounded-full bg-accent" />
            </span>
            <span>פנויה לשני פרויקטים חדשים ברבעון הקרוב</span>
          </div>

          {/* כותרת ראשית */}
          <h1
            className="font-black leading-[0.95] tracking-tight"
            style={{ fontSize: "clamp(2.6rem, 7.2vw, 5.75rem)" }}
          >
            <span className="block">{site.hero.titleTop}</span>
            <span className="text-gradient block">{site.hero.titleAccent}</span>
            <span className="block">{site.hero.titleBottom}</span>
          </h1>

          <p className="max-w-[46ch] text-lg leading-relaxed text-muted-foreground sm:text-xl">
            {site.hero.subtitle}
          </p>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <MagneticCta href="#contact">
              <span className="flex items-center gap-2">
                <Sparkles className="h-5 w-5" />
                {site.hero.primaryCta}
              </span>
            </MagneticCta>
            <MagneticCta href="#work" variant="outline">
              {site.hero.secondaryCta}
            </MagneticCta>
          </div>

          <p className="text-sm text-muted-foreground/80">
            {site.brand.role} · {site.brand.location}
          </p>

          {/* רצועת הוכחה */}
          <dl className="mt-6 grid w-full grid-cols-2 gap-x-6 gap-y-8 border-t border-border/60 pt-8 sm:grid-cols-4">
            {site.stats.map((stat) => (
              <div key={stat.id} className="flex flex-col gap-1">
                <dt className="order-2 text-sm text-muted-foreground">{stat.label}</dt>
                <dd
                  className="order-1 text-3xl font-extrabold tracking-tight sm:text-4xl"
                  style={{
                    backgroundImage:
                      "linear-gradient(140deg, hsl(var(--foreground)), hsl(var(--brand-violet)))",
                    WebkitBackgroundClip: "text",
                    backgroundClip: "text",
                    color: "transparent",
                  }}
                >
                  <CountUp value={stat.value} suffix={stat.suffix} />
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      {/* רמז גלילה */}
      <a
        href="#services"
        className="absolute inset-x-0 bottom-6 z-10 mx-auto flex w-fit flex-col items-center gap-2 rounded-full px-4 py-2 text-xs text-muted-foreground transition-colors hover:text-foreground"
      >
        <span>{site.hero.scrollHint}</span>
        <ArrowDown className="h-4 w-4 animate-bob" aria-hidden="true" />
      </a>
    </section>
  );
};

export default Hero;

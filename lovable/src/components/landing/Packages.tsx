import { Check } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";
import Reveal from "@/components/landing/Reveal";
import SectionHeading from "@/components/landing/SectionHeading";
import GlowCard from "@/components/landing/GlowCard";

const Packages = () => (
  <section id="packages" className="section-space">
    <div className="section-shell">
      <SectionHeading
        eyebrow={site.packages.eyebrow}
        title={site.packages.title}
        subtitle={site.packages.subtitle}
      />

      <div className="mt-14 grid items-stretch gap-5 lg:grid-cols-3">
        {site.packages.items.map((pkg, index) => (
          <Reveal key={pkg.id} delay={index} className="h-full">
            <GlowCard
              className={cn(
                "h-full",
                pkg.featured &&
                  "border-primary/45 bg-card/70 shadow-[0_30px_90px_-45px_hsl(var(--glow))] lg:-translate-y-3",
              )}
            >
              <div className="flex h-full flex-col gap-6 p-7 sm:p-8">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-xl font-bold tracking-tight">{pkg.name}</h3>
                  {pkg.featured ? (
                    <Badge className="shrink-0 rounded-full px-3">הכי נבחרת</Badge>
                  ) : null}
                </div>

                <p className="text-sm leading-relaxed text-muted-foreground">{pkg.pitch}</p>

                <div className="flex items-baseline gap-2 border-y border-border/60 py-5">
                  <span className="text-sm text-muted-foreground">{pkg.cadence}</span>
                  <span
                    dir="ltr"
                    className="text-4xl font-extrabold tracking-tight text-foreground"
                  >
                    {pkg.price}
                  </span>
                </div>

                <ul className="flex flex-col gap-3">
                  {pkg.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3 text-[0.95rem]">
                      <Check className="mt-1 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                      <span className="text-foreground/85">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button
                  asChild
                  variant={pkg.featured ? "default" : "outline"}
                  size="lg"
                  className={cn(
                    "mt-auto w-full rounded-full",
                    pkg.featured
                      ? "shadow-[0_0_36px_-8px_hsl(var(--glow))]"
                      : "border-border/70 bg-card/40 hover:bg-card/70",
                  )}
                >
                  <a href="#contact">לבחירת החבילה</a>
                </Button>
              </div>
            </GlowCard>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-8 text-center">
        <p className="text-sm text-muted-foreground">
          המחירים אינם כוללים מע״מ. פרויקטים מורכבים מתומחרים בנפרד אחרי שיחת ההיכרות.
        </p>
      </Reveal>
    </div>
  </section>
);

export default Packages;

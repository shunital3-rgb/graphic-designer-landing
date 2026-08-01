import { ArrowLeft, X } from "lucide-react";
import { site } from "@/lib/site";
import Reveal from "@/components/landing/Reveal";
import SectionHeading from "@/components/landing/SectionHeading";
import GlowCard from "@/components/landing/GlowCard";

const PainPoints = () => (
  <section id="pain" className="section-space">
    <div className="section-shell">
      <SectionHeading eyebrow={site.pain.eyebrow} title={site.pain.title} />

      <div className="mt-14 grid gap-5 md:grid-cols-3">
        {site.pain.items.map((item, index) => (
          <Reveal key={item.id} delay={index} className="h-full">
            <GlowCard className="h-full">
              <div className="flex h-full flex-col gap-5 p-7">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-destructive/30 bg-destructive/10 text-destructive">
                  <X className="h-5 w-5" aria-hidden="true" />
                </span>

                <p className="text-lg font-semibold leading-snug text-foreground/90">
                  {item.problem}
                </p>

                <div className="mt-auto flex items-start gap-3 border-t border-border/60 pt-5">
                  <ArrowLeft
                    className="mt-0.5 h-5 w-5 shrink-0 text-accent"
                    aria-hidden="true"
                  />
                  <p className="text-base leading-relaxed text-muted-foreground">
                    {item.answer}
                  </p>
                </div>
              </div>
            </GlowCard>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export default PainPoints;

import { Quote } from "lucide-react";
import { site } from "@/lib/site";
import Reveal from "@/components/landing/Reveal";
import SectionHeading from "@/components/landing/SectionHeading";
import GlowCard from "@/components/landing/GlowCard";

const Testimonials = () => (
  <section id="testimonials" className="section-space">
    <div className="section-shell">
      <SectionHeading
        eyebrow={site.testimonials.eyebrow}
        title={site.testimonials.title}
        align="center"
        className="mx-auto"
      />

      <div className="mt-14 grid gap-5 md:grid-cols-3">
        {site.testimonials.items.map((item, index) => (
          <Reveal key={item.id} delay={index} className="h-full">
            <GlowCard className="h-full">
              <figure className="flex h-full flex-col gap-6 p-7 sm:p-8">
                <Quote className="h-8 w-8 shrink-0 text-primary/70" aria-hidden="true" />

                <blockquote className="text-lg leading-relaxed text-foreground/90">
                  {item.quote}
                </blockquote>

                <figcaption className="mt-auto flex items-center gap-3 border-t border-border/60 pt-5">
                  {/* אווטאר placeholder — יחס 1:1 נשמר תמיד */}
                  <span className="flex aspect-square w-11 shrink-0 items-center justify-center rounded-full border border-border/70 bg-gradient-to-br from-brand-violet/30 to-brand-cyan/20 text-sm font-bold">
                    {item.name.charAt(0)}
                  </span>
                  <span className="flex flex-col">
                    <span className="text-sm font-semibold">{item.name}</span>
                    <span className="text-sm text-muted-foreground">{item.role}</span>
                  </span>
                </figcaption>
              </figure>
            </GlowCard>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export default Testimonials;

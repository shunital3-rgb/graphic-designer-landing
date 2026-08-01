import { Check, Instagram, Monitor, Package, Sparkles, type LucideIcon } from "lucide-react";
import { site, type Service } from "@/lib/site";
import Reveal from "@/components/landing/Reveal";
import SectionHeading from "@/components/landing/SectionHeading";
import GlowCard from "@/components/landing/GlowCard";

const icons: Record<Service["icon"], LucideIcon> = {
  sparkles: Sparkles,
  monitor: Monitor,
  instagram: Instagram,
  package: Package,
};

const Services = () => (
  <section id="services" className="section-space">
    <div className="section-shell">
      <SectionHeading
        eyebrow={site.services.eyebrow}
        title={site.services.title}
        subtitle={site.services.subtitle}
      />

      <div className="mt-14 grid gap-5 sm:grid-cols-2">
        {site.services.items.map((service, index) => {
          const Icon = icons[service.icon];
          return (
            <Reveal key={service.id} delay={index % 2} className="h-full">
              <GlowCard className="h-full">
                <div className="flex h-full flex-col gap-5 p-7 sm:p-9">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-primary/30 bg-primary/10 text-primary">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>

                  <div className="flex flex-col gap-2">
                    <h3 className="text-2xl font-bold tracking-tight">{service.title}</h3>
                    <p className="text-base leading-relaxed text-muted-foreground">
                      {service.tagline}
                    </p>
                  </div>

                  <ul className="mt-auto flex flex-col gap-3 border-t border-border/60 pt-6">
                    {service.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-3 text-[0.95rem]">
                        <Check
                          className="mt-1 h-4 w-4 shrink-0 text-accent"
                          aria-hidden="true"
                        />
                        <span className="text-foreground/85">{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </GlowCard>
            </Reveal>
          );
        })}
      </div>
    </div>
  </section>
);

export default Services;

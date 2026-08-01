import { site } from "@/lib/site";
import Reveal from "@/components/landing/Reveal";
import SectionHeading from "@/components/landing/SectionHeading";

const Process = () => (
  <section id="process" className="section-space">
    <div className="section-shell">
      <SectionHeading
        eyebrow={site.process.eyebrow}
        title={site.process.title}
        subtitle={site.process.subtitle}
      />

      <ol className="relative mt-14 grid gap-8 lg:grid-cols-4 lg:gap-6">
        {/* קו הזמן — נמתח לרוחב בדסקטופ, לגובה במסכים צרים */}
        <span
          aria-hidden="true"
          className="absolute inset-y-0 start-[0.9375rem] w-px bg-gradient-to-b from-brand-cyan/60 via-brand-violet/50 to-transparent lg:inset-x-0 lg:inset-y-auto lg:top-4 lg:h-px lg:w-full lg:bg-gradient-to-l lg:from-brand-cyan/60 lg:via-brand-violet/50 lg:to-brand-fuchsia/20"
        />

        {site.process.steps.map((step, index) => (
          <Reveal
            key={step.id}
            delay={index}
            as="li"
            className="relative flex flex-col gap-3 ps-12 lg:ps-0"
          >
            <span className="absolute start-0 top-0 flex h-8 w-8 items-center justify-center rounded-full border border-primary/40 bg-background text-xs font-bold text-primary shadow-[0_0_24px_-4px_hsl(var(--glow))] lg:relative lg:mb-4">
              {index + 1}
            </span>

            <span className="text-xs font-semibold tracking-[0.2em] text-accent" dir="ltr">
              {step.label}
            </span>
            <h3 className="text-xl font-bold tracking-tight">{step.title}</h3>
            <p className="max-w-[42ch] text-base leading-relaxed text-muted-foreground">
              {step.body}
            </p>
          </Reveal>
        ))}
      </ol>
    </div>
  </section>
);

export default Process;

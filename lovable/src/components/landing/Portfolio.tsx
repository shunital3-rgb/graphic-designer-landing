import { ArrowUpLeft } from "lucide-react";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";
import Reveal from "@/components/landing/Reveal";
import SectionHeading from "@/components/landing/SectionHeading";
import ProjectArt from "@/components/landing/ProjectArt";

/**
 * פריסת bento על רשת של 6 עמודות: 4+2 / 2+2+2 / 6 — ללא חורים בשום breakpoint.
 * המחלקות כתובות מפורשות כדי ש-Tailwind יזהה אותן.
 */
const spanClasses = [
  "lg:col-span-4",
  "lg:col-span-2",
  "lg:col-span-2",
  "lg:col-span-2",
  "lg:col-span-2",
  "lg:col-span-6",
];

const Portfolio = () => (
  <section id="work" className="section-space">
    <div className="section-shell">
      <SectionHeading
        eyebrow={site.work.eyebrow}
        title={site.work.title}
        subtitle={site.work.subtitle}
      />

      <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-6">
        {site.work.projects.map((project, index) => (
          <Reveal
            key={project.id}
            delay={index % 3}
            className={cn("sm:col-span-3", spanClasses[index])}
          >
            {/* החלף את ProjectArt בתמונת הפרויקט האמיתית:
                <img src="/work/almenda.webp" alt="..." className="absolute inset-0 h-full w-full object-cover" /> */}
            <article
              className={cn(
                "group relative isolate h-[clamp(14rem,26vw,20rem)] w-full overflow-hidden rounded-[var(--radius)]",
                "gradient-border border border-border/60 bg-card/40",
                "transition-[transform,box-shadow] duration-500",
                "hover:-translate-y-1 hover:shadow-[0_30px_80px_-40px_hsl(var(--glow))]",
              )}
            >
              <ProjectArt from={project.from} to={project.to} variant={index} />

              {/* צל טקסט כדי שהכיתוב יישאר קריא מעל כל גרדיאנט */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-background via-background/45 to-transparent"
              />

              <div className="absolute inset-0 z-10 flex flex-col justify-end gap-1.5 p-6 sm:p-7">
                <span className="text-xs font-medium tracking-wide text-accent">
                  {project.category}
                </span>
                <div className="flex items-end justify-between gap-4">
                  <h3 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
                    {project.name}
                  </h3>
                  <span
                    dir="ltr"
                    className="text-sm font-medium text-muted-foreground"
                  >
                    {project.year}
                  </span>
                </div>
              </div>

              <span
                aria-hidden="true"
                className="absolute end-6 top-6 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-border/70 bg-background/60 text-foreground opacity-0 backdrop-blur-md transition-all duration-500 group-hover:opacity-100 sm:end-7 sm:top-7"
              >
                <ArrowUpLeft className="h-5 w-5" />
              </span>
            </article>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-10 text-center">
        <p className="text-sm text-muted-foreground">
          התמונות כאן הן placeholder — תיק העבודות המלא נשלח בשיחת ההיכרות.
        </p>
      </Reveal>
    </div>
  </section>
);

export default Portfolio;

import { cn } from "@/lib/utils";
import Reveal from "@/components/landing/Reveal";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: "start" | "center";
  className?: string;
};

const SectionHeading = ({
  eyebrow,
  title,
  subtitle,
  align = "start",
  className,
}: SectionHeadingProps) => (
  <Reveal
    className={cn(
      "flex flex-col gap-4",
      align === "center" ? "items-center text-center" : "items-start",
      className,
    )}
  >
    <span className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-card/40 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-accent backdrop-blur">
      <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
      {eyebrow}
    </span>

    <h2
      className="max-w-[22ch] font-extrabold leading-[1.08] tracking-tight"
      style={{ fontSize: "clamp(1.9rem, 4.2vw, 3.15rem)" }}
    >
      {title}
    </h2>

    {subtitle ? (
      <p className="max-w-[58ch] text-base leading-relaxed text-muted-foreground sm:text-lg">
        {subtitle}
      </p>
    ) : null}
  </Reveal>
);

export default SectionHeading;

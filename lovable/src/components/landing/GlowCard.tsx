import { useCallback, type MouseEvent, type ReactNode } from "react";
import { cn } from "@/lib/utils";

type GlowCardProps = {
  children: ReactNode;
  className?: string;
};

/**
 * כרטיס זכוכית עם זוהר רדיאלי שעוקב אחרי הסמן ומסגרת גרדיאנט.
 * המיקום עובר ל-CSS דרך המשתנים --mx / --my, בלי re-render.
 */
const GlowCard = ({ children, className }: GlowCardProps) => {
  const handleMouseMove = useCallback((event: MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty(
      "--mx",
      `${((event.clientX - rect.left) / rect.width) * 100}%`,
    );
    event.currentTarget.style.setProperty(
      "--my",
      `${((event.clientY - rect.top) / rect.height) * 100}%`,
    );
  }, []);

  return (
    <div
      onMouseMove={handleMouseMove}
      className={cn(
        "glow-card gradient-border relative isolate overflow-hidden rounded-[var(--radius)]",
        "border border-border/60 bg-card/50 backdrop-blur-xl",
        "transition-[transform,border-color,box-shadow] duration-500",
        "hover:-translate-y-1 hover:border-primary/40 hover:shadow-[0_24px_70px_-30px_hsl(var(--glow)/0.75)]",
        className,
      )}
    >
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
};

export default GlowCard;

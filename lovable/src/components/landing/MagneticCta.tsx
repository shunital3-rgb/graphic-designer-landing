import { useCallback, useRef, type MouseEvent, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type MagneticCtaProps = {
  href: string;
  children: ReactNode;
  variant?: "default" | "outline";
  className?: string;
};

const MAX_PULL = 6;

/**
 * כפתור שנמשך קלות לכיוון הסמן. התנועה עדינה (עד 6px) כדי שלא תפריע ללחיצה,
 * ומתאפסת ביציאה. במכשירי מגע האירוע פשוט לא נורה.
 */
const MagneticCta = ({ href, children, variant = "default", className }: MagneticCtaProps) => {
  const ref = useRef<HTMLAnchorElement>(null);

  const handleMove = useCallback((event: MouseEvent<HTMLAnchorElement>) => {
    const node = ref.current;
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const rect = node.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width - 0.5) * 2 * MAX_PULL;
    const y = ((event.clientY - rect.top) / rect.height - 0.5) * 2 * MAX_PULL;
    node.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  }, []);

  const handleLeave = useCallback(() => {
    if (ref.current) ref.current.style.transform = "";
  }, []);

  return (
    <Button
      asChild
      size="lg"
      variant={variant}
      className={cn(
        "h-auto rounded-full px-7 py-4 text-base font-semibold transition-[transform,box-shadow,background-color] duration-300 will-change-transform",
        variant === "default" &&
          "shadow-[0_0_40px_-8px_hsl(var(--glow)/0.9)] hover:shadow-[0_0_60px_-6px_hsl(var(--glow))]",
        variant === "outline" &&
          "border-border/70 bg-card/40 backdrop-blur-xl hover:bg-card/70 hover:text-foreground",
        className,
      )}
    >
      <a ref={ref} href={href} onMouseMove={handleMove} onMouseLeave={handleLeave}>
        {children}
      </a>
    </Button>
  );
};

export default MagneticCta;

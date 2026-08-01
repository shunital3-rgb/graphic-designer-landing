import { useEffect, useState } from "react";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { site } from "@/lib/site";
import Logo from "@/components/landing/Logo";

const Nav = () => {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let frame = 0;

    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        setScrolled(window.scrollY > 24);
        setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0);
      });
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* פס התקדמות גלילה */}
      <div
        aria-hidden="true"
        className="h-[2px] origin-right bg-gradient-to-l from-brand-cyan via-brand-violet to-brand-fuchsia transition-transform duration-150"
        style={{ transform: `scaleX(${progress})` }}
      />

      <div
        className={cn(
          "transition-all duration-500",
          scrolled
            ? "border-b border-border/60 bg-background/70 backdrop-blur-xl"
            : "border-b border-transparent",
        )}
      >
        <nav
          aria-label="ניווט ראשי"
          className={cn(
            "section-shell flex items-center justify-between transition-all duration-500",
            scrolled ? "py-3" : "py-5",
          )}
        >
          <a
            href="#top"
            className="flex items-center gap-3 rounded-md"
            aria-label={`${site.brand.name} — לראש הדף`}
          >
            <Logo className="h-9 w-9 shrink-0" />
            <span className="hidden flex-col leading-none sm:flex">
              <span className="text-sm font-bold tracking-tight">{site.brand.name}</span>
              <span
                dir="ltr"
                className="mt-1 text-[0.65rem] font-medium tracking-[0.28em] text-muted-foreground"
              >
                {site.brand.latin}
              </span>
            </span>
          </a>

          <ul className="hidden items-center gap-1 lg:flex">
            {site.nav.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className="relative rounded-full px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <Button asChild size="sm" className="hidden shadow-[0_0_28px_-6px_hsl(var(--glow)/0.9)] sm:inline-flex">
              <a href="#contact">בואו נדבר</a>
            </Button>

            <Sheet>
              <SheetTrigger asChild>
                <Button
                  variant="outline"
                  size="icon"
                  className="border-border/70 bg-card/50 backdrop-blur lg:hidden"
                  aria-label="פתיחת תפריט"
                >
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent
                side="right"
                className="w-[min(88vw,20rem)] border-border/60 bg-background/95 backdrop-blur-xl"
              >
                <SheetTitle className="text-start text-base">תפריט</SheetTitle>
                <ul className="mt-8 flex flex-col gap-1">
                  {site.nav.map((item) => (
                    <li key={item.id}>
                      <SheetClose asChild>
                        <a
                          href={`#${item.id}`}
                          className="block rounded-lg px-3 py-3 text-lg font-medium text-muted-foreground transition-colors hover:bg-secondary/60 hover:text-foreground"
                        >
                          {item.label}
                        </a>
                      </SheetClose>
                    </li>
                  ))}
                </ul>
                <SheetClose asChild>
                  <Button asChild className="mt-6 w-full">
                    <a href="#contact">בואו נדבר</a>
                  </Button>
                </SheetClose>
              </SheetContent>
            </Sheet>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Nav;

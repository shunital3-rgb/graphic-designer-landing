import { Instagram, Linkedin, Mail } from "lucide-react";
import { site } from "@/lib/site";
import Logo from "@/components/landing/Logo";

const Footer = () => (
  <footer className="border-t border-border/60 bg-background/40">
    <div className="section-shell flex flex-col gap-10 py-14">
      <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
        <div className="flex max-w-[38ch] flex-col gap-4">
          <div className="flex items-center gap-3">
            <Logo className="h-10 w-10 shrink-0" />
            <span className="flex flex-col leading-none">
              <span className="text-base font-bold tracking-tight">{site.brand.name}</span>
              <span
                dir="ltr"
                className="mt-1 text-[0.65rem] font-medium tracking-[0.28em] text-muted-foreground"
              >
                {site.brand.latin}
              </span>
            </span>
          </div>
          <p className="text-sm leading-relaxed text-muted-foreground">
            {site.footer.tagline}
          </p>
        </div>

        <nav aria-label="ניווט תחתון">
          <ul className="flex flex-wrap gap-x-6 gap-y-3">
            {site.nav.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href="#contact"
                className="text-sm font-medium text-accent transition-colors hover:text-foreground"
              >
                יצירת קשר
              </a>
            </li>
          </ul>
        </nav>

        <ul className="flex items-center gap-2">
          <li>
            <a
              href={site.contactDetails.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="אינסטגרם"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-border/70 bg-card/40 text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
            >
              <Instagram className="h-5 w-5" />
            </a>
          </li>
          <li>
            <a
              href={site.contactDetails.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="לינקדאין"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-border/70 bg-card/40 text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
            >
              <Linkedin className="h-5 w-5" />
            </a>
          </li>
          <li>
            <a
              href={`mailto:${site.contactDetails.email}`}
              aria-label="אימייל"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-border/70 bg-card/40 text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
            >
              <Mail className="h-5 w-5" />
            </a>
          </li>
        </ul>
      </div>

      <div className="flex flex-col gap-2 border-t border-border/60 pt-6 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <p>
          © <span dir="ltr">{new Date().getFullYear()}</span> {site.brand.name} ·{" "}
          {site.footer.rights}
        </p>
        <p>{site.footer.credit}</p>
      </div>
    </div>
  </footer>
);

export default Footer;

import { site } from "@/lib/site";

/** רצועת שמות לקוחות נעה. CSS בלבד — הרשימה משוכפלת פעמיים ונעה ל-50%. */
const LogoMarquee = () => {
  const items = [...site.clients, ...site.clients];

  return (
    <section aria-label="לקוחות" className="relative border-y border-border/50 py-8">
      <div className="fade-edges overflow-hidden">
        <ul className="flex w-max animate-marquee items-center gap-12 sm:gap-16">
          {items.map((client, index) => (
            <li
              key={`${client}-${index}`}
              aria-hidden={index >= site.clients.length}
              className="whitespace-nowrap text-lg font-semibold tracking-wide text-muted-foreground/55 transition-colors duration-300 hover:text-foreground sm:text-xl"
            >
              {client}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default LogoMarquee;

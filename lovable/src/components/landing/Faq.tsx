import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { site } from "@/lib/site";
import Reveal from "@/components/landing/Reveal";
import SectionHeading from "@/components/landing/SectionHeading";

const Faq = () => (
  <section id="faq" className="section-space">
    <div className="section-shell grid gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
      <SectionHeading eyebrow={site.faq.eyebrow} title={site.faq.title} />

      <Reveal>
        <Accordion type="single" collapsible className="w-full">
          {site.faq.items.map((item) => (
            <AccordionItem
              key={item.id}
              value={item.id}
              className="border-border/60"
            >
              <AccordionTrigger className="gap-4 text-start text-lg font-semibold hover:no-underline data-[state=open]:text-primary">
                {item.question}
              </AccordionTrigger>
              <AccordionContent className="text-base leading-relaxed text-muted-foreground">
                {item.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Reveal>
    </div>
  </section>
);

export default Faq;

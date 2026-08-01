import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  Instagram,
  Loader2,
  Mail,
  MessageCircle,
  Phone,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";
import Reveal from "@/components/landing/Reveal";
import SectionHeading from "@/components/landing/SectionHeading";
import GlowCard from "@/components/landing/GlowCard";

const contactSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, { message: "נא למלא שם מלא" })
    .max(80, { message: "השם ארוך מדי" }),
  email: z
    .string()
    .trim()
    .min(1, { message: "נא למלא כתובת אימייל" })
    .email({ message: "כתובת האימייל לא נראית תקינה" }),
  phone: z
    .string()
    .trim()
    .max(20, { message: "מספר הטלפון ארוך מדי" })
    .refine((value) => value === "" || /^[\d+\-() ]{9,20}$/.test(value), {
      message: "מספר הטלפון לא נראה תקין",
    })
    .optional()
    .or(z.literal("")),
  projectType: z.string().min(1, { message: "נא לבחור סוג פרויקט" }),
  budget: z.string().min(1, { message: "נא לבחור טווח תקציב" }),
  message: z
    .string()
    .trim()
    .min(10, { message: "כמה מילים על הפרויקט יעזרו לי מאוד (לפחות 10 תווים)" })
    .max(1500, { message: "ההודעה ארוכה מדי" }),
  consent: z.literal(true, {
    errorMap: () => ({ message: "צריך לאשר יצירת קשר חוזר" }),
  }),
});

export type ContactFormValues = z.infer<typeof contactSchema>;

/**
 * ── נקודת החיבור ל-backend ──────────────────────────────────────────────
 * זו הפונקציה היחידה שצריך להחליף כדי לחבר את הטופס:
 * Supabase  → await supabase.from("contact_submissions").insert(values)
 * Formspree → await fetch("https://formspree.io/f/XXXX", { method: "POST", ... })
 * webhook   → await fetch(import.meta.env.VITE_CONTACT_WEBHOOK, { ... })
 * כרגע: הדמיה בלבד, ללא שליחה בפועל.
 */
async function submitLead(values: ContactFormValues): Promise<void> {
  console.info("[contact] פנייה חדשה", values);
  await new Promise((resolve) => setTimeout(resolve, 900));
}

type Status = "idle" | "submitting" | "success";

const Contact = () => {
  const [status, setStatus] = useState<Status>("idle");

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    mode: "onBlur",
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      projectType: "",
      budget: "",
      message: "",
      consent: false as unknown as true,
    },
  });

  const onSubmit = async (values: ContactFormValues) => {
    setStatus("submitting");
    try {
      await submitLead(values);
      setStatus("success");
      form.reset();
      toast.success(site.contact.successTitle, { description: site.contact.successBody });
    } catch {
      setStatus("idle");
      toast.error(site.contact.errorTitle, { description: site.contact.errorBody });
    }
  };

  const isSubmitting = status === "submitting";

  return (
    <section id="contact" className="section-space scroll-mt-24">
      <div className="section-shell">
        <SectionHeading
          eyebrow={site.contact.eyebrow}
          title={site.contact.title}
          subtitle={site.contact.subtitle}
        />

        <div className="mt-14 grid gap-5 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,0.85fr)]">
          {/* ───────── הטופס ───────── */}
          <Reveal>
            <GlowCard className="h-full">
              <div className="p-7 sm:p-9">
                {status === "success" ? (
                  <div className="flex min-h-[26rem] flex-col items-center justify-center gap-5 text-center">
                    <span className="flex h-16 w-16 items-center justify-center rounded-full border border-accent/40 bg-accent/10 text-accent">
                      <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
                    </span>
                    <h3 className="text-2xl font-bold tracking-tight">
                      {site.contact.successTitle}
                    </h3>
                    <p className="max-w-[42ch] text-base leading-relaxed text-muted-foreground">
                      {site.contact.successBody}
                    </p>
                    <Button
                      variant="outline"
                      className="mt-2 rounded-full border-border/70 bg-card/40"
                      onClick={() => setStatus("idle")}
                    >
                      {site.contact.successAction}
                    </Button>
                  </div>
                ) : (
                  <Form {...form}>
                    <form
                      noValidate
                      onSubmit={form.handleSubmit(onSubmit)}
                      className="flex flex-col gap-5"
                    >
                      <div className="grid gap-5 sm:grid-cols-2">
                        <FormField
                          control={form.control}
                          name="fullName"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>שם מלא</FormLabel>
                              <FormControl>
                                <Input
                                  {...field}
                                  autoComplete="name"
                                  placeholder="איך לפנות אליך?"
                                  className="h-12 border-border/70 bg-background/60"
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={form.control}
                          name="email"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>אימייל</FormLabel>
                              <FormControl>
                                <Input
                                  {...field}
                                  type="email"
                                  dir="ltr"
                                  autoComplete="email"
                                  placeholder="you@company.com"
                                  className="h-12 border-border/70 bg-background/60 text-start"
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>

                      <FormField
                        control={form.control}
                        name="phone"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>
                              טלפון{" "}
                              <span className="font-normal text-muted-foreground">
                                (לא חובה)
                              </span>
                            </FormLabel>
                            <FormControl>
                              <Input
                                {...field}
                                type="tel"
                                dir="ltr"
                                autoComplete="tel"
                                placeholder="050-000-0000"
                                className="h-12 border-border/70 bg-background/60 text-start"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <div className="grid gap-5 sm:grid-cols-2">
                        <FormField
                          control={form.control}
                          name="projectType"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>סוג הפרויקט</FormLabel>
                              <Select
                                onValueChange={field.onChange}
                                value={field.value}
                                dir="rtl"
                              >
                                <FormControl>
                                  <SelectTrigger className="h-12 border-border/70 bg-background/60">
                                    <SelectValue placeholder="מה אתם צריכים?" />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                  {site.contact.projectTypes.map((type) => (
                                    <SelectItem key={type} value={type}>
                                      {type}
                                    </SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={form.control}
                          name="budget"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>תקציב משוער</FormLabel>
                              <Select
                                onValueChange={field.onChange}
                                value={field.value}
                                dir="rtl"
                              >
                                <FormControl>
                                  <SelectTrigger className="h-12 border-border/70 bg-background/60">
                                    <SelectValue placeholder="טווח מוערך" />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                  {site.contact.budgets.map((budget) => (
                                    <SelectItem key={budget} value={budget}>
                                      {budget}
                                    </SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>

                      <FormField
                        control={form.control}
                        name="message"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>ספרו לי על הפרויקט</FormLabel>
                            <FormControl>
                              <Textarea
                                {...field}
                                rows={5}
                                placeholder="מה העסק עושה, מה לא עובד היום, ומה תרצו שיקרה בסוף התהליך."
                                className="min-h-[8rem] resize-y border-border/70 bg-background/60"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="consent"
                        render={({ field }) => (
                          <FormItem className="flex flex-row items-start gap-3 space-y-0 rounded-xl border border-border/60 bg-background/40 p-4">
                            <FormControl>
                              <Checkbox
                                checked={field.value}
                                onCheckedChange={field.onChange}
                                className="mt-0.5"
                              />
                            </FormControl>
                            <div className="flex flex-col gap-1">
                              <FormLabel className="cursor-pointer text-sm font-normal leading-relaxed text-muted-foreground">
                                אני מאשר/ת יצירת קשר חוזר בנוגע לפנייה הזו. הפרטים לא
                                מועברים לאף גורם אחר.
                              </FormLabel>
                              <FormMessage />
                            </div>
                          </FormItem>
                        )}
                      />

                      <Button
                        type="submit"
                        size="lg"
                        disabled={isSubmitting}
                        className={cn(
                          "mt-1 h-auto w-full rounded-full py-4 text-base font-semibold",
                          "shadow-[0_0_44px_-10px_hsl(var(--glow))] transition-shadow hover:shadow-[0_0_64px_-8px_hsl(var(--glow))]",
                        )}
                      >
                        {isSubmitting ? (
                          <span className="flex items-center gap-2">
                            <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
                            {site.contact.submittingLabel}
                          </span>
                        ) : (
                          <span className="flex items-center gap-2">
                            {site.contact.submitLabel}
                            <ArrowLeft className="h-5 w-5" aria-hidden="true" />
                          </span>
                        )}
                      </Button>
                    </form>
                  </Form>
                )}
              </div>
            </GlowCard>
          </Reveal>

          {/* ───────── דרכי קשר נוספות ───────── */}
          <Reveal delay={1}>
            <GlowCard className="h-full">
              <div className="flex h-full flex-col gap-6 p-7 sm:p-9">
                <div className="flex flex-col gap-2">
                  <h3 className="text-xl font-bold tracking-tight">
                    מעדיפים דרך אחרת?
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    כל הדרכים מגיעות אליי ישירות. בלי מזכירה, בלי צ׳אטבוט.
                  </p>
                </div>

                <ul className="flex flex-col gap-2">
                  <li>
                    <a
                      href={`mailto:${site.contactDetails.email}`}
                      className="group flex items-center gap-4 rounded-xl border border-border/60 bg-background/40 p-4 transition-colors hover:border-primary/40 hover:bg-background/70"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border/70 bg-card/60 text-primary">
                        <Mail className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="flex min-w-0 flex-col">
                        <span className="text-xs text-muted-foreground">אימייל</span>
                        <span dir="ltr" className="truncate text-sm font-medium">
                          {site.contactDetails.email}
                        </span>
                      </span>
                    </a>
                  </li>

                  <li>
                    <a
                      href={`https://wa.me/${site.contactDetails.whatsapp}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center gap-4 rounded-xl border border-border/60 bg-background/40 p-4 transition-colors hover:border-primary/40 hover:bg-background/70"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border/70 bg-card/60 text-accent">
                        <MessageCircle className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="flex min-w-0 flex-col">
                        <span className="text-xs text-muted-foreground">וואטסאפ</span>
                        <span className="truncate text-sm font-medium">
                          הודעה מהירה
                        </span>
                      </span>
                    </a>
                  </li>

                  <li>
                    <a
                      href={`tel:${site.contactDetails.phoneHref}`}
                      className="group flex items-center gap-4 rounded-xl border border-border/60 bg-background/40 p-4 transition-colors hover:border-primary/40 hover:bg-background/70"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border/70 bg-card/60 text-primary">
                        <Phone className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="flex min-w-0 flex-col">
                        <span className="text-xs text-muted-foreground">טלפון</span>
                        <span dir="ltr" className="truncate text-sm font-medium">
                          {site.contactDetails.phoneDisplay}
                        </span>
                      </span>
                    </a>
                  </li>

                  <li>
                    <a
                      href={site.contactDetails.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center gap-4 rounded-xl border border-border/60 bg-background/40 p-4 transition-colors hover:border-primary/40 hover:bg-background/70"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border/70 bg-card/60 text-accent">
                        <Instagram className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="flex min-w-0 flex-col">
                        <span className="text-xs text-muted-foreground">אינסטגרם</span>
                        <span dir="ltr" className="truncate text-sm font-medium">
                          @{site.contactDetails.instagram}
                        </span>
                      </span>
                    </a>
                  </li>
                </ul>

                <div className="mt-auto flex items-center gap-3 rounded-xl border border-accent/25 bg-accent/5 p-4">
                  <Clock className="h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                  <p className="text-sm text-foreground/85">
                    {site.contactDetails.responseTime}
                  </p>
                </div>
              </div>
            </GlowCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default Contact;

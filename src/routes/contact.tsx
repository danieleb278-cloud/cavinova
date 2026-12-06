import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Mail, Info, CheckCircle2, Loader2 } from "lucide-react";
import { z } from "zod";
import { PageHero, Section, seo } from "@/components/site";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { contactMessagePrefill, parseContactSearch } from "@/lib/contact-interest";

export const Route = createFileRoute("/contact")({
  validateSearch: parseContactSearch,
  staticData: { sitemap: true },
  head: () =>
    seo(
      "Contact — Cavinova",
      "Contact the Cavinova capstone team about academic project materials, commercialization analysis, research, or professional feedback.",
    ),
  component: Contact,
});

const EMAIL = "contact.cavinova@gmail.com";
// Store categories accepted by the existing submission policy and preserve the selected topic in the message.
const categories = [
  { label: "Academic project materials", stored: "General Information" },
  { label: "Commercialization discussion", stored: "Technology & Licensing Discussion" },
  { label: "Research discussion", stored: "Academic / Capstone Inquiry" },
  { label: "Professional skincare", stored: "Aesthetic Provider Feedback" },
  { label: "General question", stored: "General Information" },
] as const;
const field = "w-full rounded-md border bg-card px-4 py-3 text-sm outline-none focus:border-ring";

const inquirySchema = z.object({
  name: z.string().trim().min(1, "Please add your name.").max(100),
  email: z.string().trim().email("Please add a valid email address.").max(150),
  org: z.string().trim().max(150),
  message: z.string().trim().min(10, "Please add a message of at least 10 characters.").max(2000),
});

function Contact() {
  const { interest, zip } = Route.useSearch();
  const [selectedCategory, setCategory] = useState<(typeof categories)[number]>();
  const category =
    selectedCategory ??
    (interest === "investment"
      ? categories[0]
      : interest === "provider"
        ? categories[3]
        : categories[4]);
  const topic = `Inquiry topic: ${category.label}\n\n`;
  const [f, setF] = useState({
    name: "",
    email: "",
    org: "",
    message: contactMessagePrefill(interest, zip),
  });
  const [website, setWebsite] = useState(""); // honeypot — hidden from real visitors
  const [err, setErr] = useState("");
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (website) return; // bot filled the hidden field — silently drop
    const parsed = inquirySchema.safeParse(f);
    if (!parsed.success) {
      setErr(parsed.error.issues[0]?.message ?? "Please review the form.");
      return;
    }
    const message = topic + parsed.data.message;
    if (message.length > 2000) {
      setErr("Please shorten your message for the selected topic.");
      return;
    }
    setErr("");
    setBusy(true);
    const { error } = await supabase.from("contact_submissions").insert({
      category: category.stored,
      name: parsed.data.name,
      email: parsed.data.email,
      organization: parsed.data.org || null,
      message,
    });
    setBusy(false);
    if (error) {
      setErr(
        "Something went wrong submitting your inquiry. Please try again, or email us directly at " +
          EMAIL +
          ".",
      );
      return;
    }
    setSent(true);
  };

  return (
    <>
      <PageHero eyebrow="Contact" title="Get in touch">
        Ask about the academic facial concept, research or business plan. Choose
        a topic and send the team a message.
      </PageHero>
      <Section className="acoustic-gap acoustic-gap-teal acoustic-gap-contained grid gap-10 lg:grid-cols-[1.4fr_1fr]">
        <form onSubmit={submit} className="space-y-5 border-t pt-6">
          <div>
            <p className="mb-2 text-sm font-semibold">Topic</p>
            <div className="grid gap-2 sm:grid-cols-2">
              {categories.map((option) => (
                <Button
                  variant="ghost"
                  type="button"
                  key={option.label}
                  aria-pressed={category === option}
                  onClick={() => setCategory(option)}
                  className={`h-auto justify-start whitespace-normal rounded-md border px-4 py-3 text-left text-sm ${category === option ? "border-primary bg-accent text-primary" : ""}`}
                >
                  {option.label}
                </Button>
              ))}
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <label htmlFor="inquiry-name" className="block text-sm font-semibold">
                Full name
              </label>
              <input
                id="inquiry-name"
                autoComplete="name"
                className={field}
                placeholder="Full name"
                value={f.name}
                onChange={(e) => setF({ ...f, name: e.target.value })}
                maxLength={100}
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="inquiry-email" className="block text-sm font-semibold">
                Email
              </label>
              <input
                id="inquiry-email"
                autoComplete="email"
                className={field}
                placeholder="Email"
                type="email"
                value={f.email}
                onChange={(e) => setF({ ...f, email: e.target.value })}
                maxLength={150}
              />
            </div>
          </div>
          <div className="space-y-2">
            <label htmlFor="inquiry-organization" className="block text-sm font-semibold">
              Organization (optional)
            </label>
            <input
              id="inquiry-organization"
              autoComplete="organization"
              className={field}
              placeholder="Organization (optional)"
              value={f.org}
              onChange={(e) => setF({ ...f, org: e.target.value })}
              maxLength={150}
            />
          </div>
          <div className="space-y-2">
            <label htmlFor="inquiry-message" className="block text-sm font-semibold">
              Your message
            </label>
            <textarea
              id="inquiry-message"
              className={`${field} min-h-36`}
              placeholder="Tell us what you’d like to discuss."
              value={f.message}
              onChange={(e) => setF({ ...f, message: e.target.value })}
              maxLength={2000 - topic.length}
            />
          </div>
          {/* Honeypot: invisible to visitors, catches bots */}
          <input
            type="text"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            className="absolute -left-[9999px] h-0 w-0 opacity-0"
          />
          {err && (
            <p role="alert" className="text-sm text-destructive">
              {err}
            </p>
          )}
          {sent ? (
            <p role="status" className="flex items-center gap-2 text-sm text-teal-deep">
              <CheckCircle2 className="h-4 w-4" /> Your inquiry has been submitted.
            </p>
          ) : (
            <p className="text-xs text-muted-foreground">Send a message here or email {EMAIL}.</p>
          )}
          <p className="text-xs text-muted-foreground">
            We use your contact details and message to respond. Your chosen topic and optional
            organization are included; submissions are not displayed publicly.
          </p>
          <Button
            type="submit"
            disabled={busy || sent}
            className="flex items-center gap-2 rounded-md bg-primary px-7 py-3 text-sm font-semibold text-primary-foreground hover:opacity-90 disabled:opacity-60"
          >
            {busy && <Loader2 className="h-4 w-4 animate-spin" />}
            {sent ? "Inquiry submitted" : busy ? "Submitting…" : "Submit inquiry"}
          </Button>
        </form>
        <aside className="space-y-5">
          <a
            href={`mailto:${EMAIL}?subject=${encodeURIComponent("Cavinova Inquiry")}`}
            className="flex items-center gap-3 border-y py-6 hover:border-primary"
          >
            <Mail className="h-6 w-6 text-primary" />
            <div>
              <p className="font-semibold">Email the team directly</p>
              <p className="text-sm text-muted-foreground">{EMAIL}</p>
            </div>
          </a>
          <div className="border-l border-secondary pl-6 text-sm text-muted-foreground">
            <Info className="mb-2 h-5 w-5 text-primary" />
            Questions about the system, serums or business plan? Choose a topic so we can understand
            what you need.
          </div>
        </aside>
      </Section>
    </>
  );
}

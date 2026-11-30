import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Section, Eyebrow, seo } from "@/components/site";
import { Button } from "@/components/ui/button";
import { investorMarketEstimate } from "@/lib/investor-opportunity";
import { Cite, References } from "@/components/references";
const investorReferences = ["C", "P"] as const;
export const Route = createFileRoute("/investors")({
  staticData: { sitemap: true },
  head: () =>
    seo(
      "For Investors — Cavinova Skincare Delivery Opportunity",
      "Explore Cavinova’s needle-free professional skincare concept, delivery-led opportunity and planned equipment, recurring consumables and wholesale home-care model.",
    ),
  component: Investors,
});
function Investors() {
  return (
    <div className="investor-theme bg-background text-foreground">
      <Section>
        <Eyebrow>For investors</Eyebrow>
        <h1 className="mt-6 max-w-4xl text-5xl leading-tight sm:text-6xl">
          Be part of the skincare revolution.
        </h1>
        <p className="mt-6 max-w-3xl text-lg leading-relaxed text-muted-foreground">
          The next breakthrough in skincare isn’t an ingredient. It’s delivery. That’s the vision
          behind Cavinova: a needle-free professional treatment designed to enhance topical
          ingredient delivery through ultrasound and acoustically responsive microbubbles.
        </p>
        <p className="mt-5 max-w-3xl text-lg leading-relaxed text-muted-foreground">
          A customizable facial. A platform for multiple formulations. A business built around
          professional equipment, recurring treatment supplies and home care that extends the
          provider relationship beyond the treatment room.
        </p>
        <p className="mt-5 max-w-3xl text-sm leading-relaxed text-muted-foreground">
          Independent laboratory studies explore ultrasound and microbubble-assisted delivery;
          they do not validate Cavinova’s treatment.
          <Cite ids={investorReferences} order={investorReferences} />
        </p>
        <Button
          asChild
          variant="outline"
          className="mt-7 min-h-12 border-teal bg-transparent px-6 text-foreground hover:bg-accent"
        >
          <Link to="/contact" search={{ interest: "investment" }}>
            Request Investor Materials <ArrowRight aria-hidden />
          </Link>
        </Button>
      </Section>
      <Section className="border-t">
        <Eyebrow>Business model</Eyebrow>
        <h2 className="mt-4 text-4xl sm:text-5xl">One platform. Three revenue opportunities.</h2>
        <p className="mt-5 max-w-3xl text-muted-foreground">
          Our planned model connects equipment adoption with repeat professional treatments and
          wholesale home care.
        </p>
        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {[
            [
              "01",
              "Professional equipment",
              "Cavinova treatment systems for professional aesthetic providers, bringing ultrasound and serum preparation into one customizable facial workflow.",
            ],
            [
              "02",
              "Recurring professional consumables",
              "Professional serums and microbubble consumables for each treatment, creating a recurring supply relationship as providers serve returning clients.",
            ],
            [
              "03",
              "Wholesale home care",
              "Separate home-care serums and moisturizers offered wholesale to professional aesthetic providers for retail to their clients.",
            ],
          ].map(([number, title, body]) => (
            <article key={title} className="border-t border-teal pt-5">
              <Eyebrow>{number}</Eyebrow>
              <h3 className="mt-3 text-3xl">{title}</h3>
              <p className="mt-4 leading-relaxed text-muted-foreground">{body}</p>
            </article>
          ))}
        </div>
      </Section>
      <Section className="border-t">
        <Eyebrow>The market opportunity</Eyebrow>
        <h2 className="mt-4 text-4xl sm:text-5xl">A new opportunity for professional skincare.</h2>
        <p className="mt-5 font-serif text-6xl text-primary sm:text-7xl">
          ≈{investorMarketEstimate.usProfessionalAestheticLocations.toLocaleString("en-US")}
        </p>
        <p className="mt-4 max-w-3xl text-muted-foreground">
          U.S. professional aesthetic locations, including spas, medspas, cosmetic dermatology,
          plastic surgery and aesthetic centers—a broad audience for a delivery-focused treatment
          platform.
        </p>
        <p className="mt-3 text-xs text-muted-foreground">
          Cavinova company market estimate · Approximate location count, not confirmed demand or customers.
        </p>
      </Section>
      <Section className="border-t">
        <Eyebrow>Awareness &amp; professional outreach</Eyebrow>
        <h2 className="mt-4 text-4xl sm:text-5xl">Build interest. Connect with providers.</h2>
        <p className="mt-5 max-w-3xl text-muted-foreground">
          Our growth strategy brings consumer awareness and professional outreach together.
        </p>
        <div className="mt-8 grid gap-8 md:grid-cols-2">
          <div className="border-t pt-5">
            <h3 className="text-3xl">Create consumer awareness</h3>
            <p className="mt-4 text-muted-foreground">
              Social media, planned influencer partnerships and targeted advertising would introduce
              the Cavinova facial and help consumers discover the delivery-focused concept.
            </p>
          </div>
          <div className="border-t pt-5">
            <h3 className="text-3xl">Reach professional aesthetic providers</h3>
            <p className="mt-4 text-muted-foreground">
              Planned sales-team outreach, trade shows and professional education would introduce
              the system, explain the treatment workflow and support provider adoption.
            </p>
          </div>
        </div>
        <p className="mt-8 max-w-3xl text-muted-foreground">
          A proposed provider locator would help consumers find participating locations. Geographic
          interest signals would guide sales targeting—not serve as proof of bookings.
        </p>
      </Section>
      <Section className="border-t">
        <Eyebrow>Provider relationships</Eyebrow>
        <h2 className="mt-4 text-4xl sm:text-5xl">Support the next treatment. And the next.</h2>
        <p className="mt-5 max-w-3xl text-lg text-muted-foreground">
          Planned treatment tracking, inventory reminders and optional replenishment would help
          providers manage supplies and stay connected to Cavinova as their treatment menus grow.
          Professional education and a choice of formulations would support the ongoing relationship.
        </p>
      </Section>
      <Section className="border-t">
        <Eyebrow>Investor resources</Eyebrow>
        <h2 className="mt-4 text-4xl sm:text-5xl">Explore the opportunity with us.</h2>
        <p className="mt-5 max-w-2xl text-muted-foreground">
          Request investor materials and connect with the team behind Cavinova.
          This is an information request, not a securities offer.
        </p>
        <Button asChild className="mt-7 min-h-12 px-6">
          <Link to="/contact" search={{ interest: "investment" }}>
            Request Investor Materials <ArrowRight aria-hidden />
          </Link>
        </Button>
      </Section>
      <References ids={investorReferences} order={investorReferences} />
    </div>
  );
}

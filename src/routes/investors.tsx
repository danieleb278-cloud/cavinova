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
      "Explore Cavinova’s needle-free professional skincare concept, delivery-led opportunity and academic commercialization analysis of a proposed equipment, consumables and home-care business model.",
    ),
  component: Investors,
});
function Investors() {
  return (
    <div className="investor-theme bg-background text-foreground">
      <Section>
        <Eyebrow>For investors</Eyebrow>
        <h1 className="mt-6 max-w-4xl text-5xl leading-tight sm:text-6xl">
          Imagine the next skincare revolution.
        </h1>
        <p className="mt-6 max-w-3xl text-lg leading-relaxed text-muted-foreground">
          The future of skincare is delivery. That’s the vision
          behind Cavinova’s academic business concept: a proposed needle-free professional treatment
          intended to enhance topical
          ingredient delivery through ultrasound and acoustically responsive microbubbles.
        </p>
        <p className="mt-5 max-w-3xl text-lg leading-relaxed text-muted-foreground">
          A customizable facial. A platform for multiple formulations. A proposed business built around
          professional equipment, recurring treatment supplies and home care that could extend the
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
            Request Project Materials <ArrowRight aria-hidden />
          </Link>
        </Button>
      </Section>
      <Section className="border-t">
        <Eyebrow>Business model</Eyebrow>
        <h2 className="mt-4 text-4xl sm:text-5xl">One platform. Three revenue opportunities.</h2>
        <p className="mt-5 max-w-3xl text-muted-foreground">
          The academic business model would connect equipment adoption with repeat professional treatments and
          wholesale home care. Growth would come from both new provider accounts and greater
          treatment utilization at existing accounts: repeat facials would create repeat demand
          for professional serums and microbubble supplies within the proposed model.
        </p>
        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {[
            [
              "01",
              "Professional equipment",
              "Proposed Cavinova treatment systems for professional aesthetic providers, combining ultrasound and serum preparation in a conceptual facial workflow.",
            ],
            [
              "02",
              "Recurring professional consumables",
              "Proposed professional serums and microbubble consumables for each treatment, with a potential recurring supply model.",
            ],
            [
              "03",
              "Wholesale home care",
              "Separate home-care serums and moisturizers that a future venture could offer wholesale to professional aesthetic providers for client retail.",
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
          Company market estimate for the proposed venture · Prepared by the Cavinova capstone team; not confirmed demand or customers.
        </p>
      </Section>
      <Section className="border-t">
        <Eyebrow>Awareness &amp; professional outreach</Eyebrow>
        <h2 className="mt-4 text-4xl sm:text-5xl">Delivery changes everything.</h2>
        <p className="mt-5 max-w-3xl text-muted-foreground">
          The proposed growth strategy brings consumer awareness and professional outreach together.
        </p>
        <div className="mt-8 grid gap-8 md:grid-cols-2">
          <div className="border-t pt-5">
            <h3 className="text-3xl">Create consumer awareness</h3>
            <p className="mt-4 text-muted-foreground">
              Social media, potential influencer partnerships and targeted advertising would introduce
              the Cavinova facial and help consumers discover the delivery-focused concept.
            </p>
          </div>
          <div className="border-t pt-5">
            <h3 className="text-3xl">Reach professional aesthetic providers</h3>
            <p className="mt-4 text-muted-foreground">
              Proposed sales-team outreach, trade shows and professional education would introduce
              the system, explain the treatment workflow and support provider adoption.
            </p>
          </div>
        </div>
        <p className="mt-8 max-w-3xl text-muted-foreground">
          A conceptual provider locator could connect consumers with providers if the venture were
          commercialized. Geographic interest signals could guide future sales targeting—not serve
          as proof of bookings or an existing provider network.
        </p>
        <Button asChild variant="link" className="mt-4 px-0">
          <Link to="/find-a-provider">Explore the provider locator concept <ArrowRight aria-hidden /></Link>
        </Button>
      </Section>
      <Section className="border-t">
        <Eyebrow>Provider relationships</Eyebrow>
        <h2 className="mt-4 text-4xl sm:text-5xl">Support the next treatment. And the next.</h2>
        <p className="mt-5 max-w-3xl text-lg text-muted-foreground">
          Conceptual treatment tracking, inventory reminders and optional replenishment would help
          providers manage supplies and stay connected to Cavinova as their treatment menus grow.
          Professional education and interchangeable serum choices would support the ongoing
          relationship. The proposed opportunity is not only to place more systems, but to support
          regular use of each system and repeat supply orders—without assuming guaranteed
          treatment volumes or provider retention.
        </p>
      </Section>
      <Section className="border-t">
        <Eyebrow>Academic project resources</Eyebrow>
        <h2 className="mt-4 text-4xl sm:text-5xl">Explore the opportunity with us.</h2>
        <p className="mt-5 max-w-2xl text-muted-foreground">
          Request the academic business-plan materials and connect with the Cavinova capstone team.
          This is a project-information request, not an investment solicitation.
        </p>
        <Button asChild className="mt-7 min-h-12 px-6">
          <Link to="/contact" search={{ interest: "investment" }}>
            Request Project Materials <ArrowRight aria-hidden />
          </Link>
        </Button>
      </Section>
      <References ids={investorReferences} order={investorReferences} />
    </div>
  );
}

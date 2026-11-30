import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Section, Eyebrow, seo } from "@/components/site";
import { Button } from "@/components/ui/button";
import { openingCapital, commercialRoadmap } from "@/lib/venture-plans";
export const Route = createFileRoute("/investors")({
  staticData: { sitemap: true },
  head: () =>
    seo(
      "For Investors — Cavinova Venture & Development Plan",
      "Review Cavinova’s planned revenue streams, independent-spa market entry, $90,000 opening-capital target and conditional 60-month roadmap.",
    ),
  component: Investors,
});
const dollars = (n: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(n);
function Investors() {
  return (
    <div className="investor-theme bg-background text-foreground">
      <Section>
        <Eyebrow>For investors</Eyebrow>
        <h1 className="mt-6 max-w-4xl text-5xl leading-tight sm:text-6xl">
          Validate the platform.
          <br />
          Build the business.
        </h1>
        <p className="mt-6 max-w-3xl text-lg leading-relaxed text-muted-foreground">
          The business opportunity is a delivery platform that could support multiple serum
          formulations. Scaling requires validated performance, reliable manufacturing and provider
          demand.
        </p>
        <p className="mt-5 max-w-3xl text-lg leading-relaxed text-muted-foreground">
          Equipment, recurring treatment supplies and wholesale home care form the planned revenue
          model. Each needs tested costs, pricing and adoption assumptions.
        </p>
        <p className="mt-5 max-w-3xl text-sm text-muted-foreground">
          All capital sources, revenue streams and milestones below are plans—not secured funding or
          completed results.
        </p>
        <Button
          asChild
          variant="outline"
          className="mt-7 min-h-12 border-teal bg-transparent px-6 text-foreground hover:bg-accent"
        >
          <Link to="/contact" search={{ interest: "investment" }}>
            Request investor information <ArrowRight aria-hidden />
          </Link>
        </Button>
      </Section>
      <Section className="border-t">
        <Eyebrow>Business model</Eyebrow>
        <h2 className="mt-4 text-4xl sm:text-5xl">One system. Three potential revenue streams.</h2>
        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {[
            [
              "01",
              "Professional equipment",
              "Professional systems for spa providers. Equipment pricing and terms remain to be set.",
            ],
            [
              "02",
              "Recurring professional consumables",
              "Serums and microbubble supplies for repeat treatments. Reordering and unit economics need validation.",
            ],
            [
              "03",
              "Wholesale home care",
              "Separate home-care serums and moisturizers sold through spas. Formulation feasibility, demand and margins need testing.",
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
        <Eyebrow>Market entry & segments</Eyebrow>
        <h2 className="mt-4 text-4xl sm:text-5xl">Market entry strategy</h2>
        <div className="mt-8 grid gap-8 md:grid-cols-2">
          <div>
            <h3 className="text-2xl">First: independent spas</h3>
            <p className="mt-4 text-muted-foreground">
              Start with independent day spas and skincare businesses in New Jersey and nearby
              markets. Early evaluations would test workflow fit, provider needs and adoption
              barriers.
            </p>
          </div>
          <div>
            <h3 className="text-2xl">Later: qualified clinical settings and chains</h3>
            <p className="mt-4 text-muted-foreground">
              Later expansion may include qualified med spas, cosmetic dermatology and chains,
              subject to validated use and applicable requirements. No partnerships are secured.
            </p>
          </div>
        </div>
      </Section>
      <Section className="border-t">
        <Eyebrow>Planning figures · Not secured funding</Eyebrow>
        <h2 className="mt-4 text-3xl sm:text-4xl">Planned opening capital</h2>
        <p className="mt-5 font-serif text-6xl text-primary sm:text-7xl">
          {dollars(openingCapital.total)}
        </p>
        <p className="mt-4 max-w-3xl text-muted-foreground">
          A $90,000 planning target—not secured funding or a funding ask. Initial work would fund a
          device prototype, two experimental serum formulations and early system testing.
        </p>
        <dl className="mt-8 grid gap-8 sm:grid-cols-2">
          <div className="border-t pt-5">
            <dt className="text-sm text-muted-foreground">Planned founder contribution</dt>
            <dd className="mt-2 font-serif text-4xl">{dollars(openingCapital.founders)}</dd>
          </div>
          <div className="border-t pt-5">
            <dt className="text-sm text-muted-foreground">
              Planned friends &amp; family contribution
            </dt>
            <dd className="mt-2 font-serif text-4xl">{dollars(openingCapital.friendsAndFamily)}</dd>
          </div>
        </dl>
      </Section>
      <Section className="border-t">
        <Eyebrow>Conditional commercial roadmap · 60 months</Eyebrow>
        <h2 className="mt-4 text-4xl sm:text-5xl">Build evidence before scale.</h2>
        <p className="mt-5 max-w-3xl text-muted-foreground">
          Month ranges run from an assumed project start, not fixed launch dates. Progress depends
          on testing, resources, IP access and regulatory requirements.
        </p>
        <ol className="mt-10 divide-y">
          {commercialRoadmap.map((stage) => (
            <li key={stage.phase} className="grid gap-4 py-6 md:grid-cols-[12rem_1fr]">
              <Eyebrow>
                Months {stage.months[0]}–{stage.months[1]} · Target
              </Eyebrow>
              <div>
                <h3 className="text-3xl">{stage.phase}</h3>
                <p className="mt-3 max-w-3xl text-muted-foreground">{stage.goal}</p>
              </div>
            </li>
          ))}
        </ol>
        <p className="mt-5 text-sm text-muted-foreground">
          Three initial serum families are planned to expand toward five, including Texture &amp;
          Polish and premium Glass Skin. Home-care formulations will be developed separately.
        </p>
      </Section>
      <Section className="border-t">
        <Eyebrow>What must be resolved</Eyebrow>
        <h2 className="mt-4 text-4xl">Key development risks</h2>
        <p className="mt-5 max-w-3xl text-muted-foreground">
          Stability, delivery, skin safety, manufacturing costs and professional demand remain
          unresolved. Cavinova does not own or license US20250073439A1 and has no regulatory
          approval. No forecasts or returns are promised.
        </p>
        <Button asChild variant="link" className="mt-5 px-0">
          <Link to="/development">
            See the testing plan <ArrowRight aria-hidden />
          </Link>
        </Button>
      </Section>
      <Section className="border-t">
        <Eyebrow>Investor resources</Eyebrow>
        <h2 className="mt-4 text-4xl sm:text-5xl">Talk to the team</h2>
        <p className="mt-5 max-w-2xl text-muted-foreground">
          Ask about the business plan, development assumptions or available materials for review.
          This is an information request, not a securities offer.
        </p>
        <Button asChild className="mt-7 min-h-12 px-6">
          <Link to="/contact" search={{ interest: "investment" }}>
            Request investor information <ArrowRight aria-hidden />
          </Link>
        </Button>
      </Section>
    </div>
  );
}

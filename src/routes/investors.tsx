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
      "Cavinova’s delivery-platform thesis across formulations, subject to validation, with proposed revenue streams, regional entry and a conditional development roadmap.",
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
        <Eyebrow>For investors · Planning, not performance</Eyebrow>
        <h1 className="mt-6 max-w-4xl text-5xl leading-tight sm:text-6xl">
          A delivery-platform thesis.
          <br />A disciplined path to proof.
        </h1>
        <p className="mt-6 max-w-3xl text-lg leading-relaxed text-muted-foreground">
          Skincare has long pursued the next breakthrough ingredient. Cavinova explores a different
          frontier: delivery innovation. Our investor thesis is the potential for a delivery
          platform across targeted formulations, subject to formulation-specific and system-level
          validation—not the mere combination of three components.
        </p>
        <p className="mt-5 max-w-3xl text-lg leading-relaxed text-muted-foreground">
          The proposed approach pairs acoustically responsive microbubbles with ultrasound and
          professional serum. Ingredients still matter; the protective skin barrier and formulation
          properties make delivery a research question, not a promise. Compatibility, safety,
          performance and commercial potential must be evaluated for each configuration before
          broader platform claims can be made.
        </p>
        <p className="mt-5 max-w-3xl text-muted-foreground">
          “The next breakthrough in skincare isn’t an ingredient. It’s delivery.” is our brand
          thesis—not proof of scientific superiority, universal compatibility or better results than
          conventional skincare. Delivery alone does not determine efficacy.
        </p>
        <p className="mt-5 max-w-3xl text-sm text-muted-foreground">
          A pre-commercial Rutgers MBS Capstone venture. All stages, revenue streams and capital
          sources below are proposed plans, not achievements or commitments.
        </p>
      </Section>
      <Section className="border-t">
        <Eyebrow>The proposed business model</Eyebrow>
        <h2 className="mt-4 text-4xl sm:text-5xl">One system. Three potential revenue streams.</h2>
        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {[
            [
              "01",
              "Professional equipment",
              "A proposed integrated professional system placed with suitable spa providers. Equipment pricing and commercial terms are not established.",
            ],
            [
              "02",
              "Recurring professional consumables",
              "Professional serums and microbubble treatment supplies intended for ongoing use within the integrated facial. Reorder behavior and unit economics need validation.",
            ],
            [
              "03",
              "Wholesale home care",
              "Separate retail serum and moisturizer formulations proposed for spas to recommend for home use. Retail demand, margins and formulation feasibility remain to be tested.",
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
        <h2 className="mt-4 text-4xl sm:text-5xl">
          Start independently.
          <br />
          Learn regionally.
        </h2>
        <div className="mt-8 grid gap-8 md:grid-cols-2">
          <div>
            <h3 className="text-2xl">First: independent spas</h3>
            <p className="mt-4 text-muted-foreground">
              The proposed entry focus is independent day spas and professional skincare businesses
              in New Jersey and the surrounding region. Early work would test provider needs,
              workflow fit and adoption barriers before broader distribution.
            </p>
          </div>
          <div>
            <h3 className="text-2xl">Later: qualified clinical settings and chains</h3>
            <p className="mt-4 text-muted-foreground">
              Subject to validated use, provider qualifications and applicable requirements, later
              segments may include med spas and cosmetic dermatology. Chain partnerships are a
              subsequent expansion option, not the opening strategy. No partners are signed or
              represented as committed.
            </p>
          </div>
        </div>
      </Section>
      <Section className="border-t">
        <Eyebrow>Planned opening capital</Eyebrow>
        <h2 className="mt-4 text-5xl">{dollars(openingCapital.total)}</h2>
        <p className="mt-4 max-w-3xl text-muted-foreground">
          An opening-capital planning target, not secured funding, a valuation or a public funding
          ask. Intended initial work includes a device prototype, two experimental serum
          formulations and early integrated-system feasibility testing.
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
          Month ranges are planning targets measured from an assumed project start, not calendar
          launch dates. Each stage depends on prior findings, resources, intellectual-property
          access and applicable regulatory requirements.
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
        <h2 className="mt-4 text-4xl">The questions are part of the thesis.</h2>
        <p className="mt-5 max-w-3xl text-muted-foreground">
          Formulation stability, acoustic response, delivery, skin tolerability, manufacturability,
          economics and professional demand all require evaluation. Cavinova does not own or license
          US20250073439A1 and has not obtained regulatory approval. No financial forecasts, market
          counts, investment returns or clinical efficacy are asserted here.
        </p>
        <Button asChild variant="link" className="mt-5 px-0">
          <Link to="/development">
            Review the research priorities <ArrowRight aria-hidden />
          </Link>
        </Button>
      </Section>
      <Section className="border-t">
        <Eyebrow>Investor resources</Eyebrow>
        <h2 className="mt-4 text-4xl sm:text-5xl">Start a considered conversation.</h2>
        <p className="mt-5 max-w-2xl text-muted-foreground">
          Ask the capstone team about the venture plan, development assumptions or materials for
          review. This is an inquiry—not an offer of securities, guaranteed access to private
          materials or a downloadable investment package.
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

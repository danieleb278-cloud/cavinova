import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Eyebrow, Section, seo } from "@/components/site";
import { ImageLightbox } from "@/components/image-lightbox";
import deliveryDiagramAsset from "@/assets/investor-four-stage-delivery.webp.asset.json";
import expoBoothAsset from "@/assets/cavinova-expo-booth.webp.asset.json";
import consumerAwarenessAsset from "@/assets/cavinova-consumer-awareness.webp.asset.json";
import partnerProgramAsset from "@/assets/cavinova-premier-partner-program-updated.webp.asset.json";
import equipmentAsset from "@/assets/cavinova-whole-system-hero.webp.asset.json";
import consumablesAsset from "@/assets/cavinova-professional-serum-collection.webp.asset.json";
import homeSkincareAsset from "@/assets/cavinova-combined-skincare-collection.webp.asset.json";
import { Button } from "@/components/ui/button";
import { Cite, References } from "@/components/references";

const investorReferences = ["Topical", "C", "P", "D"] as const;

const providerSettings = [
  "Spas",
  "Med spas",
  "Cosmetic dermatology",
  "Other aesthetic practices",
] as const;

const revenuePillars = [
  {
    image: equipmentAsset.url,
    alt: "Conceptual Cavinova professional equipment and treatment system",
    title: "Professional equipment",
    body: "A proposed treatment system for professional settings, bringing the handpiece, intelligent controls and personalized workflow together.",
  },
  {
    image: consumablesAsset.url,
    alt: "Conceptual Cavinova professional serum consumables",
    title: "Professional consumables",
    body: "Targeted professional serums and preportioned microbubble doses that could create a recurring supply relationship around repeat treatments.",
  },
  {
    image: homeSkincareAsset.url,
    alt: "Conceptual Cavinova take-home skincare collections",
    title: "Wholesale take-home skincare",
    body: "Separate serum-and-moisturizer collections that providers could offer to support their clients’ home skincare routines.",
  },
] as const;

const partnershipIdeas = [
  {
    title: "Cavinova Academy",
    body: "Envisioned onboarding, professional education and continuing learning around the treatment experience.",
  },
  {
    title: "Signature Network",
    body: "Potential consumer referral opportunities, without promised placement, referral volume or provider participation.",
  },
  {
    title: "Partner Portal",
    body: "A conceptual digital destination for education, brand resources, treatment activity and account support.",
  },
  {
    title: "Connected replenishment",
    body: "Envisioned usage insights, inventory reminders and optional reordering to help providers manage supplies.",
  },
  {
    title: "Potential loyalty rewards",
    body: "Possible recognition for continued engagement, with no committed rewards, pricing or program terms.",
  },
] as const;

export const Route = createFileRoute("/investors")({
  staticData: { sitemap: true },
  head: () =>
    seo(
      "For Investors — Cavinova Skincare Delivery Opportunity",
      "Explore Cavinova’s academic commercialization study of a delivery-led professional skincare concept, proposed revenue streams and future partnership ecosystem.",
    ),
  component: Investors,
});

function Investors() {
  return (
    <div className="investor-page bg-background text-foreground">
      <div className="investor-band investor-band-blush">
        <Section className="investor-hero-section grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
          <div>
            <Eyebrow>The investment opportunity</Eyebrow>
            <h1 className="mt-5 max-w-3xl text-5xl leading-[1.05] sm:text-6xl lg:text-7xl">
              The future of skincare is delivery.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              Cavinova explores a new commercial opportunity at the intersection of acoustic
              delivery science, professional aesthetics and personalized skincare.
            </p>
            <Button asChild className="investor-action mt-7 min-h-12 rounded-full px-7">
              <Link to="/contact" search={{ interest: "investment" }}>
                Request Investor Materials <ArrowRight aria-hidden />
              </Link>
            </Button>
            <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
              For academic project review only · Not an investment solicitation.
            </p>
          </div>
          <div className="investor-hero-card p-5 sm:p-6">
            <svg
              viewBox="0 0 600 260"
              role="img"
              aria-label="Illustrative acoustic sound-wave graphic"
              className="block aspect-[30/13] w-full text-teal"
            >
              <defs>
                <linearGradient id="investor-acoustic-wave" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0" stopColor="currentColor" className="text-rose" />
                  <stop offset="0.5" stopColor="currentColor" className="text-primary" />
                  <stop offset="1" stopColor="currentColor" className="text-teal" />
                </linearGradient>
              </defs>
              <path d="M30 130H570" stroke="currentColor" strokeWidth="1" opacity="0.4" />
              {Array.from({ length: 43 }, (_, index) => {
                const distance = Math.abs(index - 21);
                const height = 12 + 172 * Math.exp(-(distance * distance) / 80) * (0.65 + 0.35 * Math.cos(index * 0.9));
                return (
                  <rect
                    key={index}
                    x={44 + index * 12}
                    y={130 - height / 2}
                    width={5}
                    height={height}
                    rx={2.5}
                    fill="url(#investor-acoustic-wave)"
                  />
                );
              })}
            </svg>
            <p className="mt-5 font-serif text-3xl leading-tight sm:text-4xl">Beyond the surface.</p>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              A delivery-led professional skincare concept connecting scientific inquiry,
              personalized treatments and a future brand ecosystem.
            </p>
            <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
              Illustrative acoustic graphic · Not measured Cavinova output
            </p>
          </div>
        </Section>
      </div>

      <Section>
        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div>
            <Eyebrow>Delivery-led innovation</Eyebrow>
            <h2 className="mt-4 max-w-md text-4xl leading-tight sm:text-5xl">
              A different frontier for skincare
            </h2>
            <figure className="mt-6 overflow-hidden rounded-lg border">
              <ImageLightbox
                src={deliveryDiagramAsset.url}
                title="Illustrative four-stage science diagram: application, acoustic activation, temporary pathway formation and enhanced delivery"
                width={1600}
                height={900}
              />
              <figcaption className="px-4 py-3 text-xs leading-relaxed text-muted-foreground">
                Illustrative mechanism under specific research conditions—not Cavinova safety,
                efficacy or performance. Ingredient examples are not confirmed Cavinova formulations.
              </figcaption>
            </figure>
          </div>
          <div className="max-w-2xl space-y-5 leading-relaxed text-muted-foreground">
            <p>
              Skincare has long advanced through ingredient discovery and formulation. Yet every
              topical formula still has to contend with the skin’s protective barrier. Cavinova
              shifts the commercial question from which ingredient comes next to how delivery
              itself could create a differentiated professional experience.
              <Cite ids={["Topical"]} order={investorReferences} />
            </p>
            <p>
              Laboratory research into ultrasound and acoustically responsive microbubbles provides
              a scientific starting point for that exploration. It does not establish the efficacy,
              safety or performance of a Cavinova product.
              <Cite ids={["C", "P"]} order={investorReferences} />
            </p>
            <p className="text-sm">
              The technical reference includes U.S. Patent Application Publication US20250073439A1,
              invented by John H. Shadduck. Cavinova and its team do not own or license this
              intellectual property.
              <Cite ids={["D"]} order={investorReferences} />
            </p>
            <Button asChild variant="link" className="h-auto min-h-11 px-0">
              <Link to="/science">
                Explore the underlying science <ArrowRight aria-hidden />
              </Link>
            </Button>
          </div>
        </div>
      </Section>

      <div className="investor-band investor-band-champagne">
        <Section>
          <div className="grid items-start gap-8 lg:grid-cols-[1fr_1fr] lg:gap-16">
            <div>
              <Eyebrow>Professional aesthetic providers</Eyebrow>
              <h2 className="mt-4 max-w-xl text-4xl leading-tight sm:text-5xl">
                An established market. A new opportunity.
              </h2>
              <p className="mt-5 max-w-xl leading-relaxed text-muted-foreground">
                Cavinova’s proposed audience is the professional aesthetic provider: a business
                that could evaluate a delivery-focused facial within its own service menu,
                operating requirements and regulatory context.
              </p>
            </div>
            <div>
              <ul className="grid gap-3 sm:grid-cols-2">
                {providerSettings.map((setting) => (
                  <li
                    key={setting}
                    className="rounded-2xl border bg-card/60 px-5 py-5 font-serif text-2xl"
                  >
                    {setting}
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
                These categories define an audience for further commercialization study—not
                verified demand, provider participation or market size.
              </p>
            </div>
          </div>
        </Section>
      </div>

      <Section>
        <div className="max-w-3xl">
          <Eyebrow>Proposed business model</Eyebrow>
          <h2 className="mt-4 text-4xl leading-tight sm:text-5xl">
            One system. Multiple revenue opportunities.
          </h2>
          <p className="mt-5 leading-relaxed text-muted-foreground">
            The academic model connects a professional treatment platform with recurring supplies
            and a separate retail relationship. Each stream remains hypothetical and subject to
            technical, market and operational validation.
          </p>
        </div>
        <div className="mt-9 grid gap-5 md:grid-cols-3">
          {revenuePillars.map((pillar) => (
            <article key={pillar.title} className="overflow-hidden rounded-lg border bg-card/55 shadow-soft">
              <ImageLightbox src={pillar.image} title={pillar.alt} proportionalPreview />
              <div className="p-6">
                <h3 className="text-3xl leading-tight">{pillar.title}</h3>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{pillar.body}</p>
              </div>
            </article>
          ))}
        </div>
        <p className="mt-4 text-xs text-muted-foreground">Conceptual product graphics · Not commercially available</p>
      </Section>

      <div className="investor-band investor-band-aqua">
        <Section>
          <div className="max-w-3xl">
            <Eyebrow>Two complementary channels</Eyebrow>
            <h2 className="mt-4 text-4xl leading-tight sm:text-5xl">
              Connecting consumer demand with professional adoption.
            </h2>
          </div>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            <article className="rounded-2xl border bg-card/60 p-6 sm:p-7">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Consumer</p>
              <h3 className="mt-3 text-3xl">Build awareness</h3>
              <figure className="mt-5 overflow-hidden rounded-lg border">
                <ImageLightbox
                  src={consumerAwarenessAsset.url}
                  title="Illustrative consumer awareness photo of a woman looking at her phone"
                  proportionalPreview
                  width={1536}
                  height={1024}
                />
                <figcaption className="px-4 py-3 text-xs text-muted-foreground">
                  Illustrative consumer photo · Not a Cavinova customer or treatment result
                </figcaption>
              </figure>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                Social media, targeted digital marketing and potential creator partnerships could
                introduce the delivery-focused experience and help consumers discover the concept.
              </p>
            </article>
            <article className="rounded-2xl border bg-card/60 p-6 sm:p-7">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Professional</p>
              <h3 className="mt-3 text-3xl">Support adoption</h3>
              <figure className="mt-5 overflow-hidden rounded-lg border">
                <ImageLightbox
                  src={expoBoothAsset.url}
                  title="Conceptual Cavinova expo booth with visitors and a skincare display"
                  proportionalPreview
                  width={1536}
                  height={1024}
                />
                <figcaption className="px-4 py-3 text-xs text-muted-foreground">
                  Illustrative expo concept · Not an actual Cavinova event or partnership
                </figcaption>
              </figure>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                Direct sales, trade shows, professional education and demonstrations could help
                providers understand the concept, workflow and training requirements.
              </p>
            </article>
          </div>
          <div className="mt-6 border-l-2 border-primary pl-5 sm:pl-7">
            <h3 className="text-2xl">Geographic interest insights</h3>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted-foreground">
              Envisioned ZIP-based interest insights could highlight geographic patterns in
              consumer and professional curiosity, helping a future venture assess demand and
              prioritize outreach. They would not represent bookings, provider participation or
              sales.
            </p>
            <Button asChild variant="link" className="mt-2 h-auto min-h-11 px-0">
              <Link to="/find-a-provider">
                Explore the locator concept <ArrowRight aria-hidden />
              </Link>
            </Button>
          </div>
        </Section>
      </div>

      <Section>
        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
          <div>
            <Eyebrow>Future strategic concept</Eyebrow>
            <h2 className="mt-4 text-4xl leading-tight sm:text-5xl">
              Designed for lasting partnerships.
            </h2>
            <p className="mt-5 leading-relaxed text-muted-foreground">
              These ideas explore how a future Cavinova venture could support continued
              professional engagement. They are not committed launch features, are not included in
              current base financial projections and carry no promised commercial terms.
            </p>
            <div className="mt-7">
              <h3 className="text-2xl">Proposed Premier Partners</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Envisioned recognition levels connected to engagement, education and standards.
              </p>
              <figure className="mt-5 overflow-hidden rounded-2xl border bg-card">
                <ImageLightbox
                  src={partnerProgramAsset.url}
                  title="Conceptual Cavinova Premier Partner tier seals: Silver, Gold, Platinum and Elite"
                  width={1600}
                  height={900}
                />
                <figcaption className="px-4 py-3 text-xs text-muted-foreground">
                  Conceptual program graphic · Proposed recognition levels only, not an offered
                  program or committed terms
                </figcaption>
              </figure>
            </div>
          </div>
          <div className="grid gap-x-7 sm:grid-cols-2">
            {partnershipIdeas.map((idea) => (
              <article key={idea.title} className="border-t py-5">
                <h3 className="text-2xl">{idea.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{idea.body}</p>
              </article>
            ))}
            <div className="flex items-end border-t py-5">
              <Button asChild variant="outline" className="min-h-11 rounded-full px-5">
                <Link to="/opportunity">
                  Explore For Professionals <ArrowRight aria-hidden />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </Section>

      <div className="investor-band investor-band-blush">
        <Section>
          <div className="mx-auto max-w-3xl text-center">
            <Eyebrow>Beyond the professional facial</Eyebrow>
            <h2 className="mt-4 text-4xl leading-tight sm:text-5xl">
              A vision for growth beyond the treatment room
            </h2>
            <p className="mx-auto mt-5 max-w-2xl leading-relaxed text-muted-foreground">
              The longer-term brand vision explores coordinated home skincare, sensory collections
              and future beauty rituals that could extend Cavinova beyond a single professional
              service.
            </p>
            <Button asChild variant="link" className="mt-4 h-auto min-h-11 px-0">
              <Link to="/vision">
                Discover Our Vision <ArrowRight aria-hidden />
              </Link>
            </Button>
          </div>
        </Section>
      </div>

      <Section>
        <div className="grid items-center gap-8 border-t pt-9 lg:grid-cols-[1fr_auto] lg:gap-14">
          <div className="max-w-3xl">
            <Eyebrow>Meet the capstone team</Eyebrow>
            <h2 className="mt-4 text-4xl leading-tight sm:text-5xl">Explore the opportunity with us</h2>
            <p className="mt-5 leading-relaxed text-muted-foreground">
              Meet the team behind this Rutgers MBS Capstone and request investor materials for
              academic project review. Cavinova is a conceptual commercialization study, not an
              operating company, and this inquiry is not an investment solicitation.
            </p>
            <Button asChild variant="link" className="mt-3 h-auto min-h-11 px-0">
              <Link to="/team">
                Meet the Cavinova Team <ArrowRight aria-hidden />
              </Link>
            </Button>
          </div>
          <Button asChild className="investor-action min-h-12 rounded-full px-7">
            <Link to="/contact" search={{ interest: "investment" }}>
              Request Investor Materials <ArrowRight aria-hidden />
            </Link>
          </Button>
        </div>
      </Section>

      <References ids={investorReferences} order={investorReferences} />
    </div>
  );
}

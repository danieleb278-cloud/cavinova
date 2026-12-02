import { createFileRoute, Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { ArrowRight, Droplet, FlaskConical, Layers, Sparkles, Waves } from "lucide-react";
import { Eyebrow, Section, seo } from "@/components/site";
import { Artwork } from "@/components/artwork";
import { ImageLightbox } from "@/components/image-lightbox";
import { Button } from "@/components/ui/button";
import { ProfessionalCalculator } from "@/components/professional-calculator";
import { Cite, References, ReferencesLink } from "@/components/references";
import boosterWandAsset from "@/assets/take-home-booster-wand.png.asset.json";
import starterPackageAsset from "@/assets/professional-starter-package.png.asset.json";
import spaBagExchange from "@/assets/cavinova-luxury-spa-bag-exchange.webp.asset.json";
import { professionalWorkflow } from "@/lib/professional-workflow";

export const Route = createFileRoute("/opportunity")({
  staticData: { sitemap: true },
  head: () =>
    seo(
      "For Professionals — Cavinova",
      "Explore Cavinova’s conceptual facial workflow, proposed starter package and home-care business model, with an illustrative service-economics calculator.",
    ),
  component: Opportunity,
});

const landscape = "/images/opportunity/treatment-landscape.webp";
const professionalReferences = ["H", "M", "U", "C", "P"] as const;
const workflowImage = "/images/platform/rear-vial-workflow.png";
const workflowAlt =
  "Cavinova concept showing serum and a freeze-dried microbubble tab mixed in a vial, the vial attaching at the rear, and the ultrasound plate resting against the cheek.";

const boosterWand = boosterWandAsset.url;
const boosterWandAlt =
  "Concept rendering of the proposed Cavinova take-home booster wand resting on a stone countertop beside a folded towel.";

const starterPackage = starterPackageAsset.url;
const starterPackageAlt =
  "Concept rendering of the proposed Cavinova professional starter package: the tabletop system with its handpiece, three trial serum bottles, and a pack of nine microbubble doses.";

// Three initial home-care families and two future development concepts.
export const takeHomePairings = [
  { name: "Hydrate & Glow", stage: "starting", icon: Droplet },
  { name: "Smooth & Firm", stage: "starting", icon: Waves },
  { name: "Brighten & Even Tone", stage: "starting", icon: Sparkles },
  { name: "Texture & Polish", stage: "planned", icon: Layers },
  { name: "Glass Skin", stage: "planned", icon: Sparkles },
] as const;

const treatments = [
  {
    title: "Traditional Facials",
    lead: "A familiar experience built around topical skincare.",
    body: "Conventional topical facial services are the reference point for Cavinova’s proposed serum-focused workflow.",
    advantageTitle: "Go Beyond the Traditional Facial.",
    advantageBody:
      "Give clients a reason to upgrade with a signature facial designed around targeted serum options.",
    sources: [],
    x: 22,
  },
  {
    title: "Infusion & Hydradermabrasion",
    lead: "Cleansing and exfoliation.",
    body: "Treatments such as Hydrafacial combine exfoliation, suction-based extraction, and topical serums for a refreshed, hydrated look.",
    advantageTitle: "Make Ingredient Delivery the Priority.",
    advantageBody:
      "A delivery-focused facial designed to sit alongside cleansing and extraction services.",
    sources: ["H"],
    x: 405,
  },
  {
    title: "Microneedling",
    lead: "Advanced treatments can involve needles and recovery time.",
    body: "Microneedling uses controlled punctures and is used for concerns such as fine lines and certain scars. Redness, swelling, and sensitivity can follow. Provider requirements vary by procedure and jurisdiction.",
    advantageTitle: "Advanced Skincare. No Needles Required.",
    advantageBody:
      "A needle-free facial concept with formulation goals for hydration, smoothness and more even-looking tone.",
    sources: ["M"],
    x: 776,
  },
  {
    title: "Energy-Based Aesthetics",
    lead: "Technology for different treatment goals.",
    body: "The FDA lists a focused-ultrasound device category for aesthetic use. This is distinct from Cavinova’s proposed topical serum workflow.",
    advantageTitle: "Advanced Technology. Focused on Skincare.",
    advantageBody:
      "Acoustic technology designed around serum application and cosmetic skincare goals.",
    sources: ["U"],
    x: 1150,
  },
] as const;

function Heading({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children?: ReactNode;
}) {
  return (
    <div className="max-w-4xl">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="mt-3 text-balance text-4xl leading-tight sm:text-5xl">{title}</h2>
      {children && (
        <div className="mt-5 space-y-3 leading-relaxed text-muted-foreground">{children}</div>
      )}
    </div>
  );
}

function Opportunity() {
  return (
    <>
      <div className="bg-hero">
        <Section>
          <Eyebrow>For professionals</Eyebrow>
          <h1 className="mt-4 max-w-5xl text-balance text-4xl leading-tight sm:text-5xl xl:text-6xl">
            Expand your treatment menu
          </h1>
          <div className="mt-5 max-w-3xl space-y-3 text-lg leading-relaxed text-muted-foreground">
            <p>
              Explore a signature facial concept for professional aesthetic providers, with preparation
              steps, treatment controls, usage reminders and illustrative service economics.
            </p>
            <p>
              Three proposed serum options would customize one facial for professional aesthetic
              providers, including spas, medspas, dermatology and aesthetic centers.
            </p>
          </div>
          <Button asChild className="mt-6 min-h-11 rounded-md">
            <Link to="/platform">
              See the facial workflow <ArrowRight aria-hidden />
            </Link>
          </Button>
          <figure className="mt-8">
            <img
              src={spaBagExchange.url}
              alt="Concept rendering of a spa employee at a marble reception counter handing a client a branded Cavinova bag filled with tissue paper"
              width={1536}
              height={1024}
              className="block h-auto w-full"
            />
            <figcaption className="mt-3 text-xs text-muted-foreground">
              Conceptual spa imagery · Not a Cavinova treatment, product or result
            </figcaption>
          </figure>
        </Section>
      </div>

      <Section>
        <Heading
          eyebrow="The professional skincare landscape"
          title="Your clients already love facials. Give them a reason to upgrade."
        >
          <p>
            From traditional facials to advanced aesthetic services, spas have more options than
            ever. The Cavinova concept proposes a signature facial centered on targeted skincare
            ingredients clients already know.
          </p>
        </Heading>
        <div className="mt-7 grid gap-5 md:grid-cols-2">
          {treatments.map(({ title, lead, body, advantageTitle, advantageBody, sources, x }) => (
            <article
              key={title}
              className="flex flex-col overflow-hidden rounded-md border bg-card"
            >
              <Artwork src={landscape} height={650} frame={[x, 260, 358, 154]} alt="" />
              <p className="px-5 pt-3 text-xs text-muted-foreground">
                Illustrative treatment image · Not a Cavinova treatment
              </p>
              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <h3 className="text-balance text-2xl">{title}</h3>
                <p className="mt-2 font-semibold">{lead}</p>
                <p className="mb-4 mt-2 leading-relaxed text-muted-foreground">
                  {body}
                  {sources.length > 0 && <Cite ids={sources} order={professionalReferences} />}
                </p>
                <div className="mt-auto border-t border-secondary pt-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal-deep">
                    The Cavinova Advantage
                  </p>
                  <h4 className="mt-1.5 text-base font-semibold">{advantageTitle}</h4>
                  <p className="mt-1 leading-relaxed text-muted-foreground">{advantageBody}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-10 border-t pt-8">
          <div className="max-w-4xl">
            <Eyebrow>Why Choose Cavinova?</Eyebrow>
            <h2 className="mt-3 text-balance text-4xl leading-tight sm:text-5xl">
              More than another facial.
            </h2>
            <div className="mt-5 space-y-3 leading-relaxed text-muted-foreground">
              <p>
                Personalize a signature service with three serum options and a needle-free workflow.
              </p>
              <p className="font-semibold text-foreground">One facial. Three skincare focuses.</p>
            </div>
          </div>
          <Button asChild className="mt-6 min-h-11 rounded-md">
            <Link to="/platform">
              See how the facial works <ArrowRight aria-hidden />
            </Link>
          </Button>
        </div>
      </Section>

      <div id="innovation" className="editorial-blush scroll-mt-24 bg-background text-foreground">
        <Section>
          <Eyebrow>The innovation</Eyebrow>
          <h2 className="mt-4 text-balance text-4xl leading-tight sm:text-5xl">The proposed treatment workflow</h2>
          <figure className="mt-8 hidden overflow-hidden md:block">
            <ImageLightbox src={workflowImage} title={workflowAlt} />
            <figcaption className="mt-3 text-xs text-muted-foreground">
              Conceptual product rendering · Illustrative treatment workflow
            </figcaption>
          </figure>
          <div className="mt-6 md:hidden">
            <figure className="overflow-hidden rounded-md border bg-card">
              <img
                src={workflowImage}
                alt={workflowAlt}
                width={1672}
                height={941}
                loading="lazy"
                className="block h-auto w-full"
              />
              <figcaption className="px-4 py-3 text-xs text-muted-foreground">
                Conceptual product rendering · Illustrative treatment workflow
              </figcaption>
            </figure>

          </div>
          <dl className="mt-6 grid gap-x-8 divide-y md:grid-cols-2">
            {professionalWorkflow.map(({ title, description }) => (
              <div key={title} className="py-5">
                <dt className="font-serif text-2xl">{title}</dt>
                <dd className="mt-3 text-muted-foreground">{description}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-6 grid gap-6 border-t pt-6 sm:grid-cols-3">
            {[
              ["Treatment tracking", "Conceptual treatment records would track serum, duration and usage."],
              ["Usage reminders", "Proposed reminders would support treatment-supply monitoring and inventory planning."],
              ["Optional auto replenishment", "Proposed usage-based reminders could support reorders, with optional automatic fulfillment chosen by a future provider."],
            ].map(([title, description]) => (
              <div key={title}><h3 className="text-2xl">{title}</h3><p className="mt-3 text-sm text-muted-foreground">{description}</p></div>
            ))}
          </div>
          <p className="mt-5 text-xs text-muted-foreground">Conceptual workflow and software features · Operating settings and performance have not been validated.</p>
          <div className="mt-8 max-w-3xl space-y-4 leading-relaxed text-muted-foreground">
            <p>
              The handpiece is designed to combine serum dispensing and ultrasound application.
              Independent lab research informs the concept; Cavinova performance still needs
              testing.
              <Cite ids={["C", "P"]} order={professionalReferences} />
            </p>
          </div>
          <Link
            to="/science"
            className="mt-6 inline-flex min-h-11 items-center gap-2 font-semibold text-foreground underline decoration-primary underline-offset-4"
          >
            Read the mechanism and evidence <ArrowRight aria-hidden className="h-4 w-4" />
          </Link>
          <ReferencesLink />
        </Section>
      </div>

      <Section>
        <Heading eyebrow="The proposed provider ecosystem" title="More than technology. A partner in your growth.">
          <p>
            The academic business concept extends beyond equipment and supplies to education,
            visibility and support for professional aesthetic providers.
          </p>
        </Heading>
        <div className="mt-7 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
          {[
            ["Cavinova Academy", "A proposed education hub for serum selection, the conceptual facial workflow and provider business resources."],
            ["Provider community & spotlights", "An envisioned professional community for sharing experience, with optional provider spotlights—not an existing network or endorsements."],
            ["Marketing support", "Proposed treatment-menu materials, digital content and client-facing resources to help future providers introduce the facial concept."],
            ["Onboarding & ongoing support", "Conceptual onboarding guidance and continuing support for the system, supplies and provider questions."],
            ["Usage-based smart replenishment", "Proposed treatment-usage tracking would inform supply reminders and reorders, with optional automatic fulfillment chosen by the provider."],
          ].map(([title, description]) => (
            <div key={title} className="border-t pt-4">
              <h3 className="text-2xl">{title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{description}</p>
            </div>
          ))}
        </div>
        <p className="mt-5 text-xs text-muted-foreground">Proposed ecosystem features · No academy, provider community or fulfillment service is currently offered.</p>
      </Section>

      <Section>
        <Heading eyebrow="Cavinova at Home" title="Skincare that goes home with your clients">
          <p>
            Pair a home-care serum with its companion moisturizer. The planned starting families are
            Hydrate &amp; Glow, Smooth &amp; Firm, and Brighten &amp; Even Tone, with Texture &amp;
            Polish and premium Glass Skin to follow. The home-care concept calls for separate formulas
            from the professional acoustic serums.
          </p>
          <p>
            The proposed retail model would give spas a matching routine to recommend, connecting the
            facial with everyday skincare.
          </p>
        </Heading>
        <div className="mt-7 space-y-3">
          {(["starting", "planned"] as const).map((stage) => (
            <div key={stage} className="flex flex-wrap items-center gap-2">
              <span
                className={`w-full text-xs font-semibold uppercase tracking-[0.2em] sm:w-auto ${
                  stage === "starting" ? "text-teal-deep" : "text-muted-foreground"
                }`}
              >
                {stage === "starting" ? "Starting with" : "Planned over time"}
              </span>
              {takeHomePairings
                .filter((pairing) => pairing.stage === stage)
                .map(({ name, icon: Icon }) => (
                  <span
                    key={name}
                    className={`inline-flex items-center gap-2 rounded-md border bg-card px-3 py-1.5 text-sm ${
                      stage === "starting" ? "" : "border-dashed"
                    }`}
                  >
                    <Icon aria-hidden className="size-4 text-teal-deep" />
                    {name}
                  </span>
                ))}
            </div>
          ))}
        </div>
        <aside className="mt-6 max-w-3xl overflow-hidden rounded-md border bg-card sm:grid sm:grid-cols-2 sm:items-stretch">
          <figure className="overflow-hidden border-b border-border sm:border-b-0 sm:border-r">
            <ImageLightbox src={boosterWand} title={boosterWandAlt} />
            <figcaption className="px-4 py-3 text-xs text-muted-foreground">
              Conceptual product rendering
            </figcaption>
          </figure>
          <div className="p-5 sm:p-6">
            <p className="inline-flex items-center gap-2 rounded-md border bg-secondary/60 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-teal-deep">
              <FlaskConical aria-hidden className="size-3.5" /> Proposed concept
            </p>
            <h3 className="mt-3 font-serif text-xl font-semibold leading-snug">
              Take-home booster wand
            </h3>
            <p className="mt-2 leading-relaxed text-muted-foreground">
              The business concept includes an optional, battery-powered booster pen for potential use
              with proposed Cavinova home-care serums.
            </p>
          </div>
        </aside>
      </Section>

      <Section>
        <div className="overflow-hidden">
          <div className="pt-8">
            <Eyebrow>Professional Starter Package</Eyebrow>
            <h2 className="mt-3 text-balance text-4xl leading-tight sm:text-5xl">
              A proposed introduction to all three serums.
            </h2>
            <p className="mt-5 max-w-4xl leading-relaxed text-muted-foreground">
              The conceptual starter package would include the professional system, one trial bottle each of
              Hydrate &amp; Glow, Smooth &amp; Firm, and Brighten &amp; Even Tone, plus nine
              individually packaged microbubble doses. The proposed bundle would let a future provider evaluate each serum
              before choosing full-size stock.
            </p>
          </div>
          <figure className="mt-8 overflow-hidden border-y border-border">
            <ImageLightbox src={starterPackage} title={starterPackageAlt} />
            <figcaption className="px-4 py-3 text-xs text-muted-foreground">
              Conceptual product rendering · Illustrative touchscreen interface
            </figcaption>
          </figure>
          <div className="grid gap-6 py-8 sm:grid-cols-2">
            <div>
              <h3 className="text-base font-semibold">Easy to restock</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                The business plan proposes online reordering, refill bundles and optional scheduled
                shipments for serums and treatment supplies.
              </p>
            </div>
            <div>
              <h3 className="text-base font-semibold">A direct line to Cavinova</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                Have a question about the system, starter package, or refills?{" "}
                <Link
                  to="/contact"
                  className="font-semibold text-teal-deep underline decoration-teal-deep/40 underline-offset-4 hover:decoration-teal-deep"
                >
                  Reach the Cavinova team
                </Link>{" "}
                through our website.
              </p>
            </div>
          </div>
        </div>
      </Section>

      <Section>
        <Heading eyebrow="Professional planning tool" title="Calculate your service economics">
          <p>
            Start with the proposed $129, 30-minute facial and 25 monthly treatments at a hypothetical mature
            location. Adjust the inputs for your professional aesthetic practice. This is a planning scenario, not a price quote
            or volume forecast.
          </p>
          <p>
            Enter your cost estimates; Cavinova equipment and supply costs are not verified. Use
            zero only when you mean to exclude a cost.
          </p>
        </Heading>
        <ProfessionalCalculator />
      </Section>

      <Section>
        <div className="border-t pt-8">
          <Heading eyebrow="Investors &amp; partners" title="Let’s talk about your business">
            <p>
              Contact the capstone team about academic business-plan materials, commercialization
              analysis or professional feedback.
            </p>
          </Heading>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button asChild className="min-h-11 rounded-md">
              <Link to="/contact" search={{ interest: "investment" }}>
                Contact the team <ArrowRight aria-hidden />
              </Link>
            </Button>
            <Button asChild variant="outline" className="min-h-11 rounded-md">
              <Link to="/investors">Review the business model</Link>
            </Button>
          </div>
        </div>
      </Section>
      <References ids={professionalReferences} order={professionalReferences} />
    </>
  );
}

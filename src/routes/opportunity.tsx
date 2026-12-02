import { createFileRoute, Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { ArrowRight, Droplet, FlaskConical, Layers, Sparkles, Waves } from "lucide-react";
import { Eyebrow, Section, seo } from "@/components/site";
import { Artwork } from "@/components/artwork";
import { ImageLightbox } from "@/components/image-lightbox";
import { Button } from "@/components/ui/button";
import { ProfessionalCalculator } from "@/components/professional-calculator";
import { Cite, References } from "@/components/references";
import boosterWandAsset from "@/assets/take-home-booster-wand.png.asset.json";
import starterPackageAsset from "@/assets/professional-starter-package.png.asset.json";
import spaBagExchange from "@/assets/cavinova-luxury-spa-bag-exchange.webp.asset.json";
import workflowAsset from "@/assets/cavinova-professional-workflow.webp.asset.json";
import academyAsset from "@/assets/cavinova-academy-workshop.webp.asset.json";
import marketingAsset from "@/assets/cavinova-marketing-studio-workspace.webp.asset.json";
import retailAsset from "@/assets/cavinova-retail-shelf-display.webp.asset.json";
import tierBadgesAsset from "@/assets/cavinova-premier-partner-tier-badges.webp.asset.json";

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
const professionalReferences = ["H", "M", "U"] as const;

const boosterWand = boosterWandAsset.url;
const boosterWandAlt =
  "Concept rendering of the proposed Cavinova take-home booster wand resting on a stone countertop beside a folded towel.";

const starterPackage = starterPackageAsset.url;
const starterPackageAlt =
  "Concept rendering of the proposed Cavinova professional starter package: the tabletop system with its handpiece, three trial serum bottles, and a pack of nine microbubble doses.";

const workflowImage = workflowAsset.url;
const workflowImageAlt =
  "Conceptual four-panel rendering of the proposed Cavinova facial workflow: an aesthetician consulting with a client beside three serum bottles, serum poured into a measuring vial next to a blister pack of doses, the touchscreen console with a handpiece in its dock, and the handpiece glided over a reclining client's cheek.";

const academyImage = academyAsset.url;
const academyImageAlt =
  "Conceptual rendering of four professionals in cream uniforms around a marble table during an envisioned education session, with notebooks, a candle, flowers and three serum bottles on the table.";

const marketingImage = marketingAsset.url;
const marketingImageAlt =
  "Conceptual rendering of envisioned branded marketing resources on a marble table: a counter sign, an open laptop showing a partner portal, brochures, a treatment menu, a phone post, business cards and a shopping bag.";

const retailImage = retailAsset.url;
const retailImageAlt =
  "Conceptual rendering of a backbar display holding three serum-and-moisturizer pairs on tiered marble risers, grouped as Hydrate & Glow, Smooth & Firm and Brighten & Even Tone.";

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

const experienceSteps = [
  {
    title: "Consult & Personalize",
    description:
      "Begin with the client’s skincare focus and choose the proposed serum family for the facial.",
  },
  {
    title: "Prepare serum and microbubble dose",
    description:
      "Mix the selected serum with its preportioned microbubble dose just before treatment.",
  },
  {
    title: "Select serum and duration",
    description: "Confirm the personalized selection and proposed treatment duration.",
  },
  {
    title: "Deliver the Experience",
    description: "Complete the facial through one integrated, professional treatment experience.",
  },
] as const;

const partnerTiers = ["Silver", "Gold", "Platinum", "Elite"] as const;

const tierBadgesImage = tierBadgesAsset.url;
const tierBadgesAlt = `Conceptual rendering of four envisioned Cavinova Premier Partner tier badges reading Premier Partner, in the order ${partnerTiers.join(", ")}.`;

const professionalSupport = [
  [
    "Cavinova Academy",
    "Envisioned education and onboarding for the treatment experience, professional standards and continued learning.",
  ],
  [
    "Marketing Studio",
    "Proposed branded resources for treatment menus, client conversations and local professional marketing.",
  ],
  [
    "Professional community",
    "An envisioned community for sharing experience and professional perspectives—not an existing network or endorsement.",
  ],
  [
    "Dedicated support",
    "Proposed onboarding guidance and continuing assistance for professional questions and business needs.",
  ],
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
        <div className="mt-4 space-y-3 leading-relaxed text-muted-foreground">{children}</div>
      )}
    </div>
  );
}

function Opportunity() {
  return (
    <div className="professionals-page">
      <div className="professionals-band professionals-band-champagne">
        <Section>
          <Eyebrow>Your expertise. Our innovation.</Eyebrow>
          <h1 className="mt-4 max-w-5xl text-balance text-4xl leading-tight sm:text-5xl xl:text-6xl">
            Elevate your treatments. Elevate your business.
          </h1>
          <div className="mt-5 max-w-3xl text-lg leading-relaxed text-muted-foreground">
            <p>
              Bring a new dimension to your treatment menu with personalized skincare, intelligent
              acoustic technology and a brand designed around the professional beauty experience.
            </p>
          </div>
          <Button asChild className="professional-action mt-6 min-h-11 rounded-md">
            <Link to="/contact" search={{ interest: "provider" }}>
              Register Professional Interest <ArrowRight aria-hidden />
            </Link>
          </Button>
          <figure className="mt-6">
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
        <div className="mt-6 grid gap-5 md:grid-cols-2">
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
      </Section>

      <div id="innovation" className="professionals-band professionals-band-blush scroll-mt-24">
        <Section>
          <Heading eyebrow="The proposed treatment workflow" title="More than another facial.">
            <p>
              One proposed facial experience, personalized through consultation and serum selection.
            </p>
          </Heading>
          <ol className="mt-6 grid gap-x-6 gap-y-5 sm:grid-cols-2 lg:grid-cols-4">
            {experienceSteps.map(({ title, description }, index) => (
              <li key={title} className="border-t border-rose/50 pt-4">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-teal-deep">
                  Step {index + 1}
                </p>
                <h3 className="mt-2 text-2xl">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{description}</p>
              </li>
            ))}
          </ol>
          <figure className="mt-6 overflow-hidden rounded-md border bg-card">
            <ImageLightbox
              src={workflowImage}
              title={workflowImageAlt}
              width={1809}
              height={905}
            />
            <figcaption className="px-4 py-3 text-xs text-muted-foreground">
              Conceptual workflow rendering · On-image durations and settings are illustrative
            </figcaption>
          </figure>
          <p className="mt-5 text-xs text-muted-foreground">
            Conceptual workflow · Cavinova operating settings, safety and performance have not been
            validated.
          </p>
        </Section>
      </div>

      <div className="professionals-band professionals-band-aqua">
        <Section>
          <Heading
            eyebrow="Future strategic concept · Cavinova Premier Partner Program"
            title="Your ambition. Our commitment."
          >
            <p>
              We envision a professional partnership that recognizes dedication, supports business
              growth and rewards continued engagement.
            </p>
          </Heading>
          <figure className="mt-6 overflow-hidden rounded-md border bg-card">
            <ImageLightbox
              src={tierBadgesImage}
              title={tierBadgesAlt}
              width={1920}
              height={640}
            />
            <figcaption className="px-4 py-3 text-xs text-muted-foreground">
              Conceptual rendering of envisioned tier recognition · Not an accreditation,
              certification or currently available program
            </figcaption>
          </figure>
          <div className="mt-6 grid gap-5 border-t pt-5 md:grid-cols-2">
            <p className="text-sm leading-relaxed text-muted-foreground">
              Envisioned progression would be based on treatment activity alongside ongoing training
              and professional standards. Potential recognition could include preferred pricing,
              referral priority and demonstration partner eligibility.
            </p>
            <p className="text-xs leading-relaxed text-muted-foreground">
              Future strategic concept only—not a launch commitment or an available program, and not
              included in current financial projections. No thresholds or benefits are established
              or guaranteed.
            </p>
          </div>

          <div className="mt-7 border-t pt-6">
            <Eyebrow>Integrated professional support</Eyebrow>
            <div className="mt-5 grid gap-x-6 gap-y-5 sm:grid-cols-2 lg:grid-cols-4">
              {professionalSupport.map(([title, description]) => (
                <div key={title} className="border-t pt-4">
                  <h3 className="text-2xl">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {description}
                  </p>
                </div>
              ))}
            </div>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <figure className="overflow-hidden rounded-md border bg-card">
                <ImageLightbox
                  src={academyImage}
                  title={academyImageAlt}
                  width={1672}
                  height={941}
                />
                <figcaption className="px-4 py-3 text-xs text-muted-foreground">
                  Conceptual rendering of an envisioned education session · Not a current program or
                  actual Cavinova facility
                </figcaption>
              </figure>
              <figure className="overflow-hidden rounded-md border bg-card">
                <ImageLightbox
                  src={marketingImage}
                  title={marketingImageAlt}
                  width={1672}
                  height={941}
                />
                <figcaption className="px-4 py-3 text-xs text-muted-foreground">
                  Conceptual rendering of envisioned marketing resources · Not an available platform
                  or service
                </figcaption>
              </figure>
            </div>
            <p className="mt-4 text-xs text-muted-foreground">
              Proposed support features · No academy, marketing studio, professional community or
              dedicated support service is currently offered.
            </p>
          </div>
        </Section>
      </div>

      <div className="professionals-band professionals-band-champagne">
        <Section>
          <Heading
            eyebrow="The connected ecosystem"
            title="Imagine a direct connection between consumer interest and professional opportunity."
          >
            <p>
              The envisioned Signature Network and Partner Portal could connect professional
              referrals, treatment activity and smart replenishment in one future experience. These
              are strategic concepts, not operating services.
            </p>
          </Heading>
          <Button asChild variant="outline" className="mt-5 min-h-11 rounded-md">
            <Link to="/find-a-provider">
              Explore the Connected Experience <ArrowRight aria-hidden />
            </Link>
          </Button>
        </Section>
      </div>

      <Section>
        <div className="grid items-center gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <Heading eyebrow="Cavinova at Home" title="Continue the experience between visits.">
            <p>
              Pair a home-care serum with its companion moisturizer to extend the professional
              relationship into a daily routine. The planned starting families are Hydrate &amp;
              Glow, Smooth &amp; Firm, and Brighten &amp; Even Tone, with Texture &amp; Polish and
              premium Glass Skin to follow. Home-care formulations would remain separate from
              professional treatment formulations.
            </p>
            <p>
              Proposed merchandising, consultation materials and reorder support would help future
              providers present a coherent routine, maintain client continuity and connect the
              facial with everyday skincare.
            </p>
          </Heading>
          <figure className="overflow-hidden rounded-md border bg-card">
            <ImageLightbox
              src={retailImage}
              title={retailImageAlt}
              width={1671}
              height={941}
            />
            <figcaption className="px-4 py-3 text-xs text-muted-foreground">
              Conceptual merchandising rendering · On-image text is illustrative, not a Cavinova
              claim or an available product
            </figcaption>
          </figure>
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
              The business concept includes an optional, battery-powered booster pen for potential
              use with proposed Cavinova home-care serums.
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
              The conceptual starter package would include the professional system, one trial bottle
              each of Hydrate &amp; Glow, Smooth &amp; Firm, and Brighten &amp; Even Tone, plus nine
              individually packaged microbubble doses. The proposed bundle would let a future
              provider evaluate each serum before choosing full-size stock.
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
            Start with the proposed $129, 30-minute facial and 25 monthly treatments at a
            hypothetical mature location. Adjust the inputs for your professional aesthetic
            practice. This is a planning scenario, not a price quote or volume forecast.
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
          <Heading eyebrow="Professional inquiries" title="Let’s talk about your business">
            <p>
              Register your interest in the Cavinova concept, share professional feedback or discuss
              the proposed partner experience with the capstone team.
            </p>
          </Heading>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button asChild className="professional-action min-h-11 rounded-md">
              <Link to="/contact" search={{ interest: "provider" }}>
                Register Professional Interest <ArrowRight aria-hidden />
              </Link>
            </Button>
            <Button asChild variant="outline" className="min-h-11 rounded-md">
              <Link to="/investors">Review the business model</Link>
            </Button>
          </div>
        </div>
      </Section>

      <div className="professionals-band professionals-band-blush">
        <Section>
          <Heading
            eyebrow="The journey is just beginning"
            title="A partnership with a vision for more."
          >
            <p>
              Our ambitions extend beyond today’s skincare experience. We envision a future filled
              with new possibilities for beauty, innovation and the professionals who grow alongside
              us.
            </p>
          </Heading>
          <Button asChild className="professional-action mt-6 min-h-11 rounded-md">
            <Link to="/vision">
              Discover Our Vision <ArrowRight aria-hidden />
            </Link>
          </Button>
        </Section>
      </div>
      <References ids={professionalReferences} order={professionalReferences} />
    </div>
  );
}

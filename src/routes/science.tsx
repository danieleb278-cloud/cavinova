import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowLeft, ArrowRight, RotateCcw } from "lucide-react";
import { Section, Eyebrow, seo } from "@/components/site";
import { Artwork } from "@/components/artwork";
import { Button } from "@/components/ui/button";
import { Cite, References } from "@/components/references";
import { ScienceMechanism } from "@/components/science-mechanism";
import microbubblePhoto from "@/assets/microbubble-editorial.png.asset.json";

export const Route = createFileRoute("/science")({
  staticData: { sitemap: true },
  head: () =>
    seo(
      "Our Science — Cavinova",
      "Explore published research on ultrasound-assisted ingredient delivery and its potential for professional skincare.",
    ),
  component: Science,
});

const steps = [
  {
    title: "Topical Application",
    description:
      "Serum places microbubbles and separate active ingredient particles at the skin surface. The bubbles are not shown carrying ingredients inside them; the skin barrier still limits passage at this stage.",
  },
  {
    title: "Ultrasound-Induced Oscillation",
    description:
      "Under suitable conditions, ultrasound makes responsive microbubbles expand and contract. This oscillation creates local mechanical effects; the response depends on bubble properties and acoustic settings.",
  },
  {
    title: "Temporary Barrier Pathways",
    description:
      "In underlying delivery research, ultrasound-related mechanical effects can temporarily influence the outer barrier, creating pathways for transport under studied conditions. The illustration simplifies this process; it does not establish barrier changes or recovery for Cavinova.",
  },
  {
    title: "Ingredient Movement",
    description:
      "Selected ingredients can move through the affected barrier in underlying experimental research. Movement depends on the compound, formulation and study conditions; it does not demonstrate Cavinova permeability, safety or efficacy.",
  },
] as const;

const scienceReferences = ["Topical", "Hyaluronic", "C", "Tone", "B", "P", "A", "K", "D"] as const;
const comparison = "/images/opportunity/delivery-comparison.webp";

const findings = [
  {
    value: "1–5%",
    title: "Reported topical bioavailability",
    description:
      "A published review reports a small fraction of the applied dose reaching the skin in conventional dermatological formulations.",
    source: "Topical",
    accent: "bg-muted/55",
  },
  {
    value: "2.1×",
    title: "Greater Hyaluronic Acid Penetration",
    description: "Greater hyaluronic acid penetration in an experimental study",
    source: "Hyaluronic",
    accent: "bg-secondary/55",
  },
  {
    value: "37%",
    title: "Bubble size and delivery",
    description:
      "Greater tracer-dye penetration depth with 3.5-micrometer versus 1.4-micrometer bubbles in a preclinical laboratory study",
    source: "C",
    accent: "bg-muted/50",
  },
] as const;

const research = [
  {
    title: "Enhanced Skin Permeability",
    description:
      "Under studied conditions, ultrasound-generated mechanical effects can temporarily influence the skin’s outer barrier and the transport of selected compounds.",
    sources: ["Topical", "Hyaluronic"],
  },
  {
    title: "Improved Ingredient Delivery",
    description:
      "Experimental studies have demonstrated increased penetration of selected compounds, including hyaluronic acid and a tracer dye, under specific ultrasound and microbubble conditions.",
    sources: ["Hyaluronic", "C"],
  },
  {
    title: "Visible Cosmetic Applications",
    description:
      "A clinical study found greater improvement in facial hyperpigmentation with ultrasound and a topical gel containing niacinamide and a vitamin C derivative than with the gel alone. This separate treatment did not use Cavinova or validate its proposed microbubble formulations.",
    sources: ["Tone"],
  },
] as const;

function Science() {
  const [step, setStep] = useState(0);
  const active = steps[step] ?? steps[0];
  return (
    <>
      <div className="bg-hero">
        <Section className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
          <div>
            <Eyebrow>The science behind Cavinova</Eyebrow>
            <h1 className="mt-4 text-balance text-4xl leading-tight sm:text-5xl xl:text-6xl">
              The Science of Better Delivery
            </h1>
            <div className="mt-6 space-y-4 leading-relaxed text-muted-foreground">
              <p>
                Skincare ingredients have come a long way. But getting them into the skin remains
                one of formulation science’s biggest challenges.
              </p>
              <p>
                A published review reports that conventional dermatological formulations can deliver
                a small fraction of the applied dose into the skin, depending on the formulation.
                <Cite ids={["Topical"]} order={scienceReferences} />
              </p>
              <p>
                Cavinova’s academic concept draws on published research exploring how ultrasound and
                acoustically responsive microbubbles can influence skin permeability and support the
                delivery of selected ingredients under specific conditions.
                <Cite ids={["Hyaluronic", "C"]} order={scienceReferences} />
              </p>
            </div>
            <Button asChild className="mt-6 min-h-11 rounded-md text-base">
              <a href="#research-at-a-glance">
                Explore the Science <ArrowRight aria-hidden />
              </a>
            </Button>
          </div>
          <figure>
            <img
              src="/images/home/acoustic-waves.webp"
              alt="Concept illustration of turquoise sound waves approaching pink microbubbles at the skin surface."
              width={1672}
              height={941}
              className="w-full rounded-lg border shadow-soft"
            />
            <figcaption className="mt-3 text-xs text-muted-foreground">
              Concept illustration · Not measured Cavinova results
            </figcaption>
          </figure>
        </Section>
      </div>

      <div id="skin-barrier" className="science-barrier-band scroll-mt-24">
        <Section>
          <Eyebrow>The skin barrier</Eyebrow>
          <h2 className="mt-3 text-balance text-4xl leading-tight sm:text-5xl">
            Understanding the Skin Barrier
          </h2>
          <div className="mt-5 max-w-4xl space-y-3 leading-relaxed text-muted-foreground">
            <p>
              Think of the skin’s outermost layer as a bricks-and-mortar wall: tightly packed cells
              are the bricks, and the lipids between them are the mortar. Together, they help
              protect the skin and limit the passage of many topical ingredients.
              <Cite ids={["A"]} order={scienceReferences} />
            </p>
            <p>
              Applying an ingredient is not the same as moving it through this barrier. Passage
              depends on the ingredient’s molecular properties, its formulation and the skin’s
              condition.
              <Cite ids={["A", "K"]} order={scienceReferences} />
            </p>
          </div>
        </Section>
      </div>

      <div id="research-at-a-glance" className="scroll-mt-24">
        <Section>
          <Eyebrow>The Research at a Glance</Eyebrow>
          <h2 className="mt-3 text-balance text-4xl leading-tight sm:text-5xl">
            Preliminary Research. Promising Results.
          </h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {findings.map(({ value, title, description, source, accent }) => (
              <article key={title} className={`rounded-lg border p-5 shadow-soft sm:p-7 ${accent}`}>
                <p className="font-serif text-5xl leading-none text-teal-deep sm:text-6xl">
                  {value}
                </p>
                <h3 className="mt-4 text-2xl">{title}</h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">
                  {description}
                  <Cite ids={[source]} order={scienceReferences} />
                </p>
              </article>
            ))}
          </div>
          <div id="lab-study" className="mt-8 grid scroll-mt-24 gap-6 border-t pt-6 md:grid-cols-3">
            {research.map(({ title, description, sources }) => (
              <article key={title}>
                <h3 className="text-2xl">
                  {title}
                  <Cite ids={sources} order={scienceReferences} />
                </h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">{description}</p>
              </article>
            ))}
          </div>
          <p className="mt-5 max-w-3xl text-sm italic leading-relaxed text-muted-foreground">
            The penetration figures come from independent preclinical studies with different
            formulations and conditions—not human treatment results or Cavinova system testing. The
            topical percentage is a review-reported range, not a universal absorption rate.
          </p>
        </Section>
      </div>

      <div id="mechanism" className="science-mechanism-band scroll-mt-24">
        <Section>
          <Eyebrow>Research mechanism</Eyebrow>
          <h2 className="mt-3 text-balance text-4xl leading-tight sm:text-5xl">How It Works</h2>
          <p className="mt-4 max-w-4xl text-muted-foreground">
            Sound and serum are proposed as a pair. Published research explores how responsive
            microbubbles can influence the skin barrier under specific conditions.
            <Cite ids={["B", "P"]} order={scienceReferences} />
          </p>
          <div className="mt-8 grid items-start gap-7 xl:grid-cols-[minmax(0,0.9fr)_minmax(0,1.8fr)_minmax(0,1.1fr)]">
            <aside className="min-w-0">
              <h3 className="text-2xl">Inside a microbubble</h3>
              <figure className="mt-4">
                <img
                  src={microbubblePhoto.url}
                  alt="Existing concept visualization of translucent microbubbles suspended in serum, not a structural cutaway."
                  width={1536}
                  height={1024}
                  className="h-auto w-full rounded-md"
                  loading="lazy"
                />
                <figcaption className="mt-2 text-xs leading-relaxed text-muted-foreground">
                  Existing generated concept visual · Not microscopy or an anatomical cutaway
                </figcaption>
              </figure>
              <dl className="mt-4 space-y-3 text-sm leading-relaxed">
                <div>
                  <dt className="font-semibold">Gas core</dt>
                  <dd className="text-muted-foreground">
                    A compressible gas interior responds to acoustic pressure.
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold">Lipid shell</dt>
                  <dd className="text-muted-foreground">
                    A thin surrounding lipid layer helps stabilize the microbubbles studied in
                    delivery research.
                    <Cite ids={["P", "C"]} order={scienceReferences} />
                  </dd>
                </div>
              </dl>
              <h3 className="mt-6 text-2xl">Size and frequency matter</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                Bubble size and shell properties influence how bubbles respond to ultrasound;
                frequency and other acoustic settings influence the resulting mechanical effects.
                They need to be evaluated together—not treated as a universal optimum.
                <Cite ids={["B", "C", "P"]} order={scienceReferences} /> No optimum size or
                frequency has been established for the Cavinova concept.
              </p>
            </aside>
            <div className="min-w-0">
              <figure className="min-w-0 self-start overflow-hidden rounded-lg border bg-card">
                <ScienceMechanism
                  key={step}
                  step={step}
                  title={active.title}
                  description={active.description}
                />
                <figcaption className="border-t px-4 py-3 text-xs leading-relaxed text-muted-foreground">
                  Research mechanism illustration · Microbubbles and active ingredients are
                  separate. Not a simulation or demonstration of Cavinova performance.
                </figcaption>
              </figure>
              <div
                role="group"
                aria-label="Select a mechanism stage"
                className="mt-4 grid grid-cols-2 gap-2"
              >
                {steps.map(({ title }, index) => (
                  <Button
                    key={title}
                    variant="outline"
                    type="button"
                    aria-pressed={step === index}
                    aria-controls="mechanism-stage"
                    onClick={() => setStep(index)}
                    className={`h-auto min-h-16 justify-start whitespace-normal px-3 py-2 text-left text-sm leading-snug ${step === index ? "border-primary bg-accent text-foreground" : ""}`}
                  >
                    <span aria-hidden className="font-semibold">
                      0{index + 1}
                    </span>
                    {title}
                  </Button>
                ))}
              </div>
            </div>
            <div className="min-w-0">
              <div id="mechanism-stage" aria-live="polite" aria-atomic="true" className="min-h-64">
                <Eyebrow>
                  Step {step + 1} of {steps.length}
                </Eyebrow>
                <h3 className="mt-2 text-2xl sm:text-3xl">{active.title}</h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">
                  {active.description}
                  {step > 0 && (
                    <Cite ids={step === 1 ? ["B", "P"] : ["C", "P"]} order={scienceReferences} />
                  )}
                </p>
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                <Button
                  variant="outline"
                  type="button"
                  className="min-h-11"
                  disabled={step === 0}
                  onClick={() => setStep(step - 1)}
                >
                  <ArrowLeft aria-hidden /> Previous
                </Button>
                <Button
                  type="button"
                  className="min-h-11"
                  disabled={step === steps.length - 1}
                  onClick={() => setStep(step + 1)}
                >
                  Next <ArrowRight aria-hidden />
                </Button>
                <Button
                  variant="ghost"
                  type="button"
                  className="min-h-11"
                  onClick={() => setStep(0)}
                >
                  <RotateCcw aria-hidden /> Restart
                </Button>
              </div>
            </div>
          </div>
          <details id="sound-and-serum" className="mt-10 scroll-mt-24 border-t pt-5">
            <summary className="cursor-pointer text-base font-semibold">
              Topical delivery comparison
            </summary>
            <figure className="mt-5">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="overflow-hidden rounded-lg border bg-card">
                  <Artwork
                    src={comparison}
                    height={374}
                    frame={[66, 65, 592, 216]}
                    alt="Skin cross-section with topical ingredients shown at the surface."
                  />
                  <div className="p-5">
                    <h3 className="text-2xl">Conventional topical application</h3>
                    <p className="mt-2 leading-relaxed text-muted-foreground">
                      Ingredients are applied at the surface. How readily they pass through depends
                      on the ingredient and formulation.
                      <Cite ids={["A", "K"]} order={scienceReferences} />
                    </p>
                  </div>
                </div>
                <div className="overflow-hidden rounded-lg border bg-card">
                  <Artwork
                    src={comparison}
                    height={374}
                    frame={[662, 65, 592, 216]}
                    alt="Conceptual skin cross-section showing ultrasound waves, microbubbles, and arrows suggesting possible ingredient movement."
                  />
                  <div className="p-5">
                    <h3 className="text-2xl">Proposed Cavinova approach</h3>
                    <p className="mt-2 leading-relaxed text-muted-foreground">
                      Under suitable conditions, ultrasound can set responsive microbubbles in
                      motion.
                      <Cite ids={["B", "P"]} order={scienceReferences} /> Whether that improves
                      delivery of selected ingredients remains a research question.
                    </p>
                  </div>
                </div>
              </div>
              <figcaption className="mt-4 text-sm leading-relaxed text-muted-foreground">
                Conceptual comparison. Cavinova-specific performance still needs testing.
              </figcaption>
            </figure>
          </details>
          <p className="mt-8 max-w-4xl border-t pt-5 text-sm leading-relaxed text-muted-foreground">
            The foundational technical reference for this academic project is U.S. Patent
            Application Publication US20250073439A1 by John H. Shadduck.
            <Cite ids={["D"]} order={scienceReferences} /> The underlying intellectual property is
            not owned or licensed by Cavinova or its team; the application is not evidence of
            Cavinova-specific safety or performance.
          </p>
        </Section>
      </div>
      <References ids={scienceReferences} order={scienceReferences} />
    </>
  );
}

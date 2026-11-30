import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowLeft, ArrowRight, RotateCcw } from "lucide-react";
import { Section, Eyebrow, seo } from "@/components/site";
import { Artwork } from "@/components/artwork";
import { Button } from "@/components/ui/button";
import { Cite, References } from "@/components/references";
import { ScienceMechanism } from "@/components/science-mechanism";
import skinPhoto from "@/assets/skin-serum-editorial.png.asset.json";

export const Route = createFileRoute("/science")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      ...seo(
        "Our Science — Cavinova",
        "Understand the skin barrier, responsive microbubbles and published research behind Cavinova’s delivery concept.",
      ).meta,
      { property: "og:image", content: skinPhoto.url },
      { name: "twitter:image", content: skinPhoto.url },
    ],
  }),
  component: Science,
});

const steps = [
  {
    title: "Topical Application",
    description:
      "Serum mixed with responsive microbubbles is applied to the skin—the starting point for the proposed facial.",
  },
  {
    title: "Acoustic Activation",
    description:
      "Under suitable conditions, ultrasound can make responsive microbubbles oscillate.",
  },
  {
    title: "Microbubble Activity",
    description:
      "Bubble movement can create local mechanical effects that may affect the skin barrier. The response depends on the ultrasound settings.",
  },
  {
    title: "Potential Enhanced Delivery",
    description:
      "Studies suggest these effects can support ingredient transport under specific conditions. Cavinova’s proposed formulations and delivery performance have not been tested.",
  },
] as const;

const scienceReferences = ["Topical", "Hyaluronic", "C", "Tone", "B", "P", "A", "K"] as const;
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
    title: "Bubble-size comparison in pigskin",
    description:
      "Greater tracer-dye penetration depth with 3.5-micrometer versus 1.4-micrometer bubbles in a pigskin laboratory study",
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
      "A clinical study found greater improvement in facial hyperpigmentation with ultrasound and a topical gel containing niacinamide and a vitamin C derivative than with the gel alone.",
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
            <Eyebrow>Mechanism &amp; evidence</Eyebrow>
            <h1 className="mt-4 text-balance text-4xl leading-tight sm:text-5xl xl:text-6xl">
              What can sound change at the skin barrier?
            </h1>
            <div className="mt-6 space-y-4 leading-relaxed text-muted-foreground">
              <p>
                The skin barrier is essential protection. It also limits how readily some skincare
                ingredients pass through.
                <Cite ids={["A"]} order={scienceReferences} />
              </p>
              <p>
                Ingredient size, formulation and skin condition all influence delivery. Ingredients
                still matter: transport is one part of how a product performs.
                <Cite ids={["A", "K"]} order={scienceReferences} />
              </p>
              <p>
                Researchers study how ultrasound and responsive microbubbles affect skin
                permeability. Cavinova explores this approach for a facial; the published studies do
                not validate our system.
                <Cite ids={["Hyaluronic", "C"]} order={scienceReferences} />
              </p>
            </div>
            <Button asChild className="mt-6 min-h-11 rounded-md text-base">
              <a href="#research-at-a-glance">
                Read the study findings <ArrowRight aria-hidden />
              </a>
            </Button>
          </div>
          <figure>
            <img
              src={skinPhoto.url}
              alt="Conceptual editorial close-up of a transparent serum droplet on naturally textured skin"
              width={1536}
              height={1024}
              className="h-auto w-full"
            />
            <figcaption className="mt-3 text-xs text-muted-foreground">
              Generated editorial imagery · Not a treatment result
            </figcaption>
          </figure>
        </Section>
      </div>

      <div id="research-at-a-glance" className="scroll-mt-24">
        <Section>
          <Eyebrow>The Research at a Glance</Eyebrow>
          <h2 className="mt-3 text-balance text-4xl leading-tight sm:text-5xl">
            Preliminary Studies. Promising Results.
          </h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {findings.map(({ value, title, description, source, accent }) => (
              <article key={title} className={`border-t p-5 sm:p-7 ${accent}`}>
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
          <p className="mt-5 max-w-3xl text-sm italic leading-relaxed text-muted-foreground">
            Independent studies used different formulations and conditions—not the Cavinova system.
          </p>
        </Section>
      </div>

      <div id="lab-study" className="scroll-mt-24 bg-secondary/40">
        <Section>
          <h2 className="text-balance text-4xl leading-tight sm:text-5xl">
            What the Research Shows
          </h2>
          <p className="mt-4 text-xl font-medium">Findings that inform our academic concept.</p>
          <p className="mt-4 max-w-3xl leading-relaxed text-muted-foreground">
            Results depend on formulation, bubble properties, skin condition and ultrasound
            settings.
            <Cite ids={["B", "C", "P"]} order={scienceReferences} />
          </p>
          <div className="mt-8 grid divide-y border-y md:grid-cols-3 md:divide-x md:divide-y-0">
            {research.map(({ title, description, sources }) => (
              <article key={title} className="p-5 sm:p-7">
                <h3 className="text-2xl">{title}</h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">
                  {description}
                  <Cite ids={sources} order={scienceReferences} />
                </p>
              </article>
            ))}
          </div>
        </Section>
      </div>

      <div id="mechanism" className="scroll-mt-24">
        <Section>
          <Eyebrow>Interactive mechanism</Eyebrow>
          <h2 className="mt-3 text-balance text-4xl leading-tight sm:text-5xl">How it works.</h2>
          <p className="mt-4 text-muted-foreground">
            Explore the proposed mechanism, one step at a time.
          </p>
          <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1.65fr)_minmax(0,1fr)]">
            <figure className="min-w-0 self-start overflow-hidden">
              <ScienceMechanism
                key={step}
                step={step}
                title={active.title}
                description={active.description}
              />
              <figcaption className="border-t px-4 py-3 text-xs leading-relaxed text-muted-foreground">
                Illustrative 3D mechanism—not actual microscopy or clinical evidence. Motion and
                dimensions are conceptual.
              </figcaption>
            </figure>
            <div className="min-w-0 self-center">
              <div
                role="group"
                aria-label="Select a mechanism stage"
                className="grid grid-cols-2 gap-2"
              >
                {steps.map(({ title }, index) => (
                  <Button
                    key={title}
                    variant="outline"
                    type="button"
                    aria-pressed={step === index}
                    aria-controls="mechanism-stage"
                    onClick={() => setStep(index)}
                    className={`h-auto min-h-12 justify-start whitespace-normal px-3 py-2 text-left leading-snug ${step === index ? "border-primary bg-accent text-foreground" : ""}`}
                  >
                    <span aria-hidden className="font-semibold">
                      0{index + 1}
                    </span>
                    {title}
                  </Button>
                ))}
              </div>
              <div id="mechanism-stage" aria-live="polite" aria-atomic="true" className="my-5">
                <Eyebrow>
                  Step {step + 1} of {steps.length}
                </Eyebrow>
                <h3 className="mt-2 text-2xl sm:text-3xl">{active.title}</h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">
                  {active.description}
                  {step > 0 && (
                    <Cite ids={step < 3 ? ["B", "P"] : ["C", "P"]} order={scienceReferences} />
                  )}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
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
        </Section>
      </div>

      <div id="sound-and-serum" className="scroll-mt-24">
        <Section>
          <Eyebrow>Why pair sound and serum?</Eyebrow>
          <h2 className="mt-3 text-balance text-4xl leading-tight sm:text-5xl">
            A serum designed to respond to ultrasound
          </h2>
          <p className="mt-5 max-w-3xl leading-relaxed text-muted-foreground">
            The concept calls for a formulation that responds to ultrasound during application.
            Any future implementation would require testing of delivery and cosmetic performance.
          </p>
          <figure className="mt-7">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="overflow-hidden rounded-md border bg-card">
                <Artwork
                  src={comparison}
                  height={374}
                  frame={[66, 65, 592, 216]}
                  alt="Skin cross-section with topical ingredients shown at the surface."
                />
                <div className="p-5">
                  <h3 className="text-2xl">Conventional topical application</h3>
                  <p className="mt-2 leading-relaxed text-muted-foreground">
                    Ingredients are applied at the surface. How readily they pass through depends on
                    the ingredient and formulation.
                    <Cite ids={["A", "K"]} order={scienceReferences} />
                  </p>
                </div>
              </div>
              <div className="overflow-hidden rounded-md border bg-card">
                <Artwork
                  src={comparison}
                  height={374}
                  frame={[662, 65, 592, 216]}
                  alt="Conceptual skin cross-section showing ultrasound waves, microbubbles, and arrows suggesting possible ingredient movement."
                />
                <div className="p-5">
                  <h3 className="text-2xl">Proposed Cavinova approach</h3>
                  <p className="mt-2 leading-relaxed text-muted-foreground">
                    Under suitable conditions, ultrasound can set responsive microbubbles in motion.
                    <Cite ids={["B", "P"]} order={scienceReferences} /> Whether that improves
                    delivery of selected ingredients remains a research question.
                  </p>
                </div>
              </div>
            </div>
            <figcaption className="mt-4 text-xs leading-relaxed text-muted-foreground">
              Illustrative comparison—not measured Cavinova results.
            </figcaption>
          </figure>
          <aside className="mt-6 max-w-4xl border-t pt-5 sm:pt-6">
            <h3 className="text-2xl">Why bubble size matters</h3>
            <p className="mt-2 leading-relaxed text-muted-foreground">
              In a published pigskin lab study, a tracer dye penetrated <strong>37% deeper</strong>{" "}
              after ultrasound with 3.5-micrometer microbubbles than with 1.4-micrometer
              microbubbles under the same ultrasound setting.
              <Cite ids={["C"]} order={scienceReferences} /> The result supports testing bubble size
              alongside serum and ultrasound settings.
            </p>
          </aside>
        </Section>
      </div>
      <References ids={scienceReferences} order={scienceReferences} />
    </>
  );
}

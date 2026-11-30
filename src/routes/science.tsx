import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowLeft, ArrowRight, RotateCcw } from "lucide-react";
import { Section, Eyebrow, seo } from "@/components/site";
import microbubblePhoto from "@/assets/microbubble-editorial.png.asset.json";
import { Button } from "@/components/ui/button";
import { Cite, References } from "@/components/references";
import { ScienceMechanism } from "@/components/science-mechanism";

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
    title: "Application",
    description:
      "A topical formulation places active ingredients and acoustically responsive microbubbles at the skin surface. The active ingredients are separate from the bubbles; the outer skin barrier still limits their passage.",
  },
  {
    title: "Acoustic Activation",
    description:
      "Under suitable conditions, ultrasound makes responsive microbubbles expand and contract. Their response depends on bubble size, shell properties and acoustic settings—not simply the presence of ultrasound.",
  },
  {
    title: "Temporary Pathway Formation",
    description:
      "Microbubble activity can create localized mechanical effects that temporarily influence the skin barrier’s permeability under studied conditions. The highlighted pathways illustrate this research mechanism, not literal permanent channels or validated Cavinova effects.",
  },
  {
    title: "Enhanced Delivery",
    description:
      "The turquoise active particles illustrate how selected ingredients may move through the temporarily more permeable barrier. Published experimental results depend on the formulation and acoustic conditions; Cavinova-specific delivery, safety and performance have not been established.",
  },
] as const;

const scienceReferences = ["Topical", "Hyaluronic", "C", "Tone", "B", "P", "A", "K", "D"] as const;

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
                Cavinova’s academic concept draws on published research exploring how ultrasound
                and acoustically responsive microbubbles can influence skin permeability and
                support the delivery of selected ingredients under specific conditions.
                <Cite ids={["Hyaluronic", "C"]} order={scienceReferences} />
              </p>
            </div>
            <Button asChild className="mt-6 min-h-11 rounded-md text-base">
              <a href="#research-at-a-glance">
                Explore the Science <ArrowRight aria-hidden />
              </a>
            </Button>
          </div>
          <figure><img
            src="/images/home/acoustic-waves.webp"
            alt="Concept illustration of turquoise sound waves approaching pink microbubbles at the skin surface."
            width={1672}
            height={941}
            className="w-full rounded-lg border shadow-soft"
          /><figcaption className="mt-3 text-xs text-muted-foreground">Concept illustration · Not measured Cavinova results</figcaption></figure>
        </Section>
      </div>

      <div id="skin-barrier" className="scroll-mt-24 bg-secondary/40">
        <Section>
          <Eyebrow>The skin barrier</Eyebrow>
          <h2 className="mt-3 text-balance text-4xl leading-tight sm:text-5xl">
            A protective wall, not an open door.
          </h2>
          <p className="mt-5 max-w-4xl leading-relaxed text-muted-foreground">
            Think of the skin’s outermost layer as bricks and mortar: tightly packed skin cells
            are the bricks, and the lipids between them are the mortar. Together, they help
            limit water loss and the passage of outside substances.
            <Cite ids={["A"]} order={scienceReferences} /> How readily a topical ingredient
            passes through depends on its molecular properties and formulation—not just what
            is applied. Delivery research explores ways to influence that barrier under specific conditions.
            <Cite ids={["K", "B"]} order={scienceReferences} />
          </p>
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
              <article
                key={title}
                className={`rounded-lg border p-5 shadow-soft sm:p-7 ${accent}`}
              >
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
            The penetration figures come from independent preclinical studies with different
            formulations and conditions—not human treatment results or Cavinova system testing.
            The topical percentage is a review-reported range, not a universal absorption rate.
          </p>
        </Section>
      </div>

      <div id="lab-study" className="scroll-mt-24 bg-secondary/40">
        <Section>
          <h2 className="text-balance text-4xl leading-tight sm:text-5xl">
            What the Research Shows
          </h2>
          <p className="mt-4 text-xl font-medium">
            Decades of research. A new opportunity for professional skincare.
          </p>
          <p className="mt-4 max-w-3xl leading-relaxed text-muted-foreground">
            Ultrasound-assisted delivery has been studied across a range of topical formulations and
            active ingredients. Under studied conditions, acoustic energy and responsive microbubbles
            can enhance skin permeability and support the movement of selected ingredients into
            the skin. Results depend on formulation, bubble properties and ultrasound settings.
            <Cite ids={["B", "C", "P"]} order={scienceReferences} />
          </p>
          <div className="mt-8 grid divide-y overflow-hidden rounded-lg border bg-card md:grid-cols-3 md:divide-x md:divide-y-0">
            {research.map(({ title, description, sources }) => (
              <article key={title} className="p-5 sm:p-7">
                <h3 className="text-2xl">
                  {title}
                  <Cite ids={sources} order={scienceReferences} />
                </h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">{description}</p>
              </article>
            ))}
          </div>
        </Section>
      </div>

      <div id="mechanism" className="scroll-mt-24 bg-blush/35">
        <Section>
          <Eyebrow>Research mechanism</Eyebrow>
          <h2 className="mt-3 text-balance text-4xl leading-tight sm:text-5xl">How It Works</h2>
          <p className="mt-4 max-w-4xl text-muted-foreground">
            Sound and serum are proposed as a pair. Explore the research mechanism, one step at a time.
          </p>
          <div className="mt-8 grid items-start gap-8 xl:grid-cols-[minmax(0,0.85fr)_minmax(0,1.8fr)_minmax(0,1fr)]">
            <aside className="min-w-0">
              <h3 className="text-2xl">Inside a microbubble</h3>
              <figure className="mt-4">
                <img
                  src={microbubblePhoto.url}
                  alt="Existing concept visualization of translucent microbubbles suspended in serum; not a cutaway or microscopy image."
                  className="aspect-[4/3] w-full rounded-md object-cover"
                  loading="lazy"
                />
                <figcaption className="mt-2 text-xs leading-5 text-muted-foreground">
                  Generated concept visual · Not microscopy or a structural cutaway
                </figcaption>
              </figure>
              <dl className="mt-4 space-y-3 text-sm leading-relaxed">
                <div><dt className="font-semibold">Gas core</dt><dd className="text-muted-foreground">A compressible gas interior can expand and contract in an acoustic field.</dd></div>
                <div><dt className="font-semibold">Lipid shell</dt><dd className="text-muted-foreground">A surrounding lipid layer helps stabilize the gas-filled microbubbles studied in published research.<Cite ids={["P", "C"]} order={scienceReferences} /></dd></div>
              </dl>
              <h4 className="mt-5 text-xl">Why bubble size matters</h4>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Bubble size and ultrasound frequency must be considered together: different bubble sizes
                respond differently to the same acoustic setting. Shell properties and acoustic intensity
                also influence the response.<Cite ids={["C", "P"]} order={scienceReferences} />
              </p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                In an independent preclinical skin-model study, a tracer dye penetrated{" "}<strong>37% deeper</strong>{" "}
                after ultrasound with 3.5-micrometer microbubbles than with 1.4-micrometer
                microbubbles under the same ultrasound setting.
                <Cite ids={["C"]} order={scienceReferences} /> The result supports testing bubble size alongside serum and ultrasound settings;
                it does not establish human or Cavinova-specific results.
              </p>
            </aside>
            <div className="min-w-0">
              <div role="group" aria-label="Select a mechanism stage" className="grid grid-cols-2 gap-2">
                {steps.map(({ title }, index) => (
                  <Button
                    key={title}
                    variant="outline"
                    type="button"
                    aria-pressed={step === index}
                    aria-controls="mechanism-stage mechanism-illustration"
                    onClick={() => setStep(index)}
                    className={`h-auto min-h-14 justify-start whitespace-normal px-3 py-2 text-left text-sm leading-snug ${step === index ? "border-primary bg-accent text-foreground" : ""}`}
                  >
                    <span aria-hidden className="shrink-0 font-semibold">0{index + 1}</span>
                    {title}
                  </Button>
                ))}
              </div>
              <figure id="mechanism-illustration" className="mt-4 overflow-hidden rounded-lg border bg-card">
                <ScienceMechanism key={step} step={step} title={active.title} description={active.description} />
                <figcaption className="px-4 py-3 text-xs leading-5 text-muted-foreground">
                  Research mechanism illustration · Pink microbubbles and separate turquoise active ingredients.
                  Not a simulation or demonstration of validated Cavinova product results.
                </figcaption>
              </figure>
              <div className="mt-4 flex flex-wrap gap-2">
                <Button variant="outline" type="button" className="min-h-11" disabled={step === 0} onClick={() => setStep(step - 1)}>
                  <ArrowLeft aria-hidden /> Previous
                </Button>
                <Button type="button" className="min-h-11" disabled={step === steps.length - 1} onClick={() => setStep(step + 1)}>
                  Next <ArrowRight aria-hidden />
                </Button>
                <Button variant="ghost" type="button" className="min-h-11" onClick={() => setStep(0)}>
                  <RotateCcw aria-hidden /> Restart
                </Button>
              </div>
            </div>
            <div id="mechanism-stage" aria-live="polite" aria-atomic="true" className="min-w-0 xl:pt-2">
              <Eyebrow>Step {step + 1} of {steps.length}</Eyebrow>
              <h3 className="mt-3 text-2xl sm:text-3xl">{active.title}</h3>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                {active.description}
                <Cite ids={step === 0 ? ["A", "K"] : step < 3 ? ["B", "P"] : ["C", "P"]} order={scienceReferences} />
              </p>
            </div>
          </div>
          <p className="mt-8 max-w-4xl text-xs leading-5 text-muted-foreground">
            The foundational technical reference for this academic project is U.S. Patent Application
            Publication US20250073439A1 by John H. Shadduck.
            <Cite ids={["D"]} order={scienceReferences} /> The underlying intellectual property is not
            owned or licensed by Cavinova or its team; the application is not evidence of
            Cavinova-specific safety or performance.
          </p>
        </Section>
      </div>
      <References ids={scienceReferences} order={scienceReferences} />
    </>
  );
}

import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Droplet, Waves, Sparkles, ArrowRight } from "lucide-react";
import { Section, Eyebrow, PageHero, seo } from "@/components/site";
import { Button } from "@/components/ui/button";
import { ImageLightbox } from "@/components/image-lightbox";
import { serumFamilies } from "@/lib/venture-plans";
export const Route = createFileRoute("/collections")({
  staticData: { sitemap: true },
  head: () =>
    seo(
      "Skincare Collections — Cavinova",
      "Three proposed Cavinova serum families, a planned five-family collection and separately developed home-care formulations.",
    ),
  component: Collections,
});
const serums = [
  {
    name: "Hydrate & Glow",
    category: "Hydration + Radiance",
    image: "hydrate-and-glow-pump.png",
    description:
      "Designed to replenish moisture and improve the appearance of dry, dull, or dehydrated skin, leaving the complexion looking fresh, supple, and luminous.",
    ideal: "Dryness, dehydration, and dull-looking skin.",
    focus: "Moisture, suppleness, and a dewy-looking finish.",
    accent: "bg-secondary/45",
    bar: "bg-primary",
    icon: Droplet,
  },
  {
    name: "Smooth & Firm",
    category: "Firmness + Smoothness",
    image: "smooth-and-firm-pump.png",
    description:
      "Focused on improving the appearance of fine lines, supporting a firmer-looking complexion, and leaving skin looking smoother and more refined.",
    ideal: "Fine lines, loss of firmness, and uneven-looking texture.",
    focus: "The look of fine lines, firmness, and texture.",
    accent: "bg-accent",
    bar: "bg-rose-deep",
    icon: Waves,
  },
  {
    name: "Brighten & Even Tone",
    category: "Brightness + Even Tone",
    image: "brighten-and-even-tone-pump.png",
    description:
      "Created to address the appearance of dullness and uneven skin tone, helping reveal a brighter, more balanced-looking complexion.",
    ideal: "Dullness, visible discoloration, and uneven-looking tone.",
    focus: "Radiance and a more even-looking tone.",
    accent: "bg-muted",
    bar: "bg-teal-deep",
    icon: Sparkles,
  },
] as const;

const questions = [
  [
    "What's your main skincare priority?",
    ["Improving hydration", "Smoother, firmer-looking skin", "Brighter, more even-looking skin"],
  ],
  [
    "What concerns you most about your complexion?",
    ["Dryness or dehydration", "Fine lines or loss of firmness", "Dullness or uneven tone"],
  ],
  [
    "What would you most like to improve?",
    ["Moisture and suppleness", "Smoothness and firmness", "Radiance and tone uniformity"],
  ],
  [
    "What result are you looking for?",
    [
      "A fresh, dewy appearance",
      "A smoother, more refined appearance",
      "A luminous, balanced complexion",
    ],
  ],
  [
    "Which skincare concern would you prioritize first?",
    [
      "Replenishing moisture",
      "Softening the appearance of fine lines",
      "Improving the appearance of uneven tone",
    ],
  ],
] as const;

// Rows are selected goals and columns are serums, both in hydration, firmness, tone order.
// Direct matches get 100 points. Related goals get partial credit, with radiance shared
// by hydration and tone. Each answered question contributes equally to each serum.
const affinity = [
  [100, 30, 55],
  [30, 100, 30],
  [55, 30, 100],
];

function SerumMatch() {
  const [answers, setAnswers] = useState<Partial<Record<number, number>>>({});
  const selected = Object.values(answers).filter((answer) => answer !== undefined);
  const results = serums
    .map((serum, index) => ({
      ...serum,
      score: selected.length
        ? Math.round(
            selected.reduce((total, answer) => total + (affinity[answer]?.[index] ?? 0), 0) /
              selected.length,
          )
        : 0,
    }))
    .sort((a, b) => b.score - a.score);
  const topScore = results[0]?.score;
  const tied = results.filter(({ score }) => score === topScore).length > 1;

  return (
    <Section className="scroll-mt-24">
      <div
        id="serum-match"
        className="scroll-mt-28 rounded-[2rem] border bg-secondary/30 p-5 sm:p-8 lg:p-12"
      >
        <Eyebrow>Personalized Skincare Discovery</Eyebrow>
        <h2 className="mt-3 text-4xl sm:text-5xl">Find Your Serum Match.</h2>
        <p className="mt-3 text-muted-foreground">
          Explore the serum options for one proposed integrated facial, based on your skincare
          preferences.
        </p>
        <div className="mt-8 grid items-start gap-8 lg:grid-cols-[1.15fr_1fr]">
          <div className="space-y-5">
            {questions.map(([question, choices], questionIndex) => (
              <fieldset key={question}>
                <legend className="font-semibold">
                  {questionIndex + 1}. {question}
                </legend>
                <div className="mt-2 flex flex-wrap gap-2">
                  {choices.map((choice, choiceIndex) => (
                    <label key={choice} className="cursor-pointer">
                      <input
                        className="peer sr-only"
                        type="radio"
                        name={`serum-question-${questionIndex}`}
                        checked={answers[questionIndex] === choiceIndex}
                        onChange={() =>
                          setAnswers((current) => ({ ...current, [questionIndex]: choiceIndex }))
                        }
                      />
                      <span className="flex min-h-11 items-center rounded-2xl border border-border bg-card px-3 py-2 text-sm hover:bg-card peer-checked:border-primary peer-checked:bg-primary peer-checked:text-primary-foreground peer-focus-visible:ring-2 peer-focus-visible:ring-ring peer-focus-visible:ring-offset-2">
                        {choice}
                      </span>
                    </label>
                  ))}
                </div>
              </fieldset>
            ))}
          </div>
          <div className="rounded-3xl border bg-card p-4 shadow-soft sm:p-6 lg:sticky lg:top-28">
            <div className="flex items-center justify-between gap-3">
              <h3 className="text-2xl">Your serum matches</h3>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => setAnswers({})}
                disabled={!selected.length}
              >
                Reset
              </Button>
            </div>
            <p className="mt-1 text-sm text-muted-foreground">
              {selected.length
                ? `${selected.length} of ${questions.length} answered`
                : "Choose an answer to see your matches."}
            </p>
            <div className="mt-4 space-y-3" aria-live="polite">
              {results.map(({ name, focus, score, accent, bar, icon: Icon }) => {
                const strongest = selected.length > 0 && score === topScore;
                return (
                  <div
                    key={name}
                    className={`rounded-2xl border p-4 ${accent} ${strongest ? "border-primary" : "border-transparent"}`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <h4 className="flex items-center gap-2 font-sans text-sm font-semibold">
                        <Icon aria-hidden className="size-4 shrink-0 text-teal-deep" />
                        {name}
                      </h4>
                      <span className="shrink-0 text-sm font-semibold tabular-nums">
                        {selected.length ? `${score}% match` : "—"}
                      </span>
                    </div>
                    {strongest && (
                      <p className="mt-1 text-xs font-semibold text-teal-deep">
                        {tied ? "Joint top match" : "Top match"}
                      </p>
                    )}
                    <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-card" aria-hidden>
                      <div
                        className={`h-full rounded-full transition-[width] duration-300 motion-reduce:transition-none ${bar}`}
                        style={{ width: `${score}%` }}
                      />
                    </div>
                    <p className="mt-2 text-sm text-muted-foreground">{focus}</p>
                  </div>
                );
              })}
            </div>
            <p className="mt-4 text-xs italic text-muted-foreground">
              Match percentages reflect your skincare preferences, not predicted treatment results.
            </p>
          </div>
        </div>
      </div>
    </Section>
  );
}

function Collections() {
  return (
    <>
      <PageHero eyebrow="Skincare collections" title="One facial. Your skincare focus.">
        Three initial serum families personalize one integrated professional treatment. These are
        formulation and cosmetic appearance goals, not demonstrated product results.
      </PageHero>
      <Section>
        <div className="grid gap-7 md:grid-cols-3">
          {serumFamilies
            .filter((family) => family.stage === "initial")
            .map((family) => (
              <article key={family.name} className="overflow-hidden rounded-lg border bg-card">
                {"image" in family && (
                  <ImageLightbox
                    src={family.image}
                    title={`Original concept packaging for Cavinova ${family.name}`}
                  />
                )}
                <div className="p-6">
                  <Eyebrow>{family.category}</Eyebrow>
                  <h2 className="mt-3 text-3xl">{family.name}</h2>
                  <p className="mt-3 text-muted-foreground">Proposed focus: {family.focus}</p>
                </div>
              </article>
            ))}
        </div>
      </Section>
      <SerumMatch />
      <div className="bg-accent/40">
        <Section>
          <Eyebrow>Planned evolution</Eyebrow>
          <h2 className="mt-3 text-4xl sm:text-5xl">Three families, growing toward five.</h2>
          <div className="mt-8 grid gap-8 sm:grid-cols-2">
            {serumFamilies
              .filter((f) => f.stage === "future")
              .map((f) => (
                <div key={f.name} className="border-t border-rose pt-5">
                  <Eyebrow>{f.category} · Future concept</Eyebrow>
                  <h3 className="mt-3 text-3xl">{f.name}</h3>
                  <p className="mt-3 text-muted-foreground">{f.focus}</p>
                </div>
              ))}
          </div>
          <p className="mt-6 text-sm text-muted-foreground">
            Collection expansion is a development target, conditional on feasibility and validation.
            No availability dates are established.
          </p>
        </Section>
      </div>
      <Section>
        <Eyebrow>Cavinova at home</Eyebrow>
        <h2 className="mt-3 text-4xl sm:text-5xl">A separate routine. A shared philosophy.</h2>
        <p className="mt-5 max-w-3xl text-lg text-muted-foreground">
          Home-care serums and companion moisturizers are planned as separate formulations for
          everyday topical use—not the professional acoustic formulation repackaged for home. The
          initial families share the professional collection’s skincare focus; Texture &amp; Polish
          and premium Glass Skin are planned over time.
        </p>
        <p className="mt-4 max-w-3xl text-muted-foreground">
          An optional battery-powered booster wand remains a development concept for use with the
          proposed home-care serums. Compatibility and performance have not been established.
        </p>
        <Button asChild variant="link" className="mt-5 h-auto max-w-full justify-start whitespace-normal px-0 text-left">
          <Link to="/opportunity">
            Explore the professional and home-care plan <ArrowRight aria-hidden />
          </Link>
        </Button>
      </Section>
    </>
  );
}

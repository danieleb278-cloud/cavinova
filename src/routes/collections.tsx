import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Droplet, Waves, Sparkles, ArrowRight } from "lucide-react";
import { Section, Eyebrow, PageHero, seo } from "@/components/site";
import { Button } from "@/components/ui/button";
import { ImageLightbox } from "@/components/image-lightbox";
import { serumFamilies } from "@/lib/venture-plans";
import {
  serumPreferenceQuestions as questions,
  suggestSerumPreferences,
} from "@/lib/serum-preferences";
export const Route = createFileRoute("/collections")({
  staticData: { sitemap: true },
  head: () =>
    seo(
      "Skincare Collections — Cavinova",
      "Explore Cavinova serum formulation goals for dryness, fine lines and uneven-looking tone, with preference-based suggestions and separate home-care plans.",
    ),
  component: Collections,
});
const serums = [
  {
    name: "Hydrate & Glow",
    category: "Hydration + Radiance",
    image: "hydrate-and-glow-pump.png",
    description: "Formulation goal: moisture and a fresh, dewy-looking finish.",
    ideal: "Dryness, dehydration, and dull-looking skin.",
    focus: "Dryness and dehydration; a dewy-looking finish.",
    accent: "bg-secondary/45",
    bar: "bg-primary",
    icon: Droplet,
  },
  {
    name: "Smooth & Firm",
    category: "Firmness + Smoothness",
    image: "smooth-and-firm-pump.png",
    description:
      "Formulation goal: smoother-looking skin and the appearance of fine lines and firmness.",
    ideal: "Fine lines, loss of firmness, and uneven-looking texture.",
    focus: "Fine lines and firmness; smoother-looking skin.",
    accent: "bg-accent/35",
    bar: "bg-rose-deep",
    icon: Waves,
  },
  {
    name: "Brighten & Even Tone",
    category: "Brightness + Even Tone",
    image: "brighten-and-even-tone-pump.png",
    description: "Formulation goal: a brighter, more even-looking tone.",
    ideal: "Dullness, visible discoloration, and uneven-looking tone.",
    focus: "Dullness and uneven-looking tone.",
    accent: "bg-muted",
    bar: "bg-teal-deep",
    icon: Sparkles,
  },
] as const;

function SerumMatch() {
  const [answers, setAnswers] = useState<Partial<Record<number, number>>>({});
  const selected = Object.values(answers).filter((answer) => answer !== undefined);
  const suggestions = suggestSerumPreferences(answers);
  const routine = answers[2];

  return (
    <Section className="scroll-mt-24">
      <div id="serum-match" className="scroll-mt-28 border-y py-8 sm:py-10 lg:py-12">
        <Eyebrow>Your preferences</Eyebrow>
        <h2 className="mt-3 text-4xl sm:text-5xl">Find your serum</h2>
        <p className="mt-3 text-muted-foreground">
          Compare formulation goals based on your skincare preferences.
        </p>
        <div className="mt-8 grid items-start gap-8 lg:grid-cols-[1.15fr_1fr]">
          <div className="space-y-5">
            {questions.map(({ prompt: question, choices }, questionIndex) => (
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
                      <span className="flex min-h-11 items-center rounded-md border border-border bg-card px-3 py-2 text-sm hover:bg-muted peer-checked:border-primary peer-checked:bg-primary peer-checked:text-primary-foreground peer-focus-visible:ring-2 peer-focus-visible:ring-ring peer-focus-visible:ring-offset-2">
                        {choice}
                      </span>
                    </label>
                  ))}
                </div>
              </fieldset>
            ))}
          </div>
          <div className="border-t pt-5 lg:sticky lg:top-28 lg:border-t-0 lg:border-l lg:pl-8">
            <div className="flex items-center justify-between gap-3">
              <h3 className="text-2xl">Serums to explore</h3>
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
                : "Choose a concern or finish to see a suggestion."}
            </p>
            <div className="mt-4 space-y-3" aria-live="polite">
              {serums.map(({ name, focus, accent, icon: Icon }, index) => {
                const suggested = suggestions.includes(index);
                return (
                  <div
                    key={name}
                    className={`rounded-md border p-4 ${accent} ${suggested ? "border-primary" : "border-transparent"}`}
                  >
                    <h4 className="flex items-center gap-2 font-sans text-sm font-semibold">
                      <Icon aria-hidden className="size-4 shrink-0 text-teal-deep" />
                      {name}
                    </h4>
                    {suggested && (
                      <p className="mt-1 text-xs font-semibold text-teal-deep">
                        Based on your preferences
                      </p>
                    )}
                    <p className="mt-2 text-sm text-muted-foreground">{focus}</p>
                  </div>
                );
              })}
            </div>
            {routine !== undefined && (
              <p className="mt-4 text-sm text-muted-foreground">
                {routine === 0
                  ? "Explore the professional facial options."
                  : routine === 1
                    ? "The home-care concept proposes separate formulas for everyday topical use."
                    : "Professional and home-care concepts call for separate formulas for their intended use."}
              </p>
            )}
            <p className="mt-4 text-xs italic text-muted-foreground">
              Suggestions reflect preferences, not treatment results.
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
      <PageHero eyebrow="Skincare collections" title="Serums for your skin concerns">
        Choose a focus: dryness, fine lines or uneven-looking tone. The collection below describes
        formulation goals, not proven benefits.
      </PageHero>
      <Section>
        <div className="grid gap-7 md:grid-cols-3">
          {serumFamilies
            .filter((family) => family.stage === "initial")
            .map((family) => (
              <article key={family.name} className="overflow-hidden border-b bg-card">
                {"image" in family && (
                  <figure>
                    <ImageLightbox
                      src={family.image}
                      title={`Original concept packaging for Cavinova ${family.name}`}
                    />
                    <figcaption className="px-6 pt-3 text-xs text-muted-foreground">
                      Conceptual packaging rendering
                    </figcaption>
                  </figure>
                )}
                <div className="p-6">
                  <Eyebrow>{family.category}</Eyebrow>
                  <h2 className="mt-3 text-3xl">{family.name}</h2>
                  <p className="mt-3 text-muted-foreground">{family.focus}</p>
                </div>
              </article>
            ))}
        </div>
      </Section>
      <SerumMatch />
      <div className="bg-muted/40">
        <Section>
          <Eyebrow>Collection expansion concept</Eyebrow>
          <h2 className="mt-3 text-4xl sm:text-5xl">Two more serum families proposed</h2>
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
            Any future expansion would require formulation testing.
          </p>
        </Section>
      </div>
      <Section>
        <Eyebrow>Cavinova at home</Eyebrow>
        <h2 className="mt-3 text-4xl sm:text-5xl">Skincare for your home routine</h2>
        <p className="mt-5 max-w-3xl text-lg text-muted-foreground">
          The home-care business concept proposes serums and matching moisturizers with separate
          formulas for everyday use, inspired by the professional collection’s skincare concerns.
        </p>
        <p className="mt-4 max-w-3xl text-muted-foreground">
          An optional battery-powered booster wand is a proposed home-care concept;
          compatibility would require testing.
        </p>
        <Button
          asChild
          variant="link"
          className="mt-5 h-auto max-w-full justify-start whitespace-normal px-0 text-left"
        >
          <Link to="/opportunity">
            See the home-care plan <ArrowRight aria-hidden />
          </Link>
        </Button>
      </Section>
    </>
  );
}

import { useState } from "react";
import { Droplet, Waves, Sparkles } from "lucide-react";
import { Section, Eyebrow } from "@/components/site";
import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { ProductImageSlot } from "@/components/product-image-slot";
import { serumPreferenceQuestions as questions, suggestSerumPreferences } from "@/lib/serum-preferences";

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

export function SerumMatch({ compact = false }: { compact?: boolean }) {
  const [answers, setAnswers] = useState<Partial<Record<number, number>>>({});
  const selected = Object.values(answers).filter((answer) => answer !== undefined);
  const suggestions = suggestSerumPreferences(answers);
  const routine = answers[2];

  return (
    <Section className="scroll-mt-24">
      <div id="serum-match" className={`scroll-mt-28 ${compact ? "" : "border-y py-8 sm:py-10 lg:py-12"}`}>
        <Eyebrow>{compact ? "Find your serum" : "Your preferences"}</Eyebrow>
        <h2 className="mt-3 text-4xl sm:text-5xl">{compact ? "Discover your skincare focus." : "Find your serum"}</h2>
        <p className="mt-3 text-muted-foreground">
          {compact ? "Cosmetic guidance based on your preferences—not a diagnosis or a prediction of treatment results." : "Compare formulation goals based on your skincare preferences."}
        </p>
        <div className={`${compact ? "mt-5 gap-5" : "mt-8 gap-8"} grid items-start lg:grid-cols-[1.15fr_1fr]`}>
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
                    {compact && suggested && <div className="mb-3"><ProductImageSlot label={`${name} matching collection`} compact /></div>}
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
        {compact && (
          <div className="mt-6 border-t pt-5">
            <Button asChild className="h-auto min-h-11 whitespace-normal text-left">
              <Link to="/opportunity">Explore Cavinova for Professionals <ArrowRight className="shrink-0" aria-hidden="true" /></Link>
            </Button>
          </div>
        )}
      </div>
    </Section>
  );
}


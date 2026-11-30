import { createFileRoute } from "@tanstack/react-router";
import {
  FlaskConical,
  Radio,
  ShieldQuestion,
  MessagesSquare,
  ArrowRight,
  ArrowDown,
} from "lucide-react";
import { PageHero, Section, Eyebrow, seo } from "@/components/site";
import { developmentPriorities } from "@/lib/development";

export const Route = createFileRoute("/development")({
  staticData: { sitemap: true },
  head: () =>
    seo(
      "Development — Cavinova Testing Plan",
      "Planned research areas for Cavinova: formulation and packaging, device-specific feasibility, delivery and safety, and professional workflow.",
    ),
  component: Development,
});
const icons = [FlaskConical, Radio, ShieldQuestion, MessagesSquare];
function Development() {
  return (
    <>
      <PageHero eyebrow="Development" title="What we need to learn next.">
        Our plan to test the formulation, device, delivery and professional workflow.
      </PageHero>
      <Section>
        <Eyebrow>Testing plan</Eyebrow>
        <h2 className="mt-3 text-4xl">Four development priorities</h2>
        <p className="mt-4 text-sm text-muted-foreground">
          These are planned tests, not completed results or fixed dates.
        </p>
        <div
          className="mt-10 grid gap-x-8 gap-y-10 lg:grid-cols-4"
          aria-label="Four planned research priorities"
        >
          {developmentPriorities.map((priority, i) => {
            const Icon = icons[i] ?? FlaskConical;
            return (
              <article key={priority.title} className="relative border-t border-teal pt-6">
                <div className="flex items-center gap-3">
                  <span className="grid h-16 w-16 shrink-0 place-items-center rounded-full border border-teal bg-secondary/50">
                    <Icon aria-hidden className="h-7 w-7 text-primary" />
                  </span>
                  <Eyebrow>0{i + 1} · Planned area</Eyebrow>
                </div>
                <h3 className="mt-4 min-h-16 text-2xl leading-tight">{priority.title}</h3>
                <p className="mt-4 leading-relaxed text-muted-foreground">{priority.description}</p>
                {i < developmentPriorities.length - 1 && (
                  <>
                    <ArrowRight
                      aria-hidden
                      className="absolute -right-7 top-11 hidden h-6 w-6 text-teal-deep lg:block"
                    />
                    <ArrowDown
                      aria-hidden
                      className="mx-auto mt-6 h-6 w-6 text-teal-deep lg:hidden"
                    />
                  </>
                )}
              </article>
            );
          })}
        </div>
      </Section>
      <section className="bg-secondary/35">
        <Section>
          <Eyebrow>Current stage</Eyebrow>
          <p className="mt-4 max-w-4xl text-lg leading-relaxed text-muted-foreground">
            Development is at the concept and test-planning stage. Device compatibility, safety and
            efficacy still need evaluation. Product decisions depend on testing, IP access and
            regulatory requirements.
          </p>
        </Section>
      </section>
    </>
  );
}

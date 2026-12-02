import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, Building2, Clock3, MapPin, Search, Sparkles } from "lucide-react";
import { PageHero, Section, Eyebrow, seo } from "@/components/site";
import { LocatorMap } from "@/components/locator-map";
import { Button } from "@/components/ui/button";
import { isIllustrativeZip } from "@/lib/professional-workflow";

export const Route = createFileRoute("/find-a-provider")({
  staticData: { sitemap: true },
  head: () =>
    seo(
      "Spa Locator — Cavinova Illustrative Prelaunch Concept",
      "Explore Cavinova’s illustrative ZIP-based locator with fictional provider results, a no-results interest-registration path and provider contact options.",
    ),
  component: FindProvider,
});

function FindProvider() {
  const [zip, setZip] = useState("");
  const [searchedZip, setSearchedZip] = useState("");
  const [error, setError] = useState("");

  return (
    <>
      <PageHero eyebrow="Illustrative prelaunch example" title="Spa Locator">
        Explore how a future locator could connect skincare clients with participating professional
        providers—and what could happen when none are nearby.
      </PageHero>
      <Section className="py-10 md:py-14">
        <div className="grid gap-8 lg:grid-cols-[1fr_0.9fr] lg:items-end">
          <div className="max-w-2xl">
            <Eyebrow>Illustrative ZIP search</Eyebrow>
            <h2 className="mt-3 text-3xl">Explore two possible outcomes</h2>
            <p className="mt-4 text-muted-foreground">
              Enter any five-digit U.S. ZIP to preview a fictional provider result and a fictional
              no-result example. Neither panel is a live search result or confirmation of provider
              availability.
            </p>
          </div>
          <form
            className="rounded-lg border bg-card p-5 shadow-soft sm:p-6"
            onSubmit={(event) => {
              event.preventDefault();
              if (!isIllustrativeZip(zip)) {
                setError("Enter a five-digit U.S. ZIP code.");
                return;
              }
              setError("");
              setSearchedZip(zip.trim());
            }}
          >
            <label htmlFor="provider-zip" className="text-sm font-semibold">
              ZIP code
            </label>
            <div className="mt-2 flex flex-col gap-3 sm:flex-row">
              <input
                id="provider-zip"
                value={zip}
                onChange={(event) => setZip(event.target.value)}
                inputMode="numeric"
                autoComplete="postal-code"
                maxLength={5}
                aria-invalid={Boolean(error)}
                aria-describedby={error ? "zip-help zip-error" : "zip-help"}
                placeholder="e.g. 08901"
                className="min-w-0 flex-1 rounded-md border bg-card px-4 py-3 text-sm"
              />
              <Button type="submit" className="min-h-11">
                <Search aria-hidden className="size-4" /> Search concept
              </Button>
            </div>
            <p id="zip-help" className="mt-3 text-xs text-muted-foreground">
              Your ZIP stays on this page unless you choose to include it in a Contact inquiry.
            </p>
            {error && (
              <p id="zip-error" role="alert" className="mt-2 text-sm text-destructive">
                {error}
              </p>
            )}
          </form>
        </div>

        {searchedZip && (
          <div className="mt-10 border-t pt-8">
            <div className="max-w-2xl">
              <Eyebrow>ZIP {searchedZip}</Eyebrow>
              <h2 className="mt-3 text-3xl" aria-live="polite">
                One search, two example experiences
              </h2>
              <p className="mt-3 text-sm text-muted-foreground">
                These side-by-side panels show how the proposed interface could respond. All maps,
                pins, business details and outcomes are fictional.
              </p>
            </div>

            <div className="mt-7 grid gap-6 md:grid-cols-2">
              <article className="overflow-hidden rounded-lg border bg-card shadow-soft">
                <div className="flex items-start justify-between gap-4 px-5 py-4 sm:px-6">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal-deep">
                      Example outcome 01
                    </p>
                    <h3 className="mt-1 text-2xl">Providers found nearby</h3>
                  </div>
                  <span className="shrink-0 rounded-full bg-mint px-3 py-1 text-xs font-semibold text-teal-deep">
                    Fictional
                  </span>
                </div>
                <LocatorMap zip={searchedZip} showProviders />
                <div className="p-5 sm:p-6">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <h4 className="text-xl">Example Spa &amp; Skin Studio</h4>
                    <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      Sample listing
                    </span>
                  </div>
                  <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
                    <li className="flex gap-2.5">
                      <MapPin aria-hidden className="mt-0.5 size-4 shrink-0 text-teal-deep" />
                      123 Example Avenue, Sample City
                    </li>
                    <li className="flex gap-2.5">
                      <Clock3 aria-hidden className="mt-0.5 size-4 shrink-0 text-teal-deep" />
                      Monday–Saturday, 9:00 a.m.–6:00 p.m. <span>(sample hours)</span>
                    </li>
                    <li className="flex gap-2.5">
                      <Sparkles aria-hidden className="mt-0.5 size-4 shrink-0 text-teal-deep" />
                      Facials and professional skincare <span>(sample services)</span>
                    </li>
                  </ul>
                  <p className="mt-5 border-t pt-4 text-xs leading-5 text-muted-foreground">
                    Fictional spa, address, hours and services. This is not a real provider,
                    endorsement or treatment availability.
                  </p>
                </div>
              </article>

              <article className="overflow-hidden rounded-lg border bg-card shadow-soft">
                <div className="flex items-start justify-between gap-4 px-5 py-4 sm:px-6">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal-deep">
                      Example outcome 02
                    </p>
                    <h3 className="mt-1 text-2xl">No providers listed yet</h3>
                  </div>
                  <span className="shrink-0 rounded-full bg-blush px-3 py-1 text-xs font-semibold text-teal-deep">
                    Fictional
                  </span>
                </div>
                <LocatorMap zip={searchedZip} showProviders={false} />
                <div className="flex min-h-full flex-col p-5 sm:p-6">
                  <h4 className="text-xl">Help bring the concept to your area</h4>
                  <p className="mt-3 text-sm leading-6 text-muted-foreground">
                    In a live directory, a visitor seeing no nearby providers could register their
                    location and contact details to express interest in future availability.
                  </p>
                  <Button asChild className="mt-5 min-h-11 w-fit">
                    <Link to="/contact" search={{ interest: "locator", zip: searchedZip }}>
                      Register your interest <ArrowRight aria-hidden />
                    </Link>
                  </Button>
                  <p className="mt-3 text-xs leading-5 text-muted-foreground">
                    Opens the real Contact form with this ZIP added to your message. Nothing is
                    registered until you submit that form.
                  </p>
                </div>
              </article>
            </div>

            <div className="mt-10 border-t pt-8">
              <div className="max-w-2xl">
                <Eyebrow>How the concept would work</Eyebrow>
                <h2 className="mt-3 text-3xl">From local interest to provider outreach</h2>
              </div>
              <div className="mt-6 grid gap-6 md:grid-cols-2">
                <div className="rounded-lg bg-mint/45 p-5 sm:p-6">
                  <p className="font-serif text-2xl text-teal-deep">01</p>
                  <h3 className="mt-2 text-xl">Find participating providers</h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    A commercial version could list participating spas and aesthetic practices,
                    with useful business details and a way to contact them directly.
                  </p>
                </div>
                <div className="rounded-lg bg-blush/55 p-5 sm:p-6">
                  <p className="font-serif text-2xl text-teal-deep">02</p>
                  <h3 className="mt-2 text-xl">Use interest to guide outreach</h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    Where no providers are listed, registrations could show a future sales team
                    where to prioritize outreach to potential providers. Geographic interest would
                    be a planning signal—not proof of bookings, demand or participation.
                  </p>
                </div>
              </div>

              <aside className="mt-6 flex flex-col gap-5 rounded-lg border bg-champagne/45 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-7">
                <div className="max-w-2xl">
                  <Building2 aria-hidden className="size-6 text-teal-deep" />
                  <h3 className="mt-3 text-2xl">Interested in Cavinova for your business?</h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    Contact the capstone team to discuss the concept and share professional
                    feedback. This is not an offer of equipment or commercial availability.
                  </p>
                </div>
                <Button asChild className="min-h-11 shrink-0">
                  <Link to="/contact" search={{ interest: "provider" }}>
                    Contact us about your business <ArrowRight aria-hidden />
                  </Link>
                </Button>
              </aside>
            </div>
          </div>
        )}
      </Section>
    </>
  );
}

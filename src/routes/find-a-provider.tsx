import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { MapPin, Search } from "lucide-react";
import { PageHero, Section, Eyebrow, seo } from "@/components/site";
import { Button } from "@/components/ui/button";
import { isIllustrativeZip } from "@/lib/professional-workflow";

export const Route = createFileRoute("/find-a-provider")({
  staticData: { sitemap: true },
  head: () => seo("Spa Locator — Cavinova Illustrative Prelaunch Concept", "Explore Cavinova’s illustrative ZIP-based provider locator and interest-registration concept. No provider listings or personal information are collected."),
  component: FindProvider,
});

function FindProvider() {
  const [zip, setZip] = useState("");
  const [searchedZip, setSearchedZip] = useState("");
  const [error, setError] = useState("");
  const [interest, setInterest] = useState(false);
  return (
    <>
      <PageHero eyebrow="Illustrative prelaunch example" title="Spa Locator">
        A proposed connection between skincare interest and professional aesthetic providers.
      </PageHero>
      <Section>
        <div className="max-w-2xl">
          <Eyebrow>Illustrative ZIP search</Eyebrow>
          <h2 className="mt-3 text-3xl">Explore your area</h2>
          <p className="mt-4 text-muted-foreground">This academic demonstration has no provider directory. ZIP entries and interest selections stay on this page only; nothing is collected or sent.</p>
          <form className="mt-6" onSubmit={(event) => {
            event.preventDefault();
            if (!isIllustrativeZip(zip)) { setError("Enter a five-digit U.S. ZIP code."); return; }
            setError(""); setSearchedZip(zip.trim()); setInterest(false);
          }}>
            <label htmlFor="provider-zip" className="text-sm font-semibold">ZIP code</label>
            <div className="mt-2 flex flex-wrap gap-3">
              <input id="provider-zip" value={zip} onChange={(event) => setZip(event.target.value)} inputMode="numeric" autoComplete="off" maxLength={5} aria-invalid={Boolean(error)} aria-describedby={error ? "zip-error" : undefined} className="min-w-0 flex-1 rounded-md border bg-card px-4 py-3 text-sm" />
              <Button type="submit"><Search aria-hidden className="size-4" /> Search concept</Button>
            </div>
            {error && <p id="zip-error" role="alert" className="mt-2 text-sm text-destructive">{error}</p>}
          </form>
          {searchedZip && (
            <div className="mt-8 border-t pt-6" aria-live="polite">
              <h3 className="flex items-center gap-2 text-2xl"><MapPin aria-hidden className="size-5" /> ZIP {searchedZip}</h3>
              <p className="mt-3 text-muted-foreground">No Cavinova providers are listed. Products and services are conceptual and unavailable.</p>
              <h4 className="mt-6 text-xl">Interest registration concept</h4>
              <p className="mt-2 text-sm text-muted-foreground">A future locator could show geographic interest to guide provider outreach—not confirm bookings or demand.</p>
              <Button variant="outline" className="mt-4" onClick={() => setInterest(true)} disabled={interest}>Preview interest registration</Button>
              {interest && <p role="status" className="mt-3 text-sm text-muted-foreground">Interest preview for ZIP {searchedZip}. Nothing has been registered, saved or sent.</p>}
            </div>
          )}
        </div>
      </Section>
    </>
  );
}
import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, Building2, Clock3, MapPin, Search, Sparkles } from "lucide-react";
import { Section, Eyebrow, seo } from "@/components/site";
import { LocatorMap } from "@/components/locator-map";
import { Button } from "@/components/ui/button";
import { isIllustrativeZip } from "@/lib/professional-workflow";

export const Route = createFileRoute("/find-a-provider")({
  staticData: { sitemap: true },
  head: () =>
    seo(
      "The Cavinova Signature Network — Concept Preview",
      "Explore Cavinova’s illustrative ZIP-based locator with fictional provider results, a no-results interest-registration path and provider contact options.",
    ),
  component: FindProvider,
});

function FindProvider() {
  const [zip, setZip] = useState("");
  const [searchedZip, setSearchedZip] = useState("");
  const [error, setError] = useState("");
  const [referral, setReferral] = useState("");
  const [stage, setStage] = useState(0);
  const [claimed, setClaimed] = useState(false);
  const [tab, setTab] = useState("Referrals");
  const tiers = ["Elite", "Platinum", "Gold", "Silver"];

  return (
    <>
      <section className="relative overflow-hidden bg-[#F2F8F8]">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 py-10 sm:px-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:py-16">
          <div>
            <Eyebrow>The Cavinova Signature Network</Eyebrow>
            <h1 className="mt-4 text-4xl leading-tight md:text-6xl">Exceptional skincare. Exceptional professionals.</h1>
            <p className="mt-6 max-w-xl text-lg text-muted-foreground">Discover our vision for a connected network of aesthetic professionals and personalized beauty experiences.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button asChild><a href="#discover-network">Discover Cavinova <ArrowRight aria-hidden /></a></Button>
              <Button variant="outline" asChild><a href="#partner-portal">Explore partner portal</a></Button>
            </div>
            <p className="mt-4 text-xs text-muted-foreground">Academic concept preview. Provider network not yet available.</p>
          </div>
          <figure className="overflow-hidden rounded-2xl shadow-soft"><img src="/Cavinova%20Signature%20Spa%20Vanity.png" alt="Concept visualization of Cavinova Premier Partner skincare display in an elegant treatment studio" className="h-full w-full object-cover" /></figure>
        </div>
      </section>
      <Section className="py-10 md:py-14"><div id="discover-network" className="scroll-mt-24" />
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
                  <Button className="mt-5" onClick={() => { setReferral(searchedZip); setStage(0); setClaimed(false); setTab("Referrals"); document.getElementById("partner-portal")?.scrollIntoView({ behavior: "smooth" }); }}>Simulate consultation request</Button>
                  <p className="mt-2 text-xs text-muted-foreground">Demo only. No personal information is collected or sent to a provider.</p>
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

              <aside className="mt-6 flex flex-col gap-5 rounded-lg border bg-mint/45 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-7">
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
      <Section className="py-14 md:py-20">
        <div id="partner-portal" className="scroll-mt-24">
          <Eyebrow>The professional experience</Eyebrow>
          <h2 className="mt-3 text-3xl md:text-4xl">Your Premier Partner Portal</h2>
          <p className="mt-4 max-w-3xl text-muted-foreground">A proposed connected workspace for professional growth, education, treatment activity and consumer referrals. Explore this interactive concept using fictional data. No live accounts, orders or referrals are created.</p>
          <figure className="mt-8 overflow-hidden rounded-2xl border bg-card shadow-soft">
            <img src="/Cavinova%20Premier%20Partner%20Portal%20spa%20workspace.png" alt="Illustrative desktop Premier Partner dashboard beside a mobile companion app mockup" loading="lazy" className="w-full object-cover" />
            <figcaption className="px-5 py-3 text-xs text-muted-foreground">Concept rendering of proposed desktop and mobile experiences. The interactive prototype below is separate; these screens are not live software.</figcaption>
          </figure>
          <div className="mt-8 overflow-hidden rounded-2xl border bg-card shadow-soft">
            <div className="bg-[#07515B] p-6 text-white">
              <p className="text-xs uppercase tracking-widest">Cavinova · Premier Partner</p>
              <h3 className="mt-2 text-2xl text-white">Welcome to your practice dashboard</h3>
              <p className="mt-2 text-sm text-white/80">Illustrative portal · Example Skin Studio</p>
            </div>
            <div className="flex flex-wrap gap-2 border-b p-4" aria-label="Portal sections">
              {["Referrals", "Treatment activity", "Replenishment", "Academy & marketing"].map(item => <Button key={item} variant={tab === item ? "default" : "outline"} aria-pressed={tab === item} onClick={() => setTab(item)}>{item}</Button>)}
            </div>
            <div className="p-5 md:p-8">
              {tab === "Referrals" && <>
                <h3 className="text-2xl">Consumer referrals</h3>
                <p className="mt-2 text-sm text-muted-foreground">Qualified nearby partners could receive consultation inquiries in tier order, subject to availability and consumer consent. Unanswered inquiries could move to the next eligible tier.</p>
                {!referral ? <div className="mt-5 rounded-xl border p-5"><p>No demo inquiry yet. Try the locator above or generate a fictional inquiry here.</p><Button className="mt-4" onClick={() => {setReferral("08901"); setStage(0); setClaimed(false);}}>Generate sample inquiry</Button></div> : <div className="mt-5 rounded-xl border p-5">
                  <p className="text-xs uppercase tracking-widest text-muted-foreground">Simulated inquiry · ZIP {referral}</p>
                  <h4 className="mt-2 text-xl">Personalized facial consultation</h4>
                  <p className="mt-2" role="status">{claimed ? "Demo inquiry accepted by " + tiers[stage] + " partner" : "Priority access: " + tiers[stage] + " partner"}</p>
                  <div className="mt-4 flex flex-wrap gap-2">{tiers.map((tier,i) => <span key={tier} className={"rounded-full border px-3 py-1 text-sm " + (i===stage ? "bg-[#07515B] text-white" : "text-muted-foreground")}>{tier}</span>)}</div>
                  <div className="mt-5 flex flex-wrap gap-3"><Button disabled={claimed} onClick={() => setClaimed(true)}>Accept demo referral</Button><Button variant="outline" disabled={claimed || stage===3} onClick={() => setStage(n=>Math.min(n+1,3))}>Simulate response window expiring</Button><Button variant="outline" onClick={() => {setStage(0);setClaimed(false);}}>Reset demo</Button></div>
                  <p className="mt-3 text-xs text-muted-foreground">Response windows and eligibility rules are illustrative and not finalized. No messages are sent.</p>
                </div>}
              </>}
              {tab === "Treatment activity" && <><h3 className="text-2xl">Treatment activity</h3><p className="mt-2 text-muted-foreground">Example monthly activity, not actual device data.</p><div className="mt-5 grid gap-4 sm:grid-cols-3">{[["Hydrate & Glow",12],["Smooth & Firm",8],["Brighten & Even Tone",5]].map(([name,count])=><div key={name} className="rounded-xl border p-4"><p className="text-sm">{name}</p><p className="mt-2 text-3xl text-teal-deep">{count}</p><p className="text-xs text-muted-foreground">Sample treatments</p></div>)}</div></>}
              {tab === "Replenishment" && <><h3 className="text-2xl">Smart replenishment</h3><p className="mt-3 text-muted-foreground">A future connected system could track consumable usage, suggest reorder quantities and offer optional automatic fulfillment with partner approval.</p><div className="mt-5 rounded-xl border p-4"><p>Example reminder: review professional serum and microbubble stock.</p><p className="mt-2 text-xs text-muted-foreground">Concept only. Ordering is not enabled.</p></div></>}
              {tab === "Academy & marketing" && <><h3 className="text-2xl">Cavinova Academy & partner resources</h3><div className="mt-5 grid gap-4 sm:grid-cols-2">{["Product-specific education","Treatment workflow training","Consumer marketing materials","Professional community & updates"].map(item=><div key={item} className="rounded-xl border p-4">{item}<p className="mt-2 text-xs text-muted-foreground">Proposed resource</p></div>)}</div></>}
            </div>
          </div>
          <div className="mt-14">
            <Eyebrow>Proposed partner recognition</Eyebrow>
            <h2 className="mt-3 text-3xl">Grow with Cavinova</h2>
            <p className="mt-3 max-w-3xl text-muted-foreground">Following product-specific training, partners could progress through recognition levels based on treatment activity and program eligibility. Higher levels could unlock enhanced purchasing benefits, demonstration opportunities and referral priority.</p>
            <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {["Silver","Gold","Platinum","Elite"].map((tier,i)=><article key={tier} className="rounded-xl border bg-card p-5 text-center"><img src={["/silver%20bkgr.png","/gold.png","/platinumg.png","/elite.png"][i]} alt={tier + " Cavinova Premier Partner concept seal"} loading="lazy" className="mx-auto size-28 object-contain" /><h3 className="mt-4 text-xl">{tier}</h3><p className="mt-2 text-sm text-muted-foreground">{["Entry recognition after training","Growing treatment activity","Advanced partner recognition","Highest proposed referral priority"][i]}</p></article>)}
            </div>
            <p className="mt-4 text-xs text-muted-foreground">Future program concept. Thresholds, discounts, benefits and referral rules are not finalized. Recognition is not medical accreditation or licensure.</p>
            <Button asChild className="mt-6"><Link to="/contact" search={{interest:"provider"}}>Express professional interest <ArrowRight aria-hidden /></Link></Button>
          </div>
        </div>
      </Section>
    </>
  );
}

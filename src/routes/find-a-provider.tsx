import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, MapPin, Search, Sparkles, Users, MessageCircle, GraduationCap, Package, ChartNoAxesCombined, Megaphone } from "lucide-react";
import { Section, Eyebrow, seo } from "@/components/site";
import { LocatorMap } from "@/components/locator-map";
import { Button } from "@/components/ui/button";
import { isIllustrativeZip } from "@/lib/professional-workflow";

export const Route = createFileRoute("/find-a-provider")({
  staticData: { sitemap: true },
  head: () => seo("Experience Cavinova | The Signature Network", "Explore a proposed network connecting skincare consumers and aesthetic professionals."),
  component: FindProvider,
});

const steps = [
  { title: "Discover", detail: "A client discovers Cavinova and searches for a participating professional.", Icon: Search },
  { title: "Connect", detail: "The client expresses interest in a personalized skincare consultation.", Icon: Users },
  { title: "Match", detail: "Eligible nearby partners receive an opportunity, with membership-based priority.", Icon: MapPin },
  { title: "Respond", detail: "If a partner cannot respond, the inquiry can pass to the next eligible partner.", Icon: MessageCircle },
  { title: "Experience", detail: "The client connects with a professional to discuss their skincare needs.", Icon: Sparkles },
];
const tiers = [
  { name: "Silver", image: "/silver%20bkgr.png", detail: "Foundation", description: "Entry recognition following product-specific training." },
  { name: "Gold", image: "/gold.png", detail: "Growth", description: "Recognition for growing participation and treatment activity." },
  { name: "Platinum", image: "/platinumg.png", detail: "Distinction", description: "Advanced recognition and proposed enhanced partner benefits." },
  { name: "Elite", image: "/elite.png", detail: "Excellence", description: "Highest proposed priority for eligible network referrals." },
];
const features = [
  { Icon: Users, title: "Consumer connections", detail: "Receive and manage consultation inquiries from the Signature Network." },
  { Icon: ChartNoAxesCombined, title: "Treatment insights", detail: "Review treatment activity and understand your practice's utilization." },
  { Icon: Package, title: "Smart replenishment", detail: "Monitor consumable usage and explore optional automatic fulfillment." },
  { Icon: GraduationCap, title: "Cavinova Academy", detail: "Access proposed product-specific education and treatment resources." },
  { Icon: Megaphone, title: "Marketing & community", detail: "Discover branded materials and connect with fellow professionals." },
];

function FindProvider() {
  const [zip, setZip] = useState("");
  const [searchedZip, setSearchedZip] = useState("");
  const [error, setError] = useState("");
  const [available, setAvailable] = useState(true);
  const [inquiry, setInquiry] = useState("");
  return (
    <>
      <section className="overflow-hidden bg-[#F0F7F7]">
        <div className="mx-auto grid max-w-[100rem] items-center gap-8 px-6 py-10 sm:px-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14 lg:py-14">
          <div className="lg:pl-8">
            <Eyebrow>The Cavinova Signature Network</Eyebrow>
            <h1 className="mt-5 text-5xl leading-[1.05] md:text-6xl">Exceptional skincare.<br />Exceptional professionals.</h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">Discover a vision for personalized beauty experiences, brought to life by professionals who share our passion for innovation and the art of skincare.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button asChild><a href="#discover-network">Discover Cavinova <ArrowRight aria-hidden /></a></Button>
              <Button variant="outline" asChild><a href="#partner-portal">For network partners</a></Button>
            </div>
            <p className="mt-5 text-xs text-muted-foreground">Academic concept preview. The network is not yet available.</p>
          </div>
          <img src="/Cavinova%20Signature%20Spa%20Vanity.png" alt="Concept Premier Partner plaque and skincare display in a luxury spa" className="w-full rounded-lg object-cover shadow-soft" />
        </div>
      </section>
      <Section className="py-12 md:py-16">
        <div id="discover-network" className="scroll-mt-24 text-center">
          <Eyebrow>Experience Cavinova</Eyebrow>
          <h2 className="mt-3 text-4xl md:text-5xl">Beauty, closer to you.</h2>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">Explore how our proposed network could connect you with participating aesthetic professionals in your area.</p>
          <form className="mx-auto mt-7 max-w-lg" onSubmit={e => {e.preventDefault(); if(!isIllustrativeZip(zip)){setError("Enter a five-digit U.S. ZIP code.");return;}setError("");setSearchedZip(zip.trim());setAvailable(true);setInquiry("");}}>
            <label htmlFor="provider-zip" className="sr-only">ZIP code</label>
            <div className="flex gap-2 rounded-full border bg-card p-2 shadow-soft">
              <MapPin className="ml-3 mt-3 size-5 shrink-0 text-teal-deep" aria-hidden />
              <input id="provider-zip" value={zip} onChange={e=>setZip(e.target.value)} inputMode="numeric" maxLength={5} placeholder="Enter your ZIP code" aria-invalid={!!error} className="min-w-0 flex-1 bg-transparent px-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-primary" />
              <Button type="submit" className="rounded-full"><Search aria-hidden className="size-4" /> Discover</Button>
            </div>
            {error && <p role="alert" className="mt-2 text-sm text-destructive">{error}</p>}
            <p className="mt-3 text-xs text-muted-foreground">Illustrative search only. ZIP codes remain on this page unless included in a Contact inquiry.</p>
          </form>
        </div>
        {searchedZip && <div className="mt-10">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b pb-4">
            <div><Eyebrow>Example search · ZIP {searchedZip}</Eyebrow><h3 className="mt-2 text-2xl" aria-live="polite">{available ? "Explore a sample provider" : "Bring Cavinova to your area"}</h3></div>
            <div className="flex flex-wrap gap-2" aria-label="Illustrative search outcomes">
              <Button variant={available?"default":"outline"} aria-pressed={available} onClick={()=>{setAvailable(true);setInquiry("");}}>Providers available</Button>
              <Button variant={!available?"default":"outline"} aria-pressed={!available} onClick={()=>{setAvailable(false);setInquiry("");}}>No providers nearby</Button>
            </div>
          </div>
          <div className="mt-6 grid overflow-hidden rounded-lg bg-[#F0F7F7] lg:grid-cols-[1.2fr_0.8fr]">
            <div className="min-w-0"><LocatorMap zip={searchedZip} showProviders={available} /></div>
            <div className="flex flex-col justify-center p-6 md:p-9">
              {available ? <>
                <Eyebrow>Fictional listing</Eyebrow>
                <h3 className="mt-3 text-3xl">Example Spa &amp; Skin Studio</h3>
                <p className="mt-3 text-sm text-muted-foreground">123 Example Avenue, Sample City</p>
                <p className="mt-3 leading-relaxed text-muted-foreground">A sample Premier Partner offering personalized facials and professional skincare consultations.</p>
                <Button className="mt-6 w-fit" onClick={()=>setInquiry(searchedZip)}>Preview consultation inquiry <ArrowRight aria-hidden /></Button>
                {inquiry && <p role="status" className="mt-4 text-sm text-teal-deep">Sample inquiry for ZIP {inquiry} created on this page. No information was sent. See how the referral journey works below.</p>}
              </> : <>
                <Eyebrow>Illustrative no-result scenario</Eyebrow>
                <h3 className="mt-3 text-3xl">Be part of what comes next.</h3>
                <p className="mt-4 leading-relaxed text-muted-foreground">In a future network, local interest could help identify communities where professional outreach would be valuable.</p>
                <Button asChild className="mt-6 w-fit"><Link to="/contact" search={{interest:"locator",zip:searchedZip}}>Express interest <ArrowRight aria-hidden /></Link></Button>
                <p className="mt-3 text-xs text-muted-foreground">Opens the academic project's Contact form. Nothing is submitted automatically.</p>
              </>}
            </div>
          </div>
          <p className="mt-3 text-xs text-muted-foreground">All maps, pins, listings and availability outcomes are fictional demonstrations, not actual search results.</p>
        </div>}
      </Section>
      <Section className="py-10 md:py-14">
        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
          <div><Eyebrow>Growing the Signature Network</Eyebrow><h2 className="mt-3 text-4xl md:text-5xl">Where interest becomes opportunity.</h2><p className="mt-4 text-lg leading-relaxed text-muted-foreground">Even when a consumer cannot find a participating provider, their voluntary expression of interest could help guide the network's expansion.</p><p className="mt-4 text-sm text-muted-foreground">Geographic interest is a planning signal, not confirmed demand or bookings.</p></div>
          <ol className="border-l border-[#92BFC2] pl-7">
            {[["Consumer interest","A visitor finds no participating provider nearby and chooses to express interest."],["Geographic demand signals","Voluntary registrations could reveal communities with potential unmet interest."],["Targeted professional outreach","Cavinova could prioritize conversations with suitable aesthetic practices in those areas."],["Network expansion","New partnerships could bring the experience closer to interested consumers."]].map(([title,detail],i)=><li key={title} className="relative pb-6 last:pb-0"><span className="absolute -left-[39px] top-0 flex size-5 items-center justify-center rounded-full bg-[#07515B] text-[10px] text-white">{i+1}</span><h3 className="text-xl">{title}</h3><p className="mt-1 text-sm leading-relaxed text-muted-foreground">{detail}</p></li>)}
          </ol>
        </div>
      </Section>
      <section className="bg-gradient-to-b from-[#E8F4F4] via-[#F6FAFA] to-background">
        <Section className="py-12 md:py-16">
          <div className="mx-auto max-w-3xl text-center"><Eyebrow>From discovery to connection</Eyebrow><h2 className="mt-3 text-4xl md:text-5xl">Connecting beauty with opportunity.</h2><p className="mt-4 text-muted-foreground">A proposed referral journey designed to connect consumer interest with the professional network.</p></div>
          <ol className="relative mt-12 grid gap-8 md:grid-cols-5 md:gap-5">
            <div aria-hidden className="absolute left-[10%] right-[10%] top-7 hidden h-px bg-[#92BFC2] md:block" />
            {steps.map(({title,detail,Icon},i)=><li key={title} className="relative flex gap-5 md:block md:text-center"><div className="relative flex size-14 shrink-0 items-center justify-center rounded-full border border-[#92BFC2] bg-[#F5FBFB] text-teal-deep md:mx-auto"><Icon className="size-6" aria-hidden /></div><div><p className="mt-1 text-xs tracking-widest text-teal-deep md:mt-5">0{i+1}</p><h3 className="mt-2 text-2xl">{title}</h3><p className="mt-2 text-sm leading-relaxed text-muted-foreground">{detail}</p></div></li>)}
          </ol>
          <div className="mx-auto mt-12 max-w-4xl border-t border-[#BBD6D8] pt-8 text-center">
            <h3 className="text-2xl">How referral priority could work</h3>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-3 sm:gap-5">
              {[...tiers].reverse().map((tier,i)=><div key={tier.name} className="flex items-center gap-3 sm:gap-5"><div><img src={tier.image} alt={tier.name+" concept seal"} loading="lazy" className="mx-auto size-14 object-contain sm:size-20"/><p className="mt-2 text-sm font-medium">{tier.name}</p></div>{i<3&&<ArrowRight aria-hidden className="size-4 text-teal-deep"/>}</div>)}
            </div>
            <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-muted-foreground">An illustrative priority sequence for eligible local partners. If an inquiry goes unanswered, it could move to the next tier. Consumer choice, consent, suitability and availability would take precedence. Timing and eligibility rules are not finalized.</p>
          </div>
        </Section>
      </section>
      <Section className="py-12 md:py-16">
        <div id="partner-portal" className="scroll-mt-24">
          <div className="max-w-3xl"><Eyebrow>The Premier Partner Portal</Eyebrow><h2 className="mt-3 text-4xl md:text-5xl">Your business. Connected.</h2><p className="mt-4 text-lg text-muted-foreground">One proposed digital workspace for the professional beauty experience, from consumer connections to everyday practice support.</p></div>
          <figure className="mt-8"><img src="/Cavinova%20Premier%20Partner%20Portal%20spa%20workspace.png" alt="Concept desktop portal and companion mobile app" loading="lazy" className="w-full rounded-lg object-cover shadow-soft"/><figcaption className="mt-3 text-xs text-muted-foreground">Illustrative desktop and mobile interface concepts. All displayed data are fictional; software is not operational.</figcaption></figure>
          <div className="mt-8 grid gap-x-10 md:grid-cols-2">{features.map(({Icon,title,detail})=><div key={title} className="flex gap-4 border-b py-5"><Icon aria-hidden className="mt-1 size-6 shrink-0 text-teal-deep"/><div><h3 className="text-xl">{title}</h3><p className="mt-2 text-sm leading-relaxed text-muted-foreground">{detail}</p></div></div>)}</div>
        </div>
      </Section>
      <section className="bg-gradient-to-b from-[#F0F7F7] to-[#F9F2F5]">
        <Section className="py-12 md:py-16">
          <div className="mx-auto max-w-3xl text-center"><Eyebrow>Premier Partner recognition</Eyebrow><h2 className="mt-3 text-4xl md:text-5xl">Recognition that grows with you.</h2><p className="mt-4 text-muted-foreground">A proposed membership journey recognizing education, engagement and growth within the Cavinova Signature Network.</p></div>
          <div className="mt-10 grid grid-cols-2 gap-x-5 gap-y-9 md:grid-cols-4 md:gap-8">{tiers.map(tier=><article key={tier.name} className="text-center"><img src={tier.image} alt={tier.name+" Premier Partner concept seal"} loading="lazy" className="mx-auto w-full max-w-[180px] object-contain"/><h3 className="mt-4 text-2xl">{tier.name}</h3><p className="mt-1 text-xs uppercase tracking-widest text-teal-deep">{tier.detail}</p><p className="mt-3 text-sm leading-relaxed text-muted-foreground">{tier.description}</p></article>)}</div>
          <p className="mx-auto mt-8 max-w-3xl text-center text-xs leading-relaxed text-muted-foreground">Proposed recognition is not medical accreditation or licensure. Program requirements, benefits and referral rules are not finalized. Membership tiers do not represent differences in treatment quality.</p>
        </Section>
      </section>
      <Section className="py-12 text-center md:py-16"><Eyebrow>Become part of the vision</Eyebrow><h2 className="mt-3 text-4xl">Exceptional experiences begin together.</h2><p className="mx-auto mt-4 max-w-xl text-muted-foreground">Share your professional feedback or explore our vision for the future of beauty.</p><div className="mt-6 flex flex-wrap justify-center gap-3"><Button asChild><Link to="/contact" search={{interest:"provider"}}>Express professional interest <ArrowRight aria-hidden /></Link></Button><Button variant="outline" asChild><Link to="/vision">Discover our vision</Link></Button></div></Section>
    </>
  );
}

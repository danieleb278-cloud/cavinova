import { createFileRoute } from "@tanstack/react-router";
import { Eyebrow, Section, seo } from "@/components/site";
import { serumFamilies } from "@/lib/venture-plans";
import spaPhoto from "@/assets/professional-spa-editorial.jpg";

export const Route = createFileRoute("/vision")({
  staticData: { sitemap: true },
  head: () => ({
    links: [{ rel: "canonical", href: "https://cavinova.lovable.app/vision" }],
    meta: [
      ...seo(
        "The Future of Cavinova — Our Vision",
        "An aspirational Cavinova vision connecting professional facial concepts, coordinated home skincare and future sensory beauty rituals.",
      ).meta,
      { property: "og:url", content: "https://cavinova.lovable.app/vision" },
    ],
  }),
  component: Vision,
});

const familyVision: Record<string, { concern: string; sensory: string }> = {
  "Hydrate & Glow": { concern: "Dry skin", sensory: "Cucumber / white tea" },
  "Smooth & Firm": { concern: "Signs of aging", sensory: "Rose / sandalwood" },
  "Brighten & Even Tone": { concern: "Dark spots", sensory: "Bergamot / neroli" },
  "Texture & Polish": { concern: "Rough, bumpy texture", sensory: "Green tea / bamboo" },
  "Glass Skin": {
    concern: "A premium, comprehensive all-in-one facial experience",
    sensory: "White orchid / soft amber",
  },
};

const rituals = [
  { name: "Scented candles", description: "A collection-inspired scent for a quiet moment at home." },
  { name: "Linen sprays", description: "A sensory accent for linens and personal spaces." },
  { name: "Facial mists", description: "A separate everyday skincare concept within the home ritual." },
  { name: "Hydrogel under-eye patches", description: "An envisioned addition to a personal skincare pause." },
  { name: "Gift sets", description: "Coordinated skincare and sensory pieces, brought together for gifting." },
  { name: "At-home ritual kits", description: "A curated combination of home skincare and sensory essentials." },
] as const;

function Vision() {
  return (
    <>
      <section className="editorial-hero editorial-dark relative isolate overflow-hidden bg-background text-foreground">
        <img
          src={spaPhoto}
          alt="Editorial spa setting with linens and a calm treatment space"
          className="absolute inset-0 -z-10 h-full w-full object-cover"
          fetchPriority="high"
        />
        <div className="mx-auto max-w-7xl px-6 py-16 sm:px-10 md:py-24">
          <Eyebrow>Our Vision · Future concepts</Eyebrow>
          <p className="mt-5 text-sm">The Future of Cavinova</p>
          <h1 className="mt-4 max-w-2xl text-4xl leading-tight sm:text-5xl lg:text-6xl">
            Beyond technology. A complete beauty ritual.
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-relaxed">
            Our vision begins with transforming how skincare is delivered. But it doesn’t end there.
            We envision Cavinova evolving into a complete beauty and wellness experience, connecting
            advanced professional treatments with personalized skincare, sensory rituals and everyday
            moments of self-care.
          </p>
          <p className="mt-8 text-xs text-muted-foreground">
            Generated lifestyle imagery · Not an actual Cavinova facility
          </p>
        </div>
      </section>

      <Section>
        <div className="grid gap-10 lg:grid-cols-[1fr_1.35fr]">
          <div>
            <Eyebrow>01 · Cavinova Professional</Eyebrow>
            <h2 className="mt-4 max-w-md text-4xl sm:text-5xl">Technology with a personal touch.</h2>
          </div>
          <div className="max-w-2xl space-y-5 text-lg text-muted-foreground">
            <p>
              At the center of our vision is a personalized facial experience built around advanced
              acoustic technology. The proposed Cavinova system brings together ultrasound,
              acoustically responsive microbubbles and a professional serum selected around individual
              skincare priorities.
            </p>
            <p>
              We envision a professional experience that connects the chosen formulation, the
              treatment setting and a coordinated home routine—so the facial feels personal from
              beginning to end.
            </p>
          </div>
        </div>
      </Section>

      <div className="bg-muted/40">
        <Section>
          <div className="grid gap-10 lg:grid-cols-[1fr_1.35fr]">
            <div>
              <Eyebrow>02 · Cavinova Home</Eyebrow>
              <h2 className="mt-4 max-w-md text-4xl sm:text-5xl">The ritual continues at home.</h2>
            </div>
            <div className="max-w-2xl space-y-5 text-lg text-muted-foreground">
              <p>
                Coordinated retail serum and moisturizer pairs would carry each collection’s focus
                into everyday skincare. Home-care formulas would be separate from the professional
                acoustic formulations, designed around their own intended use.
              </p>
              <p>
                Each family is envisioned as multipurpose, with a tailored primary concern rather
                than a single-purpose identity. The focuses below describe future formulation goals,
                not established results.
              </p>
            </div>
          </div>
          <div className="mt-12 border-t">
            {serumFamilies.map((family) => {
              const vision = familyVision[family.name];
              if (!vision) return null;
              return (
                <article key={family.name} className="grid gap-3 border-b py-6 md:grid-cols-[1.1fr_1fr_1fr] md:gap-8">
                  <h3 className="text-3xl">{family.name}</h3>
                  <div>
                    <p className="text-xs font-semibold uppercase text-teal-deep">Primary focus</p>
                    <p className="mt-2 text-sm text-muted-foreground">{vision.concern}</p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase text-teal-deep">Proposed sensory identity</p>
                    <p className="mt-2 text-sm text-muted-foreground">{vision.sensory}</p>
                  </div>
                </article>
              );
            })}
          </div>
          <p className="mt-5 max-w-3xl text-sm text-muted-foreground">
            Sensory identities are proposed for separate ritual extensions. They are not fragrance
            ingredients in the professional acoustic formulations, nor a specification for every
            home-care product.
          </p>
        </Section>
      </div>

      <div className="editorial-dark bg-background text-foreground">
        <Section>
          <div className="grid gap-10 lg:grid-cols-[1fr_1.35fr]">
            <div>
              <Eyebrow>The signature luxury collection · Future concept</Eyebrow>
              <h2 className="mt-4 text-5xl sm:text-6xl">Glass Skin</h2>
              <p className="mt-5 font-serif text-2xl text-muted-foreground">A complete ritual. A signature experience.</p>
            </div>
            <div className="max-w-2xl space-y-5 text-lg text-muted-foreground">
              <p>
                Glass Skin is envisioned as Cavinova’s signature luxury collection: a premium,
                comprehensive all-in-one facial experience, paired with coordinated home skincare
                and sensory rituals.
              </p>
              <p>
                The packaging concept explores pearlescent finishes and champagne accents. White
                orchid and soft amber would define its separate sensory extensions—a distinct
                expression of the collection, not fragrance added to the professional formulation.
              </p>
              <p className="text-xs">Packaging direction only · No new product artwork or manufactured packaging is presented.</p>
            </div>
          </div>
        </Section>
      </div>

      <Section>
        <div className="grid gap-10 lg:grid-cols-[1fr_1.35fr]">
          <div>
            <Eyebrow>03 · Cavinova Rituals</Eyebrow>
            <h2 className="mt-4 max-w-md text-4xl sm:text-5xl">Beauty beyond the treatment room.</h2>
          </div>
          <div>
            <p className="max-w-2xl text-lg text-muted-foreground">
              We envision sensory beauty and wellness extensions that bring the collections into
              everyday moments of self-care. These are future concepts, not announced products.
            </p>
            <div className="mt-8 grid gap-x-8 sm:grid-cols-2">
              {rituals.map((ritual) => (
                <article key={ritual.name} className="border-t py-6">
                  <h3 className="text-2xl">{ritual.name}</h3>
                  <p className="mt-3 text-sm text-muted-foreground">{ritual.description}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </Section>

      <section className="border-t bg-background">
        <div className="mx-auto max-w-4xl px-6 py-14 text-center sm:px-10 md:py-20">
          <Eyebrow>The Future of Cavinova</Eyebrow>
          <p className="mt-5 font-serif text-3xl leading-snug sm:text-4xl">
            We believe the future of beauty is not simply a better product. It’s a better experience.
          </p>
        </div>
      </section>
    </>
  );
}
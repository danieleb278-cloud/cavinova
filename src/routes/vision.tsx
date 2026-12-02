import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ImageIcon } from "lucide-react";
import { Eyebrow, Section, seo } from "@/components/site";
import { Cite, References } from "@/components/references";
import { ImageLightbox } from "@/components/image-lightbox";
import { Button } from "@/components/ui/button";
import { serumFamilies } from "@/lib/venture-plans";
import visionMark from "@/assets/cavinova-vision-mark.png.asset.json";
import professionalCollection from "@/assets/cavinova-professional-serum-collection.webp.asset.json";
import homeCollection from "@/assets/cavinova-combined-skincare-collection.webp.asset.json";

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
};

const futureCollections = [
  {
    name: "Texture & Polish",
    description: "A lavender collection envisioned around the appearance of uneven-looking texture.",
    packaging: "Lavender packaging direction",
  },
  {
    name: "Glass Skin",
    description: "A pearlescent champagne collection envisioned as a premium, all-in-one beauty ritual.",
    packaging: "Pearlescent champagne packaging direction",
  },
] as const;

const rituals = [
  { name: "Candles", description: "A collection-inspired scent for a quiet moment at home." },
  { name: "Linen mists", description: "A sensory accent for linens and personal spaces." },
  { name: "Facial mists", description: "A separate everyday skincare concept within the home ritual." },
  { name: "Hydrogel under-eye patches", description: "An envisioned addition to a personal skincare pause." },
  { name: "Gift sets", description: "Coordinated skincare and sensory pieces, brought together for gifting." },
  { name: "Ritual kits", description: "A curated combination of home skincare and sensory essentials." },
] as const;

const visionReferences = ["B", "P"] as const;

function VisionImageSlot({ label, wide = false }: { label: string; wide?: boolean }) {
  return (
    <div
      className={`vision-image-slot${wide ? " vision-image-slot-wide" : ""}`}
      role="img"
      aria-label={`${label} — approved image pending`}
    >
      <ImageIcon className="size-7 text-teal-deep/40" strokeWidth={1.25} aria-hidden="true" />
      <span className="text-center font-serif text-xl">{label}</span>
      <span className="text-center text-xs text-muted-foreground">Approved image pending</span>
    </div>
  );
}

function Vision() {
  return (
    <div className="vision-page">
      <section className="vision-hero editorial-hero relative isolate overflow-hidden bg-background text-foreground">
        <img
          src={visionMark.url}
          alt="Cavinova wordmark with a teal acoustic waveform above the tagline Advanced Acoustic Aesthetics"
          width={1547}
          height={687}
          className="vision-hero-mark"
          fetchPriority="high"
        />
        <div className="mx-auto max-w-7xl px-6 pb-36 pt-14 sm:px-10 md:pb-24 md:pt-20 lg:pb-28">
          <h1 className="max-w-2xl text-4xl leading-tight sm:text-5xl lg:text-6xl">
            Beyond the surface. Beyond the product.
          </h1>
          <h2 className="mt-5 font-serif text-2xl">The future of Cavinova</h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
            Cavinova began with a simple question: What if the next breakthrough in skincare isn't
            what we deliver, but how we deliver it?
          </p>
          <p className="mt-6 max-w-xl text-xs leading-relaxed text-muted-foreground">
            An aspirational academic venture concept · No products, collections or services shown are commercially available.
          </p>
        </div>
      </section>

      <div className="vision-band vision-band-champagne">
        <Section className="grid gap-7 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
          <div>
            <Eyebrow>The delivery perspective</Eyebrow>
            <h2 className="mt-3 max-w-sm text-4xl sm:text-5xl">A different way forward.</h2>
          </div>
          <div className="max-w-2xl space-y-5 text-lg leading-relaxed text-muted-foreground">
            <p>
              For decades, the beauty industry has searched for the next miracle ingredient. But what
              if the breakthrough we've been looking for isn't a new ingredient at all? What if it's
              unlocking the potential of the ingredients we already know and love? Advances in skin
              delivery science are shifting the conversation from what we put on our skin to how
              effectively we deliver it.<Cite ids={visionReferences} order={visionReferences} />
            </p>
            <p>
              Whether we're delivering a skincare ingredient or a complete facial experience, how we
              deliver it is just as important as what we deliver.
            </p>
          </div>
        </Section>
      </div>

      <div className="vision-band vision-band-blush">
        <Section className="grid gap-7 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
          <div>
            <Eyebrow>A multi-sensory vision</Eyebrow>
            <h2 className="mt-3 max-w-sm text-4xl sm:text-5xl">From routine to ritual.</h2>
          </div>
          <div className="max-w-2xl space-y-5 text-lg leading-relaxed text-muted-foreground">
            <p>
              A beautiful formulation, an advanced treatment, a delicate fragrance, the softness of
              fresh linens, the warmth of candlelight. Each offers something individually, but together
              they create an experience greater than any one element alone.
            </p>
            <p>
              Our vision is to bring these elements together, transforming skincare from a routine
              into a ritual that indulges the senses.
            </p>
            <p>
              From the professional treatment room to the comfort of home, we envision a seamless
              beauty experience through personalized skincare, advanced acoustic technology and
              thoughtfully curated sensory collections.
            </p>
          </div>
        </Section>
      </div>

      <div className="vision-band vision-band-aqua">
        <Section className="grid items-center gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          <div>
            <Eyebrow>01 · Cavinova Professional</Eyebrow>
            <h2 className="mt-3 max-w-md text-4xl sm:text-5xl">Technology with a personal touch.</h2>
            <div className="mt-5 max-w-xl space-y-4 leading-relaxed text-muted-foreground">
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
          <figure className="min-w-0">
            <div className="vision-image-frame">
              <ImageLightbox
                src={professionalCollection.url}
                title="Cavinova professional serum collection concept: Hydrate & Glow, Smooth & Firm and Brighten & Even Tone treatment serums on a spa backbar"
                width={1536}
                height={1024}
                proportionalPreview
              />
            </div>
            <figcaption className="mt-2 text-xs text-muted-foreground">
              Conceptual professional collection rendering · Not a manufactured product
            </figcaption>
          </figure>
        </Section>
      </div>

      <Section>
        <div className="grid gap-7 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
          <div>
            <Eyebrow>02 · Cavinova Home</Eyebrow>
            <h2 className="mt-3 max-w-md text-4xl sm:text-5xl">The ritual continues at home.</h2>
          </div>
          <div className="max-w-2xl space-y-4 leading-relaxed text-muted-foreground">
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
        <div className="mt-8 grid items-center gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
          <figure className="min-w-0">
            <div className="vision-image-frame">
              <ImageLightbox
                src={homeCollection.url}
                title="Cavinova home skincare collection concept with three coordinated serum and moisturizer pairs"
                width={1774}
                height={887}
              />
            </div>
            <figcaption className="mt-2 text-xs text-muted-foreground">
              Conceptual home collection rendering · Separate from professional treatment formulations
            </figcaption>
          </figure>
          <div className="border-t">
            {serumFamilies.filter((family) => family.stage === "initial").map((family) => {
              const vision = familyVision[family.name];
              if (!vision) return null;
              return (
                <article key={family.name} className="grid gap-3 border-b py-5 sm:grid-cols-2 sm:gap-6">
                  <div>
                    <h3 className="text-2xl">{family.name}</h3>
                    <p className="mt-2 text-sm text-muted-foreground">{vision.concern}</p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-teal-deep">Proposed sensory identity</p>
                    <p className="mt-2 text-sm text-muted-foreground">{vision.sensory}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </Section>

      <div className="vision-band vision-band-champagne">
        <Section>
          <div className="grid gap-4 md:grid-cols-[0.8fr_1.2fr] md:gap-14">
            <div>
              <Eyebrow>Future collection concepts</Eyebrow>
              <h2 className="mt-3 text-4xl sm:text-5xl">New rituals, imagined.</h2>
            </div>
            <p className="max-w-2xl self-end leading-relaxed text-muted-foreground">
              These collection directions are aspirational concepts only. They are not available products, finalized formulations or launch commitments.
            </p>
          </div>
          <div className="mt-8 grid gap-8 md:grid-cols-2 md:gap-10">
            {futureCollections.map((collection) => (
              <article key={collection.name} className="border-t pt-6">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal-deep">Future concept</p>
                <h3 className="mt-2 text-3xl">{collection.name}</h3>
                <p className="mt-3 max-w-lg leading-relaxed text-muted-foreground">{collection.description}</p>
                <p className="mb-4 mt-3 text-xs text-muted-foreground">{collection.packaging}</p>
                <VisionImageSlot label={`${collection.name} approved packaging`} />
              </article>
            ))}
          </div>
        </Section>
      </div>

      <div className="vision-band vision-band-blush">
        <Section>
          <div className="grid gap-7 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
            <div>
              <Eyebrow>03 · Cavinova Rituals</Eyebrow>
              <h2 className="mt-3 max-w-md text-4xl sm:text-5xl">Beauty beyond the treatment room.</h2>
            </div>
            <div className="max-w-2xl space-y-4 leading-relaxed text-muted-foreground">
              <p>
                We envision sensory beauty and wellness extensions that bring the collections into
                everyday moments of self-care. These are future concepts, not announced products.
              </p>
              <p className="text-sm">
                Fragrance belongs to these separate sensory extensions, not to the professional acoustic treatment formulations.
              </p>
            </div>
          </div>
          <div className="mt-8">
            <VisionImageSlot label="Wide sensory ritual hero image" wide />
          </div>
          <div className="mt-8 grid items-start gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:gap-12">
            <div className="grid gap-x-8 sm:grid-cols-2">
              {rituals.map((ritual) => (
                <article key={ritual.name} className="border-t py-5">
                  <h3 className="text-2xl">{ritual.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{ritual.description}</p>
                </article>
              ))}
            </div>
            <VisionImageSlot label="Sensory product collection image" />
          </div>
        </Section>
      </div>

      <Section className="text-center">
        <div className="mx-auto max-w-3xl">
          <Eyebrow>The Cavinova vision</Eyebrow>
          <p className="mt-5 text-lg text-muted-foreground">Not simply another skincare product. Not simply another facial.</p>
          <h2 className="mt-3 text-4xl sm:text-5xl">A complete beauty experience.</h2>
          <p className="mt-4 font-serif text-3xl">Cavinova. Beyond the surface.</p>
          <p className="mx-auto mt-6 max-w-xl leading-relaxed text-muted-foreground">
            We invite professionals to explore how they could grow alongside the Cavinova brand and help shape its envisioned beauty experience.
          </p>
          <Button asChild size="lg" className="vision-action mt-6 h-auto max-w-full whitespace-normal rounded-full px-7 py-3">
            <Link to="/opportunity">
              Explore For Professionals <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </Section>

      <References ids={visionReferences} order={visionReferences} />
    </div>
  );
}

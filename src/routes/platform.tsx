import heroRender from "@/assets/cavinova-system-serum-lineup.webp.asset.json";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";
import { Eyebrow, Section, seo } from "@/components/site";
import { Button } from "@/components/ui/button";
import { ImageLightbox } from "@/components/image-lightbox";
import { productReservoirs, productHomeCollections, productSerums } from "@/lib/products-presentation";
import { SerumMatch } from "@/components/serum-match";
import professionalCollection from "@/assets/cavinova-professional-serum-collection.webp.asset.json";
import wholeSystem from "@/assets/cavinova-whole-system-hero.webp.asset.json";
import handpieceReservoirs from "@/assets/cavinova-handpiece-reservoirs.webp.asset.json";
import touchscreenConsole from "@/assets/cavinova-touchscreen-console.webp.asset.json";
import microbubbleBlister from "@/assets/cavinova-microbubble-blister.webp.asset.json";
import aquaReservoirs from "@/assets/cavinova-aqua-reservoirs-corrected.webp.asset.json";

export const Route = createFileRoute("/platform")({
  staticData: { sitemap: true },
  head: () => seo("Products — The Cavinova System", "Explore the Cavinova system concept, proposed ultrasound controls, microbubble consumables, three professional serum families and distinct home skincare collections."),
  component: Platform,
});

const controls = [
  "Integrated serum dispensing",
  "Touchscreen serum and duration selection with automatic setting selection",
  "Start/pause control",
  "Automatic shutoff",
];

function Platform() {
  return (
    <div className="products-page">
      <div className="products-band products-band-blush">
        <Section className="grid items-center gap-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-10">
          <div className="min-w-0">
            <Eyebrow>The Cavinova System</Eyebrow>
            <h1 className="mt-3 text-4xl leading-tight sm:text-5xl xl:text-6xl">One system. Endless possibilities.</h1>
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground">Intelligent ultrasound, acoustic-responsive microbubbles and targeted professional formulations, brought together in one personalized facial experience.</p>
            <p className="mt-4 text-xs text-muted-foreground">Proposed system and formulation concepts · Not commercially available</p>
          </div>
          <figure className="mt-6 min-w-0 lg:mt-0">
            <ImageLightbox
              src={wholeSystem.url}
              title="Cavinova system concept: ultrasound handpiece in its base, touchscreen console, 5 mL and 10 mL reservoirs, freeze-dried microbubble doses and three professional serums"
              width={1536}
              height={1024}
            />
            <figcaption className="mt-2 text-xs text-muted-foreground">
              Conceptual system rendering · Proposed components
            </figcaption>
          </figure>
        </Section>
      </div>

      <div className="products-band products-band-champagne">
        <Section className="acoustic-gap acoustic-gap-teal grid items-center gap-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
          <div className="mx-auto grid min-w-0 w-full max-w-[440px] grid-cols-1 gap-4 lg:mx-0 lg:max-w-[520px]">
            <figure className="min-w-0">
              <ImageLightbox
                src={handpieceReservoirs.url}
                title="Cavinova ultrasound handpiece in its base with interchangeable 5 mL and 10 mL serum reservoirs"
                width={1536}
                height={1024}
              />
              <figcaption className="mt-2 text-xs text-muted-foreground">
                Conceptual handpiece rendering
              </figcaption>
            </figure>
            <figure className="min-w-0">
              <ImageLightbox
                src={touchscreenConsole.url}
                title="Cavinova touchscreen console showing serum selection and 30- or 60-minute duration choices"
                width={1536}
                height={1024}
              />
              <figcaption className="mt-2 text-xs text-muted-foreground">
                Illustrative touchscreen interface
              </figcaption>
            </figure>
          </div>
          <div className="min-w-0">
            <Eyebrow>Intelligent by design</Eyebrow>
            <h2 className="mt-3 text-3xl leading-tight sm:text-4xl">Technology designed around the treatment.</h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">The Cavinova system concept pairs an ergonomic ultrasound handpiece with intelligent touchscreen controls, making personalization part of the treatment experience.</p>
            <h3 className="mt-5 font-sans text-sm font-semibold">Proposed features</h3>
            <p className="mt-3 text-sm font-semibold">Interchangeable snap-in reservoirs</p>
            <div className="mt-2 grid items-center gap-4 border-y py-3 sm:grid-cols-[0.85fr_1.15fr]">
              <dl className="grid grid-cols-2 gap-3">
                {productReservoirs.map(({ durationMinutes, volumeMl, capacityMl }) => (
                  <div key={durationMinutes}>
                    <dt className="font-serif text-2xl">{durationMinutes} minutes</dt>
                    <dd className="mt-1 text-xs text-muted-foreground">{volumeMl} mL fill · {capacityMl} mL capacity</dd>
                  </div>
                ))}
              </dl>
              <figure className="min-w-0">
                <ImageLightbox
                  src={aquaReservoirs.url}
                  title="Cavinova proposed 5 mL and 10 mL snap-in reservoirs filled with bubbly aqua serum"
                  width={1128}
                  height={744}
                />
                <figcaption className="mt-2 text-xs text-muted-foreground">
                  Conceptual reservoir rendering · 5 mL and 10 mL
                </figcaption>
              </figure>
            </div>
            <ul className="mt-3 space-y-2">
              {controls.map((feature) => <li key={feature} className="flex gap-2 text-sm text-muted-foreground"><Check className="mt-1 size-4 shrink-0 text-teal-deep" aria-hidden="true" />{feature}</li>)}
            </ul>
          </div>
        </Section>
      </div>

      <div className="products-band products-band-aqua">
        <Section className="grid items-center gap-6 md:grid-cols-2 lg:gap-10">
          <div className="min-w-0">
            <Eyebrow>Microbubble consumables</Eyebrow>
            <h2 className="mt-3 text-3xl leading-tight sm:text-4xl">Small bubbles. Precisely portioned.</h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">Our concept pairs targeted professional serums with a preportioned freeze-dried microbubble dose, designed to be mixed before treatment.</p>
            <Button asChild variant="link" className="mt-4 h-auto whitespace-normal px-0 text-left"><Link to="/science">Explore the microbubble mechanism <ArrowRight aria-hidden="true" /></Link></Button>
          </div>
          <figure className="min-w-0">
            <ImageLightbox
              src={microbubbleBlister.url}
              title="Cavinova acoustic-responsive microbubble concept: freeze-dried doses in a blister strip beside their packaging"
              width={1774}
              height={887}
            />
            <figcaption className="mt-2 text-xs text-muted-foreground">
              Conceptual consumable rendering · Preportioned doses
            </figcaption>
          </figure>
        </Section>
      </div>

      <div className="products-band products-band-blush">
        <Section className="acoustic-gap acoustic-gap-pink">
          <div className="grid gap-4 md:grid-cols-[0.9fr_1.1fr] md:gap-10">
            <div><Eyebrow>Professional skincare</Eyebrow><h2 className="mt-3 text-3xl leading-tight sm:text-4xl">Different skin. Different needs.</h2></div>
            <div><p className="leading-relaxed text-muted-foreground">Three targeted professional serum families, each designed around a primary skincare concern while supporting a personalized facial experience.</p><p className="mt-3 text-xs text-muted-foreground">Proposed formulation goals · Not demonstrated product benefits</p></div>
          </div>
          <div className="mt-6 grid items-center gap-6 md:grid-cols-[1.05fr_1fr] md:gap-10">
            <figure className="min-w-0">
              <ImageLightbox
                src={professionalCollection.url}
                title="Cavinova professional serum collection concept: Hydrate & Glow, Smooth & Firm and Brighten & Even Tone treatment serums on a spa backbar"
                width={1536}
                height={1024}
                proportionalPreview
              />
              <figcaption className="mt-2 text-xs text-muted-foreground">Conceptual professional backbar rendering</figcaption>
            </figure>
            <dl className="min-w-0 divide-y border-y">
              {productSerums.map((family) => (
                <div key={family.name} className="py-3 first:pt-0 last:pb-0">
                  <dt className="text-2xl">{family.name}</dt>
                  <dd className="mt-1 text-sm text-muted-foreground">{family.goal}</dd>
                </div>
              ))}
            </dl>
          </div>
          <figure className="mt-10">
            <ImageLightbox
              src={heroRender.url}
              title="Cavinova system concept: handpiece in its base with Hydrate & Glow, Smooth & Firm, and Brighten & Even Tone serum bottles"
              width={1671}
              height={941}
              proportionalPreview
            />
            <figcaption className="mt-3 text-xs text-muted-foreground">
              Handpiece with the three professional serum options.
            </figcaption>
          </figure>
        </Section>
      </div>

      <div className="products-band products-band-champagne">
        <Section>
          <div className="grid gap-4 md:grid-cols-[1.1fr_0.9fr] md:gap-10">
            <div><Eyebrow>Cavinova at home</Eyebrow><h2 className="mt-3 text-3xl leading-tight sm:text-4xl">The experience doesn’t end in the treatment room.</h2></div>
            <p className="leading-relaxed text-muted-foreground">Complementary home skincare collections pair a targeted serum with a moisturizer, extending the personalized skincare ritual beyond the professional facial. Home formulations are distinct from professional treatment formulations.</p>
          </div>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {productHomeCollections.map((family) => (
              <article key={family.name} className="min-w-0">
                <ImageLightbox
                  src={family.image}
                  title={`Cavinova ${family.name} home collection concept: targeted serum and matching moisturizer`}
                  width={1536}
                  height={1024}
                  proportionalPreview
                />
                <h3 className="mt-4 text-2xl">{family.name}</h3>
                <p className="mt-2 text-sm text-muted-foreground">Targeted home serum + matching moisturizer</p>
              </article>
            ))}
          </div>
          <p className="mt-4 text-xs text-muted-foreground">Conceptual home collection renderings · Separate home formulation concepts</p>
        </Section>
      </div>
      <div className="products-band products-band-aqua">
        <SerumMatch compact />
      </div>
    </div>
  );
}

import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Eyebrow, seo } from "@/components/site";
import { Cite, References } from "@/components/references";
import { Button } from "@/components/ui/button";
import visionMark from "@/assets/cavinova-vision-mark.png.asset.json";
import spaRoomAsset from "@/assets/cavinova-spa-treatment-room.webp.asset.json";
import homeVanityAsset from "@/assets/cavinova-home-vanity-ritual.webp.asset.json";
import texturePolishAsset from "@/assets/cavinova-texture-polish-duo.webp.asset.json";
import glassSkinAsset from "@/assets/cavinova-glass-skin-duo.webp.asset.json";
import sensoryVanityAsset from "@/assets/cavinova-sensory-vanity-scene.webp.asset.json";
import candleAsset from "@/assets/cavinova-sensory-candle-trio.webp.asset.json";
import fragranceAsset from "@/assets/cavinova-sensory-fragrance-collection.webp.asset.json";
import bathAsset from "@/assets/cavinova-bath-ritual-collection.webp.asset.json";

export const Route = createFileRoute("/vision")({
  staticData: { sitemap: true },
  head: () => ({
    links: [{ rel: "canonical", href: "https://cavinova.lovable.app/vision" }],
    meta: [
      ...seo(
        "The Future of Cavinova — Our Vision",
        "An aspirational Cavinova vision connecting professional facial concepts, future formulations and sensory beauty rituals at home.",
      ).meta,
      { property: "og:url", content: "https://cavinova.lovable.app/vision" },
    ],
  }),
  component: Vision,
});

const visionReferences = ["B", "P"] as const;

function Vision() {
  return (
    <div className="vision-page">
      <div className="vision-atmosphere" aria-hidden="true">
        <span className="vision-bubble vision-bubble-one" />
        <span className="vision-bubble vision-bubble-two" />
        <span className="vision-bubble vision-bubble-three" />
        <span className="vision-bubble vision-bubble-four" />
        <svg className="vision-waves" viewBox="0 0 1440 2400" preserveAspectRatio="none">
          <path d="M-120 430 C 180 260, 420 600, 720 430 S 1260 260, 1560 430" />
          <path d="M-160 1190 C 140 990, 450 1390, 760 1190 S 1260 1010, 1580 1190" />
          <path d="M-140 1990 C 160 1810, 430 2170, 740 1990 S 1250 1810, 1580 1990" />
        </svg>
      </div>

      <div className="vision-content">
        <section className="vision-opening" aria-labelledby="vision-title">
          <img
            src={visionMark.url}
            alt="Cavinova wordmark with a teal acoustic waveform above the tagline Advanced Acoustic Aesthetics"
            width={1547}
            height={687}
            className="vision-opening-mark"
            fetchPriority="high"
          />
          <h1 id="vision-title" className="text-4xl leading-tight sm:text-5xl lg:text-6xl">
            Beyond the surface. Beyond the product.
          </h1>
          <h2 className="vision-opening-subtitle">The future of Cavinova</h2>
          <div className="vision-opening-copy">
            <p>
              Cavinova began with a simple question: What if the next breakthrough in skincare isn't
              what we deliver, but how we deliver it?
            </p>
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
            <p className="vision-academic-note">
              An aspirational academic venture concept · No products, collections or services shown are commercially available.
            </p>
          </div>
        </section>

        <div className="vision-narrative">
          <section className="vision-storybeat" aria-labelledby="routine-title">
            <div className="vision-prose">
              <Eyebrow>A multi-sensory vision</Eyebrow>
              <h2 id="routine-title" className="vision-heading">From routine to ritual.</h2>
              <p>
                A beautiful formulation, an advanced treatment, a delicate fragrance, the softness of
                fresh linens, the warmth of candlelight. Each offers something individually, but together
                they create an experience greater than any one element alone.
              </p>
              <p>
                Our vision is to bring these elements together, transforming skincare from a routine
                into a ritual that indulges the senses.
              </p>
            </div>
            <figure className="vision-media vision-media-left">
              <img
                src={spaRoomAsset.url}
                alt="Conceptual spa treatment room rendering with a linen-covered bed, candles, orchids and a Cavinova wall graphic"
                width={1567}
                height={1045}
                loading="lazy"
                decoding="async"
              />
            </figure>
          </section>

          <section className="vision-storybeat" aria-label="A seamless beauty experience">
            <div className="vision-prose">
              <p className="vision-lede">
                From the professional treatment room to the comfort of home, we envision a seamless
                beauty experience through personalized skincare, advanced acoustic technology and
                thoughtfully curated sensory collections.
              </p>
            </div>
            <figure className="vision-media vision-media-right">
              <img
                src={homeVanityAsset.url}
                alt="Conceptual home vanity rendering with Cavinova serum, cream, room mist, candles and a silk sleep mask before an illuminated mirror"
                width={1536}
                height={1024}
                loading="lazy"
                decoding="async"
              />
            </figure>
          </section>

          <section className="vision-interlude" aria-labelledby="future-formulations-title">
            <Eyebrow>Future formulation concepts</Eyebrow>
            <h2 id="future-formulations-title" className="vision-heading">Possibilities, still unfolding.</h2>
            <p>
              Our exploration of personalized skincare doesn't end with our three foundational
              formulations. We envision expanding the possibilities with future formulations designed
              around different beauty needs.
            </p>
          </section>

          <section className="vision-storybeat" aria-labelledby="texture-title">
            <div className="vision-prose">
              <p className="vision-concept-label">Future formulation · Not a launch commitment</p>
              <h3 id="texture-title" className="vision-collection-title">Texture &amp; Polish</h3>
              <p>
                A lavender collection envisioned around the appearance of uneven-looking texture,
                with a fresh green tea and bamboo sensory direction.
              </p>
            </div>
            <figure className="vision-media vision-media-left vision-media-product">
              <img
                src={texturePolishAsset.url}
                alt="Conceptual Texture and Polish lavender serum bottle and refining moisturizer jar on a marble surface"
                width={1536}
                height={1024}
                loading="lazy"
                decoding="async"
              />
            </figure>
          </section>

          <section className="vision-storybeat" aria-labelledby="glass-title">
            <div className="vision-prose">
              <p className="vision-concept-label">Future formulation · Not a launch commitment</p>
              <h3 id="glass-title" className="vision-collection-title">Glass Skin</h3>
              <p>
                A pearlescent champagne collection envisioned as a premium, all-in-one beauty ritual,
                with a white orchid and soft amber sensory direction.
              </p>
            </div>
            <figure className="vision-media vision-media-right vision-media-product">
              <img
                src={glassSkinAsset.url}
                alt="Conceptual Glass Skin champagne serum bottle and radiance moisturizer jar on a marble surface with a white orchid"
                width={1536}
                height={1024}
                loading="lazy"
                decoding="async"
              />
            </figure>
          </section>

          <section className="vision-interlude" aria-labelledby="home-ritual-title">
            <Eyebrow>Beyond skincare</Eyebrow>
            <h2 id="home-ritual-title" className="vision-heading">A feeling that follows you home.</h2>
            <p>
              But our vision doesn't stop at skincare. Imagine carrying the feeling of a Cavinova
              facial into your own home, with the gentle glow of a candle, the delicate fragrance of
              freshly misted linens and a moment of relaxation created just for you.
            </p>
            <figure className="vision-media-sensory">
              <img
                src={sensoryVanityAsset.url}
                alt="Conceptual home ritual rendering with Cavinova skincare, lit candles, pink hydrangeas and an illuminated vanity mirror"
                width={1536}
                height={1024}
                loading="lazy"
                decoding="async"
              />
            </figure>
          </section>

          <section className="vision-storybeat" aria-label="Candle ritual concept">
            <div className="vision-prose">
              <h3 className="vision-ritual-title">The glow of candlelight.</h3>
              <p>
                A candle could bring a collection-inspired fragrance into a quiet evening, turning an
                ordinary pause into a more considered personal ritual.
              </p>
            </div>
            <figure className="vision-media vision-media-left vision-media-transparent">
              <img
                src={candleAsset.url}
                alt="Conceptual Cavinova candle trio in blush, champagne and aqua with an orchid and iridescent bubbles"
                width={1536}
                height={1024}
                loading="lazy"
                decoding="async"
              />
            </figure>
          </section>

          <section className="vision-storybeat" aria-label="Linen and room mist concept">
            <div className="vision-prose">
              <h3 className="vision-ritual-title">A delicate trace of fragrance.</h3>
              <p>
                Linen and room mists are imagined as separate sensory extensions, bringing a gentle
                fragrance to personal spaces rather than to professional treatment formulations.
              </p>
            </div>
            <figure className="vision-media vision-media-right vision-media-transparent">
              <img
                src={fragranceAsset.url}
                alt="Conceptual Cavinova fragrance collection with linen sprays, room mists and perfume bottles in pink and aqua"
                width={1536}
                height={1024}
                loading="lazy"
                decoding="async"
              />
            </figure>
          </section>

          <section className="vision-storybeat" aria-label="Bath and personal ritual concepts">
            <div className="vision-prose">
              <h3 className="vision-ritual-title">A moment created just for you.</h3>
              <p>
                Bath pearls or bath bombs could extend that sensory atmosphere into a bathing ritual.
                These ideas are purely about fragrance and relaxation, with no acoustic delivery role.
              </p>
              <p>
                Other possibilities—such as hydrogel eye patches and coordinated sensory rituals—remain
                ideas for exploration, not product announcements.
              </p>
            </div>
            <figure className="vision-media vision-media-left vision-media-transparent">
              <img
                src={bathAsset.url}
                alt="Conceptual Cavinova bath ritual collection with pastel bath bombs, bath pearls, bath salt soak, shower gel and body butter"
                width={1536}
                height={1024}
                loading="lazy"
                decoding="async"
              />
            </figure>
          </section>
        </div>

        <section className="vision-closing" aria-labelledby="closing-title">
          <Eyebrow>The Cavinova vision</Eyebrow>
          <h2 id="closing-title" className="vision-heading">Always a more beautiful way.</h2>
          <div className="vision-closing-copy">
            <p>
              At Cavinova, we believe there is always a better way to experience beauty. Our curiosity
              extends beyond the formulations we create and the technology we explore. We are continually
              imagining new ways to elevate the entire skincare experience, from the treatment room to
              the quiet moments we create for ourselves at home.
            </p>
            <p className="vision-closing-statement">
              Not simply better skincare. A more beautiful way to experience it.
            </p>
            <p className="vision-signature">Cavinova. Beyond the surface.</p>
            <p>
              We invite professionals to explore how they could grow alongside the Cavinova brand and
              help shape its envisioned beauty experience.
            </p>
          </div>
          <Button asChild size="lg" className="vision-action mt-7 h-auto max-w-full whitespace-normal rounded-full px-7 py-3">
            <Link to="/opportunity">
              Explore For Professionals <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
        </section>

        <References ids={visionReferences} order={visionReferences} />
      </div>
    </div>
  );
}

import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Eyebrow, Section, seo } from "@/components/site";
import { Button } from "@/components/ui/button";
import { Cite, References } from "@/components/references";
import { ImageLightbox } from "@/components/image-lightbox";
import wordmark from "@/assets/cavinova_wordmark.png.asset.json";
import microbubblePhoto from "@/assets/microbubble-editorial.png.asset.json";
import skinSerumEditorial from "@/assets/skin-serum-editorial.png.asset.json";
import microbubbleWavesEditorial from "@/assets/science-iridescent-microbubble-waves.png.asset.json";
import spaEditorial from "@/assets/professional-spa-editorial.jpg";
import collectionTrio from "@/assets/cavinova-combined-skincare-collection.webp.asset.json";
export const Route = createFileRoute("/")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      ...seo(
        "Cavinova — The Science of Skincare Delivery",
        "Discover Cavinova’s delivery-focused facial concept, with responsive microbubbles and serum options for hydration, smoothness and tone.",
      ).meta,
    ],
  }),
  component: Home,
});
function Home() {
  return (
    <>
      <section className="editorial-hero home-delivery-hero relative isolate overflow-hidden">
        <img
          src={microbubblePhoto.url}
          alt="Editorial 3D-style visualization of translucent microbubbles suspended in serum"
          className="absolute inset-0 -z-10 h-full w-full object-cover"
          fetchPriority="high"
        />
        <div className="relative mx-auto max-w-7xl px-6 py-12 sm:px-10 lg:py-16">
          <img
            src={wordmark.url}
            alt="Cavinova — Advanced Acoustic Aesthetics"
            className="mb-6 h-auto w-52 sm:w-64"
          />
          <Eyebrow>THE SCIENCE OF DELIVERY</Eyebrow>
          <h1 className="mt-5 max-w-xl text-4xl leading-tight sm:text-5xl lg:text-6xl">
            Great skincare deserves better delivery.
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed">
            The beauty industry has spent decades perfecting what goes into skincare. We’re exploring
            a different frontier: how it gets there.
          </p>
          <p className="mt-4 max-w-lg text-lg leading-relaxed">
            Cavinova brings together ultrasound technology, acoustic-responsive microbubbles and
            targeted serums in one intelligent professional skincare system.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button asChild className="hero-discover min-h-12 rounded-full px-6">
              <Link to="/platform">Discover Cavinova <ArrowRight aria-hidden /></Link>
            </Button>
            <Button asChild variant="outline" className="min-h-12 rounded-full border-primary bg-transparent px-6">
              <Link to="/opportunity">For Professionals <ArrowRight aria-hidden /></Link>
            </Button>
          </div>
          <p className="mt-5 text-xs text-muted-foreground">
            Illustrative microbubble image · Not actual microscopy or clinical evidence
          </p>
        </div>
      </section>
      <div className="home-editorial">
        <Section className="acoustic-gap acoustic-gap-teal">
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
            <div className="max-w-xl">
              <Eyebrow>Our Philosophy</Eyebrow>
              <h2 className="mt-4 text-4xl leading-tight sm:text-5xl">
                The difference is in the delivery.
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
                For decades, the beauty industry has searched for the next miracle ingredient. But what
                if the breakthrough we’ve been looking for isn’t a new ingredient at all? What if it’s
                unlocking the potential of the ingredients we already know and love?
              </p>
              <p className="mt-5 text-lg leading-relaxed">
                At Cavinova, we believe how we deliver skincare is just as important as what we deliver.
              </p>
            </div>
            <figure>
              <img
                src={skinSerumEditorial.url}
                alt="Macro view of a clear skincare serum droplet with tiny air bubbles resting on natural skin texture"
                width={1536}
                height={1024}
                loading="lazy"
                className="block h-auto w-full rounded-xl"
              />
            </figure>
          </div>
        </Section>
        <div className="home-editorial-aqua">
          <Section className="acoustic-gap acoustic-gap-pink">
            <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
              <div className="max-w-xl lg:order-2">
                <Eyebrow>Our Innovation</Eyebrow>
                <h2 className="mt-4 text-4xl leading-tight sm:text-5xl">
                  Small bubbles. Extraordinary potential.
                </h2>
                <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
                  Our skin’s natural protective barrier can limit the absorption of skincare ingredients.
                  <Cite ids={["A"]} order={homeReferences} /> Cavinova explores a different approach
                  through microscopic bubbles that respond to ultrasound energy, designed to support
                  ingredient delivery.<Cite ids={["P"]} order={homeReferences} />
                </p>
                <Button asChild className="home-editorial-action mt-7 min-h-12 rounded-full px-6">
                  <Link to="/science">Discover the Science <ArrowRight aria-hidden /></Link>
                </Button>
              </div>
              <figure className="lg:order-1">
                <img
                  src={microbubbleWavesEditorial.url}
                  alt="Illustrative visualization of an iridescent microbubble responding to lavender acoustic waves above a skin surface with turquoise particles"
                  width={1672}
                  height={941}
                  loading="lazy"
                  className="block h-auto w-full rounded-xl"
                />
              </figure>
            </div>
          </Section>
        </div>
        <Section>
          <div className="max-w-3xl">
            <Eyebrow>Our System</Eyebrow>
            <h2 className="mt-4 text-4xl leading-tight sm:text-5xl">
              Three elements. One complete facial experience.
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              Cavinova brings together intelligent ultrasound technology, acoustic-responsive
              microbubbles and targeted professional serums in one integrated system, designed around
              individual skincare needs.
            </p>
            <Button asChild className="home-editorial-action mt-7 min-h-12 rounded-full px-6">
              <Link to="/platform">Explore the Cavinova System <ArrowRight aria-hidden /></Link>
            </Button>
          </div>
          <figure className="mt-10">
            <ImageLightbox
              src="/images/platform/cavinova-complete-facial-system.webp"
              title="Cavinova console and ultrasound handpiece with treatment reservoirs, a microbubble pack, and three serum options"
              width={1536}
              height={1024}
              proportionalPreview
            />
            <figcaption className="mt-3 text-xs text-muted-foreground">
              System concept showing the ultrasound handpiece, microbubbles, and professional serum options. The provider selects one serum for each facial.
            </figcaption>
          </figure>
        </Section>
        <div className="home-editorial-blush">
          <Section>
            <div className="mx-auto max-w-3xl text-center">
              <Eyebrow>Our Skincare Collections</Eyebrow>
              <h2 className="mt-4 text-4xl leading-tight sm:text-5xl">
                Different skin. Different needs.
              </h2>
            </div>
            <figure className="mt-10">
              <ImageLightbox
                src={collectionTrio.url}
                title="Cavinova collection concept: Hydrate & Glow, Smooth & Firm, and Brighten & Even Tone serums and moisturizers"
                width={1774}
                height={887}
              />
              <figcaption className="mt-3 text-center text-xs text-muted-foreground">
                Conceptual collection rendering · Descriptions shown are formulation goals, not established results
              </figcaption>
            </figure>
            <p className="mx-auto mt-6 max-w-3xl text-center text-lg leading-relaxed text-muted-foreground">
              Personalized skincare designed around individual concerns, from the professional
              treatment room to the comfort of home.
            </p>
            <div className="mt-7 text-center">
              <Button asChild className="home-editorial-action min-h-12 rounded-full px-6">
                <Link to="/platform">Discover Our Collections <ArrowRight aria-hidden /></Link>
              </Button>
            </div>
          </Section>
        </div>
        <Section>
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div>
              <Eyebrow>Professional Experience</Eyebrow>
              <h2 className="mt-4 text-4xl leading-tight sm:text-5xl">
                Elevating the facial experience.
              </h2>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
                Explore a customizable facial concept for professional aesthetic providers, with
                targeted serum choices and an integrated treatment workflow.
              </p>
              <Button asChild className="home-editorial-action mt-7 min-h-12 rounded-full px-6">
                <Link to="/opportunity">For Professionals <ArrowRight aria-hidden /></Link>
              </Button>
            </div>
            <figure>
              <img
                src={spaEditorial}
                alt="Editorial spa scene with a professional applying serum by hand to a reclining client"
                width={1536}
                height={1024}
                loading="lazy"
                className="block h-auto w-full"
              />
              <figcaption className="mt-3 text-xs text-muted-foreground">
                Generated editorial spa imagery · Not a Cavinova treatment or result
              </figcaption>
            </figure>
          </div>
        </Section>
        <div className="home-editorial-champagne">
          <Section className="text-center">
            <div className="mx-auto max-w-3xl">
              <Eyebrow>Our Vision</Eyebrow>
              <h2 className="mt-4 text-4xl leading-tight sm:text-5xl">
                Beyond the surface. Beyond the product.
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
                Skincare is more than the ingredients in a bottle. It’s how those ingredients are
                delivered, how a treatment feels and how the entire experience comes together.
              </p>
              <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
                Our vision is to unite science, beauty and the senses, transforming skincare from a
                routine into a ritual.
              </p>
              <Button asChild className="home-editorial-action mt-7 min-h-12 rounded-full px-6">
                <Link to="/vision">Discover Our Vision <ArrowRight aria-hidden /></Link>
              </Button>
            </div>
          </Section>
        </div>
        <Section className="text-center">
          <h2 className="text-4xl leading-tight sm:text-5xl">The future of skincare is delivery.</h2>
          <p className="mt-5 font-serif text-2xl sm:text-3xl">Cavinova. Beyond the surface.</p>
        </Section>
      </div>
      <References ids={homeReferences} order={homeReferences} />
    </>
  );
}
const homeReferences = ["A", "P"] as const;

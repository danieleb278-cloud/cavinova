import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Eyebrow, Section, seo } from "@/components/site";
import { Button } from "@/components/ui/button";
import { Cite, References } from "@/components/references";
import { ImageLightbox } from "@/components/image-lightbox";
import heroRender from "@/assets/luxury-skincare-device-still-life-updated.png.asset.json";
import wordmark from "@/assets/cavinova_wordmark.png.asset.json";
import microbubblePhoto from "@/assets/microbubble-editorial.png.asset.json";
export const Route = createFileRoute("/")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      ...seo(
        "Cavinova — The Science of Skincare Delivery",
        "Discover Cavinova’s delivery-focused facial concept, with responsive microbubbles and serum options for hydration, smoothness and tone.",
      ).meta,
      { property: "og:image", content: microbubblePhoto.url },
      { name: "twitter:image", content: microbubblePhoto.url },
    ],
  }),
  component: Home,
});
function Home() {
  return (
    <>
      <section className="editorial-hero relative isolate overflow-hidden">
        <img
          src={microbubblePhoto.url}
          alt="Editorial 3D-style visualization of translucent microbubbles suspended in serum"
          className="absolute inset-0 -z-10 h-full w-full object-cover"
          fetchPriority="high"
        />
        <div className="relative mx-auto max-w-7xl px-6 py-14 sm:px-10 lg:py-20">
          <img
            src={wordmark.url}
            alt="Cavinova — Advanced Acoustic Aesthetics"
            className="mb-10 h-auto w-52 sm:w-64"
          />
          <Eyebrow>The science of delivery · Academic concept</Eyebrow>
          <h1 className="mt-5 max-w-2xl text-4xl leading-tight sm:text-5xl lg:text-6xl">
            Beyond the surface
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed">
            For decades, skincare has searched for the next breakthrough ingredient. We’re exploring
            a different frontier: the science of delivery.
          </p>
          <Button asChild className="mt-8 min-h-12 px-6">
            <Link to="/platform">
              Discover the facial <ArrowRight aria-hidden />
            </Link>
          </Button>
          <p className="mt-5 text-xs text-muted-foreground">
            Illustrative microbubble image · Not actual microscopy or clinical evidence
          </p>
        </div>
      </section>
      <div className="editorial-dark bg-background text-foreground">
        <Section>
          <div className="grid gap-8 md:grid-cols-[1fr_1.2fr]">
            <div>
              <Eyebrow>Our approach</Eyebrow>
              <h2 className="mt-4 text-4xl sm:text-5xl">
                The next breakthrough in skincare isn’t an ingredient. It’s delivery.
              </h2>
            </div>
            <div className="max-w-2xl space-y-5 text-lg leading-relaxed text-muted-foreground">
              <p>
                Great ingredients deserve a delivery approach built around them. Cavinova explores
                how responsive microbubbles could help bring targeted skincare ingredients into
                contact with the skin.
              </p>
              <p>
                The skin’s outer barrier protects us—and limits the passage of many topical
                ingredients. Delivery depends on the ingredient, formulation and skin conditions.
                <Cite ids={["A", "K"]} order={homeReferences} />
              </p>
              <p>
                Our proposed approach combines serum with acoustically responsive microbubbles and
                ultrasound. Under suitable conditions, ultrasound makes the bubbles move—a response
                we’re reviewing in published research on topical ingredient delivery.
                <Cite ids={["P"]} order={homeReferences} />
              </p>
              <Button asChild variant="link" className="px-0">
                <Link to="/science">
                  Read the delivery research <ArrowRight aria-hidden />
                </Link>
              </Button>
            </div>
          </div>
        </Section>
      </div>
      <div className="bg-background">
        <Section>
          <Eyebrow>The integrated experience</Eyebrow>
          <h2 className="mt-4 text-4xl sm:text-5xl">
            One professional facial.
            <br />A personal skincare focus.
          </h2>
          <p className="mt-5 max-w-3xl text-lg text-muted-foreground">
            Hydrate &amp; Glow, Smooth &amp; Firm, and Brighten &amp; Even Tone offer three
            formulation goals within one customizable facial.
          </p>
          <figure className="mt-8">
            <ImageLightbox
              src={heroRender.url}
              title="Original Cavinova product lineup concept: handpiece, reservoirs and three serum bottles"
            />
            <figcaption className="mt-3 text-xs text-muted-foreground">
              Product concept rendering
            </figcaption>
          </figure>
          <Button asChild variant="link" className="mt-5 px-0">
            <Link to="/collections">
              View the serum collection <ArrowRight aria-hidden />
            </Link>
          </Button>
        </Section>
      </div>
      <Section>
        <div className="grid gap-10 md:grid-cols-2">
          <div className="border-t pt-6">
            <Eyebrow>For professionals</Eyebrow>
            <h2 className="mt-4 text-3xl">Expand your treatment menu</h2>
            <p className="mt-4 text-muted-foreground">
              See the facial workflow, starter package, home-care collection and service calculator.
            </p>
            <Button asChild variant="link" className="mt-4 px-0">
              <Link to="/opportunity">
                For your spa <ArrowRight aria-hidden />
              </Link>
            </Button>
          </div>
          <div className="border-t pt-6">
            <Eyebrow>For investors</Eyebrow>
            <h2 className="mt-4 text-3xl">A platform built for growth</h2>
            <p className="mt-4 text-muted-foreground">
              Explore the delivery-led opportunity, professional aesthetic market and planned
              equipment, recurring supplies and wholesale home-care business concept.
            </p>
            <Button asChild variant="link" className="mt-4 px-0">
              <Link to="/investors">
                Explore the commercialization opportunity <ArrowRight aria-hidden />
              </Link>
            </Button>
          </div>
        </div>
      </Section>
      <References ids={homeReferences} order={homeReferences} />
    </>
  );
}
const homeReferences = ["A", "K", "P"] as const;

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
  head: () =>
    seo(
      "Cavinova — Beyond the Surface",
      "A professional skincare concept bringing acoustically responsive microbubbles, ultrasound and targeted serum together in one integrated facial.",
    ),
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
          <Eyebrow>Microbubble-centered skincare · In development</Eyebrow>
          <h1 className="mt-5 text-6xl leading-none sm:text-7xl lg:text-8xl">
            Beyond
            <br />
            the surface.
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed">
            A new way to think about professional skincare. Cavinova explores acoustically
            responsive microbubbles, ultrasound and targeted serum in one integrated facial.
          </p>
          <Button asChild className="mt-8 min-h-12 px-6">
            <Link to="/platform">
              The Cavinova experience <ArrowRight aria-hidden />
            </Link>
          </Button>
          <p className="mt-5 text-xs text-muted-foreground">
            Illustrative visualization · Not actual microscopy or evidence of product performance
          </p>
        </div>
      </section>
      <Section>
        <div className="grid gap-8 md:grid-cols-[1fr_1.2fr]">
          <div>
            <Eyebrow>Science in harmony with skin</Eyebrow>
            <h2 className="mt-4 text-4xl sm:text-5xl">
              Small bubbles.
              <br />A considered ambition.
            </h2>
          </div>
          <div className="max-w-2xl space-y-5 text-lg leading-relaxed text-muted-foreground">
            <p>
              The skin’s outer barrier protects us—and limits the passage of many topical
              ingredients. Delivery depends on the ingredient, formulation and skin conditions.
              <Cite ids={["A"]} />
            </p>
            <p>
              Under suitable acoustic conditions, microbubbles can respond to ultrasound. Published
              laboratory research informs our hypothesis: a carefully coordinated formulation and
              device could support topical ingredient delivery.
              <Cite ids={["P"]} />
            </p>
            <p className="text-sm">
              Cavinova-specific delivery, safety and cosmetic performance remain unestablished.
            </p>
            <Button asChild variant="link" className="px-0">
              <Link to="/science">
                Explore our science <ArrowRight aria-hidden />
              </Link>
            </Button>
          </div>
        </div>
      </Section>
      <div className="bg-accent/35">
        <Section>
          <Eyebrow>The integrated experience</Eyebrow>
          <h2 className="mt-4 text-4xl sm:text-5xl">
            One professional facial.
            <br />A personal skincare focus.
          </h2>
          <p className="mt-5 max-w-3xl text-lg text-muted-foreground">
            Three initial serum families offer different cosmetic appearance goals within the same
            proposed treatment. The original Cavinova system and packaging remain at the heart of
            the concept.
          </p>
          <figure className="mt-8">
            <ImageLightbox
              src={heroRender.url}
              title="Original Cavinova product lineup concept: handpiece, reservoirs and three serum bottles"
            />
            <figcaption className="mt-3 text-xs text-muted-foreground">
              Concept product rendering · No products are available for sale
            </figcaption>
          </figure>
          <Button asChild variant="link" className="mt-5 px-0">
            <Link to="/collections">
              Discover the collections <ArrowRight aria-hidden />
            </Link>
          </Button>
        </Section>
      </div>
      <Section>
        <div className="grid gap-10 md:grid-cols-2">
          <div className="border-t pt-6">
            <Eyebrow>For professionals</Eyebrow>
            <h2 className="mt-4 text-3xl">A signature service, thoughtfully planned.</h2>
            <p className="mt-4 text-muted-foreground">
              Explore the proposed workflow, starter package, separate home-care collection and
              adjustable service economics.
            </p>
            <Button asChild variant="link" className="mt-4 px-0">
              <Link to="/opportunity">
                The professional perspective <ArrowRight aria-hidden />
              </Link>
            </Button>
          </div>
          <div className="border-t pt-6">
            <Eyebrow>For investors</Eyebrow>
            <h2 className="mt-4 text-3xl">An idea with a disciplined path forward.</h2>
            <p className="mt-4 text-muted-foreground">
              Review the development thesis, independent-spa-first strategy and conditional 60-month
              roadmap.
            </p>
            <Button asChild variant="link" className="mt-4 px-0">
              <Link to="/investors">
                Explore the venture plan <ArrowRight aria-hidden />
              </Link>
            </Button>
          </div>
        </div>
      </Section>
      <References ids={["A", "P"]} />
    </>
  );
}

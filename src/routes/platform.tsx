import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Eyebrow, Section, PageHero, seo } from "@/components/site";
import { Button } from "@/components/ui/button";
import { ImageLightbox } from "@/components/image-lightbox";
export const Route = createFileRoute("/platform")({
  staticData: { sitemap: true },
  head: () =>
    seo(
      "The Cavinova Experience — One Customizable Facial",
      "See the Cavinova facial concept: prepare the serum, activate ultrasound and select touchscreen settings for your client’s skincare focus.",
    ),
  component: Platform,
});
const features = [
  {
    title: "Prepare the serum",
    body: "Measure the selected serum into the reservoir, add the microbubble dose and mix just before the facial. The proposed reservoir screws into the rear of the handpiece.",
    src: "/images/platform/reservoirs-and-serums.png",
    alt: "Original Cavinova reservoir and three serum bottle concept rendering",
  },
  {
    title: "Ultrasound activation",
    body: "Small outlets at the edge of the flat ultrasound plate are designed to dispense the prepared serum mixture during application. Ultrasound activation and serum delivery come together in the handpiece; dispensing would require testing.",
    src: "/images/platform/rear-vial-dispensing.png",
    alt: "Original Cavinova rear-reservoir handpiece and dispensing concept",
  },
  {
    title: "Touchscreen controls",
    body: "Select a serum option and guided treatment settings on the touchscreen. The concept assumes a 30-minute service; operating settings would require validation.",
    src: "/images/platform/rear-vial-system.png",
    alt: "Original Cavinova touchscreen system, handpiece and serum packaging concept",
  },
];
function Platform() {
  return (
    <>
      <PageHero eyebrow="The Cavinova experience" title="One customizable facial">
        Choose a serum for your client’s skin concerns. The proposed system combines preparation,
        application and guided controls in one professional service.
      </PageHero>
      <Section>
        <figure>
          <ImageLightbox
            src="/images/platform/rear-vial-system.png"
            title="Original Cavinova professional system concept rendering"
          />
          <figcaption className="mt-3 text-xs text-muted-foreground">
            Conceptual product rendering · Illustrative touchscreen interface
          </figcaption>
        </figure>
      </Section>
      <div className="bg-secondary/30">
        <Section>
          <Eyebrow>The facial</Eyebrow>
          <h2 className="mt-3 text-4xl sm:text-5xl">How it works</h2>
          <div className="mt-10 divide-y">
            {features.map((f, i) => (
              <article
                key={f.title}
                className={`grid items-center gap-8 py-8 ${i < 2 ? "md:grid-cols-2" : "max-w-3xl"}`}
              >
                {i < 2 && (
                  <figure className={i % 2 ? "md:order-2" : ""}>
                    <ImageLightbox src={f.src} title={f.alt} />
                    <figcaption className="mt-3 text-xs text-muted-foreground">
                      Conceptual product rendering · Proposed facial workflow
                    </figcaption>
                  </figure>
                )}
                <div>
                  <Eyebrow>0{i + 1} · Proposed workflow</Eyebrow>
                  <h3 className="mt-3 text-3xl">{f.title}</h3>
                  <p className="mt-4 leading-relaxed text-muted-foreground">{f.body}</p>
                </div>
              </article>
            ))}
          </div>
        </Section>
      </div>
      <Section>
        <Eyebrow>Serum options</Eyebrow>
        <h2 className="mt-3 text-4xl sm:text-5xl">Choose your serum</h2>
        <p className="mt-5 max-w-3xl text-lg text-muted-foreground">
          Hydrate &amp; Glow, Smooth &amp; Firm, and Brighten &amp; Even Tone focus on moisture,
          fine lines and uneven-looking tone. These are formulation goals within one facial, not
          proven benefits.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <Button asChild>
            <Link to="/collections">
              Find your serum <ArrowRight aria-hidden />
            </Link>
          </Button>
          <Button asChild variant="outline">
            <Link to="/science" hash="mechanism">
              How the science works
            </Link>
          </Button>
        </div>
      </Section>
    </>
  );
}

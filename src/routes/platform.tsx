import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Eyebrow, Section, PageHero, seo } from "@/components/site";
import { Button } from "@/components/ui/button";
import { ImageLightbox } from "@/components/image-lightbox";
export const Route = createFileRoute("/platform")({
  staticData: { sitemap: true },
  head: () =>
    seo(
      "The Cavinova Experience — An Integrated Facial Concept",
      "Follow the proposed Cavinova facial workflow: serum preparation, reservoir attachment, coordinated application and guided professional settings.",
    ),
  component: Platform,
});
const features = [
  {
    title: "Prepare with intention",
    body: "Combine a selected professional serum with the proposed microbubble dose in the reservoir shortly before use. Formulation stability, preparation and hygiene remain development priorities.",
    src: "/images/platform/reservoirs-and-serums.png",
    alt: "Original Cavinova reservoir and three serum bottle concept rendering",
  },
  {
    title: "Bring sound and serum together",
    body: "The handpiece is designed to coordinate ultrasound exposure and serum application. Acoustic response, dispensing and device-specific compatibility need engineering and testing.",
    src: "/images/platform/rear-vial-dispensing.png",
    alt: "Original Cavinova rear-reservoir handpiece and dispensing concept",
  },
  {
    title: "Support a considered workflow",
    body: "The touchscreen concept explores guided serum selection and treatment settings. The proposed professional service is 30 minutes; settings and operating parameters are not yet validated.",
    src: "/images/platform/rear-vial-system.png",
    alt: "Original Cavinova touchscreen system, handpiece and serum packaging concept",
  },
];
function Platform() {
  return (
    <>
      <PageHero eyebrow="The Cavinova experience" title="From preparation to the treatment room.">
        Select a serum focus, prepare the reservoir and follow a proposed guided application. Here’s
        how the delivery concept could translate into one professional facial.
      </PageHero>
      <Section>
        <figure>
          <ImageLightbox
            src="/images/platform/rear-vial-system.png"
            title="Original Cavinova professional system concept rendering"
          />
          <figcaption className="mt-3 text-xs text-muted-foreground">
            Original concept rendering; not a manufactured prototype. Screen options are
            illustrative, not validated specifications.
          </figcaption>
        </figure>
      </Section>
      <div className="bg-secondary/30">
        <Section>
          <Eyebrow>The treatment journey</Eyebrow>
          <h2 className="mt-3 text-4xl sm:text-5xl">Thoughtful from preparation to application.</h2>
          <div className="mt-10 divide-y">
            {features.map((f, i) => (
              <article
                key={f.title}
                className={`grid items-center gap-8 py-8 ${i < 2 ? "md:grid-cols-2" : "max-w-3xl"}`}
              >
                {i < 2 && (
                  <figure className={i % 2 ? "md:order-2" : ""}>
                    <ImageLightbox src={f.src} title={f.alt} />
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
        <Eyebrow>Personalized, not fragmented</Eyebrow>
        <h2 className="mt-3 text-4xl sm:text-5xl">
          Choose a focus. Keep the integrated experience.
        </h2>
        <p className="mt-5 max-w-3xl text-lg text-muted-foreground">
          Hydrate &amp; Glow, Smooth &amp; Firm, and Brighten &amp; Even Tone are the three initial
          serum families—not three different treatments. Their appearance goals guide formulation
          development and still require testing.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <Button asChild>
            <Link to="/collections">
              Compare serum formulation goals <ArrowRight aria-hidden />
            </Link>
          </Button>
          <Button asChild variant="outline">
            <Link to="/science" hash="mechanism">
              See the illustrative mechanism
            </Link>
          </Button>
        </div>
      </Section>
    </>
  );
}

import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Eyebrow, Section, PageHero, seo } from "@/components/site";
import { Button } from "@/components/ui/button";
import { ImageLightbox } from "@/components/image-lightbox";
import { serumFamilies } from "@/lib/venture-plans";
import { SerumMatch } from "@/components/serum-match";
export const Route = createFileRoute("/platform")({
  staticData: { sitemap: true },
  head: () =>
    seo(
      "Products — Cavinova Device and Skincare Collections",
      "Explore the original Cavinova device concept, professional serum families and separate retail home-care collection for professional aesthetic providers.",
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
    body: "The conceptual touchscreen offers serum and 30- or 60-minute duration selection, preset acoustic settings, automatic shutoff and a single start/pause control. Operating settings would require validation.",
    src: "/images/platform/rear-vial-system.png",
    alt: "Original Cavinova touchscreen system, handpiece and serum packaging concept",
  },
];
function Platform() {
  return (
    <>
      <PageHero eyebrow="Products" title="One system. Your skincare focus.">
        Explore the proposed device, professional serum families and separate retail home-care
        collection for professional aesthetic providers. One conceptual system would accommodate
        interchangeable professional serum choices—not a separate machine for each family.
      </PageHero>
      <Section>
        <Eyebrow>The professional device</Eyebrow>
        <h2 className="mb-6 mt-3 text-4xl">The Cavinova treatment system</h2>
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
      <div className="bg-blush">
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
          proven benefits. The same proposed device and handpiece would be used with each serum
          choice, prepared separately for the selected facial.
        </p>
        <div className="mt-8 grid gap-7 md:grid-cols-3">
          {serumFamilies.filter((family) => family.stage === "initial").map((family) => (
            <article key={family.name} className="border-b pb-6">
              {"image" in family && <figure>
                <ImageLightbox src={family.image} title={`Original Cavinova ${family.name} professional serum concept`} />
                <figcaption className="mt-3 text-xs text-muted-foreground">Conceptual professional serum packaging</figcaption>
              </figure>}
              <p className="mt-5 text-xs text-muted-foreground">{family.category}</p>
              <h3 className="mt-2 text-2xl">{family.name}</h3>
              <p className="mt-3 text-muted-foreground">{family.focus}</p>
            </article>
          ))}
        </div>
        <div className="mt-7 flex flex-wrap gap-3">
          <Button asChild>
            <Link to="/platform" hash="serum-match">
              Find your serum <ArrowRight aria-hidden />
            </Link>
          </Button>
          <Button asChild variant="outline">
            <Link to="/opportunity" hash="innovation">
              Explore the professional workflow
            </Link>
          </Button>
        </div>
      </Section>
      <SerumMatch />
      <div className="bg-blush">
        <Section>
          <Eyebrow>Collection expansion concept</Eyebrow>
          <h2 className="mt-3 text-4xl sm:text-5xl">Two more serum families proposed</h2>
          <div className="mt-8 grid gap-8 sm:grid-cols-2">
            {serumFamilies
              .filter((f) => f.stage === "future")
              .map((f) => (
                <div key={f.name} className="border-t border-rose pt-5">
                  <Eyebrow>{f.category} · Future concept</Eyebrow>
                  <h3 className="mt-3 text-3xl">{f.name}</h3>
                  <p className="mt-3 text-muted-foreground">{f.focus}</p>
                </div>
              ))}
          </div>
          <p className="mt-6 text-sm text-muted-foreground">
            Any future expansion would require formulation testing.
          </p>
        </Section>
      </div>
      <div className="bg-blush">
        <Section>
          <Eyebrow>Separate retail home-care collection</Eyebrow>
          <h2 className="mt-3 text-4xl">Skincare beyond the treatment room</h2>
          <p className="mt-5 max-w-3xl text-muted-foreground">The retail concept pairs home-care serums with matching moisturizers. These would use separate everyday topical formulas, not the professional acoustic formulations.</p>
          <div className="mt-8 grid gap-7 md:grid-cols-3">
            {serumFamilies.filter((family) => family.stage === "initial").map((family) => (
              <article key={family.name} className="border-t pt-5">
                <h3 className="text-2xl">{family.name}</h3>
                <p className="mt-3 text-muted-foreground">Proposed home-care serum and companion moisturizer</p>
              </article>
            ))}
          </div>
          <p className="mt-5 max-w-3xl text-lg text-muted-foreground">
            The home-care business concept proposes serums and matching moisturizers with separate
            formulas for everyday use, inspired by the professional collection’s skincare concerns.
          </p>
          <p className="mt-4 max-w-3xl text-muted-foreground">
            An optional battery-powered booster wand is a proposed home-care concept;
            compatibility would require testing.
          </p>
          <Button asChild variant="link" className="mt-5 px-0">
            <Link to="/opportunity">See the home-care plan <ArrowRight aria-hidden /></Link>
          </Button>
          <Button asChild variant="link" className="mt-6 px-0"><Link to="/platform" hash="serum-match">Explore the collection goals <ArrowRight aria-hidden /></Link></Button>
        </Section>
      </div>
    </>
  );
}

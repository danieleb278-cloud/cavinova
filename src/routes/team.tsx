import { createFileRoute } from "@tanstack/react-router";
import { Cog, Scale, FlaskConical, Factory } from "lucide-react";
import { PageHero, Section, Eyebrow, seo } from "@/components/site";
import { Cite, References } from "@/components/references";
import danielle from "@/assets/danielle_bosworth.png.asset.json";
import qiwei from "@/assets/qiwei_miao.png.asset.json";
import victoria from "@/assets/victoria_demeola.png.asset.json";

export const Route = createFileRoute("/team")({
  staticData: { sitemap: true },
  head: () =>
    seo(
      "About Us — Cavinova Capstone Team",
      "Meet the Rutgers MBS Capstone project team connecting professional beauty experience, formulation science and a question about skincare delivery.",
    ),
  component: Team,
});

const team = [
  {
    n: "Danielle Bosworth",
    r: "Project Manager & Business Plan Lead",
    b: "Danielle brings Rutgers graduate training in Product Design and extensive professional beauty experience. A licensed cosmetologist, she has worked in salon management, B2B sales, product education and professional treatment systems. She understands how beauty professionals learn, adopt and use aesthetic technologies. At Cavinova, she leads project coordination, business planning and commercialization strategy, connecting technical research with customer needs, market opportunities and product decisions.",
    img: danielle.url,
  },
  {
    n: "Victoria DeMeola",
    r: "Technology & R&D Lead",
    b: "Victoria’s background spans biotechnology, genomics, molecular diagnostics and laboratory operations. She evaluates emerging technologies and the research needed to turn scientific findings into practical applications. At Cavinova, she leads the technical review of ultrasound-assisted delivery, examining the science, possible uses and development requirements. Her work identifies technical challenges, testing needs and research priorities for feasibility evaluation.",
    img: victoria.url,
  },
  {
    n: "Qiwei Miao",
    r: "Market Strategy & Financial Planning Lead",
    b: "Qiwei brings biology and personal care science expertise, including experience with L’Oréal’s Research and Innovation organization. Her work includes cosmetic formulation research, stability testing, competitive analysis and product-claim evaluation. At Cavinova, she assesses the professional skincare market and competing technologies, looking for ways the concept could stand apart. She connects formulation and product-performance knowledge with the expectations of skincare providers and their clients.",
    img: qiwei.url,
  },
];

function Team() {
  return (
    <>
      <PageHero eyebrow="About us" title="Meet the Cavinova team">
        Professional beauty experience meets scientific curiosity in this Rutgers University Master
        of Business and Science academic commercialization project.
      </PageHero>
      <Section className="border-b">
        <Eyebrow>Why this project</Eyebrow>
        <h2 className="mt-3 text-3xl">Why we started Cavinova</h2>
        <p className="mt-4 max-w-3xl leading-relaxed text-muted-foreground">
          We’re interested in what delivery innovation could mean for professional skincare. Our
          team combines beauty-industry experience, formulation knowledge and technical research to
          connect the science with real treatment-room needs.
        </p>
        <p className="mt-4 max-w-3xl leading-relaxed text-muted-foreground">
          The capstone lets us evaluate a business concept, challenge assumptions and identify
          the evidence a future commercialization effort would need.
        </p>
      </Section>
      <Section className="border-b">
        <Eyebrow>Our stage</Eyebrow>
        <h2 className="mt-3 text-3xl">Where we are today</h2>
        <p className="mt-4 max-w-4xl leading-relaxed text-muted-foreground">
          This academic project explores the potential commercialization of existing technology.
          No regulatory approval has been obtained. We do not own or license U.S. Patent Application
          Publication US20250073439A1, associated with inventor John H. Shadduck.
          <Cite ids={["D"]} order={["D"]} />
          {" "}The application is a technical reference, not evidence of Cavinova performance.
          Team experience does not imply endorsement or partnership with Rutgers or former employers.
        </p>
      </Section>
      <Section>
        <div className="mx-auto flex max-w-4xl flex-col gap-6">
          {team.map((m) => (
            <article
              key={m.n}
              className="grid overflow-hidden border-b bg-card sm:grid-cols-[240px_2px_1fr] md:grid-cols-[280px_2px_1fr]"
            >
              <img
                src={m.img}
                alt={`${m.n} — ${m.r}`}
                width={1122}
                height={1402}
                loading="lazy"
                decoding="async"
                className="aspect-[4/5] w-full object-cover object-top sm:aspect-auto sm:h-full"
              />
              <div className="h-px bg-secondary sm:h-auto sm:w-0.5" />
              <div className="p-6 md:p-8">
                <h3 className="text-2xl">{m.n}</h3>
                <p className="mt-1 text-sm font-semibold text-primary">{m.r}</p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{m.b}</p>
              </div>
            </article>
          ))}
        </div>
      </Section>
      <Section>
        <Eyebrow>Potential commercialization support</Eyebrow>
        <h2 className="mt-3 text-4xl">Potential partner categories</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-4">
          {[
            [Cog, "Medical-device engineering", "Transducer and handpiece design partners."],
            [Scale, "Regulatory affairs", "Regulatory pathway and submission advice."],
            [FlaskConical, "Clinical CROs", "Organizations to run safety and efficacy studies."],
            [
              Factory,
              "Contract manufacturing",
              "Device and serum manufacturing under quality systems.",
            ],
          ].map(([I, t, d]) => {
            const Icon = I as typeof Cog;
            return (
              <div key={t as string} className="border-t py-6">
                <Icon className="h-6 w-6 text-teal-deep" />
                <h3 className="mt-3 text-xl">{t as string}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{d as string}</p>
              </div>
            );
          })}
        </div>
        <p className="mt-4 text-xs text-muted-foreground">
          These are partner categories considered in the academic business plan, not established relationships.
        </p>
      </Section>
      <References ids={["D"]} order={["D"]} />
    </>
  );
}

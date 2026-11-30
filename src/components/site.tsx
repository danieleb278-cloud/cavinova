import { Link, useRouterState } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import { ImagePlus, Menu, X } from "lucide-react";
import handheld from "@/assets/Cavinova_Customizable_Treatment_System.png.asset.json";
import consoleSys from "@/assets/Cavinova_Customizable_Treatment_System_1.png.asset.json";
import monogram from "@/assets/cavinova_emblem.png.asset.json";
import wordmark from "@/assets/cavinova_wordmark.png.asset.json";
import { Button } from "@/components/ui/button";
import { ImageLightbox } from "@/components/image-lightbox";
import { shouldShowConceptNotice } from "@/lib/disclosure";

export const diagrams = { handheld: handheld.url, console: consoleSys.url };

const nav = [
  { to: "/", label: "Home" },
  { to: "/science", label: "Our Science" },
  { to: "/platform", label: "Products" },
  { to: "/collections", label: "Skincare Collections" },
  { to: "/vision", label: "Our Vision" },
  { to: "/opportunity", label: "For Professionals" },
  { to: "/investors", label: "For Investors" },
  { to: "/find-a-provider", label: "Find a Provider" },
  { to: "/team", label: "About Us" },
  { to: "/contact", label: "Contact" },
] as const;

export function ConceptBanner() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  if (!shouldShowConceptNotice(pathname)) return null;
  return (
    <div className="bg-background text-muted-foreground">
      <p className="mx-auto max-w-[90rem] px-6 py-1 text-xs leading-5">
        Cavinova is an academic commercialization project developed for the Rutgers University Master
        of Business and Science Capstone program. The underlying intellectual property is not owned
        by Cavinova or its team.
      </p>
    </div>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 glass">
      <div className="mx-auto flex max-w-[100rem] items-center justify-between gap-4 px-6 py-4">
        <Link to="/" className="shrink-0" aria-label="Cavinova home">
          <img src={monogram.url} alt="Cavinova" className="h-10 w-auto md:h-12" />
        </Link>
        <nav aria-label="Main navigation" className="hidden items-center gap-1 xl:flex">
          {nav.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              activeOptions={{ exact: n.to === "/" }}
              className={`border-b border-transparent px-2 py-3 text-xs transition hover:text-primary ${n.to === "/investors" ? "font-semibold text-primary" : "text-muted-foreground"}`}
              activeProps={{ className: "border-primary text-primary font-semibold" }}
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <Button
          variant="ghost"
          size="icon"
          className="xl:hidden"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X /> : <Menu />}
        </Button>
      </div>
      {open && (
        <nav aria-label="Mobile navigation" className="flex flex-col border-t px-6 py-4 xl:hidden">
          {nav.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              onClick={() => setOpen(false)}
              className={`py-2 text-sm ${n.to === "/investors" ? "font-semibold text-primary" : ""}`}
              activeOptions={{ exact: n.to === "/" }}
              activeProps={{ className: "text-primary font-medium" }}
            >
              {n.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}

export function Footer() {
  return (
    <footer className="border-t bg-card">
      <div className="mx-auto grid max-w-7xl gap-x-10 gap-y-4 px-4 py-8 md:grid-cols-[1fr_2fr]">
        <div>
          <img
            src={wordmark.url}
            alt="Cavinova — Advanced Acoustic Aesthetics"
            className="h-16 w-auto"
          />
          <p className="mt-3 text-xs uppercase tracking-[0.3em] text-teal-deep">
            Beyond the surface.
          </p>
        </div>
        <div className="space-y-4 text-sm text-muted-foreground">
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            {nav.map((n) => (
              <Link key={n.to} to={n.to} className="hover:text-primary">
                {n.label}
              </Link>
            ))}
          </div>
          <p className="text-xs">
            © {new Date().getFullYear()} Cavinova (conceptual) · New Jersey, USA
          </p>
        </div>
          <p className="text-xs leading-5 text-muted-foreground md:col-span-2">
            Cavinova is a conceptual business venture created for academic purposes as part of the Rutgers
            University Master of Business and Science Capstone program. This project explores the
            potential commercialization of existing intellectual property that is not owned by the
            Cavinova team. All products, services, designs, software interfaces and commercial
            offerings presented are conceptual and are not commercially available. Product-specific
            safety, efficacy and performance have not been established. This website does not
            constitute an offer to sell products or solicit investment.
          </p>
      </div>
    </footer>
  );
}

export function Waveform({ className = "" }: { className?: string }) {
  const bars = Array.from({ length: 29 }, (_, i) => {
    const d = Math.abs(i - 14);
    return Math.max(6, 100 * Math.exp(-(d * d) / 40));
  });
  return (
    <svg viewBox="0 0 290 100" className={className} aria-hidden>
      {bars.map((h, i) => (
        <rect
          key={i}
          x={i * 10 + 3}
          y={50 - h / 2}
          width="4"
          height={h}
          rx="2"
          fill="var(--teal)"
          opacity={0.35 + h / 160}
        />
      ))}
    </svg>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="text-xs font-semibold uppercase tracking-[0.25em] text-teal-deep">{children}</p>
  );
}

export function PageHero({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-hero">
      <div className="relative mx-auto max-w-7xl px-6 py-14 sm:px-10 md:py-20">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className="mt-4 max-w-4xl text-4xl leading-tight md:text-6xl">{title}</h1>
        {children && <div className="mt-6 max-w-2xl text-lg text-muted-foreground">{children}</div>}
      </div>
    </section>
  );
}

export function Section({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <section className={`mx-auto max-w-7xl px-6 py-14 sm:px-10 md:py-20 ${className}`}>
      {children}
    </section>
  );
}

export function Placeholder({
  title,
  hint,
  className = "",
}: {
  title: string;
  hint: string;
  className?: string;
}) {
  return (
    <div
      className={`flex flex-col items-center justify-center gap-3 rounded-md border border-dashed border-border bg-muted/40 p-8 text-center ${className}`}
    >
      <span className="grid h-12 w-12 place-items-center rounded-full bg-card text-primary shadow-soft">
        <ImagePlus className="h-5 w-5" />
      </span>
      <p className="font-serif text-xl">{title}</p>
      <p className="max-w-xs text-xs text-muted-foreground">{hint}</p>
    </div>
  );
}

export function ConceptLabel() {
  return (
    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
      Product concept rendering
    </span>
  );
}

export function Diagram({
  src,
  title,
  caption,
  enlarge = false,
  proportionalPreview = false,
  conceptLabel = true,
}: {
  src: string;
  title: string;
  caption: string;
  enlarge?: boolean;
  proportionalPreview?: boolean;
  conceptLabel?: boolean;
}) {
  return (
    <figure
      className={`overflow-hidden rounded-md border bg-card ${proportionalPreview ? "flex h-full flex-col" : ""}`}
    >
      <div
        className={`flex flex-wrap items-center justify-between gap-2 border-b px-5 py-3 ${proportionalPreview ? "md:min-h-20" : ""}`}
      >
        <p className="font-serif text-xl">{title}</p>
        {conceptLabel && <ConceptLabel />}
      </div>
      {enlarge ? (
        <ImageLightbox src={src} title={title} proportionalPreview={proportionalPreview} />
      ) : (
        <a href={src} target="_blank" rel="noreferrer">
          <img src={src} alt={title} className="w-full" loading="lazy" />
        </a>
      )}
      <figcaption
        className={`px-5 py-3 text-xs text-muted-foreground ${proportionalPreview ? "mt-auto" : ""}`}
      >
        {caption}
      </figcaption>
    </figure>
  );
}

export function seo(title: string, description: string) {
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}

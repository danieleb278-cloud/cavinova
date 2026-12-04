import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { ChevronDown, ImagePlus, Menu, X } from "lucide-react";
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
  { to: "/science", label: "Science" },
  { to: "/platform", label: "Products" },
  { to: "/opportunity", label: "For Professionals" },
  { to: "/investors", label: "For Investors" },
  { to: "/find-a-provider", label: "Experience Cavinova" },
  { to: "/vision", label: "Our Vision" },
  { to: "/team", label: "Our Team" },
  { to: "/contact", label: "Contact" },
] as const;

const primaryNav = [
  { to: "/science", label: "Science" },
  { to: "/platform", label: "Products" },
  { to: "/opportunity", label: "For Professionals" },
  { to: "/investors", label: "For Investors" },
] as const;

const aboutNav = [
  { to: "/vision", label: "Our Vision" },
  { to: "/team", label: "Our Team" },
  { to: "/contact", label: "Contact" },
] as const;

const mobileNav = [
  { to: "/", label: "Home" },
  ...primaryNav,
  ...aboutNav,
  { to: "/find-a-provider", label: "Find a Provider" },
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
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const currentPath = pathname === "/" ? "/" : pathname.replace(/\/+$/, "");
  const [open, setOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const aboutRef = useRef<HTMLDivElement>(null);
  const aboutButtonRef = useRef<HTMLButtonElement>(null);

  const isCurrent = (to: string) => currentPath === to;
  const isHome = isCurrent("/");
  const isAboutActive = aboutNav.some((item) => isCurrent(item.to));
  const isProvider = isCurrent("/find-a-provider");

  useEffect(() => {
    setOpen(false);
    setAboutOpen(false);
  }, [currentPath]);

  useEffect(() => {
    if (!aboutOpen) return;
    const onPointerDown = (event: MouseEvent) => {
      if (aboutRef.current && !aboutRef.current.contains(event.target as Node)) {
        setAboutOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setAboutOpen(false);
        aboutButtonRef.current?.focus();
      }
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [aboutOpen]);

  return (
    <header className="sticky top-0 z-40 glass">
      <div className="mx-auto flex max-w-[100rem] items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:py-4">
        <Link
          to="/"
          aria-label="Cavinova home"
          aria-current={isHome ? "page" : undefined}
          className={`shrink-0 rounded-sm pb-1 transition ${
            isHome
              ? "border-b-2 border-primary"
              : "border-b-2 border-transparent hover:opacity-85"
          }`}
        >
          <img src={monogram.url} alt="Cavinova" className="h-10 w-auto md:h-12" />
        </Link>
        <nav aria-label="Main navigation" className="hidden items-center gap-1 md:flex lg:gap-2">
          {primaryNav.map((n) => {
            const active = isCurrent(n.to);
            return (
              <Link
                key={n.to}
                to={n.to}
                aria-current={active ? "page" : undefined}
                className={`whitespace-nowrap border-b-2 px-2 py-2 text-xs transition lg:px-3 lg:text-sm ${
                  active
                    ? "border-primary font-bold text-primary"
                    : "border-transparent text-muted-foreground hover:text-primary"
                }`}
              >
                {n.label}
              </Link>
            );
          })}
          <div
            ref={aboutRef}
            className="relative"
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
                setAboutOpen(false);
              }
            }}
          >
            <button
              ref={aboutButtonRef}
              type="button"
              aria-expanded={aboutOpen}
              aria-controls="header-about-menu"
              onClick={() => setAboutOpen((prev) => !prev)}
              className={`inline-flex items-center gap-1 whitespace-nowrap border-b-2 px-2 py-2 text-xs transition lg:px-3 lg:text-sm ${
                isAboutActive
                  ? "border-primary font-bold text-primary"
                  : "border-transparent text-muted-foreground hover:text-primary"
              }`}
            >
              About
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform ${aboutOpen ? "rotate-180" : ""}`}
                aria-hidden="true"
              />
            </button>
            {aboutOpen && (
              <div
                id="header-about-menu"
                className="absolute right-0 top-full mt-2 min-w-44 rounded-md border bg-card p-1.5 shadow-soft"
              >
                {aboutNav.map((item) => {
                  const active = isCurrent(item.to);
                  return (
                    <Link
                      key={item.to}
                      to={item.to}
                      aria-current={active ? "page" : undefined}
                      onClick={() => setAboutOpen(false)}
                      className={`block rounded-sm px-3 py-2 text-sm transition ${
                        active
                          ? "font-bold text-primary underline decoration-primary decoration-2 underline-offset-4"
                          : "text-muted-foreground hover:bg-muted/60 hover:text-primary"
                      }`}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </div>
            )}
          </div>
          <Link
            to="/find-a-provider"
            aria-current={isProvider ? "page" : undefined}
            className={`ml-1 whitespace-nowrap rounded-full px-3.5 py-2 text-xs transition lg:ml-2 lg:px-4 lg:text-sm ${
              isProvider
                ? "border-2 border-primary bg-primary/10 font-bold text-primary underline decoration-primary decoration-2 underline-offset-4"
                : "border-2 border-primary bg-primary font-medium text-primary-foreground hover:bg-primary/90"
            }`}
          >
            Find a Provider
          </Link>
        </nav>
        <Button
          variant="ghost"
          size="icon"
          className="md:hidden"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-navigation-menu"
        >
          {open ? <X /> : <Menu />}
        </Button>
      </div>
      {open && (
        <nav
          id="mobile-navigation-menu"
          aria-label="Mobile navigation"
          className="flex flex-col border-t px-6 py-4 md:hidden"
        >
          {mobileNav.map((n) => {
            const active = isCurrent(n.to);
            return (
              <Link
                key={n.to}
                to={n.to}
                aria-current={active ? "page" : undefined}
                onClick={() => setOpen(false)}
                className={`w-fit border-b-2 py-2 text-sm transition ${
                  active
                    ? "border-primary font-bold text-primary"
                    : "border-transparent text-muted-foreground hover:text-primary"
                }`}
              >
                {n.label}
              </Link>
            );
          })}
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

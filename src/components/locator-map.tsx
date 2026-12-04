type LocatorMapProps = {
  zip: string;
  showProviders: boolean;
};

/**
 * Art-directed, geographically generic images for the academic locator demonstration.
 * Neither map represents real provider locations or any entered ZIP code.
 */
export function LocatorMap({ zip, showProviders }: LocatorMapProps) {
  return (
    <figure className="relative h-full min-h-[270px] overflow-hidden bg-[#EDF5F3] sm:min-h-[360px] lg:min-h-[470px]">
      <img
        src={
          showProviders
            ? "/Lotus%20Wellness%20Route%20Map.png"
            : "/Stylized%20City%20Map%20with%20Turquoise%20River.png"
        }
        alt={
          showProviders
            ? "Illustrative city map with three Cavinova-style partner location pins and a decorative route"
            : "Illustrative city map with no provider location pins"
        }
        className="absolute inset-0 h-full w-full object-cover object-center"
        loading="lazy"
      />
      <figcaption className="absolute bottom-3 left-3 right-3 w-fit max-w-[calc(100%-1.5rem)] rounded-full border border-white/80 bg-white/90 px-3 py-1.5 text-xs text-teal-deep shadow-sm backdrop-blur-sm">
        Concept map for ZIP {zip} · Not actual geographic results
      </figcaption>
    </figure>
  );
}

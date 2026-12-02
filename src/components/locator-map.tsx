import { useId } from "react";

type LocatorMapProps = {
  zip: string;
  showProviders: boolean;
};

const providerPins = [
  { x: 226, y: 126, label: "1" },
  { x: 430, y: 208, label: "2" },
  { x: 565, y: 112, label: "3" },
] as const;

/** A fictional streetscape, deliberately not based on geographic or provider data. */
export function LocatorMap({ zip, showProviders }: LocatorMapProps) {
  const titleId = useId();

  return (
    <div className="relative overflow-hidden border-b bg-muted">
      <svg
        viewBox="0 0 720 340"
        className="block h-auto w-full"
        role="img"
        aria-labelledby={titleId}
      >
        <title id={titleId}>
          {showProviders
            ? `Fictional map for ZIP ${zip} with three example provider pins`
            : `Fictional map for ZIP ${zip} with no provider pins`}
        </title>
        <rect width="720" height="340" fill="var(--muted)" />
        <path
          d="M-30 300 C110 215 160 300 285 242 C420 178 478 246 760 112 L760 360 L-30 360 Z"
          fill="var(--teal)"
          opacity="0.62"
        />
        <path
          d="M35 30 H180 V112 H35 Z M514 230 H675 V310 H514 Z"
          fill="var(--blush)"
          opacity="0.8"
        />
        <g fill="var(--champagne)" stroke="var(--taupe)" strokeOpacity="0.24">
          <rect x="218" y="28" width="74" height="48" rx="5" />
          <rect x="314" y="42" width="98" height="58" rx="5" />
          <rect x="460" y="28" width="64" height="44" rx="5" />
          <rect x="65" y="152" width="86" height="52" rx="5" />
          <rect x="274" y="152" width="68" height="44" rx="5" />
          <rect x="486" y="136" width="98" height="56" rx="5" />
          <rect x="185" y="246" width="86" height="48" rx="5" />
          <rect x="352" y="264" width="76" height="42" rx="5" />
        </g>
        <g fill="none" stroke="var(--card)" strokeLinecap="round">
          <path d="M-30 126 C145 110 260 136 410 112 C540 92 620 104 750 82" strokeWidth="24" />
          <path d="M182 -20 C174 96 208 188 172 370" strokeWidth="22" />
          <path d="M446 -20 C424 88 462 188 446 370" strokeWidth="22" />
          <path d="M-20 236 C132 214 286 246 420 224 C548 204 630 210 750 186" strokeWidth="20" />
          <path d="M618 -20 C598 84 632 188 604 360" strokeWidth="18" />
        </g>
        <g fill="none" stroke="var(--taupe)" strokeOpacity="0.34" strokeDasharray="8 12">
          <path d="M-30 126 C145 110 260 136 410 112 C540 92 620 104 750 82" />
          <path d="M182 -20 C174 96 208 188 172 370" />
          <path d="M446 -20 C424 88 462 188 446 370" />
          <path d="M-20 236 C132 214 286 246 420 224 C548 204 630 210 750 186" />
        </g>
        {showProviders &&
          providerPins.map((pin) => (
            <g key={pin.label} transform={`translate(${pin.x} ${pin.y})`}>
              <ellipse cx="0" cy="5" rx="18" ry="7" fill="var(--teal-deep)" opacity="0.18" />
              <path
                d="M0 0 C-8-12-24-27-24-43 A24 24 0 1 1 24-43 C24-27 8-12 0 0 Z"
                fill="var(--teal-deep)"
                stroke="var(--card)"
                strokeWidth="3"
              />
              <text
                x="0"
                y="-37"
                textAnchor="middle"
                fill="var(--primary-foreground)"
                fontSize="15"
                fontWeight="700"
              >
                {pin.label}
              </text>
            </g>
          ))}
      </svg>
      <p className="absolute bottom-3 left-3 rounded-md border bg-card/95 px-3 py-1.5 text-xs font-medium shadow-soft">
        Illustrative map · No geographic data
      </p>
    </div>
  );
}

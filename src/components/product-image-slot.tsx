import { ImageIcon } from "lucide-react";

export function ProductImageSlot({ label, compact = false }: { label: string; compact?: boolean }) {
  return (
    <div className={`product-image-slot ${compact ? "product-image-slot-compact" : ""}`} role="img" aria-label={`${label} — awaiting approved image`}>
      <ImageIcon className="size-7 text-teal-deep/40" strokeWidth={1} aria-hidden="true" />
      <span className="text-center text-xs text-muted-foreground">{label}</span>
      <span className="text-[11px] text-muted-foreground">Approved image pending</span>
    </div>
  );
}
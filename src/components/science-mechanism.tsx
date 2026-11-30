import { useEffect, useId, useRef, useState } from "react";
import { createClientOnlyFn } from "@tanstack/react-start";
import macro from "@/assets/microbubble-editorial.png.asset.json";

const loadScienceScene = createClientOnlyFn(() => import("./science-scene.client"));

export function ScienceMechanism({
  step,
  title,
  description,
}: {
  step: number;
  title: string;
  description: string;
}) {
  const id = useId();
  const host = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    const element = host.current;
    if (!element) return;
    let cancelled = false;
    let dispose: (() => void) | undefined;
    const lost = (event: Event) => {
      event.preventDefault();
      dispose?.();
      dispose = undefined;
      setFailed(true);
    };
    element.addEventListener("webglcontextlost", lost, true);
    loadScienceScene()
      .then(({ mountScienceScene }) => {
        if (cancelled) return;
        try {
          dispose = mountScienceScene(element, step);
        } catch {
          element.querySelector("canvas")?.remove();
          setFailed(true);
        }
      })
      .catch(() => {
        if (!cancelled) setFailed(true);
      });
    return () => {
      cancelled = true;
      element.removeEventListener("webglcontextlost", lost, true);
      dispose?.();
    };
  }, [step]);
  return (
    <div
      role="img"
      aria-labelledby={`${id}-title ${id}-description`}
      className="relative aspect-[16/10] w-full overflow-hidden bg-background"
    >
      <span id={`${id}-title`} className="sr-only">
        {title} — illustrative 3D mechanism
      </span>
      <span id={`${id}-description`} className="sr-only">
        {description} Stylized skin surface, translucent microbubbles and serum ingredients. Not
        actual microscopy or clinical evidence.
      </span>
      <img
        src={macro.url}
        alt=""
        aria-hidden
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div ref={host} className="absolute inset-0" />
      {failed && (
        <p className="absolute inset-x-0 bottom-0 bg-background/95 px-4 py-3 text-sm text-muted-foreground">
          3D view unavailable on this device. An illustrative microbubble image is shown instead.
        </p>
      )}
    </div>
  );
}

import { useEffect, useState } from "react";
import { Pause, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import artwork from "@/assets/mechanism-stages.webp.asset.json";
import { mechanismFrame, mechanismStages } from "@/lib/mechanism-animation";
import "./approved-science-animation.css";

export function ApprovedScienceAnimation({ step }: { step: number }) {
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [tick, setTick] = useState(0);
  const stage = mechanismStages[step] ?? mechanismStages[0];
  const moving = !paused && !reduced;
  const frame = mechanismFrame(step, tick, moving);
  const [previous, setPrevious] = useState(frame);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(preference.matches);
    update();
    preference.addEventListener("change", update);
    return () => preference.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!moving) return;
    const interval = window.setInterval(() => {
      if (!document.hidden) setTick((value) => value + 1);
    }, 600);
    return () => window.clearInterval(interval);
  }, [moving, step]);

  useEffect(() => {
    const timeout = window.setTimeout(() => setPrevious(frame), 300);
    return () => window.clearTimeout(timeout);
  }, [frame]);

  return (
    <div className="approved-mechanism" data-stage={step} data-motion={moving ? "playing" : "paused"}>
      <div className="approved-mechanism-art" role="img" aria-label={`${stage.title}. ${stage.description} Illustrative research mechanism, not validated Cavinova performance.`}>
        <div className="approved-mechanism-frame" data-frame={previous} aria-hidden="true">
          <img src={artwork.url} alt="" width={1432} height={1074} draggable={false} />
        </div>
        <div key={frame} className="approved-mechanism-frame approved-mechanism-current" data-frame={frame} aria-hidden="true">
          <img src={artwork.url} alt="" width={1432} height={1074} draggable={false} />
        </div>
        {step === 2 && <svg className="approved-mechanism-channels" viewBox="0 0 358 358" aria-hidden="true">
          <path d="M78 252 Q70 269 78 288 M176 254 Q169 270 176 287 M275 252 Q281 269 275 288" />
        </svg>}
      </div>
      <Button variant="outline" size="icon" type="button" className="approved-mechanism-motion" disabled={reduced} aria-label={reduced ? "Animation paused for reduced motion" : paused ? "Play animation" : "Pause animation"} title={reduced ? "Animation paused for reduced motion" : paused ? "Play animation" : "Pause animation"} onClick={() => setPaused((value) => !value)}>
        {moving ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}
      </Button>
    </div>
  );
}
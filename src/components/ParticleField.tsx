import { useCallback, useEffect, useState } from "react";
import Particles, { initParticlesEngine } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";
import type { ISourceOptions } from "@tsparticles/engine";
import { useIsMobile } from "@/hooks/use-mobile";

export const ParticleField = ({ density = 60 }: { density?: number }) => {
  const [ready, setReady] = useState(false);
  const isMobile = useIsMobile();

  useEffect(() => {
    initParticlesEngine(async (engine) => {
      await loadSlim(engine);
    }).then(() => setReady(true));
  }, []);

  const options: ISourceOptions = {
    fullScreen: { enable: false },
    background: { color: { value: "transparent" } },
    fpsLimit: isMobile ? 40 : 60,
    detectRetina: true,
    interactivity: {
      events: {
        onHover: { enable: true, mode: "grab" },
        onClick: { enable: true, mode: "push" },
      },
      modes: {
        grab: { distance: 180, links: { opacity: 0.5 } },
        push: { quantity: 3 },
      },
    },
    particles: {
      number: { value: isMobile ? Math.max(24, Math.floor(density * 0.45)) : density, density: { enable: true } },
      color: { value: ["#a855f7", "#7f00ff", "#c084fc"] },
      links: {
        enable: true,
        color: "#a855f7",
        distance: isMobile ? 100 : 140,
        opacity: isMobile ? 0.18 : 0.25,
        width: 1,
      },
      move: {
        enable: true,
        speed: isMobile ? 0.45 : 0.8,
        outModes: { default: "out" },
      },
      opacity: {
        value: { min: 0.2, max: 0.7 },
        animation: { enable: true, speed: 0.5 },
      },
      size: { value: { min: 1, max: 3 } },
      shape: { type: "circle" },
    },
  };

  if (!ready) return null;
  return <Particles id="tsparticles" options={options} className="absolute inset-0" />;
};

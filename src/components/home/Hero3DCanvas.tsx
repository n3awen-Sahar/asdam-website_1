"use client";

import { Suspense, useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import GlassTowers from "./GlassTowers";

function supportsWebGL(): boolean {
  try {
    const canvas = document.createElement("canvas");
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext("webgl") || canvas.getContext("experimental-webgl"))
    );
  } catch {
    return false;
  }
}

interface Props {
  fallbackImage?: string;
}

export default function Hero3DCanvas({ fallbackImage }: Props) {
  const [mode, setMode] = useState<"loading" | "3d" | "fallback">("loading");

  useEffect(() => {
    // One-time browser-capability probe (WebGL support, reduced-motion,
    // viewport size) that can only run after mount — there is no prop or
    // external store to derive this from during render.
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const smallScreen = window.innerWidth < 480;
    const supported = !prefersReduced && !smallScreen && supportsWebGL();
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMode(supported ? "3d" : "fallback");
  }, []);

  if (mode !== "3d") {
    return (
      <div
        className="absolute inset-0 bg-ink bg-cover bg-center"
        style={
          fallbackImage
            ? { backgroundImage: `url(${fallbackImage})` }
            : undefined
        }
      >
        <div className="absolute inset-0 bg-gradient-to-b from-ink/70 via-ink/60 to-ink" />
      </div>
    );
  }

  return (
    <div className="absolute inset-0">
      <Canvas
        shadows
        dpr={[1, 1.6]}
        gl={{ antialias: true, alpha: false }}
        camera={{ position: [0, 2.4, 7.2], fov: 42 }}
      >
        <Suspense fallback={null}>
          <GlassTowers />
        </Suspense>
      </Canvas>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-ink/10 via-transparent to-ink" />
    </div>
  );
}

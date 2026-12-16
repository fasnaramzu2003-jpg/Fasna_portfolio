import { lazy, Suspense, useState } from "react";
import HeroArt from "./HeroArt";

const HeroScene = lazy(() => import("./HeroScene"));

function hasWebGL() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

export default function Hero3D() {
  const [ok] = useState(() => hasWebGL());



  if (!ok) return <HeroArt />;
  return (
    <Suspense fallback={<HeroArt />}>
      <HeroScene />
    </Suspense>
  );
}
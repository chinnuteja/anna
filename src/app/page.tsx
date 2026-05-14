"use client";

import { useState, useCallback } from "react";
import dynamic from "next/dynamic";
import Preloader from "../components/Preloader";
import SmoothScroll from "../components/SmoothScroll";

const Hero = dynamic(() => import("../components/Hero"), { ssr: false });
const TwoWayStreet = dynamic(() => import("../components/TwoWayStreet"), { ssr: false });
const EngineRoom = dynamic(() => import("../components/EngineRoom"), { ssr: false });

export default function Home() {
  const [loaded, setLoaded] = useState(false);

  const handlePreloaderComplete = useCallback(() => {
    setLoaded(true);
  }, []);

  return (
    <SmoothScroll>
      {!loaded && <Preloader onComplete={handlePreloaderComplete} />}
      <main>
        <Hero />
        <TwoWayStreet />
        <EngineRoom />
      </main>
    </SmoothScroll>
  );
}

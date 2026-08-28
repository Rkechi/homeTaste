"use client";

import { useState } from "react";

/**
 * HERO VIDEO SLOT — drop a real file at /public/media/hero-reel.mp4 to
 * activate it. Until a real source loads successfully, the animated
 * Ken Burns plate art underneath keeps the hero feeling alive.
 */
export default function HeroVideo() {
  const [isReady, setIsReady] = useState(false);

  return (
    <video
      muted
      loop
      autoPlay
      playsInline
      onLoadedData={() => setIsReady(true)}
      className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-600 ${
        isReady ? "opacity-100" : "opacity-0"
      }`}
    >
      <source src="/media/hero-reel.mp4" type="video/mp4" />
    </video>
  );
}

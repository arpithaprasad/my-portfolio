"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

/*
 * Card cover with a still scene that swaps to a short muted clip while the
 * card is hovered or keyboard-focused. The clip only loads on first hover,
 * and never plays for people who prefer reduced motion.
 */

export default function CardCover({ still, video, alt = "" }: { still: string; video: string; alt?: string }) {
  const wrap = useRef<HTMLDivElement>(null);
  const vid = useRef<HTMLVideoElement>(null);
  const [armed, setArmed] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const card = wrap.current?.closest("a");
    if (!card) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const start = () => {
      if (reduce.matches) return;
      setArmed(true);
      const v = vid.current;
      if (v) {
        v.currentTime = 0;
        v.play().catch(() => {});
      }
    };
    const stop = () => {
      const v = vid.current;
      if (v) v.pause();
      setPlaying(false);
    };
    card.addEventListener("mouseenter", start);
    card.addEventListener("mouseleave", stop);
    card.addEventListener("focus", start);
    card.addEventListener("blur", stop);
    return () => {
      card.removeEventListener("mouseenter", start);
      card.removeEventListener("mouseleave", stop);
      card.removeEventListener("focus", start);
      card.removeEventListener("blur", stop);
    };
  }, []);

  // first hover mounts the video; start it once it exists
  useEffect(() => {
    if (armed && vid.current && vid.current.paused) vid.current.play().catch(() => {});
  }, [armed]);

  return (
    <div ref={wrap} className="absolute inset-0 overflow-hidden bg-[#121212]">
      <Image src={still} alt={alt} fill sizes="(min-width: 1440px) 860px, (min-width: 768px) 60vw, 100vw" className="object-cover" />
      {armed && (
        <video
          ref={vid}
          src={video}
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
          onPlaying={() => setPlaying(true)}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${playing ? "opacity-100" : "opacity-0"}`}
        />
      )}
      <span
        className={`pointer-events-none absolute bottom-3 right-3 hidden items-center gap-1.5 rounded-full bg-black/55 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-white/80 backdrop-blur transition-opacity duration-300 md:flex ${
          playing ? "opacity-0" : "opacity-100"
        }`}
      >
        <svg width="8" height="8" viewBox="0 0 8 8" aria-hidden="true">
          <path d="M1 0.5v7l6-3.5z" fill="currentColor" />
        </svg>
        Hover to play
      </span>
    </div>
  );
}

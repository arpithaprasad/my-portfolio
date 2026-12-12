"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

/*
 * What a screen reader announces for three of my components, taken from the
 * Accessibility tabs of their zeroheight pages.
 */

const A = "/work/cypher/";

const ROWS = [
  {
    part: "Waveform",
    img: "wf-played-full.webp",
    imgClass: "h-7 md:h-9",
    says: "Seek Nights, slider, 1 minute 24 seconds of 3 minutes 30 seconds",
    note: "Arrow keys skip 5 seconds. The value is time, never a percent, and the dots stay silent.",
  },
  {
    part: "Comment dot",
    img: "comments-at-playhead.webp",
    imgClass: "h-9 md:h-11",
    says: "Comment by JohnnyBigSounds at 1 minute 24 seconds, now",
    note: "Every dot is one Tab stop, with arrow keys between them, so nobody tabs through hundreds.",
  },
  {
    part: "Comments toggle",
    img: "switch-on.webp",
    imgClass: "h-6 md:h-7",
    says: "Comments, switch, on",
    note: "The label stays “Comments” in both states. The switch already says on or off.",
  },
];

const FACTS = ["24px minimum targets", "2px focus ring at 3:1", "Time pills at 4.5:1", "Never color alone"];

function Typed({ text, go, delay }: { text: string; go: boolean; delay: number }) {
  const reduce = useReducedMotion();
  const [n, setN] = useState(reduce ? text.length : 0);
  useEffect(() => {
    if (!go || reduce) return;
    let id: ReturnType<typeof setInterval> | undefined;
    const t = setTimeout(() => {
      id = setInterval(() => setN((v) => (v < text.length ? v + 1 : v)), 28);
    }, delay);
    return () => {
      clearTimeout(t);
      if (id) clearInterval(id);
    };
  }, [go, reduce, text, delay]);
  return (
    <span>
      {text.slice(0, n)}
      {n < text.length && <span className="ml-px inline-block h-3.5 w-[2px] translate-y-0.5 animate-pulse bg-white/70" />}
    </span>
  );
}

export default function Heard() {
  const ref = useRef<HTMLDivElement>(null);
  const go = useInView(ref, { once: true, amount: 0.35 });
  return (
    <figure>
      <div ref={ref} className="rounded-2xl bg-[#fbf1eb] p-3 md:p-6">
        <p className="mb-3 px-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[#8a7067]">What a screen reader hears</p>
        <div className="space-y-3 md:space-y-4">
          {ROWS.map((r, i) => (
            <motion.div
              key={r.part}
              initial={{ opacity: 0, y: 14 }}
              animate={go ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.45, delay: i * 0.15 }}
              className="grid items-center gap-4 rounded-[22px] border border-[#e6d6cb] bg-[#fffdfb] p-4 md:grid-cols-[200px_1fr] md:gap-6 md:rounded-[28px] md:p-5"
            >
              <div className="relative grid h-24 place-items-center rounded-2xl bg-[#121212] px-4 pt-4 md:h-28">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={A + r.img} alt="" className={`w-auto max-w-full ${r.imgClass}`} />
                <motion.span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-2 bottom-2 top-6 rounded-xl border-2 border-[#5294ff]"
                  initial={{ opacity: 0 }}
                  animate={go ? { opacity: [0, 1, 1, 0.6] } : {}}
                  transition={{ duration: 1.2, delay: 0.3 + i * 1.6 }}
                />
                <span className="absolute left-3 top-2 font-mono text-[9px] uppercase tracking-[0.16em] text-[#8c8c8c]">{r.part}</span>
              </div>
              <div className="min-w-0">
                <div className="flex items-start gap-2.5 rounded-xl bg-[#1c1c1c] px-3.5 py-2.5 font-mono text-[12px] leading-relaxed text-white md:text-[13px]">
                  <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true" className="mt-[3px] shrink-0 text-[#ff8a4c]">
                    <path d="M2 6h3l4-3v10l-4-3H2z" fill="currentColor" />
                    <path d="M11 5.5a3.5 3.5 0 0 1 0 5M12.8 3.6a6 6 0 0 1 0 8.8" stroke="currentColor" strokeWidth="1.4" fill="none" strokeLinecap="round" />
                  </svg>
                  <span className="sr-only">{r.says}</span>
                  <span aria-hidden="true">
                    “<Typed text={r.says} go={go} delay={400 + i * 1600} />”
                  </span>
                </div>
                <p className="mt-2.5 text-[14px] leading-relaxed text-[#5a4640] md:text-[15px]">{r.note}</p>
              </div>
            </motion.div>
          ))}
        </div>
        <ul className="mt-4 flex flex-wrap gap-2 px-1">
          {FACTS.map((f) => (
            <li key={f} className="rounded-full border border-[#e6d6cb] bg-white px-3 py-1 font-mono text-[11px] text-[#5a4640]">
              {f}
            </li>
          ))}
        </ul>
      </div>
      <figcaption className="mt-3 text-sm text-[var(--muted)]">
        Announcements and checks from the Accessibility tabs of my Waveform, Comments and Switch pages.
      </figcaption>
    </figure>
  );
}

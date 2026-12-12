"use client";

import { animate, motion, useInView, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState, type ReactNode } from "react";
import DocBuild from "./DocBuild";
import DrawnGallery from "./DrawnGallery";

/*
 * Interactive figures for the Cypher case study. Every component image is a
 * real export from the Cypher UI kit in Figma (public/work/cypher/).
 */

const A = "/work/cypher/";
const ORANGE = "#ff5500";
const ACCENT = "#cc4302";
const ARTIST = "#5744d9";

export type CypherVisualName =
  | "survey"
  | "audit"
  | "follow"
  | "contrast"
  | "mode"
  | "layers"
  | "waveform"
  | "player"
  | "before-after"
  | "docs"
  | "drawn";

export default function CypherVisual({ name }: { name: CypherVisualName }) {
  switch (name) {
    case "survey":
      return <Survey />;
    case "audit":
      return <AuditWall />;
    case "follow":
      return <FollowSnap />;
    case "contrast":
      return <ContrastSlider />;
    case "mode":
      return <ModeSwitch />;
    case "layers":
      return <LayerStack />;
    case "waveform":
      return <WaveformExplode />;
    case "player":
      return <LivePlayer />;
    case "before-after":
      return <ScreensSlider />;
    case "docs":
      return <DocBuild />;
    case "drawn":
      return <DrawnGallery />;
  }
}

/* ---------- shared ---------- */

function Plate({ children, caption, className = "" }: { children: ReactNode; caption?: string; className?: string }) {
  return (
    <figure>
      <div className={`relative overflow-hidden rounded-lg bg-[#121212] text-[#fafafa] ${className}`}>{children}</div>
      {caption && <figcaption className="mt-3 text-sm text-[var(--muted)]">{caption}</figcaption>}
    </figure>
  );
}

const mono = "font-mono text-[10px] uppercase tracking-[0.18em]";

/* Positions a Figma layer inside a box measured in Figma px. */
function Layer({
  src,
  x,
  y,
  w,
  h,
  box,
  style,
  alt = "",
}: {
  src: string;
  x: number;
  y: number;
  w: number;
  h: number;
  box: { w: number; h: number };
  style?: React.CSSProperties;
  alt?: string;
}) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={A + src}
      alt={alt}
      draggable={false}
      className="pointer-events-none absolute select-none"
      style={{
        left: `${(x / box.w) * 100}%`,
        top: `${(y / box.h) * 100}%`,
        width: `${(w / box.w) * 100}%`,
        height: `${(h / box.h) * 100}%`,
        ...style,
      }}
    />
  );
}

/* ---------- 1. Survey: 2.9 counts up ---------- */

const WORDS = ["underground", "niche", "self-made", "community", "mixes", "“secret, dope, catacombs”"];

function Survey() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const reduce = useReducedMotion();
  const [v, setV] = useState(reduce ? 2.9 : 0);
  useEffect(() => {
    if (!inView || reduce) return;
    const c = animate(0, 2.9, { duration: 1.6, ease: [0.16, 1, 0.3, 1], onUpdate: setV });
    return () => c.stop();
  }, [inView, reduce]);

  return (
    <Plate caption="From our survey of 16 SoundCloud listeners.">
      <div ref={ref} className="grid gap-8 p-6 md:grid-cols-[1.1fr_1fr] md:p-10">
        <div>
          <p className={`${mono} text-[#a0a0a0]`}>Page-to-page consistency</p>
          <p className="mt-3 flex items-baseline gap-3">
            <span className="font-mono text-7xl font-semibold tabular-nums md:text-8xl" style={{ color: ORANGE }}>
              {v.toFixed(1)}
            </span>
            <span className="text-2xl text-[#a0a0a0]">/ 5</span>
          </p>
          <p className="mt-3 text-sm text-[#a0a0a0]">No one gave it a 5.</p>
        </div>
        <div>
          <p className={`${mono} text-[#a0a0a0]`}>SoundCloud in three words</p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {WORDS.map((w, i) => (
              <motion.li
                key={w}
                initial={reduce ? false : { opacity: 0, y: 12 }}
                animate={inView ? { opacity: 1, y: 0 } : undefined}
                transition={{ delay: 0.6 + i * 0.12, duration: 0.4 }}
                className="rounded-full bg-[#303030] px-4 py-2 text-sm font-semibold"
              >
                {w}
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </Plate>
  );
}

/* ---------- 1b. Audit: six numbers that explain the 2.9 ---------- */

const AUDIT = [
  { n: 7, suffix: "", label: "Follow and Following button styles", detail: "Four Following, three Follow" },
  { n: 2, suffix: "", label: "builds of every search field", detail: "A box and a pill, icons on opposite sides" },
  { n: 3, suffix: "", label: "typefaces across product and marketing", detail: "Söhne, Inter, Interstate" },
  { n: 3, suffix: "", label: "jobs for one orange", detail: "Upgrades, switches, playback" },
  { n: 7, suffix: "+", label: "image sizes with no rule", detail: "Square and circle, page by page" },
  { n: 2, suffix: "", label: "ways to show playback progress", detail: "Bottom player vs. page waveform" },
];

function AuditNumber({ n, suffix, run, delay }: { n: number; suffix: string; run: boolean; delay: number }) {
  const reduce = useReducedMotion();
  const [v, setV] = useState(reduce ? n : 0);
  useEffect(() => {
    if (!run || reduce) return;
    const c = animate(0, n, { duration: 1.1, delay, ease: [0.16, 1, 0.3, 1], onUpdate: (x) => setV(Math.round(x)) });
    return () => c.stop();
  }, [run, n, delay, reduce]);
  return (
    <span className="font-mono text-5xl font-semibold tabular-nums md:text-6xl" style={{ color: ORANGE }}>
      {v}
      {suffix}
    </span>
  );
}

function AuditWall() {
  const ref = useRef<HTMLUListElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });
  const reduce = useReducedMotion();
  return (
    <Plate caption="Six numbers from our audit of SoundCloud's desktop site.">
      <ul ref={ref} className="grid grid-cols-2 gap-px bg-[#2a2a2a] md:grid-cols-3">
        {AUDIT.map((a, i) => (
          <motion.li
            key={a.label}
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : undefined}
            transition={{ delay: i * 0.12, duration: 0.45 }}
            className="flex flex-col gap-2 bg-[#121212] p-4 sm:p-6 md:p-7"
          >
            <AuditNumber n={a.n} suffix={a.suffix} run={inView} delay={i * 0.12} />
            <span className="text-sm font-semibold leading-snug md:text-base">{a.label}</span>
            <span className="text-xs text-[#a0a0a0] md:text-sm">{a.detail}</span>
          </motion.li>
        ))}
      </ul>
    </Plate>
  );
}

/* ---------- 2. Follow buttons snap into one ---------- */

const ORIGINALS = [
  { src: "follow-orig1.webp", w: 109, x: -150, y: -46, r: -6 },
  { src: "follow-orig2.webp", w: 109, x: 130, y: -36, r: 5 },
  { src: "follow-orig3.webp", w: 142, x: -10, y: 52, r: -2 },
];

function FollowSnap() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.6 });
  const reduce = useReducedMotion();
  const [merged, setMerged] = useState(false);
  useEffect(() => {
    if (!inView) return;
    const t = setTimeout(() => setMerged(true), reduce ? 0 : 1400);
    return () => clearTimeout(t);
  }, [inView, reduce]);

  return (
    <Plate caption="Three of SoundCloud's Follow and Following styles, straight from our audit, become Cypher's one button.">
      <div ref={ref} className="relative grid h-72 place-items-center md:h-80">
        <p className={`${mono} absolute left-6 top-6 text-[#a0a0a0]`}>{merged ? "Cypher" : "SoundCloud today"}</p>
        {ORIGINALS.map((o) => (
          <motion.img
            key={o.src}
            src={A + o.src}
            alt=""
            draggable={false}
            className="absolute select-none"
            style={{ width: o.w }}
            initial={false}
            animate={
              merged
                ? { x: 0, y: 0, rotate: 0, opacity: 0, scale: 0.8 }
                : { x: o.x, y: o.y, rotate: o.r, opacity: 1, scale: 1 }
            }
            transition={{ duration: reduce ? 0 : 0.7, ease: [0.6, 0, 0.2, 1] }}
          />
        ))}
        <motion.img
          src={A + "follow-cypher.webp"}
          alt="Cypher's Follow button"
          draggable={false}
          className="absolute select-none"
          style={{ width: 83 }}
          initial={false}
          animate={merged ? { opacity: 1, scale: 1.25 } : { opacity: 0, scale: 0.6 }}
          transition={{ duration: reduce ? 0 : 0.5, delay: merged && !reduce ? 0.45 : 0 }}
        />
        <button
          type="button"
          onClick={() => setMerged((m) => !m)}
          className="focus-ring absolute bottom-5 right-5 rounded-full border border-[#3b3b3b] px-4 py-1.5 text-xs text-[#a0a0a0] transition-colors hover:text-white"
        >
          {merged ? "Show the originals" : "Merge them"}
        </button>
      </div>
    </Plate>
  );
}

/* ---------- Before/after slider ---------- */

function BeforeAfter({
  before,
  after,
  beforeLabel,
  afterLabel,
  aspect,
  label,
}: {
  before: ReactNode;
  after: ReactNode;
  beforeLabel: string;
  afterLabel: string;
  aspect: string;
  label: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();
  const [pos, setPos] = useState(50);
  const touched = useRef(false);
  useEffect(() => {
    if (!inView || reduce) return;
    const c = animate(50, [50, 30, 70, 50], {
      duration: 2.4,
      ease: "easeInOut",
      onUpdate: (v) => {
        if (!touched.current) setPos(v);
      },
    });
    return () => c.stop();
  }, [inView, reduce]);

  return (
    <div>
    <div ref={ref} className="relative select-none overflow-hidden rounded-lg bg-[#121212]" style={{ aspectRatio: aspect }}>
      <div className="absolute inset-0">{after}</div>
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        {before}
      </div>
      <div className="pointer-events-none absolute inset-y-0 w-0.5 bg-white" style={{ left: `${pos}%` }}>
        <span className="absolute left-1/2 top-1/2 grid h-10 w-10 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-sm font-bold text-[#121212] shadow-lg">
          ↔
        </span>
      </div>
      <input
        type="range"
        min={0}
        max={100}
        step={0.5}
        value={pos}
        aria-label={label}
        onChange={(e) => {
          touched.current = true;
          setPos(Number(e.target.value));
        }}
        className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
      />
    </div>
      <div className={`${mono} mt-2 flex justify-between gap-4 text-[var(--muted)]`}>
        <span>← {beforeLabel}</span>
        <span className="text-right">{afterLabel} →</span>
      </div>
    </div>
  );
}

/* ---------- 3. Orange contrast ---------- */

function Swatch({ color, hex, ratio, pass, side }: { color: string; hex: string; ratio: string; pass: boolean; side: "left" | "right" }) {
  return (
    <div className="relative h-full w-full text-white" style={{ background: color }}>
      <div
        className="absolute inset-y-0 flex w-1/2 flex-col items-center justify-center gap-2 px-3 pt-8 text-center md:gap-3 md:pt-0"
        style={side === "left" ? { left: 0 } : { right: 0 }}
      >
        <span className="rounded-full border border-white/70 px-5 py-2 text-sm font-semibold md:text-base">Try Go+</span>
        <span className="font-mono text-3xl font-semibold md:text-5xl">{ratio}</span>
        <span className="font-mono text-[10px] tracking-[0.14em] md:text-xs">
          {hex} · {pass ? "PASSES AA" : "FAILS AA"}
        </span>
      </div>
    </div>
  );
}

function ContrastSlider() {
  return (
    <figure>
      <BeforeAfter
        aspect="16 / 8"
        label="Compare SoundCloud orange with Cypher's listener accent"
        beforeLabel="SoundCloud"
        afterLabel="Cypher"
        before={<Swatch color="#ff5500" hex="#FF5500" ratio="3.2 : 1" pass={false} side="left" />}
        after={<Swatch color={ACCENT} hex="#CC4302" ratio="4.8 : 1" pass side="right" />}
      />
      <figcaption className="mt-3 text-sm text-[var(--muted)]">
        Drag to compare. One step down the orange ramp takes white text from failing to passing WCAG AA.
      </figcaption>
    </figure>
  );
}

/* ---------- 4. Listener / Artist mode ---------- */

const PAIRS = [
  { listener: "btn-primary.webp", artist: "btn-artist.webp", w: 113, h: 56, label: "Button" },
  { listener: "icon-primary.webp", artist: "icon-artist.webp", w: 56, h: 56, label: "Icon button" },
  { listener: "badge-primary.webp", artist: "badge-artist.webp", w: 73, h: 32, label: "Label badge" },
];

function ModeSwitch() {
  const [artist, setArtist] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.6 });
  const reduce = useReducedMotion();
  const touched = useRef(false);
  useEffect(() => {
    if (!inView || reduce) return;
    const id = setInterval(() => {
      if (!touched.current) setArtist((a) => !a);
    }, 2400);
    return () => clearInterval(id);
  }, [inView, reduce]);
  const acc = artist ? ARTIST : ACCENT;

  return (
    <Plate caption="The same three components from the kit. Only the mode changes.">
      <div ref={ref} className="p-6 md:p-10">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className={`${mono} text-[#a0a0a0]`}>
            color-bg-accent ·{" "}
            <span className="tabular-nums" style={{ color: artist ? "#8f91ff" : "#fe875f" }}>
              {artist ? "#5744D9" : "#CC4302"}
            </span>
          </p>
          <button
            type="button"
            role="switch"
            aria-checked={artist}
            onClick={() => {
              touched.current = true;
              setArtist((a) => !a);
            }}
            className="focus-ring flex items-center gap-3 rounded-full bg-[#212121] py-1.5 pl-4 pr-1.5 text-sm"
          >
            <span className={artist ? "text-[#a0a0a0]" : "font-semibold"}>Listener</span>
            <span className="relative h-6 w-11 rounded-full transition-colors" style={{ background: acc }}>
              <motion.span
                className="absolute top-1 h-4 w-4 rounded-full bg-white"
                animate={{ left: artist ? 24 : 4 }}
                transition={{ duration: 0.25 }}
              />
            </span>
            <span className={artist ? "font-semibold" : "text-[#a0a0a0]"}>Artist</span>
          </button>
        </div>
        <ul className="mt-10 flex flex-wrap items-end justify-center gap-10 md:gap-16">
          {PAIRS.map((p) => (
            <li key={p.label} className="flex flex-col items-center gap-3">
              <span className="relative block" style={{ width: p.w * 1.4, height: p.h * 1.4 }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={A + p.listener} alt="" className="absolute inset-0 h-full w-full transition-opacity duration-300" style={{ opacity: artist ? 0 : 1 }} />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={A + p.artist} alt="" className="absolute inset-0 h-full w-full transition-opacity duration-300" style={{ opacity: artist ? 1 : 0 }} />
              </span>
              <span className={`${mono} text-[#a0a0a0]`}>{p.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </Plate>
  );
}

/* ---------- 5. Four layers stacking ---------- */

const LAYERS = [
  { n: "04", name: "Guides", items: "Get started, accessibility annotations, naming conventions" },
  { n: "03", name: "Patterns", items: "Carousels, navigation, players, sidebar" },
  { n: "02", name: "Components", items: "Badges, buttons, cards, comments, fields, links, lists, switch, waveform" },
  { n: "01", name: "Foundations", items: "Color, icons, illustrations, logo, media, screen, spacing, typography" },
];

function LayerStack() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const reduce = useReducedMotion();
  return (
    <Plate caption="Start with foundations, pick components, assemble patterns, then check the work against the guides.">
      <div ref={ref} className="flex flex-col gap-3 p-6 md:p-10">
        {LAYERS.map((l, i) => (
          <motion.div
            key={l.n}
            initial={reduce ? false : { opacity: 0, y: -40 }}
            animate={inView ? { opacity: 1, y: 0 } : undefined}
            transition={{ delay: (LAYERS.length - 1 - i) * 0.25, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-[2.5rem_1fr] items-baseline gap-x-3 rounded-md border border-[#2a2a2a] bg-[#1a1a1a] px-5 py-4 md:grid-cols-[2.5rem_9rem_1fr]"
            style={{ marginLeft: `${i * 2}%`, marginRight: `${(3 - i) * 2}%` }}
          >
            <span className="font-mono text-sm" style={{ color: "#fe875f" }}>
              {l.n}
            </span>
            <span className="text-lg font-semibold">{l.name}</span>
            <span className="col-span-2 mt-1 text-sm text-[#a0a0a0] md:col-span-1 md:mt-0">{l.items}</span>
          </motion.div>
        ))}
      </div>
    </Plate>
  );
}

/* ---------- 6. Waveform pulls apart on scroll ---------- */

const WBOX = { w: 837, h: 133 };

function WaveformExplode() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const spread = useTransform(scrollYProgress, [0.25, 0.42, 0.62, 0.8], [0, 1, 1, 0]);
  const yTime = useTransform(spread, (s) => `${-s * 70}%`);
  const yHead = useTransform(spread, (s) => `${-s * 25}%`);
  const yPlayed = useTransform(spread, (s) => `${s * 25}%`);
  const yUn = useTransform(spread, (s) => `${s * 70}%`);
  const labelOpacity = useTransform(spread, [0.6, 1], [0, 1]);
  const progress = 0.45;
  const phx = 837 * progress;

  return (
    <Plate caption="Scroll: the waveform splits into the parts I documented, then snaps back together.">
      <div ref={ref} className="px-6 py-24 md:px-14 md:py-32">
        <div className="relative mx-auto max-w-[720px]" style={{ aspectRatio: `${WBOX.w} / ${WBOX.h}`, containerType: "inline-size" }}>
          <motion.div className="absolute inset-0" style={{ y: reduce ? 0 : yUn }}>
            <Layer src="wf-unplayed.webp" x={0} y={30} w={837} h={103} box={WBOX} />
            <motion.span className={`${mono} absolute right-0 top-[18%] text-[#fe875f]`} style={{ opacity: labelOpacity }}>
              Unplayed dots
            </motion.span>
          </motion.div>
          <motion.div className="absolute inset-0" style={{ y: reduce ? 0 : yPlayed }}>
            <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - progress * 100}% 0 0)` }}>
              <Layer src="wf-played-full.webp" x={0} y={30} w={837} h={103} box={WBOX} />
            </div>
            <motion.span className={`${mono} absolute left-0 top-[18%] text-[#fe875f]`} style={{ opacity: labelOpacity }}>
              Played gradient
            </motion.span>
          </motion.div>
          <motion.div className="absolute inset-0" style={{ y: reduce ? 0 : yHead }}>
            <Layer src="playhead.webp" x={phx - 1} y={2} w={2} h={131} box={WBOX} />
            <motion.span className={`${mono} absolute top-[2%] text-[#fe875f]`} style={{ opacity: labelOpacity, left: `calc(${progress * 100}% + 10px)` }}>
              Playhead
            </motion.span>
          </motion.div>
          <motion.div className="absolute inset-0" style={{ y: reduce ? 0 : yTime }}>
            <ElapsedPill x={0} y={0} box={WBOX} seconds={Math.round(203 * progress)} />
            <Layer src="time-tot.webp" x={784} y={0} w={46} h={24} box={WBOX} />
            <motion.span className={`${mono} absolute left-[8%] top-[2%] text-[#fe875f]`} style={{ opacity: labelOpacity }}>
              Waveform time
            </motion.span>
          </motion.div>
        </div>
      </div>
    </Plate>
  );
}

function ElapsedPill({ x, y, box, seconds }: { x: number; y: number; box: { w: number; h: number }; seconds: number }) {
  const m = Math.floor(seconds / 60);
  const s = String(seconds % 60).padStart(2, "0");
  const cq = (px: number) => `${(px / box.w) * 100}cqw`;
  return (
    <span
      className="absolute grid place-items-center font-medium leading-none tabular-nums"
      style={{
        left: `${(x / box.w) * 100}%`,
        top: `${(y / box.h) * 100}%`,
        width: `${(46 / box.w) * 100}%`,
        height: `${(24 / box.h) * 100}%`,
        borderRadius: 9999,
        background: "#501400",
        color: "#fe875f",
        fontSize: cq(11),
        letterSpacing: cq(0.4),
      }}
    >
      {m}:{s}
    </span>
  );
}

/* ---------- 7. Live player with a working comments switch ---------- */

const PBOX = { w: 1240, h: 380 };

function LivePlayer() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.3 });
  const reduce = useReducedMotion();
  const [comments, setComments] = useState(true);
  const [playing, setPlaying] = useState(true);
  const [p, setP] = useState(0.4);

  useEffect(() => {
    if (!inView || !playing || reduce) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = (now - last) / 1000;
      last = now;
      setP((v) => (v + dt / 40 > 0.97 ? 0.05 : v + dt / 40));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, playing, reduce]);

  const phx = 32 + 837 * p;
  const pct = (v: number, of: number) => `${(v / of) * 100}%`;

  return (
    <figure>
      <div ref={ref} className="relative overflow-hidden rounded-lg bg-[#121212] p-3 md:p-6">
        <div className="relative w-full" style={{ aspectRatio: `${PBOX.w} / ${PBOX.h}`, containerType: "inline-size" }}>
          <Layer src="art-tint.webp" x={0} y={0} w={1240} h={380} box={PBOX} />
          <Layer src="artwork.webp" x={912} y={42} w={296} h={296} box={PBOX} alt="eternal sunshine album artwork" />
          <Layer src="header.webp" x={32} y={42} w={848} h={92} box={PBOX} style={{ opacity: comments ? 1 : 0, transition: "opacity .25s" }} />
          <Layer src="header-off.webp" x={32} y={42} w={848} h={92} box={PBOX} style={{ opacity: comments ? 0 : 1, transition: "opacity .25s" }} />
          <Layer src="wf-unplayed.webp" x={32} y={235} w={837} h={103} box={PBOX} />
          <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - (phx / PBOX.w) * 100}% 0 0)` }}>
            <Layer src="wf-played-full.webp" x={32} y={235} w={837} h={103} box={PBOX} />
          </div>
          <ElapsedPill x={32} y={205} box={PBOX} seconds={Math.round(203 * p)} />
          <Layer src="time-tot.webp" x={816} y={205} w={46} h={24} box={PBOX} />
          <Layer src="playhead.webp" x={phx - 1} y={207} w={2} h={131} box={PBOX} />
          <div className="transition-opacity duration-300" style={{ opacity: comments ? 1 : 0 }}>
            <Layer src="comment-window.webp" x={phx - 40} y={207} w={80} h={131} box={PBOX} />
            <Layer src="comments-at-playhead.webp" x={phx - 111} y={131} w={222} h={68} box={PBOX} />
          </div>
          {/* Hit areas over the real controls */}
          <button
            type="button"
            aria-label={playing ? "Pause" : "Play"}
            onClick={() => setPlaying((v) => !v)}
            className="focus-ring absolute rounded-full"
            style={{ left: pct(32, PBOX.w), top: pct(42, PBOX.h), width: pct(56, PBOX.w), height: pct(56, PBOX.h) }}
          />
          <button
            type="button"
            role="switch"
            aria-checked={comments}
            aria-label="Comments"
            onClick={() => setComments((v) => !v)}
            className="focus-ring absolute rounded-full"
            style={{ left: pct(727, PBOX.w), top: pct(99, PBOX.h), width: pct(153, PBOX.w), height: pct(32, PBOX.h) }}
          />
        </div>
        <p className={`${mono} mt-4 text-center text-[#a0a0a0]`}>
          Try it: flip the Comments switch {playing ? "· click play to pause" : "· click play to resume"}
        </p>
      </div>
      <figcaption className="mt-3 text-sm text-[var(--muted)]">
        The album + song page player, rebuilt from its Figma layers. Comments off, and the play control, waveform and time stay put.
      </figcaption>
    </figure>
  );
}

/* ---------- 8. Before / after screens ---------- */

function ScreensSlider() {
  return (
    <figure>
      <BeforeAfter
        aspect="2560 / 1152"
        label="Compare the original SoundCloud Discover page with the Cypher Home page"
        beforeLabel="SoundCloud today"
        afterLabel="Built with Cypher"
        before={
          // eslint-disable-next-line @next/next/no-img-element
          <img src={A + "before-discover.webp"} alt="The original SoundCloud Discover page" className="h-full w-full object-cover object-top" draggable={false} />
        }
        after={
          // eslint-disable-next-line @next/next/no-img-element
          <img src={A + "after-home.webp"} alt="The Cypher Home page built from the kit" className="h-full w-full object-cover object-top" draggable={false} />
        }
      />
      <figcaption className="mt-3 text-sm text-[var(--muted)]">
        Drag to compare the original Discover page with the Home page our team built from Cypher parts.
      </figcaption>
    </figure>
  );
}

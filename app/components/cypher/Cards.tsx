"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

/*
 * Numbered card grids for the problems (from the deconstruction insights),
 * Cypher's principles (from the kit's Mission page) and the color
 * found-vs-tuned comparison.
 */

const A = "/work/cypher/";

function Panel({ children, caption }: { children: ReactNode; caption?: string }) {
  return (
    <figure>
      <div className="rounded-2xl bg-[#fbf1eb] p-3 md:p-6">{children}</div>
      {caption && <figcaption className="mt-3 text-sm text-[var(--muted)]">{caption}</figcaption>}
    </figure>
  );
}

function Num({ n }: { n: number }) {
  return (
    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border-[1.5px] border-[var(--foreground)] text-sm font-medium text-[var(--foreground)]">
      {n}
    </span>
  );
}

function Card({ n, title, children, className = "", i }: { n: number; title: string; children: ReactNode; className?: string; i: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.45, delay: i * 0.08 }}
      className={`rounded-[22px] border border-[#e6d6cb] bg-[#fffdfb] p-5 md:rounded-[28px] md:p-7 ${className}`}
    >
      <div className="flex items-center gap-3">
        <Num n={n} />
        <h4 className="text-lg font-medium leading-tight text-[var(--foreground)] md:text-2xl">{title}</h4>
      </div>
      <div className="mt-3 text-[15px] leading-relaxed text-[#5a4640] md:mt-4 md:text-base">{children}</div>
    </motion.div>
  );
}

/* ---------- Problems ---------- */

const PROBLEMS = [
  {
    t: "Same job, different looks",
    d: "“Following” came in four styles and “Follow” in three. Search and comment fields were each built twice.",
  },
  {
    t: "Mismatched visuals",
    d: "Three typefaces, brand-kit colors that didn't match the UI and icons with mixed stroke widths.",
  },
  {
    t: "No hierarchy",
    d: "Type sizes, neutral colors and image sizes changed with no clear reason behind them.",
  },
  {
    t: "Clickable didn't look clickable",
    d: "Play counts opened things but looked decorative. The artist tools bar opened a pop-up with no hover state.",
  },
  {
    t: "Scale ignored",
    d: "Graphics kept full detail at tiny sizes, and some text fell below accessibility minimums.",
  },
];

export function ProblemCards() {
  return (
    <Panel caption="The five problems our deconstruction kept running into.">
      <div className="grid gap-3 md:grid-cols-6 md:gap-4">
        {PROBLEMS.map((p, i) => (
          <Card key={p.t} n={i + 1} i={i} title={p.t} className={i < 3 ? "md:col-span-2" : "md:col-span-3"}>
            {p.d}
          </Card>
        ))}
      </div>
    </Panel>
  );
}

/* ---------- Principles ---------- */

const PRINCIPLES = [
  { t: "Easy to navigate", d: "First-time contributors and seasoned designers can both find what they need quickly." },
  { t: "Accessible", d: "Components are readable at a glance and follow WCAG AA, so designs work for people with different needs." },
  { t: "Flexible", d: "Expressive components stand out, neutral ones stay out of the way. Remix freely and keep it cohesive." },
];

export function PrincipleCards() {
  return (
    <Panel caption="Cypher's three principles, from the Mission page of the kit.">
      <div className="grid gap-3 md:grid-cols-3 md:gap-4">
        {PRINCIPLES.map((p, i) => (
          <Card key={p.t} n={i + 1} i={i} title={p.t}>
            {p.d}
          </Card>
        ))}
      </div>
    </Panel>
  );
}

/* ---------- Color: found in the deconstruction vs tuned in Cypher ---------- */

function Chip({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-1 font-mono text-[11px] leading-none ${
        dark ? "bg-[#2a1418] text-white" : "border border-[#e6d6cb] bg-white text-[#5a4640]"
      }`}
    >
      {children}
    </span>
  );
}

function Dot({ c }: { c: string }) {
  return <span className="h-4 w-4 shrink-0 rounded-full ring-1 ring-black/10" style={{ background: c }} />;
}

const COLOR_ROWS: { found: ReactNode; tuned: ReactNode }[] = [
  {
    found: (
      <>
        <div className="flex items-center gap-2">
          <Dot c="#FF5500" />
          <b className="font-mono text-sm">#FF5500</b>
        </div>
        <p className="mt-2">One orange did three jobs: upgrade links, the Reposts switch and playback progress.</p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          <Chip>Try Go+</Chip>
          <Chip>switch on</Chip>
          <Chip>elapsed</Chip>
        </div>
      </>
    ),
    tuned: (
      <>
        <p>One primitive, then a name for each job it does.</p>
        <div className="mt-3 flex flex-wrap items-center gap-1.5">
          <Chip dark>orange-700</Chip>
          <span className="text-[#a0897f]">→</span>
          <Chip dark>color-bg-accent</Chip>
          <span className="text-[#a0897f]">→</span>
          <Chip dark>color-track-card-waveform-played</Chip>
        </div>
      </>
    ),
  },
  {
    found: (
      <>
        <div className="flex items-center gap-1">
          {["#121212", "#212121", "#303030", "#9F9F9F", "#FAFAFA"].map((c) => (
            <Dot key={c} c={c} />
          ))}
        </div>
        <p className="mt-2">The brand kit&rsquo;s colors didn&rsquo;t match the UI&rsquo;s, and the neutrals had no clear purpose.</p>
      </>
    ),
    tuned: (
      <>
        <p>One scale for everything, named for what each color does.</p>
        <div className="mt-3 flex items-baseline gap-5">
          <span>
            <b className="font-mono text-2xl text-[var(--foreground)]">100</b> <span className="text-sm">primitives</span>
          </span>
          <span>
            <b className="font-mono text-2xl text-[var(--foreground)]">193</b> <span className="text-sm">semantic tokens</span>
          </span>
        </div>
      </>
    ),
  },
  {
    found: (
      <>
        <div className="flex items-center gap-2">
          <Dot c="#6C5CFF" />
          <b className="font-mono text-sm">#6C5CFF</b>
        </div>
        <p className="mt-2">Artist purple only showed up on tier badges and upsells.</p>
      </>
    ),
    tuned: (
      <>
        <div className="flex items-center gap-2">
          <Dot c="#5744D9" />
          <b className="font-mono text-sm">#5744D9</b>
        </div>
        <p className="mt-2">It became a full Artist mode: the same components, switched to purple.</p>
        <div className="mt-3 flex items-center gap-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={A + "btn-primary.webp"} alt="" className="h-8 w-auto" />
          <span className="text-[#a0897f]">→</span>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={A + "btn-artist.webp"} alt="" className="h-8 w-auto" />
        </div>
      </>
    ),
  },
];

export function ColorFoundTuned() {
  const reduce = useReducedMotion();
  return (
    <Panel caption="What the deconstruction found about color, and what I changed in Cypher.">
      <div className="mb-3 hidden grid-cols-2 gap-4 px-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[#8a7067] md:grid">
        <span>Found in the deconstruction</span>
        <span>Tuned in Cypher</span>
      </div>
      <div className="space-y-3 md:space-y-4">
        {COLOR_ROWS.map((r, i) => (
          <motion.div
            key={i}
            initial={reduce ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.45, delay: i * 0.08 }}
            className="grid overflow-hidden rounded-[22px] border border-[#e6d6cb] bg-[#fffdfb] md:grid-cols-2 md:rounded-[28px]"
          >
            <div className="flex gap-3 p-5 text-[15px] leading-relaxed text-[#5a4640] md:p-7">
              <Num n={i + 1} />
              <div className="min-w-0">
                <span className="mb-2 block font-mono text-[10px] uppercase tracking-[0.18em] text-[#8a7067] md:hidden">Found</span>
                {r.found}
              </div>
            </div>
            <div className="border-t border-[#efe3da] bg-[#fff7f2] p-5 text-[15px] leading-relaxed text-[#5a4640] md:border-l md:border-t-0 md:p-7">
              <span className="mb-2 block font-mono text-[10px] uppercase tracking-[0.18em] text-[#8a7067] md:hidden">Tuned</span>
              {r.tuned}
            </div>
          </motion.div>
        ))}
      </div>
    </Panel>
  );
}

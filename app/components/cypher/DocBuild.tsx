"use client";

import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

/*
 * A zeroheight page being written, block by block: the Switch page from the
 * Cypher docs. Text, a Figma component, lettered anatomy notes, then the
 * accessibility block, the same order every page in the system follows.
 */

const NAV = [
  { group: "Media", items: ["Artwork", "Avatar"] },
  { group: "Components", items: ["Comments", "Switch", "Waveform"] },
  { group: "Patterns", items: ["Players"] },
];

const DESCRIPTION =
  "A binary on/off control for settings that apply immediately, without a save step. In the kit, it sits inside the comments toggle.";

const BLOCKS = ["Text", "Figma component", "Annotation", "Accessibility"];

const ANATOMY = [
  { k: "A", label: "Track", note: "fills orange when on" },
  { k: "B", label: "Thumb", note: "slides to the on side" },
  { k: "C", label: "Focus ring", note: "shows on keyboard focus" },
];

const A11Y = [
  { k: "Keyboard", v: "Space switches it on or off" },
  { k: "Screen readers", v: "role=\"switch\", read as on or off" },
  { k: "Name", v: "From the visible label, “Comments”" },
];

// step: 0 empty · 1 menu(Text) · 2 typing · 3 menu(Figma) · 4 component · 5 menu(Annotation) · 6 anatomy · 7 menu(A11y) · 8 a11y · 9 published
const TIMES = [900, 900, 3200, 900, 1400, 900, 2200, 900, 2400, 2600];

export default function DocBuild() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.4 });
  const reduce = useReducedMotion();
  const [step, setStep] = useState(reduce ? 9 : 0);
  const [typed, setTyped] = useState(reduce ? DESCRIPTION.length : 0);

  useEffect(() => {
    if (!inView || reduce) return;
    const t = setTimeout(() => {
      const next = (step + 1) % TIMES.length;
      if (next === 0) setTyped(0);
      setStep(next);
    }, TIMES[step]);
    return () => clearTimeout(t);
  }, [step, inView, reduce]);

  useEffect(() => {
    if (reduce || step !== 2) return;
    const id = setInterval(() => setTyped((n) => (n < DESCRIPTION.length ? n + 2 : n)), 45);
    return () => clearInterval(id);
  }, [step, reduce]);

  const menuFor = step === 1 ? 0 : step === 3 ? 1 : step === 5 ? 2 : step === 7 ? 3 : -1;
  const showText = step >= 2;
  const showComp = step >= 4;
  const showAnat = step >= 6;
  const showA11y = step >= 8;

  return (
    <figure>
      <div ref={ref} className="overflow-hidden rounded-lg bg-[#121212] p-3 md:p-6">
        <div className="overflow-hidden rounded-md bg-white text-[#1c1c1c] shadow-2xl">
          {/* browser bar */}
          <div className="flex items-center gap-2 border-b border-[#ececec] bg-[#f6f6f6] px-4 py-2.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#e5e5e5]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#e5e5e5]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#e5e5e5]" />
            <span className="ml-3 truncate rounded bg-white px-3 py-1 font-mono text-[10px] text-[#8c8c8c]">
              zeroheight.com · Cypher · Components · Switch
            </span>
            <span className="ml-auto hidden rounded bg-[#1c1c1c] px-2.5 py-1 text-[10px] font-semibold text-white sm:block">
              {step >= 9 ? "Published" : "Editing"}
            </span>
          </div>

          <div className="grid min-h-[460px] grid-cols-[1fr] md:grid-cols-[170px_1fr]">
            {/* sidebar */}
            <nav className="hidden border-r border-[#ececec] bg-[#fafafa] p-4 md:block">
              <p className="text-[13px] font-bold">Cypher</p>
              {NAV.map((g) => (
                <div key={g.group} className="mt-4">
                  <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#a0a0a0]">{g.group}</p>
                  <ul className="mt-1.5 space-y-0.5">
                    {g.items.map((it) => (
                      <li
                        key={it}
                        className={`rounded px-2 py-1 text-[12px] ${it === "Switch" ? "bg-[#fee7e0] font-semibold text-[#a03200]" : "text-[#565656]"}`}
                      >
                        {it}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </nav>

            {/* page */}
            <div className="relative p-5 md:p-8">
              <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#a0a0a0]">Switches</p>
              <h3 className="mt-1 text-2xl font-bold tracking-tight md:text-3xl">Switch</h3>

              <div className="mt-5 space-y-6">
                {/* Description */}
                {showText && (
                  <Block label="Description">
                    <p className="text-[13px] leading-relaxed text-[#3b3b3b] md:text-sm">
                      {DESCRIPTION.slice(0, typed)}
                      {step === 2 && typed < DESCRIPTION.length && <span className="ml-px inline-block h-4 w-px animate-pulse bg-[#1c1c1c] align-middle" />}
                    </p>
                  </Block>
                )}

                {/* Component + anatomy */}
                {showComp && (
                  <Block label={showAnat ? "Anatomy" : "Figma component"}>
                    <div className="grid items-center gap-5 sm:grid-cols-[1.2fr_1fr]">
                      <div className="relative grid h-36 place-items-center rounded-md bg-[#121212]">
                        <motion.div
                          initial={{ scale: 0.6, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          transition={{ type: "spring", stiffness: 260, damping: 20 }}
                          className="relative"
                          style={{ width: 108, height: 60 }}
                        >
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src="/work/cypher/switch-on.webp" alt="" className="h-full w-full" />
                          {showAnat && (
                            <>
                              <motion.span
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 1.0 }}
                                className="pointer-events-none absolute -inset-[7px] rounded-full border-[3px] border-[#5294ff]"
                              />
                              <Marker k="A" className="-left-9 top-1/2 -translate-y-1/2" delay={0.1} />
                              <Marker k="B" className="-top-9 right-[10px]" delay={0.5} />
                              <Marker k="C" className="-bottom-10 left-1/2 -translate-x-1/2" delay={1.0} />
                            </>
                          )}
                        </motion.div>
                        <span className="absolute left-3 top-2 font-mono text-[9px] text-[#6e6e6e]">Toggle=On, State=Default</span>
                      </div>
                      {showAnat && (
                        <ol className="space-y-2">
                          {ANATOMY.map((a, i) => (
                            <motion.li
                              key={a.k}
                              initial={{ opacity: 0, x: 8 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: 0.1 + i * 0.45 }}
                              className="flex gap-2 text-[12px] md:text-[13px]"
                            >
                              <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#cc4302] text-[10px] font-bold text-white">{a.k}</span>
                              <span>
                                <b>{a.label}</b> <span className="text-[#6e6e6e]">{a.note}</span>
                              </span>
                            </motion.li>
                          ))}
                        </ol>
                      )}
                    </div>
                  </Block>
                )}

                {/* Accessibility */}
                {showA11y && (
                  <Block label="Accessibility">
                    <ul className="divide-y divide-[#ececec] rounded-md border border-[#ececec]">
                      {A11Y.map((r, i) => (
                        <motion.li
                          key={r.k}
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: i * 0.5 }}
                          className="grid grid-cols-[1.25rem_7rem_1fr] items-center gap-2 px-3 py-2 text-[12px] md:text-[13px]"
                        >
                          <span className="text-[#037d3a]">✓</span>
                          <span className="font-semibold">{r.k}</span>
                          <span className="text-[#3b3b3b]">{r.v}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </Block>
                )}

                {/* the + block menu */}
                <div className="relative h-8">
                  <span className="grid h-7 w-7 place-items-center rounded-full border border-dashed border-[#cacaca] text-sm text-[#8c8c8c]">+</span>
                  <AnimatePresence>
                    {menuFor >= 0 && (
                      <motion.ul
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="absolute left-9 top-0 z-10 w-48 rounded-md border border-[#ececec] bg-white p-1 text-[12px] shadow-xl"
                      >
                        {BLOCKS.map((b, i) => (
                          <li key={b} className={`rounded px-2.5 py-1.5 ${i === menuFor ? "bg-[#fee7e0] font-semibold text-[#a03200]" : "text-[#565656]"}`}>
                            {b}
                          </li>
                        ))}
                      </motion.ul>
                    )}
                  </AnimatePresence>
                </div>
              </div>

              <AnimatePresence>
                {step >= 9 && (
                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="absolute bottom-4 right-4 rounded-full bg-[#1c1c1c] px-4 py-2 text-[12px] font-semibold text-white"
                  >
                    Page published ✓
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
      <figcaption className="mt-3 text-sm text-[var(--muted)]">
        How each of my pages came together in zeroheight: the description, the live Figma component, lettered anatomy notes, then accessibility.
      </figcaption>
    </figure>
  );
}

function Block({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <motion.section initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}>
      <p className="mb-2 font-mono text-[9px] uppercase tracking-[0.16em] text-[#a0a0a0]">{label}</p>
      {children}
    </motion.section>
  );
}

function Marker({ k, className, delay }: { k: string; className: string; delay: number }) {
  return (
    <motion.span
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ delay, type: "spring", stiffness: 400, damping: 18 }}
      className={`absolute grid h-6 w-6 place-items-center rounded-full bg-[#cc4302] text-[11px] font-bold text-white shadow ${className}`}
    >
      {k}
    </motion.span>
  );
}

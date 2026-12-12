"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

/*
 * Everything in Cypher that was drawn by hand rather than assembled from
 * parts: logo, illustrations, shortcut covers, waveform and comment pieces.
 */

const A = "/work/cypher/";
const mono = "font-mono text-[10px] uppercase tracking-[0.18em]";

export default function DrawnGallery() {
  const reduce = useReducedMotion();
  const float = (i: number) =>
    reduce
      ? {}
      : {
          animate: { y: [0, -6, 0] },
          transition: { duration: 3.2, repeat: Infinity, ease: "easeInOut" as const, delay: i * 0.4 },
        };

  return (
    <figure>
      <div className="grid gap-2 rounded-lg bg-[#121212] p-2 md:grid-cols-4 md:gap-3 md:p-3">
        {/* Shortcut covers */}
        <Tile label="zeroheight shortcut covers" className="bg-[#ff5500] md:col-span-3" dark={false}>
          <div className="grid grid-cols-3 items-center gap-3 px-4 py-8 md:gap-6 md:px-8 md:py-10">
            {["cover-start", "cover-resources", "cover-a11y"].map((c, i) => (
              <motion.img key={c} src={A + c + ".webp"} alt="" className="w-full" {...float(i)} />
            ))}
          </div>
        </Tile>

        {/* Final logo */}
        <Tile label="Logo · Playback Split">
          <div className="grid h-full place-items-center p-6">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={A + "logo-final.webp"} alt="" className="w-3/4 max-w-[200px]" />
          </div>
        </Tile>

        {/* Artist tool illustrations */}
        <Tile label="Artist tool illustrations" className="md:col-span-2">
          <div className="grid grid-cols-4 gap-2 px-4 py-8 md:px-6 md:py-10">
            {["tool-replace", "tool-master", "tool-amplify", "tool-distribute"].map((t, i) => (
              <motion.img
                key={t}
                src={A + t + ".webp"}
                alt=""
                className="w-full"
                whileHover={reduce ? undefined : { rotate: -6, scale: 1.08 }}
                {...float(i + 1)}
              />
            ))}
          </div>
        </Tile>

        {/* Waveform dots */}
        <Tile label="Waveform · dots" className="md:col-span-2">
          <div className="grid h-full place-items-center px-5 py-8 md:px-8">
            <div className="relative w-full" style={{ aspectRatio: "3347 / 414" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={A + "wf-unplayed.webp"} alt="" className="absolute inset-0 h-full w-full" />
              <motion.div
                className="absolute inset-0"
                initial={{ clipPath: "inset(0 100% 0 0)" }}
                animate={reduce ? { clipPath: "inset(0 55% 0 0)" } : { clipPath: ["inset(0 100% 0 0)", "inset(0 0% 0 0)"] }}
                transition={reduce ? undefined : { duration: 8, repeat: Infinity, ease: "linear" }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={A + "wf-played-full.webp"} alt="" className="h-full w-full" />
              </motion.div>
            </div>
          </div>
        </Tile>

        {/* Comment pieces */}
        <Tile label="Comment pieces" className="md:col-span-1">
          <div className="grid h-full place-items-center px-4 py-8">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={A + "comments-at-playhead.webp"} alt="" className="w-full max-w-[220px]" />
          </div>
        </Tile>

        {/* Logo explorations */}
        <Tile label="Directions before the final" className="md:col-span-3">
          <div className="grid grid-cols-3 gap-3 px-4 pb-10 pt-6 md:px-6">
            {[
              ["logo-dir1", "Dotted rise"],
              ["logo-dir2", "Orange gradient"],
              ["logo-dir3", "Cloud outline"],
            ].map(([f, n]) => (
              <div key={f} className="flex flex-col items-center gap-2">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={A + f + ".webp"} alt="" className="w-full max-w-[150px]" />
                <span className="text-center text-[11px] text-[#a0a0a0] md:text-xs">{n}</span>
              </div>
            ))}
          </div>
        </Tile>
      </div>
      <figcaption className="mt-3 text-sm text-[var(--muted)]">
        Everything I drew for Cypher: the logo and its directions, illustrations, zeroheight covers and the waveform and comment pieces.
      </figcaption>
    </figure>
  );
}

function Tile({
  label,
  children,
  className = "",
  dark = true,
}: {
  label: string;
  children: ReactNode;
  className?: string;
  dark?: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.45 }}
      className={`relative overflow-hidden rounded-md ${dark ? "bg-[#1c1c1c]" : ""} ${className}`}
    >
      {children}
      <span className={`${mono} absolute bottom-2 left-3 ${dark ? "text-[#8c8c8c]" : "text-[#3d1100]"}`}>{label}</span>
    </motion.div>
  );
}

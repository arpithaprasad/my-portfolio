"use client";

/*
 * Screen recording of a Cypher page being put together in zeroheight:
 * title and intro, the Figma anatomy frame, the size notes, then the
 * finished page as readers see it. Recorded on a scratch page.
 */

export default function DocBuild() {
  return (
    <figure>
      <div className="overflow-hidden rounded-lg bg-[#121212] p-2 md:p-3">
        <video
          className="block w-full rounded-md"
          src="/work/cypher/zeroheight-switch.mp4"
          poster="/work/cypher/zeroheight-switch-poster.webp"
          width={1512}
          height={742}
          autoPlay
          muted
          loop
          playsInline
          controls
          preload="metadata"
          aria-label="Screen recording of the Switch page being written in zeroheight"
        />
      </div>
      <figcaption className="mt-3 text-sm text-[var(--muted)]">
        Building a page in zeroheight: the intro, the Figma anatomy frame, size notes and annotations, then the page as readers see it.
      </figcaption>
    </figure>
  );
}

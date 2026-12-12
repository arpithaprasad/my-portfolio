import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { hasImage } from "../components/CaseFigure";
import CardCover from "../components/CardCover";
import PageShell from "../components/PageShell";
import { caseStudies } from "../data/portfolio";

export const metadata: Metadata = { title: "Work" };

/*
 * One project per row: the cover takes the wide left side, the name, summary
 * and tags sit beside it. Stacks on small screens.
 */
export default function WorkPage() {
  return (
    <PageShell room="work">
      <ul className="flex flex-col gap-5">
        {caseStudies.map((cs) => {
          const heroReady = !cs.cover && cs.hero && hasImage(cs.hero.src);
          // the cover keeps its own shape, so nothing in it gets cropped
          const ratio = cs.cover ? "16 / 10" : heroReady ? `${cs.hero!.w} / ${cs.hero!.h}` : "16 / 9";
          return (
            <li key={cs.slug}>
              <Link
                href={`/work/${cs.slug}`}
                className="focus-ring group grid overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--surface)] transition-[border-color,transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:border-[var(--card)] hover:shadow-[0_14px_36px_rgba(26,26,26,0.08)] motion-reduce:hover:translate-y-0 md:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]"
                style={{ "--card": cs.color } as React.CSSProperties}
              >
                <div
                  className="relative self-start md:self-stretch"
                  style={{ background: `color-mix(in srgb, ${cs.color} 16%, #f4efe8)`, aspectRatio: ratio }}
                >
                  {cs.cover ? (
                    <CardCover still={cs.cover.still} video={cs.cover.video} />
                  ) : heroReady ? (
                    <Image
                      src={cs.hero!.src}
                      alt=""
                      fill
                      sizes="(min-width: 1440px) 860px, (min-width: 768px) 60vw, 100vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.015] motion-reduce:group-hover:scale-100"
                    />
                  ) : (
                    <>
                      <span className="absolute inset-0 grid place-items-center text-sm text-[var(--muted)]">
                        Project image coming soon
                      </span>
                      <span className="absolute bottom-5 left-5 font-mono text-[11px] tracking-[0.18em] text-[var(--card)]">
                        {cs.sheet}
                      </span>
                    </>
                  )}
                </div>
                <div className="flex flex-col justify-center p-6 md:p-8 lg:p-10">
                  <h2 className="text-[22px] font-semibold tracking-tight md:text-[26px]">{cs.name}</h2>
                  <p className="mt-2 text-[15px] leading-relaxed text-[var(--muted)]">{cs.description}</p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {cs.tags.map((t) => (
                      <li key={t} className="rounded-full border border-[var(--card)] px-3 py-0.5 text-[11px] text-[var(--card)]">
                        {t}
                      </li>
                    ))}
                  </ul>
                  <span className="mt-6 text-sm text-[var(--card)] transition-transform duration-200 group-hover:translate-x-1">
                    View case study →
                  </span>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
    </PageShell>
  );
}

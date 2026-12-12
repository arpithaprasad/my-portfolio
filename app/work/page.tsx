import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { hasImage } from "../components/CaseFigure";
import CardCover from "../components/CardCover";
import PageShell from "../components/PageShell";
import { caseStudies, type CaseStudy } from "../data/portfolio";

export const metadata: Metadata = { title: "Work" };

const row =
  "grid overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--surface)] md:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]";

/*
 * One project per row: the cover takes the wide left side, the name, summary
 * and tags sit beside it. Stacks on small screens. A locked project shows the
 * same row with a "coming soon" state and goes nowhere when clicked.
 */
export default function WorkPage() {
  return (
    <PageShell room="work">
      <ul className="flex flex-col gap-5">
        {caseStudies.map((cs) => (
          <li key={cs.slug}>{cs.locked ? <LockedCard cs={cs} /> : <OpenCard cs={cs} />}</li>
        ))}
      </ul>
    </PageShell>
  );
}

function OpenCard({ cs }: { cs: CaseStudy }) {
  const heroReady = !cs.card && !cs.cover && cs.hero && hasImage(cs.hero.src);
  // the cover keeps its own shape, so nothing in it gets cropped
  const ratio = cs.card || cs.cover ? "16 / 10" : heroReady ? `${cs.hero!.w} / ${cs.hero!.h}` : "16 / 9";
  return (
    <Link
      href={`/work/${cs.slug}`}
      className={`focus-ring group ${row} transition-[border-color,transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:border-[var(--card)] hover:shadow-[0_14px_36px_rgba(26,26,26,0.08)] motion-reduce:hover:translate-y-0`}
      style={{ "--card": cs.color } as React.CSSProperties}
    >
      <div
        className="relative self-start md:self-stretch"
        style={{ background: `color-mix(in srgb, ${cs.color} 16%, #f4efe8)`, aspectRatio: ratio }}
      >
        {cs.card ? (
          <Image
            src={cs.card}
            alt=""
            fill
            sizes="(min-width: 1440px) 860px, (min-width: 768px) 60vw, 100vw"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.015] motion-reduce:group-hover:scale-100"
          />
        ) : cs.cover ? (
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
          <span className="absolute inset-0 grid place-items-center text-sm text-[var(--muted)]">Project image coming soon</span>
        )}
      </div>
      <CardText cs={cs}>
        <span className="mt-6 text-sm text-[var(--card)] transition-transform duration-200 group-hover:translate-x-1">
          View case study →
        </span>
      </CardText>
    </Link>
  );
}

function LockedCard({ cs }: { cs: CaseStudy }) {
  return (
    <div className={`${row} cursor-default`} style={{ "--card": cs.color } as React.CSSProperties} aria-label={`${cs.name}, case study coming soon`}>
      <div
        className="relative grid aspect-[16/9] place-items-center self-start md:self-stretch"
        style={{
          backgroundColor: `color-mix(in srgb, ${cs.color} 10%, #f6f2ec)`,
          // hazard-tape stripes in the project's colour: under construction
          backgroundImage: `repeating-linear-gradient(-45deg, color-mix(in srgb, ${cs.color} 14%, transparent) 0 14px, transparent 14px 28px)`,
        }}
      >
        <div className="flex flex-col items-center gap-3 text-center">
          <span className="grid h-12 w-12 place-items-center rounded-full bg-[var(--surface)] text-[var(--card)] shadow-[0_1px_0_var(--border)]">
            <svg width="18" height="20" viewBox="0 0 18 20" fill="none" aria-hidden="true">
              <rect x="1.5" y="8.5" width="15" height="10" rx="2" stroke="currentColor" strokeWidth="1.6" />
              <path d="M5 8.5V5.5a4 4 0 0 1 8 0v3" stroke="currentColor" strokeWidth="1.6" />
            </svg>
          </span>
          <span className="rounded-full bg-[var(--surface)] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--card)]">
            Under construction
          </span>
        </div>
        <span className="absolute bottom-5 left-5 font-mono text-[11px] tracking-[0.18em] text-[var(--card)]">{cs.sheet}</span>
      </div>
      <CardText cs={cs}>
        <span className="mt-6 text-sm text-[var(--muted)]">Case study coming soon</span>
      </CardText>
    </div>
  );
}

function CardText({ cs, children }: { cs: CaseStudy; children: React.ReactNode }) {
  return (
    <div className="flex flex-col justify-center p-6 md:p-8 lg:p-10">
      {cs.title && cs.locked && (
        <p className="mb-1 font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--muted)]">{cs.name}</p>
      )}
      <h2 className="text-[22px] font-semibold tracking-tight md:text-[26px]">{cs.locked && cs.title ? cs.title : cs.name}</h2>
      <p className="mt-2 text-[15px] leading-relaxed text-[var(--muted)]">{cs.description}</p>
      <ul className="mt-4 flex flex-wrap gap-2">
        {cs.tags.map((t) => (
          <li key={t} className="rounded-full border border-[var(--card)] px-3 py-0.5 text-[11px] text-[var(--card)]">
            {t}
          </li>
        ))}
      </ul>
      {children}
    </div>
  );
}

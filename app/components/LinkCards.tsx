import type { ProjectLink } from "../data/portfolio";

/*
 * Small outbound cards for the real artifacts behind a case study
 * (Figma files, zeroheight docs, decks). Open in a new tab.
 */

function Mark({ kind }: { kind: ProjectLink["kind"] }) {
  if (kind === "figma")
    return (
      <svg viewBox="0 0 38 57" className="h-5 w-auto" aria-hidden="true">
        <path fill="#1abcfe" d="M19 28.5a9.5 9.5 0 1 1 19 0 9.5 9.5 0 0 1-19 0z" />
        <path fill="#0acf83" d="M0 47.5A9.5 9.5 0 0 1 9.5 38H19v9.5a9.5 9.5 0 1 1-19 0z" />
        <path fill="#ff7262" d="M19 0v19h9.5a9.5 9.5 0 1 0 0-19H19z" />
        <path fill="#f24e1e" d="M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5z" />
        <path fill="#a259ff" d="M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5z" />
      </svg>
    );
  if (kind === "slides")
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6">
        <rect x="3" y="4" width="18" height="12" rx="2" />
        <path d="M12 16v4M8 20h8" strokeLinecap="round" />
      </svg>
    );
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d="M6 3h9l4 4v14H6z" strokeLinejoin="round" />
      <path d="M9 11h7M9 15h7M9 7h4" strokeLinecap="round" />
    </svg>
  );
}

export default function LinkCards({ links, color, className = "" }: { links: ProjectLink[]; color: string; className?: string }) {
  return (
    <ul className={`grid gap-3 ${links.length > 1 ? "sm:grid-cols-2 xl:grid-cols-3" : "max-w-md"} ${className}`}>
      {links.map((l) => (
        <li key={l.href}>
          <a
            href={l.href}
            target="_blank"
            rel="noopener noreferrer"
            className="focus-ring group flex h-full items-center gap-4 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3.5 transition-[border-color,transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:border-[var(--lc)] hover:shadow-[0_10px_24px_rgba(26,26,26,0.07)] motion-reduce:hover:translate-y-0"
            style={{ "--lc": color } as React.CSSProperties}
          >
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-[var(--background)] text-[var(--foreground)]">
              <Mark kind={l.kind} />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--muted)]">{l.kicker}</span>
              <span className="mt-0.5 block text-[15px] font-medium leading-snug text-[var(--foreground)]">{l.label}</span>
            </span>
            <span aria-hidden="true" className="text-lg transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" style={{ color }}>
              ↗
            </span>
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </li>
      ))}
    </ul>
  );
}

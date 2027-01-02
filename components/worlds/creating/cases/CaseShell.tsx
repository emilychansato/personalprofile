import Link from "next/link";
import type { ReactNode } from "react";

// Cyclic order matching the file numbering (P-01 to P-04) -- each case
// links forward to the next one in the drawer, wrapping back to KarateOS
// after FirstDay.
const CASE_ORDER: { slug: string; title: string }[] = [
  { slug: "karate-log", title: "KarateOS" },
  { slug: "mind-over-media", title: "Mind Over Media" },
  { slug: "homeroom", title: "Homeroom" },
  { slug: "firstday", title: "FirstDay" },
];

interface CaseShellProps {
  fileId: string;
  title: string;
  subtitle: string;
  status: string;
  /** This case's own slug (matches the [project] route param) -- used to
   * look up which case comes next in CASE_ORDER. */
  slug: string;
  children: ReactNode;
}

// Shared chrome for a single project's full case page — the archive-drawer
// framing from CreatingArchive continues here (Loc: path, file id, manila
// borders) so navigating from a folder card into its full case doesn't
// break the file-cabinet conceit, it just opens the file further.
export function CaseShell({ fileId, title, subtitle, status, slug, children }: CaseShellProps) {
  const currentIndex = CASE_ORDER.findIndex((c) => c.slug === slug);
  const next = CASE_ORDER[(currentIndex + 1) % CASE_ORDER.length];

  return (
    <section className="border-t border-border-subtle py-24 sm:py-32">
      <div className="mx-auto max-w-3xl px-6 sm:px-8">
        <Link
          href="/worlds/creating"
          className="font-caption text-[11px] text-foreground-subtle hover:text-primary"
        >
          ← Back to /Creating
        </Link>

        <div className="mt-6 flex flex-wrap items-baseline justify-between gap-4 border-b border-border-strong pb-4">
          <span className="font-caption text-[11px] text-primary">Loc: /Creating/Drawer_04/{fileId}</span>
          <span className="font-caption text-[10px] text-primary">{status}</span>
        </div>

        <div className="mt-8">
          <h1 className="font-serif text-3xl text-foreground sm:text-4xl">{title}</h1>
          <p className="font-caption mt-2 text-[11px] text-foreground-subtle">{subtitle}</p>
        </div>

        <div className="mt-10 space-y-4">{children}</div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-border-subtle pt-6">
          <Link
            href="/worlds/creating"
            className="font-caption text-[10px] tracking-wide text-foreground-subtle uppercase transition-colors hover:text-primary"
          >
            ← Back to Creating world
          </Link>
          {next && (
            <Link
              href={`/worlds/creating/${next.slug}`}
              className="font-caption inline-flex items-center gap-1 border border-border-strong px-3 py-1.5 text-[10px] tracking-wide text-foreground-subtle uppercase transition-colors hover:border-primary hover:text-primary"
            >
              Read the next case: {next.title} →
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}

export function DraftNotice() {
  return (
    <div className="shadow-premium-lg fixed right-6 bottom-6 z-100 max-w-[230px] border border-border-strong bg-surface px-4 py-3 sm:right-8 sm:bottom-8">
      <p className="font-caption text-[9px] tracking-widest text-primary uppercase">Draft archive</p>
      <p className="mt-1.5 text-xs leading-snug text-foreground-muted">
        Most of the written copy on this site is placeholder text — not my real voice yet.
      </p>
    </div>
  );
}

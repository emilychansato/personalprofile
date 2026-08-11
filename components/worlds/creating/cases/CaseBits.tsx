export function StatRow({ stats }: { stats: { value: string; label: string }[] }) {
  return (
    <div className="grid grid-cols-3 gap-4 border-y border-border-subtle py-6">
      {stats.map((stat) => (
        <div key={stat.label}>
          <span className="font-serif block text-2xl text-primary italic">{stat.value}</span>
          <span className="font-caption mt-1 block text-[9px] text-foreground-subtle">{stat.label}</span>
        </div>
      ))}
    </div>
  );
}

export function PullQuote({ children }: { children: React.ReactNode }) {
  return (
    <blockquote className="border-l-2 border-primary bg-accent/40 py-3 pl-5 font-signature text-xl text-foreground italic">
      {children}
    </blockquote>
  );
}

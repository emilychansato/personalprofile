import { profile } from "@/data/profile";

const items = [profile.name, ...profile.taglines, "Volume I"].map((s) => s.toUpperCase());
const content = items.join(" • ") + " • ";

export function Ticker() {
  return (
    <div className="ticker-container fixed inset-x-0 top-0 z-95 flex h-8 items-center overflow-hidden bg-primary text-primary-foreground">
      <div className="ticker-track font-caption text-[10px] tracking-[0.2em]">
        <span className="flex shrink-0 items-center gap-3 pr-3">{content}</span>
        <span className="flex shrink-0 items-center gap-3 pr-3" aria-hidden>
          {content}
        </span>
      </div>
    </div>
  );
}

import type { HighlightCategory } from "@/types";

export const categoryStyles: Record<HighlightCategory, { gradient: string; badge: string }> = {
  Karate: {
    gradient: "from-primary to-accent",
    badge: "bg-primary/10 text-primary",
  },
  School: {
    gradient: "from-accent to-primary",
    badge: "bg-accent/15 text-primary",
  },
  Leadership: {
    gradient: "from-primary/80 via-accent to-primary",
    badge: "bg-primary/10 text-primary",
  },
  Service: {
    gradient: "from-accent/80 via-primary to-accent",
    badge: "bg-accent/15 text-primary",
  },
  Recognition: {
    gradient: "from-accent via-primary/80 to-accent",
    badge: "bg-primary/10 text-primary",
  },
};

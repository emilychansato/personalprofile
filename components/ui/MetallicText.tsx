import { cn } from "@/lib/utils";

// A CSS gradient-sweep sibling to ShinyText -- more dramatic, meant as a
// one-time signature flourish rather than something reused everywhere.
// Gold tones (not the library default silver) to match the site's warm
// cream/burgundy palette.
interface MetallicTextProps {
  text: string;
  className?: string;
  speed?: number;
}

export function MetallicText({ text, className, speed = 3 }: MetallicTextProps) {
  return (
    <span
      className={cn("metallic-sweep inline-block", className)}
      style={{ "--metallic-speed": `${speed}s` } as React.CSSProperties}
    >
      {text}
    </span>
  );
}

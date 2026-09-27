"use client";

import { motion } from "framer-motion";

// A real cash-register receipt itemizing every real number from the Mind
// Over Media case study on one continuous strip, instead of two separate
// StatRow grids -- adapted from the till-receipt shell already established
// in components/worlds/work/WorkReceipt.tsx (dashed rules, torn perforated
// edge via clip-path, monospace type) rather than building a new receipt
// pattern from scratch. The $2,500 award line gets its own small ink stamp
// reusing PassportPage's circular SVG textPath technique, scaled down.
const LINES: { label: string; value: string }[] = [
  { label: "Deck price", value: "$15.00" },
  { label: "Competitor range", value: "$27-$40" },
  { label: "Margin, launch", value: "44%" },
  { label: "Margin, at scale", value: "68%" },
  { label: "Donated to Foundry BC", value: "10%" },
  { label: "Stock sold, week 1", value: "50%+" },
  { label: "Revenue, week 1", value: "$700+" },
];

function StampSvg() {
  const id = "momr-stamp";
  return (
    <svg viewBox="0 0 100 100" className="h-16 w-16 shrink-0 -rotate-[10deg] opacity-90">
      <defs>
        <path id={id} d="M 50,50 m -35,0 a 35,35 0 1,1 70,0 a 35,35 0 1,1 -70,0" />
      </defs>
      <circle cx="50" cy="50" r="42" fill="none" stroke="var(--primary)" strokeWidth="2" />
      <circle cx="50" cy="50" r="35" fill="none" stroke="var(--primary)" strokeWidth="1" />
      <text fill="var(--primary)" fontFamily="var(--font-mono, monospace)" fontSize="6.5" letterSpacing="1.2">
        <textPath href={`#${id}`} startOffset="2%">
          PRESENTATION SKILLS AWARD &middot; JUNIOR ACHIEVEMENT &middot;
        </textPath>
      </text>
      <text x="50" y="47" textAnchor="middle" fill="var(--primary)" fontFamily="var(--font-serif, serif)" fontStyle="italic" fontSize="13">
        $2,500
      </text>
      <text x="50" y="60" textAnchor="middle" fill="var(--primary)" fontFamily="var(--font-mono, monospace)" fontSize="5.5" letterSpacing="1">
        AWARDED
      </text>
    </svg>
  );
}

// A simple barcode strip -- a handful of SVG rects of varying width, no
// external barcode library, reading "MIND OVER MEDIA" underneath.
function BarcodeSvg() {
  const seedWidths = [2, 1, 3, 1, 1, 2, 4, 1, 2, 1, 3, 2, 1, 4, 1, 2, 3, 1, 2, 1, 1, 3, 2, 1];
  let x = 0;
  const bars = seedWidths.map((w, i) => {
    const bar = { x, w: w * 1.6 };
    x += w * 1.6 + 1.4;
    return { ...bar, key: i };
  });
  return (
    <svg viewBox={`0 0 ${x} 26`} className="h-6 w-full" preserveAspectRatio="none">
      {bars.map((bar) => (
        <rect key={bar.key} x={bar.x} y={0} width={bar.w} height={20} fill="#2b2b2b" />
      ))}
    </svg>
  );
}

export function MindOverMediaReceipt() {
  return (
    <div className="flex justify-center py-2">
      <div
        className="w-full max-w-[320px] bg-[#fdfdf5] px-6 py-8 font-mono text-[#2b2b2b] shadow-[0_18px_34px_-18px_rgba(0,0,0,0.35)]"
        style={{
          clipPath:
            "polygon(0 0,100% 0,100% 98%,95% 100%,90% 98%,85% 100%,80% 98%,75% 100%,70% 98%,65% 100%,60% 98%,55% 100%,50% 98%,45% 100%,40% 98%,35% 100%,30% 98%,25% 100%,20% 98%,15% 100%,10% 98%,5% 100%,0 98%)",
        }}
      >
        <p className="text-center text-[10px] tracking-widest uppercase">*** Mind Over Media ***</p>
        <p className="mt-1 text-center text-[9px] text-[#2b2b2b]/70">Junior Achievement Company Program</p>

        <div className="mt-4 space-y-2 border-t border-dashed border-[#2b2b2b]/40 pt-4">
          {LINES.map((line, i) => (
            <motion.div
              key={line.label}
              initial={{ opacity: 0, y: 6 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-20%" }}
              transition={{ duration: 0.3, delay: i * 0.12 }}
              className="flex items-baseline justify-between text-[11px]"
            >
              <span className="uppercase">{line.label}</span>
              <span>{line.value}</span>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 6 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-20%" }}
          transition={{ duration: 0.3, delay: LINES.length * 0.12 }}
          className="mt-4 flex items-center justify-between gap-3 border-t border-dashed border-[#2b2b2b]/40 pt-4"
        >
          <div>
            <span className="block text-[12px] font-bold uppercase">Award won</span>
            <span className="block text-[9px] text-[#2b2b2b]/60">Auditory &amp; Presentation Skills</span>
          </div>
          <StampSvg />
        </motion.div>

        <div className="mt-6 border-t border-dashed border-[#2b2b2b]/40 pt-4">
          <BarcodeSvg />
          <p className="mt-1 text-center text-[8px] tracking-[0.2em]">MIND OVER MEDIA</p>
        </div>

        <p className="mt-6 text-center text-[9px] text-[#2b2b2b]/60">Thank you for thinking for yourself.</p>
      </div>
    </div>
  );
}

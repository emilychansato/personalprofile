"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useToast } from "@/components/ui/Toast";

// A typewriter contact box, built from separate parts so each can move:
// the desk scene, the paper, the carriage and the machine. Flat fills only.
const ROWS = ["1234567890", "QWERTYUIOP", "ASDFGHJKL", "ZXCVBNM,."];
const LINE = 34; // rough characters per line, drives the carriage
const BODY = "#590d2a";
const BODY_DARK = "#3d081c";
const CREAM = "#f1e7d0";
const METAL = "#1d1a1b";
const BRASS = "#c9a25a";

export function Typewriter() {
  const [message, setMessage] = useState("");
  const [name, setName] = useState("");
  const [pressed, setPressed] = useState<string | null>(null);
  const [status, setStatus] = useState<"typing" | "sending" | "sent">("typing");
  const [sound, setSound] = useState(true);
  const audio = useRef<AudioContext | null>(null);
  const release = useRef<ReturnType<typeof setTimeout>>(undefined);
  const paper = useRef<HTMLTextAreaElement>(null);
  const reduce = useReducedMotion();
  const { showToast } = useToast();

  // The sheet feeds upward as lines are added.
  useEffect(() => {
    const el = paper.current;
    if (!el) return;
    el.style.height = "0px";
    el.style.height = `${Math.min(Math.max(el.scrollHeight, 96), 220)}px`;
  }, [message, status]);

  useEffect(() => () => clearTimeout(release.current), []);

  // Short synthesised clack (and a bell), so there are no sound files to load.
  const play = (freq: number, length: number, type: OscillatorType = "square", volume = 0.035) => {
    if (!sound) return;
    const ctx = (audio.current ??= new AudioContext());
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(volume, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + length);
    osc.connect(gain).connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + length);
  };

  const type = (next: string) => {
    const ch = next.length > message.length ? next.slice(-1) : "";
    setMessage(next);
    setPressed(ch === " " ? "space" : ch.toUpperCase() || "back");
    clearTimeout(release.current);
    release.current = setTimeout(() => setPressed(null), 110);
    play(ch === " " ? 110 : 170 + Math.random() * 60, 0.04);
    if (ch === "\n" || next.split("\n").at(-1)!.length === LINE) play(1900, 0.5, "sine", 0.06);
  };

  const send = async () => {
    if (!message.trim()) return;
    setStatus("sending");
    play(1900, 0.6, "sine", 0.07);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message, name: name.trim() || undefined, source: "text" }),
      });
      if (!res.ok) throw new Error("Failed to send");
      setTimeout(() => setStatus("sent"), reduce ? 0 : 700);
    } catch {
      showToast("Couldn't send that, try again?");
      setStatus("typing");
    }
  };

  const column = message.split("\n").at(-1)!.length % LINE;
  const shift = reduce ? 0 : 18 - (column / LINE) * 36;
  const count = String(message.length).padStart(4, "0");

  return (
    <div className="w-full max-w-xl overflow-hidden rounded-lg px-4 pt-6 pb-5 shadow-premium" style={{ background: "#2a1512" }}>
      {/* Lamp and candle */}
      <div className="pointer-events-none relative h-0" aria-hidden>
        <svg className="absolute -top-2 left-0 h-24 w-20" viewBox="0 0 80 96">
          <path d="M18 92h30M33 92V52L52 26" stroke={BRASS} strokeWidth="4" fill="none" />
          <path d="M40 14l30 18-9 14-30-18z" fill={BRASS} />
        </svg>
        <svg className="absolute top-2 right-1 h-16 w-8" viewBox="0 0 32 64">
          <motion.path
            d="M16 2c7 9 6 17 0 19-6-2-7-10 0-19z"
            fill="#f0a63a"
            animate={reduce ? undefined : { scaleY: [1, 1.12, 0.94, 1.06, 1] }}
            transition={{ duration: 1.6, repeat: Infinity }}
          />
          <rect x="8" y="23" width="16" height="38" fill={CREAM} />
        </svg>
      </div>

      {/* Paper, fed into the carriage */}
      <div className="relative z-10 mx-auto flex min-h-[150px] w-[68%] items-end">
        {status === "sent" ? (
          <div className="flex h-32 w-full flex-col items-center justify-center" style={{ background: "#fbf6ea" }}>
            <p className="font-serif text-lg text-[#3a1420] italic">Sent. Thank you.</p>
            <button
              type="button"
              onClick={() => {
                setMessage("");
                setStatus("typing");
              }}
              className="font-caption mt-3 text-[10px] tracking-widest text-[#590d2a] uppercase underline underline-offset-4"
            >
              New sheet
            </button>
          </div>
        ) : (
          <motion.div
            className="w-full px-4 pt-4 pb-2"
            style={{ background: "#fbf6ea" }}
            animate={status === "sending" ? { y: -220, opacity: 0 } : { y: 0, opacity: 1 }}
            transition={{ duration: reduce ? 0 : 0.65, ease: "easeIn" }}
          >
            <textarea
              ref={paper}
              value={message}
              maxLength={2000}
              onChange={(e) => type(e.target.value)}
              aria-label="Your message to Emily"
              placeholder="Dear Emily,"
              className="block w-full resize-none border-none bg-transparent font-mono text-sm leading-6 text-[#2a1a1d] caret-[#590d2a] outline-none focus-visible:!outline-none focus-visible:!ring-0 focus-visible:!shadow-none placeholder:text-[#2a1a1d]/40"
            />
          </motion.div>
        )}
      </div>

      {/* Carriage */}
      <motion.svg viewBox="0 0 560 44" className="relative z-20 -mt-1 block w-full" animate={{ x: shift }} transition={{ type: "spring", stiffness: 420, damping: 30 }} aria-hidden>
        <rect x="70" y="10" width="420" height="24" rx="12" fill={METAL} />
        <rect x="90" y="15" width="380" height="3" fill="#4a4446" />
        <rect x="52" y="6" width="22" height="32" rx="6" fill={BRASS} />
        <rect x="486" y="6" width="22" height="32" rx="6" fill={BRASS} />
        <path d="M52 16L20 6" stroke={BRASS} strokeWidth="6" strokeLinecap="round" />
      </motion.svg>

      {/* Machine */}
      <svg viewBox="0 0 560 220" className="relative -mt-2 block w-full" aria-hidden>
        <path d="M92 0h376l34 52H58z" fill={BODY_DARK} />
        <path d="M58 40h444l34 162q2 14-14 14H38q-16 0-14-14z" fill={BODY} />
        <path d="M200 8h160l14 24H186z" fill={METAL} />
        <text x="280" y="58" textAnchor="middle" fill={BRASS} fontSize="13" letterSpacing="6" fontFamily="serif">EMILY</text>
        {ROWS.map((row, r) =>
          row.split("").map((k, i) => {
            const x = 280 - ((row.length - 1) * 40) / 2 + i * 40;
            const y = 82 + r * 31;
            const down = pressed === k;
            return (
              <g key={k} transform={`translate(${x} ${y + (down ? 4 : 0)})`}>
                <circle r="14" fill={METAL} />
                <circle r="11.5" fill={down ? BRASS : CREAM} />
                <text y="4" textAnchor="middle" fontSize="11" fill={METAL} fontFamily="monospace">{k}</text>
              </g>
            );
          })
        )}
        <rect x="170" y={pressed === "space" ? 203 : 199} width="220" height="12" rx="6" fill={CREAM} />
      </svg>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
        <input
          value={name}
          maxLength={100}
          onChange={(e) => setName(e.target.value)}
          placeholder="from: (your name)"
          aria-label="Your name"
          className="min-w-0 flex-1 border-b bg-transparent py-1 font-mono text-xs text-[#f1e7d0] outline-none placeholder:text-[#f1e7d0]/60"
          style={{ borderColor: BRASS }}
        />
        <span className="rounded-sm px-2 py-1 font-mono text-xs tracking-[0.3em]" style={{ background: METAL, color: CREAM }} aria-label={`${message.length} characters`}>
          {count}
        </span>
        <button type="button" onClick={() => setSound((s) => !s)} aria-pressed={sound} className="font-caption text-[10px] tracking-widest uppercase" style={{ color: CREAM }}>
          {sound ? "Sound on" : "Sound off"}
        </button>
        <button
          type="button"
          onClick={send}
          disabled={status !== "typing" || !message.trim()}
          className="font-caption rounded-full px-5 py-2 text-[10px] tracking-widest uppercase transition-transform hover:scale-105 disabled:opacity-40"
          style={{ background: BRASS, color: METAL }}
        >
          Send note
        </button>
      </div>
    </div>
  );
}

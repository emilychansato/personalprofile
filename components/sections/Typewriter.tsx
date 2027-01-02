"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useToast } from "@/components/ui/Toast";

// A typewriter contact box, layered from photographic parts so each can move:
// the paper, the roller (carriage) and the machine, on one flat colour.
const LINE = 34; // rough characters per line, drives the carriage
const CREAM = "#f1e7d0";
const METAL = "#1d1a1b";
const BRASS = "#c9a25a";
const ART = "/typewriter";

// Key centres on body.webp (1200 x 741), so each key can dip when typed.
const W = 1200;
const H = 741;
const KEY = 68;
const KEY_ROWS: [string, number, number[]][] = [
  ["QWERTYUIOP", 263, [149, 239, 329, 419, 509, 601, 691, 782, 872, 962]],
  ["ASDFGHJKL", 343, [188, 279, 370, 462, 553, 645, 740, 834, 928]],
  ["ZXCVBNM.", 417, [229, 325, 420, 512, 609, 708, 807, 889]],
];

const faceOf = (cx: number, cy: number) => ({
  left: `${((cx - KEY / 2) / W) * 100}%`,
  top: `${((cy - KEY / 2) / H) * 100}%`,
  width: `${(KEY / W) * 100}%`,
  backgroundImage: `url(${ART}/body.webp)`,
  backgroundSize: `${(W / KEY) * 100}% auto`,
  backgroundPosition: `${((cx - KEY / 2) / (W - KEY)) * 100}% ${((cy - KEY / 2) / (H - KEY)) * 100}%`,
});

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
    setPressed(ch === " " ? "space" : /[a-z]/i.test(ch) ? ch.toUpperCase() : ch ? "." : null);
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
    <div className="w-full max-w-2xl overflow-hidden rounded-lg pb-5 shadow-premium" style={{ background: "#1c1013" }}>
      {/* Paper, fed into the carriage */}
      <div className="relative z-10 mx-auto flex min-h-[170px] w-[52%] items-end pt-8">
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

      {/* Roller */}
      <motion.div className="relative z-20 mx-auto -mt-[9%] w-[78%]" animate={{ x: shift }} transition={{ type: "spring", stiffness: 420, damping: 30 }} aria-hidden>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`${ART}/roller.webp`} alt="" width={1400} height={371} className="block h-auto w-full" />
      </motion.div>

      {/* Machine */}
      <div className="relative z-10 mx-auto -mt-[9%] w-[70%]" aria-hidden>
        {/* Soft shadow the machine sits on */}
        <span className="absolute inset-x-[3%] bottom-0 h-[8%] rounded-[50%]" style={{ boxShadow: "0 14px 22px 6px rgba(0,0,0,0.65)" }} />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`${ART}/body.webp`} alt="" width={W} height={H} className="relative block h-auto w-full" />
        {KEY_ROWS.flatMap(([letters, cy, xs]) =>
          letters.split("").map((k, i) => {
            if (pressed !== k) return null;
            return (
              <span key={k}>
                <span className="absolute aspect-square rounded-full" style={{ left: faceOf(xs[i], cy).left, top: faceOf(xs[i], cy).top, width: faceOf(xs[i], cy).width, background: "#140508" }} />
                <span className="absolute aspect-square translate-y-[10%] rounded-full brightness-90" style={faceOf(xs[i], cy)} />
              </span>
            );
          })
        )}
        {pressed === "space" && <span className="absolute top-[65%] left-[17%] h-[10%] w-[58%] bg-black/30" />}
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 px-4">
        <input
          value={name}
          maxLength={100}
          onChange={(e) => setName(e.target.value)}
          placeholder="from: (your name)"
          aria-label="Your name"
          className="w-full min-w-0 border-b bg-transparent py-1 sm:w-auto sm:flex-1 font-mono text-xs text-[#f1e7d0] outline-none placeholder:text-[#f1e7d0]/60"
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

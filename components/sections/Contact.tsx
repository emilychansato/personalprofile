"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { socialLinks, socialPreviews } from "@/data/social";
import { Reveal } from "@/public/animations/Reveal";
import { useToast } from "@/components/ui/Toast";
import { TextMorph } from "@/components/ui/TextMorph";
import { LinkPreview } from "@/components/ui/LinkPreview";
import { Typewriter } from "@/components/sections/Typewriter";

function FormalFallback({ open }: { open: boolean }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const { showToast } = useToast();
  // Was firing on the "prefer email? →" reveal click -- moved to actually
  // sending the form, same moment Typewriter plays its own sound.
  const sendAudioRef = useRef<HTMLAudioElement>(null);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, subject, message, source: "email" }),
      });
      if (!res.ok) throw new Error("Failed to send");
      sendAudioRef.current?.play().catch(() => {});
      setSent(true);
    } catch {
      showToast("Couldn't send that, try again?");
    } finally {
      setSending(false);
    }
  };

  return (
    <>
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.3 }}
          className="w-full max-w-sm overflow-hidden"
        >
          <form onSubmit={submit} className="mt-5 border-t border-border-subtle pt-5 text-left">
            {sent ? (
              <p className="font-caption text-xs text-primary">Sent, thank you.</p>
            ) : (
              <>
                <label className="font-caption mb-3 block text-[9px] tracking-widest text-foreground-subtle uppercase">
                  Your name
                  <input
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="mt-1 block w-full border-b border-border-strong bg-transparent py-1 font-serif text-sm text-foreground normal-case focus:border-primary focus:outline-none"
                  />
                </label>
                <label className="font-caption mb-3 block text-[9px] tracking-widest text-foreground-subtle uppercase">
                  Your email
                  <input
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="mt-1 block w-full border-b border-border-strong bg-transparent py-1 font-serif text-sm text-foreground normal-case focus:border-primary focus:outline-none"
                  />
                </label>
                <label className="font-caption mb-3 block text-[9px] tracking-widest text-foreground-subtle uppercase">
                  Subject
                  <input
                    required
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="mt-1 block w-full border-b border-border-strong bg-transparent py-1 font-serif text-sm text-foreground normal-case focus:border-primary focus:outline-none"
                  />
                </label>
                <label className="font-caption mb-4 block text-[9px] tracking-widest text-foreground-subtle uppercase">
                  Message
                  <textarea
                    required
                    rows={2}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="mt-1 block w-full resize-none border-b border-border-strong bg-transparent py-1 font-serif text-sm text-foreground normal-case focus:border-primary focus:outline-none"
                  />
                </label>
                <button
                  type="submit"
                  disabled={sending}
                  className="font-caption bg-foreground px-4 py-2 text-[10px] tracking-widest text-background uppercase transition-opacity hover:opacity-80 disabled:opacity-50"
                >
                  {sending ? "Sending…" : "Send message"}
                </button>
              </>
            )}
          </form>
        </motion.div>
      )}
    </AnimatePresence>
    <audio ref={sendAudioRef} src="/audio/prefer%20email.mp3" preload="auto" className="hidden" />
    </>
  );
}

export function Contact() {
  const [showFormal, setShowFormal] = useState(false);
  // Bumped on a bfcache restore (see the pageshow effect below) so
  // Typewriter remounts fresh -- a plain reload already resets React
  // state on its own, but the browser's back/forward cache can restore the
  // whole page, DOM and JS state included, exactly as it looked when the
  // user navigated away. This gives the typewriter a fresh sheet.
  const [resetKey, setResetKey] = useState(0);

  useEffect(() => {
    const onPageShow = (e: PageTransitionEvent) => {
      if (e.persisted) {
        setShowFormal(false);
        setResetKey((k) => k + 1);
      }
    };
    window.addEventListener("pageshow", onPageShow);
    return () => window.removeEventListener("pageshow", onPageShow);
  }, []);

  return (
    <section id="contact" className="pt-20 pb-32 sm:pt-28 sm:pb-48">
      <div className="mx-auto max-w-2xl px-6 text-center sm:px-8">
        <Reveal>
          <p className="font-serif flex h-12 items-center justify-center text-4xl leading-tight text-foreground italic sm:h-16 sm:text-5xl">
            <TextMorph words={["Say hey.", "Say hi.", "Let's talk."]} />
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-10 flex flex-col items-center">
            <Typewriter key={resetKey} />
            <button
              type="button"
              onClick={() => setShowFormal((v) => !v)}
              className="font-caption mt-6 text-[10px] tracking-widest text-foreground-subtle uppercase underline decoration-1 underline-offset-4 transition-colors hover:text-primary"
            >
              prefer email? →
            </button>
            <FormalFallback open={showFormal} />
          </div>
        </Reveal>

        <Reveal delay={0.18}>
          <div className="mt-14 flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
            {socialLinks.map((link) =>
              socialPreviews[link.label] ? (
                <LinkPreview
                  key={link.label}
                  title={link.label}
                  href={link.href}
                  imageSrc={socialPreviews[link.label].src}
                  imageAlt={socialPreviews[link.label].alt}
                  className="font-caption text-xs tracking-widest text-foreground-muted uppercase transition-colors hover:text-primary"
                />
              ) : (
                <a
                  key={link.label}
                  href={link.href}
                  className="font-caption text-xs tracking-widest text-foreground-muted uppercase transition-colors hover:text-primary"
                >
                  {link.label}
                </a>
              )
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

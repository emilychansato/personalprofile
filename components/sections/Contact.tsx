"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { socialLinks } from "@/data/social";
import { Reveal } from "@/public/animations/Reveal";
import { useToast } from "@/components/ui/Toast";
import { TextMorph } from "@/components/ui/TextMorph";
import { LinkPreview } from "@/components/ui/LinkPreview";

// The "Combo" from the contact brainstorm: a casual chat-bubble composer
// as the primary path ("shoot me a text" -> type -> send, no name/email
// required), with a quiet "prefer email?" link underneath that reveals a
// plain Name/Email/Message form for anyone who wants that register instead.
// Both post to /api/contact -- see that route for the (currently
// unconfigured) email-provider note.
type BubblePhase = "idle" | "open" | "sending" | "sent";

function TextBubbleComposer() {
  const [phase, setPhase] = useState<BubblePhase>("idle");
  const [message, setMessage] = useState("");
  const [name, setName] = useState("");
  const { showToast } = useToast();
  const sendAudioRef = useRef<HTMLAudioElement>(null);

  const send = async () => {
    if (!message.trim()) return;
    setPhase("sending");
    // Playing this right on tap instead of after the fetch resolves --
    // waiting on the network round-trip first made the sound noticeably lag
    // behind the tap itself. A real text app's send sound isn't gated on
    // server confirmation either; it's an immediate response to the action.
    sendAudioRef.current?.play().catch(() => {});
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message, name: name.trim() || undefined, source: "text" }),
      });
      if (!res.ok) throw new Error("Failed to send");
      setTimeout(() => setPhase("sent"), 450);
    } catch {
      showToast("Couldn't send that, try again?");
      setPhase("open");
    }
  };

  return (
    <div className="flex flex-col items-center">
      <AnimatePresence mode="wait">
        {phase === "idle" && (
          <motion.button
            key="trigger"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPhase("open")}
            className="border-2 border-primary bg-surface px-7 py-3.5 text-lg font-medium text-foreground italic shadow-[3px_3px_0_0_var(--primary)] transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[5px_5px_0_0_var(--primary)]"
          >
            shoot me a text
          </motion.button>
        )}

        {(phase === "open" || phase === "sending") && (
          <motion.div
            key="bubble"
            initial={{ opacity: 0, scale: 0.85, y: 8 }}
            animate={
              phase === "sending"
                ? { opacity: 0, y: -40, transition: { duration: 0.5, ease: "easeIn" } }
                : { opacity: 1, scale: 1, y: 0 }
            }
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.34, 1.56, 0.64, 1] }}
            className="w-full max-w-sm rounded-[20px] rounded-bl-[4px] bg-background-alt p-4 shadow-premium"
          >
            <textarea
              autoFocus
              rows={2}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="hey emily..."
              className="w-full resize-none border-none bg-transparent font-serif text-xl text-foreground outline-none placeholder:text-foreground-subtle placeholder:italic"
            />
            <div className="mt-2 flex items-center justify-between gap-3 border-t border-border-subtle pt-2">
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="who's this? (leave ur #)"
                className="font-caption min-w-0 flex-1 border-none bg-transparent text-[10px] tracking-wide text-foreground-subtle normal-case outline-none placeholder:text-foreground-subtle/70"
              />
              <button
                type="button"
                aria-label="Send"
                onClick={send}
                disabled={phase === "sending"}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground transition-transform hover:scale-110 active:scale-90"
              >
                ↑
              </button>
            </div>
          </motion.div>
        )}

        {phase === "sent" && (
          <motion.p
            key="sent"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="font-caption text-xs text-primary"
          >
            sent →
          </motion.p>
        )}
      </AnimatePresence>
      {/* Hidden, no visible player -- same click-to-play-a-real-<audio>
          pattern already used for Miffy's song in ArchivalFragments.
          Filename has spaces, so the src needs them percent-encoded. */}
      <audio ref={sendAudioRef} src="/audio/shoot%20me%20a%20text.mp3" preload="auto" className="hidden" />
    </div>
  );
}

function FormalFallback({ open }: { open: boolean }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const { showToast } = useToast();
  // Was firing on the "prefer email? →" reveal click -- moved to actually
  // sending the form, same moment TextBubbleComposer plays its own sound.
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
  // TextBubbleComposer remounts fresh -- a plain reload already resets React
  // state on its own, but the browser's back/forward cache can restore the
  // whole page, DOM and JS state included, exactly as it looked when the
  // user navigated away (mid-conversation, bubble still open). This forces
  // the composer back to its "shoot me a text" resting state either way.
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
            <TextBubbleComposer key={resetKey} />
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
              link.label === "LinkedIn" || link.label === "Instagram" ? (
                <LinkPreview
                  key={link.label}
                  title={link.label}
                  href={link.href}
                  // LinkedIn has no real preview here -- its profile page is
                  // a hard signup wall for anyone not logged in, no way to
                  // screenshot around that without her actual credentials,
                  // so it falls back to the "Preview pending" placeholder.
                  // Instagram's is a real screenshot of her actual profile.
                  imageSrc={link.label === "Instagram" ? "/social/instagram-preview.jpg" : undefined}
                  imageAlt={link.label === "Instagram" ? "em.kchan on Instagram" : undefined}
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

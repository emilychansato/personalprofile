"use client";

import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { getWorld, momentsPreview } from "@/data/worlds";
import { cn } from "@/lib/utils";

type SubmitStatus = "idle" | "checking" | "error" | "success";

// Length only, never the code itself -- safe to expose publicly, and keeps
// the input's underscore count matching the real passcode length instead of
// a fixed guess if SITE_UNLOCK_CODE (server-only) ever changes.
const CODE_LENGTH = Number(process.env.NEXT_PUBLIC_UNLOCK_CODE_LENGTH) || 6;
const CODE_PLACEHOLDER = "＿".repeat(CODE_LENGTH);

// "File No." names whatever the visitor is actually trying to unlock -- the
// specific world's own archive number when there is one, or a general label
// when the lock icon itself was clicked with no specific destination.
function fileLabelFor(target: string | null): string {
  if (!target) return "All Volumes";
  if (target === "/moments") return `EC-${momentsPreview.number}-MOMENTS`;
  const slug = target.replace(/^\/worlds\//, "");
  const world = getWorld(slug);
  return world ? `EC-${world.number}-${world.label.toUpperCase()}` : "All Volumes";
}

interface UnlockContextValue {
  isUnlocked: boolean;
  requestUnlock: (targetHref?: string) => void;
  lockGate: () => Promise<void>;
}

const UnlockContext = createContext<UnlockContextValue | null>(null);

export function useUnlockGate() {
  const ctx = useContext(UnlockContext);
  if (!ctx) throw new Error("useUnlockGate must be used within UnlockProvider");
  return ctx;
}

const EXPO_OUT = [0.16, 1, 0.3, 1] as const;

export function UnlockProvider({
  initialUnlocked,
  children,
}: {
  initialUnlocked: boolean;
  children: React.ReactNode;
}) {
  const router = useRouter();
  const [isUnlocked, setIsUnlocked] = useState(initialUnlocked);
  const [modalOpen, setModalOpen] = useState(false);
  const [pendingTarget, setPendingTarget] = useState<string | null>(null);
  const [reason, setReason] = useState<"trigger" | "redirect" | null>(null);
  const [code, setCode] = useState("");
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const autoOpenedRef = useRef(false);

  const requestUnlock = useCallback((targetHref?: string) => {
    setPendingTarget(targetHref ?? null);
    setReason("trigger");
    setCode("");
    setStatus("idle");
    setError(null);
    setModalOpen(true);
  }, []);

  const lockGate = useCallback(async () => {
    try {
      await fetch("/api/unlock", { method: "DELETE" });
    } catch {
      // Soft passcode gate, not real auth — proceed with the client-side
      // lock even if the network request failed; the stale cookie will
      // simply expire on its own (see TOKEN_MAX_AGE_SECONDS).
    }
    setIsUnlocked(false);
    window.location.assign("/");
  }, []);

  // Fallback path: a direct/bookmarked visit to a gated URL still goes through
  // proxy.ts, which bounces here with ?locked=1&redirect=<path>. Plain
  // window.location parsing (not useSearchParams) so this component never
  // needs a Suspense boundary.
  useEffect(() => {
    if (autoOpenedRef.current || isUnlocked) return;
    const params = new URLSearchParams(window.location.search);
    if (params.get("locked") === "1") {
      autoOpenedRef.current = true;
      const redirect = params.get("redirect") ?? undefined;
      // window.location is the external system here — it isn't derivable from
      // props or existing state, and can only be read after mount (see the
      // comment above on why useSearchParams isn't used instead). This is the
      // "read an external system on mount" case the lint rule is meant to allow.
      /* eslint-disable react-hooks/set-state-in-effect */
      setPendingTarget(redirect ?? null);
      setReason("redirect");
      setModalOpen(true);
      /* eslint-enable react-hooks/set-state-in-effect */
      window.history.replaceState(null, "", window.location.pathname);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (modalOpen) {
      const t = setTimeout(() => inputRef.current?.focus(), 350);
      return () => clearTimeout(t);
    }
  }, [modalOpen]);

  function closeModal() {
    setModalOpen(false);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!code.trim()) return;
    setStatus("checking");
    setError(null);

    const response = await fetch("/api/unlock", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ code }),
    });

    if (response.ok) {
      setStatus("success");
      setIsUnlocked(true);
      const target = pendingTarget;
      setTimeout(() => {
        setModalOpen(false);
        if (target) {
          // A hard navigation, not router.push — Next's client router may have
          // prefetched this route before the cookie existed and would replay
          // that stale (redirected) response otherwise.
          window.location.assign(target);
        } else {
          router.refresh();
        }
      }, 1900);
    } else {
      const data = await response.json().catch(() => ({}));
      setStatus("error");
      setError(data.error ?? "Incorrect code");
    }
  }

  return (
    <UnlockContext.Provider value={{ isUnlocked, requestUnlock, lockGate }}>
      {children}

      <AnimatePresence>
        {modalOpen && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-6 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            onClick={(e) => e.target === e.currentTarget && closeModal()}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="unlock-title"
              className="relative w-full max-w-sm border border-border-strong bg-[#fffdf6] p-8 text-[#2a2320] shadow-premium dark:bg-[#241c1d] dark:text-foreground"
              initial={{ opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.35, ease: EXPO_OUT }}
            >
              {/* Library checkout card treatment — a physical archive object
                  (call number, status row, a "stamp & enter" action) instead
                  of a generic centered modal, matching the folder/manila
                  language used everywhere else on the site. */}
              <div className="pointer-events-none absolute inset-2 border border-dashed border-border-strong/60" />

              <button
                onClick={closeModal}
                aria-label="Close"
                className="absolute right-4 top-4 text-foreground-subtle transition-colors hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="relative border-b-2 border-[#2a2320] pb-3 text-center dark:border-border-strong">
                <span className="font-caption text-[9px] uppercase tracking-[0.3em] text-foreground-subtle">
                  Emily Chan-Sato — Personal Archive
                </span>
                <h3 id="unlock-title" className="font-serif mt-1 text-2xl italic">
                  {status === "success" ? "Welcome." : "Restricted Volume"}
                </h3>
              </div>

              {status !== "success" ? (
                <>
                  <dl className="font-caption relative mt-4 space-y-1.5 text-[11px] text-foreground-subtle">
                    <div className="flex justify-between border-b border-dotted border-border-strong pb-1.5">
                      <dt>File No.</dt>
                      <dd>{fileLabelFor(pendingTarget)}</dd>
                    </div>
                    <div className="flex justify-between border-b border-dotted border-border-strong pb-1.5">
                      <dt>Status</dt>
                      <dd>{reason === "redirect" ? "Sealed — code required" : "Awaiting code"}</dd>
                    </div>
                  </dl>

                  <form onSubmit={handleSubmit} className="relative mt-6">
                    <div
                      className={cn(
                        "flex items-baseline gap-2 border-b pb-1",
                        status === "error" ? "border-red-400" : "border-[#2a2320] dark:border-border-strong"
                      )}
                    >
                      <span className="font-caption text-[10px] whitespace-nowrap text-foreground-subtle">Code</span>
                      <input
                        ref={inputRef}
                        type="text"
                        value={code}
                        onChange={(e) => setCode(e.target.value)}
                        autoComplete="off"
                        spellCheck={false}
                        placeholder={CODE_PLACEHOLDER}
                        className="font-mono w-full bg-transparent text-lg tracking-[0.3em] outline-none placeholder:text-foreground-subtle/50"
                      />
                    </div>
                    <AnimatePresence>
                      {error && (
                        <motion.p
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          className="mt-2 text-xs text-red-500"
                        >
                          {error}
                        </motion.p>
                      )}
                    </AnimatePresence>
                    <button
                      type="submit"
                      disabled={status === "checking"}
                      className="font-caption mt-6 w-full border border-primary py-2.5 text-[11px] tracking-[0.2em] text-primary uppercase transition-colors hover:bg-primary hover:text-primary-foreground disabled:opacity-60"
                    >
                      {status === "checking" ? "Stamping…" : "Stamp & enter"}
                    </button>
                  </form>
                </>
              ) : (
                <p className="relative mt-4 text-center text-sm text-foreground-muted">
                  The archive is open on this device.
                </p>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </UnlockContext.Provider>
  );
}

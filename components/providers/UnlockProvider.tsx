"use client";

import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";

type SubmitStatus = "idle" | "checking" | "error" | "success";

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
      }, 1100);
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
              className="relative w-full max-w-sm bg-background-elevated p-9 text-center shadow-premium"
              initial={{ opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.35, ease: EXPO_OUT }}
            >
              <button
                onClick={closeModal}
                aria-label="Close"
                className="absolute right-4 top-4 text-foreground-subtle transition-colors hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>

              <h3 id="unlock-title" className="font-serif text-2xl italic text-foreground">
                {status === "success" ? "Welcome." : "The code, please."}
              </h3>
              <p className="mt-2 text-sm text-foreground-muted">
                {status === "success"
                  ? "The archive is open on this device."
                  : reason === "redirect"
                    ? "That part of the site needs a code to open."
                    : "This part of the site isn't public. If you have the code, it's yours."}
              </p>

              {status !== "success" && (
                <form onSubmit={handleSubmit} className="mt-7">
                  <input
                    ref={inputRef}
                    type="text"
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    autoComplete="off"
                    spellCheck={false}
                    placeholder="• • • • • •"
                    className={cn(
                      "font-serif w-full border-b bg-transparent py-2 text-center text-lg uppercase tracking-[0.24em] text-foreground outline-none transition-colors placeholder:text-foreground-subtle/50",
                      status === "error" ? "border-red-400" : "border-border-strong focus:border-primary"
                    )}
                  />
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
                    className="mt-6 w-full bg-primary py-3 text-xs font-semibold uppercase tracking-widest text-primary-foreground transition-opacity disabled:opacity-60"
                  >
                    {status === "checking" ? "Checking…" : "Unlock"}
                  </button>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </UnlockContext.Provider>
  );
}

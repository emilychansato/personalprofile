"use client";

import { AnimatePresence, motion, useScroll, useMotionValueEvent } from "framer-motion";
import { Menu, Moon, Sun, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import { worlds, momentsPreview } from "@/data/worlds";
import { profile } from "@/data/profile";
import { useTheme } from "@/components/theme/ThemeProvider";
import { CommandPalette } from "@/components/ui/CommandPalette";
import { useProximityList } from "@/hooks/useProximityList";
import { useUnlockGate } from "@/components/providers/UnlockProvider";
import { isWorldLocked } from "@/lib/access";
import { cn } from "@/lib/utils";
import styles from "./Navbar.module.css";

interface RailItemData {
  slug: string;
  number: string;
  label: string;
  status: "published" | "draft";
}

// The landing page's own rail entry — separate from "My Worlds" below it,
// since the homepage introduction isn't one of the six life "worlds".
const prologueItem: RailItemData = { slug: "prologue", number: "00", label: "Home", status: "published" };

function worldHref(slug: string) {
  if (slug === "prologue") return "/";
  return slug === "moments" ? "/moments" : `/worlds/${slug}`;
}

function ThemeAndPaletteControls() {
  const { theme, toggleTheme } = useTheme();
  return (
    <>
      <CommandPalette />
      <button
        onClick={toggleTheme}
        aria-label="Toggle theme"
        className="flex h-9 w-9 shrink-0 items-center justify-center text-foreground-muted transition-colors hover:text-foreground"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={theme}
            initial={{ rotate: -90, opacity: 0 }}
            animate={{ rotate: 0, opacity: 1 }}
            exit={{ rotate: 90, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="flex"
          >
            {theme === "dark" ? (
              <Sun className="h-4 w-4" />
            ) : (
              <motion.span
                animate={{
                  scale: [1, 1.2, 1],
                  rotate: [0, -10, 10, 0],
                  filter: [
                    "drop-shadow(0 0 0px rgba(111,15,40,0))",
                    "drop-shadow(0 0 6px rgba(111,15,40,0.8))",
                    "drop-shadow(0 0 0px rgba(111,15,40,0))",
                  ],
                }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                className="flex"
              >
                <Moon className="h-4 w-4" />
              </motion.span>
            )}
          </motion.span>
        </AnimatePresence>
      </button>
    </>
  );
}

function RailLink({
  item,
  isActive,
  itemRef,
  isCurrentWorldPage,
  pageProgress,
}: {
  item: RailItemData;
  isActive: boolean;
  itemRef: (el: HTMLElement | null) => void;
  isCurrentWorldPage?: boolean;
  pageProgress?: import("framer-motion").MotionValue<number>;
}) {
  const isDraft = item.status === "draft";
  const { isUnlocked, requestUnlock } = useUnlockGate();
  const href = worldHref(item.slug);
  const locked = isWorldLocked(item.slug) && !isUnlocked;

  const railBaseVar = { "--rail-base": isActive ? "var(--primary)" : "var(--foreground)" } as React.CSSProperties;

  const content = (
    <>
      <span className="font-caption w-6 shrink-0 text-[10px] text-primary">{item.number}</span>
      <span
        className={cn(
          "font-serif text-lg tracking-tight uppercase transition-all",
          isActive ? "text-primary italic" : "text-foreground",
          styles.railLabel
        )}
      >
        {item.label}
      </span>
      {isDraft && <span className="font-caption text-[9px] text-foreground-subtle">Soon</span>}
    </>
  );

  return (
    <Link
      ref={itemRef}
      href={href}
      // This rail sits in view on every single page, permanently -- with
      // default prefetching, that meant every world's route bundle
      // (Work's money-rain animation included) was being fetched in the
      // background on every page load, homepage included, whether or not
      // anyone ever clicked through. Prefetch stays off here; a real
      // navigation click still loads the target page normally, just
      // without the eager background fetch beforehand.
      prefetch={false}
      onClick={(e) => {
        if (locked) {
          e.preventDefault();
          requestUnlock(href);
        }
      }}
      style={railBaseVar}
      className={cn(
        "group relative flex items-baseline gap-2 transition-all",
        isDraft ? "opacity-50 hover:opacity-80" : "hover:translate-x-1",
        styles.railItem
      )}
    >
      {/* Ref.30 — thin chapter-progress marker next to the active World's
          rail item, tracking scroll position within that World page (same
          progress-line concept already used above Karate's stat tiles). Not
          a redesign of the rest of the rail -- just this one marker. */}
      {isActive && isCurrentWorldPage && pageProgress && (
        <span className="absolute top-0 -left-4 h-full w-px bg-border-subtle" aria-hidden>
          <motion.span className="absolute top-0 left-0 w-full origin-top bg-primary" style={{ scaleY: pageProgress, height: "100%" }} />
        </span>
      )}
      {content}
    </Link>
  );
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  // Ref.06 — direction, not just position: hides the mobile header on
  // scroll-down and reveals it again on scroll-up, instead of only toggling
  // its background/border at the old 40px threshold.
  const [hidden, setHidden] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollY, scrollYProgress } = useScroll();
  const lastScrollY = useRef(0);
  const pathname = usePathname();
  const isWorldPage = pathname.startsWith("/worlds/");
  const { isUnlocked, requestUnlock } = useUnlockGate();
  const { containerRef: railRef, itemRef: railItemRef, handlePointerMove, handlePointerLeave } = useProximityList({
    proximityRadius: 70,
    falloff: "smooth",
    smoothing: 100,
  });

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 40);
    const delta = latest - lastScrollY.current;
    // Ignore tiny jitters (rubber-banding, mobile momentum scroll) so the
    // header doesn't flicker; only react to a real scroll-direction change.
    if (Math.abs(delta) > 6) {
      setHidden(latest > 80 && delta > 0);
      lastScrollY.current = latest;
    }
  });

  return (
    <>
      {/* Editorial rail — the primary navigation on desktop. */}
      <aside className="fixed top-0 left-0 z-90 hidden h-full w-64 flex-col border-r border-border-subtle bg-background py-10 lg:flex">
        <Link href="/" className="px-8">
          <span className="font-serif block text-xl text-foreground italic">{profile.name}</span>
          <span className="font-caption mt-1 block text-[10px] text-foreground-subtle">Volume I</span>
        </Link>

        <nav
          ref={railRef as React.RefObject<HTMLElement>}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          className="mt-14 flex-1 space-y-8 px-8"
        >
          <RailLink item={prologueItem} isActive={pathname === "/"} itemRef={railItemRef(0)} />

          <div>
            <span className="font-caption mb-4 block text-[10px] text-foreground-subtle">My Worlds</span>
            <div className="space-y-5">
              {worlds.map((item, index) => (
                <RailLink
                  key={item.slug}
                  item={item}
                  isActive={pathname === worldHref(item.slug)}
                  itemRef={railItemRef(index + 1)}
                  isCurrentWorldPage={isWorldPage}
                  pageProgress={scrollYProgress}
                />
              ))}
            </div>
          </div>

          <RailLink item={momentsPreview} isActive={false} itemRef={railItemRef(worlds.length + 1)} />
        </nav>

        <div className="space-y-5 px-8">
          <Link
            href="/#contact"
            className="block w-full rounded-sm bg-primary py-2.5 text-center text-[11px] font-medium tracking-widest text-primary-foreground uppercase transition-colors hover:bg-foreground"
          >
            Connect
          </Link>
          <div className="flex items-center gap-1">
            <ThemeAndPaletteControls />
          </div>
        </div>
      </aside>

      {/* Compact top bar — mobile / tablet only. Hides on scroll-down, reveals
          on scroll-up (Ref.06) -- desktop rail above is untouched. */}
      <motion.header
        animate={{ y: hidden && !mobileOpen ? "-100%" : "0%" }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        className={cn(
          "fixed inset-x-0 top-0 z-90 border-b transition-colors duration-500 lg:hidden",
          scrolled ? "border-border-subtle bg-background/95" : "border-transparent bg-transparent"
        )}
      >
        <nav className="flex h-16 items-center justify-between px-6 sm:px-8">
          <Link href="/" className="font-serif shrink-0 text-lg text-foreground italic">
            {profile.name}
          </Link>

          <div className="flex items-center gap-1">
            <ThemeAndPaletteControls />
            <button
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle menu"
              aria-expanded={mobileOpen}
              className="flex h-9 w-9 items-center justify-center text-foreground transition-colors"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-80 flex flex-col bg-background pt-28 lg:hidden"
          >
            <ul className="flex flex-1 flex-col justify-center gap-1 px-8 pb-24">
              {[{ slug: "", number: "00", label: "Home", status: "published" as const }].map((item, index) => {
                const href = "/";
                const isActive = pathname === href;
                return (
                  <motion.li
                    key="home"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.04, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                    className="border-b border-border-subtle py-3"
                  >
                    <Link
                      href={href}
                      onClick={() => setMobileOpen(false)}
                      className={cn(
                        "font-serif block text-3xl italic transition-colors",
                        isActive ? "text-primary" : "text-foreground"
                      )}
                    >
                      {item.label}
                    </Link>
                  </motion.li>
                );
              })}

              <motion.li
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.04, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="pt-5"
              >
                <span className="font-caption block text-[10px] text-foreground-subtle">My Worlds</span>
              </motion.li>

              {worlds.map((item, index) => {
                const href = worldHref(item.slug);
                const isActive = pathname === href;
                const isDraft = item.status === "draft";
                return (
                  <motion.li
                    key={item.slug}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: (index + 2) * 0.04, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                    className="border-b border-border-subtle py-3"
                  >
                    {isDraft ? (
                      <span className="font-serif block text-3xl text-foreground italic opacity-40">
                        {item.label}
                        <span className="font-caption ml-3 text-xs not-italic text-foreground-subtle">Soon</span>
                      </span>
                    ) : (
                      <Link
                        href={href}
                        prefetch={false}
                        onClick={(e) => {
                          setMobileOpen(false);
                          if (isWorldLocked(item.slug) && !isUnlocked) {
                            e.preventDefault();
                            requestUnlock(href);
                          }
                        }}
                        className={cn(
                          "font-serif block text-3xl italic transition-colors",
                          isActive ? "text-primary" : "text-foreground"
                        )}
                      >
                        {item.label}
                      </Link>
                    )}
                  </motion.li>
                );
              })}

              {[momentsPreview].map((item, index) => {
                const href = worldHref(item.slug);
                const isActive = pathname === href;
                return (
                  <motion.li
                    key={item.slug}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: (worlds.length + 2 + index) * 0.04,
                      duration: 0.4,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="border-b border-border-subtle py-3"
                  >
                    {/* No unlock gate on Moments -- always navigates directly. */}
                    <Link
                      href={href}
                      onClick={() => setMobileOpen(false)}
                      className={cn(
                        "font-serif block text-3xl italic transition-colors",
                        isActive ? "text-primary" : "text-foreground"
                      )}
                    >
                      {item.label}
                    </Link>
                  </motion.li>
                );
              })}
              <motion.li
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: (worlds.length + 3) * 0.04, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="py-3"
              >
                <Link
                  href="/#contact"
                  onClick={() => setMobileOpen(false)}
                  className="font-serif block text-3xl text-primary italic"
                >
                  Contact
                </Link>
              </motion.li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

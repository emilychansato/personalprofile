"use client";

import { AnimatePresence, motion, useScroll, useMotionValueEvent } from "framer-motion";
import { Menu, Moon, Sun, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { worlds, momentsPreview } from "@/data/worlds";
import { profile } from "@/data/profile";
import { useTheme } from "@/components/theme/ThemeProvider";
import { CommandPalette } from "@/components/ui/CommandPalette";
import { useProximityList } from "@/hooks/useProximityList";
import { useUnlockGate } from "@/components/providers/UnlockProvider";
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
const prologueItem: RailItemData = { slug: "prologue", number: "00", label: "Prologue", status: "published" };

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
}: {
  item: RailItemData;
  isActive: boolean;
  itemRef: (el: HTMLElement | null) => void;
}) {
  const isDraft = item.status === "draft";
  const { isUnlocked, requestUnlock } = useUnlockGate();
  const href = worldHref(item.slug);
  const locked = item.slug !== "prologue" && !isUnlocked;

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
      onClick={(e) => {
        if (locked) {
          e.preventDefault();
          requestUnlock(href);
        }
      }}
      style={railBaseVar}
      className={cn(
        "group flex items-baseline gap-2 transition-all",
        isDraft ? "opacity-50 hover:opacity-80" : "hover:translate-x-1",
        styles.railItem
      )}
    >
      {content}
    </Link>
  );
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollY } = useScroll();
  const pathname = usePathname();
  const { isUnlocked, requestUnlock } = useUnlockGate();
  const { containerRef: railRef, itemRef: railItemRef, handlePointerMove, handlePointerLeave } = useProximityList({
    proximityRadius: 70,
    falloff: "smooth",
    smoothing: 100,
  });

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 40);
  });

  return (
    <>
      {/* Editorial rail — the primary navigation on desktop. */}
      <aside className="fixed top-8 left-0 z-90 hidden h-[calc(100%-2rem)] w-64 flex-col border-r border-border-subtle bg-background py-10 lg:flex">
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

      {/* Compact top bar — mobile / tablet only. */}
      <header
        className={cn(
          "fixed inset-x-0 top-8 z-90 border-b transition-colors duration-500 lg:hidden",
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
      </header>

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
                        onClick={(e) => {
                          setMobileOpen(false);
                          if (!isUnlocked) {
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
                    <Link
                      href={href}
                      onClick={(e) => {
                        setMobileOpen(false);
                        if (!isUnlocked) {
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

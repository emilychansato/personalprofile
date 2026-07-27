"use client";

import Link from "next/link";
import { Mail } from "lucide-react";
import { socialLinks } from "@/data/social";
import { worlds, momentsPreview } from "@/data/worlds";
import { profile } from "@/data/profile";
import { LinkedinIcon } from "@/components/ui/icons/LinkedinIcon";
import { BackToTopButton } from "@/components/ui/BackToTopButton";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Mail,
  Linkedin: LinkedinIcon,
};

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t-2 border-border-strong bg-background-alt lg:ml-64">
      <div className="mx-auto max-w-4xl px-6 py-16 sm:px-8">
        <span className="font-caption text-[10px] tracking-widest text-foreground-subtle uppercase opacity-60">
          Emily Chan-Sato Archives
        </span>
        {/* Curtain-reveal on hover -- a burgundy wash rises from the bottom
            behind the name, same "moment when you move through the
            archive" idea as the page-transition wipe, just as a hover
            micro-interaction instead of a route change. */}
        <Link href="/" className="group relative mt-2 inline-block overflow-hidden">
          <span
            aria-hidden
            className="absolute inset-0 origin-bottom scale-y-0 bg-primary transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:scale-y-100"
          />
          <span className="font-serif relative block px-1 text-4xl text-foreground italic transition-colors duration-300 group-hover:text-primary-foreground sm:text-5xl">
            {profile.name}
          </span>
        </Link>
        <p className="mt-3 max-w-sm text-sm text-foreground-muted">{profile.currentFocus}</p>

        <nav aria-label="Footer" className="mt-10 flex flex-wrap gap-x-6 gap-y-2 border-t border-border-subtle pt-8">
          {worlds.map((world) => (
            <Link
              key={world.slug}
              href={`/worlds/${world.slug}`}
              className="font-caption text-xs text-foreground-muted transition-colors hover:text-primary"
            >
              {world.label}
            </Link>
          ))}
          <Link
            href="/moments"
            className="font-caption text-xs text-foreground-muted transition-colors hover:text-primary"
          >
            {momentsPreview.label}
          </Link>
          <Link href="/#contact" className="font-caption text-xs text-foreground-muted transition-colors hover:text-primary">
            Contact
          </Link>
        </nav>

        <div className="mt-8 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div className="flex gap-5">
            {socialLinks.map((link) => {
              const Icon = iconMap[link.icon] ?? Mail;
              return (
                <a
                  key={link.label}
                  href={link.href}
                  aria-label={link.label}
                  className="flex items-center gap-1.5 text-sm font-medium text-foreground-muted transition-colors hover:text-primary"
                >
                  <Icon className="h-4 w-4" />
                  {link.label}
                </a>
              );
            })}
          </div>
          <BackToTopButton />
        </div>

        <p className="font-caption mt-8 border-t border-border-subtle pt-6 text-[10px] text-foreground-subtle">
          © {year} {profile.name}. All stories told with intention.
        </p>
      </div>
    </footer>
  );
}

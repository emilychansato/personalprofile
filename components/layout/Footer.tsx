"use client";

import Link from "next/link";
import { ArrowUp, Mail } from "lucide-react";
import { socialLinks } from "@/data/social";
import { worlds, momentsPreview } from "@/data/worlds";
import { profile } from "@/data/profile";
import { LinkedinIcon } from "@/components/ui/icons/LinkedinIcon";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Mail,
  Linkedin: LinkedinIcon,
};

export function Footer() {
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-border-subtle lg:ml-64">
      <div className="mx-auto max-w-4xl px-6 py-16 sm:px-8">
        <Link href="/" className="font-serif block text-4xl text-foreground italic sm:text-5xl">
          {profile.name}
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
          <span className="font-caption text-xs text-foreground-subtle opacity-50">
            {momentsPreview.label}
          </span>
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
          <button
            onClick={scrollToTop}
            className="group flex items-center gap-1.5 text-xs font-medium text-foreground-muted transition-colors hover:text-foreground"
          >
            Back to top
            <ArrowUp className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5" />
          </button>
        </div>

        <p className="font-caption mt-8 border-t border-border-subtle pt-6 text-[10px] text-foreground-subtle">
          © {year} {profile.name}. All stories told with intention.
        </p>
      </div>
    </footer>
  );
}

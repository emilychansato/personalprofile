"use client";

import { ArrowUp, Mail } from "lucide-react";
import { navItems, socialLinks } from "@/data/social";
import { profile } from "@/data/profile";
import { LinkedinIcon } from "@/components/ui/icons/LinkedinIcon";

const iconMap: Record<string, React.ElementType> = {
  Mail,
  Linkedin: LinkedinIcon,
};

export function Footer() {
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleNavigate = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="relative border-t border-border-subtle bg-background">
      <div className="mx-auto max-w-6xl px-6 py-14 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-10 sm:flex-row sm:items-end">
          <div>
            <a href="#home" onClick={(e) => { e.preventDefault(); handleNavigate("#home"); }} className="font-display text-lg font-semibold text-foreground">
              {profile.name}
            </a>
            <p className="mt-2 max-w-sm text-sm text-foreground-muted">{profile.currentFocus}</p>
          </div>

          <div className="flex flex-wrap gap-2">
            {socialLinks.map((link) => {
              const Icon = iconMap[link.icon] ?? Mail;
              return (
                <a
                  key={link.label}
                  href={link.href}
                  aria-label={link.label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-border-subtle text-foreground-muted transition-all hover:-translate-y-0.5 hover:border-primary hover:text-primary"
                >
                  <Icon className="h-4 w-4" />
                </a>
              );
            })}
          </div>
        </div>

        <nav aria-label="Footer" className="mt-10 flex flex-wrap gap-x-6 gap-y-2 border-t border-border-subtle pt-8">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => { e.preventDefault(); handleNavigate(item.href); }}
              className="text-sm text-foreground-muted transition-colors hover:text-foreground"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="mt-8 flex flex-col-reverse items-start justify-between gap-4 sm:flex-row sm:items-center">
          <p className="text-xs text-foreground-subtle">
            © {year} {profile.name}. Built with care.
          </p>
          <button
            onClick={scrollToTop}
            className="group flex items-center gap-2 rounded-full border border-border-subtle px-3.5 py-2 text-xs font-medium text-foreground-muted transition-colors hover:border-border-strong hover:text-foreground"
          >
            Back to top
            <ArrowUp className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}

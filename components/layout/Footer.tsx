"use client";

import Link from "next/link";
import { Mail } from "lucide-react";
import { socialLinks, socialPreviews } from "@/data/social";
import { worlds, momentsPreview } from "@/data/worlds";
import { profile } from "@/data/profile";
import { LinkedinIcon } from "@/components/ui/icons/LinkedinIcon";
import { InstagramIcon } from "@/components/ui/icons/InstagramIcon";
import { BackToTopButton } from "@/components/ui/BackToTopButton";
import { LinkPreview } from "@/components/ui/LinkPreview";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Mail,
  Linkedin: LinkedinIcon,
  Instagram: InstagramIcon,
};

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t-2 border-border-strong bg-background-alt lg:ml-64">
      <div className="mx-auto max-w-4xl px-6 py-16 sm:px-8">
        <span className="font-caption text-[10px] tracking-widest text-foreground-subtle uppercase opacity-60">
          Emily Chan-Sato Archives
        </span>
        {/* Ref.39 — a short bio/status line, not legal boilerplate. Reuses
            profile.location, already on file, rather than inventing a new one. */}
        <p className="font-caption mt-3 text-[10px] tracking-widest text-foreground-subtle uppercase opacity-60">
          Currently based in {profile.location}
        </p>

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
          {/* Nu-Brutalism sitemap experiment -- self-contained (this link +
              app/directory/page.tsx + DirectoryGrid.tsx), easy to pull if
              it doesn't earn its place. */}
          <Link href="/directory" className="font-caption text-xs text-foreground-muted transition-colors hover:text-primary">
            Directory
          </Link>
        </nav>

        <div className="mt-8 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div className="flex gap-5">
            {socialLinks.map((link) => {
              const Icon = iconMap[link.icon] ?? Mail;
              const preview = socialPreviews[link.label];
              const content = (
                <>
                  <Icon className="h-4 w-4" />
                  {link.label}
                </>
              );
              return preview ? (
                <LinkPreview
                  key={link.label}
                  title={link.label}
                  href={link.href}
                  imageSrc={preview.src}
                  imageAlt={preview.alt}
                  className="flex items-center gap-1.5 text-sm font-medium text-foreground-muted transition-colors hover:text-primary"
                >
                  {content}
                </LinkPreview>
              ) : (
                <a
                  key={link.label}
                  href={link.href}
                  aria-label={link.label}
                  className="flex items-center gap-1.5 text-sm font-medium text-foreground-muted transition-colors hover:text-primary"
                >
                  {content}
                </a>
              );
            })}
          </div>
          <BackToTopButton />
        </div>

        {/* Ref.42 — deliberate type-scale mismatch for tension, the same
            contrast Hero.tsx already uses between its oversized name and the
            tiny "Archive No." line beneath it. Plain text, no link, no
            curtain-reveal hover -- just the scale contrast itself. */}
        {/* Wordmark stepped down one size on mobile (was text-4xl at every
            width below sm) -- against the otherwise-compact mobile footer
            content above it, that size read as a leftover desktop element
            rather than a considered closing flourish. Extra top margin on
            the copyright line below gives it room to actually breathe. */}
        <div className="mt-12 border-t border-border-subtle pt-8">
          <span className="font-serif block text-3xl text-foreground italic sm:text-5xl">{profile.name}</span>
          <span className="font-caption mt-2 block text-[9px] tracking-[0.25em] text-foreground-subtle uppercase">
            Archive Vol. I · {year}
          </span>
        </div>

        <p className="font-caption mt-10 text-[10px] text-foreground-subtle sm:mt-8">
          © {year} {profile.name}. All stories told with intention.
        </p>
      </div>
    </footer>
  );
}

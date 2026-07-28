"use client";

import { useState } from "react";
import { profile } from "@/data/profile";
import { socialLinks } from "@/data/social";
import { Reveal } from "@/public/animations/Reveal";
import { useToast } from "@/components/ui/Toast";

// Ref.41 — simplified per Emily's own note: no card/container, no form
// scaffolding, no icons doing the talking. Just one set italic-serif
// sentence, one mono email link, and the social links, with generous
// whitespace around all of it. The old contact form (react-hook-form + zod +
// /api/contact) is gone from this section -- if she wants a real form back
// later, /api/contact is still there to wire back up.
export function Contact() {
  const [copied, setCopied] = useState(false);
  const { showToast } = useToast();

  const copyEmail = async () => {
    await navigator.clipboard.writeText(profile.email);
    setCopied(true);
    showToast("Email copied to clipboard");
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className="py-32 sm:py-48">
      <div className="mx-auto max-w-2xl px-6 text-center sm:px-8">
        <Reveal>
          <p className="font-serif text-4xl leading-tight text-foreground italic sm:text-5xl">
            Let&apos;s start a conversation.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <button
            onClick={copyEmail}
            className="font-caption mt-10 inline-block text-sm tracking-widest text-primary uppercase transition-colors hover:text-foreground"
          >
            {copied ? "Copied — " : ""}
            {profile.email}
          </button>
        </Reveal>

        <Reveal delay={0.18}>
          <div className="mt-14 flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="font-caption text-xs tracking-widest text-foreground-muted uppercase transition-colors hover:text-primary"
              >
                {link.label}
              </a>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

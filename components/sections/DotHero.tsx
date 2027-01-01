"use client";

import { ArrowDownCircle, Download, Mail } from "lucide-react";
import { profile } from "@/data/profile";
import { MagnetizeButton } from "@/components/ui/MagnetizeButton";
import { DotPhoto } from "@/components/ui/DotPhoto";

export function DotHero() {
  const scrollTo = (href: string) => document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  const link = "link-underline flex items-center gap-1.5 text-xs font-medium sm:text-sm";

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center bg-[#590d2a] px-6 pt-24 pb-16 text-[#fbf3ef] sm:px-10 lg:px-16 lg:py-16"
    >
      <div className="mx-auto grid w-full max-w-6xl items-center gap-6 md:grid-cols-[1fr_1.1fr]">
        <div className="order-2 md:order-1">
          <h1 className="font-serif text-[clamp(52px,7vw,104px)] leading-[0.92] font-bold">
            Emily
            <span className="block font-medium italic">Chan-Sato</span>
          </h1>
          <p className="mt-5 max-w-[34ch] text-sm">Move your cursor (or drag a finger) through the photo.</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <MagnetizeButton
              onClick={() => scrollTo("#worlds")}
              className="bg-[#fbf3ef] px-4 py-2 text-xs text-[#590d2a] [&>span.absolute]:bg-[#590d2a]"
            >
              Start here
            </MagnetizeButton>
            <button onClick={() => scrollTo("#archival-fragments")} className={link}>
              <ArrowDownCircle className="h-3.5 w-3.5" />
              Get to know me
            </button>
            <button onClick={() => scrollTo("#contact")} className={link}>
              <Mail className="h-3.5 w-3.5" />
              Come say hi
            </button>
            <a href={profile.resumeUrl} target="_blank" rel="noopener noreferrer" className={link}>
              <Download className="h-3.5 w-3.5" />
              Résumé
            </a>
          </div>
        </div>
        <div className="order-1 md:order-2">
          <DotPhoto />
        </div>
      </div>
    </section>
  );
}

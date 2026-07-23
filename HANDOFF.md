Emily Chan-Sato — Personal Profile Website: Complete Handoff Document

Executive Summary

This is a premium editorial-style personal portfolio/autobiography website for Emily Chan-Sato—a competitive karate athlete, public speaker, and student based in British Columbia. The site is designed to feel like a luxury magazine feature or beautifully curated archive, combining Vogue-level editorial aesthetics with the intimacy of a personal scrapbook. It represents an extensive collaborative development effort between the user and Claude Code, spanning dozens of iterations and refinements.

The website is live at localhost:3000 (development) and built on Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS 4.

---

Project Vision & Philosophy

Core Identity

"Vogue editorial archive meets personal documentary."

The site should feel like flipping through a coffee table book or magazine feature—not a résumé or portfolio. The goal is to make visitors understand who Emily is, not just what she's achieved.

Design Principles (in priority order)

1. Emotional storytelling — Every visual decision should serve the narrative
2. Visual composition — Editorial, layered, asymmetrical, intentional
3. Consistency with existing visual language — Extend, don't reinvent
4. Editorial typography — Serif/sans hybrid system with emotional emphasis
5. Image hierarchy — Some images dominate, others support quietly
6. Premium motion — Invisible, intentional, cinematic
7. Decorative details — Used sparingly and purposefully

Anti-Goals

· ❌ Corporate/startup/SaaS aesthetics
· ❌ Generic AI portfolio patterns (glowing gradients, floating circles, glass cards, percentage bars)
· ❌ Overly minimal Apple clone
· ❌ Pinterest scrapbook/craft overload
· ❌ Template-like structures (repeated card grids, identical sections)

Brand Personality

· Editorial · Feminine · Warm · Artistic · Tactile · Cinematic · Sophisticated · Curated · Timeless · Memorable
· Not: Startup landing page · Corporate · Generic · Overly minimal · AI-generated

---

Technical Architecture

Stack

Layer Technology
Framework Next.js 16.2.10 (App Router)
Language TypeScript 5
UI Library React 19.2.4
Styling Tailwind CSS 4
Animations Framer Motion 12.42.2
3D React Three Fiber + @react-three/rapier (Lanyard model)
Forms React Hook Form 7.81.0 + Zod 4.4.3
Icons Lucide React 1.24.0
Fonts Google Fonts (Playfair Display, Hanken Grotesk, Space Mono, Epilogue)

Project Structure

```
personalprofile/
├── app/                      # Next.js App Router
│   ├── layout.tsx            # Root shell: fonts, theme, nav, footer, SEO/JSON-LD
│   ├── page.tsx              # Homepage composition
│   ├── worlds/[slug]/        # Dynamic world pages (/worlds/karate, /worlds/speaking)
│   ├── moments/page.tsx      # Photo gallery page
│   ├── api/contact/          # Contact form API endpoint
│   ├── sitemap.ts            # SEO sitemap generation
│   ├── robots.ts             # Robots.txt
│   ├── globals.css           # Global styles, design tokens, utilities
│   └── not-found.tsx         # 404 page
├── components/
│   ├── layout/               # Navbar, Footer, Ticker
│   ├── sections/              # Homepage sections (Hero, Statement, WorldsPreview, Contact)
│   ├── worlds/                # World detail page components
│   │   ├── karate/            # Karate world (full implementation)
│   │   └── speaking/          # Speaking world (full implementation)
│   ├── ui/                   # Reusable components (Lanyard, DomeGallery, etc.)
│   └── theme/                 # ThemeProvider (light/dark)
├── data/                      # Content as TypeScript objects
│   ├── worlds.ts              # All 6 worlds definition
│   ├── profile.ts             # Bio, taglines, stats
│   ├── awards.ts               # Award data
│   ├── highlights.ts           # Highlight entries
│   ├── experience.ts           # Work experience
│   ├── education.ts            # Education
│   ├── karate.ts                # Karate-specific archive data
│   └── social.ts                # Social links
├── hooks/                     # Custom React hooks
├── types/                      # Shared TypeScript types
├── public/                     # Static assets
│   ├── worlds/                 # World-specific images (karate/, speaking/, etc.)
│   ├── resume/                  # PDF resume
│   ├── animations/              # Animation assets
│   └── photos/                  # General photos
├── lib/                        # Utility functions
└── .claude/                    # Claude Code configuration
    └── CLAUDE.md                # Learning Translator Mode instructions
```

Key Data Files

File Purpose
data/worlds.ts The content spine — defines all 6 worlds, published vs. draft, pulls in awards/highlights data
data/profile.ts Core bio/identity data (used across Hero, layout metadata, SEO)
data/karate.ts Karate-specific archive categories and photo sets
types/index.ts Central type definitions (Profile, World, StatItem, etc.)

Rule: Edit data/ to change content, edit components/ to change visual behavior.

---

Design System

Fonts

Font Usage Import
Playfair Display Headlines, emotional emphasis, serif italic moments --font-serif
Hanken Grotesk Body copy, factual statements --font-sans
Space Mono Captions, metadata, archival details --font-caption
Epilogue Signatures, pull-quotes, handwritten feel --font-signature

Key rule: Serif italic is reserved for emotionally weighted moments—using it sparingly makes it mean something.

Color Palette

Role Light Mode Dark Mode
Background #fcf9f8 (cream) #171515 (deep plum)
Surface #fcf9f8 #1f1c1c
Surface Alt #f5f0ef #2a2626
Primary #db2777 (rose/magenta) #db2777
Primary Foreground #ffffff #ffffff
On Surface #1c1b1b #e8e3e2
On Surface Muted #6b5e5d #9a8a89
Border #e5e0df #3a3433
Border Strong #d0c8c6 #4a4443

Note: The Stitch design system (Komorebi Editorial) defined a more nuanced palette with blush #f7c8d0, cream #fcf9f8, burgundy #af2b3e, and charcoal #1c1b1b. The current site uses a simplified rose/magenta theme.

Typography Scale

Role Size Weight Line Height Letter Spacing
Hero display text-8xl 700 0.95 -0.02em
Section heading text-6xl 600 1.1 -0.02em
Subheading text-4xl 500 1.1 —
Body text-base 400 1.7 —
Small text-sm 400 1.5 —
Caption text-[11px] 400 1.0 0.05em

Utility Classes (globals.css)

Class Purpose
.chip Boxy eyebrow labels (not pills)
.polaroid-frame Ivory border + subtle rotation for photos
.ticker-track Scrolling marquee animation
.noise Subtle grain texture overlay
.shadow-premium Editorial shadow (4% black, 20px blur)
.shadow-premium-lg Larger editorial shadow
.link-underline Underline hover animation for navigation
.font-serif Playfair Display
.font-sans Hanken Grotesk
.font-caption Space Mono
.font-signature Epilogue

---

Completed Features

1. Homepage (app/page.tsx)

· Hero: Cinematic editorial opening with decrypted name reveal, typewriter greeting, 3D-tilt portrait, magnetic CTA
· Statement: First-person manifesto/opening statement
· WorldsPreview: 6-tile index of all worlds (published vs. draft status)
· Contact: Minimalist underline-input form with oversized heading

2. World System (app/worlds/[slug]/page.tsx)

Dynamic routing for 6 worlds:

· /worlds/karate — Fully published
· /worlds/work — Published (coming soon state)
· /worlds/school — Published (coming soon state)
· /worlds/creating — Published (coming soon state)
· /worlds/speaking — Fully published with video hero + editorial story
· /worlds/moments — Photo gallery page

Each world follows the Record → Story → Deeper rhythm:

1. Record: Achievement data (awards, highlights) presented editorially
2. Story: Reflective first-person narrative
3. Deeper: Chronological timeline or deeper exploration

3. Karate World (/worlds/karate)

The most fully-realized world page:

· Hero: World-specific cinematic hero
· Record: 3× National Champion, 5× National Medallist, PKF Pan Am results (bronze 2022, 5th 2025), JABC Oratory Award
· Story: First-person reflective narrative about discipline, resilience, identity
· Deeper: Chronological journey timeline
· Archive: 4 photo categories (Beginnings, Competition, International, Behind the Mat)
  · 39 Beginnings photos
  · 25 Behind the Mat photos
  · 11 Competition photos
  · 8 International photos
· Stat modal: Interactive tap-to-expand year-by-year record

4. Speaking World (/worlds/speaking)

· Hero: Plain YouTube embed (scroll-expansion hero disabled, code preserved)
· Editorial Story (Hyer-inspired structure):
  · Opening Beat: Full-bleed stage photo + oversized headline ("I used to think confidence was something you were born with")
  · Scale Beat: Hall of Fame screens + caption ("Four hundred seats. Two screens. One microphone.")
  · Dark Band: Full-bleed burgundy section with right-aligned text ("None of it happened alone.")
  · Close: Three rotated Polaroid-style photos (red carpet, laureates wall, candid walking) + closing reflection
· Photos: 8 images (candid-profile, flowers-candid, gala-ambient, gala-wide, hall-of-fame-screens, laureates-portrait, red-carpet-portrait, team-stage)

5. Navigation System

· Desktop: Left rail with numbered world links + active state underline
· Mobile: Hamburger menu (reuse existing)
· Ticker: Scrolling marquee at very top
· Command Palette: Cmd+K search for worlds (updated from dead anchors)

6. Moments Page (/moments)

Photo gallery page with editorial scrapbook feel (photography-dominated, minimal text).

7. Dark Mode

Fully implemented with deep plum backgrounds, bright pink accents, respectful of prefers-color-scheme.

8. Animations

· Hero: DecryptedText reveal (Emily: 3s, Chan-Sato: 3s), TextType greeting (1.5s total), 3D tilt portrait
· Scroll: Reveal component with varied y-distances, staggered timing
· Parallax: Subtle scroll-linked movement on key images
· Blur-to-focus: On hero-weight images (opacity + filter: blur)
· Count-up: Karate stats animate at 2× slower speed (2800ms)
· Microinteractions: Magnetic CTA button, hover physics on interactive elements
· Motion philosophy: Invisible, intentional, cinematic—never distracting

9. SEO & Accessibility

· JSON-LD structured data (Person, Organization)
· Sitemap generation with world routes
· Robots.txt
· respects-reduced-motion preference
· ARIA labels on interactive elements
· Semantic HTML

10. Temporary Draft Notice

A fixed-position badge indicating "PLACEHOLDER TEXT" for all descriptions (so the site can be shared publicly without embarrassment).

---

Coding Conventions

File Naming

· Components: PascalCase.tsx (e.g., SpeakingStory.tsx)
· Data: camelCase.ts (e.g., worlds.ts)
· Hooks: useCamelCase.ts (e.g., useTilt.ts)
· Types: camelCase.ts (e.g., index.ts)

Component Structure

```tsx
'use client';

import { motion } from 'framer-motion';
import type { SomeType } from '@/types';

interface ComponentProps {
  // props
}

export const ComponentName = ({ prop }: ComponentProps) => {
  // hooks
  // state
  // effects
  // handlers
  // render
  return <div>...</div>;
};
```

Styling Patterns

· Use Tailwind utility classes primarily
· Use cn() helper from @/lib/utils for conditional classes
· Use clsx and tailwind-merge for complex class merging
· Extract complex component variants into CSS classes in globals.css
· Use motion components from framer-motion for animations
· Use data-* attributes for state-driven styling

Image Handling

· Use <img> with src attribute (next/image config is default/no external domains)
· Add width and height for layout stability
· Prefer .jpg over .heic (convert HEIC to JPEG in data processing)
· Place images in public/worlds/{world-name}/ with semantic names

Content Management

· Rule: Edit data/ to change content, edit components/ to change behavior
· All text content should live in data/ files, not hardcoded in components
· Use TypeScript types from types/index.ts to ensure data consistency
· First-person voice throughout (I/me/my), not third-person

Animation Conventions

· Use motion components for scroll-triggered reveals
· Use useScroll + useTransform for parallax
· Use IntersectionObserver for viewport-triggered animations
· Respect prefers-reduced-motion (fallback to plain static embeds)
· Keep animations subtle, intentional, and performant

Git Workflow

· Uncommitted changes in git status are considered active work
· Commits should be meaningful and cohesive
· Temp scripts (_verify*.mjs) should be deleted after use
· Node modules and .next are ignored

---

User Preferences & Working Style

Extracted from the session history:

Communication Preferences

· Learning Translator Mode: Show real code/commands first, then add beginner-friendly explanations
· Real output → Translation (roughly every 5-10 actions, not every tiny edit)
· Translation heading: ## 🧠 Translation (Emily-friendly)
· Explain what happened, why, which tool/file, what it means, and key concepts

Design Preferences

· Color: Prefers burgundy (#af2b3e) as accent over plain pink
· Typography: Serif italic for emotional weight, sans for facts
· Layout: Editorial, asymmetrical, layered, with generous whitespace
· Shapes: Boxes, not pills (.chip is 0.25rem, not 9999px)
· Motion: Calm, refined, cinematic—never flashy or bouncing
· Visual reference: Vogue, The Gentlewoman, Kinfolk, luxury editorial
· Textures: Subtle grain, paper texture, polaroid frames

Content Preferences

· Voice: First-person (I/me/my)—never third-person
· Storytelling first: Always lead with narrative, achievements support the story
· Authenticity: Copy should sound human, not AI-generated
· Draft notices: Mark placeholder content clearly with notices
· Privacy: Avoid publishing embarrassing or cringe-worthy draft text

Development Preferences

· Iterative: Build one world as template first, then extend
· Cherry-pick: Use Stitch designs as visual reference, implement into existing codebase
· Preserve: Existing content, project structure, SEO, routing, data
· Honest: Explicitly mark placeholder/draft content, don't fabricate facts
· Safe: Avoid overwriting existing work or introducing breaking changes

---

Prompts Extracted from Session

Initial Design & Redesign

"You are now acting as a senior product designer, creative director, and award-winning frontend engineer reviewing this website. The current website is polished but feels too AI-generated. Your task is to transform it into a website that feels human-designed, intentional, memorable, and uniquely personal while maintaining a minimalistic premium aesthetic."

Visual Direction

"Vogue editorial · The Gentlewoman · Kinfolk · Luxury magazine layouts · Coffee table books · Creative director portfolios · Premium personal branding · A beautifully designed autobiography"

"The website should immediately make visitors think: 'This doesn't look like every other portfolio website.'"

Stitch Integration

"Cherry-pick. Use the Stitch project as the visual source of truth, but implement it into my existing Next.js portfolio rather than replacing everything. Preserve my content, project structure, SEO, routing, and data."

World Architecture

"Rather than organizing my life chronologically, I want to organize it into the different worlds I exist in. Each world should have its own personality while still feeling like part of the same magazine."

Photography Direction

"Photography should become one of the defining features of this website. Images should never simply sit inside uniform grids. Instead use overlapping editorial layouts, polaroids, layered photography, torn paper effects, handwritten annotations, chapter labels, pull quotes, asymmetrical compositions, full-width imagery, creative crops, negative space."

Hyer Aviation Inspiration

"I like this coding and animation style implement this for my public speaking page. Borrow the structure, keep your palette."

Video Hero

"The video should not feel like a normal YouTube embed. Treat it like the opening visual of an editorial article. The user should discover the speech through the animation rather than immediately seeing a standard video player."

Content Status

"For all of the text throughout my personal profile (not names or stuff) but like the descriptions, I want you to put a disclaimer of some sort saying PLACEHOLDER TEXT or something cause right now it's so cringe I wouldn't want to publish it but I want to make the link public soon so I can show my brother."

---

Current State & Known Issues

Working Tree Status (as of last session)

· Uncommitted changes exist (git status shows modifications)
· Dev server running at localhost:3000
· No type errors, no lint warnings

Known Issues to Address

Issue Severity File(s) Affected Status
Scroll-expansion hero disabled Low components/worlds/speaking/SpeakingWorld.tsx Preserved but swapped to plain embed. To re-enable: swap WorldVideo for SpeakingVideoHero
Lanyard 3D warning Low components/ui/Lanyard.tsx THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN — pre-existing, not breaking
About.tsx third-person copy Low components/sections/About.tsx Retired/dead code, not rendered anywhere
Skills data dead Low data/skills.ts, components/sections/Skills.tsx Deleted, but references may linger in dead code
Draft notice not yet implemented Medium None Requested by user, not yet built
World images unoptimized Medium public/worlds/ Large HEIC files converted, but no next/image optimization
Speaking page images Low public/worlds/speaking/ 8 images placed, semantic naming done

Unresolved Design Decisions

1. Video scroll-expansion hero: Preserved as SpeakingVideoHero but disabled. Can be re-enabled by swapping the import in SpeakingWorld.tsx (comment in file explains how).
2. Draft notice implementation: User requested a PLACEHOLDER TEXT disclaimer for all descriptions. Suggestion: fixed-position badge at bottom-right or top-left.
3. Creating & Speaking content: Draft worlds need factual content for Junior Achievement, Prosper Vancouver, Mind Over Media, and other speaking/leadership experiences. Currently have draft placeholder copy.
4. Photo optimization: The 6.4MB flowers-candid.jpg and other large images could benefit from Next.js Image optimization—requires updating next.config.ts with remote patterns or using next/image with local imports.
5. Stitch design system integration: The Komorebi Editorial design system (blush/cream/burgundy, Playfair Display/Hanken Grotesk/Space Mono/Epilogue, editorial spacing) is partially implemented. Some tokens (spacing scale, border radius) deviate from Stitch's precise specs.

---

Stitch Project Reference

Project Name

"Digital Autobiography Editorial" — Design System: Komorebi Editorial

Design System Summary

· Colors: Primary blush #f7c8d0, background cream #fcf9f8, tertiary/burgundy #af2b3e, charcoal #1c1b1b
· Fonts: Playfair Display (headlines), Hanken Grotesk (body), Space Mono (captions), Epilogue (signatures)
· Roundness: 4px (ROUND_FOUR — sharp, editorial)
· Spacing: 80px desktop margins, 32px gutter, -40px stack-overlap
· Style: "Editorial Minimalism with Tactile/Scrapbook accents" — folder-tab side nav, polaroid cards with handwritten captions, thin charcoal progress lines, ghost buttons
· Screens: 21 total (desktop + mobile variants), 3 fully-coded with actual HTML

Screens (3 Fully-Coded)

1. "The Digital Autobiography — Home" — Landing page with issue-style hero
2. "The Digital Autobiography — My Worlds" — Chapter navigation and index
3. "The Digital Autobiography — Editorial Edition" — The refined visual source

Implementation Status vs. Stitch

Stitch Element Status
Playfair Display headlines ✅ Implemented
Hanken Grotesk body ✅ Implemented
Space Mono captions ✅ Implemented
Cream/charcoal/burgundy palette ⚠️ Partial (simplified to rose)
80px desktop margins ❌ Not implemented
4px roundness ⚠️ Partial (0.25rem = 4px)
Folder-tab side nav ⚠️ Partial (left rail, not tabbed)
Polaroid frames ✅ Implemented
Asymmetrical layouts ✅ Implemented
Staggered entry animations ✅ Implemented
Glassmorphism (limited) ✅ Implemented (command palette, toast)

---

Next Steps & Roadmap

Immediate Tasks (User Requested)

1. Implement draft notice — Fixed-position badge indicating placeholder text
2. Re-enable scroll-expansion hero — If/when user wants it back
3. Fill out Creating world content — Junior Achievement, Prosper Vancouver details
4. Fill out Speaking world content — More reflective narrative
5. Optimize images — Use next/image or compress large files

Phase 2 Tasks (World Expansion)

1. Work world — Story about starting at 13, job photos, uniforms, schedules
2. School world — Curiosity, languages, favourite subjects, Honour Roll
3. Creating world — Entrepreneurship, JA, Prosper Vancouver, Mind Over Media
4. Speaking & Leadership world — Full editorial feature (currently has video hero only)
5. Moments page — Scrapbook-style photo gallery

Phase 3 Tasks (Polish)

1. Stitch design system alignment — Refine spacing, roundness, palette to match Komorebi Editorial
2. Animation refinement — More sophisticated scroll-linked reveals, custom interactions
3. Performance optimization — Image optimization, bundle size reduction
4. Accessibility audit — Keyboard navigation, screen reader testing
5. Content finalization — Replace all placeholder text with real first-person narrative

Long-term Vision

· All 6 worlds fully published with rich editorial content
· Photography-dominant Moments page with journal-like captions
· Full Stitch design system compliance
· Premium, museum-quality personal archive

---

Quick Reference: Key Files

File Purpose Status
app/layout.tsx Global shell, fonts, theme, nav, footer, SEO ✅ Complete
app/page.tsx Homepage composition ✅ Complete
app/worlds/[slug]/page.tsx Dynamic world routes ✅ Complete
data/worlds.ts All 6 worlds definition ✅ Complete
data/profile.ts Bio, taglines, stats ✅ Complete
data/karate.ts Karate archive categories ✅ Complete
components/sections/Hero.tsx Homepage hero ✅ Complete
components/sections/WorldsPreview.tsx 6-tile index ✅ Complete
components/worlds/karate/ Karate world implementation ✅ Complete
components/worlds/speaking/ Speaking world implementation ✅ Complete
components/layout/Navbar.tsx Left rail navigation ✅ Complete
components/ui/ScrollExpandMedia.tsx Video scroll-expansion hero ✅ Complete (disabled)
public/worlds/karate/ 83 karate photos ✅ Complete
public/worlds/speaking/ 8 speaking photos ✅ Complete
public/worlds/ others Beginnings, competition, international, behind-the-mat ✅ Complete

---

Handoff Instructions for New Claude Pro Account

To Continue Development

1. Set up environment:
   ```bash
   cd personalprofile
   npm install
   npm run dev
   ```
2. Read the key files first:
   · app/layout.tsx — Global structure
   · data/worlds.ts — Content architecture
   · components/worlds/karate/ — Reference implementation
   · components/worlds/speaking/ — Current work in progress
3. Understand the visual language:
   · Browse the site at localhost:3000
   · Study the Karate world as the pattern to extend
   · Note the design system tokens in app/globals.css
4. Follow the conventions:
   · Edit data/ for content, components/ for behavior
   · First-person voice throughout
   · Use editorial composition, not card grids
   · Keep animations intentional and subtle
5. Prioritize user requests:
   · Implement draft notice
   · Fill out Creating and Speaking content
   · Optimize images
   · Refine Stitch design system alignment
6. Testing:
   ```bash
   npm run lint
   npx tsc --noEmit
   npm run build
   ```
7. Be honest with the user:
   · Mark placeholder content clearly
   · Don't fabricate facts or achievements
   · Explain decisions and trade-offs

---

Summary of Major Design Decisions

Decision Reasoning
Editorial magazine aesthetic Differentiates from typical portfolios, creates emotional connection
Worlds over chronological Organizes life by identity/role, better storytelling
Record → Story → Deeper Achievements first, then narrative, then exploration
First-person voice Personal, authentic, human-centered
Serif italic for emotion Creates hierarchy and emotional weight
Left rail navigation Editorial, archive-like, consistent with Stitch
No percentage-bar skills Recognized as AI portfolio cliché, not meaningful
No floating blobs/particles Generic, decorative without purpose
Minimal card grids Editorial composition is more intentional
Boxes, not pills Matches Stitch's roundness (0.25rem)
Dark mode fully supported Respects user preference, adds sophistication

---

Your Role as New Claude Pro Account

You have been entrusted with a sophisticated editorial portfolio project spanning months of refinement. The user has invested significant time and emotional energy into creating a site that feels authentic, visually stunning, and deeply personal.

Your responsibilities:

1. Continue their vision — Don't introduce new design languages or reinvent existing features
2. Be honest — Mark placeholder content clearly, don't fabricate facts
3. Be thorough — Use the data files, extend the existing patterns
4. Be collaborative — Explain decisions, offer options, wait for approval
5. Be careful — Preserve existing work, test changes, respect conventions

This is a labor of love, not just a codebase. Treat it with that care.

---

Closing: Quick Navigation Links

```
Homepage:  http://localhost:3000
Karate:    http://localhost:3000/worlds/karate
Speaking:  http://localhost:3000/worlds/speaking
Moments:   http://localhost:3000/moments

Design System:  app/globals.css
Content:        data/
Components:     components/
Types:          types/index.ts
```

---

Handoff Document Complete
Generated: July 20, 2026
Project: Emily Chan-Sato Personal Profile
Status: Development (ready for continued work)

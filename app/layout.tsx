import type { Metadata, Viewport } from "next";
import { cookies } from "next/headers";
import { Hanken_Grotesk, Playfair_Display, Space_Mono, Epilogue, Special_Elite, Pinyon_Script } from "next/font/google";
import { MotionConfig } from "framer-motion";
import "./globals.css";
import { profile } from "@/data/profile";
import { ThemeProvider, themeInitScript } from "@/components/theme/ThemeProvider";
import { ToastProvider } from "@/components/ui/Toast";
import { UnlockProvider } from "@/components/providers/UnlockProvider";
import { LampPull } from "@/components/ui/LampPull";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { LoadingScreen } from "@/components/ui/LoadingScreen";
import { PageTransitionWipe } from "@/components/ui/PageTransitionWipe";
import SplashCursor from "@/components/ui/SplashCursor";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { UnlockGate } from "@/components/ui/UnlockGate";
import { DarkModeAutoNotice } from "@/components/ui/DarkModeAutoNotice";
import { COOKIE_NAME, verifyUnlockToken } from "@/lib/unlock-cookie";
import { Analytics } from "@vercel/analytics/next";

// Body copy — replaces Geist Sans everywhere `font-sans`/the bare body font is used.
const hankenGrotesk = Hanken_Grotesk({
  variable: "--font-body-sans",
  subsets: ["latin"],
  display: "swap",
});

// Display/headline serif — replaces Fraunces. Every existing `font-serif italic`
// usage across the site picks this up automatically via the CSS variable indirection.
const playfairDisplay = Playfair_Display({
  variable: "--font-display-serif",
  subsets: ["latin"],
  style: ["italic", "normal"],
  display: "swap",
});

// Caption/meta/eyebrow labels (uppercase, tracked-out). Not a variable font —
// only static 400/700 weights exist.
const spaceMono = Space_Mono({
  variable: "--font-mono-caption",
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});

// Pull-quotes and handwritten-feeling signature text.
const epilogue = Epilogue({
  variable: "--font-signature",
  subsets: ["latin"],
  style: ["italic", "normal"],
  display: "swap",
});

// Typewriter/archive feel — used only by the Karate journey timeline's retro
// gallery labels, so the vendored gallery never has to fetch its own font.
const specialElite = Special_Elite({
  variable: "--font-retro-typewriter",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

// Flowing script for the Hero's big "Portfolio" wordmark — the mockup's
// "Creative" cursive treatment, reused for a different word.
const pinyonScript = Pinyon_Script({
  variable: "--font-cursive",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

// emilychansato.com doesn't resolve yet (no DNS set up) -- every og:image /
// og:url meta tag was pointing at a domain that doesn't exist, so link
// previews (iMessage, etc.) silently failed to fetch the image. Using the
// real live Vercel URL until the custom domain is actually connected.
const siteUrl = "https://personalprofile-lovat.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: profile.name,
    template: `%s · ${profile.name}`,
  },
  description: profile.summary,
  keywords: [
    "Emily Chan-Sato",
    "Sentinel Secondary School",
    "Canadian National Karate Team",
    "West Vancouver",
    "student portfolio",
  ],
  authors: [{ name: profile.name }],
  creator: profile.name,
  icons: {
    icon: "/icon.svg",
    apple: "/apple-icon.png",
  },
  appleWebApp: {
    title: "ECS",
  },
  openGraph: {
    title: profile.name,
    description: profile.summary,
    url: siteUrl,
    siteName: profile.name,
    locale: "en_CA",
    type: "profile",
  },
  twitter: {
    card: "summary_large_image",
    title: profile.name,
    description: profile.summary,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fcf9f8" },
    { media: "(prefers-color-scheme: dark)", color: "#171112" },
  ],
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: "Student & Youth Leader",
  description: profile.summary,
  email: profile.email,
  sameAs: ["https://www.linkedin.com/in/emilychansato/"],
  address: {
    "@type": "PostalAddress",
    addressLocality: "West Vancouver",
    addressRegion: "BC",
    addressCountry: "CA",
  },
  affiliation: [
    { "@type": "Organization", name: "Sentinel Secondary School" },
    { "@type": "SportsOrganization", name: "Canadian National Karate Team" },
    { "@type": "Organization", name: "Hollyburn Country Club" },
  ],
  knowsLanguage: ["English", "Japanese"],
};

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const cookieStore = await cookies();
  const unlockToken = cookieStore.get(COOKIE_NAME)?.value;
  const unlockSecret = process.env.UNLOCK_COOKIE_SECRET;
  const isUnlocked = unlockSecret ? await verifyUnlockToken(unlockToken, unlockSecret) : false;

  return (
    <html
      lang="en"
      className={`${hankenGrotesk.variable} ${playfairDisplay.variable} ${spaceMono.variable} ${epilogue.variable} ${specialElite.variable} ${pinyonScript.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        {/* Browsers restore the scroll position a page was at before a
            reload by default -- turning that off and forcing scroll to top
            has to happen this early (before the browser's own restoration
            runs), same reason themeInitScript below is inlined instead of
            living in a useEffect. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `if('scrollRestoration' in history){history.scrollRestoration='manual';}window.scrollTo(0,0);`,
          }}
        />
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <MotionConfig reducedMotion="user">
          <ThemeProvider>
            <ToastProvider>
              <UnlockProvider initialUnlocked={isUnlocked}>
                <LoadingScreen />
                <PageTransitionWipe />
                <SplashCursor
                  VELOCITY_DISSIPATION={2.5}
                  PRESSURE={0.15}
                  SPLAT_RADIUS={0.11}
                  SPLAT_FORCE={4000}
                  COLOR_UPDATE_SPEED={5}
                  RAINBOW_MODE={false}
                  COLOR="#590d2a"
                />
                <ScrollProgress />
                <DarkModeAutoNotice />
                <Navbar />
                <main className="relative flex-1 lg:ml-64">
                  <LampPull />
                  {children}
                </main>
                <Footer />
                {/* Hidden, not removed -- every world is currently public
                    (LOCKED_WORLD_SLUGS in lib/access.ts is empty), so there's
                    nothing left to unlock. UnlockProvider, the unlock modal,
                    the /api/unlock route, and this floating padlock all stay
                    wired up as-is so re-enabling a locked world later is just
                    adding its slug back to that list, not rebuilding this. */}
                {/* <UnlockGate /> */}
                <Analytics />
              </UnlockProvider>
            </ToastProvider>
          </ThemeProvider>
        </MotionConfig>
      </body>
    </html>
  );
}

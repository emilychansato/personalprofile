import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Fraunces } from "next/font/google";
import { MotionConfig } from "framer-motion";
import "./globals.css";
import { profile } from "@/data/profile";
import { ThemeProvider, themeInitScript } from "@/components/theme/ThemeProvider";
import { ToastProvider } from "@/components/ui/Toast";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { LoadingScreen } from "@/components/ui/LoadingScreen";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const fraunces = Fraunces({
  variable: "--font-serif",
  subsets: ["latin"],
  style: ["italic", "normal"],
  axes: ["opsz", "SOFT", "WONK"],
  display: "swap",
});

const siteUrl = "https://emilychansato.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${profile.name} — ${profile.taglines[0]} & National Karate Athlete`,
    template: `%s — ${profile.name}`,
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
  },
  openGraph: {
    title: `${profile.name} — ${profile.taglines[0]} & National Karate Athlete`,
    description: profile.summary,
    url: siteUrl,
    siteName: profile.name,
    locale: "en_CA",
    type: "profile",
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.name} — ${profile.taglines[0]} & National Karate Athlete`,
    description: profile.summary,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fffbfc" },
    { media: "(prefers-color-scheme: dark)", color: "#1a0e14" },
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

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${fraunces.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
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
              <LoadingScreen />
              <ScrollProgress />
              <Navbar />
              <main className="flex-1">{children}</main>
              <Footer />
            </ToastProvider>
          </ThemeProvider>
        </MotionConfig>
      </body>
    </html>
  );
}

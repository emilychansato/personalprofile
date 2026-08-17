import type { NavItem, SocialLink } from "@/types";

export const socialLinks: SocialLink[] = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/emilychansato/", icon: "Linkedin" },
  { label: "Instagram", href: "https://www.instagram.com/em.kchan/", icon: "Instagram" },
  { label: "Email", href: "mailto:emilychansato@gmail.com", icon: "Mail" },
];

// Real screenshots of Emily's actual profiles, taken while logged in --
// neither platform renders anything real to a logged-out visitor/scraper
// (confirmed by testing before these existed: LinkedIn shows a hard signup
// wall, Instagram a "sign up to see more" modal). Used for the hover
// preview card on both the Contact section's and the Footer's social links.
export const socialPreviews: Record<string, { src: string; alt: string }> = {
  LinkedIn: { src: "/social/linkedin-preview.png", alt: "Emily Chan-Sato on LinkedIn" },
  Instagram: { src: "/social/instagram-preview.png", alt: "em.kchan on Instagram" },
};

export const navItems: NavItem[] = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Spotlight", href: "#spotlight" },
  { label: "Experience", href: "#experience" },
  { label: "Highlights", href: "#highlights" },
  { label: "Education", href: "#education" },
  { label: "Awards", href: "#awards" },
  { label: "Contact", href: "#contact" },
];

export const spotlightVideo = {
  title: "JABC Oratory Award-Winning Speech",
  subtitle: "Incoming Grade 12, Sentinel Secondary School",
  youtubeId: "ljICGYYbBBY",
  description:
    "This speech won Emily the $2,500 JABC Oratory and Presentation Skills Award in 2026, a good sense of who she is beyond a resume.",
};

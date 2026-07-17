# Emily Chan-Sato — Personal Site

A premium, animated personal profile site built with Next.js (App Router), TypeScript, Tailwind CSS, and Framer Motion.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Editing Content

All personal content lives in `data/` — nothing is hardcoded into components. Edit these files and the site updates automatically:

| File | Controls |
| --- | --- |
| `data/profile.ts` | Name, taglines, bio, journey timeline, stats, quick-info cards |
| `data/experience.ts` | Work experience timeline |
| `data/highlights.ts` | The filterable achievements grid (Karate / School / Leadership / Service) |
| `data/skills.ts` | Skill categories and progress bars |
| `data/education.ts` | School + certifications |
| `data/awards.ts` | The awards showcase |
| `data/testimonials.ts` | Empty by default — add quotes to populate the Testimonials carousel |
| `data/blog.ts` | Empty by default — add posts to populate the Journal section |
| `data/social.ts` | Nav items, social links, and the video Spotlight |

The resume PDF lives at `public/resume/emily-chan-sato-resume.pdf` — replace it (keep the same filename) to update the Download Resume button.

## Notes

- **Contact form**: `app/api/contact/route.ts` validates submissions but doesn't send email yet — wire in a provider (Resend, SendGrid, etc.) to deliver messages.
- **Phone number**: intentionally left off the public site (email + a contact form are used instead) since this is a public page for a student. Add it back in `data/profile.ts` / the Contact section if that's not a concern.
- **Site URL**: `app/layout.tsx`, `app/sitemap.ts`, and `app/robots.ts` reference a placeholder domain (`emilychansato.com`) for SEO metadata — update it once the real domain is known.

## Deploy

This is a standard Next.js app — deploy directly to [Vercel](https://vercel.com/new) by importing the repo, or run `npm run build && npm start` anywhere that supports Node.

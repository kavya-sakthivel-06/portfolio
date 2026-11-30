# Kavya Sakthivel: Portfolio

Next.js (App Router) · React · TypeScript · Tailwind CSS · lucide-react

## Run in VS Code
```bash
npm install
cp .env.example .env.local   # then fill in your links
npm run dev                  # http://localhost:3000
```
Production check: `npm run typecheck && npm run build`.

## What you must add (nothing is invented)
| Item | Where |
|---|---|
| Resume PDF (< 10 MB) | save as `public/resume.pdf` |
| LinkedIn / GitHub URLs | `.env.local` (`NEXT_PUBLIC_LINKEDIN_URL`, `NEXT_PUBLIC_GITHUB_URL`) |
| Project GitHub / demo links | `.env.local` (`NEXT_PUBLIC_EATER_GITHUB`, etc.). Blank = link hidden |
| Thesis report link | `NEXT_PUBLIC_RESEARCH_DOC` |
| Real screenshots (optional) | add to `public/` and swap `ProjectPreview` for `next/image` |
| Site URL for Open Graph | `NEXT_PUBLIC_SITE_URL` after deploying |

LinkedIn/GitHub links stay hidden until you set them, so the page never shows a dead link.

## Edit content
All copy is in `lib/data.ts`. Please confirm each project's `role` line matches your real contribution.

## Structure
```
app/            layout, page, globals.css, icon.svg (favicon)
components/     Navbar, Hero, HeroArt, About, ProjectSection, ProjectCaseStudy,
                ProjectPreview, ResearchSection, ExperienceTimeline,
                SkillsSection, ContactSection, Footer, Reveal, SocialLinks
lib/            config.ts (links), data.ts (content)
```

## Checklist status (honest)
Done in code: 1–10, 13, 15 (no testimonials used), 18 (mail icon in the fixed nav), 20.
Pending your input: 11/12/14 (confirm roles; add real metrics or screenshots if you have them),
16/17 (measure with Lighthouse and test on a phone after deploying), 19 (add resume.pdf).

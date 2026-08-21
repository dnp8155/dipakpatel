# Premium Developer Portfolio

An award-winning style developer portfolio built with a modern animation stack: dark-mode-first, glassmorphism, 3D hero, smooth scrolling and scroll-triggered reveals.

## Tech Stack

- **Next.js 15** (App Router) + **TypeScript**
- **Tailwind CSS** for styling
- **Framer Motion** for micro-interactions and reveals
- **GSAP ScrollTrigger** + **Lenis** for smooth inertia scrolling
- **Three.js / React Three Fiber** for the interactive 3D hero background

## Getting Started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Production Build

```bash
npm run build
npm run start
```

## Customization

All content lives in `data/` so you can personalize without touching components:

| File | Content |
| --- | --- |
| `data/projects.ts` | Project showcase cards, categories, links |
| `data/skills.ts` | Skill cards, levels and the radar chart |
| `data/experience.ts` | Career timeline and journey milestones |
| `data/services.ts` | Services offered |
| `data/testimonials.ts` | Testimonial carousel |
| `data/posts.ts` | Blog previews |

Also update:

- `app/layout.tsx` - name, SEO metadata, domain
- `sections/Contact.tsx` - email, phone, social links (wire the form to your email API)
- `public/resume.pdf` - add your resume file
- Replace the photo placeholder in `sections/About.tsx`

## Structure

```
app/         layout, page, globals.css, sitemap, robots
components/  shared UI (cursor, navbar, magnetic buttons, tilt cards, footer)
components/three/  R3F hero background
sections/    Hero, About, Skills, Projects, Experience, Services,
             Achievements, Testimonials, Blog, GitHubActivity, Contact
data/        editable content
lib/         utilities and animation variants
```

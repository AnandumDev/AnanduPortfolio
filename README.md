# ANANDU. — Full Stack Web Developer Portfolio

A multi-page developer portfolio built with **Next.js (App Router)**, **React**, **JavaScript**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**.

## Routes

- `/` — Home (Hero, tech stack strip, about preview, featured projects, skills, experience preview, services preview, contact CTA)
- `/about` — Developer story, journey, problem-solving approach, frontend/backend capabilities, and stack
- `/experience` — Experience timeline at Seclob Technologies
- `/projects` — Project gallery
- `/projects/[slug]` — Dynamic project case studies (`hotel-management-saas`, `hrm-workforce-management-saas`, `crm-management-system`)
- `/services` — Freelance development services
- `/contact` — Project enquiry form (`/api/contact`), email, WhatsApp, GitHub, and LinkedIn

## Where to Add Your Exact Personal Details

All personal details, links, dates, projects, and services live in `src/data/`:

1. **`src/data/profile.js`** — Name, title, availability badge, email, WhatsApp number, GitHub, LinkedIn, About copy, and SEO defaults.
2. **`src/data/experience.js`** — Exact designation, employment dates, location, and responsibilities at Seclob Technologies.
3. **`src/data/projects.js`** — Project descriptions, case study sections, and optional `liveUrl` / `githubUrl`.
4. **`src/data/skills.js`** — Tech stack strip and skill categories.
5. **`src/data/services.js`** — Freelance service offerings.

### Adding Your Real Photo & Resume

- **Profile photo:** Save your square headshot as `public/images/profile/anandu.jpg`. The Hero and About pages detect it automatically.
- **Resume PDF:** Save your PDF as `public/resume.pdf`. The Resume button automatically downloads it once present.
- **Project screenshots:** Replace or add screenshots under `public/images/projects/` and update `src/data/projects.js`.

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Environment Variables

Copy `.env.example` to `.env.local` and configure:

```env
NEXT_PUBLIC_SITE_URL=https://your-domain.com
RESEND_API_KEY=your_resend_api_key
CONTACT_FROM_EMAIL=Portfolio Contact <onboarding@resend.dev>
CONTACT_TO_EMAIL=your-real-email@example.com
```

`RESEND_API_KEY` is read server-side inside `src/app/api/contact/route.js` and is never exposed to the browser.

## Deployment (Vercel)

1. Push this repository to GitHub.
2. Import the repository in Vercel.
3. Add `NEXT_PUBLIC_SITE_URL`, `RESEND_API_KEY`, `CONTACT_FROM_EMAIL`, and `CONTACT_TO_EMAIL` in Vercel Environment Variables.
4. Deploy.

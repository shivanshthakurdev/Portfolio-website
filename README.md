# Shivansh — Personal Portfolio

Personal portfolio for Shivansh, an Automation Engineer, Web Developer, and AI Solutions Builder.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Deploying to Vercel

This project is configured with `vercel.json` for zero-config static Vite deployment:

1. Push this repository to GitHub.
2. Import the repository in Vercel.
3. Vercel automatically detects **Vite**, runs `npm run build`, and serves `dist/`.
4. No environment variables are required for deployment.

## Editing Content

- Personal links, WhatsApp number, Gmail, profile photo, resume PDF, education, and certifications: `src/data/portfolioConfig.ts`
- Projects and case studies: `src/data/projects.ts`
- Services, skills, process timeline, and terminal lines: `src/data/content.ts`

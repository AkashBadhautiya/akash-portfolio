# Updating the portfolio

The content of the site is separate from the React layout. Edit these files:
- `src/content/profile.js`: name, headline, summary, portrait, resume, about, interests, social links and contact copy.
- `src/content/experience.js`: roles. Add another object to the array for a new job.
- `src/content/education.js`: qualifications and dates.
- `src/content/projects.js`: project cards, metrics, tags, dates and GitHub links.
- `src/content/research.js`: publications.
- `src/content/skills.js`: grouped skills.
- `src/main.jsx`: add, reorder, or remove section components; navigation follows this list.
- `src/components/Sections.jsx`: visual structure of sections.
- `src/styles.css`: styling and responsive layouts.

Replace `public/profile.webp` and `public/resume.pdf` to update your photo and resume.
Run `npm install` and `npm run dev` to preview, or `npm run build` for production.

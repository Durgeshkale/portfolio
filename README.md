# Durgesh Kale: portfolio

Next.js 15 + Tailwind CSS 4. Static, fast, deployed on Vercel.

## Update the site
Everything (text, projects, skills, links) is in **`src/content/site.ts`**.
Edit it, commit, push to GitHub, and Vercel redeploys automatically.

- Add a project link: uncomment/add `links: { code: "...", demo: "..." }` on that project.
- Replace the resume: overwrite `public/Durgesh_Kale_Resume.pdf` (keep the file name).
- After buying a domain, set `site.url` to `https://yourdomain`.

## Run locally
```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build check
```

# Rohit Rathod — Portfolio

A professional, purple-themed personal portfolio built with **React + Vite + Tailwind CSS** and animated with **Framer Motion**. Content is generated from `resume.tex`.

## Tech Stack

- React 18 + Vite
- Tailwind CSS 3
- Framer Motion (scroll animations)
- Lucide React (icons)

## Local Development

```bash
npm install
npm run dev      # start dev server at http://localhost:5173
npm run build    # production build into /dist
npm run preview  # preview the production build
```

## Editing Content

All resume content lives in a single file: `src/data/resume.js`. Update profile,
experience, projects, skills, education and certifications there.

## Deploy to GitHub Pages (automated)

This repo ships with a GitHub Actions workflow at `.github/workflows/deploy.yml`
that builds and deploys automatically on every push to `main`.

### One-time setup

1. Create a GitHub repository and push this project to the `main` branch:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio"
   git branch -M main
   git remote add origin https://github.com/rathodrohit12/<repo-name>.git
   git push -u origin main
   ```
2. On GitHub, go to **Settings → Pages**.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. Push to `main` (or re-run the workflow). Your site will be live at:
   `https://rathodrohit12.github.io/<repo-name>/`

> The Vite `base` is set to `./` (relative paths), so the build works on any
> repo name / subpath without further configuration.

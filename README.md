# Ansell Abraham: 3D Portfolio

A single-page portfolio built with **Vite + React + TypeScript**, **Three.js (react-three-fiber + drei)**, and **Tailwind CSS v4**.
The 3D scene ("Quantum meets Neural") is a decorative backdrop. Every piece of content is real HTML, so the site works with no WebGL, on low-power devices and with reduced motion.

## Contents

1. [Run locally](#run-locally)
2. [Project structure](#project-structure)
3. [How to update my portfolio (non-expert guide)](#how-to-update-my-portfolio)
4. [Replace the placeholders](#replace-the-placeholders)
5. [Contact form (optional)](#contact-form-optional)
6. [Deploy to Vercel](#deploy-to-vercel)
7. [Connect a custom domain](#connect-a-custom-domain)
8. [Deploy to GitHub Pages (alternative)](#deploy-to-github-pages-alternative)
9. [Accessibility and performance notes](#accessibility-and-performance-notes)

## Run locally

You need [Node.js](https://nodejs.org) 20 or newer.

```bash
npm install        # once, downloads dependencies
npm run dev        # starts http://localhost:5173
```

Other commands:

| Command             | What it does                                        |
| ------------------- | --------------------------------------------------- |
| `npm run build`     | Type-checks and creates the production build in `dist/` |
| `npm run preview`   | Serves the production build locally                 |
| `npm run lint`      | Runs ESLint (including accessibility rules)         |
| `npm run format`    | Formats all files with Prettier                     |

## Project structure

```
public/            favicon, og-image.png, robots.txt, sitemap.xml, resume PDF
src/
  data/content.ts  ALL text, links and lists (edit this one file)
  sections/        Hero, About, Experience, Projects, Skills, Education, Contact
  components/      Header, cards, modal, buttons, skill cloud, glass GPA tab...
  scene/           Three.js scene (particles, Bloch sphere, scroll camera)
  hooks/           reduced-motion, WebGL detection, scroll/pointer input, magnetic buttons
```

## How to update my portfolio

All wording lives in **`src/data/content.ts`**. You never need to touch the other files for normal updates.
Open it in any editor (VS Code is ideal). After saving, the page updates immediately if `npm run dev` is running.

### Add a new project

1. Open `src/data/content.ts` and find the line `export const projects: Project[] = [`.
2. Copy one whole project block, from the opening `{` to the closing `},`.
3. Paste it directly below the last project (before the final `];`).
4. Change the text inside the quotes:
   - `id`: a short unique word with no spaces, e.g. `'chatbot-demo'`
   - `title`, `summary`: the heading and the one-line description
   - `details`: one or more sentences shown in the pop-up
   - `tech`: the small tags, e.g. `['Python', 'LangChain']`
   - `github`, `demo`: your link in quotes, e.g. `'https://github.com/ansell27/my-repo'`. Write `null` (no quotes) if you don't have one yet; a yellow TODO badge shows instead.
   - `video`: a video file in `public/` (e.g. `'/demo.mp4'`) or `null`
5. Save. Keep all commas and quote marks exactly as in the example you copied.
6. To show it on the live site, follow [Publish changes](#publish-changes) below.

> The projects grid shows two cards per row, so an even number (4, 6...) looks tidiest.

### Edit a job entry

1. In `src/data/content.ts` find `export const experience: Job[] = [`.
2. Find the company you want. Change `company`, `year` or `location`.
3. **Job title:** replace `role: null,` with `role: 'Your title here',`. The TODO badge disappears.
4. Each line in `points: [ ... ]` is one bullet. Edit, delete or add lines (every line ends with a comma).
5. Save and publish.

### Replace the resume PDF

1. Name your new file exactly **`Ansell_Abraham_Resume.pdf`**.
2. Put it in the `public/` folder and choose **Replace** when asked.
3. Publish. The "Download Resume" button always points to that file.

### Publish changes

Once the project is connected to GitHub and Vercel (see below), publishing is:

```bash
git add .
git commit -m "Update portfolio"
git push
```

Vercel notices the push and redeploys automatically in about a minute.
(In VS Code you can also use the Source Control tab: type a message, press Commit, then Sync/Push.)

## Replace the placeholders

Anything unfinished shows a visible yellow **TODO** badge on the page. Full list:

| Placeholder | Where to fix it |
| --- | --- |
| Role title for Singularity Games (BattleBucks) | `content.ts` → `experience[0].role` |
| Role title for Eqsoft Business Solutions | `content.ts` → `experience[1].role` |
| GitHub / demo links for the 4 projects | `content.ts` → `projects[n].github` / `.demo` |
| Demo video slots | `content.ts` → `projects[n].video` |
| Resume PDF | add `public/Ansell_Abraham_Resume.pdf` |
| Gulf Indian School board and years (optional) | `content.ts` → `education.school.extra` |
| Site URL `https://ansell-portfolio.vercel.app` | `content.ts` → `site.url`, plus `index.html`, `public/robots.txt`, `public/sitemap.xml` (search for the URL) |
| Formspree ID (optional) | `.env`, see below |

## Contact form (optional)

The contact section always has an **Email me** button (a `mailto:` link). To also show an on-page form:

1. Create a free form at [formspree.io](https://formspree.io) and copy its ID (the part after `/f/` in the form URL).
2. Copy `.env.example` to `.env` and set `VITE_FORMSPREE_ID=your_id`.
3. On Vercel add the same variable (Project → Settings → Environment Variables) and redeploy.

If the variable is empty the form is simply hidden.

## Deploy to Vercel

1. Create an empty repository on GitHub (no README).
2. In this folder run:
   ```bash
   git remote add origin https://github.com/ansell27/YOUR-REPO.git
   git add .
   git commit -m "Initial portfolio"
   git push -u origin main
   ```
3. Go to [vercel.com/new](https://vercel.com/new), sign in with GitHub and **Import** the repository.
4. Vercel detects Vite automatically (build `npm run build`, output `dist`; `vercel.json` already sets this). Click **Deploy**.
5. From now on, every `git push` to `main` redeploys automatically; other branches get preview URLs.
6. After you know your final URL, update it as listed in [Replace the placeholders](#replace-the-placeholders), then push again.

## Connect a custom domain

1. In Vercel open your project → **Settings → Domains → Add**, and enter your domain (e.g. `ansellabraham.dev`).
2. Vercel shows the DNS records to create at your domain registrar. Usually an `A` record `76.76.21.21` for the root domain and a `CNAME` `cname.vercel-dns.com` for `www`. Use exactly the values Vercel displays.
3. Wait for DNS to propagate (minutes to a few hours). Vercel issues the HTTPS certificate automatically.
4. Update the site URL in the places listed above and push.

## Deploy to GitHub Pages (alternative)

1. In `vite.config.ts` add `base: '/YOUR-REPO/'` to the config.
2. Run `npm run build`, then publish the `dist/` folder (for example with the `gh-pages` package or a GitHub Actions workflow).
3. Note the canonical/OG URLs must then use your `github.io` address.

## Accessibility and performance notes

- Respects `prefers-reduced-motion`. The WebGL scene, camera travel, parallax, tilt, magnetic buttons and scramble text are all off, leaving a static gradient background.
- Header button **3D effects** toggles all motion and remembers your choice (localStorage).
- Falls back to the static gradient background when WebGL is missing or the device reports ≤ 2 CPU threads/GB memory.
- The canvas is `aria-hidden`; projects, skills and experience are real headings and lists. Skills have a 2D list next to the 3D cloud.
- The 3D bundle is lazy-loaded after first paint. Particles are instanced as a single `Points` draw call (6 000 on desktop, 1 800 on mobile), device pixel ratio is capped at 2 and rendering stops when the tab is hidden.
- The glass lens that bends content behind it uses an SVG displacement filter in `backdrop-filter`, which only Chromium browsers render. Other browsers show a plain glass bubble.

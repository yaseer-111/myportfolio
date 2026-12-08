# Mohammed Yaseer — Personal Portfolio

Personal portfolio site built as a self-contained HTML application with a central `SITE_CONFIG` block for content, assets, and links.

## Project Structure

- `personal_portfolio.html` — Main portfolio page and `SITE_CONFIG` configuration.
- `slow-network.html` — Playable 16:9 8-bit anti-gravity endless runner ("Slow Network... Loading 404") inspired by the Chrome offline game.
- `sw.js` — Service Worker that caches `slow-network.html` and serves it automatically on offline navigation.
- `404.html` — Custom Vercel 404 page embedding `slow-network.html`.
- `vercel.json` — Maps `/` to `/personal_portfolio.html`, configures Service Worker revalidation, and sets security headers.
- `assets/favicon.svg` — Browser tab monogram icon (`MY`).
- `assets/slow-network-runner.png` — Static 1920×1080 pixel-art render of the anti-gravity runner scene.
- `assets/MOHAMMED_YASEER_CV.pdf` — Starter resume PDF linked in `SITE_CONFIG.resume.fileUrl` (replace with your updated CV PDF anytime).
- `robots.txt` — Standard search crawler configuration.
- `.gitignore` — Ignores `.vercel/`, OS files, `.env*`, and `node_modules/`.

## Customizing Content & Assets

Open `personal_portfolio.html` and edit the `SITE_CONFIG` object:

1. **Portrait Photo**: Save your cutout portrait image as `assets/yaseer.png` and set `heroPortrait: "./assets/yaseer.png"`. Leave it as `""` to keep the interactive layered silhouette SVG.
2. **Resume PDF**: Replace `assets/MOHAMMED_YASEER_CV.pdf` with your latest CV file (or update `resume.fileUrl`).
3. **Social Links & Email**: Update `socials.email.address` and set `active: true` with your profile URLs for LinkedIn, GitHub, Instagram, and YouTube.

## Local Preview & Deployment

- **Local preview**: Run `npm run dev` and open `http://127.0.0.1:3000/` (serves `personal_portfolio.html` at `/` and `404.html` for missing paths, matching Vercel).
- **Deploy to Vercel**: Push to GitHub and import the repository in Vercel, or run `vercel` in this directory (`vercel.json` routes `/` automatically).

# Pavan — renderedby.pk

The portfolio of **Pavan** ([@renderedby.pk](https://instagram.com/renderedby.pk)): video editor, motion designer and 3D artist.

A minimal, single-page site: plain HTML, CSS and JavaScript, built with Vite. No frameworks and no web fonts, so it loads fast on slow connections.

## Sections

Hero · Selected reels · Posters & key art · Services · Clients · About · Contact

All content (reels, posters, services, clients, stats) lives in [`src/data.js`](src/data.js).

## Built for slow internet

- **Video downloads start on tap.** Selected reels have fast-start MP4s in 720p, 480p and 270p (about 0.2 Mbps). Motion and films use 720p and 480p.
- **Auto** starts at 480p on 3G or below 2 Mbps. It picks 270p where available on 2G, below 0.7 Mbps or with browser data saving enabled. After a 2.5-second stall it steps down one level and resumes. **HD** and **Data saver** select the highest and lowest available quality respectively.
- **Posters are WebP:** ~30 KB thumbnails in the grid, lazy-loaded; the sharp version loads only in the lightbox.

## Adding work

```bash
npm install
# reels → public/media/reels/<name>-720.mp4, -480.mp4, -270.mp4, .webp
node scripts/media.mjs "path/to/reel.mp4" my-reel-name
# posters → public/media/posters/<id>.webp and thumb/<id>.webp (edit MAP in the script for new files)
node scripts/posters.mjs "path/to/Posters"
```

Then add the entry to `REELS` or `POSTERS` in `src/data.js`.

## Run

```bash
npm run dev      # http://127.0.0.1:5195
npm run build    # → dist/
```

Deployed on Vercel (`vercel.json`) and GitHub Pages (`.github/workflows/pages.yml`) from `main`.

Older films are archived in `assets/videos/` (not deployed).

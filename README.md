# Pavan — renderedby.pk

The portfolio of **Pavan** ([@renderedby.pk](https://instagram.com/renderedby.pk)): video editor, motion designer and 3D artist.

A minimal, single-page site: plain HTML, CSS and JavaScript, built with Vite. No frameworks and no web fonts, so it loads fast on slow connections.

## Sections

Hero · Selected reels · Posters & key art · Services · Clients · About · Contact

All content (reels, posters, services, clients, stats) lives in [`src/data.js`](src/data.js).

## Built for slow internet

- **Reels download nothing until tapped.** Each reel ships as a 720p file (~1.3 Mbps) and a 480p file (~0.6 Mbps), both with `faststart` so playback begins after the first few hundred KB.
- **Auto quality:** the 480p file is used on 2G/3G, Data Saver, or a measured downlink under 1.5 Mbps. If 720p stalls for 2.5 s mid-play, it drops to 480p from the same moment. Visitors can also pick **HD** or **Data saver** by hand.
- **Posters are WebP:** ~30 KB thumbnails in the grid, lazy-loaded; the sharp version loads only in the lightbox.

## Adding work

```bash
npm install
# reels → public/media/reels/<name>-720.mp4, -480.mp4, .jpg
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

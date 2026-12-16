# Portfolio

A Swiss-grid × pixel-tech portfolio for GitHub Pages. Plain HTML/CSS/JS, so there's no build step.

## Files
All files live at the TOP LEVEL of the repo (no folders), so uploads can't get misplaced:
```
index.html          ← home page (name, work grid, about, contact)
case-spotify.html   ← Spotify case study
case-spring.html    ← Spring Environmental case study
case-study.html     ← blank template for future case studies
resume.html         ← resume page   ·  resume.pdf ← the Download PDF button
style.css · main.js ← all styles and animation
*.jpg               ← case study images (spotify-*, spring-*)
```
Put new images at the top level too, and reference them by name, e.g. <img src="my-app.jpg">.

## Put it online (GitHub Pages)
1. Create a repo named **`yourusername.github.io`** (gives you that URL), or any name (URL becomes `yourusername.github.io/reponame`).
2. Upload these files to the repo root (drag‑and‑drop on github.com works, via "Add file → Upload files").
3. Go to **Settings → Pages → Source: Deploy from a branch → `main` / root → Save**.
4. Wait ~1 minute, then visit your URL.

## Customize
- **Name/text:** search `Your Name`, `yourname`, `you@email.com` and replace them.
- **Colors:** edit `--blue`, `--blue-soft`, `--lime` at the top of `style.css`.
- **Pixel grid look:** change `CELL` (square size) and `THRESHOLD` (density) at the top of `main.js`.
- **Add a project:** copy a `<li class="card">` block in `index.html`. Set `data-cat` to `ux`, `games`, or `graphic`.
- **Swap a placeholder image:** replace `<div class="ph ph--dither"></div>` (any `ph--…`)
  with `<img src="my-image.jpg" alt="Describe the image">`. The "your image here" sticker goes away on its own.
- **Your photo:** same swap inside the About section.
- **Resume:** add `resume.pdf`.
- **Games:** embed itch.io widgets or YouTube trailers in the case study (see the comment in the template). Unity WebGL builds can also go in a folder in this repo.

Tip: export images as `.jpg`/`.webp` around 1600px wide so the site stays fast.
- case-vr.html
- case-kiosk.html
- vr-medbay-scene.jpg
- vr-task-hierarchy.jpg
- vr-hand-grab-pose.jpg
- case-overruled.html
- unity-embed.js (plays both games)
- overruled.loader.js
- overruled.framework.js
- overruled.data.gz.part0
- overruled.wasm.gz.part0, overruled.wasm.gz.part1
- overruled-*.jpg (7 screenshots)
- kiosk.loader.js, kiosk.framework.js
- kiosk.wasm.gz.part0, kiosk.wasm.gz.part1
- kiosk.data.gz.part0 to kiosk.data.gz.part2
- kiosk-home.jpg, kiosk-leon.jpg, kiosk-ethan.jpg
- gfx-*.jpg and cc-*.jpg (poster wall, 21 images)
- case-aivacare.html + aiva-*.jpg
- spotify-persona-*.jpg, spotify-ia.jpg, spotify-final-*.jpg
- overruled-core-loop/meters/ending/difficulty/twist/teaches/fairness.jpg
- posters.html (poster wall page)
- me.jpg (About photo)

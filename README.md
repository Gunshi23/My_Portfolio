# Gunshika Agarwal — Portfolio

The portfolio is a static site made from the components in `src/`. It loads React, HTM, Three.js, Tailwind Play CDN, and the display fonts from public CDNs. It does not need Node or npm; an internet connection is needed when the page loads.

## Run locally

Open PowerShell in this folder and run:

```powershell
py -m http.server 4173
```

Then open `http://localhost:4173` in a browser. Stop the server with `Ctrl+C`.

## Main files

- `index.html` — page shell and script loading order
- `src/data/portfolioData.js` — editable profile, project, experience, and skill content
- `src/components/` — page sections and interactions
- `src/styles/main.css` — editorial design system and responsive styles
- `assets/` — supplied banner and portrait crops
- `design-reference/` — reference images; they are not displayed on the portfolio
- `Gunshika Agarwal.pdf` — résumé
- `project1.png`–`project6.png` — existing project screenshots

`legacy/` preserves the previous ZIP page and the interim static draft.

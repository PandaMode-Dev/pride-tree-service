# Pride Tree Service Inc. — Website

Static marketing site for **Pride Tree Service Inc.**, a locally owned tree-care
business serving Ocala, FL and the surrounding Marion County area.

**Services:** tree trimming, tree removal, stump grinding, chipping & cleanup,
pressure washing, bobcat/tractor work, grounds maintenance.

- **Address:** 4225 SE 58th Pl, Ocala, FL 34480
- **Phone:** (352) 572-2510

---

## Tech

Pure HTML, CSS, and vanilla JavaScript — no build step, no dependencies.

```text
pride-tree-service/
├── index.html       # Page markup
├── styles.css       # Theme, layout, animations
├── app.js           # Nav toggle, tabs, scroll reveal, back-to-top
├── assets/          # Stock photos used in the hero and gallery
└── README.md
```

## Run locally

Just open `index.html` in a browser. Or, for the cleanest experience (the map
iframe and `loading="lazy"` behave better over http), serve the folder:

```bash
# Python 3
python -m http.server 8000

# Node (npx)
npx serve .
```

Then visit http://localhost:8000.

## Deploy — GitHub Pages

1. Push this repo to GitHub (see below).
2. In the repo, go to **Settings → Pages**.
3. Under **Build and deployment → Source**, pick **Deploy from a branch**.
4. Branch: `main`, folder: `/ (root)`. Click **Save**.
5. Wait ~1 minute — your live URL appears at the top of the Pages settings
   (`https://<username>.github.io/pride-tree-service/`).

## Editing content

Most text lives directly in `index.html`:

- **Phone / address / hours**: search for `3525722510` or `4225 SE 58th Pl`
- **Services**: the `<section id="services">` block (core 3) and
  `<section id="specialties">` (extras)
- **Process (3 steps)**: `<section id="how">`
- **Gallery photos**: `<section id="gallery">` — swap files in `assets/`
- **FAQ**: `<section id="faq">`
- **Reviews**: `<section id="reviews">` — the Testimonials tab cards can be
  replaced with real customer quotes as they come in.

Colors, fonts, and spacing are defined as CSS variables at the top of
`styles.css` (the `:root` block).

## Notes on imagery

The gallery currently uses stock preview PNGs. For production, either license
the originals or swap in real job photos. File names (`chipping-driveway.png`,
`chainsaw-trimming.png`, `bucket-truck-removal.png`, `chipping-branches.png`)
are drop-in replacements — keep the same filename and no HTML changes needed.

## License

All rights reserved — content and brand are property of Pride Tree Service Inc.

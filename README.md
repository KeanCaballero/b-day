# ✦ For Mariel — a birthday present you open

A small, fully static, interactive birthday experience for **Mariel** (September 18, 2026), set in an original
glowing slime-and-magic fantasy world inspired by the Stitch design.

**The story:** a magical gift → it opens with light and the first song → _Happy Birthday, Mariel!_ →
four memory crystals (the real photos) → _“Your story continues… But there’s one more thing.”_ →
a glowing cake: make a wish, the candles go out, the second song begins → a personal message → the final
_Happy Birthday, Mariel_ with Rimuru the slime companion (“Level up complete.”) and a replay button.

Built with Vite + React + TypeScript and plain CSS. No backend, no database, no external services —
fonts, photos and songs are all bundled locally, so it runs anywhere GitHub Pages can serve files.

---

## ✏️ Personalize it — one file

Everything personal lives in **[`src/config/birthday.ts`](src/config/birthday.ts)**:

| Section    | What you can change                                                                   |
| ---------- | ------------------------------------------------------------------------------------- |
| `mariel`   | name, birthday text, browser-tab title, **the birthday message**, optional signature  |
| `memories` | the 4 photos, their titles, captions, optional dates and badges (“A favorite”)        |
| `songs`    | the two songs, their titles as shown in the player, loop and volume                   |
| `messages` | every other line: gift screen, buttons, memories, interlude, wish, finale, Rimuru’s lines, chapter names |

> The memory titles/captions are gentle placeholders based on what each photo shows — replace them with your
> own words, and add real dates if you like (leave `date: ''` to hide it).

### Swapping photos or songs

- Photos live in `src/assets/photos/` as two WebP sizes (`-1440` and `-720`). Keep the `width`/`height` in the
  config in sync with the large file, and adjust `focus` (CSS `object-position`) if a crop cuts off faces.
- Songs live in `src/assets/audio/`. Update the import at the top of `birthday.ts` if the filename changes.
- `messages.final.photoIndex` picks which memory photo sits beside the message (0–3).

---

## Run it locally

```bash
npm install
npm run dev
```

Then open http://localhost:5173. While developing you can jump straight to a scene to check your edits:
`/?scene=birthday`, `memories`, `interlude`, `wish`, `message`, `finale`
(this shortcut only exists in dev — the published site always starts at the present).

### Checks

```bash
npm run check     # TypeScript + oxlint
npm run build     # type-check and build the static site into dist/
npm run preview   # serve the production build locally
```

---

## Publish on GitHub Pages

The build uses relative asset paths (`base: './'` in `vite.config.ts`), so it works under any repository name
(`https://<you>.github.io/<repo>/`) with no extra configuration.

1. Create a GitHub repository and push this folder to its `main` branch.
2. In the repository: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. Every push to `main` runs [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), which installs,
   type-checks, lints, builds, and deploys `dist/`. The page URL appears in the workflow run summary.

Prefer not to use Actions? Run `npm run build` and publish the contents of `dist/` on any static host
(or a `gh-pages` branch) — the files are self-contained.

**Privacy:** GitHub Pages sites are public to anyone who has the link. The page asks search engines not to
index it (`noindex`), but treat the link like a private note — share it only with Mariel.

---

## Notes

- **Music** never starts until Mariel interacts: opening the gift starts _Happy Birthday, Mariel_, and making the
  wish crossfades to _Make a Wish_. The small player (top-right) can pause or mute at any time, and the story works
  fully without sound. If a browser blocks audio, the player shows “Tap play to listen”. On iPhone, the ring/silent
  switch can mute web audio.
- **Accessibility:** everything is reachable by keyboard (arrow keys move between memories), scene changes move
  focus to the new heading, photos have descriptions, and `prefers-reduced-motion` swaps the big animations for
  gentle fades.
- **Performance:** animations are CSS (transform/opacity) — no particle engine, no animation libraries.
  Photos are optimized WebP (≈30–110 KB each) and load at the right size for the screen.

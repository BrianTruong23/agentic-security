# Single-Agent AI Security — Research Direction Brief

A one-page website that displays a sourced research-direction brief for a CSSE PhD
student exploring single-agent AI security. Every claim links to the primary source
that supports it; conclusions I drew rather than ones a source states outright are
tagged `[inference]`.

## Run it

```bash
npm install
npm run dev
```

`npm run dev` binds to **local and network** (Vite `--host`). The terminal prints two URLs:

```
  Local:   http://localhost:5173/
  Network: http://192.168.x.x:5173/   <- open this from your phone / another laptop on the same Wi-Fi
```

Build a static copy with `npm run build` (output in `dist/`), preview it on the
network with `npm run preview`.

## Deploy to GitHub Pages

Live target: **https://briantruong23.github.io/agentic-security/**

Deployment is automated via `.github/workflows/deploy.yml` (build with Vite →
publish to Pages) on every push to `main`. One-time setup in the GitHub repo:

> **Settings → Pages → Build and deployment → Source: "GitHub Actions"**

After that, each push to `main` rebuilds and redeploys. The Vite `base` is set to
`/agentic-security/` for builds only, so the project-site URL resolves correctly
while `npm run dev` stays at `/`.

## What's inside

| File | Purpose |
|------|---------|
| `src/data.js` | All findings as data — edit text/links/scores here |
| `src/main.js` | Vanilla-JS renderer (nav, scroll-spy, copy buttons) |
| `src/styles.css` | Styling |
| `index.html` | Shell |

## Sections

00 Verdict · 01 External academia · 02 Auburn · 03 USENIX Security ·
04 SoKs & trends · 05 Industry · 06 Three directions (scored) ·
07 Recommendation & the SoK call · 08 Who to contact · 09 Two-week plan ·
10 Outreach drafts.

## Sourcing note

Built from web search of primary sources (arXiv, USENIX, NeurIPS, vendor pages) on
2026-12-04. arXiv IDs follow the `YYMM` convention. Verify `[inference]`-tagged
affiliations and the two USENIX proceedings-PDF entries against official program
pages before citing.

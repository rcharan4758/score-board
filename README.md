# The Score Board — GTA VI Money Method Tracker

A community-ranked tracker for cash-per-hour grind methods. Built as a PWA
so it can run in any browser and be packaged for the Microsoft Store.

**This is an unofficial fan project, not affiliated with or endorsed by
Rockstar Games or Take-Two Interactive.** No Rockstar IP, art, logos, or
trademarks are used — categories are generic genre terms (heist, business,
contract), and all current data is placeholder until the game launches
and real community submissions come in.

## Run it locally

```bash
npm install
npm run dev
```

Opens at http://localhost:5173

## Build for production

```bash
npm run build
npm run preview   # sanity-check the build locally
```

Output goes to `dist/`.

## What's here

- `src/features/methods/methodsSlice.js` — Redux Toolkit slice: methods list,
  sort (cash/hr, votes, setup cost), category filter, submit, upvote/downvote.
- `src/components/Ticker.jsx` — the odometer-style top-method readout.
- `src/components/MethodCard.jsx` — individual method "case file" card.
- `src/components/SubmitForm.jsx` — community submission form.
- `src/data/seedMethods.js` — placeholder data. **Replace this with real
  methods (or wire up a backend) once GTA VI launches.**

## Current limitation: no backend yet

Right now all data lives in browser memory (Redux state) and resets on
reload — there's no persistence or shared community data. Before this is
genuinely useful you'll want one of:

- A lightweight API (fits your Spring Boot background) backed by a small
  database, with endpoints for listing/submitting/voting on methods.
- Or a fully serverless version: API Gateway + Lambda + DynamoDB, which
  also doubles as solid hands-on practice for the AWS Certified Developer
  Associate exam.

Either way, the frontend here is already structured to swap `seedMethods.js`
and the slice's local mutations for real `fetch` calls — the component
layer doesn't need to change.

## Deploy to GitHub Pages (live URL for testing)

This repo is already wired with a GitHub Actions workflow
(`.github/workflows/deploy.yml`) that builds and deploys automatically on
every push to `main`. To go live:

1. Create a new **public** GitHub repo named exactly `score-board` under
   your account (the base path in `vite.config.js` is hardcoded to
   `/score-board/` to match — if you rename the repo, update `repoBase`
   in `vite.config.js` to match).
2. Push this project to it:
   ```bash
   git init
   git add .
   git commit -m "feat: initial score board app"
   git branch -M main
   git remote add origin https://github.com/<your-username>/score-board.git
   git push -u origin main
   ```
3. On GitHub: **Settings → Pages → Build and deployment → Source**, select
   **GitHub Actions**. (You only need to do this once — after that, every
   push redeploys automatically.)
4. Check the **Actions** tab — the "Deploy to GitHub Pages" workflow runs
   automatically and finishes in under a minute.
5. Your live URL: `https://<your-username>.github.io/score-board/`

That URL is a real public PWA — use it directly in PWABuilder for the
Microsoft Store packaging step below.

## Packaging for the Microsoft Store

1. Go to [PWABuilder](https://www.pwabuilder.com) and enter your GitHub
   Pages URL from above. It will validate the manifest and service worker.
2. Choose the Windows package option. PWABuilder generates an MSIX package
   you can submit directly through the
   [Microsoft Partner Center](https://partner.microsoft.com/dashboard) —
   you'll need a (one-time, low-cost) developer account there.
3. Submission goes through Microsoft's standard app review before it's
   listed.

## Before monetizing

Rockstar's creator/IP policies explicitly restrict commercial use of their
trademarks and game content. Keep this app's branding, art, and copy fully
original (as it is now) and monetize through ads or a "remove ads" IAP
rather than anything that looks like it's selling access to Rockstar's IP.

### Pricing

Skip a flat upfront price — free GTA companion tools are everywhere, and a
paywall on launch day reads as "paying for GTA content," which is exactly
what Rockstar's policy is touchy about. Better pattern: free core app with
ads (Microsoft Advertising or a web ad network), plus an optional one-time
"remove ads / unlock pro filters" in-app purchase, roughly $1.99–$4.99,
once you've got real usage data to justify it.

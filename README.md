# D&D Magic Shop

[![Open the shop](https://img.shields.io/badge/%F0%9F%A7%99_Open_the_shop-rakiir.github.io%2Fdndmagicshop-6f42c1?style=for-the-badge)](https://rakiir.github.io/dndmagicshop/)

**Play it now: https://rakiir.github.io/dndmagicshop/** (free, hosted on GitHub Pages, works on phones too)

A DM tool for D&D 5e, written in Angular. It generates 10 random magic items, each bound to one of **361 spells**, for a shop your players can visit. Clicking an item's name opens the spell's page on D&D Beyond.

The app runs entirely in the browser. There is no backend or database, so the built files can be hosted on any static host (GitHub Pages, Netlify, an S3 bucket, and so on).

## Features

- **Spell level:** pick a minimum and maximum spell level (Cantrip to 9) from the drop-downs at the top.
- **Open Shop:** restocks every item and picks a new greeting and stat block for the shop owner.
- **Re-Shuffle:** replaces that one item. If you changed the spell level range, only the reshuffled item uses the new range.
- **Roll Initiative:** opens a random stat block for the shop owner in a new tab, in case your players pick a fight or get caught stealing. It is one of: Commoner (CR 0), Guard (CR 1/8), Acolyte (CR 1/4), Knight (CR 3) or Mage (CR 6).

## Development

You need Node.js 22.22 or newer (or 24.15+).

```bash
npm install
npm start        # dev server at http://localhost:4200
npm test         # unit tests
npm run build    # production build in dist/dndmagicshop/browser
```

The CI workflow runs the unit tests and a build on every pull request and push to `master`. The deploy workflow runs the tests too, so a failing test never reaches GitHub Pages.

To host the build under a sub-path, such as GitHub Pages at `/dndmagicshop/`, build with `npx ng build --base-href /dndmagicshop/`.

## Hosting (GitHub Pages)

The live site is rebuilt and published automatically by `.github/workflows/deploy-pages.yml` on every push to `master`. It costs nothing for a public repository.

One-time setup: in the repo go to **Settings → Pages** and set **Source** to **GitHub Actions**. After that, any push to `master` (or a manual run from the **Actions** tab) updates the site within a minute or two. In a fork, the site appears at `https://<your-username>.github.io/dndmagicshop/`.

# Rosxtine — topper catalogue

React + Vite + Tailwind. A static site: no database, no backend, no admin
panel, no laptop needed.
Once it is on Vercel, the iPad just opens a web address.

Everything the shop shows lives in one file: **`src/data/cakes.js`**.

---

## Putting it online (once)

1. Push this `site` folder to a GitHub repository.
2. Go to [vercel.com](https://vercel.com), **Add New → Project**, pick the repo.
3. Vercel detects Vite on its own. If it asks, the settings are:
   - Framework preset: **Vite**
   - Build command: `pnpm build`
   - Output directory: `dist`
   - **Root directory: `site`** — only if you pushed the whole `ROXTINE`
     folder rather than just this one.
4. Press **Deploy**. You get an address like `rosxtine.vercel.app`.

From then on, every `git push` redeploys by itself.

## Opening it on the iPad

Open the address in Safari, then **Share → Add to Home Screen**. It launches
full-screen with no address bar, like an app, with the Rosxtine cake as its
icon. It does not need your laptop, and it does not need to be on the shop
Wi-Fi — any internet connection works.

This is also the only way to get full screen on an iPad. Safari will not let
a web page hide its own bars, so there is no button for it.

## It keeps working without internet

The first time it loads, the page quietly saves itself to the iPad — the
layout, the fonts, the logo, and all the topper photos. After that it opens
instantly and keeps working if the shop Wi-Fi drops.

The photos are fetched in the background a few seconds after the first
visit, so that visit is never slowed down waiting for 11 MB. Give it a
minute on a good connection before relying on it offline.

When you push a change, the next time the iPad is online it picks up the new
version and reloads itself once. Nothing to clear, nothing to reinstall.

---

## Adding or changing a topper

Open **`src/data/cakes.js`**. There is a worked example in the comment at the
top and fourteen real entries below it to copy from.

1. Put the photo in `public/img/cakes/`
2. Add a block to the `CAKES` list:

```js
{
    slug: 'gold-number-six',
    title: 'Gold Number Six',
    category: 'Birthday',
    price: 420,                 // or null for "Ask us for a price"
    available: true,            // false = shown greyed out, "Sold out"
    featured: false,            // true = appears in the standby screen
    tags: ['gold', 'number'],   // the search box looks at these too
    description: 'Brushed gold number on a slim pick.',
    images: [
        { w: 1600, h: 2000, lqip: null, sizes: [
            { size: 'large', file: 'gold-six.webp', w: 1600 },
        ] },
    ],
},
```

3. `git push`. Vercel rebuilds in about a minute.

**The grid sorts itself A–Z by title**, so where you paste the block makes no
difference. Sold-out toppers always drop to the end.

`w` and `h` are the photo's real pixel dimensions. They are not decorative —
they reserve the right space so the page does not jump while photos load.

### The shop name, and how long until standby

Same file, the `SHOP` block near the top:

```js
export const SHOP = {
    name: 'Rosxtine',
    tagline: 'Theme cakes on the go',
    currency: '₱',
    standbyAfterSeconds: 20,   // idle time before the standby screen
    secondsPerSlide: 7,
};
```

### Categories

The `CATEGORIES` list controls the filter chips and their order. A topper's
`category` has to match one of them exactly, or be `null`.

### Photos

Any web image works, but WebP around 1600px wide is the sweet spot. The ones
here are already converted. `lqip` is the tiny blurred preview shown while a
photo loads — leave it `null` on new photos and you simply get a plain
coloured box instead, which is fine.

---

## Running it on your own machine

```
pnpm install        # once
pnpm dev            # live preview while editing
pnpm dev --host     # same, but reachable from the iPad on your Wi-Fi
pnpm build          # produce dist/
pnpm preview        # check the built version
```

This project uses **pnpm**. Do not run `npm install` in it: you would get a
second lockfile, and Vercel picks its package manager by looking at which
lockfile is present.

## How the code is laid out

```
index.html              the loading screen, as plain HTML (see below)
src/
  main.jsx              mounts React, dismisses the loading screen
  App.jsx               page shell and all the filter state
  index.css             fonts, design tokens, every animation
  data/cakes.js         <- the catalogue. The only file you normally edit
  lib/catalog.js        turns that data into what the UI needs, once
  components/
    Header.jsx          shop name, search box, category chips
    CakeCard.jsx        one card in the grid
    Photo.jsx           blur-up image, used everywhere
    DetailModal.jsx     the full-screen panel
    Standby.jsx         the attract loop
    CakeArt.jsx         the standby cake drawing
  hooks/
    useFlipGrid.js      slides cards to new positions when filtering
    useIdle.js          "nobody has touched this for N seconds"
    useScrollLock.js    freezes the page behind the modal
    useReveal.js        staggered fade-in on scroll
public/img/cakes/       the photos
```

**Why the loading screen is in `index.html` and not a component:** it is
markup plus CSS only, so the cake is on screen in the very first frame,
before the React bundle has even been fetched. A React loading screen would
only appear *after* the thing it is meant to cover. React just fades it out
when the catalogue is ready.

---

## What's on screen

**Loading screen.** A cake builds itself tier by tier and a gold topper drops
onto it. It is plain CSS and inline SVG, so it appears on the first frame
before any JavaScript loads, and it waits for the animation to finish rather
than guessing at a timer. If JavaScript ever fails entirely, CSS removes it
after six seconds so nobody gets stuck.

**Catalogue.** A–Z, square cards, live search over titles, categories and
tags, and category chips. Filtering animates the cards into their new
positions rather than snapping. Photos fade up from a blurred placeholder.

**Detail panel.** Fixed size, never taller than the screen. Swipe down to
dismiss on a tablet, Escape on a desktop, arrows or sideways swipe between
photos. The page behind is frozen while it is open.

**Standby.** After 90 seconds of nobody touching it, the screen fades to a
floating cake with a flickering candle, over slowly drifting blurred photos of
featured toppers. Any touch brings the catalogue straight back to where it
was. It reuses the same two background layers all day, so it does not leak
memory on a tablet left running.

Everything respects the device's "reduce motion" accessibility setting.

---

## Honest notes

- The photos are **Pexels stock images**, free for commercial use, but they
  are other people's cakes. Replace them with your own before customers see
  this.
- Tested in Chrome at iPad-landscape size (1180x820). Not yet tested on a real
  iPad, in Safari, or in portrait - worth ten minutes before you rely on it.
- There is no way to edit the catalogue from the iPad. That is the trade for
  having no backend: changes happen in this file and go live through `git
  push`.

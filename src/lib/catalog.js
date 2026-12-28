import { CAKES, CATEGORIES, SHOP } from '../data/cakes.js';

const IMG_BASE = '/img/cakes/';

function formatPrice(n) {
    if (n === null || n === undefined || n === '') return null;
    const v = Number(n);
    if (Number.isNaN(v)) return null;

    return SHOP.currency + v.toLocaleString('en-US', {
        minimumFractionDigits: v % 1 === 0 ? 0 : 2,
        maximumFractionDigits: 2,
    });
}

function normaliseImage(img) {
    const sizes = img.sizes || [];

    // A small source makes several sizes point at one file, so declare each
    // file once at its true width. Otherwise the browser may pick a 400px
    // file believing it is 2400px wide.
    const widest = new Map();
    for (const s of sizes) {
        const url = IMG_BASE + s.file;
        widest.set(url, Math.max(widest.get(url) || 0, s.w));
    }

    const pick = (name) => {
        const hit = sizes.find((s) => s.size === name);
        return hit ? IMG_BASE + hit.file : null;
    };

    const any = (...names) => names.map(pick).find(Boolean) ?? null;

    return {
        srcset: [...widest].map(([url, w]) => `${url} ${w}w`).join(', '),
        lqip: img.lqip || null,
        w: img.w ?? null,
        h: img.h ?? null,
        card: any('medium', 'large', 'full', 'thumb'),
        full: any('large', 'full', 'medium', 'thumb'),
    };
}

function normalise(c) {
    const images = (c.images || []).map(normaliseImage);

    return {
        slug: c.slug || c.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''),
        title: c.title,
        category: c.category || null,
        price: c.price ?? null,
        priceText: formatPrice(c.price),
        description: c.description || '',
        tags: c.tags || [],
        available: c.available !== false,
        featured: !!c.featured,
        images,
        cover: images[0] || null,
        // Pre-built lowercase haystack: search is then a substring test per
        // keystroke rather than four toLowerCase() calls per card.
        haystack: [c.title, c.category, (c.tags || []).join(' ')]
            .filter(Boolean)
            .join(' ')
            .toLowerCase(),
    };
}

/**
 * A–Z, with anything sold out sinking to the bottom.
 *
 * Entries are filtered before use, because cakes.js is edited by hand.
 *
 * A doubled comma leaves a hole in the array. Reading .slug off that hole
 * used to throw during render and take the whole shop to a blank screen —
 * filter skips holes outright, so they are simply dropped now. An entry
 * that is explicitly empty, or has no title, is dropped with a warning.
 * Either way one bad entry costs you that entry, not the shop.
 */
const usable = CAKES.filter((c, i) => {
    if (!c || typeof c !== 'object') {
        console.warn(`cakes.js: entry ${i} is empty and was skipped.`);
        return false;
    }
    if (!c.title) {
        console.warn(`cakes.js: entry ${i} has no title, so it was skipped.`);
        return false;
    }
    return true;
});

export const cakes = usable
    .map(normalise)
    .sort((a, b) => {
        if (a.available !== b.available) return a.available ? -1 : 1;
        return a.title.localeCompare(b.title, 'en', { sensitivity: 'base' });
    });

export function matches(cake, query, category) {
    if (category && cake.category !== category) return false;
    if (query && !cake.haystack.includes(query)) return false;
    return true;
}

/**
 * Photos for the standby loop: every topper, not just the featured ones.
 * Sold-out ones are left out, since the attract screen should not advertise
 * something a customer cannot order.
 */
export const standbySlides = usable
    .filter((c) => c.available !== false)
    .map((c) => {
        const img = c.images?.[0];
        if (!img) return null;

        const big = img.sizes?.find((s) => s.size === 'full')
            || img.sizes?.find((s) => s.size === 'large')
            || img.sizes?.[0];

        return big ? { src: IMG_BASE + big.file, title: c.title } : null;
    })
    .filter(Boolean);

export { CATEGORIES, SHOP };

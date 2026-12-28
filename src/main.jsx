import { StrictMode, useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';

import './index.css';
import App from './App.jsx';
import { SHOP } from './lib/catalog.js';
import { registerServiceWorker } from './registerSW.js';

document.title = SHOP.name;

/** Hard ceiling: nobody waits on the loading screen longer than this. */
const LOADER_MAX_MS = 5000;

/**
 * Wait for the cake to finish building itself.
 *
 * Not a fixed timer. CSS animations do not start their clock until the
 * document's first paint, which on a cold load can be a second or more after
 * this script runs — timing by stopwatch would cut the topper off mid-drop.
 */
function loaderAnimationsDone() {
    const el = document.getElementById('loader');
    if (!el || typeof el.getAnimations !== 'function') return Promise.resolve();

    const running = el
        .getAnimations({ subtree: true })
        .filter((a) => a.animationName !== 'loader-failsafe');

    if (!running.length) return Promise.resolve();

    // allSettled: a cancelled animation must not reject and strand the loader.
    return Promise.allSettled(running.map((a) => a.finished));
}

function firstPhotosReady() {
    const imgs = Array.from(document.querySelectorAll('#cake-grid img, [data-cake-card] img')).slice(0, 4);
    if (!imgs.length) return Promise.resolve();

    return Promise.all(imgs.map((img) => (
        img.complete && img.naturalWidth > 0
            ? Promise.resolve()
            : new Promise((res) => {
                img.addEventListener('load', res, { once: true });
                img.addEventListener('error', res, { once: true });
            })
    )));
}

function Root() {
    const [ready, setReady] = useState(false);

    useEffect(() => {
        let cancelled = false;

        Promise.race([
            Promise.all([loaderAnimationsDone(), firstPhotosReady()]),
            new Promise((r) => window.setTimeout(r, LOADER_MAX_MS)),
        ]).then(() => {
            if (cancelled) return;

            const el = document.getElementById('loader');
            if (el) {
                el.classList.add('is-done');
                el.setAttribute('aria-hidden', 'true');
            }

            setReady(true);
        });

        return () => { cancelled = true; };
    }, []);

    return <App ready={ready} />;
}

registerServiceWorker();

createRoot(document.getElementById('root')).render(
    <StrictMode>
        <Root />
    </StrictMode>,
);

/**
 * Service worker registration.
 *
 * Registered after load so it never competes with the first paint, and only
 * over https or localhost, where browsers permit it. Once the page is idle
 * the worker is asked to pull the photos down quietly, so the shop keeps
 * working if the wifi drops.
 */
export function registerServiceWorker() {
    if (!('serviceWorker' in navigator)) return;

    const secure = window.isSecureContext
        || ['localhost', '127.0.0.1'].includes(window.location.hostname);
    if (!secure) return;

    window.addEventListener('load', async () => {
        try {
            const reg = await navigator.serviceWorker.register('/sw.js', { scope: '/' });

            const warm = () => {
                const target = reg.active ?? navigator.serviceWorker.controller;
                target?.postMessage({ type: 'warm-photos' });
            };

            // Wait for a genuinely quiet moment before pulling 12 MB.
            if ('requestIdleCallback' in window) {
                window.requestIdleCallback(warm, { timeout: 8000 });
            } else {
                window.setTimeout(warm, 4000);
            }
        } catch {
            // No offline support is survivable; a thrown error on load is not.
        }
    });

    // A new build took over: reload once so the page and its assets match.
    //
    // Only when a worker was ALREADY in charge when this page loaded. On a
    // first-ever visit the worker installs and claims the page, firing the
    // very same event — reloading there would bounce every new visitor for
    // no reason. The flag additionally makes a loop impossible.
    const hadController = Boolean(navigator.serviceWorker.controller);
    let reloaded = false;

    navigator.serviceWorker.addEventListener('controllerchange', () => {
        if (!hadController || reloaded) return;
        reloaded = true;
        window.location.reload();
    });
}

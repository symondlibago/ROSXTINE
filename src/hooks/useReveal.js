import { useEffect } from 'react';

/**
 * Staggered scroll reveal.
 *
 * Only cards below the fold are hidden, and only when IntersectionObserver
 * exists — a failure here can never leave the catalogue blank.
 */
export function useReveal(ready) {
    useEffect(() => {
        if (!ready) return undefined;
        if (!('IntersectionObserver' in window)) return undefined;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

        const items = Array.from(document.querySelectorAll('[data-cake-card]'));
        const belowFold = items.filter(
            (el) => el.getBoundingClientRect().top > window.innerHeight * 0.9,
        );

        belowFold.forEach((el) => el.classList.add('reveal-pending'));

        const observer = new IntersectionObserver((entries) => {
            let i = 0;
            for (const entry of entries) {
                if (!entry.isIntersecting) continue;
                const el = entry.target;
                const delay = Math.min(i * 55, 330);
                i += 1;
                window.setTimeout(() => {
                    el.classList.add('reveal-in');
                    el.classList.remove('reveal-pending');
                }, delay);
                observer.unobserve(el);
            }
        }, {
            // Cards scroll inside .app-scroll, not the viewport.
            root: document.getElementById('app-scroll'),
            rootMargin: '0px 0px -8% 0px',
            threshold: 0.04,
        });

        belowFold.forEach((el) => observer.observe(el));

        return () => observer.disconnect();
    }, [ready]);
}

import { useLayoutEffect, useRef } from 'react';

const EASE = 'cubic-bezier(0.22, 1, 0.36, 1)';

const prefersReducedMotion = () =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * FLIP: measure, let React repaint, then animate the difference.
 *
 * Cards are never unmounted when filtered out, only hidden, so their boxes
 * can be compared across the change. Only transform and opacity animate, so
 * the whole thing runs on the compositor.
 */
export function useFlipGrid(gridRef, dependency) {
    const firstRects = useRef(new Map());
    const isFirstRun = useRef(true);

    // Runs before paint, after the DOM has the new layout.
    useLayoutEffect(() => {
        const grid = gridRef.current;
        if (!grid) return;

        if (isFirstRun.current) {
            isFirstRun.current = false;
            return;
        }

        if (prefersReducedMotion()) return;

        const cards = grid.querySelectorAll('[data-cake-card]');

        for (const el of cards) {
            if (el.dataset.hidden === 'true') continue;

            const last = el.getBoundingClientRect();
            const first = firstRects.current.get(el.dataset.slug);

            if (!first) {
                el.animate(
                    [{ opacity: 0, transform: 'scale(0.96)' }, { opacity: 1, transform: 'scale(1)' }],
                    { duration: 300, easing: EASE },
                );
                continue;
            }

            const dx = first.left - last.left;
            const dy = first.top - last.top;
            if (Math.abs(dx) < 1 && Math.abs(dy) < 1) continue;

            el.animate(
                [
                    { transform: `translate3d(${dx}px, ${dy}px, 0)` },
                    { transform: 'translate3d(0, 0, 0)' },
                ],
                { duration: 420, easing: EASE },
            );
        }
    }, [gridRef, dependency]);

    /** Call immediately before changing the filter. */
    const measure = () => {
        const grid = gridRef.current;
        if (!grid || prefersReducedMotion()) return;

        firstRects.current = new Map();
        for (const el of grid.querySelectorAll('[data-cake-card]')) {
            if (el.dataset.hidden === 'true') continue;
            firstRects.current.set(el.dataset.slug, el.getBoundingClientRect());
        }
    };

    return measure;
}

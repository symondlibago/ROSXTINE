import { useEffect } from 'react';

/**
 * Freeze the catalogue behind the detail panel.
 *
 * Only .app-scroll scrolls, so locking it is a single property and nothing
 * is repositioned. The earlier approach pinned the body with
 * position:fixed, which pulled the page out of flow — that blanked the
 * sticky header while the panel was open and snapped the scroll position
 * when the page was handed back.
 */
export function useScrollLock(locked) {
    useEffect(() => {
        if (!locked) return undefined;

        const scroller = document.getElementById('app-scroll');
        if (!scroller) return undefined;

        scroller.classList.add('is-locked');
        return () => scroller.classList.remove('is-locked');
    }, [locked]);
}

import { useEffect, useState } from 'react';

/**
 * True once nothing has been touched for `seconds`.
 *
 * One interval and a timestamp, rather than resetting a timer on every
 * pointermove — a tablet fires those constantly and re-arming a timeout each
 * time is needless work.
 */
export function useIdle(seconds, enabled = true) {
    const [idle, setIdle] = useState(false);

    useEffect(() => {
        if (!enabled) return undefined;

        let last = Date.now();
        const ms = Math.max(5, seconds) * 1000;

        const note = () => {
            last = Date.now();
            setIdle((was) => (was ? false : was));
        };

        const events = ['pointerdown', 'pointermove', 'keydown', 'wheel', 'touchstart', 'scroll'];
        events.forEach((e) => window.addEventListener(e, note, { passive: true }));

        const onVisibility = () => {
            if (document.hidden) setIdle(false);
            last = Date.now();
        };
        document.addEventListener('visibilitychange', onVisibility);

        const tick = window.setInterval(() => {
            if (document.hidden) return;
            setIdle(Date.now() - last >= ms);
        }, 1000);

        return () => {
            events.forEach((e) => window.removeEventListener(e, note));
            document.removeEventListener('visibilitychange', onVisibility);
            window.clearInterval(tick);
        };
    }, [seconds, enabled]);

    return idle;
}

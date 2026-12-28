import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';

/**
 * Category chips with one pill that slides between them.
 *
 * The pill is a single absolutely-positioned element measured against the
 * active button, rather than a background colour toggled per chip — that is
 * what makes the selection glide instead of blinking from one chip to the
 * next.
 */
export default function CategoryChips({ categories, category, onCategory, total }) {
    const trackRef = useRef(null);
    const btnRefs = useRef(new Map());
    const [pill, setPill] = useState(null);
    const [ready, setReady] = useState(false);

    const measure = useCallback(() => {
        const track = trackRef.current;
        const active = btnRefs.current.get(category ?? '');
        if (!track || !active) return;

        // Offsets are relative to the scrolling track, so the pill stays
        // glued to its chip when the row is scrolled sideways.
        setPill({
            left: active.offsetLeft,
            top: active.offsetTop,
            width: active.offsetWidth,
            height: active.offsetHeight,
        });
    }, [category]);

    useLayoutEffect(() => { measure(); }, [measure, categories, total]);

    // Skip the transition on the very first paint, or the pill visibly flies
    // in from the left when the page opens.
    useEffect(() => {
        const id = requestAnimationFrame(() => setReady(true));
        return () => cancelAnimationFrame(id);
    }, []);

    // Chip widths change with the font and the viewport.
    useEffect(() => {
        const onResize = () => measure();
        window.addEventListener('resize', onResize);

        let ro;
        if ('ResizeObserver' in window && trackRef.current) {
            ro = new ResizeObserver(onResize);
            ro.observe(trackRef.current);
        }

        // Re-measure once the display face has swapped in.
        document.fonts?.ready.then(measure).catch(() => {});

        return () => {
            window.removeEventListener('resize', onResize);
            ro?.disconnect();
        };
    }, [measure]);

    const register = (key) => (el) => {
        if (el) btnRefs.current.set(key, el);
        else btnRefs.current.delete(key);
    };

    const items = [{ key: '', label: 'All', count: total }, ...categories.map((c) => ({ key: c, label: c }))];

    return (
        <div
            ref={trackRef}
            className="no-scrollbar relative order-2 -my-1 flex min-w-0 flex-1 items-center gap-2 overflow-x-auto py-1 sm:order-1"
        >
            {pill && (
                <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute rounded-full bg-olive-600 shadow-[0_4px_12px_rgba(110,122,79,0.24)]
                                ${ready ? 'chip-pill' : ''}`}
                    style={{ left: pill.left, top: pill.top, width: pill.width, height: pill.height }}
                />
            )}

            {items.map((it) => {
                const active = category === it.key;
                return (
                    <button
                        key={it.key || 'all'}
                        ref={register(it.key)}
                        type="button"
                        aria-pressed={active}
                        onClick={() => onCategory(it.key)}
                        className={`chip chip--flat relative z-10 ${active ? 'chip--on' : ''}`}
                    >
                        {it.label}
                        {it.count !== undefined && (
                            <span className="tnum text-2xs opacity-70">({it.count})</span>
                        )}
                    </button>
                );
            })}
        </div>
    );
}

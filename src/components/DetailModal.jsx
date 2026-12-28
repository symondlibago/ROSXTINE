import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useScrollLock } from '../hooks/useScrollLock.js';

const EASE = 'cubic-bezier(0.22, 1, 0.36, 1)';
const OPEN_MS = 420;
const CLOSE_MS = 260;
const MAX_ZOOM = 3;

const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const distance = (a, b) => Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);
const midpoint = (a, b) => ({ x: (a.clientX + b.clientX) / 2, y: (a.clientY + b.clientY) / 2 });
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

/**
 * The detail panel.
 *
 * Three things are going on here:
 *   - the photo grows out of the card that was tapped, rather than the panel
 *     simply fading in over it;
 *   - changing photo cross-fades between two stacked layers;
 *   - the photo can be pinched or double-tapped to zoom, and panned while
 *     zoomed, with the dismiss gestures suspended so they do not fight.
 */
export default function DetailModal({ cake, originRect, onClose }) {
    const [index, setIndex] = useState(0);
    const [prevIndex, setPrevIndex] = useState(null);
    const [entered, setEntered] = useState(false);
    const [closing, setClosing] = useState(false);
    const [zoom, setZoom] = useState({ scale: 1, x: 0, y: 0 });

    const panelRef = useRef(null);
    const photoBoxRef = useRef(null);
    const gesture = useRef(null);
    const lastTap = useRef(0);
    const [drag, setDrag] = useState(0);

    const open = Boolean(cake);
    useScrollLock(open);

    const total = cake?.images.length ?? 0;
    const zoomed = zoom.scale > 1.01;

    useEffect(() => { setIndex(0); setPrevIndex(null); setZoom({ scale: 1, x: 0, y: 0 }); }, [cake?.slug]);

    /* ------------------------------------------------ shared-element open */

    useLayoutEffect(() => {
        if (!open) return undefined;

        const id = requestAnimationFrame(() => setEntered(true));
        const box = photoBoxRef.current;

        if (!box || !originRect || reduced()) return () => cancelAnimationFrame(id);

        const to = box.getBoundingClientRect();
        if (!to.width || !to.height) return () => cancelAnimationFrame(id);

        // One uniform scale, matched on width, so the photo is never squashed
        // on the way across. The aspect difference is absorbed by the crop.
        const scale = originRect.width / to.width;
        const dx = (originRect.left + originRect.width / 2) - (to.left + to.width / 2);
        const dy = (originRect.top + originRect.height / 2) - (to.top + to.height / 2);

        box.animate(
            [
                { transform: `translate(${dx}px, ${dy}px) scale(${scale})`, opacity: 0.6 },
                { transform: 'none', opacity: 1 },
            ],
            { duration: OPEN_MS, easing: EASE },
        );

        return () => cancelAnimationFrame(id);
    }, [open, originRect]);

    /* ----------------------------------------------------------- closing */

    const requestClose = useCallback(() => {
        if (closing) return;
        setClosing(true);

        const box = photoBoxRef.current;

        // The page is frozen while the panel is open, so the card has not
        // moved and the rect captured on open is still where it belongs.
        if (box && originRect && !reduced()) {
            const from = box.getBoundingClientRect();
            if (from.width) {
                const scale = originRect.width / from.width;
                const dx = (originRect.left + originRect.width / 2) - (from.left + from.width / 2);
                const dy = (originRect.top + originRect.height / 2) - (from.top + from.height / 2);

                box.animate(
                    [
                        { transform: 'none', opacity: 1 },
                        { transform: `translate(${dx}px, ${dy}px) scale(${scale})`, opacity: 0.5 },
                    ],
                    { duration: CLOSE_MS, easing: 'cubic-bezier(0.4, 0, 1, 1)', fill: 'forwards' },
                );
            }
        }

        window.setTimeout(() => { setClosing(false); setEntered(false); onClose(); }, CLOSE_MS);
    }, [closing, originRect, onClose]);

    /* ------------------------------------------------------ photo stepping */

    const step = useCallback((next) => {
        if (total < 2) return;
        setZoom({ scale: 1, x: 0, y: 0 });
        setIndex((cur) => {
            setPrevIndex(cur);
            return (next + total) % total;
        });
    }, [total]);

    // Retire the outgoing layer once its cross-fade is over.
    useEffect(() => {
        if (prevIndex === null) return undefined;
        const t = window.setTimeout(() => setPrevIndex(null), 420);
        return () => window.clearTimeout(t);
    }, [prevIndex, index]);

    /* ------------------------------------------------------------- keys */

    useEffect(() => {
        if (!open) return undefined;

        const onKey = (e) => {
            if (e.key === 'Escape') { e.stopPropagation(); zoomed ? setZoom({ scale: 1, x: 0, y: 0 }) : requestClose(); }
            if (e.key === 'ArrowRight') step(index + 1);
            if (e.key === 'ArrowLeft') step(index - 1);
        };

        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [open, index, zoomed, step, requestClose]);

    /* ------------------------------------------------------- focus trap */

    useEffect(() => {
        if (!open) return undefined;

        const panel = panelRef.current;
        const previous = document.activeElement;
        panel?.querySelector('button')?.focus();

        const onFocus = (e) => {
            if (panel && !panel.contains(e.target)) {
                e.stopPropagation();
                panel.querySelector('button')?.focus();
            }
        };

        document.addEventListener('focusin', onFocus);
        return () => {
            document.removeEventListener('focusin', onFocus);
            if (previous instanceof HTMLElement) previous.focus();
        };
    }, [open]);

    if (!open) return null;

    const img = cake.images[index] ?? cake.images[0] ?? null;
    const outgoing = prevIndex !== null ? cake.images[prevIndex] : null;
    const shown = entered && !closing;

    /* ----------------------------------------------------------- gestures */

    function onTouchStart(e) {
        if (e.touches.length === 2) {
            gesture.current = {
                kind: 'pinch',
                startDist: distance(e.touches[0], e.touches[1]),
                startScale: zoom.scale,
                startMid: midpoint(e.touches[0], e.touches[1]),
                startPan: { x: zoom.x, y: zoom.y },
            };
            return;
        }

        if (e.touches.length !== 1) return;
        const t = e.touches[0];

        // Double tap toggles zoom, anchored on the spot that was tapped.
        const now = Date.now();
        if (now - lastTap.current < 300) {
            lastTap.current = 0;
            const box = photoBoxRef.current?.getBoundingClientRect();

            if (zoomed || !box) {
                setZoom({ scale: 1, x: 0, y: 0 });
            } else {
                const s = 2.5;
                setZoom({
                    scale: s,
                    x: clamp((box.left + box.width / 2 - t.clientX) * (s - 1), -box.width * (s - 1) / 2, box.width * (s - 1) / 2),
                    y: clamp((box.top + box.height / 2 - t.clientY) * (s - 1), -box.height * (s - 1) / 2, box.height * (s - 1) / 2),
                });
            }
            gesture.current = null;
            return;
        }
        lastTap.current = now;

        gesture.current = zoomed
            ? { kind: 'pan', x: t.clientX, y: t.clientY, startPan: { x: zoom.x, y: zoom.y } }
            : { kind: 'swipe', x: t.clientX, y: t.clientY, dx: 0, dy: 0, axis: null };
    }

    function onTouchMove(e) {
        const g = gesture.current;
        if (!g) return;

        if (g.kind === 'pinch' && e.touches.length === 2) {
            const d = distance(e.touches[0], e.touches[1]);
            setZoom((z) => ({ ...z, scale: clamp(g.startScale * (d / g.startDist), 1, MAX_ZOOM) }));
            return;
        }

        if (g.kind === 'pan' && e.touches.length === 1) {
            const box = photoBoxRef.current?.getBoundingClientRect();
            const lim = box ? { x: box.width * (zoom.scale - 1) / 2, y: box.height * (zoom.scale - 1) / 2 } : { x: 1e4, y: 1e4 };
            setZoom((z) => ({
                ...z,
                x: clamp(g.startPan.x + (e.touches[0].clientX - g.x), -lim.x, lim.x),
                y: clamp(g.startPan.y + (e.touches[0].clientY - g.y), -lim.y, lim.y),
            }));
            return;
        }

        if (g.kind !== 'swipe' || e.touches.length !== 1) return;

        g.dx = e.touches[0].clientX - g.x;
        g.dy = e.touches[0].clientY - g.y;

        if (!g.axis && (Math.abs(g.dx) > 12 || Math.abs(g.dy) > 12)) {
            g.axis = Math.abs(g.dy) > Math.abs(g.dx) ? 'y' : 'x';
        }

        if (g.axis === 'y' && g.dy > 0) setDrag(Math.min(g.dy * 0.6, 220));
    }

    function onTouchEnd() {
        const g = gesture.current;
        gesture.current = null;
        setDrag(0);
        if (!g || g.kind !== 'swipe') return;

        if (g.axis === 'y' && g.dy > 110) { requestClose(); return; }
        if (g.axis === 'x' && Math.abs(g.dx) > 55) step(g.dx < 0 ? index + 1 : index - 1);
    }

    const photoLayer = (src, srcset, key, outgoingLayer) => (
        <img
            key={key}
            src={src}
            srcSet={srcset}
            sizes="(min-width:1024px) 54vw, 100vw"
            alt={cake.title}
            draggable="false"
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-[420ms]
                        ${outgoingLayer ? 'opacity-0' : 'opacity-100'}`}
            decoding="async"
        />
    );

    return (
        <div className="fixed inset-0 z-50 overflow-hidden" role="dialog" aria-modal="true" aria-label={cake.title}>
            <div
                className={`absolute inset-0 bg-ink/80 transition-opacity duration-300 ${shown ? 'opacity-100' : 'opacity-0'}`}
                onClick={requestClose}
            />

            <div
                className="absolute inset-0 flex items-center justify-center p-4 sm:p-6"
                onTouchStart={onTouchStart}
                onTouchMove={onTouchMove}
                onTouchEnd={onTouchEnd}
            >
                <div
                    ref={panelRef}
                    onClick={(e) => e.stopPropagation()}
                    style={drag ? { transform: `translate3d(0,${drag}px,0)`, transition: 'none' } : undefined}
                    className={`relative flex h-[min(86vh,500px)] w-full max-w-4xl flex-col overflow-hidden
                                rounded-[1.5rem] bg-cream shadow-[0_2px_4px_rgba(46,51,38,0.04),0_12px_28px_rgba(46,51,38,0.10)]
                                transition-opacity duration-300 lg:flex-row
                                ${shown ? 'opacity-100' : 'opacity-0'}`}
                >
                    {/* -------------------------------------------- photo */}
                    <div
                        ref={photoBoxRef}
                        // Touch gets pinch and double-tap; a mouse gets
                        // double-click, so the zoom is not simply missing on
                        // a laptop.
                        onDoubleClick={(e) => {
                            const box = photoBoxRef.current?.getBoundingClientRect();
                            if (!box) return;
                            if (zoomed) { setZoom({ scale: 1, x: 0, y: 0 }); return; }
                            const s = 2.5;
                            setZoom({
                                scale: s,
                                x: clamp((box.left + box.width / 2 - e.clientX) * (s - 1), -box.width * (s - 1) / 2, box.width * (s - 1) / 2),
                                y: clamp((box.top + box.height / 2 - e.clientY) * (s - 1), -box.height * (s - 1) / 2, box.height * (s - 1) / 2),
                            });
                        }}
                        className="relative min-h-0 basis-[44%] cursor-zoom-in overflow-hidden bg-olive-100 lg:h-full lg:basis-[54%]"
                        style={{ cursor: zoomed ? 'zoom-out' : 'zoom-in' }}
                    >
                        <div
                            className="absolute inset-0"
                            style={{
                                transform: `translate3d(${zoom.x}px, ${zoom.y}px, 0) scale(${zoom.scale})`,
                                transition: gesture.current ? 'none' : `transform 320ms ${EASE}`,
                                touchAction: 'none',
                            }}
                        >
                            {outgoing && photoLayer(outgoing.full, outgoing.srcset, `out-${prevIndex}`, true)}
                            {img && photoLayer(img.full, img.srcset, `in-${index}`, false)}
                        </div>

                        {zoomed && (
                            <button
                                type="button"
                                onClick={() => setZoom({ scale: 1, x: 0, y: 0 })}
                                className="absolute bottom-3 left-1/2 z-10 -translate-x-1/2 rounded-full bg-cream/95 px-4 py-1.5 text-xs font-semibold text-ink shadow-sm"
                            >
                                Reset zoom
                            </button>
                        )}

                        {total > 1 && !zoomed && (
                            <>
                                <button
                                    type="button" onClick={() => step(index - 1)}
                                    className="absolute left-3 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full bg-cream/95 shadow-sm transition hover:bg-pink-100 active:scale-95"
                                    aria-label="Previous photo"
                                >
                                    <svg className="h-4 w-4" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2.2">
                                        <path d="M12 4 6 10l6 6" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </button>
                                <button
                                    type="button" onClick={() => step(index + 1)}
                                    className="absolute right-3 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full bg-cream/95 shadow-sm transition hover:bg-pink-100 active:scale-95"
                                    aria-label="Next photo"
                                >
                                    <svg className="h-4 w-4" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2.2">
                                        <path d="m8 4 6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </button>

                                <div className="absolute inset-x-0 bottom-3 flex justify-center gap-1.5">
                                    {cake.images.map((_, i) => (
                                        <button
                                            key={i} type="button" onClick={() => step(i)}
                                            aria-label={`Photo ${i + 1}`} aria-current={i === index}
                                            className={`h-1.5 rounded-full shadow transition-all duration-300 ${i === index ? 'w-5 bg-cream' : 'w-1.5 bg-cream/60'}`}
                                        />
                                    ))}
                                </div>
                            </>
                        )}
                    </div>

                    {/* --------------------------------------------- copy */}
                    <div
                        className={`relative flex min-h-0 basis-[56%] flex-col transition-all duration-300 lg:basis-[46%]
                                    ${shown ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'}`}
                        style={{ transitionDelay: shown ? '90ms' : '0ms' }}
                    >
                        <button
                            type="button" onClick={requestClose}
                            className="absolute right-4 top-4 z-20 grid h-9 w-9 place-items-center rounded-full text-ink-muted transition hover:bg-pink-50 hover:text-pink-600 active:scale-95"
                            aria-label="Close"
                        >
                            <svg className="h-4 w-4" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2.2">
                                <path d="m5 5 10 10M15 5 5 15" strokeLinecap="round" />
                            </svg>
                        </button>

                        <div className="flex min-h-0 flex-1 flex-col justify-center overflow-y-auto overscroll-contain px-6 pb-6 pr-14 pt-6 sm:px-8 sm:pr-16 sm:pt-8">
                            <div>
                                <div className="flex flex-wrap items-center gap-2">
                                    {cake.category && (
                                        <span className="rounded-full bg-olive-100 px-2.5 py-1 text-2xs font-semibold uppercase tracking-wider text-olive-700">
                                            {cake.category}
                                        </span>
                                    )}
                                    {!cake.available && (
                                        <span className="rounded-full bg-ink/85 px-2.5 py-1 text-2xs font-bold uppercase tracking-wider text-cream">
                                            Sold out
                                        </span>
                                    )}
                                </div>

                                <h2 className="mt-3 font-display text-[1.75rem] font-semibold leading-[1.12] sm:text-[2rem]">
                                    {cake.title}
                                </h2>

                                {cake.priceText ? (
                                    <p className="tnum mt-1.5 font-display text-xl font-semibold text-olive-600">{cake.priceText}</p>
                                ) : (
                                    <p className="mt-1.5 text-sm italic text-ink-muted">Ask us for a price</p>
                                )}

                                {cake.description && (
                                    <p className="mt-4 max-w-[46ch] whitespace-pre-line text-[15px] leading-[1.6] text-ink-soft">
                                        {cake.description}
                                    </p>
                                )}

                                {cake.tags.length > 0 && (
                                    <div className="mt-5 flex flex-wrap gap-1.5 border-t border-olive-100 pt-4">
                                        {cake.tags.map((t) => (
                                            <span key={t} className="rounded-full bg-pink-50 px-2.5 py-1 text-2xs font-semibold text-pink-600">
                                                {t}
                                            </span>
                                        ))}
                                    </div>
                                )}

                                <p className="mt-4 text-2xs text-ink-muted/80">
                                    Pinch or double-tap the photo to look closer.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

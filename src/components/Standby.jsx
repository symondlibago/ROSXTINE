import { useEffect, useRef, useState } from 'react';
import CakeArt from './CakeArt.jsx';
import StandbyFun from './StandbyFun.jsx';
import { SHOP, standbySlides } from '../lib/catalog.js';

/**
 * Attract loop.
 *
 * Two background layers are reused for the whole session, so an eight-hour
 * shift costs the same memory as the first minute. Only opacity and
 * transform animate.
 */
export default function Standby({ active }) {
    const [index, setIndex] = useState(0);
    const [layer, setLayer] = useState(0);
    const layerRefs = [useRef(null), useRef(null)];

    const slides = standbySlides;
    const slide = slides[index];

    // Advance while on; reset to the first slide when it closes.
    useEffect(() => {
        if (!active || slides.length < 2) return undefined;

        const ms = Math.max(3, SHOP.secondsPerSlide || 7) * 1000;
        const id = window.setInterval(() => {
            setIndex((i) => (i + 1) % slides.length);
            setLayer((l) => (l === 0 ? 1 : 0));
        }, ms);

        return () => window.clearInterval(id);
    }, [active, slides.length]);

    useEffect(() => {
        if (!active) { setIndex(0); setLayer(0); }
    }, [active]);

    // Paint into the layer element directly rather than through React, so the
    // two <div>s are never replaced and the browser keeps the decoded image.
    useEffect(() => {
        const el = layerRefs[layer].current;
        if (el && slide) el.style.backgroundImage = `url('${slide.src}')`;

        // Decode the next photo early so the cross-fade never reveals a
        // half-painted image.
        const next = slides[(index + 1) % slides.length];
        if (next && next.src !== slide?.src) {
            const pre = new Image();
            pre.decoding = 'async';
            pre.src = next.src;
        }
    }, [index, layer, slide, slides]);

    return (
        <div
            id="standby"
            className={active ? 'is-on' : ''}
            aria-hidden={!active}
        >
            <div className="absolute inset-0 overflow-hidden bg-ink">
                <div ref={layerRefs[0]} className={`sb-photo ${layer === 0 ? 'is-active' : ''}`} />
                <div ref={layerRefs[1]} className={`sb-photo ${layer === 1 ? 'is-active' : ''}`} />
                <div className="absolute inset-0 bg-gradient-to-b from-ink/70 via-ink/45 to-ink/80" />
            </div>

            <StandbyFun active={active} />

            <div className="relative grid h-full place-items-center px-8">
                <div className="flex flex-col items-center">
                    <div className="sb-float relative">
                        <div className="sb-glow absolute left-1/2 top-1/2 h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full bg-pink-300 blur-3xl" />
                        <CakeArt className="relative h-56 w-56 sm:h-72 sm:w-72" />
                    </div>

                    {/* A light recolour of the wordmark: the brand maroon and
                        green all but vanish against the scrim. */}
                    <img
                        src="/img/logo-wordmark-light.png"
                        width="480"
                        height="165"
                        alt={`${SHOP.name} — ${SHOP.tagline}`}
                        className="mt-8 w-[260px] drop-shadow sm:w-[340px]"
                    />

                    <p className="mt-4 text-center text-base text-cream/85 sm:text-xl">
                        {slide?.title ?? ''}
                    </p>

                    <p className="mt-10 rounded-full bg-cream/15 px-5 py-2 text-xs font-medium tracking-wide text-cream/80 backdrop-blur-sm">
                        Touch anywhere to browse
                    </p>
                </div>
            </div>
        </div>
    );
}

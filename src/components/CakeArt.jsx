/**
 * The standby cake: two tiers, a lit candle and drifting sparkles.
 *
 * The loading screen draws its own cake directly in index.html rather than
 * reusing this one, so that it paints on the first frame without waiting for
 * React to parse. That one has a topper dropping onto it; this one has a
 * candle. They are deliberately different drawings, not a duplicate.
 *
 * Every animated part relies on `transform-box: fill-box` (set in
 * index.css): without it an SVG transform-origin resolves against the
 * viewBox, so "scale from my own bottom" would scale from the bottom of the
 * whole drawing and fling the part across the canvas.
 */
export default function CakeArt({ className = '' }) {
    return (
        <svg className={`cake-svg ${className}`} viewBox="0 0 200 212" fill="none" aria-hidden="true">
            <g>
                <ellipse className="sb-flame" cx="100" cy="46" rx="5.2" ry="9" fill="#F6C56B" />
                <ellipse className="sb-flame" cx="100" cy="48" rx="2.6" ry="5" fill="#FFF0C9" />
                <rect x="97" y="54" width="6" height="26" rx="3" fill="#F8C8D4" />
                <rect x="97" y="54" width="3" height="26" rx="1.5" fill="#FBDCE5" />
            </g>

            <g fill="#F8C8D4">
                <circle className="sb-sparkle sb-sparkle--1" cx="62" cy="70" r="3.2" />
                <circle className="sb-sparkle sb-sparkle--2" cx="140" cy="62" r="2.6" />
                <circle className="sb-sparkle sb-sparkle--3" cx="74" cy="48" r="2.2" />
                <circle className="sb-sparkle sb-sparkle--4" cx="130" cy="44" r="3" />
            </g>

            <rect x="66" y="92" width="68" height="40" rx="5" fill="#FFFFFF" />
            <rect x="62" y="80" width="76" height="18" rx="9" fill="#F8C8D4" />
            <circle cx="72" cy="97" r="5" fill="#F8C8D4" />
            <circle cx="90" cy="99" r="4" fill="#F8C8D4" />
            <circle cx="110" cy="98" r="4.6" fill="#F8C8D4" />
            <circle cx="128" cy="96" r="3.6" fill="#F8C8D4" />

            <rect x="38" y="140" width="124" height="44" rx="6" fill="#FFFFFF" />
            <rect x="34" y="128" width="132" height="20" rx="10" fill="#F2A6BA" />
            <circle cx="48" cy="147" r="5.4" fill="#F2A6BA" />
            <circle cx="70" cy="149" r="4.4" fill="#F2A6BA" />
            <circle cx="94" cy="148" r="5" fill="#F2A6BA" />
            <circle cx="118" cy="149" r="4.2" fill="#F2A6BA" />
            <circle cx="142" cy="147" r="5.2" fill="#F2A6BA" />

            <ellipse cx="100" cy="190" rx="80" ry="11" fill="#D3DAC0" />
            <ellipse cx="100" cy="187" rx="72" ry="8" fill="#E8EBDC" />
        </svg>
    );
}

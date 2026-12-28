import { useEffect, useRef, useState } from 'react';

/**
 * Little surprises on the standby screen: a cake that pops up somewhere and
 * bursts into confetti, and toppers that peek in from a corner and wave.
 *
 * Each surprise is a short-lived element that deletes itself when its
 * animation is over, and only a couple exist at once — so leaving this on a
 * tablet all day never grows the DOM. Everything is transform and opacity,
 * so it stays on the compositor.
 */

const CONFETTI_COLOURS = ['#F2A6BA', '#DDB267', '#B9C29A', '#F8C8D4', '#8A9663', '#EBCE93'];
const MAX_AT_ONCE = 2;

/** Corners, with the direction each one slides in from. */
const CORNERS = [
    { pos: { left: '3%', bottom: '6%' }, inX: '-130%', inY: '40%', tilt: '12deg' },
    { pos: { right: '3%', bottom: '6%' }, inX: '130%', inY: '40%', tilt: '-12deg' },
    { pos: { left: '4%', top: '12%' }, inX: '-130%', inY: '-40%', tilt: '-10deg' },
    { pos: { right: '4%', top: '12%' }, inX: '130%', inY: '-40%', tilt: '10deg' },
];

function randomOf(list) {
    return list[Math.floor(Math.random() * list.length)];
}

/* ---------------------------------------------------------------- shapes */

function Star({ fill = '#DDB267' }) {
    return (
        <path d="M30 4l7.4 15.8 17 2.4-12.3 12.4 3 17.2L30 43.6 14.9 51.8l3-17.2L5.6 22.2l17-2.4z" fill={fill} />
    );
}

function Heart({ fill = '#F2A6BA' }) {
    return (
        <path
            d="M30 52S7 38.6 7 22.6A12.6 12.6 0 0 1 30 15.4 12.6 12.6 0 0 1 53 22.6C53 38.6 30 52 30 52z"
            fill={fill}
        />
    );
}

function Bunting({ fill = '#F8C8D4' }) {
    return (
        <>
            <path d="M8 14h44v8L30 34 8 22z" fill={fill} />
            <circle cx="30" cy="10" r="4" fill="#B9C29A" />
        </>
    );
}

const SHAPES = [Star, Heart, Bunting];

/* -------------------------------------------------------------- surprises */

function WavingTopper({ item }) {
    const Shape = item.Shape;

    return (
        <div
            className="fun-peek"
            style={{ ...item.corner.pos, '--inX': item.corner.inX, '--inY': item.corner.inY, '--tilt': item.corner.tilt }}
        >
            <div className="fun-wave">
                <svg width="76" height="96" viewBox="0 0 60 76" fill="none" aria-hidden="true">
                    {/* the stick it is mounted on */}
                    <rect x="28.4" y="30" width="3.2" height="44" rx="1.6" fill="#B9C29A" />
                    <Shape fill={item.colour} />
                </svg>
            </div>
        </div>
    );
}

function PoppingCake({ item }) {
    return (
        <div className="fun-cake" style={{ left: item.x, top: item.y }}>
            <div className="fun-cake__body">
                <svg width="88" height="88" viewBox="0 0 100 100" fill="none" aria-hidden="true">
                    <ellipse cx="50" cy="86" rx="34" ry="6" fill="#D3DAC0" />
                    <rect x="22" y="56" width="56" height="28" rx="4" fill="#FFFFFF" />
                    <rect x="19" y="48" width="62" height="12" rx="6" fill="#F2A6BA" />
                    <circle cx="30" cy="59" r="3.4" fill="#F2A6BA" />
                    <circle cx="44" cy="61" r="3" fill="#F2A6BA" />
                    <circle cx="58" cy="60" r="3.4" fill="#F2A6BA" />
                    <circle cx="71" cy="59" r="2.8" fill="#F2A6BA" />
                    <rect x="47" y="28" width="6" height="20" rx="3" fill="#F8C8D4" />
                    <ellipse cx="50" cy="24" rx="4" ry="7" fill="#F6C56B" />
                </svg>
            </div>

            {item.bits.map((b, i) => (
                <span
                    key={i}
                    className="fun-bit"
                    style={{
                        '--dx': `${b.dx}px`,
                        '--dy': `${b.dy}px`,
                        '--rot': `${b.rot}deg`,
                        background: b.colour,
                        width: b.size,
                        height: b.size,
                        borderRadius: b.round ? '50%' : '2px',
                    }}
                />
            ))}
        </div>
    );
}

/* ------------------------------------------------------------- the engine */

export default function StandbyFun({ active }) {
    const [items, setItems] = useState([]);
    const nextId = useRef(0);

    useEffect(() => {
        if (!active) {
            setItems([]);
            return undefined;
        }

        // Somebody who has asked for less motion does not want cakes
        // detonating at them.
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

        const timeouts = new Set();

        const remove = (id) => setItems((list) => list.filter((it) => it.id !== id));

        const spawn = () => {
            setItems((list) => {
                if (list.length >= MAX_AT_ONCE) return list;

                const id = nextId.current++;
                const isCake = Math.random() < 0.45;

                const item = isCake
                    ? {
                        id,
                        kind: 'cake',
                        life: 2600,
                        // Keep clear of the middle, where the shop name sits.
                        x: `${12 + Math.random() * 24 + (Math.random() < 0.5 ? 0 : 46)}%`,
                        y: `${18 + Math.random() * 55}%`,
                        bits: Array.from({ length: 16 }, () => {
                            const angle = Math.random() * Math.PI * 2;
                            const dist = 60 + Math.random() * 90;
                            return {
                                dx: Math.cos(angle) * dist,
                                dy: Math.sin(angle) * dist - 20, // bias upward
                                rot: (Math.random() - 0.5) * 540,
                                size: `${5 + Math.random() * 6}px`,
                                round: Math.random() < 0.5,
                                colour: randomOf(CONFETTI_COLOURS),
                            };
                        }),
                    }
                    : {
                        id,
                        kind: 'topper',
                        life: 4200,
                        corner: randomOf(CORNERS),
                        Shape: randomOf(SHAPES),
                        colour: randomOf(['#DDB267', '#F2A6BA', '#F8C8D4', '#B9C29A']),
                    };

                const t = window.setTimeout(() => { remove(id); timeouts.delete(t); }, item.life);
                timeouts.add(t);

                return [...list, item];
            });
        };

        // First one soon after the screen settles, then every so often.
        const first = window.setTimeout(spawn, 2500);
        timeouts.add(first);

        const loop = window.setInterval(spawn, 5200);

        return () => {
            window.clearInterval(loop);
            timeouts.forEach((t) => window.clearTimeout(t));
            timeouts.clear();
            setItems([]);
        };
    }, [active]);

    if (!items.length) return null;

    return (
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
            {items.map((item) => (
                item.kind === 'cake'
                    ? <PoppingCake key={item.id} item={item} />
                    : <WavingTopper key={item.id} item={item} />
            ))}
        </div>
    );
}

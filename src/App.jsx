import { useMemo, useRef, useState } from 'react';
import Header from './components/Header.jsx';
import CakeCard from './components/CakeCard.jsx';
import DetailModal from './components/DetailModal.jsx';
import Standby from './components/Standby.jsx';
import { cakes, matches, CATEGORIES, SHOP } from './lib/catalog.js';
import { useFlipGrid } from './hooks/useFlipGrid.js';
import { useIdle } from './hooks/useIdle.js';
import { useReveal } from './hooks/useReveal.js';

export default function App({ ready }) {
    const [query, setQuery] = useState('');
    const [category, setCategory] = useState('');
    const [openSlug, setOpenSlug] = useState(null);
    // Where the tapped card's photo was, so the panel can grow out of it.
    const [originRect, setOriginRect] = useState(null);

    const gridRef = useRef(null);

    // Cards stay mounted and are hidden rather than unmounted, so the FLIP
    // animation has a before and after box to compare.
    const q = query.trim().toLowerCase();
    const hiddenSet = useMemo(() => {
        const set = new Set();
        for (const c of cakes) if (!matches(c, q, category)) set.add(c.slug);
        return set;
    }, [q, category]);

    const visibleCount = cakes.length - hiddenSet.size;

    const measure = useFlipGrid(gridRef, `${q}|${category}`);

    const openCake = cakes.find((c) => c.slug === openSlug) ?? null;

    // The standby screen must not appear over an open detail panel.
    const idle = useIdle(SHOP.standbyAfterSeconds ?? 90, ready && !openCake);

    useReveal(ready);

    const change = (fn) => { measure(); fn(); };

    return (
        <>
            <div className="relative z-10 flex h-full flex-col">
                <Header
                    query={query}
                    onQuery={(v) => change(() => setQuery(v))}
                    onClearSearch={() => {
                        change(() => setQuery(''));
                        document.getElementById('cake-search')?.focus();
                    }}
                    category={category}
                    onCategory={(c) => change(() => setCategory(c))}
                    categories={CATEGORIES}
                    total={cakes.length}
                />

                <div id="app-scroll" className="app-scroll">
                <main id="catalog" className="mx-auto max-w-[1500px] px-4 py-7 sm:px-6 sm:py-9 lg:px-8">
                    <p className="mb-5 text-sm text-ink-soft" aria-live="polite">
                        <span className="tnum font-semibold text-ink">{visibleCount}</span>{' '}
                        {visibleCount === 1 ? 'topper' : 'toppers'}
                        {category && <> in <span className="font-semibold text-olive-600">{category}</span></>}
                        {query && <> matching &ldquo;<span className="font-semibold text-olive-600">{query}</span>&rdquo;</>}
                    </p>

                    <div
                        ref={gridRef}
                        className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4"
                    >
                        {cakes.map((cake, i) => (
                            <CakeCard
                                key={cake.slug}
                                cake={cake}
                                index={i}
                                hidden={hiddenSet.has(cake.slug)}
                                onOpen={(slug, rect) => { setOriginRect(rect ?? null); setOpenSlug(slug); }}
                            />
                        ))}
                    </div>

                    {visibleCount === 0 && (
                        <div className="rounded-[1.5rem] border border-dashed border-olive-200 bg-white/60 px-6 py-16 text-center">
                            <h2 className="font-display text-2xl">Nothing matches that</h2>
                            <p className="mt-2 text-sm text-ink-soft">Try a different word, or clear the filters.</p>
                            <button
                                type="button"
                                onClick={() => change(() => { setQuery(''); setCategory(''); })}
                                className="mt-6 rounded-full bg-olive-600 px-6 py-3 text-sm font-semibold text-cream shadow-sm transition hover:bg-olive-700"
                            >
                                Show everything
                            </button>
                        </div>
                    )}
                </main>

                <footer className="mx-auto max-w-[1500px] px-4 pb-10 pt-4 text-center sm:px-6 lg:px-8">
                    <p className="text-xs text-ink-muted">{SHOP.name}</p>
                </footer>
                </div>
            </div>

            <DetailModal
                cake={openCake}
                originRect={originRect}
                onClose={() => setOpenSlug(null)}
            />
            <Standby active={idle} />
        </>
    );
}

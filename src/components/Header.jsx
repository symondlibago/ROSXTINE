import { SHOP } from '../lib/catalog.js';
import CategoryChips from './CategoryChips.jsx';

export default function Header({
    query, onQuery, onClearSearch,
    category, onCategory, categories, total,
}) {
    return (
        <header className="relative z-30 shrink-0 border-b border-olive-100/70 bg-cream/85 backdrop-blur-md">
            <div className="mx-auto max-w-[1500px] px-4 py-3 sm:px-6 lg:px-8">
                {/* Still an <h1> for structure; the alt text carries the name
                    and tagline, so nothing is lost to a screen reader.
                    width/height are set so the row does not jump while the
                    logo loads. */}
                <h1>
                    <img
                        src="/img/logo-lockup.png"
                        width="460"
                        height="116"
                        alt={`${SHOP.name} — ${SHOP.tagline}`}
                        className="h-11 w-auto sm:h-14"
                    />
                </h1>
            </div>

            {/*
                Chips and search share one row.

                flex-wrap plus the order swap is what makes this work on a
                phone: there the search takes a full line of its own above the
                chips, rather than squeezing both into 375px. From sm up it
                sits on the right of the same line.
            */}
            <div className="border-t border-olive-100/70">
                <div className="mx-auto flex max-w-[1500px] flex-wrap items-center gap-x-4 gap-y-2.5 px-4 py-3 sm:flex-nowrap sm:px-6 lg:px-8">

                    <CategoryChips
                        categories={categories}
                        category={category}
                        onCategory={onCategory}
                        total={total}
                    />

                    <div className="relative order-1 w-full shrink-0 sm:order-2 sm:w-64 lg:w-72">
                        <svg
                            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted"
                            viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"
                        >
                            <circle cx="9" cy="9" r="6" />
                            <path d="m14 14 3.5 3.5" strokeLinecap="round" />
                        </svg>

                        <label htmlFor="cake-search" className="sr-only">Search cake toppers</label>
                        <input
                            id="cake-search"
                            type="text"
                            value={query}
                            onChange={(e) => onQuery(e.target.value)}
                            onKeyDown={(e) => { if (e.key === 'Escape') onClearSearch(); }}
                            placeholder="Search toppers and tags"
                            autoComplete="off"
                            className={`w-full rounded-full border-0 bg-white py-2.5 pl-10 text-sm
                                        shadow-[inset_0_0_0_1px_rgba(46,51,38,0.08)] placeholder:text-ink-muted
                                        focus:outline-none focus:ring-2 focus:ring-pink-300
                                        ${query ? 'pr-20' : 'pr-4'}`}
                        />

                        {query && (
                            <button
                                type="button"
                                onClick={onClearSearch}
                                className="absolute right-1.5 top-1/2 -translate-y-1/2 rounded-full bg-olive-100
                                           px-3 py-1.5 text-xs font-semibold text-olive-700 transition
                                           hover:bg-pink-100 hover:text-pink-600 active:scale-95"
                            >
                                Clear
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </header>
    );
}

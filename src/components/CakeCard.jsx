import Photo from './Photo.jsx';

const SIZES = '(min-width:1280px) 23vw, (min-width:1024px) 31vw, (min-width:640px) 46vw, 46vw';

export default function CakeCard({ cake, index, hidden, onOpen }) {
    return (
        <article
            data-cake-card=""
            data-slug={cake.slug}
            data-hidden={hidden ? 'true' : 'false'}
            style={hidden ? { display: 'none' } : undefined}
            className={`cake-card ${cake.available ? '' : 'cake-card--unavailable'}`}
        >
            {/* onClick hands the photo's current position over, so the detail
                panel can grow out of this card instead of appearing on top. */}
            <button
                type="button"
                onClick={(e) => {
                    const box = e.currentTarget.querySelector('.media');
                    const r = box?.getBoundingClientRect();
                    onOpen(cake.slug, r && {
                        left: r.left, top: r.top, width: r.width, height: r.height,
                    });
                }}
                className="block w-full text-left focus:outline-none"
                aria-label={`See ${cake.title}`}
            >
                <div className="relative">
                    <Photo
                        image={cake.cover}
                        alt={cake.title}
                        aspect="1/1"
                        sizes={SIZES}
                        eager={index < 4}
                        className="cake-card__img"
                    />

                    {/* "Sold out" is the only badge. `featured` still matters —
                        it picks which toppers the standby screen cycles
                        through — it just no longer shows a label here. */}
                    {!cake.available && (
                        <span className="absolute left-3 top-3 rounded-full bg-ink/80 px-3 py-1 text-2xs font-bold uppercase tracking-wider text-cream backdrop-blur-sm">
                            Sold out
                        </span>
                    )}
                </div>

                <div className="flex flex-1 flex-col gap-1.5 px-3 pb-3 pt-3 sm:px-4 sm:pb-4">
                    <div className="flex items-start justify-between gap-2">
                        <h3 className="font-display text-[0.95rem] font-semibold leading-tight sm:text-lg">
                            {cake.title}
                        </h3>
                        {cake.priceText && (
                            <span className="tnum shrink-0 font-display text-[0.95rem] font-semibold text-olive-600 sm:text-lg">
                                {cake.priceText}
                            </span>
                        )}
                    </div>

                    {cake.category && (
                        <div>
                            <span className="rounded-full bg-olive-100 px-2.5 py-1 text-2xs font-semibold uppercase tracking-wider text-olive-700">
                                {cake.category}
                            </span>
                        </div>
                    )}
                </div>
            </button>
        </article>
    );
}

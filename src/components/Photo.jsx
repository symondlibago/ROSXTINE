import { useEffect, useRef, useState } from 'react';

/**
 * A photo that fades up out of its blurred placeholder.
 *
 * The container owns the aspect ratio, so nothing on the page moves while
 * the image loads. The `settled` state then drops the placeholder, which
 * would otherwise show around the edges of a transparent image.
 */
export default function Photo({
    image,
    alt,
    aspect = '1/1',
    sizes,
    eager = false,
    className = '',
    imgClassName = '',
    fit = 'cover',
}) {
    const imgRef = useRef(null);
    const [loaded, setLoaded] = useState(false);
    const [settled, setSettled] = useState(false);

    // Covers the cache-hit case, where the image is already complete before
    // React ever attaches an onLoad handler.
    useEffect(() => {
        const el = imgRef.current;
        if (el && el.complete && el.naturalWidth > 0) setLoaded(true);
    }, [image?.card, image?.full]);

    useEffect(() => {
        if (!loaded) return undefined;
        const t = window.setTimeout(() => setSettled(true), 700);
        return () => window.clearTimeout(t);
    }, [loaded]);

    if (!image) {
        return (
            <div
                className={`media grid place-items-center bg-olive-50 text-sm text-ink-muted ${className}`}
                style={{ aspectRatio: aspect }}
            >
                No photo
            </div>
        );
    }

    const src = fit === 'cover' ? image.card : image.full;

    return (
        <div
            className={`media ${settled ? 'is-settled' : ''} ${className}`}
            style={{
                aspectRatio: aspect === 'auto' ? undefined : aspect,
                backgroundImage: image.lqip && !settled ? `url('${image.lqip}')` : undefined,
            }}
        >
            <img
                ref={imgRef}
                src={src}
                srcSet={image.srcset}
                sizes={sizes}
                width={image.w ?? undefined}
                height={image.h ?? undefined}
                alt={alt}
                loading={eager ? 'eager' : 'lazy'}
                decoding="async"
                fetchpriority={eager ? 'high' : undefined}
                onLoad={() => setLoaded(true)}
                // A broken photo must not sit invisible for ever.
                onError={() => setLoaded(true)}
                className={`${loaded ? 'is-loaded' : ''} ${imgClassName}`}
                style={fit === 'contain' ? { objectFit: 'contain' } : undefined}
            />
        </div>
    );
}

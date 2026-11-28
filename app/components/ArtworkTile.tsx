import { Link, useViewTransitionState } from 'react-router';
import type { Artwork } from '../data/artworks';
import { saleLabel } from '../lib/sale';

export default function ArtworkTile({
  artwork,
  sizes = '(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw',
  eager,
  morph = true,
}: {
  artwork: Artwork;
  sizes?: string;
  eager?: boolean;
  /** Anime l'image jusqu'à la page de l'œuvre (View Transitions). */
  morph?: boolean;
}) {
  const to = `/tableaux/${artwork.slug}`;
  const transitioning = useViewTransitionState(to);
  const img = artwork.images[0];
  const label = saleLabel(artwork);
  const unavailable = artwork.status === 'vendu' || artwork.status === 'reserve';

  return (
    <Link to={to} viewTransition data-cursor="Voir" className="group block pointer-fine:cursor-none">
      <div className="relative overflow-hidden bg-coal">
        <img
          src={img.src}
          srcSet={img.srcSet}
          sizes={sizes}
          alt={img.alt}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          style={{ viewTransitionName: morph && transitioning ? 'artwork' : undefined }}
          className="w-full transition-[scale,filter] duration-1000 ease-out-expo group-hover:scale-[1.04]"
        />
        <div
          className="absolute inset-0 opacity-0 mix-blend-multiply transition-opacity duration-700 group-hover:opacity-30"
          style={{ background: artwork.color }}
        />
        {unavailable && (
          <span className="absolute top-3 left-3 flex items-center gap-2 rounded-full bg-night/80 px-3 py-1.5 text-[0.65rem] tracking-[0.2em] uppercase backdrop-blur">
            <span className="size-1.5 rounded-full bg-flame" aria-hidden />
            {label}
          </span>
        )}
      </div>
      <div className="mt-4 flex items-baseline gap-4">
        <span className="font-serif text-lg text-ash italic">{artwork.n}</span>
        <h3 className="font-display text-2xl leading-none uppercase transition-colors group-hover:text-flame sm:text-3xl">{artwork.title}</h3>
        <span className="ml-auto shrink-0 text-xs tracking-[0.2em] text-ash tabular-nums">
          {label && !unavailable ? label : artwork.year}
        </span>
      </div>
    </Link>
  );
}

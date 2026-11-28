import type { Artwork } from '../data/artworks';
import { formatPrice } from './format';
import { site } from '../data/site';

export type Sale =
  | { kind: 'none' }
  | { kind: 'sold' }
  | { kind: 'reserved' }
  | { kind: 'buy'; price: number; url: string; demo?: boolean }
  | { kind: 'ask'; price: number };

/** Ce qu'on peut faire avec une œuvre, d'après son prix, son lien et son statut. */
export function saleOf(a: Artwork): Sale {
  if (a.status === 'vendu') return { kind: 'sold' };
  if (a.status === 'reserve') return { kind: 'reserved' };
  if (a.price && a.buyUrl) return { kind: 'buy', price: a.price, url: a.buyUrl };
  if (a.price && site.demoPayments) return { kind: 'buy', price: a.price, url: `/demo-paiement/${a.slug}`, demo: true };
  if (a.price) return { kind: 'ask', price: a.price };
  return { kind: 'none' };
}

/** Petit libellé pour les listes : « 450 € », « Vendu », « Réservé » ou rien. */
export function saleLabel(a: Artwork): string | null {
  const s = saleOf(a);
  if (s.kind === 'sold') return 'Vendu';
  if (s.kind === 'reserved') return 'Réservé';
  if (s.kind === 'buy' || s.kind === 'ask') return formatPrice(s.price);
  return null;
}

import { Link } from 'react-router';
import type { Artwork } from '../data/artworks';
import { site } from '../data/site';
import { formatPrice } from '../lib/format';
import { saleOf } from '../lib/sale';
import { Arrow } from './Icons';

const primary =
  'group inline-flex items-center justify-center gap-4 rounded-full bg-bone px-7 py-4 text-xs tracking-[0.2em] text-night uppercase transition-colors hover:bg-flame';
const secondary =
  'group inline-flex items-center justify-center gap-4 rounded-full border border-bone/30 px-7 py-4 text-xs tracking-[0.2em] uppercase transition-colors hover:border-bone';

/** Bloc prix + achat d'une œuvre. */
export default function Purchase({ artwork: a }: { artwork: Artwork }) {
  const sale = saleOf(a);
  const subject = (s: string) => `mailto:${site.email}?subject=${encodeURIComponent(s)}`;
  const ask = subject(`Tableau « ${a.title} »`);

  if (sale.kind === 'sold' || sale.kind === 'reserved') {
    return (
      <div>
        <p className="flex items-center gap-3 font-display text-5xl uppercase">
          <span className="size-3 rounded-full bg-flame" aria-hidden />
          {sale.kind === 'sold' ? 'Vendu' : 'Réservé'}
        </p>
        <p className="mt-3 max-w-sm font-serif text-xl text-bone/70 italic">
          {sale.kind === 'sold'
            ? 'Cette œuvre a trouvé sa place. Envie d’une pièce dans le même esprit ? Parlons d’une commande.'
            : 'Cette œuvre est réservée. Écrivez-moi pour être prévenu si elle redevient disponible.'}
        </p>
        <a href={subject(sale.kind === 'sold' ? `Commande dans l’esprit de « ${a.title} »` : `Tableau « ${a.title} » (réservé)`)} className={`${primary} mt-8`}>
          {sale.kind === 'sold' ? 'Commander une œuvre' : 'Me prévenir'}
          <Arrow className="size-4 transition-transform group-hover:translate-x-1" />
        </a>
      </div>
    );
  }

  if (sale.kind === 'none') {
    return (
      <a href={ask} className={primary}>
        Ce tableau m'intéresse <Arrow className="size-4 transition-transform group-hover:translate-x-1" />
      </a>
    );
  }

  return (
    <div>
      <p className="text-xs tracking-[0.2em] text-ash uppercase">Prix</p>
      <p className="mt-2 font-display text-6xl leading-none">{formatPrice(sale.price)}</p>
      <p className="mt-2 text-xs text-ash">TTC, hors frais de port</p>

      <div className="mt-8 flex flex-wrap gap-3">
        {sale.kind === 'buy' ? (
          <>
            {sale.demo ? (
              <Link to={sale.url} viewTransition className={primary}>
                Acheter <Arrow className="size-4 transition-transform group-hover:translate-x-1" />
              </Link>
            ) : (
              <a href={sale.url} rel="noopener" className={primary}>
                Acheter <Arrow className="size-4 transition-transform group-hover:translate-x-1" />
              </a>
            )}
            <a href={ask} className={secondary}>Poser une question</a>
          </>
        ) : (
          <a href={subject(`Achat du tableau « ${a.title} »`)} className={primary}>
            Je souhaite l'acquérir <Arrow className="size-4 transition-transform group-hover:translate-x-1" />
          </a>
        )}
      </div>

      {sale.kind === 'buy' && (
        <ul className="mt-6 flex flex-wrap gap-2 text-[0.65rem] tracking-[0.2em] text-ash uppercase" aria-label="Moyens de paiement acceptés">
          {['Carte bancaire', 'PayPal', 'Apple Pay', 'Google Pay'].map((m) => (
            <li key={m} className="rounded-full border border-line px-3 py-1.5">{m}</li>
          ))}
        </ul>
      )}

      <p className="mt-6 max-w-sm text-sm leading-relaxed text-ash">
        {sale.kind === 'buy' && <>Paiement sécurisé par Stripe. </>}
        {site.shipping}{' '}
        <Link to="/conditions-de-vente" className="underline underline-offset-4 hover:text-bone">Conditions de vente</Link>
      </p>
    </div>
  );
}

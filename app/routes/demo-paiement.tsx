import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router';
import type { Route } from './+types/demo-paiement';
import NotFoundView from '../components/NotFoundView';
import { Arrow } from '../components/Icons';
import { artworks, findArtwork } from '../data/artworks';
import { site } from '../data/site';
import { formatPrice } from '../lib/format';
import { seo } from '../lib/meta';

export const meta = ({ params }: Route.MetaArgs) => [
  ...seo({ title: 'Paiement (démonstration)', path: `/demo-paiement/${params.slug}` }),
  { name: 'robots', content: 'noindex' },
];

const methods = ['Carte bancaire', 'PayPal', 'Apple Pay', 'Google Pay'];

/**
 * Simule la page de paiement Stripe tant que les vrais liens ne sont pas en place.
 * Aucune donnée n'est saisie ni envoyée.
 */
export default function DemoPaiement() {
  const { slug } = useParams();
  const a = artworks[findArtwork(slug)];
  const navigate = useNavigate();
  const [method, setMethod] = useState(methods[0]);

  if (!a || !a.price || !site.demoPayments) return <NotFoundView />;

  return (
    <section className="px-5 pt-32 pb-32 sm:px-8 sm:pt-40">
      <div role="note" className="mb-12 flex items-start gap-3 rounded-2xl border border-flame/50 bg-flame/10 p-5 text-sm leading-relaxed">
        <span className="mt-1.5 size-2 shrink-0 rounded-full bg-flame" aria-hidden />
        <p>
          <strong className="font-semibold">Mode démonstration.</strong> Cette page simule le paiement : aucune donnée n'est
          demandée et aucun argent n'est débité. Une fois les liens Stripe en place, le bouton « Acheter » mènera
          directement à la page de paiement sécurisée de Stripe.
        </p>
      </div>

      <div className="grid gap-12 md:grid-cols-12">
        <div className="md:col-span-5">
          <img src={a.images[0].src} srcSet={a.images[0].srcSet} sizes="(min-width: 768px) 40vw, 100vw" alt={a.images[0].alt} className="w-full max-w-md" />
        </div>

        <div className="md:col-span-6 md:col-start-7">
          <p className="text-xs tracking-[0.2em] text-ash uppercase">Récapitulatif</p>
          <h1 className="mt-3 font-display text-6xl leading-[0.9] uppercase sm:text-7xl">{a.title}</h1>
          <dl className="mt-10 border-t border-line text-sm">
            {[
              ['Œuvre originale', formatPrice(a.price)],
              ['Livraison', 'Calculée au paiement'],
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between border-b border-line py-4">
                <dt className="text-ash">{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
            <div className="flex items-baseline justify-between py-5">
              <dt className="text-xs tracking-[0.2em] uppercase">Total</dt>
              <dd className="font-display text-5xl">{formatPrice(a.price)}</dd>
            </div>
          </dl>

          <fieldset className="mt-8">
            <legend className="mb-4 text-xs tracking-[0.2em] text-ash uppercase">Moyen de paiement</legend>
            <div className="grid grid-cols-2 gap-3">
              {methods.map((m) => (
                <label
                  key={m}
                  className={`flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-4 text-sm transition-colors ${method === m ? 'border-flame bg-flame/10' : 'border-line hover:border-bone/40'}`}
                >
                  <input type="radio" name="method" value={m} checked={method === m} onChange={() => setMethod(m)} className="accent-[var(--color-flame)]" />
                  {m}
                </label>
              ))}
            </div>
          </fieldset>

          <button
            type="button"
            onClick={() => navigate('/merci', { viewTransition: true })}
            className="group mt-10 flex w-full items-center justify-center gap-4 rounded-full bg-bone px-7 py-5 text-xs tracking-[0.2em] text-night uppercase transition-colors hover:bg-flame"
          >
            Simuler le paiement de {formatPrice(a.price)} <Arrow className="size-4 transition-transform group-hover:translate-x-1" />
          </button>
          <Link to={`/tableaux/${a.slug}`} viewTransition className="mt-5 block text-center text-xs tracking-[0.2em] text-ash uppercase hover:text-bone">
            Annuler et revenir au tableau
          </Link>
        </div>
      </div>
    </section>
  );
}

import { Link } from 'react-router';
import Split from '../components/Split';
import { Arrow } from '../components/Icons';
import { site } from '../data/site';
import { seo } from '../lib/meta';

export const meta = () => [...seo({ title: 'Merci', path: '/merci' }), { name: 'robots', content: 'noindex' }];

/** Page de retour après un paiement Stripe (à configurer dans chaque lien de paiement). */
export default function Merci() {
  return (
    <section className="flex min-h-svh flex-col justify-end px-5 pt-32 pb-16 sm:px-8">
      <p className="mb-6 text-xs tracking-[0.2em] text-ash uppercase">(Commande confirmée)</p>
      <h1 className="font-display text-[22vw] leading-[0.82] uppercase lg:text-[18vw]">
        <Split text="Merci" step={0} />
        <span className="text-flame">
          <Split text="!" delay={120} />
        </span>
      </h1>
      <div className="mt-10 grid gap-10 md:grid-cols-12">
        <div className="space-y-4 font-serif text-2xl leading-snug md:col-span-6">
          <p>Votre paiement est bien reçu, et cette œuvre est désormais la vôtre.</p>
          <p className="text-bone/70">
            Vous allez recevoir un e-mail de confirmation. Je prépare l'emballage avec soin et je vous écris dès que le colis
            part, avec son numéro de suivi.
          </p>
          <p className="text-bone/70">
            Une question ? <a href={`mailto:${site.email}`} className="underline underline-offset-4 hover:text-flame">{site.email}</a>
          </p>
        </div>
        <div className="flex items-end md:col-span-5 md:col-start-8 md:justify-end">
          <Link to="/tableaux" viewTransition className="group inline-flex items-center gap-4 rounded-full bg-bone px-7 py-4 text-xs tracking-[0.2em] text-night uppercase hover:bg-flame">
            Revenir aux tableaux <Arrow className="size-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}

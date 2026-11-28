import { Link } from 'react-router';
import LegalPage, { Fill } from '../components/LegalPage';
import { legal, site } from '../data/site';
import { seo } from '../lib/meta';

export const meta = () =>
  seo({ title: 'Conditions générales de vente', path: '/conditions-de-vente', description: `Conditions de vente des œuvres de ${site.artist}.` });

export default function ConditionsDeVente() {
  return (
    <LegalPage eyebrow="CGV" title="Conditions générales de vente" updated={legal.updated}>
      <section>
        <h2>1. Vendeur</h2>
        <p>
          Les œuvres présentées sur ce site sont vendues par <Fill value={legal.fullName} label="Nom et prénom" />,
          artiste-auteur ({site.artist}), SIRET <Fill value={legal.siret} label="SIRET" />, <Fill value={legal.address} label="Adresse" />.
          Contact : <a href={`mailto:${site.email}`}>{site.email}</a>.
        </p>
        <p>Les présentes conditions s'appliquent à toute commande passée sur ce site par un acheteur particulier.</p>
      </section>

      <section>
        <h2>2. Les œuvres</h2>
        <p>
          Chaque œuvre est une pièce originale et unique, peinte à la main et signée par l'artiste. Les photographies sont
          aussi fidèles que possible ; de légères différences de couleurs peuvent exister selon l'écran utilisé. Les
          dimensions sont indiquées sur la fiche de chaque œuvre.
        </p>
      </section>

      <section>
        <h2>3. Prix</h2>
        <p>
          Les prix sont indiqués en euros, toutes taxes comprises. {legal.vat} Les frais de livraison sont indiqués avant la
          validation du paiement.
        </p>
      </section>

      <section>
        <h2>4. Commande et paiement</h2>
        <p>
          La commande se fait en cliquant sur « Acheter » depuis la fiche de l'œuvre, puis en réglant sur la page de
          paiement sécurisée de Stripe. Moyens de paiement acceptés : carte bancaire, PayPal, Apple Pay et Google Pay.
        </p>
        <p>
          La vente est conclue à la confirmation du paiement ; un e-mail de confirmation vous est alors envoyé. L'œuvre
          étant unique, elle est retirée de la vente dès le premier paiement accepté.
        </p>
      </section>

      <section>
        <h2>5. Livraison</h2>
        <p>
          Les œuvres sont emballées avec soin et expédiées par envoi suivi, en principe sous {legal.shippingDelay} après le
          paiement, à l'adresse indiquée lors de la commande. Une remise en main propre peut être convenue par e-mail.
        </p>
        <p>
          En cas de colis endommagé, merci de le signaler au transporteur à la réception et de nous écrire sous 48 heures,
          photos à l'appui.
        </p>
      </section>

      <section>
        <h2>6. Droit de rétractation</h2>
        <p>
          Conformément à l'article L221-18 du Code de la consommation, vous disposez de 14 jours à compter de la réception
          de l'œuvre pour vous rétracter, sans avoir à vous justifier. Il suffit d'écrire à{' '}
          <a href={`mailto:${site.email}`}>{site.email}</a>.
        </p>
        <p>
          L'œuvre doit être retournée dans son état d'origine, soigneusement emballée, dans les 14 jours suivant votre
          demande. Les frais de retour restent à votre charge. Le remboursement, frais de livraison initiaux compris (au
          tarif standard), intervient sous 14 jours après réception de l'œuvre retournée, par le même moyen de paiement.
        </p>
      </section>

      <section>
        <h2>7. Garanties</h2>
        <p>
          Vous bénéficiez de la garantie légale de conformité (articles L217-1 et suivants du Code de la consommation) et
          de la garantie contre les vices cachés (articles 1641 et suivants du Code civil).
        </p>
      </section>

      <section>
        <h2>8. Propriété intellectuelle</h2>
        <p>
          L'achat d'une œuvre transfère la propriété de l'objet, mais pas les droits d'auteur : l'œuvre ne peut pas être
          reproduite (impression, produits dérivés, publication commerciale…) sans l'accord écrit de l'artiste (article
          L111-3 du Code de la propriété intellectuelle).
        </p>
      </section>

      <section>
        <h2>9. Litiges et médiation</h2>
        <p>
          En cas de difficulté, écrivez-nous d'abord : nous chercherons une solution à l'amiable. À défaut, vous pouvez
          recourir gratuitement au médiateur de la consommation :{' '}
          {legal.mediator.name ? (
            <a href={legal.mediator.url} target="_blank" rel="noopener noreferrer">{legal.mediator.name}</a>
          ) : (
            <Fill value="" label="Médiateur" />
          )}
          .
        </p>
        <p>Les présentes conditions sont soumises au droit français.</p>
      </section>

      <section>
        <p className="text-base text-ash">
          Voir aussi les <Link to="/mentions-legales">mentions légales</Link>.
        </p>
      </section>
    </LegalPage>
  );
}

import { Link } from 'react-router';
import LegalPage, { Fill } from '../components/LegalPage';
import { legal, site } from '../data/site';
import { seo } from '../lib/meta';

export const meta = () => seo({ title: 'Mentions légales', path: '/mentions-legales', description: `Mentions légales du site de ${site.artist}.` });

export default function MentionsLegales() {
  return (
    <LegalPage eyebrow="Informations" title="Mentions légales">
      <section>
        <h2>Éditeur du site</h2>
        <p>
          <Fill value={legal.fullName} label="Nom et prénom" />, artiste-auteur, exerçant sous le nom d'artiste {site.artist}.
          <br />
          SIRET : <Fill value={legal.siret} label="SIRET" />
          <br />
          Adresse : <Fill value={legal.address} label="Adresse" />
          <br />
          Contact : <a href={`mailto:${site.email}`}>{site.email}</a>
          <br />
          {legal.vat}
        </p>
        <p>Directeur de la publication : <Fill value={legal.fullName} label="Nom et prénom" />.</p>
      </section>

      <section>
        <h2>Hébergement</h2>
        <p>{legal.host}</p>
      </section>

      <section>
        <h2>Propriété intellectuelle</h2>
        <p>
          Les œuvres reproduites sur ce site, leurs photographies et les textes sont la propriété de {site.artist}. Toute
          reproduction, même partielle, sans autorisation écrite est interdite. Certaines œuvres rendent hommage à des
          personnages et personnalités de la culture populaire ; les marques et personnages cités appartiennent à leurs
          détenteurs respectifs.
        </p>
      </section>

      <section>
        <h2>Données personnelles</h2>
        <p>
          Ce site ne dépose aucun cookie de suivi et n'utilise aucun outil de mesure d'audience. Les seules données
          traitées sont celles que vous transmettez volontairement : vos e-mails, et vos informations de commande lors d'un
          achat.
        </p>
        <p>
          Les paiements sont traités par Stripe (et PayPal si vous choisissez ce moyen) : vos données bancaires ne
          transitent jamais par ce site. Les informations de commande (nom, adresse de livraison, e-mail) servent
          uniquement à expédier l'œuvre et à respecter les obligations comptables, puis sont conservées pendant la durée
          légale (10 ans pour les pièces comptables).
        </p>
        <p>
          Vous pouvez accéder à vos données, les rectifier ou en demander l'effacement en écrivant à{' '}
          <a href={`mailto:${site.email}`}>{site.email}</a>. Vous pouvez aussi saisir la CNIL (www.cnil.fr).
        </p>
      </section>

      <section>
        <h2>Vente</h2>
        <p>
          Les ventes d'œuvres sont régies par les <Link to="/conditions-de-vente">conditions générales de vente</Link>.
        </p>
      </section>
    </LegalPage>
  );
}

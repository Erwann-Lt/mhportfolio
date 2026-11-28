/**
 * Informations générales — tout le site se met à jour à partir d'ici.
 * Les lignes marquées TODO sont à compléter avant de vendre.
 */
export const site = {
  artist: 'Mickaël H.',
  tagline: 'Artiste peintre',
  location: 'Bretagne',
  born: 1985,
  // TODO: remplacer par la vraie adresse e-mail
  email: 'contact@contact.com',
  instagram: 'https://www.instagram.com/miguech1/',
  // URL d'une boutique externe (null = lien masqué partout)
  shop: null as string | null,
  description:
    'Mickaël H., artiste peintre en Bretagne. Joker, Mario, Bardot, Gainsbourg… les icônes de la pop culture repeintes à la main.',

  /**
   * Paiement de démonstration : tant que c'est `true`, une œuvre avec un prix mais sans lien
   * Stripe (`buyUrl`) affiche quand même « Acheter », qui mène à une page de paiement simulé.
   * Passer à `false` dès que les vrais liens Stripe sont en place.
   */
  demoPayments: true,

  /** Texte affiché sous le bouton « Acheter ». */
  // TODO: adapter à votre façon d'expédier
  shipping: 'Œuvre originale et unique, signée. Emballage soigné, envoi suivi en France métropolitaine.',
};

/**
 * Informations légales du vendeur, affichées dans les mentions légales et les CGV.
 * Obligatoires dès que vous vendez en ligne.
 */
export const legal = {
  // TODO: nom et prénom tels que déclarés à l'Urssaf
  fullName: '',
  // TODO: numéro SIRET (14 chiffres), obtenu à l'inscription comme artiste-auteur
  siret: '',
  // TODO: adresse postale (ou adresse de domiciliation)
  address: '',
  // Mention TVA : la plupart des artistes-auteurs débutants sont en franchise de TVA.
  vat: 'TVA non applicable, art. 293 B du CGI.',
  // TODO: médiateur de la consommation (obligatoire pour vendre à des particuliers)
  mediator: { name: '', url: '' },
  // TODO: délai d'expédition après paiement, repris dans les CGV
  shippingDelay: '7 jours ouvrés',
  host: 'Netlify, Inc., 512 2nd Street, Suite 200, San Francisco, CA 94107, États-Unis — www.netlify.com',
  /** Date de dernière mise à jour des CGV. */
  updated: '28 novembre 2026',
};

declare global {
  const __SITE_URL__: string;
}

/** URL publique du site (fournie par Netlify au build), sans slash final. */
export const SITE_URL: string = __SITE_URL__;

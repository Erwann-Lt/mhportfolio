# Mickaël H. — Portfolio

Portfolio d'un artiste peintre (Bretagne) : les icônes de la pop culture, repeintes à la main.

**Stack :** React Router 7 (mode framework, pré-rendu statique) · React 19 · TypeScript · Tailwind CSS v4 · Vite

Chaque page est pré-rendue en HTML au build : référencement, aperçus de partage (Open Graph)
et affichage instantané, sans serveur.

## Démarrer

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # génère build/client (site statique)
npm run typecheck
```

## Modifier le contenu

| Quoi | Où |
| --- | --- |
| E-mail, Instagram, boutique, ville… | `app/data/site.ts` |
| Tableaux (titre, année, dimensions, description, couleur d'ambiance) | `app/data/catalog.ts` |
| Images des tableaux | `app/assets/artworks/<nom>-640.webp` et `<nom>-1280.webp` |
| Couleurs et polices | bloc `@theme` dans `app/app.css` |

Le lien **Boutique** n'apparaît que si `site.shop` est renseigné.

## Vendre une œuvre

Le paiement passe par des **liens de paiement Stripe** (carte bancaire, PayPal, Apple Pay, Google Pay).
Pour chaque tableau, dans `app/data/catalog.ts` :

```ts
price: 450,                                   // prix TTC en euros
buyUrl: 'https://buy.stripe.com/xxxxxxxx',    // lien de paiement Stripe
status: 'vendu',                              // une fois vendu (ou 'reserve')
```

- Prix + lien → bouton **Acheter**.
- Prix sans lien → bouton **Je souhaite l'acquérir** (e-mail).
- `status: 'vendu'` → badge **Vendu** partout, et proposition de commande.

**Mode démonstration** : tant que `site.demoPayments` vaut `true` (`app/data/site.ts`), une œuvre
avec un prix mais sans `buyUrl` affiche quand même « Acheter », qui mène à une page de paiement
simulé (`/demo-paiement/<slug>`, aucune donnée demandée) puis à `/merci`. Les prix actuels marqués
`// PRIX FICTIF` dans le catalogue sont à remplacer, et `demoPayments` à passer à `false`
quand les vrais liens Stripe sont en place.

Dans Stripe, régler chaque lien sur « limiter à 1 paiement », demander l'adresse de livraison,
et rediriger après paiement vers `https://<votre-site>/merci`.

Les informations vendeur (nom, SIRET, adresse, médiateur) se complètent dans `legal`
(`app/data/site.ts`) ; elles alimentent les pages *Mentions légales* et *Conditions de vente*.
Une nouvelle œuvre ajoutée au catalogue est automatiquement pré-rendue et ajoutée au sitemap.

## Déploiement (Netlify)

Tout est dans `netlify.toml` : build `npm run build`, dossier publié `build/client`, Node 22,
redirections 301 depuis les anciennes URLs, vraie page 404 et cache long sur les fichiers versionnés.
Netlify fournit l'URL du site au build (variable `URL`), utilisée pour les liens canoniques,
les images de partage et le sitemap.

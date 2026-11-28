const eur = new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 });

/** 450 → « 450 € » (espace insécable). */
export const formatPrice = (n: number) => eur.format(n).replace(/\s/g, ' ');

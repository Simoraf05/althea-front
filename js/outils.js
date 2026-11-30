import { locale } from './langue.js';

export const formaterPrix = (prix, langue = locale()) =>
  new Intl.NumberFormat(langue, { style: 'currency', currency: 'EUR' }).format(prix);
// On attend une pause dans la frappe avant de relancer la recherche.
export function attendre(fonction, delai) {
  let minuterie;
  return (...argumentsRecus) => {
    clearTimeout(minuterie);
    minuterie = setTimeout(() => fonction(...argumentsRecus), delai);
  };
}

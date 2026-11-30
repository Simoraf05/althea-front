export const formaterPrix = (prix, langue = document.documentElement.lang || 'fr') =>
  new Intl.NumberFormat(langue === 'ar' ? 'ar-EG' : langue === 'en' ? 'en-GB' : 'fr-FR', {
    style: 'currency', currency: 'EUR',
  }).format(Number(prix));

export function attendre(fonction, delai = 200) {
  let minuterie;
  return (...args) => {
    window.clearTimeout(minuterie);
    minuterie = window.setTimeout(() => fonction(...args), delai);
  };
}


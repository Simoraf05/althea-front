export const formaterPrix = (prix) => `${prix.toFixed(2).replace('.', ',')} €`;

export function attendre(fonction, delai) {
  let minuterie;
  return (...argumentsRecus) => {
    clearTimeout(minuterie);
    minuterie = setTimeout(() => fonction(...argumentsRecus), delai);
  };
}

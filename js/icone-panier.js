import { compterArticles } from './panier.js';
import { t } from './langue.js';

export function mettreAJourIcone() {
  const nombre = compterArticles();
  document.querySelectorAll('.panier').forEach((conteneur) => {
    conteneur.classList.toggle('a-des-articles', nombre > 0);
    const compteur = conteneur.querySelector('.compteur');
    const annonce = conteneur.querySelector('.compteur-texte');
    const lien = conteneur.querySelector('a');
    if (compteur) compteur.textContent = String(nombre);
    if (annonce) annonce.textContent = `(${t(nombre === 1 ? '{n} article' : '{n} articles', { n: nombre })})`;
    if (lien) lien.setAttribute('aria-label', t('Panier, {n} article(s)', { n: nombre }));
  });
}


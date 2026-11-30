import { trouverProduit } from './produits.js';
import { t, locale } from './langue.js';
export async function chargerAvis() {
  const liste = document.querySelector('#liste-avis');
  if (!liste) return;
  const etat = document.querySelector('#etat-avis');
  const id = document.querySelector('.fiche').dataset.id;
  if (!trouverProduit(id)) {
    liste.replaceChildren();
    etat.textContent = '';
    liste.closest('.avis').hidden = true;
    return;
  }
  try {
    const reponse = await fetch('data/avis.json');
    if (!reponse.ok) throw new Error(`HTTP ${reponse.status}`);
    const donnees = await reponse.json();
    if (!Array.isArray(donnees)) throw new Error('Format des avis incorrect');
    const avis = donnees.filter((avis) => avis && avis.produit === id
      && Number.isInteger(avis.note) && avis.note >= 1 && avis.note <= 5
      && typeof avis.auteur === 'string' && typeof avis.texte === 'string');
    liste.replaceChildren();
    // Les noms et les avis restent du texte, même avec des balises HTML.
    avis.forEach(({ auteur, note, texte }) => {
      const ligne = document.createElement('li');
      const nom = document.createElement('strong');
      nom.textContent = auteur;
      const etoiles = document.createElement('span');
      etoiles.setAttribute('aria-hidden', 'true');
      etoiles.textContent = ` ${'★'.repeat(note)}${'☆'.repeat(5 - note)} `;
      const annonce = document.createElement('span');
      annonce.className = 'visually-hidden';
      annonce.textContent = t('note', { note });
      const commentaire = document.createElement('p');
      commentaire.textContent = texte;
      ligne.append(nom, etoiles, annonce, commentaire);
      liste.append(ligne);
    });
    const moyenne = avis.reduce((somme, avis) => somme + avis.note, 0) / avis.length;
    etat.textContent = avis.length ? t('moyenne', { n: avis.length, note: new Intl.NumberFormat(locale(), { maximumFractionDigits: 1, minimumFractionDigits: 1 }).format(moyenne) }) : t("Aucun avis pour ce produit.");
  } catch {
    etat.textContent = t("Les avis ne sont pas disponibles pour le moment.");
  }
}

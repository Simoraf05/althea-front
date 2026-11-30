import { choisirLangue } from './langue.js';
import { verifierNom, verifierEmail, verifierMotDePasse, verifierInscription } from './validation.js';
import { formaterPrix } from './outils.js';
import { trierCatalogue, trierPar, lireTri } from './tri.js';
import { normaliser, filtrerProduits } from './recherche.js';
import { lireCriteres, distance, correspondance, chercher } from './recherche.js';
import { produitValide } from './produits.js';

export function lancerTests() {
  const liste = [
    { id: 'a', stock: 0, prioritaire: true, prix: 1 },
    { id: 'b', stock: 3, prioritaire: false, prix: 24 },
    { id: 'c', stock: 2, prioritaire: true, prix: 89.9 },
  ];
  const criteres = (texte) => lireCriteres(new URLSearchParams(texte));
  const exemples = [
    { nom: 'Lampe', description: '', caracteristique: '', prix: 30, stock: 1, dateAjout: '2026-01-01' },
    { nom: 'Lampes', description: '', caracteristique: '', prix: 10, stock: 0, dateAjout: '2026-03-01' },
    { nom: 'Lampeur', description: '', caracteristique: '', prix: 20, stock: 1, dateAjout: '2026-02-01' },
    { nom: 'Superlampe', description: '', caracteristique: '', prix: 40, stock: 1, dateAjout: '2026-04-01' },
  ];
  const avant = JSON.stringify(liste);
  const tries = trierCatalogue(liste);
  const prix = trierPar(liste, 'prix-croissant');
  const essais = [
    ['prix avec décimales', formaterPrix(89.9, 'fr-FR').replace(/\s/g, ' ') === '89,90 €'],
    ['prix entier', formaterPrix(24, 'fr-FR').replace(/\s/g, ' ') === '24,00 €'],
    ['épuisé à la fin', trierCatalogue([{ stock: 0 }, { stock: 3 }])[1].stock === 0],
    ['prioritaire en tête', tries[0].id === 'c'],
    ['prioritaire épuisé à la fin', tries[2].id === 'a'],
    ['tableau d’origine conservé', JSON.stringify(liste) === avant],
    ['prix croissant, épuisé en dernier', prix[0].id === 'b' && prix[1].id === 'c' && prix[2].id === 'a'],
    ['tri inconnu', lireTri('<script>') === 'recommande'],
    ['recherche sans accent', normaliser(' StéThoscope ') === 'stethoscope'],
    ['filtre prix maximum', filtrerProduits([
      { nom: 'A', description: '', caracteristique: '', prix: 24, stock: 1 },
      { nom: 'B', description: '', caracteristique: '', prix: 89.9, stock: 1 },
    ], { prixMax: 50 }).length === 1],
  ];
  essais.push(
    ['catégorie inventée', criteres('categorie[]=pirate').categories.length === 0],
    ['prix abc', criteres('prixMax=abc').prixMax === Infinity],
    ['ordre inventé', criteres('ordre=pirate').ordre === 'asc'],
    ['distance avec une lettre manquante', distance('stetoscope', 'stethoscope') === 1],
    ['rang exact dans un titre', correspondance('Otoscope à LED', 'otoscope') === 1],
    ['rang une lettre', correspondance('stethoscope', 'stetoscope') === 2],
    ['rang début du mot', correspondance('oxymètre', 'oxy') === 3],
    ['rang contient', correspondance('tensiometre', 'iomet') === 4],
    ['aucune correspondance', correspondance('Lampe', 'table') === 0],
    ['ordre complet', chercher(exemples, criteres('q=lampe')).map((p) => p.nom).join(',') === 'Lampe,Lampes,Lampeur,Superlampe'],
    ['prix décroissant', chercher(exemples, criteres('tri=prix&ordre=desc'))[0].prix === 40],
    ['nouveauté décroissante', chercher(exemples, criteres('tri=nouveaute&ordre=desc'))[0].nom === 'Superlampe'],
    ['disponibilité', chercher(exemples, criteres('tri=disponibilite')).at(-1).stock === 0],
    ['produit invalide écarté', !produitValide({ id: 'ABC', nom: 'A', prix: -1, stock: 0 })],
  );
  essais.push(
    ['e-mail sans arobase', verifierEmail('adresse.example.com') === 'erreur-email'],
    ['mot de passe trop court', verifierMotDePasse('Abcde1!') === 'erreur-mdp'],
    ['mot de passe incomplet', verifierMotDePasse('abcdefg1') === 'erreur-mdp'],
    ['mot de passe valide', verifierMotDePasse('Abcdef1!') === null],
    ['nom avec apostrophe', verifierNom('N’Diaye') === null],
    ['nom avec chiffres refusé', verifierNom('12345') === 'erreur-nom'],
    ['confirmation différente', Boolean(verifierInscription({ prenom: 'Ryan', nom: 'Mambou', email: 'a@b.fr', mdp: 'Abcdef1!', confirmation: 'autre', cgu: true }).confirmation)],
    ['stockage sans données personnelles', Object.keys(localStorage).every((cle) => ['althea-panier', 'althea-langue'].includes(cle))],
  );
  essais.push(
    ['langue inventée', choisirLangue(new URLSearchParams('lang=xx'), 'en', 'ar') === 'fr'],
    ['choix conservé', choisirLangue(new URLSearchParams(), 'en', 'fr') === 'en'],
  );
  essais.forEach(([nom, ok]) => console.assert(ok, `Échec : ${nom}`));
  const reussis = essais.filter(([, ok]) => ok).length;
  const resultat = `Tests : ${reussis} / ${essais.length} réussis`;
  console.log(resultat);
  const message = document.createElement('p');
  message.id = 'resultats-tests';
  message.setAttribute('role', 'status');
  message.textContent = resultat;
  document.querySelector('main').prepend(message);
}

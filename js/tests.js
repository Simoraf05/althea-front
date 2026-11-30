import { produits, produitValide } from './produits.js';
import { formaterPrix } from './outils.js';
import { trierCatalogue, trierPar, lireTri } from './tri.js';
import { normaliser, lireNombre, lireCriteres, distance, correspondance, chercher } from './recherche.js';
import { verifierNom, verifierEmail, verifierMotDePasse, verifierInscription, reglesManquantes } from './validation.js';
import { creerCarte } from './catalogue.js';
import { creerCarteAvis } from './avis.js';

const avisPiege = {
  auteur: "Pirate <img src=x onerror=alert('XSS')>",
  note: 1,
  texte: "<b>Avis piégé</b> : ce texte doit s’afficher tel quel, sans gras.",
};

const produitPiege = {
  id: 'gants-piege', nom: 'Gants nitrile <img src=\"x\" onerror=\"alert(1)\">',
  prix: 12.9, stock: 60, categorie: 'consommables', image: 'img/categorie-consommables.svg',
};

export function lancerTests() {
  const p = new URLSearchParams('categorie%5B%5D=pirate&prixMax=abc&tri=__proto__&ordre=nope');
  const criteres = lireCriteres(p);
  const prioritaire = { id: 'p', stock: 3, prioritaire: true, prix: 30 };
  const standard = { id: 's', stock: 2, prioritaire: false, prix: 10 };
  const epuise = { id: 'e', stock: 0, prioritaire: false, prix: 1 };
  const tableauSource = [standard, epuise, prioritaire];
  const lampe = (nom) => ({ id: normaliser(nom), nom, prix: 10, stock: 1, categorie: 'soins' });
  const lampes = ['Superlampe', 'Lampeur', 'Lampes', 'Lampe', 'Bougie'].map(lampe);
  const essais = [
    ['les 8 produits fournis sont chargés depuis le JSON', produits.length === 8],
    ['un produit a les champs attendus', produitValide(produits[0])],
    ['formater le prix français', formaterPrix(89.9, 'fr') === '89,90 €'],
    ['prioritaire en tête', trierCatalogue(tableauSource)[0] === prioritaire],
    ['le tri ne modifie pas le tableau d’origine', tableauSource[0] === standard],
    ['un prix incorrect est ignoré comme critère', lireNombre('abc', Infinity) === Infinity],
    ['catégorie et tri inventés rejetés par liste blanche', criteres.categories.length === 0 && criteres.tri === 'pertinence' && criteres.ordre === 'asc'],
    ['accents normalisés', normaliser(' StéThoscope ') === 'stethoscope'],
    ['distance de Levenshtein égale à 1', distance('stetoscope', 'stethoscope') === 1],
    ['ordre des correspondances exactes', correspondance('Otoscope à LED', 'otoscope') === 1],
    ['ordre des correspondances approchées', correspondance('Stéthoscope double pavillon', 'stetoscope') === 2],
    ['ordre des correspondances commençant par', correspondance('Oxymètre de pouls', 'oxy') === 3],
    ['ordre des correspondances contenant', correspondance('Tensiomètre électronique', 'iomet') === 4],
    ['une recherche inconnue ne correspond pas', correspondance('Glucomètre', 'tensiomètre') === 0],
    ['q=otoscope retourne le produit correspondant', chercher(produits, { mot: 'otoscope' })[0]?.id === 'otoscope'],
    ['la faute stetoscope trouve le stéthoscope', chercher(produits, { mot: 'stetoscope' })[0]?.id === 'stethoscope'],
    ['prix décroissants', trierPar(produits, 'prix', 'desc')[0].prix >= trierPar(produits, 'prix', 'desc').at(-1).prix],
    ['nouveautés décroissantes', trierPar(produits, 'nouveaute', 'desc')[0].dateAjout >= trierPar(produits, 'nouveaute', 'desc').at(-1).dateAjout],
    ['disponibles avant les produits épuisés', trierPar(produits, 'disponibilite')[0].stock > 0 && trierPar(produits, 'disponibilite').at(-1).stock === 0],
    ['ordre complet : exact, un caractère, commence par, contient', chercher(lampes, { mot: 'lampe' }).map((x) => x.nom).join() === 'Lampe,Lampes,Lampeur,Superlampe'],
    ['à rang égal, l’ordre du catalogue est conservé', chercher(produits, { mot: 'tensiometre' }).map((x) => x.id).join() === 'tensiometre-bras,poignet,brassard'],
    ['prix croissants', trierPar(produits, 'prix', 'asc')[0].prix <= trierPar(produits, 'prix', 'asc').at(-1).prix],
    ['facettes prix et stock combinées', (() => { const r = chercher(produits, { prixMax: 50, dispo: true }); return r.length === 4 && r.every((x) => x.prix <= 50 && x.stock > 0); })()],
    ['le produit piège du catalogue s’affiche en texte', (() => { const piege = produits.find((x) => x.id === 'gants'); const carte = piege && creerCarte(piege); return Boolean(carte) && !carte.querySelector('h3 img') && carte.querySelector('h3').textContent === piege.nom; })()],
    ['N’Diaye est un nom valide', verifierNom('N’Diaye')],
    ['les chiffres seuls ne sont pas un nom', !verifierNom('12345')],
    ['une adresse e-mail sans arobase est refusée', !verifierEmail('nom.exemple.test')],
    ['les 5 règles acceptent Abcdef1!', verifierMotDePasse('Abcdef1!') && reglesManquantes('Abcdef1!').length === 0],
    ['un mot de passe sans majuscule est refusé', !verifierMotDePasse('abcdefg1')],
    ['la confirmation et les CGU sont vérifiées', Boolean(verifierInscription({ prenom: 'Ada', nom: 'Lovelace', email: 'ada@example.org', mdp: 'Abcdef1!', confirmation: 'Autre1!!', cgu: false }).confirmation)],
    ['le produit piégé est un fixture de test et son nom reste du texte', produitValide(produitPiege) && !creerCarte(produitPiege).querySelector('h3 img') && creerCarte(produitPiege).querySelector('h3').textContent === produitPiege.nom],
    ['le HTML d’un avis piégé reste affiché comme texte', (() => { const ligne = creerCarteAvis(avisPiege); return !ligne.querySelector('img, b') && ligne.querySelector('.avis-auteur').textContent === avisPiege.auteur && ligne.querySelector('.avis-texte').textContent === avisPiege.texte; })()],
    ['le stockage Althea ne contient que panier et préférences langue/thème', [...Array(localStorage.length).keys()].map((i) => localStorage.key(i)).filter((key) => key?.startsWith('althea-')).every((key) => ['althea-panier-v1', 'althea-langue'].includes(key))],
  ];
  essais.forEach(([nom, ok]) => console.assert(ok, `Échec : ${nom}`));
  const reussis = essais.filter(([, ok]) => ok).length;
  const statut = document.querySelector('#statut-tests');
  if (statut) {
    statut.textContent = `Tests : ${reussis} / ${essais.length} réussis`;
    statut.hidden = false;
  }
  console.log(`Tests : ${reussis} / ${essais.length} réussis`);
  return { reussis, total: essais.length };
}

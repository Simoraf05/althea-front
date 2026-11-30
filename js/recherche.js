import { t, tn } from './langue.js';
import { produits } from './produits.js';
import { afficherCatalogue, brancherAjouts } from './catalogue.js';
import { trierCatalogue } from './tri.js';
import { attendre } from './outils.js';
export const normaliser = (texte) => texte.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
export const lireNombre = (texte, parDefaut) => {
  const nombre = Number(texte);
  return texte !== null && texte.trim() !== '' && Number.isFinite(nombre) && nombre >= 0 ? nombre : parDefaut;
};

export const filtrerProduits = (liste, { mot = '', description = '', caracteristique = '', prixMin = 0,
  prixMax = Infinity, dispo = false, categories = [] } = {}) => liste.filter((produit) =>
  normaliser(produit.nom).includes(normaliser(mot))
  && normaliser(produit.description).includes(normaliser(description))
  && normaliser(produit.caracteristique).includes(normaliser(caracteristique))
  && produit.prix >= prixMin && produit.prix <= prixMax
  && (!dispo || produit.stock > 0)
  && (categories.length === 0 || categories.includes(produit.categorie)));

export const lireCriteres = (params) => ({
  mot: params.get('q') ?? params.get('nom') ?? params.get('titre') ?? '',
  description: params.get('description') ?? '',
  caracteristique: params.get('caracteristique') ?? '',
  prixMin: lireNombre(params.get('prixMin'), 0),
  prixMax: lireNombre(params.get('prixMax'), Infinity),
  dispo: (params.get('disponible') ?? params.get('disponibles')) === 'oui',
  categories: params.getAll('categorie[]').filter((c) => ['diagnostic', 'soins', 'mobilier', 'consommables'].includes(c)),
  tri: ['pertinence', 'prix', 'nouveaute', 'disponibilite'].includes(params.get('tri')) ? params.get('tri') : 'pertinence',
  ordre: params.get('ordre') === 'desc' ? 'desc' : 'asc',
});
// On compte les lettres à changer, ajouter ou retirer pour corriger une faute.
export function distance(a, b) {
  let avant = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const ligne = [i];
    for (let j = 1; j <= b.length; j++) {
      ligne[j] = Math.min(avant[j] + 1, ligne[j - 1] + 1,
        avant[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
    avant = ligne;
  }
  return avant[b.length];
}

// Ordre : exact, une lettre de différence, début du mot, puis contenu.
export function correspondance(texte, recherche) {
  const q = normaliser(recherche);
  if (!q) return 4;
  const normal = normaliser(texte);
  const morceaux = [normal, ...normal.split(/\s+/)];
  if (morceaux.some((m) => m === q)) return 1;
  if (q.length >= 4 && morceaux.some((m) => Math.abs(m.length - q.length) <= 1 && distance(m, q) === 1)) return 2;
  if (morceaux.some((m) => m.startsWith(q))) return 3;
  if (normal.includes(q)) return 4;
  return 0;
}

export const COMPARER = {
  prix: (a, b) => a.prix - b.prix,
  nouveaute: (a, b) => a.dateAjout.localeCompare(b.dateAjout),
  disponibilite: (a, b) => Number(b.stock > 0) - Number(a.stock > 0),
};

export function chercher(liste, c) {
  const selection = liste.map((p) => ({ p,
    nom: correspondance(p.nom, c.mot), description: correspondance(p.description, c.description),
  })).filter(({ p, nom, description }) => nom && description
    && normaliser(p.caracteristique).includes(normaliser(c.caracteristique))
    && p.prix >= c.prixMin && p.prix <= c.prixMax
    && (!c.dispo || p.stock > 0)
    && (!c.categories.length || c.categories.includes(p.categorie)));
  if (c.tri === 'pertinence') {
    const catalogue = trierCatalogue(liste);
    selection.sort((a, b) => a.nom - b.nom || a.description - b.description
      || catalogue.indexOf(a.p) - catalogue.indexOf(b.p));
  } else {
    const sens = c.ordre === 'desc' ? -1 : 1;
    selection.sort((a, b) => sens * COMPARER[c.tri](a.p, b.p));
  }
  return selection.map(({ p }) => p);
}

export function afficherResultats(criteres) {
  const debut = performance.now();
  const selection = chercher(produits, criteres);
  afficherCatalogue(document.querySelector('#resultats-produits'), selection);
  document.querySelector('#titre-resultats').textContent = criteres.mot.trim() ? t('resultats-pour', { mot: criteres.mot, nombre: tn('produits', selection.length) }) : t('tous-produits', { nombre: tn('produits', selection.length) });
  document.querySelector('#aucun-resultat').hidden = selection.length !== 0;
  if (performance.now() - debut > 100) console.warn('La recherche dépasse 100 ms.');
}

export function initialiserRecherche() {
  const liste = document.querySelector('#resultats-produits');
  if (!liste) return;
  const c = lireCriteres(new URLSearchParams(location.search));
  const form = document.querySelector('.facettes');
  form.querySelector('#f-nom').value = c.mot;
  document.querySelector('#q').value = c.mot;
  form.querySelector('#f-description').value = c.description;
  form.querySelector('#f-caracteristique').value = c.caracteristique;
  form.querySelector('#f-min').value = c.prixMin || '';
  form.querySelector('#f-max').value = Number.isFinite(c.prixMax) ? c.prixMax : '';
  form.querySelector('#disponibles').checked = c.dispo;
  form.querySelector('#tri').value = c.tri;
  form.querySelector('#ordre').value = c.ordre;
  form.querySelectorAll('[name="categorie[]"]').forEach((champ) => { champ.checked = c.categories.includes(champ.value); });
  const rafraichir = () => {
    const params = new URLSearchParams(new FormData(form));
    params.set('lang', document.documentElement.lang);
    history.replaceState(null, '', `${location.pathname}?${params}`);
    afficherResultats(lireCriteres(params));
  };
  form.addEventListener('submit', (event) => { event.preventDefault(); rafraichir(); });
  form.querySelector('#f-nom').addEventListener('input', attendre(rafraichir, 200));
  document.querySelectorAll('.pagination').forEach((p) => { p.hidden = true; });
  brancherAjouts(liste, document.querySelector('#message-recherche'));
  afficherResultats(c);
}

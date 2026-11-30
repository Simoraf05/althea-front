import { produits } from './produits.js';
import { afficherCatalogue } from './catalogue.js';
import { lireTri, lireOrdre, trierPar } from './tri.js';
import { attendre } from './outils.js';
import { t, tn } from './langue.js';

const CATEGORIES = ['diagnostic', 'soins', 'mobilier', 'consommables'];
export const normaliser = (texte = '') => String(texte).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();

export function lireNombre(texte, parDefaut = Infinity) {
  if (texte === null || String(texte).trim() === '') return parDefaut;
  const nombre = Number(texte);
  return Number.isFinite(nombre) && nombre >= 0 ? nombre : parDefaut;
}

export function lireCriteres(params) {
  const triParametre = params.get('tri');
  const tri = lireTri(triParametre);
  return {
    mot: params.get('q') ?? params.get('nom') ?? '',
    description: params.get('description') ?? '',
    caracteristique: params.get('caracteristique') ?? '',
    prixMin: lireNombre(params.get('prixMin'), 0),
    prixMax: lireNombre(params.get('prixMax'), Infinity),
    categories: params.getAll('categorie[]').filter((categorie) => CATEGORIES.includes(categorie)),
    dispo: ['oui', 'true', 'on'].includes(params.get('disponibles')),
    tri,
    ordre: lireOrdre(params.get('ordre'), triParametre || tri),
  };
}

export function distance(a, b) {
  const avant = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i += 1) {
    const ligne = [i];
    for (let j = 1; j <= b.length; j += 1) {
      const cout = a[i - 1] === b[j - 1] ? 0 : 1;
      ligne[j] = Math.min(avant[j] + 1, ligne[j - 1] + 1, avant[j - 1] + cout);
    }
    for (let j = 0; j < ligne.length; j += 1) avant[j] = ligne[j];
  }
  return avant[b.length];
}

export function correspondance(texte, recherche) {
  const q = normaliser(recherche);
  if (!q) return 4;
  const chaine = normaliser(texte);
  const mots = chaine.split(/[^a-z0-9]+/).filter(Boolean);
  if (chaine === q || mots.includes(q)) return 1;
  if (q.length >= 4 && mots.some((mot) => distance(mot, q) === 1)) return 2;
  if (chaine.startsWith(q) || mots.some((mot) => mot.startsWith(q))) return 3;
  if (chaine.includes(q) || mots.some((mot) => mot.includes(q))) return 4;
  return 0;
}

export function chercher(liste, criteres = {}) {
  const { mot = '', description = '', caracteristique = '', categories = [], prixMin = 0,
    prixMax = Infinity, dispo = false, tri = 'pertinence', ordre = 'asc' } = criteres;
  const q = normaliser(mot);
  const desc = normaliser(description);
  const caract = normaliser(caracteristique);
  const trouves = liste.map((produit, index) => {
    const nom = normaliser(produit.nom);
    const texteDescription = normaliser(produit.description || '');
    const texteCarac = normaliser((produit.caracteristiques || []).join(' '));
    const rangNom = q ? correspondance(nom, q) : 4;
    const rangDescription = q ? correspondance(texteDescription, q) : 4;
    const rang = Math.min(rangNom || Infinity, rangDescription || Infinity);
    return { produit, index, rang: Number.isFinite(rang) ? rang : 0, nom, texteDescription, texteCarac };
  }).filter(({ produit, rang, texteDescription, texteCarac }) =>
    (!q || rang > 0) && (!desc || texteDescription.includes(desc))
    && (!caract || texteCarac.includes(caract))
    && produit.prix >= prixMin && produit.prix <= prixMax
    && (!dispo || produit.stock > 0)
    && (!categories.length || categories.includes(produit.categorie)));

  if (tri === 'pertinence' && q) {
    trouves.sort((a, b) => a.rang - b.rang || a.index - b.index);
    return trouves.map(({ produit }) => produit);
  }
  return trierPar(trouves.map(({ produit }) => produit), tri, ordre);
}

export function initialiserRecherche() {
  const liste = document.querySelector('#resultats-produits');
  const titre = document.querySelector('#titre-resultats');
  if (!liste || !titre) return;
  const form = document.querySelector('.facettes');
  const params = new URLSearchParams(location.search);
  const criteresInitiaux = lireCriteres(params);
  if (form) {
    for (const nom of ['nom', 'description', 'caracteristique', 'prixMin', 'prixMax']) {
      const champ = form.elements.namedItem(nom);
      const valeur = nom === 'nom' ? criteresInitiaux.mot : params.get(nom);
      if (champ && valeur !== null) champ.value = valeur;
    }
    form.elements.namedItem('disponibles').checked = criteresInitiaux.dispo;
    form.elements.namedItem('tri').value = criteresInitiaux.tri;
    form.elements.namedItem('ordre').value = criteresInitiaux.ordre;
    form.querySelectorAll('[name="categorie[]"]').forEach((caseCategorie) => {
      caseCategorie.checked = criteresInitiaux.categories.includes(caseCategorie.value);
    });
  }
  const champEntete = document.querySelector('#recherche-entete');
  if (champEntete) champEntete.value = criteresInitiaux.mot;

  const dessiner = (crit = lireCriteres(new URLSearchParams(location.search))) => {
    const debut = performance.now();
    const resultats = chercher(produits, crit);
    afficherCatalogue(liste, resultats);
    const vide = document.querySelector('#aucun-resultat');
    if (vide) vide.hidden = resultats.length > 0;
    const compteProduits = tn('nombre-produits', resultats.length);
    titre.textContent = crit.mot
      ? t('recherche-rang', { q: crit.mot, n: compteProduits })
      : t('recherche-vide', { n: compteProduits });
    if (performance.now() - debut > 100) console.warn('La recherche avancée dépasse 100 ms.');
  };
  dessiner(criteresInitiaux);
  if (!form) return;

  const appliquer = attendre(() => {
    const formData = new FormData(form);
    const prochains = new URLSearchParams();
    const nom = String(formData.get('nom') || '').trim();
    if (nom) prochains.set('q', nom);
    for (const cle of ['description', 'caracteristique', 'prixMin', 'prixMax', 'tri', 'ordre']) {
      const valeur = String(formData.get(cle) || '').trim();
      if (valeur) prochains.set(cle, valeur);
    }
    formData.getAll('categorie[]').filter((x) => CATEGORIES.includes(x)).forEach((x) => prochains.append('categorie[]', x));
    if (formData.has('disponibles')) prochains.set('disponibles', 'oui');
    const url = `${location.pathname}${prochains.size ? `?${prochains}` : ''}${location.hash}`;
    history.replaceState(null, '', url);
    dessiner(lireCriteres(prochains));
  }, 200);
  form.addEventListener('input', appliquer);
  form.addEventListener('change', appliquer);
  form.addEventListener('submit', (event) => { event.preventDefault(); appliquer(); });
  champEntete?.addEventListener('input', attendre(() => {
    form.elements.namedItem('nom').value = champEntete.value;
    appliquer();
  }, 200));
}

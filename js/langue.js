const LANGUES = Object.freeze({ fr: { dir: 'ltr', locale: 'fr-FR' }, en: { dir: 'ltr', locale: 'en-GB' }, ar: { dir: 'rtl', locale: 'ar-EG' } });
const CLE_LANGUE = 'althea-langue';

let dictionnaire = {};
export const langue = () => LANGUES[document.documentElement.lang] ? document.documentElement.lang : 'fr';
export const locale = () => LANGUES[langue()].locale;
export const t = (cle, valeurs = {}) => {
  let texte = dictionnaire[cle] ?? cle;
  for (const [nom, valeur] of Object.entries(valeurs)) texte = texte.replaceAll(`{${nom}}`, String(valeur));
  return texte;
};
export const tn = (cle, nombre) => {
  const forme = new Intl.PluralRules(locale()).select(nombre);
  const cleForme = `${cle}.${forme}`;
  return t(dictionnaire[cleForme] ? cleForme : `${cle}.other`, { n: nombre });
};

function appliquerTraductions() {
  const normaliserCle = (texte) => texte.replace(/\s+/g, ' ').trim();
  const parcours = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (parcours.nextNode()) {
    const noeud = parcours.currentNode;
    const cle = normaliserCle(noeud.nodeValue);
    if (!cle) continue;
    const valeur = dictionnaire[cle];
    if (valeur) {
      noeud.nodeValue = noeud.nodeValue.replace(cle, valeur);
      const parent = noeud.parentElement;
      if (parent && parent.childNodes.length === 1 && parent.children.length === 0) parent.dataset.i18n ||= cle;
    }
  }
  document.body.querySelectorAll('*').forEach((element) => {
    if (element.children.length || !element.textContent.trim()) return;
    const cle = normaliserCle(element.textContent);
    if (!dictionnaire[cle]) return;
    element.dataset.i18n ||= cle;
    element.textContent = dictionnaire[cle];
  });
  document.querySelectorAll('[placeholder], [aria-label], [title], [alt]').forEach((element) => {
    for (const attribut of ['placeholder', 'aria-label', 'title', 'alt']) {
      const cle = element.getAttribute(attribut);
      if (cle && dictionnaire[cle]) element.setAttribute(attribut, dictionnaire[cle]);
    }
  });
  document.querySelectorAll('[data-i18n]').forEach((element) => { element.textContent = t(element.dataset.i18n); });
  if (dictionnaire[document.title]) document.title = dictionnaire[document.title];
}

export async function initialiserLangue() {
  const params = new URLSearchParams(location.search);
  const navigateur = navigator.language?.slice(0, 2).toLowerCase();
  let sauvegardee = null;
  try {
    const preferences = JSON.parse(localStorage.getItem(CLE_LANGUE) || '{}');
    sauvegardee = preferences.langue || null;
  } catch { /* La sélection du navigateur reste disponible. */ }
  const demandee = params.get('lang') || sauvegardee || (LANGUES[navigateur] ? navigateur : 'fr');
  const choix = Object.hasOwn(LANGUES, demandee) ? demandee : 'fr';
  try {
    const response = await fetch(`i18n/${choix}.json`);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    dictionnaire = await response.json();
  } catch (error) {
    console.error('Chargement des traductions impossible.', error);
    dictionnaire = {};
  }
  document.documentElement.lang = choix;
  document.documentElement.dir = LANGUES[choix].dir;
  const select = document.querySelector('#choix-langue');
  if (select) {
    select.value = choix;
    select.addEventListener('change', () => {
      const prochain = Object.hasOwn(LANGUES, select.value) ? select.value : 'fr';
      try {
        let preferences = {};
        try { preferences = JSON.parse(localStorage.getItem(CLE_LANGUE) || '{}'); } catch { /* Les anciennes valeurs sont remplacées. */ }
        localStorage.setItem(CLE_LANGUE, JSON.stringify({ ...preferences, langue: prochain }));
      } catch { /* La langue reste disponible dans l’adresse. */ }
      const url = new URL(location.href);
      url.searchParams.set('lang', prochain);
      location.assign(url);
    });
  }
  appliquerTraductions();
  return choix;
}

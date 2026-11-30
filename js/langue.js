const LANGUES = { fr: 'ltr', en: 'ltr', ar: 'rtl' };
let langue = 'fr';
let dictionnaire = {};

// Priorité : adresse, choix enregistré, navigateur, puis français.
export function choisirLangue(params = new URLSearchParams(location.search), stockage, navigateur = navigator.language) {
  if (params.has('lang')) return Object.hasOwn(LANGUES, params.get('lang')) ? params.get('lang') : 'fr';
  if (Object.hasOwn(LANGUES, stockage)) return stockage;
  const courte = navigateur.split('-')[0];
  return Object.hasOwn(LANGUES, courte) ? courte : 'fr';
}

export const locale = () => ({ fr: 'fr-FR', en: 'en-GB', ar: 'ar' })[langue];
export function t(cle, valeurs = {}) {
  let texte = typeof dictionnaire[cle] === 'string' ? dictionnaire[cle] : cle;
  Object.entries(valeurs).forEach(([nom, valeur]) => { texte = texte.replaceAll(`{${nom}}`, String(valeur)); });
  return texte;
}

export function tn(cle, n) {
  const forme = new Intl.PluralRules(locale()).select(n);
  const choix = dictionnaire[`${cle}.${forme}`] ? `${cle}.${forme}` : `${cle}.other`;
  return t(choix, { n });
}

export async function initialiserLangue() {
  let gardee;
  try { gardee = localStorage.getItem('althea-langue'); } catch {  }
  langue = choisirLangue(new URLSearchParams(location.search), gardee);
  try {
    const reponse = await fetch(`i18n/${langue}.json`);
    if (!reponse.ok) throw new Error('Traduction indisponible');
    const donnees = await reponse.json();
    if (!donnees || typeof donnees !== 'object' || Array.isArray(donnees)) throw new Error('Dictionnaire invalide');
    dictionnaire = donnees;
  } catch {
    langue = 'fr';
    dictionnaire = {};
  }
  document.documentElement.lang = langue;
  document.documentElement.dir = LANGUES[langue];
  try { localStorage.setItem('althea-langue', langue); } catch {  }
  document.querySelectorAll('[data-i18n]').forEach((el) => { el.textContent = t(el.dataset.i18n); });
  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => { el.placeholder = t(el.dataset.i18nPlaceholder); });
  document.querySelectorAll('[data-i18n-alt]').forEach((el) => { el.alt = t(el.dataset.i18nAlt); });
  document.querySelectorAll('[data-i18n-label]').forEach((el) => { el.setAttribute('aria-label', t(el.dataset.i18nLabel)); });
  document.querySelectorAll('.langues a').forEach((lien) => {
    const url = new URL(location.href);
    url.searchParams.set('lang', lien.lang);
    lien.href = url.pathname + url.search + url.hash;
    if (lien.lang === langue) lien.setAttribute('aria-current', 'true');
    else lien.removeAttribute('aria-current');
  });
}

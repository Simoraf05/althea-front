import { t } from './langue.js';

const CLE_PREFERENCES = 'althea-langue';
const racine = document.documentElement;

function lirePreferences() {
  let valeur = {};
  try {
    const lue = JSON.parse(localStorage.getItem(CLE_PREFERENCES) || '{}');
    if (lue && typeof lue === 'object') valeur = lue;
  } catch { /* Migration depuis la version qui stockait le thème seul. */ }
  if (valeur.theme === 'dark' || valeur.theme === 'light') return valeur;
  let ancienne = null;
  try { ancienne = localStorage.getItem('althea-theme'); } catch { return {}; }
  if (ancienne === 'dark' || ancienne === 'light') {
    valeur.theme = ancienne;
    try {
      localStorage.setItem(CLE_PREFERENCES, JSON.stringify(valeur));
      localStorage.removeItem('althea-theme');
    } catch { /* Le thème peut toujours être changé en mémoire. */ }
    return valeur;
  }
  return valeur;
}

function appliquerTheme(theme, memoriser = false) {
  const sombre = theme === 'dark';
  racine.dataset.theme = sombre ? 'dark' : 'light';

  document.querySelectorAll('.logo img').forEach((logo) => {
    logo.src = sombre ? 'img/logo-dark.svg' : 'img/logo.svg';
  });

  const metaCouleur = document.querySelector('meta[name="theme-color"]');
  if (metaCouleur) metaCouleur.content = sombre ? '#121a28' : '#2d5bd1';

  document.querySelectorAll('.theme-toggle').forEach((bouton) => {
    const etiquette = t(sombre ? 'Activer le thème clair' : 'Activer le thème sombre');
    bouton.setAttribute('aria-label', etiquette);
    bouton.setAttribute('title', etiquette);
    bouton.setAttribute('aria-pressed', String(sombre));
    const icone = bouton.querySelector('.theme-toggle-icon');
    if (icone) icone.textContent = sombre ? '☀️' : '🌙';
  });

  if (memoriser) {
    try {
      const preferences = lirePreferences();
      localStorage.setItem(CLE_PREFERENCES, JSON.stringify({ ...preferences, theme: sombre ? 'dark' : 'light' }));
    } catch {
      // Le thème reste utilisable même si le stockage local est désactivé.
    }
  }
}

const preferencesInitiales = lirePreferences();
const themeInitial = preferencesInitiales.theme === 'dark' ? 'dark' : 'light';
appliquerTheme(themeInitial);

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.logo img').forEach((logo) => {
    logo.src = racine.dataset.theme === 'dark' ? 'img/logo-dark.svg' : 'img/logo.svg';
  });

  document.querySelectorAll('.theme-toggle').forEach((bouton) => {
    bouton.addEventListener('click', () => {
      appliquerTheme(racine.dataset.theme === 'dark' ? 'light' : 'dark', true);
    });
  });
});

window.addEventListener('storage', (event) => {
  if (event.key === CLE_PREFERENCES) {
    let theme = 'light';
    try { theme = JSON.parse(event.newValue || '{}').theme === 'dark' ? 'dark' : 'light'; } catch { /* Valeurs illisibles ignorées. */ }
    appliquerTheme(theme);
  }
});

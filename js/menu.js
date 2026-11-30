// « / » et « /index.html » désignent la même page.
const cheminPage = (chemin) => (chemin.endsWith('/') ? `${chemin}index.html` : chemin);
let lienPage;

// Sur l’accueil, « Conditions », « Mentions », « Contact » et « À propos » mènent à une section :
// le lien de cette section devient l’élément actif (aria-current="location").
function marquerSection(menu) {
  const liens = [...menu.querySelectorAll('a[href]')];
  lienPage ??= liens.find((lien) => lien.getAttribute('aria-current') === 'page') ?? null;
  const section = location.hash && liens.find((lien) => lien.hash === location.hash
    && cheminPage(lien.pathname) === cheminPage(location.pathname));
  liens.forEach((lien) => {
    if (lien.getAttribute('aria-current') === 'location') lien.removeAttribute('aria-current');
  });
  if (section) {
    section.setAttribute('aria-current', 'location');
    lienPage?.removeAttribute('aria-current');
  } else {
    lienPage?.setAttribute('aria-current', 'page');
  }
}

export function initialiserMenu() {
  const bouton = document.querySelector('.menu-bouton');
  const menu = document.querySelector('.menu');
  if (!bouton || !menu) return;
  bouton.setAttribute('aria-expanded', 'false');
  bouton.setAttribute('aria-controls', 'menu-principal');
  menu.id = 'menu-principal';
  const fermer = () => bouton.setAttribute('aria-expanded', 'false');
  bouton.addEventListener('click', () => {
    const ouvert = bouton.getAttribute('aria-expanded') === 'true';
    bouton.setAttribute('aria-expanded', String(!ouvert));
  });
  marquerSection(menu);
  window.addEventListener('hashchange', () => marquerSection(menu));
  menu.addEventListener('click', (event) => {
    if (event.target.closest('a')) fermer();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' || bouton.getAttribute('aria-expanded') !== 'true') return;
    fermer();
    bouton.focus();
  });
}


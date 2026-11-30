import { initialiserLangue } from './langue.js';
import { initialiserInscription, initialiserConnexion } from './formulaires.js';
import { chargerProduits } from './produits.js';
import { montrerChargement, montrerErreurDonnees } from './chargement.js';
import { initialiserPanier as chargerPanier } from './panier.js';
import { initialiserPagePanier, afficherPanier } from './vue-panier.js';
import { CLE, recharger } from './panier.js';
import { initialiserRecherche } from './recherche.js';
import { initialiserFiche } from './fiche.js';
import { chargerAvis } from './avis.js';
import { initialiserMenu } from './menu.js';
import { initialiserCarrousel } from './carrousel.js';
import { initialiserCatalogue, initialiserSelections } from './catalogue.js';
import { mettreAJourIcone } from './icone-panier.js';

await initialiserLangue();
initialiserMenu();
initialiserInscription();
initialiserConnexion();
const fin = montrerChargement();
let donneesPretes = false;
try {
  // Le panier et les cartes ont besoin du catalogue avant de démarrer.
  await chargerProduits();
  chargerPanier();
  donneesPretes = true;
} catch (erreur) {
  console.error(erreur);
  montrerErreurDonnees(erreur);
} finally {
  fin();
}
if (donneesPretes) {
  initialiserCatalogue();
  mettreAJourIcone();
  initialiserCarrousel();
  initialiserFiche();
  initialiserSelections();
  chargerAvis();
  initialiserRecherche();
  initialiserPagePanier();
  window.addEventListener('storage', (event) => {
    if (event.key !== CLE && event.key !== null) return;
    recharger();
    mettreAJourIcone();
    afficherPanier();
  });
}

if (import.meta.env?.DEV && new URLSearchParams(location.search).has('tests')) {
  const { lancerTests } = await import('./tests.js');
  lancerTests();
}

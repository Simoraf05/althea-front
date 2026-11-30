import { chargerProduits, produits } from './produits.js';
import { trierPar, lireTri, lireOrdre } from './tri.js';
import { afficherCatalogue } from './catalogue.js';
import { ajouter, panier, CLE, recharger, initialiserPanier } from './panier.js';
import { mettreAJourIcone } from './icone-panier.js';
import { initialiserMenu } from './menu.js';
import { initialiserCarrousel } from './carrousel.js';
import { initialiserFiche } from './fiche.js';
import { chargerAvis } from './avis.js';
import { initialiserRecherche } from './recherche.js';
import { initialiserVuePanier, afficherPanier } from './vue-panier.js';
import { initialiserLangue } from './langue.js';
import { initialiserFormulaires } from './formulaires.js';
import { montrerChargement, montrerErreurDonnees } from './chargement.js';
import { formaterPrix } from './outils.js';
import { t } from './langue.js';

let interfacesInitialisees = false;

async function initialiserPages() {
  initialiserPanier();
  initialiserCarrousel();
  if (initialiserFiche()) chargerAvis();
  initialiserRecherche();
  initialiserVuePanier();
  mettreAJourIcone();
  mettreAJourAccueil();
  mettreAJourSimilaires();

  const liste = document.querySelector('#liste-produits');
  const caseDispo = document.querySelector('#dispo-seulement');
  const compteur = document.querySelector('#nb-produits');
  const selectTri = document.querySelector('#choix-tri');
  if (liste) {
    const params = new URLSearchParams(location.search);
    const triInitial = lireTri(params.get('tri'));
    const ordreInitial = lireOrdre(params.get('ordre'), params.get('tri') || triInitial);
    if (selectTri) selectTri.value = triInitial;
    if (caseDispo) caseDispo.checked = params.get('disponibles') === 'oui';
    const rafraichir = () => {
      const categorie = location.pathname.endsWith('/categorie.html') || location.pathname.endsWith('categorie.html') ? 'diagnostic' : '';
      const resultats = produits.filter((produit) => (!categorie || produit.categorie === categorie)
        && (!caseDispo?.checked || produit.stock > 0));
      const triChoisi = selectTri?.value || triInitial;
      const ordre = triChoisi === 'prix-decroissant' ? 'desc' : triChoisi === 'prix-croissant' ? 'asc' : ordreInitial;
      afficherCatalogue(liste, trierPar(resultats, triChoisi, ordre));
      if (compteur) compteur.textContent = t('{n} produit(s)', { n: resultats.length });
    };
    caseDispo?.addEventListener('change', () => {
      const paramsActuels = new URLSearchParams(location.search);
      if (caseDispo.checked) paramsActuels.set('disponibles', 'oui'); else paramsActuels.delete('disponibles');
      history.replaceState(null, '', `${location.pathname}?${paramsActuels.toString()}${location.hash}`);
      rafraichir();
    });
    selectTri?.addEventListener('change', () => {
      const paramsActuels = new URLSearchParams(location.search);
      paramsActuels.set('tri', selectTri.value);
      const ordre = selectTri.value === 'prix-decroissant' ? 'desc' : 'asc';
      if (lireTri(selectTri.value) === 'prix') paramsActuels.set('ordre', ordre);
      else paramsActuels.delete('ordre');
      history.replaceState(null, '', `${location.pathname}?${paramsActuels.toString()}${location.hash}`);
      rafraichir();
    });
    rafraichir();
  }

  document.querySelectorAll('#liste-produits, #resultats-produits').forEach((conteneur) => {
    conteneur.addEventListener('click', (event) => {
      const bouton = event.target.closest('button[data-id]');
      if (!bouton || bouton.disabled || !conteneur.contains(bouton)) return;
      if (ajouter(bouton.dataset.id)) {
        mettreAJourIcone();
        bouton.textContent = t('Ajouté au panier');
        window.setTimeout(() => { if (bouton.isConnected) bouton.textContent = t('Ajouter au panier'); }, 1200);
      }
    });
  });

  window.addEventListener('storage', (event) => {
    if (event.key !== CLE && event.key !== null) return;
    recharger();
    mettreAJourIcone();
    afficherPanier();
  });
  if (import.meta.env?.DEV && new URLSearchParams(location.search).has('tests')) {
    const { lancerTests } = await import('./tests.js');
    lancerTests();
  }
}

function mettreAJourAccueil() {
  const cartes = document.querySelectorAll('.top-produits article.produit');
  const ids = ['tensiometre-bras', 'oxymetre', 'thermometre', 'stethoscope'];
  cartes.forEach((carte, index) => {
    const produit = produits.find((item) => item.id === ids[index]);
    if (produit) mettreAJourCarte(carte, produit);
  });
}

function mettreAJourSimilaires() {
  const cartes = document.querySelectorAll('.similaires article.produit');
  const ids = ['oxymetre', 'thermometre', 'stethoscope', 'tensiometre-poignet', 'glucometre', 'tensiometre-poignet'];
  cartes.forEach((carte, index) => {
    const produit = produits.find((item) => item.id === ids[index]);
    if (produit) mettreAJourCarte(carte, produit);
  });
}

function mettreAJourCarte(carte, produit) {
  const lien = carte.querySelector('a');
  const image = carte.querySelector('img');
  const titre = carte.querySelector('h3');
  const prix = carte.querySelector('.prix');
  const stock = carte.querySelector('.stock');
  if (lien) lien.href = `produit.html?id=${encodeURIComponent(produit.id)}`;
  if (image) { image.src = produit.image; image.alt = t(produit.nom); }
  if (titre) titre.textContent = t(produit.nom);
  if (prix) prix.textContent = `${formaterPrix(produit.prix)} ${t('TTC')}`;
  if (stock) {
    stock.classList.toggle('stock-rupture', produit.stock <= 0);
    stock.textContent = produit.stock > 0 ? t('En stock') : t('En rupture de stock');
  }
}

async function demarrer() {
  await initialiserLangue();
  if (!interfacesInitialisees) {
    initialiserMenu();
    initialiserFormulaires();
    interfacesInitialisees = true;
  }
  const zone = document.querySelector('#liste-produits, #resultats-produits, .fiche, #lignes-panier')
    || document.querySelector('#contenu');
  document.querySelectorAll('.alerte-site:not(#message-connexion)').forEach((element) => element.remove());
  const finChargement = montrerChargement(zone);
  try {
    await chargerProduits();
    await initialiserPages();
  } catch (erreur) {
    console.error('Chargement des produits impossible.', erreur);
    montrerErreurDonnees(erreur, zone, () => demarrer());
  } finally {
    finChargement();
  }
}

demarrer();

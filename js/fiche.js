import { trouverProduit } from './produits.js';
import { ajouter } from './panier.js';
import { formaterPrix } from './outils.js';
import { mettreAJourIcone } from './icone-panier.js';
import { t } from './langue.js';

export function initialiserFiche() {
  const fiche = document.querySelector('.fiche');
  if (!fiche) return false;
  const parametre = new URLSearchParams(location.search).get('id');
  const produit = trouverProduit(parametre || fiche.dataset.id);
  const titre = fiche.querySelector('h1') || document.createElement('h1');
  const filAriane = document.querySelector('.ariane li:last-child a');
  if (!produit) {
    fiche.dataset.id = '';
    titre.textContent = t('Produit introuvable');
    const message = document.createElement('p');
    message.className = 'alerte-site';
    message.setAttribute('role', 'alert');
    message.textContent = t('Ce produit est introuvable.');
    fiche.replaceChildren(titre, message);
    if (filAriane) filAriane.textContent = t('Produit introuvable');
    document.title = t('Produit introuvable · Althea Systems');
    const etatAvis = document.querySelector('#etat-avis');
    if (etatAvis) etatAvis.textContent = t('Aucun avis pour un produit inconnu.');
    document.querySelector('#liste-avis')?.replaceChildren();
    return false;
  }
  fiche.dataset.id = produit.id;
  if (filAriane) filAriane.textContent = t(produit.nom);
  document.title = `${t(produit.nom)} · Althea Systems`;
  const prix = fiche.querySelector('.achat .prix');
  const stock = fiche.querySelector('.achat .stock');
  const photo = fiche.querySelector('.galerie img');
  const description = fiche.querySelector('.fiche-description .description');
  if (titre) titre.textContent = t(produit.nom);
  if (prix) prix.textContent = `${formaterPrix(produit.prix)} ${t('TTC')}`;
  if (photo) { photo.src = produit.image; photo.alt = t(produit.nom); }
  if (description && produit.description) description.textContent = t(produit.description);
  const formulaire = fiche.querySelector('.achat form');
  const champ = formulaire?.querySelector('input[name="quantite"]');
  const bouton = formulaire?.querySelector('button[type="submit"]');
  const message = fiche.querySelector('.message-achat');
  if (!formulaire || !champ || !bouton || !message) return true;
  const epuise = produit.stock <= 0;
  champ.disabled = epuise;
  bouton.disabled = epuise;
  champ.max = String(Math.min(10, produit.stock));
  bouton.textContent = epuise ? t('En rupture de stock') : t('Ajouter au panier');
  if (stock) {
    stock.classList.toggle('stock-rupture', epuise);
    stock.textContent = epuise ? t('Disponibilité : en rupture de stock') : `${produit.stock} ${t('en stock')}`;
  }
  formulaire.addEventListener('submit', (event) => {
    event.preventDefault();
    const quantite = Number(champ.value);
    if (epuise || !Number.isInteger(quantite) || quantite < 1 || quantite > 10 || quantite > produit.stock) {
      message.textContent = t('Choisissez une quantité entière entre 1 et {max}.', { max: Math.min(10, produit.stock) });
      champ.focus();
      return;
    }
    let ajoutees = 0;
    for (let i = 0; i < quantite; i += 1) {
      if (ajouter(produit.id)) ajoutees += 1;
    }
    if (ajoutees === 0) {
      message.textContent = t('La quantité disponible a été atteinte.');
      champ.focus();
      return;
    }
    mettreAJourIcone();
    message.textContent = t('{n} × {nom} ajouté(s) au panier.', { n: ajoutees, nom: t(produit.nom) });
  });
  return true;
}

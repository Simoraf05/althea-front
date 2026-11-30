import { t } from './langue.js';
import { trouverProduit } from './produits.js';
import { ajouter, panier } from './panier.js';
import { mettreAJourIcone } from './icone-panier.js';
import { formaterPrix } from './outils.js';

export function initialiserFiche() {
  const fiche = document.querySelector('.fiche');
  if (!fiche) return;
  const params = new URLSearchParams(location.search);
  const produit = trouverProduit(params.get('id') ?? fiche.dataset.id);
  const form = fiche.querySelector('.achat');
  const champ = form.querySelector('input');
  const bouton = form.querySelector('button');
  const message = form.querySelector('.message-achat');
  form.noValidate = true;
  if (!produit) {
    fiche.dataset.id = '';
    fiche.querySelector('h1').textContent = t("Produit introuvable");
    champ.disabled = true;
    bouton.disabled = true;
    message.textContent = t("Ce produit n’existe pas dans le catalogue.");
    return;
  }
  fiche.dataset.id = produit.id;
  fiche.querySelector('h1').textContent = t(produit.nom);
  document.title = `${t(produit.nom)} · Althea Systems`;
  fiche.querySelector('.description-produit').textContent = t(produit.description);
  const prix = fiche.querySelector('.prix-fiche data');
  prix.value = String(produit.prix);
  prix.textContent = formaterPrix(produit.prix);
  const stock = fiche.querySelector('.stock');
  stock.textContent = produit.stock === 0 ? t("En rupture de stock") : t("En stock");
  stock.classList.toggle('stock-rupture', produit.stock === 0);
  champ.disabled = produit.stock === 0;
  bouton.disabled = produit.stock === 0;
  bouton.textContent = produit.stock === 0 ? t("En rupture de stock") : t("Ajouter au panier");
  fiche.querySelector('.caracteristiques > p').textContent = t(produit.description);
  if (produit.id !== 'tensiometre-bras') {
    const galerie = fiche.querySelector('.galerie');
    const photo = document.createElement('img');
    photo.src = produit.image;
    photo.alt = t(produit.nom);
    photo.width = 800;
    photo.height = 600;
    const ligne = document.createElement('li');
    ligne.append(photo);
    galerie.replaceChildren(ligne);
    fiche.querySelector('.tailles').hidden = true;
  }
  const details = fiche.querySelector('.caracteristiques dl');
  const terme = document.createElement('dt');
  terme.textContent = t("Caractéristiques");
  const valeur = document.createElement('dd');
  valeur.textContent = t(produit.caracteristique);
  details.replaceChildren(terme, valeur);
  fiche.querySelector('.caracteristiques > p').textContent = t(produit.description);
  document.querySelector('.ariane [aria-current]').textContent = t(produit.nom);
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (produit.stock === 0) {
      message.textContent = t("Ce produit est en rupture de stock.");
      return;
    }
    const quantite = Number(champ.value);
    if (!Number.isInteger(quantite) || quantite < 1 || quantite > 10) {
      message.textContent = t("Saisissez un entier entre 1 et 10.");
      champ.focus();
      return;
    }
    const existante = panier.find((ligne) => ligne.id === produit.id);
    if ((existante ? existante.quantite : 0) + quantite > 99) {
      message.textContent = t("La limite est de 99 articles par produit dans le panier.");
      champ.focus();
      return;
    }
    for (let i = 0; i < quantite; i++) ajouter(produit.id);
    message.textContent = t('ajoutes', { n: quantite });
    mettreAJourIcone();
  });
}

export const produits = [];

const echec = (type, message, cause) => Object.assign(new Error(message, { cause }), { type });
const ID_VALIDE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const IMAGE_VALIDEE = /^img\/[a-z0-9-]+\.(?:svg|png|jpe?g|webp)$/i;
const IMAGES_PAR_DEFAUT = {
  'tensiometre-bras': 'img/tensiometre.svg',
  oxymetre: 'img/oxymetre.svg',
  stethoscope: 'img/stethoscope.svg',
  thermometre: 'img/thermometre.svg',
  otoscope: 'img/produit-1.jpg',
  poignet: 'img/tensiometre-poignet.svg',
  brassard: 'img/categorie-consommables.svg',
  gants: 'img/categorie-consommables.svg',
};

export function produitValide(p) {
  return Boolean(p && typeof p === 'object'
    && typeof p.id === 'string' && ID_VALIDE.test(p.id)
    && typeof p.nom === 'string' && p.nom.trim()
    && Number.isFinite(p.prix) && p.prix >= 0
    && Number.isInteger(p.stock) && p.stock >= 0
    && typeof p.categorie === 'string' && /^[a-z-]+$/.test(p.categorie)
    && (p.description === undefined || typeof p.description === 'string')
    && (p.image === undefined || (typeof p.image === 'string' && IMAGE_VALIDEE.test(p.image))));
}

export async function chargerProduits(url = 'data/produits.json') {
  let reponse;
  try {
    reponse = await fetch(url);
  } catch (cause) {
    throw echec('reseau', 'Le catalogue est inaccessible. Vérifiez votre connexion puis réessayez.', cause);
  }
  if (reponse.status === 404) throw echec('absent', 'Le fichier du catalogue est introuvable.');
  if (!reponse.ok) throw echec('serveur', `Le catalogue ne peut pas être chargé (erreur ${reponse.status}).`);
  let donnees;
  try {
    donnees = await reponse.json();
  } catch (cause) {
    throw echec('format', 'Le fichier du catalogue contient un JSON invalide.', cause);
  }
  if (!Array.isArray(donnees)) throw echec('format', 'Le catalogue doit être une liste de produits.');
  const valides = donnees.filter(produitValide).map((p) => ({
    ...p, image: p.image || IMAGES_PAR_DEFAUT[p.id] || (p.categorie === 'consommables' ? 'img/categorie-consommables.svg' : 'img/categorie-diagnostic.svg'),
    description: p.description ?? '', caracteristiques: Array.isArray(p.caracteristiques) ? p.caracteristiques.filter((x) => typeof x === 'string') : [],
    dateAjout: typeof p.dateAjout === 'string' && !Number.isNaN(Date.parse(p.dateAjout)) ? p.dateAjout : '1970-01-01',
    prioritaire: p.prioritaire === true,
  }));
  if (!valides.length) throw echec('format', 'Le catalogue ne contient aucun produit valide.');
  produits.splice(0, produits.length, ...valides);
  return produits;
}

export const trouverProduit = (id) => produits.find((produit) => produit.id === id);

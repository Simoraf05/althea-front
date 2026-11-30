const IMAGES = {
  'tensiometre-bras': 'img/tensiometre-face-800.jpg',
  oxymetre: 'img/oxymetre-photo.jpg',
  stethoscope: 'img/stethoscope-photo.png',
  thermometre: 'img/categorie-diagnostic.png',
  otoscope: 'img/categorie-diagnostic.png',
  poignet: 'img/categorie-diagnostic.png',
  brassard: 'img/tensiometre-accessoires-800.jpg',
  gants: 'img/categorie-consommables.png',
};
export const produits = [];
export const trouverProduit = (id) => produits.find((produit) => produit.id === id);
export const echec = (type, message) => Object.assign(new Error(message), { type });

export function produitValide(p) {
  return p !== null && typeof p === 'object'
    && typeof p.id === 'string' && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(p.id)
    && typeof p.nom === 'string' && p.nom.trim().length > 0
    && Number.isFinite(p.prix) && p.prix >= 0
    && Number.isInteger(p.stock) && p.stock >= 0;
}

// On lit le JSON, puis on garde seulement les produits valides.
export async function chargerProduits() {
  let reponse;
  try { reponse = await fetch('data/produits.json'); }
  catch { throw echec('reseau', 'Chargement impossible'); }
  if (reponse.status === 404) throw echec('absent', 'Catalogue absent');
  if (!reponse.ok) throw echec('serveur', `HTTP ${reponse.status}`);
  let donnees;
  try { donnees = await reponse.json(); }
  catch { throw echec('format', 'JSON invalide'); }
  if (!Array.isArray(donnees)) throw echec('format', 'Tableau attendu');
  const ids = new Set();
  const propres = donnees.filter(produitValide).filter((p) => {
    if (ids.has(p.id)) return false;
    ids.add(p.id);
    return true;
  }).map((p) => ({
    id: p.id, nom: p.nom.trim(), prix: p.prix, stock: p.stock,
    prioritaire: p.prioritaire === true,
    categorie: ['diagnostic', 'soins', 'mobilier', 'consommables'].includes(p.categorie) ? p.categorie : '',
    description: typeof p.description === 'string' ? p.description : '',
    caracteristique: Array.isArray(p.caracteristiques) ? p.caracteristiques.filter((c) => typeof c === 'string').join(', ') : '',
    image: typeof p.image === 'string' && /^img\/[a-zA-Z0-9_./-]+\.(png|jpe?g|svg|webp)$/.test(p.image)
      && !p.image.includes('..') ? p.image : IMAGES[p.id] ?? 'img/logo.svg',
    dateAjout: typeof p.dateAjout === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(p.dateAjout)
      && Number.isFinite(Date.parse(p.dateAjout)) ? p.dateAjout : '1970-01-01',
  }));
  produits.splice(0, produits.length, ...propres);
}

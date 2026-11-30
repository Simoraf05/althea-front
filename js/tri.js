export const TRIS = ['pertinence', 'prix', 'nouveaute', 'disponibilite'];
export const ORDRES = ['asc', 'desc'];
const ALIASES = { recommande: 'pertinence', 'prix-croissant': 'prix', 'prix-decroissant': 'prix', 'prix-asc': 'prix', 'prix-desc': 'prix' };

export const lireTri = (valeur) => {
  const choix = ALIASES[valeur] || valeur;
  return TRIS.includes(choix) ? choix : 'pertinence';
};
export const lireOrdre = (valeur, tri = 'pertinence') => {
  if (ORDRES.includes(valeur)) return valeur;
  if (['prix-desc', 'prix-decroissant'].includes(valeur) || ['prix-desc', 'prix-decroissant'].includes(tri)) return 'desc';
  return 'asc';
};

export const trierCatalogue = (liste) => [...liste].sort((a, b) => {
  const rang = (p) => p.stock <= 0 ? 2 : p.prioritaire ? 0 : 1;
  return rang(a) - rang(b);
});

const COMPARER = {
  prix: (a, b) => a.prix - b.prix,
  nouveaute: (a, b) => String(a.dateAjout || '').localeCompare(String(b.dateAjout || '')),
  disponibilite: (a, b) => Number(b.stock > 0) - Number(a.stock > 0),
};

export function trierPar(liste, choix = 'pertinence', ordre = 'asc') {
  const tri = lireTri(choix);
  if (tri === 'pertinence') return trierCatalogue(liste);
  const sens = lireOrdre(ordre, tri) === 'desc' ? -1 : 1;
  return [...liste].sort((a, b) => sens * COMPARER[tri](a, b));
}

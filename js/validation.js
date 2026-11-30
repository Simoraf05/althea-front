export const verifierNom = (valeur = '') =>
  valeur.trim().length > 0 && valeur.trim().length <= 50
    && /\p{L}/u.test(valeur) && /^[\p{L} ’'-]+$/u.test(valeur.trim()) ? null : 'erreur-nom';

export const verifierEmail = (valeur = '') =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valeur.trim()) ? null : 'erreur-email';

// Ces règles servent à vérifier le mot de passe et à afficher les cinq indications.
export const REGLES_MDP = [
  { cle: 'regle-longueur', test: (m) => m.length >= 8 },
  { cle: 'regle-majuscule', test: (m) => /\p{Lu}/u.test(m) },
  { cle: 'regle-minuscule', test: (m) => /\p{Ll}/u.test(m) },
  { cle: 'regle-chiffre', test: (m) => /[0-9]/.test(m) },
  { cle: 'regle-special', test: (m) => /[^\p{L}\p{N}\s]/u.test(m) },
];

export const reglesManquantes = (mdp = '') => REGLES_MDP.filter((r) => !r.test(mdp)).map((r) => r.cle);
export const verifierMotDePasse = (mdp = '') => reglesManquantes(mdp).length ? 'erreur-mdp' : null;

export function verifierInscription(d) {
  const erreurs = {};
  for (const champ of ['prenom', 'nom']) {
    if (verifierNom(d[champ])) erreurs[champ] = 'erreur-nom';
  }
  if (verifierEmail(d.email)) erreurs.email = 'erreur-email';
  if (verifierMotDePasse(d.mdp)) erreurs.mdp = 'erreur-mdp';
  if (!d.confirmation || d.confirmation !== d.mdp) erreurs.confirmation = 'erreur-confirmation';
  if (!d.cgu) erreurs.cgu = 'erreur-cgu';
  return erreurs;
}

export function verifierConnexion(d) {
  const erreurs = {};
  if (verifierEmail(d.email)) erreurs.email = 'erreur-email';
  if (!d.mdp) erreurs.mdp = 'erreur-mdp-vide';
  return erreurs;
}

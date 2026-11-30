const REGEX_NOM = /^[\p{L}]+(?:[ '\u2019-][\p{L}]+)*$/u;
export const REGLES_MDP = [
  { cle: 'regle-longueur', test: (v) => v.length >= 8 },
  { cle: 'regle-majuscule', test: (v) => /\p{Lu}/u.test(v) },
  { cle: 'regle-minuscule', test: (v) => /\p{Ll}/u.test(v) },
  { cle: 'regle-chiffre', test: (v) => /[0-9]/.test(v) },
  { cle: 'regle-special', test: (v) => /[^\p{L}\p{N}]/u.test(v) },
];

export const reglesManquantes = (mdp) => REGLES_MDP.filter((regle) => !regle.test(mdp)).map((regle) => regle.cle);
export const verifierNom = (nom) => typeof nom === 'string' && nom.length <= 50 && REGEX_NOM.test(nom.trim());
export const verifierEmail = (email) => typeof email === 'string' && email.length <= 254
  && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
export const verifierMotDePasse = (mdp) => reglesManquantes(mdp).length === 0;

export function verifierInscription(d) {
  const erreurs = {};
  if (!verifierNom(d.prenom)) erreurs.prenom = 'erreur-nom';
  if (!verifierNom(d.nom)) erreurs.nom = 'erreur-nom';
  if (!verifierEmail(d.email)) erreurs.email = 'erreur-email';
  if (!verifierMotDePasse(d.mdp)) erreurs.mdp = 'erreur-mdp';
  if (d.confirmation !== d.mdp) erreurs.confirmation = 'erreur-confirmation';
  if (!d.cgu) erreurs.cgu = 'erreur-cgu';
  return erreurs;
}

export function verifierConnexion(d) {
  const erreurs = {};
  if (!verifierEmail(d.email)) erreurs.email = 'erreur-email';
  if (!d.mdp) erreurs.mdp = 'erreur-obligatoire';
  return erreurs;
}

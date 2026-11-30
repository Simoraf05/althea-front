export const MESSAGES = {
  chargement: 'Chargement du catalogue…',
  reseau: 'Connexion impossible. Vérifiez votre réseau.',
  absent: 'Le fichier des produits est introuvable.',
  serveur: 'Le serveur ne peut pas fournir le catalogue.',
  format: 'Le fichier du catalogue est illisible.',
  reessayer: 'Réessayer',
  "erreur-nom": "Écrivez seulement des lettres, des espaces, des tirets ou des apostrophes (50 au plus).",
  "erreur-email": "Écrivez une adresse e-mail valide, par exemple nom@exemple.fr.",
  "erreur-mdp": "Le mot de passe doit encore contenir : {manque}.",
  "erreur-mdp-vide": "Saisissez votre mot de passe.",
  "erreur-confirmation": "Les deux mots de passe ne sont pas identiques.",
  "erreur-cgu": "Acceptez les conditions générales pour créer un compte.",
  "resume-erreurs": "Corrigez les champs suivants :",
  "fait": "fait",
  "manquant": "manquant",
  "connexion-refusee": "E-mail ou mot de passe incorrect.",
  "inscription-valide": "Les champs sont valides. Cette démonstration ne crée pas de compte.",
  "regle-longueur": "8 caractères ou plus",
  "regle-majuscule": "une majuscule",
  "regle-minuscule": "une minuscule",
  "regle-chiffre": "un chiffre",
  "regle-special": "un caractère spécial (!, ?, #…)",
};

export function t(cle, valeurs = {}) {
  let texte = MESSAGES[cle] ?? cle;
  Object.entries(valeurs).forEach(([nom, valeur]) => { texte = texte.replaceAll(`{${nom}}`, String(valeur)); });
  return texte;
}

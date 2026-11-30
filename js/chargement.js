import { MESSAGES } from './messages.js';
export function montrerChargement(zone = document.querySelector('main')) {
  const etat = document.createElement('p');
  etat.className = 'etat-chargement';
  etat.setAttribute('role', 'status');
  etat.textContent = MESSAGES.chargement;
  zone.setAttribute('aria-busy', 'true');
  zone.prepend(etat);
  return () => { etat.remove(); zone.removeAttribute('aria-busy'); };
}

export function montrerErreurDonnees(erreur) {
  const alerte = document.createElement('div');
  alerte.className = 'alerte-site';
  alerte.setAttribute('role', 'alert');
  const texte = document.createElement('p');
  texte.textContent = MESSAGES[erreur.type] ?? MESSAGES.format;
  const bouton = document.createElement('button');
  bouton.type = 'button';
  bouton.textContent = MESSAGES.reessayer;
  bouton.addEventListener('click', () => location.reload());
  alerte.append(texte, bouton);
  document.querySelector('main').prepend(alerte);
}

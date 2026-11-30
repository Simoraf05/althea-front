import { t } from './langue.js';
export function montrerChargement(zone = document.querySelector('main')) {
  const etat = document.createElement('p');
  etat.className = 'etat-chargement';
  etat.setAttribute('role', 'status');
  etat.textContent = t('chargement');
  zone.setAttribute('aria-busy', 'true');
  zone.prepend(etat);
  return () => { etat.remove(); zone.removeAttribute('aria-busy'); };
}

export function montrerErreurDonnees(erreur) {
  const alerte = document.createElement('div');
  alerte.className = 'alerte-site';
  alerte.setAttribute('role', 'alert');
  const texte = document.createElement('p');
  texte.textContent = t(`donnees-${['reseau', 'absent', 'serveur', 'format'].includes(erreur.type) ? erreur.type : 'format'}`);
  const bouton = document.createElement('button');
  bouton.type = 'button';
  bouton.textContent = t('reessayer');
  bouton.addEventListener('click', () => location.reload());
  alerte.append(texte, bouton);
  document.querySelector('main').prepend(alerte);
}

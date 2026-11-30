import { t } from './langue.js';

export function montrerChargement(zone) {
  const etat = document.createElement('p');
  etat.className = 'etat-chargement';
  etat.setAttribute('role', 'status');
  etat.textContent = t('chargement');
  zone.setAttribute('aria-busy', 'true');
  zone.before(etat);
  return () => { etat.remove(); zone.removeAttribute('aria-busy'); };
}

export function montrerErreurDonnees(erreur, zone, reessayer) {
  const alerte = document.createElement('div');
  alerte.className = 'alerte-site';
  alerte.setAttribute('role', 'alert');
  const message = document.createElement('p');
  const cle = { reseau: 'erreur-reseau', absent: 'erreur-absent', serveur: 'erreur-serveur', format: 'erreur-format' }[erreur.type] || 'erreur-serveur';
  message.textContent = t(cle);
  const bouton = document.createElement('button');
  bouton.className = 'btn-secondaire';
  bouton.type = 'button';
  bouton.textContent = t('reessayer');
  bouton.addEventListener('click', reessayer, { once: true });
  alerte.append(message, bouton);
  zone.before(alerte);
}

import { t } from './langue.js';
import { reglesManquantes, verifierInscription, verifierConnexion } from './validation.js';

const lire = (form) => Object.fromEntries(new FormData(form).entries());

function afficherErreurs(form, erreurs) {
  const resume = form.querySelector('.resume-erreurs');
  resume.replaceChildren();
  form.querySelectorAll('[data-erreur]').forEach((message) => { message.textContent = ''; });
  form.querySelectorAll('[aria-invalid="true"]').forEach((champ) => champ.removeAttribute('aria-invalid'));
  const erreursEntrees = Object.entries(erreurs);
  if (!erreursEntrees.length) { resume.hidden = true; return true; }
  resume.hidden = false;
  const titre = document.createElement('p');
  titre.textContent = t('resume-erreurs');
  const liste = document.createElement('ul');
  erreursEntrees.forEach(([nom, cle]) => {
    const champ = form.elements.namedItem(nom);
    const message = form.querySelector(`[data-erreur="${nom}"]`);
    if (!champ || !message) return;
    champ.setAttribute('aria-invalid', 'true');
    message.textContent = t(cle);
    const item = document.createElement('li');
    const lien = document.createElement('a');
    lien.href = `#${champ.id}`;
    lien.textContent = t(cle);
    lien.addEventListener('click', () => champ.focus());
    item.append(lien);
    liste.append(item);
  });
  resume.append(titre, liste);
  resume.focus();
  return false;
}

function initialiserRegles(champ) {
  const liste = document.querySelector('#regles-mdp');
  if (!champ || !liste) return;
  const mettreAJour = () => {
    const manquantes = reglesManquantes(champ.value);
    liste.querySelectorAll('[data-regle]').forEach((item) => {
      const ok = !manquantes.includes(item.dataset.regle);
      item.classList.toggle('ok', ok);
      const etat = item.querySelector('.etat-regle');
      if (etat) etat.textContent = t(ok ? 'fait' : 'manquant');
    });
    const message = document.querySelector('#aide-mdp');
    if (message) message.textContent = manquantes.length ? t('mdp-manque', { regles: manquantes.map((cle) => t(`mdp-${cle}`)).join(', ') }) : t('mdp-ok');
  };
  champ.addEventListener('input', mettreAJour);
  mettreAJour();
  return mettreAJour;
}

export function initialiserInscription() {
  const form = document.querySelector('form.formulaire[action*="inscription"]');
  if (!form) return;
  form.noValidate = true;
  const mdp = form.elements.namedItem('mdp');
  const mettreAJourRegles = initialiserRegles(mdp);
  const bouton = form.querySelector('[type=submit]');
  const message = form.querySelector('#message-inscription');
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (message) message.textContent = '';
    const donnees = lire(form);
    const erreurs = verifierInscription({ ...donnees, cgu: form.elements.namedItem('cgu').checked });
    if (erreurs.mdp) {
      const regles = reglesManquantes(donnees.mdp).map((cle) => t(`mdp-${cle}`)).join(', ');
      erreurs.mdp = t('mdp-manque', { regles });
    }
    if (!afficherErreurs(form, erreurs)) return;
    if (bouton) {
      bouton.disabled = true;
      bouton.setAttribute('aria-busy', 'true');
    }
    if (message) message.textContent = t('message-creation');
    await new Promise((resolve) => window.setTimeout(resolve, 500));
    if (message) message.textContent = t('inscription-simulation-ok');
    form.reset();
    mettreAJourRegles?.();
    if (bouton) {
      bouton.disabled = false;
      bouton.removeAttribute('aria-busy');
    }
  });
}

const simulerServeur = () => new Promise((resolve) => window.setTimeout(() => resolve({ ok: false }), 600));

export function initialiserConnexion() {
  const form = document.querySelector('form.formulaire[action*="connexion"]');
  if (!form) return;
  form.noValidate = true;
  const bouton = form.querySelector('[type="submit"]');
  let message = form.querySelector('#message-connexion');
  if (!message) {
    message = document.createElement('p');
    message.id = 'message-connexion';
    message.className = 'alerte-site';
    message.setAttribute('role', 'status');
    message.setAttribute('aria-live', 'polite');
    message.hidden = true;
    bouton.before(message);
  }
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    message.textContent = '';
    message.hidden = true;
    if (!afficherErreurs(form, verifierConnexion(lire(form)))) return;
    bouton.disabled = true;
    bouton.setAttribute('aria-busy', 'true');
    message.hidden = false;
    message.textContent = t('message-attente');
    await simulerServeur();
    message.textContent = t('E-mail ou mot de passe incorrect.');
    form.elements.namedItem('mdp').value = '';
    bouton.disabled = false;
    bouton.removeAttribute('aria-busy');
  });
}

export function initialiserFormulaires() {
  initialiserInscription();
  initialiserConnexion();
}

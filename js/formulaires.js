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
    if (message) message.textContent = manquantes.length ? t('mdp-manque', { regles: manquantes.map((cle) => t(cle)).join(', ') }) : t('mdp-ok');
  };
  champ.addEventListener('input', mettreAJour);
  mettreAJour();
}

// Maquette : aucun serveur n'existe, on imite seulement son délai de réponse.
const simulerServeur = (ok) => new Promise((resolve) => window.setTimeout(() => resolve({ ok }), 600));

function creerMessage(form, id, classe) {
  const bouton = form.querySelector('[type="submit"]');
  let message = form.querySelector(`#${id}`);
  if (!message) {
    message = document.createElement('p');
    message.id = id;
    message.className = classe;
    message.setAttribute('role', 'status');
    message.setAttribute('aria-live', 'polite');
    message.hidden = true;
    bouton.before(message);
  }
  return message;
}

export function initialiserInscription() {
  const form = document.querySelector('form.formulaire[action*="inscription"]');
  if (!form) return;
  form.noValidate = true;
  const mdp = form.elements.namedItem('mdp');
  const bouton = form.querySelector('[type="submit"]');
  const message = creerMessage(form, 'message-inscription', 'message-succes');
  initialiserRegles(mdp);
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    message.textContent = '';
    message.hidden = true;
    if (!afficherErreurs(form, verifierInscription({ ...lire(form), cgu: form.elements.namedItem('cgu').checked }))) return;
    bouton.disabled = true;
    bouton.setAttribute('aria-busy', 'true');
    message.hidden = false;
    message.textContent = t('message-attente');
    await simulerServeur(true);
    // Rien n'est enregistré dans le navigateur : on vide le formulaire et on confirme.
    form.reset();
    mdp.dispatchEvent(new Event('input'));
    message.textContent = t('inscription-ok');
    bouton.disabled = false;
    bouton.removeAttribute('aria-busy');
  });
}

export function initialiserConnexion() {
  const form = document.querySelector('form.formulaire[action*="connexion"]');
  if (!form) return;
  form.noValidate = true;
  const bouton = form.querySelector('[type="submit"]');
  const message = creerMessage(form, 'message-connexion', 'alerte-site');
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    message.textContent = '';
    message.hidden = true;
    if (!afficherErreurs(form, verifierConnexion(lire(form)))) return;
    bouton.disabled = true;
    bouton.setAttribute('aria-busy', 'true');
    message.hidden = false;
    message.textContent = t('message-attente');
    await simulerServeur(false);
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

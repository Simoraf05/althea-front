import { REGLES_MDP, reglesManquantes, verifierInscription, verifierConnexion } from './validation.js';
import { t } from './messages.js';

export const lire = (form) => ({
  ...Object.fromEntries(new FormData(form)),
  cgu: form.elements.cgu?.checked ?? false,
});

export function marquer(form, erreurs) {
  form.querySelectorAll('input').forEach((champ) => {
    const message = form.querySelector(`#erreur-${champ.name}`);
    if (!message) return;
    const code = erreurs[champ.name];
    champ.setAttribute('aria-invalid', String(Boolean(code)));
    message.textContent = code ? t(code) : '';
    if (code === 'erreur-mdp') {
      message.textContent = t(code, { manque: reglesManquantes(champ.value).map((cle) => t(cle)).join(', ') });
    }
  });
}

export function resumer(form, erreurs) {
  const resume = form.querySelector('.resume-erreurs');
  resume.replaceChildren();
  resume.hidden = Object.keys(erreurs).length === 0;
  if (resume.hidden) return;
  const titre = document.createElement('p');
  titre.textContent = t('resume-erreurs');
  const liste = document.createElement('ul');
  Object.keys(erreurs).forEach((nom) => {
    const lien = document.createElement('a');
    lien.href = `#${nom}`;
    lien.textContent = `${form.querySelector(`label[for="${nom}"]`).textContent} : ${form.querySelector(`#erreur-${nom}`).textContent}`;
    lien.addEventListener('click', (event) => {
      event.preventDefault();
      form.elements[nom].focus();
    });
    const ligne = document.createElement('li');
    ligne.append(lien);
    liste.append(ligne);
  });
  resume.append(titre, liste);
  resume.focus();
}

export function suivreRegles(champ) {
  const mettreAJour = () => {
    REGLES_MDP.forEach((regle) => {
      const ligne = document.querySelector(`[data-regle="${regle.cle}"]`);
      const ok = regle.test(champ.value);
      ligne.classList.toggle('ok', ok);
      ligne.querySelector('.symbole').textContent = ok ? '✓ ' : '✗ ';
      ligne.querySelector('.etat-regle').textContent = ` (${t(ok ? 'fait' : 'manquant')})`;
    });
  };
  champ.addEventListener('input', mettreAJour);
  mettreAJour();
}
export const simulerServeur = () => new Promise((resolve) => setTimeout(() => resolve({ ok: false }), 600));

function brancherFormulaire(page, verifier) {
  const form = document.querySelector(`form[action="${page}.html"].formulaire`);
  if (!form) return;
  form.noValidate = true;
  marquer(form, {});
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const bouton = form.querySelector('[type="submit"]');
    if (bouton.disabled) return;
    const erreurs = verifier(lire(form));
    marquer(form, erreurs);
    resumer(form, erreurs);
    const message = form.querySelector('.message-formulaire');
    message.textContent = '';
    if (Object.keys(erreurs).length) return;
    if (page === 'inscription') {
      message.textContent = t('inscription-valide');
      return;
    }
    bouton.disabled = true;
    form.setAttribute('aria-busy', 'true');
    try {
      await simulerServeur();
      message.textContent = t('connexion-refusee');
      form.elements.mdp.value = '';
    } finally {
      bouton.disabled = false;
      form.removeAttribute('aria-busy');
    }
  });
  if (page === 'inscription') suivreRegles(form.elements.mdp);
}

export const initialiserInscription = () => brancherFormulaire('inscription', verifierInscription);
export const initialiserConnexion = () => brancherFormulaire('connexion', verifierConnexion);

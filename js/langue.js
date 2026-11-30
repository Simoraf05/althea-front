const LANGUES = Object.freeze({ fr: { dir: 'ltr', locale: 'fr-FR' }, en: { dir: 'ltr', locale: 'en-GB' }, ar: { dir: 'rtl', locale: 'ar-EG' } });
const CLE_LANGUE = 'althea-langue';
const TEXTES = {
  'Accueil': ['Home', 'الرئيسية'], 'Diagnostic': ['Diagnostics', 'التشخيص'],
  'Conditions générales': ['Terms and conditions', 'الشروط والأحكام'], 'Mentions légales': ['Legal notice', 'إشعار قانوني'],
  'Contact': ['Contact', 'اتصل بنا'], 'Se connecter': ['Sign in', 'تسجيل الدخول'], 'S’inscrire': ['Sign up', 'إنشاء حساب'],
  'À propos d’Althea Systems': ['About Althea Systems', 'عن ألتيا سيستمز'], 'Rechercher un produit': ['Search for a product', 'ابحث عن منتج'],
  'Rechercher': ['Search', 'بحث'], 'Ex. tensiomètre': ['e.g. blood pressure monitor', 'مثال: جهاز قياس الضغط'],
  'Panier': ['Cart', 'السلة'], 'Créer un compte': ['Create an account', 'إنشاء حساب'], 'Mot de passe': ['Password', 'كلمة المرور'],
  'Mot de passe (obligatoire)': ['Password (required)', 'كلمة المرور (مطلوبة)'], 'Confirmer le mot de passe (obligatoire)': ['Confirm password (required)', 'تأكيد كلمة المرور (مطلوب)'],
  'Prénom (obligatoire)': ['First name (required)', 'الاسم الأول (مطلوب)'], 'Nom (obligatoire)': ['Last name (required)', 'اسم العائلة (مطلوب)'],
  'Adresse e-mail (obligatoire)': ['Email address (required)', 'البريد الإلكتروني (مطلوب)'], 'J’accepte les': ['I accept the', 'أوافق على'],
  'conditions générales (obligatoire)': ['terms and conditions (required)', 'الشروط والأحكام (مطلوبة)'], 'Créer mon compte': ['Create my account', 'إنشاء حسابي'],
  'Adresse e-mail': ['Email address', 'البريد الإلكتروني'], 'Saisissez votre prénom.': ['Enter your first name.', 'أدخل اسمك الأول.'],
  'Saisissez votre nom.': ['Enter your last name.', 'أدخل اسم العائلة.'], 'Saisissez une adresse e-mail valide.': ['Enter a valid email address.', 'أدخل بريدًا إلكترونيًا صالحًا.'],
  'Choisissez un mot de passe d’au moins 12 caractères.': ['Choose a password with at least 8 characters.', 'اختر كلمة مرور من 8 أحرف على الأقل.'],
  'Confirmez votre mot de passe.': ['Confirm your password.', 'أكد كلمة المرور.'], 'Se connecter · Althea Systems': ['Sign in · Althea Systems', 'تسجيل الدخول · ألتيا سيستمز'],
  'Créer un compte · Althea Systems': ['Create an account · Althea Systems', 'إنشاء حساب · ألتيا سيستمز'],
  'Rechercher · Althea Systems': ['Search · Althea Systems', 'بحث · ألتيا سيستمز'],
  'Titre du produit': ['Product name', 'اسم المنتج'], 'Nom': ['Name', 'الاسم'], 'Description': ['Description', 'الوصف'],
  'Caractéristique': ['Feature', 'الميزة'], 'Prix en euros': ['Price in euros', 'السعر باليورو'], 'Minimum': ['Minimum', 'الحد الأدنى'],
  'Maximum': ['Maximum', 'الحد الأقصى'], 'Catégories': ['Categories', 'الفئات'], 'Disponibles seulement': ['In stock only', 'المتاح فقط'],
  'Trier par': ['Sort by', 'ترتيب حسب'], 'Prix croissant': ['Price: low to high', 'السعر: من الأقل إلى الأعلى'],
  'Prix décroissant': ['Price: high to low', 'السعر: من الأعلى إلى الأقل'], 'Nouveauté': ['Newest', 'الأحدث'], 'Disponibilité': ['Availability', 'التوفر'],
  'Appliquer les filtres': ['Apply filters', 'تطبيق عوامل التصفية'], 'Résultats': ['Results', 'النتائج'],
  'Aucun produit ne correspond à ces critères.': ['No products match these filters.', 'لا توجد منتجات تطابق عوامل التصفية.'],
  'E-mail ou mot de passe incorrect.': ['Email or password is incorrect.', 'البريد الإلكتروني أو كلمة المرور غير صحيحة.'],
  'Mot de passe oublié ?': ['Forgot password?', 'هل نسيت كلمة المرور؟'], 'Pas encore de compte ?': ['No account yet?', 'ليس لديك حساب بعد؟'],
  'Aller au contenu': ['Skip to content', 'انتقل إلى المحتوى'], 'Chargement du catalogue…': ['Loading the catalog…', 'جارٍ تحميل الكتالوج…'],
};

let dictionnaire = {};
export const langue = () => LANGUES[document.documentElement.lang] ? document.documentElement.lang : 'fr';
export const locale = () => LANGUES[langue()].locale;
export const t = (cle, valeurs = {}) => {
  let texte = dictionnaire[cle] ?? cle;
  for (const [nom, valeur] of Object.entries(valeurs)) texte = texte.replaceAll(`{${nom}}`, String(valeur));
  return texte;
};
export const tn = (cle, nombre) => {
  const forme = new Intl.PluralRules(locale()).select(nombre);
  const cleForme = `${cle}.${forme}`;
  return t(dictionnaire[cleForme] ? cleForme : `${cle}.other`, { n: nombre });
};

function appliquerTraductions() {
  const normaliserCle = (texte) => texte.replace(/\s+/g, ' ').trim();
  const parcours = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (parcours.nextNode()) {
    const noeud = parcours.currentNode;
    const cle = normaliserCle(noeud.nodeValue);
    if (!cle) continue;
    const valeur = dictionnaire[cle];
    if (valeur) {
      noeud.nodeValue = noeud.nodeValue.replace(cle, valeur);
      const parent = noeud.parentElement;
      if (parent && parent.childNodes.length === 1 && parent.children.length === 0) parent.dataset.i18n ||= cle;
    }
  }
  document.body.querySelectorAll('*').forEach((element) => {
    if (element.children.length || !element.textContent.trim()) return;
    const cle = normaliserCle(element.textContent);
    if (!dictionnaire[cle]) return;
    element.dataset.i18n ||= cle;
    element.textContent = dictionnaire[cle];
  });
  document.querySelectorAll('[placeholder], [aria-label], [title], [alt]').forEach((element) => {
    for (const attribut of ['placeholder', 'aria-label', 'title', 'alt']) {
      const cle = element.getAttribute(attribut);
      if (cle && dictionnaire[cle]) element.setAttribute(attribut, dictionnaire[cle]);
    }
  });
  document.querySelectorAll('[data-i18n]').forEach((element) => { element.textContent = t(element.dataset.i18n); });
  if (dictionnaire[document.title]) document.title = dictionnaire[document.title];
}

export async function initialiserLangue() {
  const params = new URLSearchParams(location.search);
  const navigateur = navigator.language?.slice(0, 2).toLowerCase();
  let sauvegardee = null;
  try {
    const preferences = JSON.parse(localStorage.getItem(CLE_LANGUE) || '{}');
    sauvegardee = preferences.langue || null;
  } catch { /* La sélection du navigateur reste disponible. */ }
  const demandee = params.get('lang') || sauvegardee || (LANGUES[navigateur] ? navigateur : 'fr');
  const choix = Object.hasOwn(LANGUES, demandee) ? demandee : 'fr';
  try {
    const response = await fetch(`i18n/${choix}.json`);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    dictionnaire = await response.json();
  } catch (error) {
    console.error('Chargement des traductions impossible.', error);
    dictionnaire = {};
  }
  document.documentElement.lang = choix;
  document.documentElement.dir = LANGUES[choix].dir;
  const select = document.querySelector('#choix-langue');
  if (select) {
    select.value = choix;
    select.addEventListener('change', () => {
      const prochain = Object.hasOwn(LANGUES, select.value) ? select.value : 'fr';
      try {
        let preferences = {};
        try { preferences = JSON.parse(localStorage.getItem(CLE_LANGUE) || '{}'); } catch { /* Les anciennes valeurs sont remplacées. */ }
        localStorage.setItem(CLE_LANGUE, JSON.stringify({ ...preferences, langue: prochain }));
      } catch { /* La langue reste disponible dans l’adresse. */ }
      const url = new URL(location.href);
      url.searchParams.set('lang', prochain);
      location.assign(url);
    });
  }
  appliquerTraductions();
  return choix;
}

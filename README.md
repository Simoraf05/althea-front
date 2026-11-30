# Althea Systems · interface e-commerce

Site front-end multi-pages pour une boutique de matériel médical : accueil, catalogue, fiche produit, recherche, panier, inscription et connexion. Le projet utilise HTML, CSS, JavaScript ES modules et Vite. Aucun compte réel ni serveur de paiement n’est relié à cette maquette.

## Prérequis

- Git
- Node.js 20.19 ou plus récent et npm

## Installer et lancer

```sh
git clone <url-du-depot>
cd althea-front
npm install
npm run dev
```

Ouvrez l’adresse locale donnée par Vite. `npm run dev` sert les sept pages, les données et les trois langues. N’ouvrez pas les pages avec `file://` : les modules et les fichiers JSON ont besoin d’un serveur HTTP.

## Vérifier et construire

```sh
# Suite de vérification de développement :
# ouvrir /categorie.html?tests dans le navigateur de npm run dev
npm run build
npm run preview
```

Les tests ne sont chargés qu’en mode développement. `npm run build` crée le site public dans `dist/`; `npm run preview` permet de vérifier cette version. `dist/` et `node_modules/` sont ignorés par Git.

## Données, sécurité et langues

- `public/data/produits.json` est chargé avec `fetch`; les champs sont vérifiés avant utilisation.
- `public/data/avis.json` contient les avis de démonstration.
- `public/i18n/` contient les dictionnaires français, anglais et arabe. La sélection est conservée dans `althea-langue`; l’arabe active le sens RTL.
- Le stockage local ne contient que le panier et les préférences de langue/thème. Il ne contient aucun mot de passe, e-mail ou moyen de paiement.
- Les contenus externes sont rendus comme du texte. La validation du navigateur améliore l’expérience mais ne remplace pas un serveur.

## Documentation du TP

- Revue des formulaires : `docs/intersession.md`
- Démonstration et grille d’évaluation à compléter à deux : `docs/demo.md`
- Tests : `docs/tests-js.md`
- Sécurité : `docs/securite.md`
- Responsive et RTL : `docs/responsive.md`

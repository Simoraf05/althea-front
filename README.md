# Althea Systems — TP 1 à 3 et début du TP 4

Projet de bachelor : un site de matériel médical en HTML, CSS et JavaScript.

## Ouvrir le projet

Lancer `index.html` avec Live Server dans VS Code. Un serveur local est nécessaire pour les modules JavaScript et le chargement des avis.

## Travail réalisé

- Jour 1 : accueil et fiche produit en HTML et CSS.
- Jour 2 : pages catégorie, recherche, connexion et inscription, responsive, mode sombre et impression.
- Jour 3 : catalogue dynamique, recherche, menu, carrousel, avis et panier sauvegardé.
- Jour 4, étapes 1 à 7 : reprise des formulaires, catalogue JSON avec chargement et erreurs, recherche avancée.

La suite du Jour 4 reste à faire : validation JavaScript des comptes, langues, Vite et rendu final.

## Arborescence

```text
althea-front/
  index.html
  categorie.html
  produit.html
  recherche.html
  panier.html
  connexion.html
  inscription.html
  css/variables.css
  css/style.css
  js/                  Modules décrits ci-dessous
  data/                Produits et avis JSON du cours
  img/                 Images du site
  docs/                Analyse, tests, sécurité et captures
```

Flexbox sert à aligner les éléments du menu et les cartes. Grid organise les grilles de produits et la fiche sur ordinateur. Les styles partent du mobile, puis s’adaptent avec des media queries.

## JavaScript

| Fichier dans `js/` | Rôle |
|---|---|
| produits.js | Chargement et vérification du catalogue JSON |
| tri.js | Tris et contrôle du choix de tri |
| outils.js | Prix au format français |
| catalogue.js | Création des cartes et ajouts depuis les listes |
| panier.js | Articles, quantités, total et stockage |
| icone-panier.js | Compteur et point du panier |
| menu.js | Ouverture, fermeture et touche Échap |
| carrousel.js | Boutons et pastille active |
| fiche.js | Produit affiché et vérification de la quantité |
| avis.js | Chargement et affichage des avis |
| recherche.js | Filtres, rangs de correspondance et tris dans les deux sens |
| vue-panier.js | Lignes du panier, quantités et suppression |
| tests.js | 24 tests avec `categorie.html?tests` |
| chargement.js | Attente, erreurs et bouton Réessayer |
| messages.js | Textes du chargement et des erreurs |
| main.js | Initialisation des fonctions selon la page |

Le tri recommandé met les prioritaires en premier, les autres ensuite et les épuisés à la fin. Les tris par prix gardent aussi les épuisés à la fin.

Les données sont affichées avec `textContent`. Le panier garde seulement les identifiants et les quantités dans le navigateur, puis les vérifie à la relecture. Les comptes ne sont pas reliés à un serveur.

## Documents et tests

- [Reprise des formulaires](docs/intersession.md).
- [Analyse](docs/analyse.md) : organisation des pages.
- [Responsive](docs/responsive.md) : mise en page et captures.
- [Sécurité](docs/securite.md) : protections et tests XSS.
- [Audit](docs/audit.md) : contrôles HTML, CSS et accessibilité.
- [Tests JavaScript](docs/tests-js.md) : dix tests des fonctions et parcours dans le navigateur.

Les contrôles ci-dessous concernent le Jour 3. Les vérifications des étapes 1 à 7 du Jour 4 figurent dans [tests-js.md](docs/tests-js.md). Les sept pages ont été contrôlées à 320, 360, 768 et 1 280 px, en clair et en sombre. Lighthouse Accessibilité donne 100/100 sur les sept pages au contrôle du 4 novembre 2026. Les validations officielles W3C et les vérifications manuelles restantes sont précisées dans les documents.

## Captures

Les cartes passent en grille sur grand écran. La galerie et le tableau défilent dans leur propre zone pour éviter les débordements sur téléphone.

| Page | 360 px | 768 px | 1 280 px |
|---|---|---|---|
| Accueil | ![Accueil à 360 px](docs/captures/index-360.png) | ![Accueil à 768 px](docs/captures/index-768.png) | ![Accueil à 1280 px](docs/captures/index-1280.png) |
| Catégorie | ![Catégorie à 360 px](docs/captures/categorie-360.png) | ![Catégorie à 768 px](docs/captures/categorie-768.png) | ![Catégorie à 1280 px](docs/captures/categorie-1280.png) |
| Produit | ![Produit à 360 px](docs/captures/produit-360.png) | ![Produit à 768 px](docs/captures/produit-768.png) | ![Produit à 1280 px](docs/captures/produit-1280.png) |

![Accueil sombre](docs/captures/accueil-sombre.png)

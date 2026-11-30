# Althea Systems — TP 1 à 4

Projet de bachelor : un site de matériel médical en HTML, CSS et JavaScript, avec sept pages.

## Installation

Prérequis : Node.js 20.19+ ou 22.12+, npm et Git.

```bash
git clone https://github.com/Simoraf05/althea-front.git
cd althea-front
git switch Ryan_Mambou
npm install
npm run dev
```

Ouvrir l’adresse indiquée dans le terminal, généralement http://localhost:5173/. Dans VS Code, ouvrir le dossier `althea-front`. Vite remplace Live Server pour le Jour 4.

```bash
npm run build
npm run preview
```

La construction crée `dist/`. Les dossiers `node_modules/` et `dist/` ne sont pas envoyés sur GitHub.

## Pages et fichiers

```text
index.html, categorie.html, produit.html, recherche.html, panier.html
connexion.html, inscription.html
css/variables.css, css/style.css
js/                    Modules du site
public/data/           Produits et avis fournis dans le cours
public/i18n/           Traductions français, anglais et arabe
public/img/            Images et crédits
docs/                 Analyse, contrôles et captures
package.json, package-lock.json, vite.config.js
```

| Module | Rôle |
|---|---|
| produits.js | Chargement JSON et vérification des produits |
| chargement.js | Attente, erreurs et bouton Réessayer |
| recherche.js | Filtres, correspondance et tris |
| catalogue.js, tri.js | Cartes et ordre du catalogue |
| panier.js | Quantités, total en centimes et stockage |
| vue-panier.js, icone-panier.js | Affichage et compteur |
| fiche.js, avis.js | Produit affiché, achats et avis |
| validation.js | Règles des champs et du mot de passe |
| formulaires.js | Erreurs accessibles et connexion simulée |
| langue.js | Dictionnaires, choix de langue et pluriels |
| outils.js | Prix selon la langue et délai de recherche |
| menu.js, carrousel.js | Navigation et défilement |
| main.js, tests.js | Démarrage et tests |

Les données sont affichées avec `textContent`. Le catalogue utilise les données du cours ; les produits sans photo dédiée réutilisent une image de catégorie. Les crédits des photos sont dans [public/img/CREDITS.md](public/img/CREDITS.md).

La connexion et l’inscription sont des démonstrations sans serveur de comptes. Seuls le panier et la langue sont conservés dans le navigateur.

## Tests et documents

Avec `npm run dev`, ouvrir `categorie.html?tests` : **34 tests**. Ils ne sont pas inclus dans la version construite. Les sept pages sont contrôlées en français et en arabe, à 320, 768 et 1 280 px, en clair et en sombre.

- [Analyse](docs/analyse.md)
- [Responsive](docs/responsive.md)
- [Sécurité](docs/securite.md)
- [Audit](docs/audit.md)
- [Formulaires et validation HTML](docs/intersession.md)
- [Tests JavaScript](docs/tests-js.md)
- [Démonstration](docs/demo.md) : résultats et tableau à faire remplir par un camarade

## Captures

| Page | 360 px | 768 px | 1 280 px |
|---|---|---|---|
| Accueil | ![Accueil mobile](docs/captures/index-360.png) | ![Accueil tablette](docs/captures/index-768.png) | ![Accueil ordinateur](docs/captures/index-1280.png) |
| Catégorie | ![Catégorie mobile](docs/captures/categorie-360.png) | ![Catégorie tablette](docs/captures/categorie-768.png) | ![Catégorie ordinateur](docs/captures/categorie-1280.png) |
| Produit | ![Produit mobile](docs/captures/produit-360.png) | ![Produit tablette](docs/captures/produit-768.png) | ![Produit ordinateur](docs/captures/produit-1280.png) |

![Accueil sombre](docs/captures/accueil-sombre.png)

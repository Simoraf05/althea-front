# Audit d’accessibilité · Jour 1

## Reprise TP Jour 4 · 30 novembre 2026

Le dépôt inclut maintenant le catalogue JSON validé, les états de chargement, la recherche avancée, les formulaires accessibles, les dictionnaires fr/en/ar avec RTL, et le build multi-pages Vite. Vérifications effectuées : 28/28 tests JavaScript, affichage de recherche et de formulaires en navigateur, et réponses HTTP 200 pour les sept pages ainsi que les données et dictionnaires dans l’aperçu Vite. Les essais manuels de réseau hors ligne, la validation W3C, les captures RTL, l’évaluation par un camarade et les mesures Lighthouse restent à consigner.

| Page | Test | Problème | Correction | Re-testé |
|---|---|---|---|---|
| Accueil | Lighthouse (valeur historique du README) | Score précédent de 88, sous l’objectif 90 | Carrousel clavier, lien d’évitement, libellés et structures vérifiés dans le HTML | À refaire dans le navigateur après les évolutions du Jour 2 |
| Produit | Lighthouse (valeur historique du README) | Aucun problème noté dans le contrôle précédent (100) | Conservation des libellés, textes alternatifs, statut en texte et contrôles désactivés | À refaire dans le navigateur après les évolutions du Jour 2 |

## Résultats techniques · Jour 2

| Périmètre | Vérification | Résultat | État |
|---|---|---|---|
| Six pages HTML (état historique) | Validateur W3C Nu | 0 erreur sur chaque page à cette date | Passé le 3 novembre 2026 ; les sept pages actuelles restent à revalider |
| `css/style.css` | Validateur W3C, profil CSS3 | Aucune erreur | Passé le 3 novembre 2026 |
| Responsive, clavier, zoom, impression et CSP en navigateur | Recette manuelle | Non vérifiée dans un navigateur | À faire |
| Lighthouse | Accessibilité et performance | Aucun score Jour 2 mesuré ; les scores du Jour 1 sont historiques | À faire |

## Jour 3 · JavaScript ES6 et DOM

- Catalogue chargé depuis `public/data/produits.json`, contrôlé puis trié/filtré.
- Recherche avec normalisation sans accents, filtres URL et validation des nombres.
- Menu burger accessible au clavier et carrousel piloté par boutons, pastilles et `IntersectionObserver`.
- Fiche produit avec vérification de quantité, avis chargés par `fetch` et données piégées rendues en texte.
- Panier calculé depuis les prix du catalogue, limité aux identifiants et quantités dans `localStorage`, avec mise à jour entre onglets.
- 28 tests JavaScript documentés; `categorie.html?tests` les charge uniquement en mode Vite développement.

Les tests automatisés portent sur les fonctions de tri, prix et recherche. Les essais visuels et clavier, les parcours du panier, les requêtes `fetch` et l’inspection de la console CSP nécessitent encore une session navigateur ; ils ne sont pas indiqués comme validés.


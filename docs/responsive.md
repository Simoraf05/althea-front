# Recette responsive · Althea Systems

Les cellules ci-dessous décrivent le comportement attendu d’après les règles CSS. Elles ne remplacent pas la recette manuelle dans le navigateur : le mode appareil et les captures à 360, 768 et 1 280 px restent à refaire.

| Page | 360 px | 768 px | 1 280 px |
|---|---|---|---|
| Accueil | Prévu : une colonne de cartes et image carrée. | Prévu : conteneur centré et visuel large. | Prévu : cartes en grille et navigation sur une ligne. |
| Catégorie | Prévu : produits en une colonne et bandeau recadré. | Prévu : grille de produits et pagination centrée. | Prévu : grille adaptative sur conteneur centré. |
| Produit | Prévu : fiche empilée et galerie défilante. | Prévu : contenu fluide et galerie défilante. | Prévu : images et caractéristiques à gauche, achat à droite. |
| Recherche | Prévu : filtres au-dessus des résultats. | Prévu : filtres au-dessus des résultats. | Prévu : filtres à gauche et résultats à droite. |
| Connexion / Inscription | Prévu : formulaire en colonne. | Prévu : formulaire centré, largeur limitée. | Prévu : formulaire centré, largeur limitée. |

## Langue arabe (RTL)

Les espacements, alignements et ancrages utilisent les propriétés logiques CSS. Le carrousel inverse son déplacement avec `dir="rtl"`. Vérifier visuellement les sept pages avec `?lang=ar` à 360 px et à 1 280 px, puis reporter le résultat dans `docs/demo.md`.

## Carrousel sans JavaScript

| Ce qui marche en CSS seul | Ce qui manque (jour 3) |
|---|---|
| Glisser au doigt, à la souris et au clavier | Flèches Précédent / Suivant |
| Arrêt aimanté sur chaque slide | Défilement automatique |
| Liens de pastille vers chaque slide | Pastille active synchronisée |

Le test visuel à 320 px, le zoom à 200 %, les essais clavier, les captures et Lighthouse sont à consigner après vérification dans le navigateur.

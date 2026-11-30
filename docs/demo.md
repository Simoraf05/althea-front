# Démonstration du Jour 4

## Contrôles réalisés le 30 novembre 2026

| Vérification | Résultat |
|---|---|
| Tests de fonctions | 34 / 34 |
| Sept pages, français et arabe, clair et sombre, 320/768/1 280 px | 84 affichages sans débordement, un h1 par page |
| Anglais à 360 px | Sept pages sans erreur JavaScript |
| Recherche et création des résultats, 20 essais sur les huit produits | Maximum mesuré 2,1 ms ; limite demandée 100 ms |
| Catalogue absent, HTTP 500, JSON incorrect, mauvais type et réseau indisponible | Message traduit et bouton Réessayer |
| Chargement lent | role=status et aria-busy, retirés après chargement |
| Recherche avec un seul produit ou sans mot | Titre au singulier ou Tous les produits |
| Produit inconnu | Aucun chargement des avis |
| Avis valides | Auteur en gras, étoiles ignorées et note lisible au lecteur d’écran |
| Inscription vide | Six erreurs, résumé avec focus, liens vers les champs |
| Mot de passe Abcdef1! | Cinq règles respectées |
| Connexion | Attente de 600 ms, bouton bloqué, erreur générale et mot de passe vidé |
| Panier | Deux oxymètres donnent 69 €, conservés au rechargement |
| Langues | Choix conservé entre les pages, arabe RTL, carrousel dans le bon sens |
| npm run build et npm run preview | Sept pages, images et langues chargées, tests exclus |
| Clone local dans un dossier vide, npm ci --offline et build | Réussis |
| HTML des deux formulaires | 0 erreur W3C, quatre avertissements CSP par document envoyé seul |

Les mesures de performance concernent cet ordinateur et le petit catalogue fourni. Les dix captures du README ont été actualisées.

## Évaluation par un camarade

À compléter pendant une vraie démonstration. Aucun nom ni aucune note n’est inventé.

Camarade : à renseigner. Date : à renseigner. Page testée : à renseigner.

| Critère | Ce qu’il faut essayer | Note / 2 |
|---|---|---|
| Structure | Titres, h1 unique et labels | À remplir |
| Écrans | Mobile, tablette, ordinateur, sombre et arabe | À remplir |
| Clavier | Tab, Entrée, Échap et focus visible | À remplir |
| Erreurs | Fichier absent, recherche modifiée, formulaires invalides | À remplir |

Corrections après la démonstration : à compléter.

## Dépôt

Le travail est dans la branche `Ryan_Mambou`. Les parties formulaires, langues, Vite et documents ont des commits séparés. La fusion dans la branche commune et la revue des pull requests sont à coordonner avec le groupe ; elles ne sont pas effectuées automatiquement.

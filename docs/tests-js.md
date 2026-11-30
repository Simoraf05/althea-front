# Vérifications JavaScript · Althea Systems

En mode développement (`npm run dev`), ouvrir `categorie.html?tests`. Le module de tests est importé à la demande uniquement en développement et n’est pas inclus dans le site construit.

La suite couvre : chargement et forme des produits; formatage des prix; listes blanches pour catégories, tris et nombres; normalisation; distance de Levenshtein et quatre rangs de correspondance; requêtes `otoscope`, `stetoscope`, `oxy` et `iomet`; tris prix/nouveauté/disponibilité; filtres de prix et de stock; nom, e-mail, règles et confirmation du mot de passe et validation d’une inscription valide; rendu du texte XSS comme texte; et liste blanche des clés de stockage local.

Le résultat est affiché dans `#statut-tests` et dans la console. Toute modification du résultat nécessite de mettre ce tableau documentaire à jour après vérification.

Dernière exécution de la suite : **30 / 30 vérifications réussies** après les corrections du Jour 4. Les essais manuels ci-dessous restent à vérifier séparément dans un navigateur.

## Vérifications manuelles de démonstration

- Réseau lent, `produits.json` absent, JSON mal formé et mode hors ligne : message accessible et bouton « Réessayer ».
- Recherche avec `prixMax=abc`, catégorie inconnue et tri forgé dans l’adresse.
- Recherche en saisie continue avec l’adresse mise à jour, sans perte de focus.
- Formulaires au clavier seul : résumé focalisé et liens vers les champs.
- Inscription de démonstration : validation, retour de création puis confirmation explicite qu’aucun compte réel n’a été créé.
- Connexion de démonstration : attente, bouton verrouillé, message générique et mot de passe effacé.
- Application > Stockage local : clés Althea limitées au panier et aux préférences de langue/thème.
- Toutes les pages en anglais et en arabe, dont arabe RTL à 360 px et 1 280 px.
- Build et aperçu : `npm run build`, puis `npm run preview`; `?tests` ne lance aucun test dans le build.

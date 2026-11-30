# Tests JavaScript

Démarrer avec `npm run dev`, puis ouvrir `categorie.html?tests` : **34 / 34 réussis** au contrôle du 30 novembre 2026. La version construite par Vite ne contient pas les tests.

| Groupe | Nombre | Ce qui est vérifié |
|---|---|---|
| Jour 3 | 10 | Prix, tris sans modifier le tableau, épuisés, recherche sans accents et prix maximum |
| Données et recherche avancée | 14 | Critères invalides, distance, rangs de correspondance, tris et produit invalide |
| Formulaires et stockage | 8 | E-mail, nom, mot de passe, confirmation et clés autorisées |
| Langues | 2 | Langue inventée et choix conservé |

## Vérifications dans le navigateur

- Un seul résultat affiche « 1 produit ». Une recherche vide affiche « Tous les produits ».
- Un produit inconnu n’envoie aucune requête vers les avis. Une fiche connue garde ses avis valides.
- Les noms et avis piégés s’affichent comme du texte, sans création d’image ni exécution de script.
- La recherche combine les filtres, trouve « stetoscope » et conserve le focus pendant la frappe.
- Le chargement lent utilise role=status et aria-busy. Les erreurs réseau, 404, 500, JSON incorrect et format incorrect donnent un message et Réessayer.
- L’inscription vide montre six erreurs et place le focus sur le résumé. Ses liens vont aux champs.
- Abcdef1! valide les cinq règles du mot de passe. Une confirmation différente est refusée.
- La connexion attend 600 ms avec le bouton bloqué, puis montre une erreur générale et vide le mot de passe.
- Le panier conserve les quantités et le total au rechargement et se synchronise entre onglets.
- Le choix de langue est conservé. L’arabe inverse la disposition et le sens du carrousel.
- La version construite charge les sept pages et leurs images. ?tests n’y affiche aucun résultat de test.

Les écrans, les mesures de recherche et l’installation propre sont détaillés dans [demo.md](demo.md). La validation HTML officielle figure dans [intersession.md](intersession.md).

Le lecteur d’écran et la démonstration réelle avec un camarade restent à confirmer. Les tests automatiques ne les remplacent pas.

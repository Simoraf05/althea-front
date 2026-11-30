# Reprise des formulaires

| Point vérifié | Connexion | Inscription |
|---|---|---|
| Label relié à chaque champ | Oui | Oui |
| Types et autocomplete adaptés | Oui | Oui |
| method="post" | Oui | Oui |
| Mention obligatoire | Oui | Oui |
| Champs de 44 px minimum | Oui | Oui |

Les formulaires restent ceux du Jour 3, sans validation JavaScript. Les règles de mot de passe du Jour 4 seront ajoutées à l’étape 8. 
## Validation HTML du 30 novembre 2026

| Outil | Connexion | Inscription |
|---|---|---|
| html-validate 11.24.0 en local | 0 erreur | 0 erreur |
| Nu HTML Checker officiel W3C | 0 erreur, 4 avertissements | 0 erreur, 4 avertissements |

Le contenu public du commit `345b0c9` a été envoyé au validateur avec le type text/html. Les avertissements concernent la CSP et les ressources relatives du document envoyé seul : deux feuilles CSS, le script et le logo. Le fonctionnement de ces ressources a aussi été contrôlé sur le site local. Le [rapport JSON](validation-html.json) garde les réponses du service.

## Retour reçu et corrections

Le retour d’Oumayma Saoudi transmis par Ryan a été pris en compte : singulier dans la recherche, titre sans mot-clé, avis bloqués pour un produit inconnu, nom distinct pour la page panier et retrait des lignes vides inutiles. Un commentaire utile sur le calcul du total en centimes a été remis.

Les cas signalés ont été vérifiés dans le navigateur. Les 24 tests existants passent aussi. Cela ne remplace pas la relecture par un camarade : son nom, la date et sa confirmation restent à renseigner après son contrôle réel.


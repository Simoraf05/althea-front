# Revue des pages d’intersession

Revue statique du 30 novembre 2026. Les essais visuels et la validation HTML doivent être confirmés dans un navigateur avant la remise.

| Vérification | Inscription | Connexion |
|---|---|---|
| Un label est relié à chaque champ | Oui | Oui |
| Types et autocomplete adaptés | Oui | Oui |
| `method="post"` | Oui | Oui |
| Mention « obligatoire » visible | Oui | Oui |
| Champs d’au moins 44 px | Oui, règle globale `--cible: 44px` | Oui, règle globale `--cible: 44px` |
| Confirmation du mot de passe | Oui, contrôlée par JavaScript | Sans objet |
| Résumé et messages accessibles | Oui, résumé focalisé et `aria-describedby` | Oui, résumé focalisé et `aria-describedby` |

Les formulaires restent une maquette côté client. Ils ne créent pas de compte et ne vérifient pas de véritables identifiants.

## Contrôle navigateur à faire

- Ouvrir les deux pages avec `npm run dev`.
- Soumettre les champs vides au clavier seul et vérifier que le résumé prend le focus.
- Activer chaque lien du résumé et confirmer le focus sur le champ associé.
- Confirmer la hauteur effective des champs à 360 px et valider les pages avec un validateur HTML.

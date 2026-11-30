# Protections · Althea Systems

| Où | Protection | Contre quoi | Limite |
|---|---|---|---|
| Toutes les pages | CSP `default-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'` | Ressources externes non prévues, plugins, détournement de base et soumission vers un tiers | En production, envoyer aussi la CSP dans un en-tête HTTP. |
| Toutes les pages | `strict-origin-when-cross-origin` | Réduit les informations de provenance transmises aux autres sites | Ne remplace pas une politique serveur. |
| Recherche | `method="get"` | Permet de partager des filtres non secrets | Ne jamais y envoyer de mot de passe. |
| Connexion et inscription | `method="post"`, validation accessible en JavaScript, simulation de délai et message générique | Confort de saisie sans divulguer quel identifiant échoue | Il s’agit d’une maquette : seul un serveur peut authentifier et protéger les données. |
| Liens externes | HTTPS, `noopener noreferrer`, annonce du nouvel onglet | Protège le transport et l’onglet d’origine | Vérifier les URL avant publication. |
| Dépôt | `.gitignore` | Évite d’ajouter secrets et fichiers locaux | Vérifier qu’aucun secret n’a déjà été suivi par Git. |

## XSS (injection de HTML ou de script)

Un nom de produit, une recherche dans l’URL ou un avis sont des données non fiables. Les interpréter avec `innerHTML` pourrait exécuter du code dans la page et agir au nom du visiteur.

Les modules créent les éléments avec `document.createElement`, puis affectent chaque valeur avec `textContent`. Ils n’utilisent pas `innerHTML` pour afficher des données. La CSP `default-src 'self'` bloque aussi l’exécution de scripts inline.

Le catalogue fourni conserve volontairement le produit piège `gants`, nommé `Gants nitrile <img src="x" onerror="alert('Piège XSS')">` ; un test de `?tests` vérifie que sa carte affiche ce nom en texte, sans créer d’image. Le fichier `public/data/avis.json` contient également un texte d’avis piégé et une note invalide. Ces valeurs doivent rester visibles comme du texte ; l’avis noté 50 est écarté. Les produits chargés depuis `public/data/produits.json` sont contrôlés avec une liste blanche et les cartes utilisent `textContent`. Les scénarios interactifs sont listés dans `docs/tests-js.md`.

## Stockage navigateur

Le panier utilise `althea-panier-v1`. Les préférences de langue et de thème sont réunies dans `althea-langue`. Aucun nom, e-mail, mot de passe ou renseignement de paiement n’est enregistré. Le formulaire de connexion simule uniquement un délai et une réponse d’échec générique.


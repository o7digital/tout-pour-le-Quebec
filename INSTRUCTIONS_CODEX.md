# Instructions Codex — BORÉAL Canada

## Prompt prêt à donner à Codex

> Reprends le projet BORÉAL Canada contenu dans ce dossier. Lis d’abord AGENTS.md, README.md et INSTRUCTIONS_CODEX.md. Il s’agit du mockup validé par Olivier pour le repositionnement du projet TOUSKI avec Bobby vers le tourisme nature au Canada : trekking, montagnes et grands espaces. Conserve fidèlement le design, les photographies et les trois versions FR / ES / EN. Lance le projet, vérifie les parcours et prépare son intégration au dépôt cible et une prévisualisation Vercel. Utilise la base statique fournie, sauf si je demande explicitement une conversion à un autre framework. Si un dépôt cible est déjà ouvert, inspecte-le avant de fusionner les fichiers et conserve les fonctionnalités existantes. Rapporte le résultat avec le lien de prévisualisation, les vérifications effectuées et les éventuels éléments restant à connecter.

## 1. Résultat à conserver

- Marque de travail : **BORÉAL Canada**.
- Direction : tourisme nature au Canada, avec trois univers — Rocheuses, Québec / Charlevoix et côte Pacifique / île de Vancouver.
- Ambiance premium : vert forêt, fonds clairs, grandes photographies, typographies Instrument Serif et DM Sans.
- Hero : « Le Canada, à l’état sauvage. » avec traductions espagnole et anglaise.
- Interface complète et responsive, sans changer les compositions validées.
- Page en français par défaut ; routes `/fr/`, `/es/`, `/en/`.

Prévisualisation de référence : https://boreal-canada-voyages.osteineur.chatgpt.site

Ancien site pour contexte : https://touski2.vercel.app/

La prévisualisation de référence peut demander le compte ChatGPT du propriétaire. Le code livré fonctionne indépendamment et sans cette authentification.

## 2. Démarrage

Prérequis : Node.js 20 ou plus récent et npm. Il n’y a aucune dépendance à installer.

Depuis le dossier contenant `package.json` :

```sh
npm run dev
```

Ouvrir http://127.0.0.1:4321/ ; arrêter avec Ctrl+C.

```sh
npm run build
npm run preview
```

Le serveur est un outil de développement local. Le déploiement sert directement le dossier `dist/`.

## 3. Architecture à connaître

| Fichier / dossier | Rôle |
| --- | --- |
| `content.js` | Tous les textes FR / ES / EN, itinéraires, FAQ et libellés |
| `build.cjs` | Gabarit HTML commun et génération des pages par langue |
| `dist/style.css` | Styles et adaptations responsive |
| `dist/app.js` | Filtres, fiches de voyages, modales, saisons, formulaire, navigation mobile |
| `dist/assets/` | Photos, polices locales et favicon |
| `dist/index.html` | Page FR par défaut, générée |
| `dist/fr/index.html` | Page française, générée |
| `dist/es/index.html` | Page espagnole, générée |
| `dist/en/index.html` | Page anglaise, générée |
| `scripts/serve.cjs` | Serveur local sans dépendances |
| `vercel.json` | Configuration statique Vercel |

Modifier les textes dans `content.js`, la structure dans `build.cjs`, puis exécuter `npm run build`. Les modifications directes des HTML générés seront écrasées au prochain build.

**Particularité importante :** `dist/style.css`, `dist/app.js` et `dist/assets/` sont aussi les fichiers sources de cette maquette. Le build actuel ne les régénère pas. Ne pas nettoyer/supprimer `dist/` avant compilation. Si une structure `src/` / `public/` devient utile, déplacer les fichiers et adapter le build dans la même intervention.

La base actuelle est en HTML/CSS/JavaScript statique, pas en Astro, React ou Next.js. Aucune conversion n’est requise pour reprendre le mockup.

## 4. Fonctionnalités déjà implémentées

- Changement de langue par liens de navigation.
- Filtres combinés destination / type d’aventure / saison.
- Résultats vides explicites et remise à zéro des filtres.
- Trois fiches de voyages avec étapes d’itinéraire.
- Passage d’une fiche au formulaire avec destination présélectionnée.
- Six services en FR / ES / EN : trekking, escalade, voyage avec guide, voyage sans guide, équipement et voyage sur mesure ; accès depuis la navigation et le pied de page.
- Présélection du service dans le formulaire, activités combinables, choix d’accompagnement et de matériel conservés dans le récapitulatif et lors de l’édition.
- Trois onglets de saisons, avec changement de photo et de texte.
- FAQ dépliable.
- Formulaire d’envies avec récapitulatif local et retour à l’édition.
- Modales natives, fermeture par Échap, restitution du focus et navigation clavier des onglets.
- Menu mobile, adaptation des tailles d’écran et réduction des animations selon la préférence système.

Le formulaire ne fait **aucun envoi** : pas de CRM, d’email, de paiement, de réservation ni de stockage durable. Ce fonctionnement est clairement indiqué dans l’interface. Ne pas afficher de confirmation d’envoi tant qu’un vrai service n’a pas été raccordé.

## 5. Intégration et prévisualisation Vercel

### Nouveau dépôt / projet dédié

- Conserver tout le dossier et créer le dépôt de travail si nécessaire.
- Le fichier `vercel.json` indique `framework: null`, `buildCommand: npm run build`, `outputDirectory: dist` et les URL avec slash final.
- Dans Vercel, la racine du projet est le dossier contenant `package.json` et `vercel.json`.
- Créer le déploiement de prévisualisation dans le compte et le projet indiqués par Olivier.
- Réutiliser la connexion Vercel disponible dans l’environnement de Codex ; aucun identifiant de compte n’est inclus dans le ZIP.

### Dépôt existant du projet TOUSKI

- Lire sa structure, ses instructions et sa configuration avant toute fusion.
- Travailler sur une branche de refonte dédiée et conserver les autres modifications présentes.
- Éviter d’écraser un `package.json`, une configuration Vercel, des routes, des API ou des variables d’environnement existants sans analyse.
- Intégrer la maquette dans le framework existant si c’est le périmètre demandé ; préserver le rendu et les interactions.
- Produire d’abord une prévisualisation vérifiable. Un remplacement de la production ou une migration DNS ne fait pas partie de cette simple livraison de code ; appliquer ensuite les instructions explicites d’Olivier sur la mise en production.

Documentation officielle de configuration :
https://vercel.com/docs/project-configuration/vercel-json
https://vercel.com/docs/builds/configure-a-build

## 6. Domaines et langues

| Public | Piste de domaine | Version |
| --- | --- | --- |
| Amérique latine / hispanophone | `canadasalvaje.com` | `/es/` |
| Francophone | `canadasauvage.com` | `/fr/` |
| Anglophone | `wildcanadatrails.com` | `/en/` |

Ces domaines sont uniquement proposés : leur disponibilité n’est pas confirmée, aucun achat ni DNS n’a été effectué. Ils ne sont pas configurés dans le code comme des domaines actifs.

Une fois les domaines choisis, adapter les entrées par domaine, les liens linguistiques, les URL canoniques et les `hreflang`. Préserver le choix manuel de langue ; ne pas forcer une langue d’après l’IP.

Le gabarit `build.cjs` utilise maintenant les URL `hreflang` du projet Vercel `https://tout-pour-le-quebec.vercel.app`, via la constante `siteOrigin`. Adapter cette constante si un domaine personnalisé est connecté. Le `noindex,nofollow` reste volontaire pour la maquette ; l’indexation, le sitemap et les éventuelles redirections de l’ancien site seront à traiter séparément.

## 7. Vérifications avant livraison

1. `npm run build` et `node --check dist/app.js` passent.
2. `/`, `/fr/`, `/es/` et `/en/` chargent avec leurs textes respectifs.
3. Photos et polices sont servies localement, sans erreur de chargement.
4. À 390 px et sur grand écran : absence de débordement horizontal, texte lisible, navigation et CTA accessibles.
5. Filtre Québec : une fiche affichée ; Québec + trekking : état vide explicite ; réinitialisation : trois fiches.
6. Fiches de voyage, sélection des saisons, FAQ et navigation mobile fonctionnent.
7. Formulaire : récapitulatif conforme aux choix, notes traitées comme du texte, édition possible et aucune transmission réseau simulée.
   Vérifier aussi les six boutons de services, plusieurs activités combinées, les options avec / sans guide et les besoins d’équipement.
8. Modales : fermeture, clavier, focus et défilement corrects.
9. Fournir le lien exact de prévisualisation et signaler les contrôles réellement effectués.

## 8. Contenu commercial

Les itinéraires, durées et saisons sont illustratifs. Les tarifs, partenaires, guides, prestations incluses et conditions de vente restent à définir avec Olivier et Bobby. Ne pas inventer d’avis, de garanties, de certifications ou de prix.

Conserver les crédits photo dans le site et `CREDITS.md`. Toute connexion réelle (Olivia IA, CRM, formulaire email, réservations) fera l’objet d’une demande distincte et de paramètres concrets.

# BORÉAL Canada — code complet et reprise Codex

Mockup premium validé pour le repositionnement de TOUSKI avec Bobby : tourisme nature au Canada, trekking, montagne et grands espaces. Versions française, espagnole et anglaise.

Dépôt GitHub : https://github.com/o7digital/tout-pour-le-Quebec — branche de travail : `codex/boreal-canada`.

Projet Vercel : `olivier-steineur/tout-pour-le-quebec`. Adresse de publication : https://tout-pour-le-quebec.vercel.app.

## Démarrage rapide

Node.js 20+ et npm. Aucune dépendance à installer.

```sh
npm run dev
```

Ouvrir http://127.0.0.1:4321/ puis utiliser FR / ES / EN. Le site doit être servi par HTTP : les chemins de ressources commencent à la racine, il ne faut donc pas ouvrir directement le HTML par double-clic.

```sh
npm run build
npm run preview
```

`npm run dev` reconstruit les HTML une fois au démarrage, sans surveillance automatique. Après une modification de `content.js` ou `build.cjs`, relancer le build puis recharger le navigateur. Les modifications CSS/JS sont visibles après rechargement.

## Pour Codex

Commencer par `INSTRUCTIONS_CODEX.md` : le premier bloc contient un prompt prêt à copier. `AGENTS.md` décrit les consignes du projet.

Le ZIP contient les sources de génération, les HTML déjà générés, les styles, les interactions, toutes les photographies et les polices. Le rendu ne dépend d’aucun service d’images ou de polices externe.

## Fichiers à modifier

| Besoin | Fichier |
| --- | --- |
| Textes et traductions | `content.js` |
| Composition HTML / métadonnées | `build.cjs` |
| Style et responsive | `dist/style.css` |
| Interactions | `dist/app.js` |
| Images / polices | `dist/assets/` |
| Hébergement statique Vercel | `vercel.json` |

**Ne pas supprimer `dist/`** : cette maquette conserve aussi ses sources CSS, JS et assets dans ce dossier. Le build ne régénère que les HTML.

## Déploiement

La sortie à publier est `dist/`. Configuration Vercel incluse : preset Other, build `npm run build`, sortie `dist`. Les instructions de fusion avec le dépôt TOUSKI et d’adaptation des domaines figurent dans `INSTRUCTIONS_CODEX.md`.

Les métadonnées `hreflang` utilisent l’adresse du projet Vercel, définie par `siteOrigin` dans `build.cjs`. Adapter cette valeur si un domaine personnalisé est connecté. Le site est volontairement en `noindex,nofollow` pour sa phase de maquette.

## Périmètre

La section Services présente le trekking, l’escalade, les voyages avec guide, les voyages sans guide, la préparation de l’équipement et les voyages sur mesure. Chaque service ouvre le formulaire avec le choix correspondant présélectionné. Plusieurs activités peuvent être combinées ; l’accompagnement et les besoins de matériel figurent dans le récapitulatif et restent modifiables.

Le formulaire produit un récapitulatif dans la page ; aucun envoi, paiement ou réservation n’est activé. Les séjours sont des exemples à personnaliser. Le ZIP n’inclut aucun secret, aucun dépôt Git ni aucun rattachement technique au compte de publication d’origine.

Prévisualisation validée : https://boreal-canada-voyages.osteineur.chatgpt.site

Crédits et sources : `CREDITS.md`.

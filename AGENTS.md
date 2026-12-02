# BORÉAL Canada — consignes de reprise

Lire `INSTRUCTIONS_CODEX.md` et `README.md` avant de modifier le projet.

- Le design du mockup est validé : le conserver, sauf modification demandée par Olivier.
- Maintenir FR / ES / EN ensemble pour chaque modification de texte ou d’interface.
- Utiliser la base statique sans ajouter de framework ou de dépendance sans besoin concret.
- Contenu : `content.js` ; gabarit : `build.cjs` ; interactions : `dist/app.js` ; styles : `dist/style.css`.
- `dist/assets`, `dist/style.css` et `dist/app.js` sont des sources dans cette version. Ne pas supprimer `dist` avant le build.
- Recompiler les HTML avec `npm run build` après les modifications de contenu ou de gabarit.
- Ne pas inventer de prix, avis clients, partenaires ou prestations confirmées.
- Le formulaire est une démo locale : maintenir un message exact tant qu’aucun envoi réel n’est raccordé.
- Les pistes de domaines ne sont pas des domaines acquis ni configurés.
- Avant intégration dans un dépôt existant, examiner ses instructions et préserver les travaux déjà présents.
- Vérifier les changements de manière proportionnée et communiquer les limites réellement rencontrées.

## Livraison du dépôt

- Après les changements demandés, exécuter le build et les tests pertinents.
- Commiter uniquement les fichiers de la tâche avec un message concis, puis pousser la branche courante vers son remote configuré.
- Ne pas basculer sur une branche protégée ni la pousser sans demande explicite d’Olivier.
- Déployer avec la CLI de la plateforme configurée (Vercel pour ce projet), puis vérifier l’URL de production et les routes modifiées.
- Le commit, le push et le déploiement font partie de la livraison ; ne pas attendre une nouvelle demande.
- Signaler précisément tout blocage d’authentification Git ou hébergement, de rattachement du projet ou de choix essentiel de déploiement.
- Ouvrir les prévisualisations et les URL du site explicitement dans Firefox (`open -a Firefox <url>` sur macOS), sauf autre navigateur demandé par Olivier.

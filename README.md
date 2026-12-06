# UpdateHub

UpdateHub remplace l’ancienne interface ZENITH par une application tablette responsive qui catalogue les mises à jour officielles pour téléphones et tablettes.

## Périmètre actuel

Cette version contient un catalogue multi-marques avec repli local et flux serveur Apple, Samsung et Google, une recherche globale, des filtres, un Device Passport manuel, un historique local, un diagnostic navigateur/PWA, un moteur de compatibilité prudent, un Update Radar, un Security Center, un System Health, un inspecteur de fichiers local avec calcul SHA-256, un assistant limité aux données vérifiées, un centre d’aide et un centre de téléchargement PWA. Elle est responsive téléphone/tablette/ordinateur et conserve les profils et historiques dans le navigateur.

Les sources officielles et les données non vérifiées sont distinguées dans l’interface. L’application n’envoie pas les fichiers inspectés au serveur, n’efface jamais de composants système et ne lance pas d’installation ou de flashage automatique. Aucun APK Android ou lien App Store n’est affiché sans artefact officiel vérifié.

Le serveur ajoute des en-têtes de défense HTTP, une limitation minimale des routes `/api/` et des erreurs génériques côté client. Les notifications Web Push restent conditionnelles à la configuration de `VAPID_PUBLIC_KEY`, `VAPID_PRIVATE_KEY` et `VAPID_SUBJECT`; le stockage actuel dans `/tmp` n’est pas persistant sur Render.

## Lancer

```bash
npm install
npm run dev
```

## Construire

```bash
npm run build
```

## Vérifications locales

```bash
node --check server/index.js
node --check public/sw.js
npm audit --audit-level=high
git diff --check
```

Pour tester l’API après `npm run build && npm start`, vérifier notamment `/api/health`, `/api/feeds`, `/api/monitor/history` et `/api/push/public-key`. Les connecteurs fabricants peuvent devenir `stale` ou `error` si leurs pages changent ou sont indisponibles; UpdateHub ne transforme pas ces états en compatibilité certaine.

## Fonctions non disponibles

L’authentification et les rôles, une base distante durable, la communauté modérée, un assistant IA distant, l’identification complète d’Android, l’accès USB, la récupération système, le flashage et les applications natives Android/iOS ne sont pas simulés. Ces fonctions nécessitent respectivement un backend sécurisé, une application native ou un logiciel ordinateur et une validation supplémentaire.

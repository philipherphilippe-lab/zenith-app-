# UpdateHub

UpdateHub remplace l’ancienne interface ZENITH par une application tablette responsive qui catalogue les mises à jour officielles pour téléphones et tablettes.

## Périmètre actuel

Cette version contient un catalogue multi-marques avec repli local et flux serveur Apple, Samsung et Google, une recherche globale, des filtres, un Device Passport manuel, un historique local, un diagnostic navigateur/PWA, un moteur de compatibilité prudent, un Update Radar, un Security Center, un System Health, un inspecteur de fichiers local avec calcul SHA-256, un centre d’aide, un centre de téléchargement PWA et un laboratoire PC virtuel interactif. Elle est responsive téléphone/tablette/ordinateur et conserve les profils, notes et progression du simulateur dans le navigateur.

Les sources officielles et les données non vérifiées sont distinguées dans l’interface. L’application n’envoie pas les fichiers inspectés au serveur, n’efface jamais de composants système et ne lance pas d’installation ou de flashage automatique. Aucun APK Android ou lien App Store n’est affiché sans artefact officiel vérifié.

Le serveur ajoute des en-têtes de défense HTTP, une limitation minimale des routes `/api/` et des erreurs génériques côté client. Les notifications Web Push restent conditionnelles à la configuration de `VAPID_PUBLIC_KEY`, `VAPID_PRIVATE_KEY` et `VAPID_SUBJECT`; le stockage actuel dans `/tmp` n’est pas persistant sur Render.

Le laboratoire PC virtuel propose un démarrage/arrêt simulé, un bureau avec fenêtres, un explorateur fictif, un bloc-notes local, un clavier et une souris simulés, une fenêtre de paramètres, des notifications locales, des leçons sur les composants, un montage virtuel, des pannes fictives avec indices progressifs, des missions, des badges et une progression. Il ne lit ni ne modifie les fichiers, paramètres ou composants de l’appareil réel. Les questions rapides utilisent un mode hors ligne immédiat. Pour activer la réponse IA distante, configurer côté serveur `OPENAI_API_KEY` et, si nécessaire, `OPENAI_API_BASE` et `VIRTUAL_ASSISTANT_MODEL`; la clé n’est jamais envoyée au navigateur. Si le fournisseur est indisponible, l’API renvoie une erreur générique et le mode hors ligne reste actif.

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

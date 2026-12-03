# Déploiement UpdateHub sur Render

UpdateHub est préparée pour un déploiement Render contrôlé par GitHub Actions. La configuration de service se trouve dans `render.yaml` et utilise `npm ci && npm run build`, `npm start` et `/api/health` comme health check. Le service écoute sur `0.0.0.0` et utilise automatiquement `process.env.PORT`.

## Configuration initiale

Dans Render, créez un Web Service à partir du dépôt `philipherphilippe-lab/zenith-app-`, sur la branche `main`. Vous pouvez importer `render.yaml` comme Blueprint ou reprendre ses valeurs dans le formulaire de création. La configuration désactive l’auto-déploiement direct afin que GitHub Actions reste l’unique déclencheur de production.

Dans les paramètres du service Render, créez un Deploy Hook. Dans GitHub, créez ensuite un environnement nommé `production`, puis ajoutez le secret suivant dans **Settings → Environments → production → Environment secrets** :

```text
RENDER_DEPLOY_HOOK_URL=<URL privée du Deploy Hook Render>
```

Ne placez jamais cette URL dans le dépôt, les logs ou le code frontend.

## Flux de déploiement

Le workflow `UpdateHub CI` vérifie le build, l’audit, la syntaxe Node et les routes API. Le workflow `Deploy UpdateHub to Render` écoute la fin de `UpdateHub CI`. Il déclenche Render uniquement si la CI s’est terminée avec succès sur `main`. Le déploiement est protégé par l’environnement GitHub `production` et par une concurrence qui empêche deux déploiements de production simultanés.

Le workflow peut aussi être lancé manuellement depuis l’onglet **Actions**, mais il exige toujours le secret de l’environnement `production`.

Après le premier déploiement, vérifiez :

```bash
curl -fsS https://<service>.onrender.com/api/health
curl -fsS https://<service>.onrender.com/api/feeds
```

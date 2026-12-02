# Sécurité

## Signaler une vulnérabilité

Ne publiez pas de clé API, jeton, donnée personnelle ou preuve d’exploitation dans une issue publique. Utilisez les fonctionnalités de signalement privé de GitHub si elles sont activées, ou contactez directement les mainteneurs du dépôt.

## Bonnes pratiques

- Stockez `GEMINI_API_KEY` uniquement dans un secret local ou GitHub Actions.
- Révoquez immédiatement toute clé exposée.
- Examinez les alertes Dependabot et CodeQL avant chaque release.
- Vérifiez les journaux avant de les partager.

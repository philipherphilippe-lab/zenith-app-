# Surveillance des connecteurs UpdateHub

Le script `scripts/monitor-feeds.mjs` teste `/api/health` puis les flux Apple, Samsung et Google. Il sort avec le code `0` lorsque tous les contrôles sont sains et avec le code `1` lorsqu’un contrôle échoue. Il conserve le dernier état dans `MONITOR_STATE_FILE` et notifie seulement lors d’un passage sain → panne ou panne → rétablissement.

Chaque exécution ajoute aussi un snapshot dans `MONITOR_HISTORY_FILE`, limité aux 100 derniers contrôles. Le serveur expose ces données via `GET /api/monitor/history`, et la navigation **Surveillance** de l’interface affiche l’état courant de chaque connecteur ainsi que les transitions récentes. Le stockage par défaut est temporaire (`/tmp`) ; utilisez un chemin persistant sur un serveur dédié si l’historique doit survivre aux redémarrages.

## Lancement local

```bash
npm run monitor:feeds
```

Pour surveiller une instance distante :

```bash
UPDATEHUB_BASE_URL=https://updatehub.example.com npm run monitor:feeds
```

## Webhook

Définissez `ALERT_WEBHOOK_URL`. Le script envoie un POST JSON avec `service`, `status`, `event`, `checkedAt`, `baseUrl`, `checks` et `text`.

```bash
ALERT_WEBHOOK_URL=https://hooks.example.com/updatehub \
MONITOR_STATE_FILE=/tmp/updatehub-monitor.json \
npm run monitor:feeds
```

Le script fonctionne avec un endpoint webhook interne, Slack/Discord via leur format adapté par un relais, ou un endpoint d’alerte maison. Les secrets ne doivent pas être enregistrés dans Git.

## Email avec Resend

Le script prend en charge l’envoi email via l’API Resend sans dépendance npm supplémentaire. Définissez les trois variables suivantes :

```text
RESEND_API_KEY=<clé privée Resend>
ALERT_EMAIL_FROM=UpdateHub <alerts@example.com>
ALERT_EMAIL_TO=admin@example.com
```

Vous pouvez activer le webhook et l’email simultanément. Une panne de notification est écrite dans les logs, tandis que le code de sortie reste déterminé par l’état de l’API.

## Planification

Pour un serveur Linux, exécutez le contrôle toutes les 15 minutes avec cron :

```cron
*/15 * * * * cd /opt/updatehub && UPDATEHUB_BASE_URL=https://updatehub.example.com ALERT_WEBHOOK_URL=https://hooks.example.com/updatehub MONITOR_STATE_FILE=/var/lib/updatehub/monitor.json /usr/bin/npm run monitor:feeds >> /var/log/updatehub-monitor.log 2>&1
```

Sur un hébergeur ou un scheduler, utilisez la même commande comme job périodique. La surveillance est une détection polled : elle n’est pas un événement temps réel. Un intervalle de 15 minutes limite les alertes répétées et respecte la cadence minimale recommandée pour une tâche récurrente.

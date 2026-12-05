# Notifications push UpdateHub

UpdateHub peut notifier les utilisateurs lorsqu’un connecteur publie une nouvelle mise à jour officielle Apple, Samsung ou Google.

## Fonctionnement

1. L’utilisateur ouvre **Paramètres** et active **Alertes de disponibilité**.
2. Le navigateur demande explicitement la permission de notification.
3. Le service worker crée un abonnement Web Push avec la clé publique VAPID.
4. L’API stocke l’abonnement et le réutilise lors d’une nouvelle publication.
5. Lorsqu’un appel à `/api/feeds` détecte une nouvelle mise à jour officielle, le serveur envoie une notification avec le fabricant, la version et un lien vers le catalogue.
6. Un clic sur la notification ouvre UpdateHub sur le catalogue.

L’application reste en lecture seule : la notification ne télécharge et n’installe aucun firmware.

## Configuration locale ou Render

Copiez `.env.example` vers `.env`, puis générez une paire de clés :

```bash
npx web-push generate-vapid-keys
```

Configurez ensuite les variables suivantes dans l’environnement du serveur :

- `VAPID_PUBLIC_KEY` : clé publique à envoyer au navigateur ;
- `VAPID_PRIVATE_KEY` : clé privée, strictement secrète ;
- `VAPID_SUBJECT` : adresse `mailto:` ou URL de contact ;
- `PUSH_SUBSCRIPTIONS_FILE` : fichier de stockage des abonnements ;
- `PUSH_NOTIFICATION_STATE_FILE` : fichier des mises à jour déjà notifiées.

Sans les deux clés VAPID, l’interface reste fonctionnelle mais l’API `/api/push/public-key` indique que les notifications ne sont pas configurées.

## Routes API

- `GET /api/push/public-key` : retourne l’état de configuration et la clé publique ;
- `POST /api/push/subscribe` : enregistre un abonnement navigateur ;
- `POST /api/push/unsubscribe` : supprime un abonnement navigateur.

Les réponses d’erreur 404/410 des fournisseurs push suppriment automatiquement les abonnements expirés.

## Stockage Render

Le stockage par défaut est dans `/tmp`, donc il est volatil sur Render. Pour conserver les abonnements après un redémarrage, configurez `PUSH_SUBSCRIPTIONS_FILE` et `PUSH_NOTIFICATION_STATE_FILE` sur un stockage persistant ou remplacez ces fonctions par une base de données. Aucune clé privée ne doit être committée dans GitHub.

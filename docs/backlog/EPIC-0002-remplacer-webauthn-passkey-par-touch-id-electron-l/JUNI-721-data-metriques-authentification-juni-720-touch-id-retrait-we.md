---
id: JUNI-721
type: Tâche
epic: EPIC-0002
statut: À faire
jira: JUNI-721
créé: 2026-04-15
labels: data, observability
---

# JUNI-721 — [DATA] Métriques authentification (JUNI-720 — Touch ID / retrait WebAuthn)

## Contexte

Ticket DATA associé à l'Epic JUNI-720 (remplacement WebAuthn/Passkey par Touch ID Electron + login mot de passe web).

## Events utilisateur

| Event | Déclencheur | Propriétés | Priorité |
|----|----|----|----|
| `auth.login.password.success` | Login email/password réussi | userId, platform (web/electron) | Must |
| `auth.login.password.failed` | Échec login email/password | reason, platform | Must |
| `auth.touchid.enrolled` | 1er login Electron → creds sauvegardés en safeStorage | userId | Must |
| `auth.touchid.prompt.shown` | Prompt Touch ID affiché au démarrage Electron | userId | Should |
| `auth.touchid.success` | Touch ID validé → login auto | userId | Must |
| `auth.touchid.cancelled` | Utilisateur annule le prompt Touch ID | userId | Should |
| `auth.touchid.failed` | Touch ID refusé (mauvais doigt, 3 essais, etc.) | userId, reason | Should |
| `auth.touchid.stale_credentials` | Creds keychain périmés → purge | userId | Should |

## Métriques Prometheus (backend)

| Métrique | Type | Labels | Description |
|----|----|----|----|
| `juni_auth_login_total` | Counter | status (success/failure), method (password/touchid), platform (web/electron) | Logins par type |
| `juni_auth_login_duration_seconds` | Histogram | method | Latence login |

Les métriques Touch ID **locales** (prompt, succès, annulation) restent côté client — pas de round-trip backend.

## Logs critiques

| Niveau | Contexte | Données |
|----|----|----|
| INFO | Login réussi | userId, method, platform, correlationId |
| WARN | Login échec | userId (si dispo), reason, platform |
| INFO | Retrait WebAuthn (au déploiement) | nb credentials purgés |

## Alertes

| Condition                       | Sévérité | Action         |
|---------------------------------|----------|----------------|
| Taux échec login \> 5% sur 5min | Warning  | Slack \#alerts |

## Dashboards

- \[ \] Ajouter panel "Login par méthode" sur dashboard Auth

- \[ \] Suppression des panels WebAuthn / Passkey obsolètes

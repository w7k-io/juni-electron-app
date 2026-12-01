---
id: JUNI-348
type: Story
epic: EPIC-0001
statut: Fait
jira: JUNI-348
créé: 2026-02-16
résolu: 2026-02-17
labels: electron, juni-app
---

# JUNI-348 — Supprimer IPC notifications et migrer vers web Notification API

## Description

Supprimer le bridge IPC de notifications dans juni-electron-app et migrer vers l'API web standard `new Notification()` dans juni-app.

## Tâches

### juni-electron-app

- Supprimer `src/main/ipc/notification-handlers.js`

- Supprimer `src/main/utils/notifications.js`

- Supprimer le handler IPC `notify` du main process

- Supprimer `notify` du preload (context bridge)

### juni-app (webapp)

- Modifier `NotificationManager.ts` :

  - Supprimer la détection `window.electronAPI?.notify`

  - Supprimer `sendElectronNotification()`

  - Ajouter `sendNativeNotification()` utilisant `new Notification(title, { body })`

  - Demander la permission au chargement (`Notification.requestPermission()`)

  - Utiliser des pictos dans le titre pour l'urgence (ex: `⚠️ Erreur` au lieu de `urgency: 'critical'`)

- Mettre à jour `useNotifications.ts` si nécessaire

- Adapter les types `electron.d.ts` : supprimer `notify`

- Mettre à jour les tests

## Critères d'acceptation

- Les notifications fonctionnent identiquement en Electron et en navigateur

- Plus aucune référence à `electronAPI.notify` dans le code

- Les tests passent

## Commentaires (Jira)

### 2026-02-17 — Florian Dejean

PR \#759 créée sur juni-app + PR \#5 sur juni-electron-app

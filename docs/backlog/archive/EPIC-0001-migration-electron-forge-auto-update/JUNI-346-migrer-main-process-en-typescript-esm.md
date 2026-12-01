---
id: JUNI-346
type: Story
epic: EPIC-0001
statut: Fait
jira: JUNI-346
créé: 2026-02-16
résolu: 2026-02-17
labels: electron, typescript
---

# JUNI-346 — Migrer main process en TypeScript ESM

## Description

Moderniser le main process : passer de CommonJS JavaScript à TypeScript ESM avec une structure modulaire.

## Tâches

- Configurer TypeScript pour le main process (`tsconfig.json`)

- Migrer `main.js` → `src/main/index.ts`

- Extraire la création de fenêtre dans `src/main/window.ts`

- Extraire les IPC handlers en modules :

  - `src/main/ipc/file-handlers.ts` : openFile, saveFile, downloadFile, writeFile, readFile, deleteFile, showItemInFolder, getTempDirectory, readDirectory

  - `src/main/ipc/keychain-handlers.ts` : keychainSetPassword, keychainGetPassword, keychainDeletePassword, keychainFindCredentials

  - `src/main/ipc/misc-handlers.ts` : openExternal, openEmailClient

- Migrer `preload.js` → `src/preload/index.ts`

- Supprimer les anciens fichiers (`main.js`, `preload.js`, `src/main/ipc/notification-handlers.js`, `src/main/utils/notifications.js`)

## Critères d'acceptation

- Tout le code main process est en TypeScript

- L'app démarre et toutes les fonctionnalités IPC fonctionnent

- Les notifications IPC sont supprimées (voir JUNI-348)

- Les tests Jest sont adaptés si nécessaire

## Commentaires (Jira)

### 2026-02-17 — Florian Dejean

PR \#5 créée sur juni-electron-app

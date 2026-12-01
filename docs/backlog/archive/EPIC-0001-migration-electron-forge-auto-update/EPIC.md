---
id: EPIC-0001
type: Epic
statut: Fait
jira: JUNI-344
---

# EPIC-0001 — ⚙️ Migration Electron Forge + Auto-update

Importée de Jira **JUNI-344** (créée le 2026-02-16, terminée le 2026-02-19).

## Contexte

L'app Electron juni-electron-app utilise actuellement electron-builder pour le packaging. Maintenant que les binaires natifs ont été supprimés, rien ne bloque la migration vers Electron Forge (maintenu par l'équipe Electron officielle).

## Objectifs

1.  **Migrer electron-builder → Electron Forge** : config déclarative, support officiel

2.  **Ajouter l'auto-update** : Squirrel.Mac + GitHub Releases

3.  **Moderniser le main process** : TypeScript, ESM, modules séparés

4.  **Simplifier les notifications** : Supprimer l'IPC bridge, utiliser `new Notification()` web standard

5.  **Simplifier la CI** : Supprimer deploy-azure, afterSign no-op

## Décisions prises

- **Distribution** : Squirrel.Mac (plus de DMG)

- **Auto-update source** : GitHub Releases

- **Notifications** : Web Notification API (plus d'IPC)

- **Deploy Azure** : Supprimé (GitHub Releases suffit)

- **Scope** : Migration complète + modernisation main process (TypeScript/ESM)

## Architecture cible

``` java
src/
├── main/
│   ├── index.ts          # Entry point TypeScript ESM
│   ├── ipc/
│   │   ├── file-handlers.ts
│   │   ├── keychain-handlers.ts
│   │   └── misc-handlers.ts
│   ├── updater.ts        # Auto-update Squirrel + GitHub
│   └── window.ts         # BrowserWindow
└── preload/
    └── index.ts          # Context bridge TypeScript
```

## Impact

- **juni-electron-app** : Refonte build system + code main process

- **juni-app** : Supprimer le bridge IPC notifications, utiliser web Notification API

<!-- STORIES:START -->
| ID | Type | Titre | Statut |
|----|------|-------|--------|
| JUNI-345 | Story | Setup Electron Forge et forge.config.js | Fait |
| JUNI-346 | Story | Migrer main process en TypeScript ESM | Fait |
| JUNI-347 | Story | Implémenter l'auto-update Squirrel + GitHub Releases | Fait |
| JUNI-348 | Story | Supprimer IPC notifications et migrer vers web Notification API | Fait |
| JUNI-349 | Story | Adapter CI/CD GitHub Actions pour Electron Forge | Fait |
| JUNI-350 | Tâche | Mettre à jour CLAUDE.md et documentation | Fait |
<!-- STORIES:END -->

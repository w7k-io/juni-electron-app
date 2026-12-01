---
id: JUNI-350
type: Tâche
epic: EPIC-0001
statut: Fait
jira: JUNI-350
créé: 2026-02-16
résolu: 2026-02-17
labels: documentation, electron
---

# JUNI-350 — Mettre à jour CLAUDE.md et documentation

## Description

Mettre à jour toute la documentation pour refléter la migration vers Electron Forge.

## Tâches

- Mettre à jour `juni-electron-app/CLAUDE.md` :

  - Stack : electron-builder → Electron Forge

  - Commandes : `npm run make`, `npm run publish`

  - Architecture : nouvelle structure src/main, src/preload

  - Build : Squirrel.Mac (plus de DMG)

  - Auto-update : documenté

  - CI/CD : workflows mis à jour

- Mettre à jour `juni-electron-app/README.md`

- Mettre à jour le CLAUDE.md racine workspace si nécessaire

## Critères d'acceptation

- La documentation reflète fidèlement le nouvel état du projet

- Les commandes documentées fonctionnent

## Commentaires (Jira)

### 2026-02-17 — Florian Dejean

PR \#5 créée sur juni-electron-app

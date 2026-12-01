---
id: JUNI-349
type: Story
epic: EPIC-0001
statut: Fait
jira: JUNI-349
créé: 2026-02-16
résolu: 2026-02-17
labels: ci-cd, electron
---

# JUNI-349 — Adapter CI/CD GitHub Actions pour Electron Forge

## Description

Adapter les workflows GitHub Actions pour utiliser Electron Forge au lieu d'electron-builder, et supprimer les workflows obsolètes.

## Tâches

### Workflows à adapter

- `electron-build.yml` : remplacer `yarn build:universal` par `npm run make` (Forge)

- `electron-pipeline.yml` : adapter les outputs (plus de DMG, maintenant ZIP)

- `release-github.yml` : adapter pour publier le ZIP au lieu du DMG, ou utiliser `npm run publish` de Forge directement

- `test-e2e-macos.yml` : adapter les tests E2E (plus de DMG à monter, extraire le .app depuis le ZIP)

- `test-components.yml` : vérifier compatibilité

### Workflows à supprimer

- `deploy-azure.yml` : plus nécessaire (distribution via GitHub Releases)

### Workflows à potentiellement simplifier

- `promote-release.yml` : adapter la promotion beta → stable (plus de DMG, plus d'Azure)

### Makefile

- Adapter les targets `build`, `prepare-test` (plus de DMG)

## Critères d'acceptation

- La pipeline complète fonctionne : build → tests → pre-release

- Le signing et la notarization fonctionnent en CI

- Plus de référence à deploy-azure

- Les tests E2E passent avec le nouveau format de distribution

## Commentaires (Jira)

### 2026-02-17 — Florian Dejean

PR \#5 créée sur juni-electron-app

---
id: JUNI-345
type: Story
epic: EPIC-0001
statut: Fait
jira: JUNI-345
créé: 2026-02-16
résolu: 2026-02-17
labels: electron
---

# JUNI-345 — Setup Electron Forge et forge.config.js

## Description

Remplacer electron-builder par Electron Forge comme build system.

## Tâches

- Installer les dépendances Forge (`@electron-forge/cli`, `@electron-forge/maker-zip`, `@electron-forge/maker-dmg`, `@electron-forge/publisher-github`)

- Créer `forge.config.js` avec la config :

  - Maker : ZIP pour Squirrel.Mac

  - Publisher : GitHub Releases

  - Signing : `osxSign` (certificat Apple)

  - Notarization : `osxNotarize` (Apple ID + Team ID)

  - Packager config : appId, icon, entitlements, hardened runtime

- Supprimer la section `build` de `package.json` (config electron-builder)

- Supprimer `electron-builder` des devDependencies

- Supprimer `.github/scripts/after-sign.js` (no-op)

- Mettre à jour les scripts npm : `start`, `make`, `publish`

## Critères d'acceptation

- `npm start` lance l'app via Forge

- `npm run make` produit un .zip signé et notarisé

- `npm run publish` publie sur GitHub Releases

- Aucune référence à electron-builder dans le projet

## Commentaires (Jira)

### 2026-02-17 — Florian Dejean

PR \#5 créée sur juni-electron-app

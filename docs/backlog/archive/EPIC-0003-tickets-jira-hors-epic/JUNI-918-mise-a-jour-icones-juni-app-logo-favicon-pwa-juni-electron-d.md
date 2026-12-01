---
id: JUNI-918
type: Tâche
epic: EPIC-0003
statut: Fait
jira: JUNI-918
créé: 2026-05-21
résolu: 2026-05-21
labels: branding, design, icons
---

# JUNI-918 — Mise à jour icones — juni-app (logo, favicon, PWA) + juni-electron (dock, splash)

## Contexte

Florian a fourni 3 SVG mis à jour dans `~/Desktop/icons/` :

- `full.svg` (1721×452) — logo plein "K kagron"

- `K.svg` (311×351, transparent) — K doré seul

- `Group 11.svg` (560×560, fond dégradé) — app icon carrée

## Périmètre

### juni-app

- `src/main/ui/src/shared/assets/juni-full.svg` ← `full.svg`

- `src/main/ui/src/shared/assets/juni-icon.svg` ← `K.svg`

- `src/main/ui/public/favicon.svg` ← `K.svg`

- PNG régénérés depuis `Group 11.svg` : icon-192, icon-512, icon-maskable-512, favicon-16, favicon-32, favicon.ico

### juni-electron-app

- `build/icon.svg` ← `Group 11.svg`

- `build/icon.png` (1024×1024) régénéré

- `build/icon.icns` régénéré (toutes tailles via iconutil)

- `src/splash.html` : SVG inline remplacé

## Outils

`rsvg-convert`, `sips`, `iconutil`, `magick` — tous installés.

## Test plan

- \[ \] Frontend dev : page de login affiche le nouveau logo

- \[ \] Tab browser : favicon mis à jour

- \[ \] Electron : dock affiche le nouveau bundle K + écran d'accueil splash mis à jour

- \[ \] PWA install : icone home screen mise à jour

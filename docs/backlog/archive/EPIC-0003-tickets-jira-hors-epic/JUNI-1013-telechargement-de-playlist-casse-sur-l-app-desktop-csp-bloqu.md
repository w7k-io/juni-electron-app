---
id: JUNI-1013
type: Bug
epic: EPIC-0003
statut: Fait
jira: JUNI-1013
créé: 2026-06-13
résolu: 2026-06-13
labels: bug, csp, electron, playlist, prod
---

# JUNI-1013 — Téléchargement de playlist cassé sur l'app desktop (CSP bloque download.kagron.app)

## Symptôme

Sur l'app desktop Electron (macOS), le bouton "Télécharger la vidéo" d'une playlist échoue avec `Failed to fetch`. Le partage de lien fonctionne. Impacte plusieurs coachs.

## Root cause

L'app Electron (`juni-electron-app/src/main/window.ts`) impose son propre CSP via `onHeadersReceived`. Le `connect-src` ne listait pas `https://download.kagron.app`, le host qui sert le MP4 fusionné de la playlist (`SERVICE_URL` du video-service). Le `fetch()` du download coach (`PlaylistsLayout.tsx`) est donc bloqué par le navigateur Electron → remonte en `Failed to fetch`.

Le partage marche car c'est une navigation native vers Azure Blob (`*.blob.core.windows.net`, déjà dans le CSP), pas un `fetch`. Le CSP backend web (`ResponseHeadersFilter.java`) autorisait déjà `download.kagron.app` — seul le CSP Electron avait dérivé.

Erreur navigateur observée :

    Refused to connect to 'https://download.kagron.app/download/.../merged?token=...'
    because it violates the CSP directive: "connect-src 'self' http://localhost:8080
    https://kagron.app https://juni.w7k.app https://*.blob.core.windows.net
    https://juniproductionsa.blob.core.windows.net http://127.0.0.1:10000 https://media.kagron.app"

## Fix

`window.ts` : CSP extrait dans une constante exportée `CONTENT_SECURITY_POLICY` + ajout de `https://download.kagron.app` à `connect-src` et `default-src`. Sentinelle de test `window.test.ts` (anti-drift CSP Electron ↔ backend, DO NOT DISABLE).

## Contournement

Télécharger depuis kagron.app dans un navigateur (le CSP backend autorise déjà download.kagron.app), ou utiliser le lien de partage.

## Livraison

Release app desktop (build/sign/notarize + GitHub Release + auto-update toutes les 4h).

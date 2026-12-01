---
id: EPIC-0002
type: Epic
statut: À faire
jira: JUNI-720
---

# EPIC-0002 — ⚙️ Remplacer WebAuthn/Passkey par Touch ID Electron + login mot de passe sur web

Importée de Jira **JUNI-720** (créée le 2026-04-15, terminée le 2026-04-15).

## Contexte

Le système actuel d'authentification biométrique de juni-app utilise **WebAuthn/Passkey** (~1325 LOC : backend Java + frontend + migration DB) et pose de gros problèmes de fiabilité/UX.

L'app backoffice Kagron (`kagron-backoffice`) utilise une approche beaucoup plus simple pour Electron macOS : `systemPreferences.promptTouchID` + `safeStorage` pour chiffrer les credentials localement. **~160 LOC, zéro backend, zéro migration DB**. Ça marche parfaitement.

## Décision

1.  **Web (PWA, navigateur)** : retirer complètement WebAuthn/Passkey. Login classique email+mot de passe, point.

2.  **Electron macOS** : implémenter Touch ID identique au backoffice (safeStorage + `systemPreferences.promptTouchID` via IPC).

## Bénéfices attendus

- Suppression de ~1300 LOC (backend + frontend)

- Suppression des entités `WebAuthnChallengeEntity`, `PasskeyAuthProviderEntity`, tables associées

- Plus de contraintes RP ID / origin / HTTPS WebAuthn

- Fonctionne offline pour Electron (la 1re connexion écrite en safeStorage suffit)

- Moins de bugs / corner cases

- UX cohérente avec le reste de l'écosystème Kagron

## Stories

- Story 1 : Retirer WebAuthn/Passkey côté backend (service, API, entités, migration DB de retrait)

- Story 2 : Retirer Passkey côté frontend web (hooks, composants, modales, service, DTOs)

- Story 3 : Ajouter handlers Touch ID + keychain dans juni-electron-app (copier backoffice)

- Story 4 : Login screen Electron avec auto-prompt Touch ID + fallback email/password

- Story 5 : Migration des utilisateurs existants (purge gracieuse des credentials WebAuthn)

- Story 6 : Documentation (CLAUDE.md, DAT) + What's New utilisateur

## Références

- Code à copier : `kagron-backoffice/electron/ipc.ts` + `src/app/LoginScreen.tsx`

- Handlers keychain déjà présents dans `juni-electron-app/src/main/ipc/keychain-handlers.ts` — il manque juste Touch ID

- Code à supprimer :

<!-- -->

- Backend : `net.wistiteek.juni.auth.service.WebAuthnService` (516 LOC), `WebAuthnApi` (381), entités + repository + config + properties

<!-- -->

- Frontend : `usePasskey.ts` (267), `usePasskeyRegistration.ts` (161), `PasskeyRegistrationModal`, `passkey.service.ts`, composants liés

<!-- -->

- DB : nouvelle migration pour drop des tables `webauthn_challenges` et credentials passkey

## Nécessite

- PDR (Céline) : décision de retrait de WebAuthn

- ADR (Olivier) : Touch ID Electron vs WebAuthn

- Ticket DATA (Simon) : métriques auth biométrique

<!-- STORIES:START -->
| ID | Type | Titre | Statut |
|----|------|-------|--------|
| JUNI-721 | Tâche | [DATA] Métriques authentification (JUNI-720 — Touch ID / retrait WebAuthn) | À faire |
| JUNI-722 | Tâche | [QA] Validation retrait WebAuthn + Touch ID Electron (JUNI-720) | À faire |
<!-- STORIES:END -->

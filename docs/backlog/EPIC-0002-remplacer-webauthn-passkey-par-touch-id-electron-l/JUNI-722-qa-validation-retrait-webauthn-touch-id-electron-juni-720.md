---
id: JUNI-722
type: Tâche
epic: EPIC-0002
statut: À faire
jira: JUNI-722
créé: 2026-04-15
labels: qa
---

# JUNI-722 — [QA] Validation retrait WebAuthn + Touch ID Electron (JUNI-720)

## Contexte

Ticket QA associé à l'Epic JUNI-720. À compléter par Céline (règles métier), Olivier (architecture), Émilie (UX) avant assignation à Amine.

## Règles métier à valider (Céline — à compléter)

### R1 — Login web

**Given** un utilisateur sur le PWA (navigateur, Electron sur Linux/Windows)

**When** il s'authentifie

**Then** uniquement email + mot de passe sont proposés (pas de Passkey, pas de Touch ID)

### R2 — Login Electron macOS premier usage

**Given** un utilisateur sur Electron macOS jamais connecté sur cette machine

**When** il lance l'app

**Then** écran login email + mot de passe standard

### R3 — Login Electron macOS récurrent

**Given** un utilisateur déjà connecté une fois sur cette machine Electron

**When** il relance l'app

**Then** Touch ID est proposé automatiquement au démarrage ; bouton « Login with Touch ID » visible ; fallback email+password reste possible

### R4 — Credentials périmés

**Given** un utilisateur dont le mot de passe a changé côté backend

**When** il valide Touch ID localement mais le login backend échoue

**Then** les credentials keychain sont purgés et le formulaire email/password s'affiche avec message d'erreur

### R5 — Purge des credentials WebAuthn existants

**Given** un utilisateur avec des credentials Passkey stockés en base

**When** la migration de retrait est appliquée

**Then** les tables `webauthn_challenges` et les credentials Passkey sont supprimés ; l'utilisateur peut continuer à se connecter via email+password

### R6 — Plateformes non macOS

**Given** un Electron sur Linux/Windows (pas de Touch ID natif)

**When** l'utilisateur ouvre l'app

**Then** écran login email+password classique, aucune proposition Touch ID

## Tests E2E Playwright (obligatoires)

- \[ \] `auth/touchid-enroll.spec.ts` — 1er login Electron macOS → creds sauvegardés

- \[ \] `auth/touchid-login.spec.ts` — Relance Electron macOS → auto-prompt Touch ID

- \[ \] `auth/touchid-stale-credentials.spec.ts` — Creds périmés → purge + fallback

- \[ \] `auth/password-only-web.spec.ts` — PWA → pas de Touch ID / Passkey dans l'UI

- \[ \] Régression : tous les tests Passkey existants supprimés

## Tests d'architecture (Olivier — à compléter)

- \[ \] ArchUnit : plus aucune dépendance vers `net.wistiteek.juni.auth.service.WebAuthnService` et classes associées

- \[ \] ArchUnit : `TouchIdHandler` (si ajouté) n'est présent que dans juni-electron-app

- \[ \] Aucune migration Flyway qui DROP des tables sans backup (politique gracieuse)

## Tests UX (Émilie — à compléter)

- \[ \] Bouton « Login with Touch ID » ≥ 44px (WCAG)

- \[ \] Auto-prompt Touch ID ne dure pas plus de 300ms après lancement

- \[ \] Message d'erreur clair si Touch ID annulé

- \[ \] Screens Electron cohérents avec kagron-backoffice

## Checklist

- \[ \] Règles métier complètes (Céline)

- \[ \] Tests archi complets (Olivier)

- \[ \] Tests UX complets (Émilie)

- \[ \] Assignation Amine (QA)

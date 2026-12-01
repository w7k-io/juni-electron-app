---
id: JUNI-347
type: Story
epic: EPIC-0001
statut: Fait
jira: JUNI-347
créé: 2026-02-16
résolu: 2026-02-17
labels: auto-update, electron
---

# JUNI-347 — Implémenter l'auto-update Squirrel + GitHub Releases

## Description

Ajouter l'auto-update à l'app Electron via Squirrel.Mac et GitHub Releases.

## Tâches

- Créer `src/main/updater.ts` :

  - Intégrer `@electron-forge/plugin-auto-update` ou `electron-updater`

  - Configurer le feed URL vers GitHub Releases (w7k-io/juni-electron-app)

  - Vérifier les mises à jour au démarrage + toutes les X heures

  - Notifier l'utilisateur quand une update est disponible (via web Notification)

  - Gérer les événements Squirrel (install, update, uninstall)

- Gérer le premier lancement Squirrel (install shortcuts, etc.)

- Ajouter un handler IPC `check-for-updates` pour permettre à la webapp de déclencher manuellement

## Critères d'acceptation

- L'app vérifie les updates au démarrage

- Quand une update est dispo, l'utilisateur est notifié

- L'update se télécharge et s'installe en arrière-plan

- Au prochain redémarrage, la nouvelle version est active

## Commentaires (Jira)

### 2026-02-17 — Florian Dejean

PR \#5 créée sur juni-electron-app

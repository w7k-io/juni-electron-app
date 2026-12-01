#!/usr/bin/env node
// gen-board.mjs — regenerate the local backlog board from story frontmatters.
// Part of the `local-project-mode` skill. No dependencies (Node ESM).
//
// Usage: node scripts/gen-board.mjs            (run from project root)
//        node scripts/gen-board.mjs <backlogDir>
//
// Source of truth = each story file's frontmatter `statut`. This script only
// rewrites the GENERATED regions; hand-written text around the markers is kept.

import { readdir, readFile, writeFile, stat } from 'node:fs/promises';
import { join } from 'node:path';

// ⚠️ Cette liste n'était pas utilisée : 21 fiches portaient « Terminé », que rien ne
// rejetait et que `DONE` ne reconnaissait pas — le board affichait « EPIC-0006 · Terminé ·
// 0/3 ». Un statut inconnu fait désormais échouer la génération (cf `assertKnown`).
const STATUSES = ['À faire', 'En cours', 'Bloqué', 'Fait', 'Abandonné'];
const DONE = 'Fait';
// Une story abandonnée ne compte ni au numérateur ni au dénominateur : elle laisserait
// sinon son epic à « 5/6 » à vie, et un reste-à-faire qui ne bouge jamais finit ignoré.
const DROPPED = 'Abandonné';
const backlogDir = process.argv[2] ?? join(process.cwd(), 'docs', 'backlog');

function parseFrontmatter(text) {
  const m = text.match(/^---\n([\s\S]*?)\n---/);
  const fm = {};
  if (m) {
    for (const line of m[1].split('\n')) {
      const i = line.indexOf(':');
      if (i === -1) continue;
      fm[line.slice(0, i).trim()] = line.slice(i + 1).trim();
    }
  }
  return fm;
}

/**
 * Rejette un statut inconnu, en nommant le fichier fautif.
 *
 * C'est le garde-fou qui manquait : une faute de frappe ou un synonyme (« Terminé »)
 * passait sans bruit et faussait l'avancement de toutes les epics concernées.
 */
function assertKnown(statut, where) {
  if (!STATUSES.includes(statut)) {
    throw new Error(
      `Statut inconnu « ${statut} » dans ${where}. Attendu : ${STATUSES.join(' · ')}.`,
    );
  }
  return statut;
}

/**
 * Le statut d'une epic se déduit de ses stories, il ne se saisit pas.
 *
 * Écrit à la main, il dérivait aussi : EPIC-0004 affichait « À faire » avec ses 4 stories
 * faites. Une seule source de vérité — le frontmatter des stories — et tout le reste s'en
 * déduit.
 */
function epicStatus(stories) {
  const live = stories.filter((s) => s.statut !== DROPPED);
  if (live.length === 0) return DONE;
  if (live.every((s) => s.statut === DONE)) return DONE;
  if (live.some((s) => s.statut === 'En cours')) return 'En cours';
  if (live.some((s) => s.statut === 'Bloqué')) return 'Bloqué';
  return 'À faire';
}

function title(text, fallback) {
  const m = text.match(/^#\s+(.+)$/m);
  return m ? m[1].trim() : fallback;
}

/** Réécrit le `statut:` du frontmatter — et lui seul, jamais une occurrence du corps. */
function withStatus(text, statut) {
  return text.replace(/^(---\n[\s\S]*?)^statut:.*$/m, `$1statut: ${statut}`);
}

function replaceRegion(content, tag, body) {
  const start = `<!-- ${tag}:START -->`;
  const end = `<!-- ${tag}:END -->`;
  const block = `${start}\n${body}\n${end}`;
  const re = new RegExp(`${start}[\\s\\S]*?${end}`);
  if (re.test(content)) return content.replace(re, block);
  return `${content.trimEnd()}\n\n${block}\n`;
}

async function isDir(p) {
  try { return (await stat(p)).isDirectory(); } catch { return false; }
}

async function main() {
  if (!(await isDir(backlogDir))) {
    console.error(`No backlog dir at ${backlogDir}`);
    process.exit(1);
  }
  const entries = await readdir(backlogDir);
  const epicDirs = entries.filter((e) => /^EPIC-\d+/.test(e)).sort();

  const epics = [];
  const focus = []; // stories "En cours"

  for (const dir of epicDirs) {
    const epicPath = join(backlogDir, dir);
    if (!(await isDir(epicPath))) continue;
    const files = (await readdir(epicPath)).filter((f) => f.endsWith('.md'));

    let epicMeta = { id: dir, statut: 'À faire', title: dir };
    const epicMdPath = join(epicPath, 'EPIC.md');
    let epicMd = null;
    if (files.includes('EPIC.md')) {
      epicMd = await readFile(epicMdPath, 'utf8');
      const fm = parseFrontmatter(epicMd);
      epicMeta = { id: fm.id ?? dir, statut: fm.statut ?? 'À faire', title: title(epicMd, dir) };
    }

    const stories = [];
    for (const f of files) {
      if (f === 'EPIC.md') continue;
      const txt = await readFile(join(epicPath, f), 'utf8');
      const fm = parseFrontmatter(txt);
      const s = {
        id: fm.id ?? f.replace(/\.md$/, ''),
        type: fm.type ?? 'Story',
        statut: assertKnown(fm.statut ?? 'À faire', `${dir}/${f}`),
        title: title(txt, f),
        file: `${dir}/${f}`,
      };
      stories.push(s);
      if (s.statut === 'En cours') focus.push({ ...s, epic: epicMeta.id });
    }
    stories.sort((a, b) => a.id.localeCompare(b.id, undefined, { numeric: true }));

    const counted = stories.filter((s) => s.statut !== DROPPED);
    const done = counted.filter((s) => s.statut === DONE).length;
    epicMeta.statut = epicStatus(stories);
    epics.push({ ...epicMeta, dir, total: counted.length, done, stories });

    // Rewrite the stories table inside EPIC.md
    if (epicMd != null) {
      const rows = stories.length
        ? stories.map((s) => `| ${s.id} | ${s.type} | ${s.title.replace(/^#?\s*[\w-]+\s*—\s*/, '')} | ${s.statut} |`).join('\n')
        : '| _(aucune story)_ | | | |';
      const tableBody = `| ID | Type | Titre | Statut |\n|----|------|-------|--------|\n${rows}`;
      const updated = withStatus(replaceRegion(epicMd, 'STORIES', tableBody), epicMeta.statut);
      await writeFile(epicMdPath, updated);
    }
  }

  // Rewrite README board
  const readmePath = join(backlogDir, 'README.md');
  let readme = '';
  try { readme = await readFile(readmePath, 'utf8'); } catch { readme = '# Backlog\n'; }

  const focusBody = focus.length
    ? focus.map((s) => `- \`${s.id}\` · ${s.title.replace(/^#?\s*[\w-]+\s*—\s*/, '')} → ${s.epic}`).join('\n')
    : '_(aucune story en cours)_';

  const epicRows = epics.length
    ? epics.map((e) => `| ${e.id} | ${e.title.replace(/^#?\s*[\w-]+\s*—\s*/, '')} | ${e.statut} | ${e.done}/${e.total} |`).join('\n')
    : '| _(aucune epic)_ | | | |';
  const epicTable = `| Epic | Titre | Statut | Avancement |\n|------|-------|--------|------------|\n${epicRows}`;

  const board = `## 🎯 Focus — stories en cours\n${focusBody}\n\n## Epics\n${epicTable}`;
  await writeFile(readmePath, replaceRegion(readme, 'BOARD', board));

  console.log(`Board regenerated: ${epics.length} epic(s), ${focus.length} story(ies) en cours.`);
}

main().catch((e) => { console.error(e); process.exit(1); });

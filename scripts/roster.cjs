#!/usr/bin/env node
// BITUME — extraction automatique du roster depuis le vrai moteur (jeu/jeu.js + jeu/clans/*.js, chargés comme dans les tests).
// Écrit docs/ROSTER_V14C.md, docs/roster.csv et docs/roster.json. Usage : node scripts/roster.cjs
'use strict'
const fs = require('fs'), path = require('path'), { execSync } = require('child_process')
const { charger } = require('../tests/moteur.cjs')
const { B } = charger(), DOCS = path.join(__dirname, '..', 'docs')
const RARETES = ['Commune', 'Rare', 'Épique', 'Légendaire', 'Mythique']
const fr = v => Array.isArray(v) ? v[0] : v
let commit = '?'; try { commit = execSync('git rev-parse --short HEAD', { cwd: __dirname }).toString().trim() } catch {}

const roster = B.CARDS.map(c => ({
  id: c.i, nom: c.n, clan: B.CLANS[c.c].fr, rarete: RARETES[B.rarity(c.i)], etoilesMax: c.myth ? 5 : c.maxLvl,
  signature: fr(c.sig) || B.sigText(c.i) || '', pouvoir: fr(c.t) || '', anime: B.PERSO14[c.i] ? B.PERSO14[c.i].sig : ''
}))
const clans = [...new Set(roster.map(r => r.clan))].map(clan => {
  const l = roster.filter(r => r.clan === clan); return { clan, personnages: l.length, animes: l.filter(r => r.anime).length }
})
const stats = { commit, personnages: roster.length, animes: roster.filter(r => r.anime).length,
  raretes: Object.fromEntries(RARETES.map(r => [r, roster.filter(x => x.rarete === r).length])), clans }

fs.writeFileSync(path.join(DOCS, 'roster.json'), JSON.stringify({ stats, roster }, null, 1) + '\n')
const csv = v => /[",;\n]/.test(String(v)) ? `"${String(v).replace(/"/g, '""')}"` : v
fs.writeFileSync(path.join(DOCS, 'roster.csv'), '﻿' + ['id;nom;clan;rarete;etoiles_max;signature;pouvoir;anime',
  ...roster.map(r => [r.id, r.nom, r.clan, r.rarete, r.etoilesMax, r.signature, r.pouvoir, r.anime ? 'oui' : 'non'].map(csv).join(';'))].join('\n') + '\n')
const md = [`# BITUME — Roster V14c (extrait automatiquement du moteur)`, '',
  `> Généré par \`node scripts/roster.cjs\` au commit \`${commit}\`. **Ne pas modifier à la main** : relancer le script.`,
  `> HYE DELTA est une forme Mythique de HYE (même identifiant 0) : il n'est pas compté comme un personnage de plus.`, '',
  `**${stats.personnages} personnages · ${stats.animes} animés · ${stats.personnages - stats.animes} restants**`, '',
  '| Clan | Personnages | Animés | Restants |', '|---|---:|---:|---:|',
  ...clans.map(c => `| ${c.clan} | ${c.personnages} | ${c.animes} | ${c.personnages - c.animes} |`), '',
  '| Rareté | Nombre |', '|---|---:|', ...Object.entries(stats.raretes).map(([r, n]) => `| ${r} | ${n} |`), '',
  '| Id | Nom | Clan | Rareté | ★ max | Signature | Pouvoir | Animé |', '|---:|---|---|---|---:|---|---|---|',
  ...roster.map(r => `| ${r.id} | ${r.nom} | ${r.clan} | ${r.rarete} | ${r.etoilesMax} | ${r.signature} | ${r.pouvoir} | ${r.anime ? '✅ `' + r.anime + '`' : '—'} |`), ''].join('\n')
fs.writeFileSync(path.join(DOCS, 'ROSTER_V14C.md'), md)
console.log(JSON.stringify(stats))

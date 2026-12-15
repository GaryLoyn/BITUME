#!/usr/bin/env node
// BITUME — découpe les planches d'illustrations (jeu/*.webp) en une image par carte (jeu/cartes/<planche>-<x>-<y>.webp).
// Le jeu ne télécharge plus une planche entière (600 à 900 Ko) pour afficher une seule carte.
// Mêmes pixels que la case de la planche, réencodés en WebP qualité 95 ; les planches originales restent dans le dépôt.
// Usage (ffmpeg requis) : node scripts/decouper-planches.cjs [--verifier]   (--verifier : SSIM de chaque carte, échec sous 0,99)
'use strict'
const fs = require('fs'), path = require('path'), { execFileSync, spawnSync } = require('child_process')
const JEU = path.join(__dirname, '..', 'jeu'), OUT = path.join(JEU, 'cartes'), VERIF = process.argv.includes('--verifier')
// planche : [colonnes, lignes] — mêmes grilles que skin(), skin7() et mythArt() dans jeu.js
const PLANCHES = {
  atlas: [4, 4], tri: [3, 1], evolutions_volt: [3, 3], evolutions_braise: [3, 4], evolutions_minuit: [3, 4], evolutions_acide: [3, 4],
  atlas_v7: [4, 4], evo_chrome: [3, 4], evo_spectre: [3, 4], evo_beton: [3, 4], evo_venin: [3, 4],
  atlas_v9: [4, 4], evo10b_2: [4, 4], evo10b_3: [4, 4], evo10b_4: [4, 2], atlas_mythiques: [4, 2]
}
const taille = f => execFileSync('ffprobe', ['-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=width,height', '-of', 'csv=p=0', f]).toString().trim().split(',').map(Number)
fs.mkdirSync(OUT, { recursive: true })
let n = 0, ko = 0, pire = 1
for (const [nom, [cols, rows]] of Object.entries(PLANCHES)) {
  const src = path.join(JEU, nom + '.webp'), [W, H] = taille(src)
  for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
    const x0 = Math.round(x * W / cols), x1 = Math.round((x + 1) * W / cols), y0 = Math.round(y * H / rows), y1 = Math.round((y + 1) * H / rows)
    const crop = `crop=${x1 - x0}:${y1 - y0}:${x0}:${y0}`, dst = path.join(OUT, `${nom}-${x}-${y}.webp`)
    execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', src, '-vf', crop, '-c:v', 'libwebp', '-quality', '95', '-compression_level', '6', dst])
    n++; ko += fs.statSync(dst).size / 1024
    if (VERIF) {
      const out = spawnSync('ffmpeg', ['-i', dst, '-i', src, '-lavfi', `[1]${crop}[r];[0][r]ssim`, '-f', 'null', '-'], { encoding: 'utf8' }).stderr // ffmpeg écrit le SSIM sur stderr
      const s = +(/All:([\d.]+)/.exec(out) || [])[1]; pire = Math.min(pire, s)
      if (!(s >= 0.99)) { console.error(`SSIM trop bas pour ${nom}-${x}-${y} : ${s}`); process.exitCode = 1 }
    }
  }
}
// Copies réduites pour le menu sur téléphone (l'original reste utilisé partout ailleurs : Album, Collection, PC)
execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', path.join(JEU, 'hye5081.webp'), '-vf', 'scale=800:-1:flags=lanczos', '-c:v', 'libwebp', '-quality', '90', '-compression_level', '6', path.join(JEU, 'hye5081-m.webp')])
console.log(`${n} cartes, ${Math.round(ko)} Ko au total${VERIF ? `, SSIM minimal ${pire.toFixed(4)}` : ''}`)

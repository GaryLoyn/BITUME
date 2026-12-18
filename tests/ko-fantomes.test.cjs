// BITUME — K.-O. fantômes : tests de non-régression préparés AVANT correction (enquête P2, règles arbitrées par le créateur).
// Règle : une manche se termine quand tous ses effets sont résolus ; un K.-O. ne devient définitif qu'à cet instant.
// Les tests marqués « todo » décrivent le comportement attendu après la correction validée : ils échouent aujourd'hui sans faire échouer la suite.
// Duels complets du vrai moteur (VM), choix des deux camps imposés, fin naturelle du duel. Aucune règle ni valeur de carte n'est modifiée.
'use strict'
const test = require('node:test'), assert = require('node:assert/strict')
const { charger, attendre } = require('./moteur.cjs')
const nav = require('./navigateur-outils.cjs')
nav.installer(test)
const A_FAIRE = 'correction en attente de validation du plan par le créateur'

async function jouer({ mode = 'solo', me, op, lvl = 9, first, script, run = null }) {
  const { B } = charger({ seed: 7 }), { S } = B
  const choix = (p, s) => { const c = p.hand.find(c => c.i === s[0] && !c.used), rage = !!s[2] && p.volts >= s[1] + B.rageCost(); return { c, v: Math.min(s[1], p.volts - (rage ? B.rageCost() : 0)), rage } }
  B.imposerIA(self => choix(self, script[S.round - 1][1]))
  if (mode === 'draft') B.progress().draft = { team: me.slice(), w: 0, l: 0, closed: false }
  if (mode === 'survie') { B.run = { ...run }; B.survival() } else B.start(null, false, mode)
  S.me = B.newPlayer(me, lvl); S.op = B.newPlayer(op, lvl); S.op.hand.forEach(c => { c.cpu = true }); if (mode === 'survie') S.me.hp = B.run.hp
  S.first = first
  while (S.phase !== 'end') {
    await attendre(() => S.phase === 'myPick' || S.phase === 'end'); if (S.phase === 'end') break
    S.sel = choix(S.me, script[S.round - 1][0]); B.fight()
    await attendre(() => S.phase === 'done' || S.phase === 'end'); if (S.phase === 'done') B.endRound()
  }
  await attendre(() => S.ov && S.ov.type === 'end')
  return { res: S.ov.res, pv: [S.me.hp, S.op.hp], ko: id => B.save.v11.stats[id]?.ko ?? 0, mission: B.progress().ko, run: B.run }
}
// Déroulés reproduits pendant l'enquête (main, ordre, mises) : [moi [carte, mise, rage], adversaire [carte, mise, rage]] par manche
const RAJAH = 5, TORO = 27, PISTON = 25
const POLKA_M4 = { me: [5, 27, 25, 26], op: [21, 19, 14, 24], first: 'op', script: [[[26, 0], [24, 0]], [[27, 4], [19, 4]], [[25, 1], [14, 2]], [[5, 3], [21, 1]]] }
const POLKA_M3 = { me: [5, 27, 25, 26], op: [21, 19, 14, 24], first: 'op', script: [[[5, 0], [19, 2]], [[27, 4], [14, 1, 1]], [[25, 3], [21, 2]], [[26, 1], [24, 3]]] }
const ZENA_M4 = { me: [27, 25, 26, 24], op: [13, 17, 19, 14], first: 'me', script: [[[24, 0], [19, 2]], [[26, 4], [17, 1]], [[25, 3], [13, 4, 1]], [[27, 2, 1], [14, 0]]] }
const KO_RAJAH = { me: [5, 27, 25, 26], op: [21, 19, 14, 24], first: 'me', script: [[[27, 3], [19, 3]], [[25, 2], [14, 4]], [[26, 2, 1], [21, 3]], [[5, 2, 1], [24, 0]]] }
const PLUIE_00 = { mode: 'survie', run: { wins: 19, hp: 12 }, lvl: 4, me: [5, 27, 25, 26], op: [12, 13, 14, 15], first: 'op', script: [[[25, 2], [13, 1]], [[27, 0], [12, 2]], [[26, 2], [14, 4]], [[5, 3], [15, 1]]] }

// --- Garde-fous : vrais aujourd'hui, doivent le rester après la correction ---
test('K.-O. réel de Râjah en manche 4 : crédité à Râjah et mission validée', async () => {
  const r = await jouer(KO_RAJAH)
  assert.equal(r.res, 'win'); assert.equal(r.pv[1], 0); assert.equal(r.ko(RAJAH), 1); assert.equal(r.mission, 1)
})
test('Survie contre Toxik (pluie acide) : 0-0 = égalité, la série s\'arrête, aucun K.-O. crédité', async () => {
  const r = await jouer(PLUIE_00)
  assert.deepEqual(r.pv, [0, 0]); assert.equal(r.res, 'draw'); assert.equal(r.run.over, true); assert.equal(r.ko(RAJAH), 0)
})
test('Polka relevée : le duel continue et se termine normalement (règle conservée : soin à 0 PV)', async () => {
  const r = await jouer(POLKA_M4)
  assert.equal(r.res, 'win'); assert.deepEqual(r.pv, [3, 2])
})

// --- Attendu après correction (todo) : un adversaire relevé n'a jamais été mis K.-O. ---
test('Polka relevée par son soin en manche 4 : aucun K.-O. crédité à Râjah, mission non validée', { todo: A_FAIRE }, async () => {
  const r = await jouer(POLKA_M4)
  assert.equal(r.ko(RAJAH), 0); assert.equal(r.mission, 0)
})
test('Polka relevée en manche 3, le duel continue : aucun K.-O. crédité à Piston', { todo: A_FAIRE }, async () => {
  const r = await jouer(POLKA_M3)
  assert.equal(r.res, 'win'); assert.equal(r.ko(PISTON), 0)
})
test('Adversaire relevé par la régénération de Zéna : aucun K.-O. crédité à Toro', { todo: A_FAIRE }, async () => {
  const r = await jouer(ZENA_M4)
  assert.equal(r.res, 'win'); assert.equal(r.ko(TORO), 0)
})
for (const mode of ['league', 'draft', 'survie']) test(`Même cas Polka en mode ${mode} : aucun K.-O. crédité`, { todo: A_FAIRE }, async () => {
  const r = await jouer({ ...POLKA_M4, mode, run: { wins: 0, hp: 12 } })
  assert.equal(r.res, 'win'); assert.equal(r.ko(RAJAH), 0); assert.equal(r.mission, 0)
})

// --- Affichage (navigateur) : un K.-O. dû seulement au terrain est identifié comme tel, jamais attribué à un personnage ---
const koVu = (p, o) => p.evaluate(async o => {
  let vu = null; const mo = new MutationObserver(() => { const k = document.querySelector('.ko14'); if (k && !vu) vu = k.className }); mo.observe(document.body, { subtree: true, childList: true })
  const m = window.__T.manche(o); await new Promise(r => setTimeout(r, 200)); while (!window.__T.S.ov) { document.querySelector('.ko14')?.click(); await new Promise(r => setTimeout(r, 100)) } await m; mo.disconnect(); return vu
}, o)
test('Pluie acide : l\'adversaire achevé par la pluie ne déclenche pas le K.-O. de Râjah', { ...nav.opts(), todo: A_FAIRE }, async () => {
  const { p, ctx } = await nav.page()
  assert.doesNotMatch(String(await koVu(p, { atk: 5, def: 19, hp: 6, myHp: 12, myV: 12, terrain: 3 })), /clawk14/); await ctx.close()
})
test('Pluie acide : je gagne la manche mais la pluie m\'achève, le K.-O. de Knox (perdant) n\'est pas joué', { ...nav.opts(), todo: A_FAIRE }, async () => {
  const { p, ctx } = await nav.page()
  assert.doesNotMatch(String(await koVu(p, { atk: 19, def: 12, hp: 12, myHp: 1, myV: 12, terrain: 3 })), /knxk14/); await ctx.close()
})
test('0-0 sous la pluie : égalité, aucune scène de K.-O. d\'un personnage', { ...nav.opts(), todo: A_FAIRE }, async () => {
  const { p, ctx } = await nav.page()
  assert.equal(await koVu(p, { atk: 5, def: 12, hp: 5, myHp: 1, myV: 12, terrain: 3 }), null); await ctx.close()
})

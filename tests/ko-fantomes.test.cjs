// BITUME — K.-O. fantômes : tests de non-régression (enquête P2, règles arbitrées par le créateur, correction validée le 19 décembre 2026).
// Règle : une manche se termine quand tous ses effets sont résolus ; un K.-O. ne devient définitif qu'à cet instant.
// Duels complets du vrai moteur (VM), choix des deux camps imposés, fin naturelle du duel. Aucune règle ni valeur de carte n'est modifiée.
'use strict'
const test = require('node:test'), assert = require('node:assert/strict')
const { charger, attendre } = require('./moteur.cjs')
const nav = require('./navigateur-outils.cjs')
nav.installer(test)

async function jouer({ mode = 'solo', me, op, lvl = 9, oplvl = null, first, script, run = null }) {
  const { B } = charger({ seed: 7 }), { S } = B
  const choix = (p, s) => { const c = p.hand.find(c => c.i === s[0] && !c.used), rage = !!s[2] && p.volts >= s[1] + B.rageCost(); return { c, v: Math.min(s[1], p.volts - (rage ? B.rageCost() : 0)), rage } }
  B.imposerIA(self => choix(self, script[S.round - 1][1]))
  if (mode === 'draft') B.progress().draft = { team: me.slice(), w: 0, l: 0, closed: false }
  if (mode === 'survie') { B.run = { ...run }; B.survival() } else B.start(null, false, mode)
  S.me = B.newPlayer(me, lvl); S.op = B.newPlayer(op, oplvl ?? lvl); S.op.hand.forEach(c => { c.cpu = true }); if (mode === 'survie') S.me.hp = B.run.hp
  S.first = first
  while (S.phase !== 'end') {
    await attendre(() => S.phase === 'myPick' || S.phase === 'end'); if (S.phase === 'end') break
    S.sel = choix(S.me, script[S.round - 1][0]); B.fight()
    await attendre(() => S.phase === 'done' || S.phase === 'end'); if (S.phase === 'done') B.endRound()
  }
  await attendre(() => S.ov && S.ov.type === 'end')
  return { res: S.ov.res, pv: [S.me.hp, S.op.hp], ko: id => B.save.v11.stats[id]?.ko ?? 0, mission: B.progress().ko, run: B.run, fb: B.finalBlow, cause: B.koCause14 ? [...B.koCause14] : 'absent (avant correction)' }
}
// Déroulés reproduits pendant l'enquête (main, ordre, mises) : [moi [carte, mise, rage], adversaire [carte, mise, rage]] par manche
const RAJAH = 5, TORO = 27, PISTON = 25
const POLKA_M4 = { me: [5, 27, 25, 26], op: [21, 19, 14, 24], first: 'op', script: [[[26, 0], [24, 0]], [[27, 4], [19, 4]], [[25, 1], [14, 2]], [[5, 3], [21, 1]]] }
const POLKA_M3 = { me: [5, 27, 25, 26], op: [21, 19, 14, 24], first: 'op', script: [[[5, 0], [19, 2]], [[27, 4], [14, 1, 1]], [[25, 3], [21, 2]], [[26, 1], [24, 3]]] }
const ZENA_M4 = { me: [27, 25, 26, 24], op: [13, 17, 19, 14], first: 'me', script: [[[24, 0], [19, 2]], [[26, 4], [17, 1]], [[25, 3], [13, 4, 1]], [[27, 2, 1], [14, 0]]] }
const KO_RAJAH = { me: [5, 27, 25, 26], op: [21, 19, 14, 24], first: 'me', script: [[[27, 3], [19, 3]], [[25, 2], [14, 4]], [[26, 2, 1], [21, 3]], [[5, 2, 1], [24, 0]]] }
// Toxik (pluie) : Toro met l'adversaire à 0, sa Zéna (niveau 2) le régénère à 1 PV, la pluie l'achève
const REGEN_PLUIE = { mode: 'survie', run: { wins: 19, hp: 12 }, lvl: 3, oplvl: 2, me: [27, 25, 26, 24], op: [12, 13, 14, 15], first: 'op', script: [[[26, 0], [13, 1]], [[24, 0], [12, 4, 1]], [[25, 4], [15, 3]], [[27, 2, 1], [14, 1]]] }
const PLUIE_00 = { mode: 'survie', run: { wins: 19, hp: 12 }, lvl: 4, me: [5, 27, 25, 26], op: [12, 13, 14, 15], first: 'op', script: [[[25, 2], [13, 1]], [[27, 0], [12, 2]], [[26, 2], [14, 4]], [[5, 3], [15, 1]]] }

// --- Garde-fous : vrais aujourd'hui, doivent le rester après la correction ---
test('K.-O. réel de Râjah en manche 4 : crédité à Râjah et mission validée', async () => {
  const r = await jouer(KO_RAJAH)
  assert.equal(r.res, 'win'); assert.equal(r.pv[1], 0); assert.equal(r.ko(RAJAH), 1); assert.equal(r.mission, 1); assert.equal(r.fb, RAJAH); assert.equal(r.cause[1], 'coup')
})
test('Survie contre Toxik (pluie acide) : 0-0 = égalité, la série s\'arrête, aucun K.-O. crédité', async () => {
  const r = await jouer(PLUIE_00)
  assert.deepEqual(r.pv, [0, 0]); assert.equal(r.res, 'draw'); assert.equal(r.run.over, true); assert.equal(r.ko(RAJAH), 0)
  assert.deepEqual(r.cause, ['terrain', 'coup']) // Râjah a bien porté le coup, la pluie m'achève : égalité
})
test('Polka relevée : le duel continue et se termine normalement (règle conservée : soin à 0 PV)', async () => {
  const r = await jouer(POLKA_M4)
  assert.equal(r.res, 'win'); assert.deepEqual(r.pv, [3, 2])
})

// --- Un adversaire relevé n'a jamais été mis K.-O. ; aucun ancien finalBlow ne subsiste après une résurrection ---
test('Polka relevée par son soin en manche 4 : aucun K.-O. crédité à Râjah, mission non validée', async () => {
  const r = await jouer(POLKA_M4)
  assert.equal(r.ko(RAJAH), 0); assert.equal(r.mission, 0); assert.equal(r.fb, -1); assert.deepEqual(r.cause, [null, null])
})
test('Polka relevée en manche 3, le duel continue : aucun K.-O. crédité à Piston, aucun ancien finalBlow', async () => {
  const r = await jouer(POLKA_M3)
  assert.equal(r.res, 'win'); assert.equal(r.ko(PISTON), 0); assert.equal(r.fb, -1)
})
test('Adversaire relevé par la régénération de Zéna : aucun K.-O. crédité à Toro', async () => {
  const r = await jouer(ZENA_M4)
  assert.equal(r.res, 'win'); assert.equal(r.ko(TORO), 0); assert.equal(r.fb, -1)
})
test('Tombé à 0, régénéré à 1 PV, achevé par la pluie acide : K.-O. du terrain, aucun crédit à Toro', async () => {
  const r = await jouer(REGEN_PLUIE)
  assert.equal(r.res, 'win'); assert.deepEqual(r.pv, [1, 0]); assert.equal(r.fb, -1); assert.equal(r.ko(TORO), 0); assert.deepEqual(r.cause, [null, 'terrain'])
})
for (const mode of ['league', 'draft', 'survie']) test(`Même cas Polka en mode ${mode} : aucun K.-O. crédité`, async () => {
  const r = await jouer({ ...POLKA_M4, mode, run: { wins: 0, hp: 12 } })
  assert.equal(r.res, 'win'); assert.equal(r.ko(RAJAH), 0); assert.equal(r.mission, 0); assert.equal(r.fb, -1)
})

// --- Affichage (navigateur) : un K.-O. dû seulement au terrain est identifié comme tel, jamais attribué à un personnage ---
const koVu = (p, o) => p.evaluate(async o => {
  let scene = null, bandeau = null, masque = null; const mo = new MutationObserver(() => { const k = document.querySelector('.ko14'); if (k && !scene) scene = k.className; const b = document.querySelector('#banner b'); if (b && /K\.-O\./.test(b.textContent) && !bandeau) { bandeau = b.textContent; masque = ['rnd', 'msg'].map(id => getComputedStyle(document.getElementById(id)).visibility).join('/') } }); mo.observe(document.body, { subtree: true, childList: true })
  const m = window.__T.manche(o); await new Promise(r => setTimeout(r, 200)); while (!window.__T.S.ov) { document.querySelector('.ko14')?.click(); await new Promise(r => setTimeout(r, 100)) } await m; mo.disconnect(); return { scene, bandeau, masque, retabli: ['rnd', 'msg'].map(id => getComputedStyle(document.getElementById(id)).visibility).join('/') }
}, o)
test('K.-O. réel de Râjah (sans terrain) : sa scène de K.-O. est jouée', nav.opts(), async () => {
  const { p, ctx } = await nav.page()
  const v = await koVu(p, { atk: 5, def: 19, hp: 5, myHp: 12, myV: 12 }); assert.match(String(v.scene), /clawk14/); await ctx.close()
})
test('Pluie acide : l\'adversaire achevé par la pluie, bandeau « K.-O. · PLUIE ACIDE », pas de scène de Râjah', nav.opts(), async () => {
  const { p, ctx } = await nav.page()
  const v = await koVu(p, { atk: 5, def: 19, hp: 6, myHp: 12, myV: 12, terrain: 3 }); assert.equal(v.scene, null); assert.equal(v.bandeau, 'K.-O. · PLUIE ACIDE')
  assert.equal(v.masque, 'hidden/hidden'); assert.equal(v.retabli, 'visible/visible') // manche et terrain masqués le temps du bandeau, puis rétablis
  await ctx.close()
})
test('Pluie acide : je gagne la manche mais la pluie m\'achève, bandeau terrain, pas de scène de Knox (perdant)', nav.opts(), async () => {
  const { p, ctx } = await nav.page()
  const v = await koVu(p, { atk: 19, def: 12, hp: 12, myHp: 1, myV: 12, terrain: 3 }); assert.equal(v.scene, null); assert.equal(v.bandeau, 'K.-O. · PLUIE ACIDE'); await ctx.close()
})
test('0-0 sous la pluie : égalité, bandeau « ÉGALITÉ · DOUBLE K.-O. », aucune scène de personnage', nav.opts(), async () => {
  const { p, ctx } = await nav.page()
  const v = await koVu(p, { atk: 5, def: 12, hp: 5, myHp: 1, myV: 12, terrain: 3 }); assert.equal(v.scene, null); assert.equal(v.bandeau, 'ÉGALITÉ · DOUBLE K.-O.')
  assert.equal(v.masque, 'hidden/hidden'); assert.equal(v.retabli, 'visible/visible'); await ctx.close()
})

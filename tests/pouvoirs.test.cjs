// BITUME — tests navigateur (Playwright) : les effets de pouvoir des clans suivent exactement le moteur (valeurs réellement appliquées).
'use strict'
const test = require('node:test'), assert = require('node:assert/strict')
const { installer, page, manche, opts, playwright, DIX, SIG, NEUTRE, VENIN, SPECTRE } = require('./navigateur-outils.cjs')
installer(test)
test('Volt : Sona pleine puissance et ON AIR seulement si mise ≤ 2 ; Zip EXPRESS seulement si mise ≥ 4', opts(), async () => {
  const { p, erreurs, ctx } = await page()
  const s2 = await manche(p, { atk: 34, def: NEUTRE, myV: 2 }), s3 = await manche(p, { atk: 34, def: NEUTRE, myV: 12 })
  assert.match(s2.cls, /onair/); assert.doesNotMatch(s3.cls, /onair/)
  const z4 = await manche(p, { atk: 35, def: NEUTRE, myV: 4 }), z3 = await manche(p, { atk: 35, def: NEUTRE, myV: 3, opV: 0 })
  assert.match(z4.txt, /EXPRESS/); assert.doesNotMatch(z3.txt, /EXPRESS/); assert.match(z3.txt, /LIVRÉ/)
  const stop = await manche(p, { atk: 34, def: 30, myV: 2 }) // Basilic : Stop Pouvoir → pas de ON AIR
  assert.doesNotMatch(stop.cls, /onair/)
  assert.deepEqual(erreurs, []); await ctx.close()
})
test('Volt : Naya et VYE GOLD montrent le Flux rendu en perdant ; B-12 montre son blindage ; Récif marée haute en manche 4', opts(), async () => {
  const { p, erreurs, ctx } = await page()
  const n = await manche(p, { atk: 1, def: 50, myV: 0, opV: 12 }) // Naya perd contre Kaïros
  assert.match(n.txt, /\+2 Flux/)
  const v = await manche(p, { atk: 32, def: 50, myV: 0, opV: 12 })
  assert.match(v.txt, /\+3 Flux/); assert.match(v.cls, /sac/)
  const b = await manche(p, { atk: 3, def: 50, myV: 0, opV: 12 })
  assert.match(b.cls, /plates/)
  const r = await manche(p, { atk: 2, def: NEUTRE, myV: 12 }) // les scènes de test se jouent en manche 4
  assert.match(r.cls, /tide haute/); assert.match(r.cls, /crest/)
  assert.deepEqual(erreurs, []); await ctx.close()
})

test('Récif : la marée monte à chaque manche (1 à 4), marée haute seulement en manche 4', opts(), async () => {
  const { p, erreurs, ctx } = await page()
  const niveaux = []
  for (const round of [1, 2, 3, 4]) niveaux.push(await p.evaluate(async round => {
    let v = null; const o = new MutationObserver(() => { const t = document.querySelector('.rec14>.tide'); if (t && v === null) v = { tide: +t.style.getPropertyValue('--tide'), haute: t.classList.contains('haute') } })
    o.observe(document.body, { subtree: true, childList: true }); window.__T.S.speed = 3; await window.__T.manche({ atk: 2, def: 8, myV: 12, round }); o.disconnect(); return v
  }, round))
  assert.deepEqual(niveaux.map(n => n.haute), [false, false, false, true])
  for (let i = 1; i < 4; i++) assert.ok(niveaux[i].tide > niveaux[i - 1].tide, 'la marée monte : ' + niveaux.map(n => n.tide))
  assert.deepEqual(erreurs, []); await ctx.close()
})
test('Braise : Mèche renvoie la brûlure réellement infligée en perdant ; Basalte fend sa carapace seulement en revanche', opts(), async () => {
  const { p, erreurs, ctx } = await page()
  const m = await manche(p, { atk: 36, def: 50, myV: 0, opV: 12 }) // Mèche perd contre Kaïros (12 PV) : Brûlure 2
  assert.match(m.txt, /−2/); assert.match(m.cls, /couve/)
  const b1 = await manche(p, { atk: 37, def: NEUTRE, myV: 12, prev: 'l' }), b0 = await manche(p, { atk: 37, def: NEUTRE, myV: 12, prev: 'w' })
  assert.match(b1.cls, /carapace/); assert.match(b1.cls, /coulee large/); assert.doesNotMatch(b0.cls, /carapace/)
  assert.deepEqual(erreurs, []); await ctx.close()
})
// V14c Lot 3 — Minuit : les effets de pouvoir suivent le moteur (valeurs réellement appliquées)
test('Minuit : Sylla voit la carte adverse seulement en réponse ; la portée « fortissimo » de Pix seulement quand elle est en retard (aucune lune)', opts(), async () => {
  const { p, erreurs, ctx } = await page()
  const s2 = await manche(p, { atk: 8, def: NEUTRE, myV: 12, second: true }), s1 = await manche(p, { atk: 8, def: NEUTRE, myV: 12 })
  assert.match(s2.cls, /vision/); assert.doesNotMatch(s1.cls, /vision/)
  const p1 = await manche(p, { atk: 11, def: NEUTRE, myV: 12, myHp: 6 }), p0 = await manche(p, { atk: 11, def: NEUTRE, myV: 12 })
  assert.match(p1.cls, /portee/); assert.match(p1.cls, /morsure profonde/); assert.doesNotMatch(p0.cls, /portee/); assert.doesNotMatch(p1.cls + p0.cls, /lune/)
  assert.deepEqual(erreurs, []); await ctx.close()
})
test('Minuit : Soren, Sélène, Velours et Nyx affichent les PV et Flux réellement appliqués', opts(), async () => {
  const { p, erreurs, ctx } = await page()
  const so = await manche(p, { atk: 10, def: NEUTRE, myV: 12 }); assert.match(so.txt, /\+2 Flux/); assert.match(so.cls, /souvenir/)
  const se = await manche(p, { atk: 38, def: NEUTRE, myV: 12 }); assert.match(se.txt, /\+2 PV/); assert.match(se.txt, /−1 Flux/)
  const ve = await manche(p, { atk: 39, def: NEUTRE, myV: 12 }); assert.match(ve.txt, /\+2 PV/); assert.match(ve.cls, /releve/)
  const ny = await manche(p, { atk: 51, def: NEUTRE, myV: 12 }); assert.match(ny.txt, /\+3 PV/); assert.match(ny.txt, /−2 Flux/); assert.match(ny.cls, /dechire/)
  assert.deepEqual(erreurs, []); await ctx.close()
})

// V14c Lot 3 — complément après audit : valeurs réellement appliquées selon le terrain et le Flux disponible (aucun calcul dupliqué)
test('Minuit : Sélène sur terrain normal, Venin (soin neutralisé) et Spectre (effet doublé)', opts(), async () => {
  const { p, erreurs, ctx } = await page()
  const n = await manche(p, { atk: 38, def: NEUTRE, myV: 12 }); assert.match(n.txt, /\+2 PV/); assert.match(n.txt, /−1 Flux/)
  const v = await manche(p, { atk: 38, def: NEUTRE, myV: 12, terrain: VENIN }); assert.doesNotMatch(v.txt, /PV/); assert.match(v.txt, /−1 Flux/)
  const s = await manche(p, { atk: 38, def: NEUTRE, myV: 12, terrain: SPECTRE }); assert.match(s.txt, /\+4 PV/); assert.match(s.txt, /−2 Flux/)
  assert.deepEqual(erreurs, []); await ctx.close()
})
test('Minuit : Velours avec soin autorisé puis neutralisé (Venin)', opts(), async () => {
  const { p, erreurs, ctx } = await page()
  const a = await manche(p, { atk: 39, def: NEUTRE, myV: 12 }); assert.match(a.txt, /\+2 PV/); assert.match(a.cls, /releve/)
  const b = await manche(p, { atk: 39, def: NEUTRE, myV: 12, terrain: VENIN }); assert.doesNotMatch(b.txt, /PV/); assert.doesNotMatch(b.cls, /releve/)
  assert.deepEqual(erreurs, []); await ctx.close()
})
test('Minuit : Nyx retire seulement le Flux que l\'adversaire possède encore (2, 1 ou 0), et le double sur terrain Spectre', opts(), async () => {
  const { p, erreurs, ctx } = await page()
  const r2 = await manche(p, { atk: 51, def: NEUTRE, myV: 12, opV: 0 }), r1 = await manche(p, { atk: 51, def: NEUTRE, myV: 12, opV: 11 }), r0 = await manche(p, { atk: 51, def: NEUTRE, myV: 12, opV: 12 })
  assert.match(r2.txt, /−2 Flux/); assert.match(r1.txt, /−1 Flux/); assert.doesNotMatch(r0.txt, /Flux/)
  ;[r2, r1, r0].forEach(r => assert.match(r.txt, /\+3 PV/))
  const sp = await manche(p, { atk: 51, def: NEUTRE, myV: 12, opV: 0, terrain: SPECTRE }) // Spectre : effet de victoire doublé
  assert.match(sp.txt, /\+6 PV/); assert.match(sp.txt, /−4 Flux/)
  assert.deepEqual(erreurs, []); await ctx.close()
})
test('Minuit : Soren contre Rox, Dalle et Fêlure — le miroir reflète la carte adverse, chaque éclat en emporte un morceau, +2 Flux', opts(), async () => {
  const { p, erreurs, ctx } = await page()
  const reflets = []
  for (const def of [4, 24, 44]) {
    const r = await p.evaluate(async def => {
      let vu = null; const o = new MutationObserver(() => { const m = document.querySelector('.sor14>.miroir>.reflet'), e = document.querySelector('.sor14>.eclat'); if (m && !vu) vu = { reflet: m.style.backgroundImage, eclat: e?.style.backgroundImage || '' } })
      o.observe(document.body, { subtree: true, childList: true }); window.__T.S.speed = 3; await window.__T.manche({ atk: 10, def, myV: 12 }); o.disconnect(); return vu
    }, def)
    assert.ok(r && /url\(/.test(r.reflet), 'reflet de la carte adverse ' + def); assert.equal(r.eclat, r.reflet, 'les éclats portent le même reflet')
    reflets.push(r.reflet)
  }
  assert.equal(new Set(reflets).size, 3, 'trois adversaires, trois reflets différents')
  const g = await manche(p, { atk: 10, def: 4, myV: 12 }); assert.match(g.txt, /\+2 Flux/)
  assert.deepEqual(erreurs, []); await ctx.close()
})
test('Soren en Effets réduits : miroir fixe avec le reflet central, sans animation', opts(), async () => {
  const { p, erreurs, ctx } = await page()
  await p.click('#fxBtn')
  const r = await p.evaluate(async () => {
    let vu = null; const o = new MutationObserver(() => { const c = document.querySelector('.vcalm14.sorcalm'); if (c && !vu) vu = { reflet: c.querySelector('.reflet')?.style.backgroundImage || '', sig: document.querySelectorAll('#clash .sig14').length, anim: getComputedStyle(c).animationName } })
    o.observe(document.body, { subtree: true, childList: true }); window.__T.S.speed = 3; await window.__T.manche({ atk: 10, def: 24, myV: 12 }); o.disconnect(); return vu
  })
  assert.ok(r && /url\(/.test(r.reflet)); assert.equal(r.sig, 0); assert.equal(r.anim, 'none')
  assert.deepEqual(erreurs, []); await ctx.close()
})

// V14c Lot 4 — Acide : les effets de pouvoir montrent les valeurs réellement appliquées par le moteur
test('Acide : Knox débranche le bonus adverse seulement s\'il le coupe vraiment ; Zéna fait éclore une fleur par PV réellement régénéré', opts(), async () => {
  const { p, erreurs, ctx } = await page()
  const k1 = await manche(p, { atk: 12, def: 0, defHand: [0, 1], myV: 12 }) // HYE + Naya : bonus Volt actif, coupé par Knox
  assert.match(k1.cls, /prise/); assert.match(k1.txt, /Bonus coupé/)
  const k0 = await manche(p, { atk: 12, def: NEUTRE, myV: 12 }); assert.doesNotMatch(k0.cls, /prise/)
  const z2 = await manche(p, { atk: 13, def: NEUTRE, myV: 12, myHp: 8 }); assert.match(z2.txt, /\+2 PV/); assert.match(z2.cls, /jardin/)
  const z0 = await manche(p, { atk: 13, def: NEUTRE, myV: 12 }); assert.doesNotMatch(z0.cls, /jardin/) // déjà à 12 PV : rien à régénérer
  assert.deepEqual(erreurs, []); await ctx.close()
})
test('Acide : Gator en embuscade seulement en ouverture ; Aéro repasse sa fresque seulement en revanche', opts(), async () => {
  const { p, erreurs, ctx } = await page()
  const g1 = await manche(p, { atk: 14, def: NEUTRE, myV: 12 }), g0 = await manche(p, { atk: 14, def: NEUTRE, myV: 12, second: true })
  assert.match(g1.cls, /gueule embuscade/); assert.doesNotMatch(g0.cls, /embuscade/)
  const a1 = await manche(p, { atk: 15, def: NEUTRE, myV: 12, prev: 'l' }), a0 = await manche(p, { atk: 15, def: NEUTRE, myV: 12, prev: 'w' })
  assert.match(a1.cls, /repasse/); assert.doesNotMatch(a0.cls, /repasse/)
  assert.deepEqual(erreurs, []); await ctx.close()
})
test('Acide : Tache et Omega affichent la baisse d\'attaque réellement appliquée, minimum compris', opts(), async () => {
  const { p, erreurs, ctx } = await page()
  const t8 = await manche(p, { atk: 40, def: NEUTRE, myV: 12, opV: 12 }), t1 = await manche(p, { atk: 40, def: NEUTRE, myV: 12, opV: 0 })
  assert.match(t8.txt, /−8/); assert.match(t1.txt, /−1/); assert.doesNotMatch(t1.txt, /−8/) // minimum 6 : seulement −1
  const o8 = await manche(p, { atk: 52, def: NEUTRE, myV: 12, opV: 12 }), o2 = await manche(p, { atk: 52, def: NEUTRE, myV: 12, opV: 0 })
  assert.match(o8.txt, /−8/); assert.match(o2.txt, /−2/) // minimum 5 : seulement −2
  assert.match(o8.cls, /signe/)
  assert.deepEqual(erreurs, []); await ctx.close()
})

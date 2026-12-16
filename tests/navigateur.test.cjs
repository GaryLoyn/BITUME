// BITUME — tests navigateur (Playwright) : version, appui long, les 26 personnages animés, doubles entrées, Fêlure, volume maître, PC 16:9, bluff.
// Lancer : node --test tests/   (Playwright : npm install dans tests/, ou PLAYWRIGHT_DIR=<dossier node_modules contenant playwright>)
'use strict'
const test = require('node:test'), assert = require('node:assert/strict')
const { installer, page, manche, opts, playwright, base, DIX, SIG, NEUTRE, VENIN, SPECTRE } = require('./navigateur-outils.cjs')
installer(test)
// Playwright est obligatoire : sans lui, ce test échoue (les tests visuels ne sont jamais ignorés en silence)
test('Playwright est installé (obligatoire pour la validation navigateur)', () => assert.ok(playwright(), 'Playwright absent : npm install dans tests/ (ou PLAYWRIGHT_DIR) puis npx playwright install chromium'))

test('version 14c affichée (accueil et jeu) ; mode Réalisateur absent du jeu normal', opts(), async () => {
  const { p, ctx } = await page()
  assert.match(await p.locator('.city6 small').innerText(), /14c/)
  assert.equal(await p.evaluate(() => !!document.querySelector('script[src*=realisateur]') || !!window.BITUME), false)
  await p.goto(base() + '/index.html')
  assert.match(await p.locator('header b').innerText(), /V14c/)
  await ctx.close()
})

test('appui long en combat : texte non sélectionnable sur le plateau, menus inchangés', opts(), async () => {
  const { p, ctx } = await page()
  await p.click('[data-a=quick]')
  await p.waitForSelector('#myHand .card')
  const us = await p.evaluate(() => ['#app', '#clash', '#myHand .card', '#ov'].map(s => getComputedStyle(document.querySelector(s)).userSelect))
  assert.deepEqual(us, ['none', 'none', 'none', 'auto'])
  await ctx.close()
})

for (const [nom, id] of Object.entries(DIX)) {
  test(`${nom} : manche gagnée avec sa signature, puis son K.-O., sans erreur`, opts(), async () => {
    const { p, erreurs, ctx } = await page()
    await p.evaluate(() => { window.__T.S.speed = 3 })
    const vu = p.evaluate(sig => new Promise(r => { const o = new MutationObserver(() => { if (document.querySelector(`.sig14.${sig}14`)) { o.disconnect(); r(true) } }); o.observe(document.body, { subtree: true, childList: true }); setTimeout(() => r(false), 9000) }), SIG[nom])
    await p.evaluate(([a, d]) => window.__T.manche({ atk: a, def: d, myV: 12, opV: 0 }), [id, NEUTRE])
    assert.equal(await vu, true, 'signature visible')
    const ko = await p.evaluate(async ([a, d, sig]) => { const t = performance.now(); const fin = window.__T.ko({ atk: a, def: d }); await new Promise(r => setTimeout(r, 300)); const scene = !!document.querySelector(`.ko14.${sig}k14`); await fin; return { scene, ms: performance.now() - t, reste: !!document.querySelector('.ko14') } }, [id, NEUTRE, SIG[nom]])
    assert.equal(ko.scene, true, 'scène de K.-O. propre au personnage')
    assert.equal(ko.reste, false, 'la scène se retire')
    assert.ok(ko.ms < 3000, `K.-O. trop long : ${Math.round(ko.ms)} ms à vitesse ×3`)
    assert.deepEqual(erreurs, [])
    await ctx.close()
  })
}

test('double entrée : les deux personnages entrent ensemble, une seule bulle à la fois', opts(), async () => {
  const { p, ctx } = await page()
  const r = await p.evaluate(async () => {
    const vu = { cls: new Set(), bulles: 0 }
    const o = new MutationObserver(() => { vu.bulles = Math.max(vu.bulles, document.querySelectorAll('.bub14').length); document.querySelectorAll('#clash .in14').forEach(e => vu.cls.add(e.className)) })
    o.observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ['class'] })
    await window.__T.manche({ atk: 9, def: 30 }); o.disconnect()
    return { cls: [...vu.cls].join(' '), bulles: vu.bulles }
  })
  assert.match(r.cls, /mirin14/); assert.match(r.cls, /basin14/)
  assert.equal(r.bulles, 1)
  await ctx.close()
})

test('Fêlure : silence bref au K.-O., le son revient (fin normale, toucher, bouton Son)', opts(), async () => {
  const { p, ctx } = await page()
  await p.click('#sndBtn'); await p.click('#sndBtn') // crée le moteur audio par un vrai clic
  const r = await p.evaluate(async () => {
    const T = window.__T, w = ms => new Promise(x => setTimeout(x, ms)), out = {}
    __A.log = []; let t = performance.now(); await T.ko({ atk: 44, def: 1 })
    out.normal = { ms: performance.now() - t, log: __A.log.map(x => x[0]), etat: __A.ac?.state }
    __A.log = []; const f = T.ko({ atk: 44, def: 1 }); await w(560); out.pendant = __A.ac.state; document.querySelector('.ko14').click(); await f; await w(100)
    out.toucher = __A.ac.state
    const g = T.ko({ atk: 44, def: 1 }); await w(500); document.getElementById('sndBtn').click(); out.gainCoupe = __A.master.gain.value; await w(150); document.getElementById('sndBtn').click(); await g; await w(200)
    out.bouton = { etat: __A.ac.state, gain: __A.master.gain.value, muet: T.S.muted }
    return out
  })
  assert.deepEqual(r.normal.log, ['suspend', 'resume'])
  assert.equal(r.normal.etat, 'running')
  assert.ok(r.normal.ms < 3500, `K.-O. de Fêlure : ${Math.round(r.normal.ms)} ms`)
  assert.equal(r.pendant, 'suspended'); assert.equal(r.toucher, 'running')
  assert.equal(r.gainCoupe, 0)
  assert.deepEqual(r.bouton, { etat: 'running', gain: 1, muet: false })
  await ctx.close()
})

test('volume maître : Son coupé = 0 partout, Son rétabli = 1, aucune coupure Fêlure si Son coupé', opts(), async () => {
  const { p, ctx } = await page()
  await p.click('#sndBtn')
  const r = await p.evaluate(async () => { const T = window.__T; __A.log = []; const coupe = { muet: T.S.muted, gain: __A.master?.gain.value ?? 0 }; await T.ko({ atk: 44, def: 1 }); return { coupe, suspensions: __A.log.length } })
  await p.click('#sndBtn')
  const apres = await p.evaluate(() => ({ muet: window.__T.S.muted, gain: __A.master.gain.value }))
  assert.equal(r.coupe.muet, true); assert.equal(r.coupe.gain, 0); assert.equal(r.suspensions, 0)
  assert.deepEqual(apres, { muet: false, gain: 1 })
  await ctx.close()
})

test('PC 16:9 : manche Basilic contre Miro sans erreur', opts(), async () => {
  const { p, erreurs, ctx } = await page({ width: 1280, height: 720 })
  await p.evaluate(() => { window.__T.S.speed = 3 })
  await p.evaluate(() => window.__T.manche({ atk: 30, def: 9, myV: 12 }))
  assert.deepEqual(erreurs, [])
  await ctx.close()
})

// Bluff — déterministe : écran de choix (adversaire déjà engagé) avec chacun des 26 personnages animés en main
test('bluff : écran de choix avec chacun des 26 personnages animés, adversaire engagé — aucun effet, bulle, entrée ni étiquette', opts(), async () => {
  const { p, erreurs, ctx } = await page()
  for (const id of Object.values(DIX)) {
    const vu = await p.evaluate(async id => { window.__T.choix({ atk: id, def: 12, opV: 6 }); await new Promise(r => setTimeout(r, 300)); return { fx: document.querySelectorAll('.sig14,.vtag14,.vcalm14,.bub14,.ko14,.in14,[class*="ak-"]').length, phase: window.__T.S.phase } }, id)
    assert.deepEqual(vu, { fx: 0, phase: 'myPick' }, 'personnage ' + id)
  }
  assert.deepEqual(erreurs, []); await ctx.close()
})
// Parcours réel : lancer un vrai duel Rapide depuis le menu ; à l'écran de choix, rien ne s'affiche (une seule tentative, sans hasard à rejouer)
test('bluff : parcours réel de lancement d\'un duel — à l\'écran de choix, aucun effet, bulle, entrée ni étiquette', opts(), async () => {
  const { p, erreurs, ctx } = await page()
  await p.click('[data-a=quick]')
  await p.waitForFunction(() => window.__T.S.phase === 'myPick', null, { timeout: 15000 })
  const vu = await p.evaluate(() => ({ fx: document.querySelectorAll('.sig14,.vtag14,.vcalm14,.bub14,.ko14,.in14,[class*="ak-"]').length, main: document.querySelectorAll('#myHand .card').length }))
  assert.deepEqual(vu, { fx: 0, main: 4 })
  assert.deepEqual(erreurs, []); await ctx.close()
})

// BITUME — tests navigateur (Playwright) : les dix personnages, doubles entrées, volume maître, Fêlure, appui long, version.
// Lancer : node --test tests/   (Playwright : npm install dans tests/, ou PLAYWRIGHT_DIR=<dossier node_modules contenant playwright>)
// Le jeu est servi localement en mode invité ; jeu.js reçoit en mémoire seulement une ligne de test (rien n'est modifié sur le disque).
'use strict'
const test = require('node:test'), assert = require('node:assert/strict')
const path = require('path')

let playwright
try { playwright = require('playwright') } catch { try { playwright = require(path.join(process.env.PLAYWRIGHT_DIR || '', 'playwright')) } catch {} }

const { serveur } = require('./serveur.cjs')

// Instrumentation audio posée avant le jeu : moteur audio, volume maître (gain relié à la sortie), suspensions/reprises
const AUDIO = () => {
  window.__A = { log: [], ac: null, master: null }
  const P = AudioContext.prototype, s = P.suspend, r = P.resume
  P.suspend = function () { __A.ac = this; __A.log.push(['suspend', performance.now()]); return s.call(this) }
  P.resume = function () { __A.ac = this; __A.log.push(['resume', performance.now()]); return r.call(this) }
  const c = GainNode.prototype.connect
  GainNode.prototype.connect = function (d, ...a) { if (d instanceof AudioDestinationNode) { __A.master = this; __A.ac = this.context } return c.call(this, d, ...a) }
}

const DIX = { HYE: 0, Rox: 4, 'Râjah': 5, 'Kaïros': 50, Miro: 9, 'Prof. Pschitt': 41, Rivet: 16, 'Fêlure': 44, Dalle: 24, Basilic: 30,
  Naya: 1, 'Récif': 2, 'B-12': 3, Sona: 34, Zip: 35, 'VYE GOLD': 32, // V14c : les six Volt
  'Big-O': 6, Flare: 7, 'Mèche': 36, Basalte: 37, // V14c Lot 2 : les quatre Braise
  Sylla: 8, Soren: 10, Pix: 11, 'Sélène': 38, Velours: 39, Nyx: 51 } // V14c Lot 3 : les six Minuit
const SIG = { HYE: 'hye', Rox: 'phx', 'Râjah': 'claw', 'Kaïros': 'ecl', Miro: 'mir', 'Prof. Pschitt': 'psc', Rivet: 'riv', 'Fêlure': 'fel', Dalle: 'dal', Basilic: 'bas',
  Naya: 'nay', 'Récif': 'rec', 'B-12': 'bot', Sona: 'son', Zip: 'zip', 'VYE GOLD': 'vye',
  'Big-O': 'big', Flare: 'flr', 'Mèche': 'mec', Basalte: 'bsl',
  Sylla: 'syl', Soren: 'sor', Pix: 'pix', 'Sélène': 'sel', Velours: 'vel', Nyx: 'nyx' }
const NEUTRE = 12 // carte sans signature : adversaire neutre (Sylla, n° 8, est animée depuis le Lot 3)

let srv, browser, base
test.before(async () => {
  if (!playwright) return
  srv = await serveur(); base = `http://127.0.0.1:${srv.address().port}`
  const opts = { args: ['--autoplay-policy=no-user-gesture-required'] }
  try { browser = await playwright.chromium.launch(opts) } catch { browser = await playwright.chromium.launch({ ...opts, channel: 'chrome' }) }
})
test.after(async () => { await browser?.close(); srv?.close() })

async function page(viewport = { width: 375, height: 812 }) {
  const ctx = await browser.newContext({ viewport, hasTouch: viewport.width < 768 })
  const p = await ctx.newPage(), erreurs = []
  p.on('pageerror', e => erreurs.push(e.message))
  await p.addInitScript(AUDIO)
  await p.goto(base + '/jeu/?invite=1')
  await p.waitForFunction(() => window.__T && document.querySelector('[data-a=quick]'))
  await p.evaluate(() => { window.__T.S.speed = 1 })
  return { p, erreurs, ctx }
}
const skip = () => !playwright && 'Playwright absent : npm install dans tests/ ou PLAYWRIGHT_DIR'
// Playwright est obligatoire : sans lui, ce test échoue (les tests visuels ne sont jamais ignorés en silence)
test('Playwright est installé (obligatoire pour la validation navigateur)', () => assert.ok(playwright, 'Playwright absent : npm install dans tests/ (ou PLAYWRIGHT_DIR) puis npx playwright install chromium'))

test('version 14c affichée (accueil et jeu) ; mode Réalisateur absent du jeu normal', { skip: skip() }, async () => {
  const { p, ctx } = await page()
  assert.match(await p.locator('.city6 small').innerText(), /14c/)
  assert.equal(await p.evaluate(() => !!document.querySelector('script[src*=realisateur]') || !!window.BITUME), false)
  await p.goto(base + '/index.html')
  assert.match(await p.locator('header b').innerText(), /V14c/)
  await ctx.close()
})

test('appui long en combat : texte non sélectionnable sur le plateau, menus inchangés', { skip: skip() }, async () => {
  const { p, ctx } = await page()
  await p.click('[data-a=quick]')
  await p.waitForSelector('#myHand .card')
  const us = await p.evaluate(() => ['#app', '#clash', '#myHand .card', '#ov'].map(s => getComputedStyle(document.querySelector(s)).userSelect))
  assert.deepEqual(us, ['none', 'none', 'none', 'auto'])
  await ctx.close()
})

for (const [nom, id] of Object.entries(DIX)) {
  test(`${nom} : manche gagnée avec sa signature, puis son K.-O., sans erreur`, { skip: skip() }, async () => {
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

test('double entrée : les deux personnages entrent ensemble, une seule bulle à la fois', { skip: skip() }, async () => {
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

test('Fêlure : silence bref au K.-O., le son revient (fin normale, toucher, bouton Son)', { skip: skip() }, async () => {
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

test('volume maître : Son coupé = 0 partout, Son rétabli = 1, aucune coupure Fêlure si Son coupé', { skip: skip() }, async () => {
  const { p, ctx } = await page()
  await p.click('#sndBtn')
  const r = await p.evaluate(async () => { const T = window.__T; __A.log = []; const coupe = { muet: T.S.muted, gain: __A.master?.gain.value ?? 0 }; await T.ko({ atk: 44, def: 1 }); return { coupe, suspensions: __A.log.length } })
  await p.click('#sndBtn')
  const apres = await p.evaluate(() => ({ muet: window.__T.S.muted, gain: __A.master.gain.value }))
  assert.equal(r.coupe.muet, true); assert.equal(r.coupe.gain, 0); assert.equal(r.suspensions, 0)
  assert.deepEqual(apres, { muet: false, gain: 1 })
  await ctx.close()
})

test('PC 16:9 : manche Basilic contre Miro sans erreur', { skip: skip() }, async () => {
  const { p, erreurs, ctx } = await page({ width: 1280, height: 720 })
  await p.evaluate(() => { window.__T.S.speed = 3 })
  await p.evaluate(() => window.__T.manche({ atk: 30, def: 9, myV: 12 }))
  assert.deepEqual(erreurs, [])
  await ctx.close()
})

// V14c — les effets de pouvoir suivent exactement le moteur (pouvoir réellement appliqué par resolve)
async function manche(p, o) { // renvoie les classes vues pendant la manche
  return p.evaluate(async o => {
    const vu = new Set(), txt = new Set()
    const ob = new MutationObserver(() => document.querySelectorAll('#clash .sig14 *, #clash .vtag14 *').forEach(e => { vu.add(e.getAttribute('class') || ''); if (e.children.length === 0 && e.textContent.trim()) txt.add(e.textContent.trim()) }))
    ob.observe(document.body, { subtree: true, childList: true })
    window.__T.S.speed = 3; await window.__T.manche(o); ob.disconnect()
    return { cls: [...vu].join(' '), txt: [...txt].join(' | ') }
  }, o)
}
test('Volt : Sona pleine puissance et ON AIR seulement si mise ≤ 2 ; Zip EXPRESS seulement si mise ≥ 4', { skip: skip() }, async () => {
  const { p, erreurs, ctx } = await page()
  const s2 = await manche(p, { atk: 34, def: NEUTRE, myV: 2 }), s3 = await manche(p, { atk: 34, def: NEUTRE, myV: 12 })
  assert.match(s2.cls, /onair/); assert.doesNotMatch(s3.cls, /onair/)
  const z4 = await manche(p, { atk: 35, def: NEUTRE, myV: 4 }), z3 = await manche(p, { atk: 35, def: NEUTRE, myV: 3, opV: 0 })
  assert.match(z4.txt, /EXPRESS/); assert.doesNotMatch(z3.txt, /EXPRESS/); assert.match(z3.txt, /LIVRÉ/)
  const stop = await manche(p, { atk: 34, def: 30, myV: 2 }) // Basilic : Stop Pouvoir → pas de ON AIR
  assert.doesNotMatch(stop.cls, /onair/)
  assert.deepEqual(erreurs, []); await ctx.close()
})
test('Volt : Naya et VYE GOLD montrent le Flux rendu en perdant ; B-12 montre son blindage ; Récif marée haute en manche 4', { skip: skip() }, async () => {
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

test('Récif : la marée monte à chaque manche (1 à 4), marée haute seulement en manche 4', { skip: skip() }, async () => {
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
for (const mode of ['Effets réduits (bouton Effets)', 'animations réduites (réglage du téléphone)'])
  test(`Volt en ${mode} : étiquette fixe, aucune animation de signature ni de K.-O., aucune erreur`, { skip: skip() }, async () => {
    const { p, erreurs, ctx } = await page()
    if (mode.startsWith('Effets')) { await p.click('#fxBtn'); assert.equal(await p.evaluate(() => window.__T.S.calm), true) } else await p.emulateMedia({ reducedMotion: 'reduce' })
    for (const id of [1, 2, 3, 34, 35, 32, 6, 7, 36, 37, 8, 10, 11, 38, 39, 51]) {
      const r = await p.evaluate(async id => {
        const vu = { calm: '', sig: 0, tag: 0 }
        const o = new MutationObserver(() => { const c = document.querySelector('.vcalm14'); if (c) vu.calm = c.textContent; if (document.querySelector('#clash .sig14')) vu.sig++; if (document.querySelector('.vtag14')) vu.tag++ })
        o.observe(document.body, { subtree: true, childList: true }); window.__T.S.speed = 3
        await window.__T.manche({ atk: id, def: 50, myV: 12, opV: 0 }); o.disconnect()
        const ko = window.__T.ko({ atk: id, def: 8 }); await new Promise(x => setTimeout(x, 200)); vu.ko = !!document.querySelector('.ko14'); await ko
        return vu
      }, id)
      assert.ok(r.calm.length > 0, 'étiquette fixe pour ' + id); assert.equal(r.sig, 0); assert.equal(r.tag, 0); assert.equal(r.ko, false, 'pas de scène de K.-O. animée')
    }
    assert.deepEqual(erreurs, []); await ctx.close()
  })

// V14c Lot 2 — Braise : les effets de pouvoir suivent le moteur
test('Braise : cloche de Big-O seulement si un pouvoir adverse est réellement bloqué ; Flare pleine lumière seulement à mise 0', { skip: skip() }, async () => {
  const { p, erreurs, ctx } = await page()
  const b1 = await manche(p, { atk: 6, def: 1, myV: 12 }) // Naya a un pouvoir : il est bloqué
  assert.match(b1.cls, /bell/); assert.match(b1.txt, /Pas sur la liste/)
  const b2 = await manche(p, { atk: 6, def: 30, myV: 12 }) // Basilic : Stop Pouvoir des deux côtés, celui de Big-O aussi est bloqué
  assert.doesNotMatch(b2.cls, /bell/)
  const f0 = await manche(p, { atk: 7, def: NEUTRE, myV: 0, opV: 0 }), f3 = await manche(p, { atk: 7, def: NEUTRE, myV: 3, opV: 0 })
  assert.match(f0.cls, /dawn pleine/); assert.doesNotMatch(f3.cls, /dawn pleine/)
  assert.deepEqual(erreurs, []); await ctx.close()
})
test('Braise : Mèche renvoie la brûlure réellement infligée en perdant ; Basalte fend sa carapace seulement en revanche', { skip: skip() }, async () => {
  const { p, erreurs, ctx } = await page()
  const m = await manche(p, { atk: 36, def: 50, myV: 0, opV: 12 }) // Mèche perd contre Kaïros (12 PV) : Brûlure 2
  assert.match(m.txt, /−2/); assert.match(m.cls, /couve/)
  const b1 = await manche(p, { atk: 37, def: NEUTRE, myV: 12, prev: 'l' }), b0 = await manche(p, { atk: 37, def: NEUTRE, myV: 12, prev: 'w' })
  assert.match(b1.cls, /carapace/); assert.match(b1.cls, /coulee large/); assert.doesNotMatch(b0.cls, /carapace/)
  assert.deepEqual(erreurs, []); await ctx.close()
})
test('bluff : pendant le choix (adversaire déjà engagé), aucun effet, bulle, entrée ou étiquette ne s\'affiche', { skip: skip() }, async () => {
  const { p, erreurs, ctx } = await page()
  let vu = null
  for (let essai = 0; essai < 12 && !vu; essai++) {
    await p.goto(p.url()); await p.waitForFunction(() => window.__T && document.querySelector('[data-a=quick]'))
    await p.click('[data-a=quick]')
    await p.waitForFunction(() => window.__T.S.phase === 'myPick', null, { timeout: 15000 })
    vu = await p.evaluate(() => window.__T.S.op.pend ? { sig: document.querySelectorAll('.sig14,.vtag14,.vcalm14,.bub14,.ko14').length, entree: document.querySelectorAll('.in14,[class*="ak-"]').length } : null)
  }
  assert.ok(vu, 'situation « adversaire engagé, à moi de choisir » obtenue')
  assert.deepEqual(vu, { sig: 0, entree: 0 })
  assert.deepEqual(erreurs, []); await ctx.close()
})

// V14c Lot 3 — Minuit : les effets de pouvoir suivent le moteur (valeurs réellement appliquées)
test('Minuit : Sylla voit la carte adverse seulement en réponse ; la portée « fortissimo » de Pix seulement quand elle est en retard (aucune lune)', { skip: skip() }, async () => {
  const { p, erreurs, ctx } = await page()
  const s2 = await manche(p, { atk: 8, def: NEUTRE, myV: 12, second: true }), s1 = await manche(p, { atk: 8, def: NEUTRE, myV: 12 })
  assert.match(s2.cls, /vision/); assert.doesNotMatch(s1.cls, /vision/)
  const p1 = await manche(p, { atk: 11, def: NEUTRE, myV: 12, myHp: 6 }), p0 = await manche(p, { atk: 11, def: NEUTRE, myV: 12 })
  assert.match(p1.cls, /portee/); assert.match(p1.cls, /morsure profonde/); assert.doesNotMatch(p0.cls, /portee/); assert.doesNotMatch(p1.cls + p0.cls, /lune/)
  assert.deepEqual(erreurs, []); await ctx.close()
})
test('Minuit : Soren, Sélène, Velours et Nyx affichent les PV et Flux réellement appliqués', { skip: skip() }, async () => {
  const { p, erreurs, ctx } = await page()
  const so = await manche(p, { atk: 10, def: NEUTRE, myV: 12 }); assert.match(so.txt, /\+2 Flux/); assert.match(so.cls, /souvenir/)
  const se = await manche(p, { atk: 38, def: NEUTRE, myV: 12 }); assert.match(se.txt, /\+2 PV/); assert.match(se.txt, /−1 Flux/)
  const ve = await manche(p, { atk: 39, def: NEUTRE, myV: 12 }); assert.match(ve.txt, /\+2 PV/); assert.match(ve.cls, /releve/)
  const ny = await manche(p, { atk: 51, def: NEUTRE, myV: 12 }); assert.match(ny.txt, /\+3 PV/); assert.match(ny.txt, /−2 Flux/); assert.match(ny.cls, /dechire/)
  assert.deepEqual(erreurs, []); await ctx.close()
})

// V14c Lot 3 — complément après audit : valeurs réellement appliquées selon le terrain et le Flux disponible (aucun calcul dupliqué)
const VENIN = 7, SPECTRE = 5 // terrain() : 7 = pas de soin ; 5 = effets de victoire doublés
test('Minuit : Sélène sur terrain normal, Venin (soin neutralisé) et Spectre (effet doublé)', { skip: skip() }, async () => {
  const { p, erreurs, ctx } = await page()
  const n = await manche(p, { atk: 38, def: NEUTRE, myV: 12 }); assert.match(n.txt, /\+2 PV/); assert.match(n.txt, /−1 Flux/)
  const v = await manche(p, { atk: 38, def: NEUTRE, myV: 12, terrain: VENIN }); assert.doesNotMatch(v.txt, /PV/); assert.match(v.txt, /−1 Flux/)
  const s = await manche(p, { atk: 38, def: NEUTRE, myV: 12, terrain: SPECTRE }); assert.match(s.txt, /\+4 PV/); assert.match(s.txt, /−2 Flux/)
  assert.deepEqual(erreurs, []); await ctx.close()
})
test('Minuit : Velours avec soin autorisé puis neutralisé (Venin)', { skip: skip() }, async () => {
  const { p, erreurs, ctx } = await page()
  const a = await manche(p, { atk: 39, def: NEUTRE, myV: 12 }); assert.match(a.txt, /\+2 PV/); assert.match(a.cls, /releve/)
  const b = await manche(p, { atk: 39, def: NEUTRE, myV: 12, terrain: VENIN }); assert.doesNotMatch(b.txt, /PV/); assert.doesNotMatch(b.cls, /releve/)
  assert.deepEqual(erreurs, []); await ctx.close()
})
test('Minuit : Nyx retire seulement le Flux que l\'adversaire possède encore (2, 1 ou 0), et le double sur terrain Spectre', { skip: skip() }, async () => {
  const { p, erreurs, ctx } = await page()
  const r2 = await manche(p, { atk: 51, def: NEUTRE, myV: 12, opV: 0 }), r1 = await manche(p, { atk: 51, def: NEUTRE, myV: 12, opV: 11 }), r0 = await manche(p, { atk: 51, def: NEUTRE, myV: 12, opV: 12 })
  assert.match(r2.txt, /−2 Flux/); assert.match(r1.txt, /−1 Flux/); assert.doesNotMatch(r0.txt, /Flux/)
  ;[r2, r1, r0].forEach(r => assert.match(r.txt, /\+3 PV/))
  const sp = await manche(p, { atk: 51, def: NEUTRE, myV: 12, opV: 0, terrain: SPECTRE }) // Spectre : effet de victoire doublé
  assert.match(sp.txt, /\+6 PV/); assert.match(sp.txt, /−4 Flux/)
  assert.deepEqual(erreurs, []); await ctx.close()
})
test('Minuit : Soren contre Rox, Dalle et Fêlure — le miroir reflète la carte adverse, chaque éclat en emporte un morceau, +2 Flux', { skip: skip() }, async () => {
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
test('Soren en Effets réduits : miroir fixe avec le reflet central, sans animation', { skip: skip() }, async () => {
  const { p, erreurs, ctx } = await page()
  await p.click('#fxBtn')
  const r = await p.evaluate(async () => {
    let vu = null; const o = new MutationObserver(() => { const c = document.querySelector('.vcalm14.sorcalm'); if (c && !vu) vu = { reflet: c.querySelector('.reflet')?.style.backgroundImage || '', sig: document.querySelectorAll('#clash .sig14').length, anim: getComputedStyle(c).animationName } })
    o.observe(document.body, { subtree: true, childList: true }); window.__T.S.speed = 3; await window.__T.manche({ atk: 10, def: 24, myV: 12 }); o.disconnect(); return vu
  })
  assert.ok(r && /url\(/.test(r.reflet)); assert.equal(r.sig, 0); assert.equal(r.anim, 'none')
  assert.deepEqual(erreurs, []); await ctx.close()
})
test('bluff : écran de choix avec chacun des six Minuit, adversaire engagé — aucun effet, bulle, entrée ni étiquette', { skip: skip() }, async () => {
  const { p, erreurs, ctx } = await page()
  for (const id of [8, 10, 11, 38, 39, 51]) {
    const vu = await p.evaluate(async id => { window.__T.choix({ atk: id, def: 12, opV: 6 }); await new Promise(r => setTimeout(r, 900)); return { fx: document.querySelectorAll('.sig14,.vtag14,.vcalm14,.bub14,.ko14,.in14,[class*="ak-"]').length, phase: window.__T.S.phase } }, id)
    assert.deepEqual(vu, { fx: 0, phase: 'myPick' }, 'personnage ' + id)
  }
  assert.deepEqual(erreurs, []); await ctx.close()
})

// BITUME — tests navigateur (Playwright) : son réel du K.-O. d'Omega (AUDIO-OMEGA-001).
// Un analyseur Web Audio écoute la sortie du jeu ; silence = sous −50 dBFS. Le grand Ω doit sonner, après un silence d'anticipation.
'use strict'
const test = require('node:test'), assert = require('node:assert/strict')
const { installer, page, opts } = require('./navigateur-outils.cjs')
installer(test)

const ecoute = (p, o) => p.evaluate(async ({ vit, muet, passe }) => {
  const T = window.__T; T.S.speed = 1; await T.manche({ atk: 19, def: 19, myV: 12 }) // réveille l'audio du jeu
  const an = __A.ac.createAnalyser(); an.fftSize = 2048; __A.master.connect(an)
  T.S.speed = vit; T.S.muted = muet
  const buf = new Float32Array(2048), pts = [], ev = {}, t0 = performance.now(); let go = true
  const loop = () => { const n = performance.now() - t0; an.getFloatTimeDomainData(buf); let e = 0; for (const v of buf) e += v * v; pts.push([n, 20 * Math.log10(Math.sqrt(e / buf.length) || 1e-6)])
    const k = document.querySelector('.ko14'), g = document.querySelector('.grandomega'); if (k && ev.ko == null) ev.ko = n; if (!k && ev.ko != null && ev.fin == null) ev.fin = n
    if (g && ev.omega == null && +getComputedStyle(g).opacity > .5) ev.omega = n; if (go) setTimeout(loop, 20) }
  loop()
  const ko = T.ko({ atk: 52, def: 19 }); if (passe) { await new Promise(r => setTimeout(r, 900)); document.querySelector('.ko14')?.click(); ev.passe = performance.now() - t0 }
  await ko; await new Promise(r => setTimeout(r, passe ? 2600 : 200)); go = false; T.S.muted = false; T.S.speed = 1
  return { pts, ev }
}, o)
const fort = (pts, a, z) => pts.filter(([t, db]) => t >= a && t <= z && db > -50)

for (const vit of [1, 2]) test(`Omega : le grand Ω sonne à son apparition, après un silence d'anticipation (vitesse ×${vit})`, opts(), async () => {
  const { p, erreurs, ctx } = await page()
  const { pts, ev } = await ecoute(p, { vit, muet: false })
  assert.ok(ev.omega != null, 'grand Ω jamais visible')
  assert.ok(fort(pts, ev.omega - 250 / vit, ev.omega + 250 / vit).length > 0, 'aucun son au grand Ω')
  // en ×2, les sons d'ouverture du K.-O. (moteur, non accélérés) recouvrent l'attente : l'anticipation silencieuse n'est garantie qu'en vitesse normale
  if (vit === 1) assert.equal(fort(pts, ev.omega - 700, ev.omega - 350).length, 0, 'plus de silence avant le grand Ω')
  assert.deepEqual(erreurs, []); await ctx.close()
})
test('Omega : aucun son quand Son est coupé, et rien ne sonne après un K.-O. passé', opts(), async () => {
  const { p, erreurs, ctx } = await page()
  const m = await ecoute(p, { vit: 1, muet: true })
  assert.equal(fort(m.pts, m.ev.ko, m.ev.fin).length, 0, 'son entendu alors que Son est coupé')
  const s = await ecoute(p, { vit: 1, muet: false, passe: true })
  assert.equal(fort(s.pts, s.ev.passe + 600, s.ev.passe + 2500).length, 0, 'le son du grand Ω part après le passage du K.-O.')
  assert.deepEqual(erreurs, []); await ctx.close()
})

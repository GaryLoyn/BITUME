// BITUME — tests navigateur (Playwright) : Effets réduits et animations réduites pour tous les personnages des clans (étiquette fixe, aucune animation).
'use strict'
const test = require('node:test'), assert = require('node:assert/strict')
const { installer, page, manche, opts, playwright, DIX, SIG, NEUTRE, VENIN, SPECTRE } = require('./navigateur-outils.cjs')
installer(test)
for (const mode of ['Effets réduits (bouton Effets)', 'animations réduites (réglage du téléphone)'])
  test(`Volt en ${mode} : étiquette fixe, aucune animation de signature ni de K.-O., aucune erreur`, opts(), async () => {
    const { p, erreurs, ctx } = await page()
    if (mode.startsWith('Effets')) { await p.click('#fxBtn'); assert.equal(await p.evaluate(() => window.__T.S.calm), true) } else await p.emulateMedia({ reducedMotion: 'reduce' })
    for (const id of [1, 2, 3, 34, 35, 32, 6, 7, 36, 37, 8, 10, 11, 38, 39, 51, 12, 13, 14, 15, 40, 52]) {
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
test('Braise : cloche de Big-O seulement si un pouvoir adverse est réellement bloqué ; Flare pleine lumière seulement à mise 0', opts(), async () => {
  const { p, erreurs, ctx } = await page()
  const b1 = await manche(p, { atk: 6, def: 1, myV: 12 }) // Naya a un pouvoir : il est bloqué
  assert.match(b1.cls, /bell/); assert.match(b1.txt, /Pas sur la liste/)
  const b2 = await manche(p, { atk: 6, def: 30, myV: 12 }) // Basilic : Stop Pouvoir des deux côtés, celui de Big-O aussi est bloqué
  assert.doesNotMatch(b2.cls, /bell/)
  const f0 = await manche(p, { atk: 7, def: NEUTRE, myV: 0, opV: 0 }), f3 = await manche(p, { atk: 7, def: NEUTRE, myV: 3, opV: 0 })
  assert.match(f0.cls, /dawn pleine/); assert.doesNotMatch(f3.cls, /dawn pleine/)
  assert.deepEqual(erreurs, []); await ctx.close()
})

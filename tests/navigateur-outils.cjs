// BITUME — outils communs des tests navigateur (Playwright) : serveur local, navigateur, page(), manche(), constantes.
// Chaque fichier de test appelle installer(test) : il lance son propre navigateur (les fichiers s'exécutent en parallèle).
// Lancer : node --test tests/   (Playwright : npm install dans tests/, ou PLAYWRIGHT_DIR=<dossier node_modules contenant playwright>)
// Le jeu est servi localement en mode invité ; jeu.js reçoit en mémoire seulement une ligne de test (rien n'est modifié sur le disque).
'use strict'
const assert = require('node:assert/strict')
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
  Sylla: 8, Soren: 10, Pix: 11, 'Sélène': 38, Velours: 39, Nyx: 51, // V14c Lot 3 : les six Minuit
  Knox: 12, 'Zéna': 13, Gator: 14, 'Aéro': 15, Tache: 40, Omega: 52 } // V14c Lot 4 : les six Acide
const SIG = { HYE: 'hye', Rox: 'phx', 'Râjah': 'claw', 'Kaïros': 'ecl', Miro: 'mir', 'Prof. Pschitt': 'psc', Rivet: 'riv', 'Fêlure': 'fel', Dalle: 'dal', Basilic: 'bas',
  Naya: 'nay', 'Récif': 'rec', 'B-12': 'bot', Sona: 'son', Zip: 'zip', 'VYE GOLD': 'vye',
  'Big-O': 'big', Flare: 'flr', 'Mèche': 'mec', Basalte: 'bsl',
  Sylla: 'syl', Soren: 'sor', Pix: 'pix', 'Sélène': 'sel', Velours: 'vel', Nyx: 'nyx',
  Knox: 'knx', 'Zéna': 'zen', Gator: 'gat', 'Aéro': 'aer', Tache: 'tac', Omega: 'omg' }
const NEUTRE = 19 // Lync : sans signature, pouvoir de revanche inactif dans les scènes (Sylla puis Knox sont animés)

let srv, browser, base
function installer(test) {
test.before(async () => {
  if (!playwright) return
  srv = await serveur(); base = `http://127.0.0.1:${srv.address().port}`
  const opts = { args: ['--autoplay-policy=no-user-gesture-required'] }
  try { browser = await playwright.chromium.launch(opts) } catch { browser = await playwright.chromium.launch({ ...opts, channel: 'chrome' }) }
})
test.after(async () => { await browser?.close(); srv?.close() })
}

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
async function manche(p, o) { // renvoie les classes vues pendant la manche
  return p.evaluate(async o => {
    const vu = new Set(), txt = new Set()
    const ob = new MutationObserver(() => document.querySelectorAll('#clash .sig14 *, #clash .vtag14 *').forEach(e => { vu.add(e.getAttribute('class') || ''); if (e.children.length === 0 && e.textContent.trim()) txt.add(e.textContent.trim()) }))
    ob.observe(document.body, { subtree: true, childList: true })
    window.__T.S.speed = 3; await window.__T.manche(o); ob.disconnect()
    return { cls: [...vu].join(' '), txt: [...txt].join(' | ') }
  }, o)
}
const VENIN = 7, SPECTRE = 5 // terrain() : 7 = pas de soin ; 5 = effets de victoire doublés
const LIMITE = 90000 // délai individuel d'un test navigateur (la suite entière : 360 s, voir .github/workflows/tests.yml)
const opts = () => ({ skip: skip(), timeout: LIMITE })
module.exports = { installer, page, manche, skip, opts, playwright: () => playwright, base: () => base, DIX, SIG, NEUTRE, VENIN, SPECTRE }

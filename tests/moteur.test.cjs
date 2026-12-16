// BITUME — tests du moteur (règles, PV, Flux, dégâts, XP, sauvegardes) sur le vrai jeu/jeu.js.
// Lancer : node --test tests/      ·  Mettre à jour la référence (seulement après un changement de règles VOULU) : BITUME_MAJ=1 node --test tests/
'use strict'
const test = require('node:test'), assert = require('node:assert/strict')
const fs = require('fs'), path = require('path'), crypto = require('crypto')
const { charger, duelComplet } = require('./moteur.cjs')

const REF = path.join(__dirname, 'reference', 'duels-10000.json')
const N = Number(process.env.BITUME_DUELS || 10000)

test('catalogue, constantes et trente-deux personnages animés (dix + six Volt + quatre Braise + six Minuit + six Acide)', () => {
  const { B } = charger()
  assert.equal(B.VERSION, '14c')
  assert.equal(B.CARDS.length, 57)
  assert.deepEqual([...B.XP_REQ], [0, 40, 100, 180])
  assert.deepEqual({ ...B.REWARD }, { win: 30, draw: 15, lose: 10 })
  assert.deepEqual([...B.START_OWNED], [0, 1, 4, 5, 8, 9, 12, 13])
  assert.equal(B.DEFAULT_XP[0], 0, 'HYE commence à 0 XP')
  B.START_OWNED.slice(1).forEach(i => assert.equal(B.DEFAULT_XP[i], 40))
  const sigs = Object.fromEntries(Object.entries(B.PERSO14).map(([i, p]) => [B.CARDS[i].n, p.sig]))
  assert.deepEqual(sigs, { HYE: 'hye', Rox: 'phx', 'Râjah': 'claw', 'Kaïros': 'ecl', Miro: 'mir', 'Prof. Pschitt': 'psc', Rivet: 'riv', 'Fêlure': 'fel', Dalle: 'dal', Basilic: 'bas',
    Naya: 'nay', 'Récif': 'rec', 'B-12': 'bot', Sona: 'son', Zip: 'zip', 'VYE GOLD': 'vye', // V14c : clan Volt (jeu/clans/volt.js)
    'Big-O': 'big', Flare: 'flr', 'Mèche': 'mec', Basalte: 'bsl', // V14c Lot 2 : clan Braise (jeu/clans/braise.js)
    Sylla: 'syl', Soren: 'sor', Pix: 'pix', 'Sélène': 'sel', Velours: 'vel', Nyx: 'nyx', // V14c Lot 3 : clan Minuit (jeu/clans/minuit.js)
    Knox: 'knx', 'Zéna': 'zen', Gator: 'gat', 'Aéro': 'aer', Tache: 'tac', Omega: 'omg' }) // V14c Lot 4 : clan Acide (jeu/clans/acide.js)
  Object.values(B.PERSO14).forEach(p => ['in', 'atk', 'win', 'lose'].forEach(k => assert.equal(p[k].length, 2, 'réplique fr + en')))
})

test('illustrations : chaque carte, à chaque niveau (et en édition ALT), pointe vers une image découpée existante', () => {
  const { B } = charger(), vues = new Set()
  const verifier = (style, quoi) => {
    const m = /url\(([^)]+)\)/.exec(style); assert.ok(m, 'pas d\'image pour ' + quoi)
    assert.ok(fs.existsSync(path.join(__dirname, '..', 'jeu', m[1])), `image absente pour ${quoi} : ${m[1]}`); vues.add(m[1])
  }
  for (const c of B.CARDS) {
    if (c.myth) { verifier(B.skin(B.makeCardInstance(c.i)), c.n); continue }
    for (let l = 1; l <= c.maxLvl; l++) verifier(B.skin(B.makeCardInstance(c.i, l)), `${c.n} ${l}★`)
    if (c.i >= 16 && c.i < 32 && c.maxLvl === 3) verifier(B.skin7({ ...B.makeCardInstance(c.i, 3), lvl: 3 }, true), c.n + ' ALT')
  }
  assert.ok(vues.size > 150, 'nombre d\'images distinctes : ' + vues.size)
})

test('sauvegarde : nouveau joueur', () => {
  const { B } = charger()
  assert.deepEqual([...B.save.owned], [...B.START_OWNED])
  assert.equal(B.save.money, 60)
})

test("sauvegarde : migration de l'ancien format 'bitume-fusion'", () => {
  const { B, store } = charger({ store: { 'bitume-fusion': { owned: [0, 1, 2, 3], deck: [0, 1, 2, 3], money: 777, w: 5, l: 2 } } })
  assert.deepEqual([...B.save.owned], [0, 1, 2, 3])
  assert.equal(B.save.money, 777)
  assert.equal(B.save.w, 5)
  assert.equal(B.save.xp[1], 40)
  assert.equal(B.save.xp[4], 0)
  assert.ok(store['bitume-v2'], 'la sauvegarde migrée est écrite')
})

test('sauvegarde : une partie existante est relue sans perte', () => {
  const { B: A } = charger()
  const avant = structuredClone({ ...A.save, money: 4321, w: 99, owned: [...A.save.owned, 20], xp: { ...A.save.xp, 0: 150 } })
  const { B } = charger({ store: { 'bitume-v2': avant } })
  for (const k of ['money', 'w', 'l']) assert.equal(B.save[k], avant[k], k)
  assert.deepEqual([...B.save.owned], avant.owned)
  assert.equal(B.save.xp[0], 150)
  assert.equal(B.cardLvl(0), 3, 'HYE à 150 XP = 3★')
})

test('duel réel : pièces, victoires et XP écrites dans la sauvegarde', async () => {
  const { B, store } = charger({ seed: 7 })
  const avant = structuredClone(B.save)
  const r = await duelComplet(B)
  const apres = store['bitume-v2']
  assert.ok(apres, 'sauvegarde écrite')
  assert.equal(apres.money - avant.money, r.earned, 'pièces = gain affiché')
  assert.equal(apres.w - avant.w, r.res === 'win' ? 1 : 0)
  assert.equal(apres.l - avant.l, r.res === 'lose' ? 1 : 0)
  const gain = { win: 25, draw: 15, lose: 10 }[r.res]
  B.S.me.hand.filter(c => !c.myth).forEach(c => assert.equal(apres.xp[c.i] - (avant.xp[c.i] || 0), gain, c.n))
  const joues = new Set(B.log11.map(x => x.id))
  joues.forEach(id => assert.equal(apres.v11.stats[id].games, 1, 'statistique de partie pour ' + id))
})

test('progression continue : les cartes évoluent jusqu\'à la limite de 25★, puis le jeu refuse le duel sans rien perdre', async () => {
  const { B } = charger({ seed: 3 })
  let joues = 0
  for (; joues < 300; joues++) {
    const avant = structuredClone(B.save)
    if (!B.legal11(B.save.deck)) break
    const r = await duelComplet(B)
    assert.equal(B.save.money - avant.money, r.earned, 'pièces au duel ' + joues)
    for (const [id, xp] of Object.entries(avant.xp)) assert.ok(B.save.xp[id] >= xp, "l'XP ne baisse jamais")
  }
  assert.ok(joues > 5 && joues < 300, `refus attendu après quelques duels (joués : ${joues})`)
  assert.ok(B.deckStars() > B.MAX_STARS, 'refus dû au dépassement de 25★')
  const figee = JSON.stringify(B.save) // texte : les objets du moteur viennent d'un autre contexte (vm)
  await assert.rejects(duelComplet(B), /Duel refusé/)
  assert.equal(JSON.stringify(B.save), figee, 'un duel refusé ne modifie pas la sauvegarde')
})

test(`${N} duels réels (graine 15) : PV, Flux, dégâts et résultats identiques à la référence`, { timeout: 600000 }, async () => {
  const { B } = charger({ seed: 15 })
  const h = crypto.createHash('sha256'), tot = { win: 0, draw: 0, lose: 0, ko: 0, earned: 0, hp: 0 }
  for (let i = 0; i < N; i++) {
    B.save.xp = { ...B.DEFAULT_XP } // niveaux de départ à chaque duel (sinon l'équipe dépasse 25★ et le jeu refuse le duel)
    const r = await duelComplet(B)
    r.hp.forEach(v => assert.ok(v >= 0, 'PV négatifs au duel ' + i))
    r.volts.forEach(v => assert.ok(v >= 0, 'Flux négatif au duel ' + i))
    assert.ok(r.round >= 1 && r.round <= 4)
    const attendu = r.hp[0] === r.hp[1] ? 'draw' : r.hp[0] > r.hp[1] ? 'win' : 'lose'
    assert.equal(r.res, attendu, 'résultat cohérent avec les PV au duel ' + i)
    tot[r.res]++; tot.earned += r.earned; tot.hp += r.hp[0] + r.hp[1]; if (Math.min(...r.hp) === 0) tot.ko++
    h.update(JSON.stringify(r) + '\n')
  }
  const now = { duels: N, ...tot, empreinte: h.digest('hex') }
  if (N === 10000 && (process.env.BITUME_MAJ || !fs.existsSync(REF))) {
    fs.mkdirSync(path.dirname(REF), { recursive: true })
    fs.writeFileSync(REF, JSON.stringify(now, null, 1) + '\n')
    return
  }
  const ref = JSON.parse(fs.readFileSync(REF, 'utf8'))
  if (ref.duels !== N) return // exécution raccourcie (BITUME_DUELS) : seuls les invariants comptent
  assert.deepEqual(now, ref, 'Les règles ont changé : si c\'est voulu, relancer avec BITUME_MAJ=1')
})

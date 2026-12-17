// BITUME V14c Lot 4 — clan Acide : Knox, Zéna, Gator, Aéro, Tache, Omega (Mythique). Prof. Pschitt reste dans jeu.js, inchangé.
// Les règles ne changent pas : répliques, effets et sons seulement. Les effets de pouvoir lisent ce que le moteur a réellement appliqué.
// Bluff : tout se joue au combat, après la confirmation des deux mises.
// Imprévu décoratif : variante tirée par crypto.getRandomValues, indépendante du hasard du moteur (Math.random : tirages, IA).
'use strict';
(window.BITUME_CLANS14 = window.BITUME_CLANS14 || []).push(({ PERSO14, ANIM14, SONS14, sfx14, dual, S, $ }) => {
  const alea = n => { const a = new Uint32Array(1); if (globalThis.crypto?.getRandomValues) globalThis.crypto.getRandomValues(a); return a[0] % n } // jamais Math.random
  const bulles = n => '<b class="bu"></b>'.repeat(n) // bulles communes au clan
  const tag = (x, html, ms) => {
    const z = $('#cz' + x); if (!z) return
    z.insertAdjacentHTML('beforeend', `<i class="vtag14" aria-hidden="true">${html}</i>`)
    const el = z.lastElementChild; setTimeout(() => el.remove(), ms / S.speed)
  }
  const calme = nom => x => {
    const a = $('#clash .arena'); if (!a) return
    a.insertAdjacentHTML('beforeend', `<i class="vcalm14 acalm14 from${x}" aria-hidden="true">${nom()}</i>`)
    const el = a.lastElementChild; setTimeout(() => el.remove(), 800 / S.speed)
  }
  const vers = g => {
    const ax = g.A.left - g.ar.left + g.A.width / 2, ay = g.A.top - g.ar.top + g.A.height / 2, bx = g.B.left - g.ar.left + g.B.width / 2, by = g.B.top - g.ar.top + g.B.height / 2
    return { ax, ay, bx, by, ang: Math.atan2(by - ay, bx - ax) * 180 / Math.PI, dist: Math.hypot(bx - ax, by - ay) }
  }
  const f = n => n.toFixed(1)
  const svg = (g, d, cls) => `<svg class="${cls}" viewBox="0 0 ${g.ar.width.toFixed(0)} ${g.ar.height.toFixed(0)}" aria-hidden="true"><path pathLength="1" d="${d}"/></svg>`
  const peint = (o, cls) => { if (o.on && o.retire > 0) tag(1 - o.x, `<b class="${cls}">−${o.retire}</b>`, 1400) } // attaque adverse réellement retirée (minimum compris)

  const perso = (id, sig, son, l) => { PERSO14[id] = { in: l[0], atk: l[1], win: l[2], lose: l[3], sig, son: k => sfx14(son, k) } }
  perso(12, 'knx', 'emeute', [['Un, deux… un, deux.', 'One, two… one, two.'], ['Plus fort !', 'Louder!'], ['Le quartier chante avec moi.', 'The block sings with me.'], ['Ampli grillé…', 'Amp\'s fried…']])
  perso(13, 'zen', 'jardin', [['Tout pousse, même ici.', 'Everything grows, even here.'], ['Racines !', 'Roots!'], ['Le béton finit toujours par céder.', 'Concrete always gives in.'], ['Juste une mauvaise herbe…', 'Just a weed…']])
  perso(14, 'gat', 'gueule', [['T\'as entendu ? Sous la grille.', 'Hear that? Under the grate.'], ['Glouglou.', 'Gulp.'], ['Personne ne nage ici.', 'Nobody swims here.'], ['Je retourne au frais.', 'Back to the cool water.']])
  perso(15, 'aer', 'pochoir', [['Signé avant l\'aube.', 'Signed before dawn.'], ['Wildstyle !', 'Wildstyle!'], ['Paris porte ma signature.', 'Paris wears my tag.'], ['Repassé…', 'Gone over…']])
  perso(40, 'tac', 'bombe', [['Peinture fraîche, attention.', 'Wet paint, careful.'], ['Ça tache !', 'That\'ll stain!'], ['Je repasse demain.', 'I\'ll be back tomorrow.'], ['Lessivée…', 'Washed out…']])
  perso(52, 'omg', 'genese', [['Elle a choisi.', 'She chose.'], ['Ce n\'est pas moi, c\'est elle !', 'It\'s not me, it\'s her!'], ['Elle signe toujours la dernière.', 'She always signs last.'], ['Elle s\'ennuie déjà.', 'She\'s bored already.']])

  // ---------- KNOX · FEEDBACK : mur d'amplis, larsen, foule ; il débranche le bonus adverse quand il le coupe vraiment ----------
  ANIM14.knx = {
    entree: true, calme: calme(() => 'FEEDBACK'),
    attaque: (c, o) => {
      const larsen = o.geo ? (v => { let d = `M${f(v.ax)} ${f(v.ay)}`; for (let i = 1; i <= 10; i++) { const t = i / 10, s = (i % 2 ? 1 : -1) * o.geo.A.width * .12; d += ` L${f(v.ax + (v.bx - v.ax) * t - (v.by - v.ay) / v.dist * s)} ${f(v.ay + (v.by - v.ay) * t + (v.bx - v.ax) / v.dist * s)}` } return svg(o.geo, d, 'larsen') })(vers(o.geo)) : ''
      return `<b class="amps"><i></i><i></i><i></i></b>${larsen}` + [0, 1, 2, 3, 4].map(i => `<b class="poing" style="--i:${i}"></b>`).join('') + bulles(2)
    },
    bloque: o => { tag(1 - o.x, `<b class="prise"></b><b class="coupe">${dual('Bonus coupé', 'Bonus cut')}</b>`, 1300); sfx14('debranche', 1) },
    ko: () => Array.from({ length: 6 }, (_, i) => `<b class="compteur" style="left:${8 + i * 15}%;--i:${i}"></b>`).join('') + '<b class="noir"></b>' + Array.from({ length: 7 }, (_, i) => `<b class="poingko" style="left:${6 + i * 14}%;--i:${i}"></b>`).join('')
  }
  // ---------- ZÉNA · IVY : lianes ramifiées qui fleurissent ; une fleur par PV réellement régénéré ----------
  ANIM14.zen = {
    entree: true, calme: calme(() => 'IVY'),
    attaque: () => `<b class="lianes v${alea(3)}">${[0, 1, 2, 3, 4].map(i => `<i style="--i:${i}"></i>`).join('')}</b>` + [0, 1, 2].map(i => `<b class="fleur" style="--i:${i}"></b>`).join('') + bulles(1),
    regen: o => { if (o.add > 0) tag(o.x, `<b class="jardin">${'<i></i>'.repeat(o.add)}</b><b class="mpv">+${o.add} PV</b>`, 1300) },
    ko: () => '<b class="toitsz"></b>' + Array.from({ length: 9 }, (_, i) => `<b class="liane" style="left:${4 + i * 11}%;--i:${i}"></b>`).join('') + Array.from({ length: 12 }, (_, i) => `<b class="fleurko" style="left:${6 + (i * 29) % 88}%;top:${20 + (i * 17) % 50}%;--i:${i}"></b>`).join('')
  }
  // ---------- GATOR · UNDERTOW : grille d'égout, eau verte, mâchoire d'en bas ; en ouverture, l'embuscade ----------
  ANIM14.gat = {
    entree: true, calme: calme(() => 'UNDERTOW'),
    attaque: (c, o) => `<b class="grille"><i></i><i></i></b><b class="eauv"></b><b class="gueule${o.on ? ' embuscade' : ''}"><i></i><i></i></b>` + bulles(2),
    ko: () => '<b class="seinek"></b><b class="ile"></b><b class="gueuleko"><i></i><i></i></b>'
  }
  const jet = o => { if (!o.geo) return ''; const v = vers(o.geo), d = o.geo.A.width * .42, c = Math.cos(v.ang * Math.PI / 180), s = Math.sin(v.ang * Math.PI / 180), x = v.ax + c * d, y = v.ay + s * d // buse au bord de la carte d'Aéro
    return `<b class="jet" style="left:${f(x)}px;top:${f(y)}px;width:${f(v.dist - 2 * d)}px;--ang:${f(v.ang)}deg"></b><b class="pschitt" style="left:${f(x)}px;top:${f(y)}px"></b>` }
  // ---------- AÉRO · WILDSTYLE : pochoir, lettres géométriques qui filent comme un train ; en revanche, la fresque est repassée en grand ----------
  ANIM14.aer = {
    entree: true, calme: calme(() => 'WILDSTYLE'),
    attaque: (c, o) => `${jet(o)}<b class="pochoir"><i>A</i></b><b class="lettres v${alea(3)}">${'AÉRO'.split('').map((l, i) => `<i style="--i:${i}">${l}</i>`).join('')}</b>${o.on ? '<b class="repasse">AÉRO</b>' : ''}`,
    ko: () => '<b class="murk"></b><b class="fresque">AÉRO</b><b class="train"></b>'
  }
  // ---------- TACHE · BOMBE FLUO : éclaboussures et coulures ; l'attaque adverse est recouverte de la baisse réellement appliquée ----------
  ANIM14.tac = {
    entree: true, calme: calme(() => dual('BOMBE FLUO', 'FLUO BOMB')),
    debut: o => peint(o, 'splat'),
    attaque: () => `<b class="bombe v${alea(3)}"></b>` + [0, 1, 2, 3, 4, 5].map(i => `<b class="goutte" style="--i:${i}"></b>`).join('') + [0, 1, 2].map(i => `<b class="coulure" style="--i:${i}"></b>`).join(''),
    ko: () => '<b class="monstre"><i></i><i></i></b><b class="grossecoulure"></b>'
  }
  // ---------- OMEGA · TOXIC GENESIS (Mythique) : la peinture vivante agit seule et signe « Ω » ; baisse d'attaque réelle ----------
  ANIM14.omg = {
    entree: true, calme: calme(() => 'TOXIC GENESIS'),
    debut: o => peint(o, 'splat omega'),
    attaque: (c, o) => {
      const vivante = o.geo ? (v => { let d = `M${f(v.ax)} ${f(v.ay + o.geo.A.height * .3)}`; for (let i = 1; i <= 6; i++) { const t = i / 6, s = Math.sin(i * 1.7) * o.geo.A.width * .25; d += ` Q${f(v.ax + (v.bx - v.ax) * (t - .08) + s)} ${f(v.ay + (v.by - v.ay) * (t - .08) - s)} ${f(v.ax + (v.bx - v.ax) * t)} ${f(v.ay + (v.by - v.ay) * t)}` } return svg(o.geo, d, 'vivante') })(vers(o.geo)) : ''
      return `${vivante}<b class="signe v${alea(3)}">Ω</b><b class="rire">HA HA</b>` + bulles(3)
    },
    koSon: { son: 'omegako', t: .64 }, // le grand Ω : impact après le silence d'anticipation
    ko: () => Array.from({ length: 5 }, (_, i) => `<b class="entrepot" style="left:${4 + i * 19}%;--i:${i}"><i>Ω</i></b>`).join('') + '<b class="grandomega">Ω</b>' + [-.33, -.24, .24, .33].map((x, i) => `<b class="corrode" style="--x:${x};--i:${i}"></b>`).join('')
  }

  // ---------- Sons (synthèse, muets si Son coupé ou Effets réduits, via sfx14) ----------
  const fizz = (noise, at) => noise('highpass', 5000, 7000, .7, .07, at, .3, .02, 60) // pétillement commun au clan Acide
  SONS14.emeute = ({ noise, tone }) => { tone('sine', 900, 900, .03, 0, .05, .004); tone('sine', 900, 900, .03, .14, .05, .004); tone('sine', 1200, 2400, .022, .3, .35, .08, 7, 30, 3500); noise('bandpass', 700, 900, .7, .16, .35, .5, .12); fizz(noise, .55); tone('sine', 70, 45, .2, .66, .25, .005) } // larsen doux (niveau bas), foule
  SONS14.debranche = ({ noise, tone }) => { noise('bandpass', 2000, 600, 2, .2, 0, .08, .002); tone('sine', 220, 60, .08, .05, .25, .01) }
  SONS14.jardin = ({ noise, tone }) => { for (const at of [.05, .18, .3]) noise('bandpass', 1400, 900, 3, .14, at, .05, .003); noise('lowpass', 1800, 700, .7, .1, .3, .35, .1); for (const [at, fq] of [[.55, 880], [.62, 1175], [.7, 1320]]) tone('sine', fq, fq * 1.5, .04, at, .08, .005); fizz(noise, .6) }
  SONS14.gueule = ({ noise, tone }) => { tone('sine', 1500, 1400, .03, 0, .05, .004); tone('sine', 45, 38, .22, .1, .5, .1); fizz(noise, .4); noise('lowpass', 1200, 150, 1, .38, .64, .1, .002); tone('sine', 110, 50, .3, .64, .2, .003) }
  SONS14.pochoir = ({ noise, tone }) => { for (const at of [0, .07]) noise('bandpass', 3000, 3000, 6, .15, at, .03, .002); noise('highpass', 3000, 5000, .7, .2, .12, .22, .01); noise('lowpass', 500, 300, .8, .14, .35, .45, .1, 8); fizz(noise, .6); tone('sine', 80, 50, .18, .66, .25, .005) }
  SONS14.bombe = ({ noise, tone }) => { for (const at of [0, .06, .12]) noise('bandpass', 3200, 3200, 6, .14, at, .03, .002); noise('highpass', 2500, 4500, .7, .22, .2, .3, .01); noise('lowpass', 900, 200, .9, .34, .62, .12, .002); fizz(noise, .66) }
  SONS14.omegako = ({ noise, tone }) => { const v = 1 / S.speed // grand Ω : impact grave et métallique, crépitement corrosif, extinction toxique
    tone('sine', 62, 30, .34, 0, .55 * v, .003); noise('lowpass', 900, 80, .9, .3, 0, .3 * v, .002); tone('triangle', 523, 515, .05, 0, .7 * v, .002); tone('sine', 1397, 1380, .03, 0, .5 * v, .002)
    for (const at of [.14, .21, .27, .36, .42, .5]) noise('bandpass', 4200, 3000, 4, .09, at * v, .035 * v, .002)
    tone('sawtooth', 170, 38, .045, .45 * v, .55 * v, .05, 0, 0, 700); noise('lowpass', 900, 120, .8, .08, .45 * v, .55 * v, .05) }
  SONS14.genese = ({ noise, tone }) => { noise('lowpass', 300, 800, .7, .22, 0, .55, .2, 7); for (const [at, fq] of [[.42, 300], [.5, 360], [.58, 300]]) tone('sawtooth', fq, fq * .7, .045, at, .07, .01, 0, 0, 1500); fizz(noise, .55); tone('sine', 55, 35, .28, .66, .35, .005) }
})

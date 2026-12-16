// BITUME V14c Lot 3 — clan Minuit : Sylla, Soren, Pix, Sélène, Velours, Nyx (Mythique). Miro reste dans jeu.js, inchangé.
// Les règles ne changent pas : répliques, effets et sons seulement. Les effets de pouvoir lisent ce que resolve() a réellement appliqué.
// Bluff : tout se joue au combat, après la confirmation des deux mises.
'use strict';
(window.BITUME_CLANS14 = window.BITUME_CLANS14 || []).push(({ PERSO14, ANIM14, SONS14, sfx14, skin, dual, S, $ }) => {
  const etoiles = n => '<b class="et"></b>'.repeat(n) // petites étoiles communes au clan
  const tag = (x, html, ms) => {
    const z = $('#cz' + x); if (!z) return
    z.insertAdjacentHTML('beforeend', `<i class="vtag14" aria-hidden="true">${html}</i>`)
    const el = z.lastElementChild; setTimeout(() => el.remove(), ms / S.speed)
  }
  const calme = nom => x => {
    const a = $('#clash .arena'); if (!a) return
    a.insertAdjacentHTML('beforeend', `<i class="vcalm14 mcalm14 from${x}" aria-hidden="true">${nom()}</i>`)
    const el = a.lastElementChild; setTimeout(() => el.remove(), 800 / S.speed)
  }
  const vers = g => {
    const ax = g.A.left - g.ar.left + g.A.width / 2, ay = g.A.top - g.ar.top + g.A.height / 2, bx = g.B.left - g.ar.left + g.B.width / 2, by = g.B.top - g.ar.top + g.B.height / 2
    return { ax, ay, bx, by, ang: Math.atan2(by - ay, bx - ax) * 180 / Math.PI, dist: Math.hypot(bx - ax, by - ay) }
  }
  const f = n => n.toFixed(1)
  const dime = (o, extra = '') => { // PV rendus et Flux retiré, valeurs réellement appliquées par le jeu
    if (o.soin > 0) tag(o.x, `${extra}<b class="mpv">+${o.soin} PV</b>`, 1300)
    if (o.vol > 0) tag(1 - o.x, `<b class="mflux">−${o.vol} Flux</b>`, 1300)
  }

  const perso = (id, sig, son, l) => { PERSO14[id] = { in: l[0], atk: l[1], win: l[2], lose: l[3], sig, son: k => sfx14(son, k) } }
  perso(8, 'syl', 'astral', [['Je t\'attendais.', 'I was expecting you.'], ['Écrit dans les étoiles.', 'Written in the stars.'], ['Je l\'avais vu.', 'I saw it coming.'], ['Le ciel s\'est trompé…', 'The sky was wrong…']])
  perso(10, 'sor', 'miroir', [['Mon nom me revient.', 'My name comes back to me.'], ['À genoux devant ton reflet.', 'Kneel before your reflection.'], ['Un souvenir de plus.', 'One more memory.'], ['Le miroir ment.', 'The mirror lies.']])
  perso(11, 'pix', 'refrain', [['Il est minuit.', 'It\'s midnight.'], ['Premier refrain !', 'First chorus!'], ['Rappel ?', 'Encore?'], ['Fausse note…', 'Wrong note…']])
  perso(38, 'sel', 'harpe', [['La lune réclame son dû.', 'The moon wants its due.'], ['Paie la dîme.', 'Pay the tithe.'], ['Merci pour l\'offrande.', 'Thank you for the offering.'], ['La marée reviendra.', 'The tide will return.']])
  perso(39, 'vel', 'rideau', [['Par ici… ou par là.', 'This way… or that.'], ['Rideau !', 'Curtain!'], ['Personne ne m\'a vu entrer.', 'Nobody saw me come in.'], ['Mauvaise porte.', 'Wrong door.']])
  perso(51, 'nyx', 'cabaret', [['La salle est comble.', 'Full house tonight.'], ['Éteignez les lumières.', 'Lights out.'], ['Merci pour ce souvenir.', 'Thank you for the memory.'], ['Le spectacle continue.', 'The show goes on.']])

  // ---------- SYLLA · ASTRAL : constellation jusqu'à l'adversaire ; en réponse, la fumée dessine d'abord sa carte ----------
  ANIM14.syl = {
    entree: true, calme: calme(() => 'ASTRAL'),
    attaque: (c, o) => {
      let ciel = ''
      if (o.geo) {
        const v = vers(o.geo), n = 6, pts = Array.from({ length: n }, (_, i) => { const t = i / (n - 1), s = Math.sin(i * 2.1) * o.geo.A.width * .3; return [v.ax + (v.bx - v.ax) * t - (v.by - v.ay) / v.dist * s, v.ay + (v.by - v.ay) * t + (v.bx - v.ax) / v.dist * s] })
        ciel = `<svg class="const" viewBox="0 0 ${o.geo.ar.width.toFixed(0)} ${o.geo.ar.height.toFixed(0)}" aria-hidden="true"><path pathLength="1" d="M${pts.map(p => f(p[0]) + ' ' + f(p[1])).join(' L')}"/></svg>` + pts.map((p, i) => `<b class="st" style="left:${f(p[0])}px;top:${f(p[1])}px;--i:${i}"></b>`).join('')
      }
      const vision = o.on && o.foe ? `<i class="vision" style="${skin(o.foe)}"></i>` : '' // Présage réellement appliqué : elle avait vu la carte adverse
      return `${vision}<b class="fumee"></b>${ciel}` + etoiles(3)
    },
    ko: () => Array.from({ length: 12 }, (_, i) => `<b class="astre" style="left:${8 + (i * 37) % 84}%;top:${10 + (i * 23) % 55}%;--i:${i}"></b>`).join('') + '<b class="derniere"></b>'
  }
  // ---------- SOREN · ECLIPSE (miroir adaptatif) : le miroir reflète la carte adverse, se brise, chaque éclat en emporte un morceau ----------
  const reflet = foe => foe ? `<i class="reflet" style="${skin(foe)}"></i>` : ''
  const morceau = (foe, i) => foe ? `${skin(foe)};background-size:300% 300%;background-position:${[10, 80, 40, 95, 60][i]}% ${[20, 15, 60, 75, 95][i]}%` : ''
  ANIM14.sor = {
    entree: true,
    calme: (x, c, o) => { // Effets réduits : un miroir fixe avec le reflet central, sans mouvement
      const a = $('#clash .arena'); if (!a) return
      a.insertAdjacentHTML('beforeend', `<i class="vcalm14 mcalm14 sorcalm from${x}" aria-hidden="true">${reflet(o && o.foe)}<b>ECLIPSE</b></i>`)
      const el = a.lastElementChild; setTimeout(() => el.remove(), 800 / S.speed)
    },
    attaque: (c, o) => `<b class="miroir">${reflet(o.foe)}</b>` + [0, 1, 2, 3, 4].map(i => `<b class="eclat" style="--i:${i};${morceau(o.foe, i)}"></b>`).join('') + etoiles(2),
    apres: o => { if (o.gain > 0) tag(o.x, `<b class="souvenir"></b><b class="mflux plus">+${o.gain} Flux</b>`, 1300) },
    ko: () => '<b class="cadre"></b>' + [0, 1, 2, 3, 4, 5].map(i => `<b class="morceau" style="--i:${i}"></b>`).join('')
  }
  // ---------- PIX · NOCTURNE : notes rouges qui se referment en morsure ; en retard, la portée vibre « fortissimo » (pas de lune : elle est à Sélène) ----------
  ANIM14.pix = {
    entree: true, calme: calme(() => 'NOCTURNE'),
    attaque: (c, o) => `${o.on ? '<b class="portee"><i></i><i></i><i></i><i></i><i></i></b><b class="ff">ff</b>' : ''}${[0, 1, 2, 3].map(i => `<b class="note" style="--i:${i}">${['♪', '♫', '♪', '♬'][i]}</b>`).join('')}<b class="morsure${o.on ? ' profonde' : ''}"><i></i><i></i></b>`,
    ko: () => '<b class="porte"></b><b class="projo"></b>' + ['♪', '♫', '♬', '♪', '♫', '♬', '♪'].map((n, i) => `<b class="notek" style="left:${18 + i * 11}%;--i:${i}">${n}</b>`).join('')
  }
  // ---------- SÉLÈNE · LUNE DE SANG : croissant argenté, fils d'argent ; en victoire, la dîme réellement prise ----------
  ANIM14.sel = {
    entree: true, calme: calme(() => dual('LUNE DE SANG', 'BLOOD MOON')),
    attaque: (c, o) => {
      const fils = o.geo ? (v => [-.12, 0, .12].map(d => `<b class="fil" style="left:${f(v.bx)}px;top:${f(v.by)}px;width:${f(v.dist)}px;rotate:${f(v.ang + 180 + d * 40)}deg"></b>`).join(''))(vers(o.geo)) : ''
      return `<b class="croissant"></b><b class="reflet"></b>${fils}` + etoiles(2)
    },
    apres: o => dime(o),
    ko: () => '<b class="grandelune"></b><b class="seine"></b><b class="coulee"></b>' // la lune reste argentée ; seul son reflet saigne dans la Seine
  }
  // ---------- VELOURS · RIDEAU NOIR : il traverse un mur, un rideau tombe ; en victoire, le rideau se relève sur le soin ----------
  ANIM14.vel = {
    entree: true, calme: calme(() => dual('RIDEAU NOIR', 'BLACK CURTAIN')),
    attaque: () => '<b class="mur"><i></i></b><b class="passe"></b><b class="rideau"></b>',
    apres: o => { if (o.soin > 0) tag(o.x, `<b class="releve"></b><b class="mpv">+${o.soin} PV</b>`, 1300) },
    ko: () => '<b class="scene"></b><b class="rideauko g"></b><b class="rideauko d"></b><b class="salut"></b>'
  }
  // ---------- NYX · BLACK MOON (Mythique) : projecteur éteint, lune noire, billet-souvenir déchiré ----------
  ANIM14.nyx = {
    entree: true, calme: calme(() => 'BLACK MOON'),
    attaque: () => '<b class="projecteur"></b><b class="projecteur p2"></b><b class="lunenoire"></b>' + `<b class="billet"><i>${dual('SOUVE', 'MEMO')}</i><i>${dual('NIR', 'RY')}</i></b>` + etoiles(3),
    apres: o => dime(o, '<b class="dechire"></b>'),
    ko: () => '<b class="ampoules"></b><b class="ampoules bas"></b><b class="spot g"></b><b class="spot d"></b><b class="complet">' + dual('COMPLET', 'SOLD OUT') + '</b><b class="eclipse"></b>' + Array.from({ length: 10 }, (_, i) => `<b class="ville" style="left:${5 + i * 10}%;--i:${i}"></b>`).join('') + `<b class="moitie g">${dual('SOUVE', 'MEMO')}</b><b class="moitie d">${dual('NIR', 'RY')}</b>`
  }

  // ---------- Sons (synthèse, muets si Son coupé ou Effets réduits, via sfx14) ----------
  const nuit = (tone, at) => tone('sine', 1568, 1568, .025, at, .5, .02) // carillon lointain, commun au clan Minuit
  SONS14.astral = ({ noise, tone }) => { noise('lowpass', 400, 900, .7, .12, 0, .5, .2); for (let i = 0; i < 6; i++) tone('sine', 1320 + i * 110, 1320 + i * 110, .03, .1 + i * .08, .2, .005); nuit(tone, .62); tone('sine', 60, 40, .2, .66, .3, .005) }
  SONS14.miroir = ({ noise, tone }) => { tone('sine', 2637, 2637, .04, 0, .3, .005); noise('highpass', 6000, 3000, 1, .3, .5, .2, .002); for (const at of [.52, .58, .66]) tone('triangle', 3000, 1800, .03, at, .08, .002); tone('sine', 98, 49, .28, .64, .35, .005) }
  SONS14.refrain = ({ noise, tone }) => { for (const [at, fq] of [[0, 523], [.12, 659], [.24, 784], [.36, 659]]) tone('triangle', fq, fq, .06, at, .12, .01, 6, 6, 2400); noise('bandpass', 2500, 1800, 3, .25, .66, .05, .002); tone('sine', 120, 60, .26, .66, .25, .004) }
  SONS14.harpe = ({ noise, tone }) => { for (let i = 0; i < 5; i++) tone('triangle', 392 * [1, 1.25, 1.5, 2, 2.5][i], 392 * [1, 1.25, 1.5, 2, 2.5][i], .04, i * .07, .5, .005, 0, 0, 2000); noise('lowpass', 300, 600, .7, .1, .3, .5, .2); nuit(tone, .64); tone('sine', 55, 38, .2, .66, .3, .005) }
  SONS14.rideau = ({ noise, tone }) => { noise('lowpass', 900, 250, .7, .12, .05, .45, .2); noise('bandpass', 600, 300, .9, .18, .45, .3, .08); tone('sine', 62, 45, .14, .68, .3, .03) } // feutré : un froissement de velours, aucun coup sec
  SONS14.cabaret = ({ noise, tone }) => { noise('bandpass', 900, 500, .6, .14, 0, .5, .1); tone('sine', 82, 82, .1, .3, .6, .05); tone('sine', 123, 123, .06, .3, .6, .05); tone('sine', 49, 33, .3, .66, .4, .005)
    for (let i = 0; i < 4; i++) noise('bandpass', 2200, 1600, .8, .09, .72 + i * .22, .2, .02, 38 + i * 9) } // applaudissements lointains : 4 rafales de claquements (bruit haché), peu de nœuds audio
})

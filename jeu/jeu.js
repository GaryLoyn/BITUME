
{
const T={
fr:{title:'Bitume',lead:'Duel de cartes de rue, Paris au crépuscule. 4 manches, des mises secrètes, un seul survivant.',play:'Duel rapide',districts:'Quartiers (Solo)',bossFight:'Défier · {s}★',bossCleared:'Vaincu ✓',collection:'Collection',deckCount:'Deck : {n}/8',starCap:'{s}/25 ★',colHint:'Compose ton deck (4 à 8 cartes, 25★ max). Les cartes jouées gagnent de l\'XP : pouvoir actif dès le niv. 2★ et renforcé au niveau max.',inDeck:'Retirer',add:'Ajouter',unlock:'Débloquer · {p}',train:'XP · {p}',rules:'Règles',round:'Manche',yourTurn:'À toi de jouer ! Choisis une carte.',theyPicked:'{n} a joué sa carte. Sa mise est secrète. À toi !',thinking:'{n} réfléchit…',power:'Puissance',damage:'Dégâts',attack:'Attaque',bonus:'Bonus',volts:'Flux',life:'PV',rage:'Surchauffe ({c} Flux) : +2 dégâts',rageOn:'Surchauffe : +2 dégâts',bet:'Mise : {v} Flux · il t\'en restera {r}',fight:'Combattre !',cancel:'Annuler',close:'Fermer',win:'Victoire !',lose:'Défaite',draw:'Égalité',replay:'Rejouer',menuBtn:'Menu & Deck',rec:'{w} victoires · {l} défaites',reward:'+{m} pièces',none:'Aucune',you:'Toi',next:'Continuer',theirPick:'Sa carte',sound:'Son',mute:'Muet',ko:'K.-O. !',bonusOff:'(inactif : 2 cartes du clan requises)',abLocked:'Éveil au niv. 2★',abBoost:'(niv. max : +{v})',stopped:'(bloqué)',rwin:'Manche gagnée',rlose:'Manche perdue',lvlUp:'Niv. {l}★ !',
rulesList:['Chaque joueur a 12 PV, 12 Flux et 4 cartes tirées de son deck (8 cartes max, plafond de 25 étoiles).','À chaque manche, chacun joue une carte et mise du Flux en secret. Attaque = Puissance × (Flux misé + 1), plus les bonus.','La plus grosse attaque gagne et retire ses Dégâts aux PV adverses. Égalité : la carte la moins puissante gagne (sinon, celui qui a ouvert).','Surchauffe : 3 Flux de plus pour +2 Dégâts. Bonus de clan : actif avec au moins 2 cartes du même clan en main.','Les cartes gagnent de l\'XP après chaque match : leur pouvoir s\'active dès le niveau 2★ et atteint sa pleine puissance au niveau max.','Stop Pouvoir / Stop Bonus annule l\'effet adverse. Poison et Soin continu agissent à la fin de chaque manche restante.']},
en:{title:'Bitume',lead:'Street card duel at dusk in Paris. 4 rounds, secret bets, one survivor.',play:'Quick Duel',districts:'Districts (Solo)',bossFight:'Challenge · {s}★',bossCleared:'Cleared ✓',collection:'Collection',deckCount:'Deck: {n}/8',starCap:'{s}/25 ★',colHint:'Build your deck (4 to 8 cards, 25★ max). Played cards earn XP: ability activates at lvl 2★ and reaches full strength at max stars.',inDeck:'Remove',add:'Add',unlock:'Unlock · {p}',train:'XP · {p}',rules:'Rules',round:'Round',yourTurn:'Your turn! Pick a card.',theyPicked:'{n} played a card. Their bet is secret. Your turn!',thinking:'{n} is thinking…',power:'Power',damage:'Damage',attack:'Attack',bonus:'Bonus',volts:'Flux',life:'Life',rage:'Overheat ({c} Flux): +2 damage',rageOn:'Overheat: +2 damage',bet:'Bet: {v} Flux · {r} left after',fight:'Fight!',cancel:'Cancel',close:'Close',win:'Victory!',lose:'Defeat',draw:'Draw',replay:'Play again',menuBtn:'Menu & Deck',rec:'{w} wins · {l} losses',reward:'+{m} coins',none:'None',you:'You',next:'Continue',theirPick:'Their pick',sound:'Sound',mute:'Muted',ko:'K.O.!',bonusOff:'(inactive: needs 2 clan cards)',abLocked:'Awakens at lvl 2★',abBoost:'(max lvl: +{v})',stopped:'(stopped)',rwin:'Round won',rlose:'Round lost',lvlUp:'Lvl {l}★!',
rulesList:['Each player has 12 Life, 12 Flux and 4 cards drawn from their deck (8 cards max, 25-star cap).','Each round, both players play a card and secretly bet Flux. Attack = Power × (Flux bet + 1), plus bonuses.','The higher attack wins and deals its Damage. Tie: the weaker card wins (otherwise, whoever opened).','Overheat: 3 extra Flux for +2 Damage. Clan bonus: active with at least 2 cards of the same clan in hand.','Cards gain XP after every match: their ability activates at level 2★ and reaches full strength at max stars.','Stop Ability / Stop Bonus cancels the opponent effect. Poison and Regen trigger at the end of every remaining round.']}};

const FXT={
 pow:['Puissance +{v}','Power +{v}'],
 att:['Attaque +{v}','Attack +{v}'],
 dmg:['Dégâts +{v}','Damage +{v}'],
 opPow:['Puissance adv. −{v}','Opp. power −{v}'],
 opAtt:['Attaque adv. −{v}','Opp. attack −{v}'],
 opDmg:['Dégâts subis −{v}','Damage taken −{v}'],
 heal:['+{v} PV','+{v} Life'],
 volts:['+{v} Flux','+{v} Flux'],
 stopAb:['Stop Pouvoir','Stop Ability'],
 stopBo:['Stop Bonus','Stop Bonus'],
 poison:['Poison {v}, min {min}','Poison {v}, min {min}'],
 regen:['Soin {v}, max {max}','Regen {v}, max {max}'],
 burn:['Brûlure {v}, min {min}','Burn {v}, min {min}'],
 drain:['+{v} PV, −{f} Flux adv.','+{v} Life, −{f} opp. Flux']
};
const CND={first:['Ouverture','Opening'],second:['Réponse','Reply'],rev:['Revanche','Revenge'],win:['Victoire','Victory'],lose:['Défaite','Defeat'],r4:['Manche 4','Round 4'],behind:['En retard','Behind'],bet0:['Mise nulle','Zero bet'],bet2:['Mise ≤ 2','Bet ≤ 2'],bet3:['Mise ≥ 3','Bet ≥ 3'],bet4:['Mise ≥ 4','Bet ≥ 4']};
const CLANS=[
 {fr:'Volt',en:'Volt',col:'#4deaff',b:{k:'att',v:3}},
 {fr:'Braise',en:'Ember',col:'#ff944f',b:{k:'dmg',v:1}},
 {fr:'Minuit',en:'Midnight',col:'#ef90ff',b:{k:'heal',v:1,c:'win'}},
 {fr:'Acide',en:'Acid',col:'#b0f039',b:{k:'volts',v:1,c:'lose'}},
 {fr:'Chrome',en:'Chrome',col:'#cbd5e1',b:{k:'pow',v:2}},
 {fr:'Spectre',en:'Spectre',col:'#818cf8',b:{k:'stopAb'}},
 {fr:'Béton',en:'Concrete',col:'#d97706',b:{k:'dmg',v:2,c:'rev'}},
 {fr:'Venin',en:'Venom',col:'#10b981',b:{k:'poison',v:1,min:2,c:'win'}}
];

// Stats rehaussées dès le niv. 1 ; pouvoir actif dès niv. 2★ (vBase) et plein potentiel au max (v)
const BASE=[
 {n:'HYE',p:[6,6,7],d:[3,3,3],ab:{k:'att',v:5,vBase:3,c:'first'},t:['Départ rapide','Quick start']},
 {n:'Naya',p:[5,6,7],d:[3,3,3],ab:{k:'volts',v:2,vBase:1,c:'lose'},t:['Seconde chance','Second chance']},
 {n:'Récif',p:[4,5,5,6],d:[4,4,5,5],ab:{k:'dmg',v:2,vBase:1,c:'r4'},t:['Dernier mot','Last word']},
 {n:'B-12',p:[5,5,6],d:[3,4,4],ab:{k:'opDmg',v:2,vBase:1,min:1},t:['Blindage','Armour plating']},
 {n:'Rox',p:[5,6,7],d:[3,3,3],ab:{k:'dmg',v:2,vBase:1,c:'bet3'},t:['Plein gaz','Full throttle']},
 {n:'Râjah',p:[4,5,5,6],d:[3,4,4,5],ab:{k:'poison',v:2,vBase:1,min:2,c:'win'},t:['Venin brûlant','Burning venom']},
 {n:'Big-O',p:[5,6,6,7],d:[3,3,4,4],ab:{k:'stopAb'},t:['Garde haute','High guard']},
 {n:'Flare',p:[5,5,6],d:[3,4,4],ab:{k:'att',v:6,vBase:4,c:'bet0'},t:['Étincelle','Spark']},
 {n:'Sylla',p:[5,6,7],d:[3,3,3],ab:{k:'att',v:5,vBase:3,c:'second'},t:['Présage','Omen']},
 {n:'Miro',p:[5,5,6],d:[3,4,4],ab:{k:'heal',v:2,vBase:1,c:'win'},t:['Tour de passe','Sleight of hand']},
 {n:'Soren',p:[6,7,7,8],d:[2,2,2,2],ab:{k:'volts',v:2,vBase:1,c:'win'},t:['Sang-froid','Cold blood']},
 {n:'Pix',p:[5,6,7],d:[3,3,4],ab:{k:'dmg',v:2,vBase:1,c:'behind'},t:['Morsure','Bite']},
 {n:'Knox',p:[5,6,6,7],d:[3,3,3,3],ab:{k:'stopBo'},t:['Émeute','Riot']},
 {n:'Zéna',p:[4,5,6],d:[3,3,3],ab:{k:'regen',v:2,vBase:1,max:12,c:'win'},t:['Racines','Roots']},
 {n:'Gator',p:[4,5,5,6],d:[4,4,5,5],ab:{k:'dmg',v:2,vBase:1,c:'first'},t:['Mâchoire','Jaw']},
 {n:'Aéro',p:[5,6,7],d:[3,3,4],ab:{k:'att',v:6,vBase:4,c:'rev'},t:['Pochoir','Stencil']},
 // V7 · Chrome, Spectre, Béton, Venin (16 à 31, même ordre que atlas_v7 / evo_*)
 {n:'Rivet',p:[4,5,6,6],d:[4,4,4,5],ab:{k:'opPow',v:2,vBase:1,min:1},t:['Ailes de titane','Titanium wings']},
 {n:'Servo',p:[5,6,7],d:[3,3,3],ab:{k:'att',v:5,vBase:3,c:'bet2'},t:['Livraison express','Express delivery']},
 {n:'Kobalt',p:[5,6,6,7],d:[3,3,4,4],ab:{k:'opAtt',v:8,vBase:5},t:['Shogun zéro','Zero shogun']},
 {n:'Lync',p:[5,6,7],d:[3,3,4],ab:{k:'dmg',v:2,vBase:1,c:'rev'},t:['Griffe sonique','Sonic claw']},
 {n:'Voile',p:[4,5,6],d:[3,3,3],ab:{k:'stopAb'},t:['Lune blanche','White moon']},
 {n:'Polka',p:[5,6,7],d:[3,3,3],ab:{k:'heal',v:2,vBase:1,c:'lose'},t:['Rire fantôme','Ghost laugh']},
 {n:'Silex',p:[5,5,6,7],d:[3,4,4,4],ab:{k:'att',v:6,vBase:4,c:'behind'},t:['Nuée funèbre','Funeral swarm']},
 {n:'Kumo',p:[4,5,6],d:[3,3,4],ab:{k:'volts',v:3,vBase:2,c:'lose'},t:['Neuf vies','Nine lives']},
 {n:'Dalle',p:[4,5,6],d:[4,4,4],ab:{k:'pow',v:2,vBase:1,c:'rev'},t:['Faille urbaine','Urban rift']},
 {n:'Piston',p:[5,5,6],d:[3,4,4],ab:{k:'att',v:4,vBase:2},t:['Marteau-piqueur','Jackhammer']},
 {n:'Granit',p:[4,4,5,5],d:[4,5,5,6],ab:{k:'opDmg',v:2,vBase:1,min:1},t:['Tour de force','Tower of strength']},
 {n:'Toro',p:[5,6,6,7],d:[3,4,4,5],ab:{k:'dmg',v:2,vBase:1,c:'bet3'},t:['Rodéo du périph','Ring-road rodeo']},
 {n:'Vesper',p:[5,6,7],d:[3,3,3],ab:{k:'poison',v:2,vBase:1,min:3,c:'win'},t:['Essaim royal','Royal swarm']},
 {n:'Spore',p:[4,5,6],d:[3,3,4],ab:{k:'opAtt',v:6,vBase:4,c:'second'},t:['Floraison sauvage','Wild bloom']},
 {n:'Basilic',p:[5,5,6,7],d:[3,4,4,5],ab:{k:'stopAb'},t:['Regard de jade','Jade gaze']},
 {n:'Brume',p:[5,6,7],d:[3,3,3],ab:{k:'opPow',v:2,vBase:1,min:2},t:['Brouillard rose','Pink fog']},
 {n:'VYE GOLD',c:0,cr:'CR-002',img:'vye_gold.webp',p:[5,6,6,7],d:[2,2,3,3],ab:{k:'volts',v:3,vBase:1,c:'lose'},t:['Gambit doré','Golden Gambit'],sig:['Échec et Volt','Check and Volt']},
 {n:'Reine du Périph',c:6,cr:'CR-003',img:'reine_du_periph.webp',p:[4,5,6,6],d:[3,3,4,5],ab:{k:'pow',v:2,vBase:1,c:'second'},t:['À la corde','Inside Line'],sig:['Couronne de bitume','Asphalt Crown']},
 {n:"Sona",c:0,p:[5,6,7],d:[2,3,3],ab:{"k":"att","c":"bet2","vBase":4,"v":7},t:["Basse tension","Low Voltage"],sig:["Onde pirate","Pirate Wave"],f:["Écouteuse|Mixeur de rue|Reine du relais","Listener|Street Mixer|Relay Queen"],bio:["Sona capte les radios pirates du quartier et les mixe en direct sur les toits.","Sona picks up the pirate radios of the block and mixes them live on the rooftops."]},
 {n:"Zip",c:0,p:[5,6,6,7],d:[2,3,3,3],ab:{"k":"dmg","c":"bet4","vBase":1,"v":3},t:["Course express","Express Run"],sig:["Dernière livraison","Final Delivery"],f:["Livreur|Sprinteur|Flèche du quai|Éclair jaune","Courier|Sprinter|Quayside Arrow|Yellow Bolt"],bio:["Zip livre n’importe quoi en dix minutes, même quand le périph est bloqué.","Zip delivers anything in ten minutes, even when the ring road is jammed."]},
 {n:"Mèche",c:1,p:[5,6,6],d:[3,3,4],ab:{"k":"burn","c":"lose","vBase":1,"v":2,"min":2},t:["Feu couvant","Smoulder"],sig:["Retour de flamme","Backdraft"],f:["Soudeuse|Allumeuse de mèches|Torche de Belleville","Welder|Fuse Lighter|Belleville Torch"],bio:["Soudeuse le jour, Mèche allume les feux de Belleville la nuit.","A welder by day, Mèche lights the fires of Belleville by night."]},
 {n:"Basalte",c:1,p:[4,5,5,6],d:[4,4,5,5],ab:{"k":"pow","c":"rev","vBase":1,"v":2},t:["Contrecoup","Payback"],sig:["Faille ardente","Blazing Rift"],f:["Porteur|Fondeur|Forge vivante|Cœur du volcan","Porter|Smelter|Living Forge|Volcanic Heart"],bio:["Basalte encaisse sans broncher, puis rend chaque coup avec la chaleur d’une coulée.","Basalte takes every hit, then returns it with the heat of a lava flow."]},
 {n:"Sélène",c:2,p:[5,6,6,7],d:[2,3,3,4],ab:{"k":"drain","c":"win","vBase":1,"v":2},t:["Dîme lunaire","Lunar Tithe"],sig:["Lune de sang","Blood Moon"],f:["Veilleuse|Astrologue|Prêtresse|Dame des marées","Watcher|Astrologer|Priestess|Lady of Tides"],bio:["Sélène prélève sa dîme sous la lune : un peu de souffle, un peu de Flux.","Sélène takes her tithe under the moon: a little breath, a little Flux."]},
 {n:"Velours",c:2,p:[5,6,7],d:[2,2,3],ab:{"k":"heal","c":"win","vBase":1,"v":2},t:["Passe-muraille","Wall Walker"],sig:["Rideau noir","Black Curtain"],f:["Figurant|Illusionniste|Prince des toits","Extra|Illusionist|Prince of Rooftops"],bio:["Velours traverse les murs de Montmartre sans faire craquer un parquet.","Velours slips through the walls of Montmartre without a creak."]},
 {n:"Tache",c:3,p:[5,6,6],d:[3,3,4],ab:{"k":"opAtt","vBase":5,"v":8,"min":6},t:["Peinture fraîche","Wet Paint"],sig:["Bombe fluo","Neon Blast"],f:["Colleuse|Graffeuse|Maîtresse des murs","Billsticker|Writer|Mural Queen"],bio:["Tache repeint les murs plus vite que la ville ne les nettoie.","Tache repaints the walls faster than the city can scrub them."]},
 {n:"Prof. Pschitt",c:3,p:[5,5,6,7],d:[3,3,4,4],ab:{"k":"opAtt","c":"second","vBase":6,"v":11,"min":5},t:["Solvant","Solvent"],sig:["Point de rupture","Breaking Point"],f:["Stagiaire|Chimiste|Inventeur|Savant fou","Intern|Chemist|Inventor|Mad Scientist"],bio:["Le Prof. Pschitt a un solvant pour chaque problème, surtout pour ses adversaires.","Prof. Pschitt has a solvent for every problem, especially his opponents."]},
 {n:"Iris-9",c:4,p:[4,5,5],d:[2,3,3],ab:{"k":"opDmg","vBase":2,"v":3,"min":1},t:["Verre blindé","Armoured Glass"],sig:["Prisme polaire","Polar Prism"],f:["Capteur|Vigie|Sentinelle miroir","Sensor|Lookout|Mirror Sentinel"],bio:["Iris-9 voit chaque coup venir à travers son verre blindé.","Iris-9 sees every blow coming through armoured glass."]},
 {n:"Bunker",c:4,p:[4,4,5,6],d:[3,3,4,4],ab:{"k":"opDmg","c":"first","vBase":2,"v":4,"min":2},t:["Rempart","Bulwark"],sig:["Mur de titane","Titanium Wall"],f:["Prototype|Gardien|Bastion|Forteresse mobile","Prototype|Guardian|Bastion|Mobile Fortress"],bio:["Bunker garde la porte de Saint-Denis depuis si longtemps qu’on le croit en béton.","Bunker has guarded the Saint-Denis gate so long people think he is made of it."]},
 {n:"Fêlure",c:5,p:[5,5,6,7],d:[3,3,4,4],ab:{"k":"stopBo","c":"first"},t:["Silence radio","Radio Silence"],sig:["Mascarade","Masquerade"],f:["Doublure|Mime|Spectre masqué|Visage brisé","Understudy|Mime|Masked Ghost|Broken Face"],bio:["Fêlure coupe la radio d’un regard. Dans le silence, les clans perdent leurs repères.","Fêlure cuts the radio with one look. In the silence, clans lose their bearings."]},
 {n:"Vestige",c:5,p:[5,6,6],d:[3,3,4],ab:{"k":"stopBo","c":"second"},t:["Voix perdue","Lost Voice"],sig:["Chœur fantôme","Ghost Choir"],f:["Murmure|Apparition|Diva des brumes","Whisper|Apparition|Diva of the Mist"],bio:["Vestige hante les catacombes et chante les mots qu’on n’a jamais dits.","Vestige haunts the catacombs, singing words nobody ever said."]},
 {n:"Kora",c:6,p:[5,5,6],d:[3,3,4],ab:{"k":"pow","c":"r4","vBase":1,"v":3},t:["Dernier round","Final Round"],sig:["Cloche finale","Final Bell"],f:["Espoir|Challengère|Championne du sud","Prospect|Challenger|Southern Champion"],bio:["Kora garde ses meilleurs coups pour le dernier round, comme sur les rings du sud.","Kora saves the best punches for the final round, like on the southern rings."]},
 {n:"Daron",c:6,p:[4,5,5,6],d:[4,4,5,5],ab:{"k":"att","c":"r4","vBase":5,"v":10},t:["Heures sup","Overtime"],sig:["Fin de chantier","Demolition Day"],f:["Apprenti|Maçon|Contremaître|Patron du périph","Apprentice|Bricklayer|Foreman|Ring Road Boss"],bio:["Daron fait des heures sup sur le chantier, et ses adversaires aussi.","Daron works overtime on the site, and so do his opponents."]},
 {n:"Orphie",c:7,p:[5,5,6,6],d:[2,2,3,3],ab:{"k":"poison","c":"win","vBase":1,"v":3,"min":1},t:["Dose royale","Royal Dose"],sig:["Baiser du cobra","Cobra Kiss"],f:["Gardienne|Charmeuse|Vipère|Souveraine des serres","Keeper|Charmer|Viper|Greenhouse Sovereign"],bio:["Orphie distille son venin goutte à goutte, avec une patience royale.","Orphie drips her venom drop by drop, with royal patience."]},
 {n:"Crête",c:7,p:[5,6,7],d:[2,2,3],ab:{"k":"opPow","c":"second","vBase":1,"v":2,"min":4},t:["Mue éclair","Quick Shed"],sig:["Crocs acides","Acid Fangs"],f:["Fugueur|Punk des quais|Roi des égouts","Runaway|Quayside Punk|Sewer King"],bio:["Crête change de peau entre deux coups, et personne ne le reconnaît plus.","Crête sheds his skin between blows, and nobody recognises him anymore."]}
];
// V11.5 · Panthéon des Clans : 7 Mythiques fixes (5★), hors boosters, Draft, IA et Marché
const MYTH115=[
 {n:'Kaïros',c:1,p:[8],d:[6],ab:{k:'dmg',v:2,c:'bet3'},ab2:{k:'burn',v:2,min:2,c:'lose',minBid:3},myth:'MY-002',tile:1,goal:1,sig:'SOLAR ERUPTION',t:['Empereur des Cendres','Emperor of Ashes'],power:['Mise ≥ 3 · Dégâts +2. Si la manche est perdue avec cette mise, Brûlure 2, min. 2 PV.','Bid ≥ 3 · Damage +2. If you lose with this bid, Burn 2, min. 2 Life.'],unlock:['Battre Pyra 3 fois ou gagner 8 duels dans une même série de Survie.','Beat Pyra 3 times or win 8 duels in one Survival run.'],bio:['À Belleville, Kaïros gardait la dernière forge ouverte aux gamins du coin. Quand le four a refroidi, Pyra lui a donné une braise dans une boîte d’allumettes. Il en a tiré un soleil. Il lui doit toujours la boîte.','In Belleville, Kaïros kept the last forge open to local kids. When the furnace went cold, Pyra handed him an ember in a matchbox. He made a sun out of it. He still owes her the box.']},
 {n:'Nyx',c:2,p:[7],d:[5],ab:{k:'drain',v:3,flux:2,c:'win'},myth:'MY-003',tile:2,goal:2,sig:'BLACK MOON',t:['Reine de l’Éclipse','Queen of the Eclipse'],power:['Victoire · Récupère 3 PV et retire 2 Flux à l’adversaire, min. 0.','Victory · Heal 3 Life and remove 2 enemy Flux, min. 0.'],unlock:['Atteindre 1 650 Elo en Ligue solo, au rang Diamant.','Reach 1,650 Elo in Solo League, within Diamond.'],bio:['Dans son cabaret de Montmartre, Nyx accepte les souvenirs en guise de billets. Un soir, un inconnu lui a offert le souvenir d’une éclipse. Elle le rejoue au-dessus de Paris chaque fois que la salle est comble.','At her Montmartre cabaret, Nyx takes memories as tickets. One night a stranger offered her the memory of an eclipse. She plays it back over Paris whenever the house is full.']},
 {n:'Omega',c:3,p:[7],d:[6],ab:{k:'opAtt',v:8,min:5},ab2:{k:'poison',v:2,min:1,c:'win'},myth:'MY-004',tile:3,goal:3,sig:'TOXIC GENESIS',t:['L’Incontrôlable','The Unbound'],power:['Attaque adverse −8, min. 5. Victoire · Poison 2, min. 1 PV.','Enemy Attack −8, min. 5. Victory · Poison 2, min. 1 Life.'],unlock:['Gagner 6 duels au cours d’un même Draft.','Win 6 duels in one Draft run.'],bio:['Omega effaçait les tags des entrepôts de Bercy. Un matin, la peinture a grimpé le long de ses gants et signé son nom sur les murs. Depuis, il la laisse choisir leur prochaine destination.','Omega used to scrub graffiti off the warehouses in Bercy. One morning the paint climbed up his gloves and signed his name on the walls. Now he lets it pick their next destination.']},
 {n:'Atlas-X',c:4,p:[8],d:[5],ab:{k:'opDmg',v:3,min:1},ab2:{k:'pow',v:2},myth:'MY-005',tile:4,goal:4,sig:'TITAN PROTOCOL',t:['Le Dernier Titan','The Last Titan'],power:['Dégâts subis −3, min. 1. Puissance +2.','Incoming damage −3, min. 1. Power +2.'],unlock:['Porter 4 quartiers à 100 % de contrôle.','Reach 100% control in 4 districts.'],bio:['À la fermeture de l’usine de Saint-Denis, les ouvriers ont gravé leur prénom sur le dernier automate. Chaque matin, Atlas-X fait l’appel. Hier, pour la première fois en vingt ans, une voix lui a répondu.','When the Saint-Denis factory shut down, the workers engraved their names on its last machine. Every morning Atlas-X calls the roll. Yesterday, for the first time in twenty years, someone answered.']},
 {n:'Noctis',c:5,p:[7],d:[5],ab:{k:'stopAb',c:'second'},ab2:{k:'stopBo',c:'second'},myth:'MY-006',tile:5,goal:5,sig:'SOUL BREAKER',t:['Roi des Âmes','King of Souls'],power:['Réponse · Stop Pouvoir et Stop Bonus si tu joues en second.','Reply · Stop Ability and Stop Bonus when playing second.'],unlock:['Accomplir toutes les missions actives.','Complete every active mission.'],bio:['Sous Montparnasse, les voix des voyageurs perdus résonnent encore. Noctis a noué chaque voix à un maillon de sa chaîne. Quand il en brise un, quelqu’un retrouve enfin le chemin du retour.','Beneath Montparnasse, the voices of lost travellers still echo. Noctis bound each voice to a link of his chain. Whenever he breaks one, someone finally finds their way home.']},
 {n:'Goliath',c:6,p:[8],d:[7],ab:{k:'pow',v:3,c:'rev'},myth:'MY-007',tile:6,goal:6,sig:'PARIS QUAKE',t:['Seigneur du Périph','Lord of the Ring Road'],power:['Revanche · Puissance +3 après une manche perdue.','Revenge · Power +3 after losing a round.'],unlock:['Cumuler 30 victoires en duel, tous modes confondus.','Win 30 duels across all modes.'],bio:['Goliath reconnaît chaque bus de Gentilly au tremblement du bitume. Une nuit, il a senti un pont céder sous le dernier car. Il l’a tenu jusqu’au matin. Le chauffeur lui garde toujours la place devant.','Goliath knows every Gentilly bus by the tremor underfoot. One night he felt a bridge give way beneath the last coach. He held it up until dawn. The driver still saves him the front seat.']},
 {n:'Medusa',c:7,p:[7],d:[5],ab:{k:'poison',v:3,min:1,c:'win'},ab2:{k:'regen',v:1,max:12,c:'win'},myth:'MY-008',tile:7,goal:7,sig:'VIPER ASCENSION',t:['Impératrice du Venin','Empress of Venom'],power:['Victoire · Poison 3, min. 1 PV et régénération de 1 PV par manche, max. 12.','Victory · Poison 3, min. 1 Life and regenerate 1 Life per round, max. 12.'],unlock:['Récupérer 7 cadeaux quotidiens, même non consécutifs.','Claim 7 daily gifts. Consecutive days are optional.'],bio:['Dans les serres d’Auteuil, Medusa cultive sept fleurs qui ne s’ouvrent qu’à minuit. Chacun de ses serpents en garde une. La dernière fois que les sept ont fleuri ensemble, le périphérique s’est couvert de lianes.','In the Auteuil greenhouses, Medusa grows seven flowers that only open at midnight. Each serpent guards one. The last time all seven bloomed together, vines covered the ring road.']}
];
BASE.push(...MYTH115)
const CARDS=BASE.map((b,i)=>({...b,i,c:b.c??i>>2,maxLvl:b.myth?5:b.p.length}));
const POOL=CARDS.filter(c=>!c.cr&&!c.myth).map(c=>c.i) // ni Collector ni Mythique dans les boosters, le Draft ou chez les adversaires
function mythN(d){return d.filter(i=>CARDS[i]?.myth||(i===0&&deltaOn())).length} // 2 Mythiques au plus par deck, DELTA compris
const MYTH_MAX=2
const XP_REQ=[0,40,100,180];
const TRAIN_COSTS=[30,60,100]; // Coût croissant pour passer au niv 2, 3, 4

const BOSSES=[
 {id:0,clan:0,fr:'Le Cercle Volt',en:'Volt Circle',boss:'DJ Kilo',desc:['Deck 100% Volt · Vitesse pure','100% Volt deck · Pure speed'],deck:[0,1,2,3,0,2],lvl:3,reward:80},
 {id:1,clan:1,fr:'Les Forges Braise',en:'Ember Forges',boss:'Pyra',desc:['Deck 100% Braise · Dégâts & Poison','100% Ember deck · Damage & Poison'],deck:[4,5,6,7,5,6],lvl:3,reward:90},
 {id:2,clan:2,fr:'La Cour Minuit',en:'Midnight Court',boss:'Oracle V',desc:['Deck 100% Minuit · Contrôle & Soin','100% Midnight deck · Control & Heal'],deck:[8,9,10,11,8,10],lvl:4,reward:100},
 {id:3,clan:3,fr:'La Friche Acide',en:'Acid Yard',boss:'Toxik',desc:['Deck 100% Acide · Stop & Revanche','100% Acid deck · Stop & Revenge'],deck:[12,13,14,15,12,15],lvl:4,reward:120},
 {id:4,clan:4,fr:'L’Usine désaffectée',en:'Derelict Factory',boss:'Valkyrie-X',desc:['Deck 100% Chrome · Puissance & Blindage','100% Chrome deck · Power & Armour'],deck:[16,17,18,19,16,18],lvl:4,reward:130},
 {id:5,clan:5,fr:'Les Catacombes',en:'The Catacombs',boss:'Baron Samedi',desc:['Deck 100% Spectre · Contrôle & Revanche','100% Spectre deck · Control & Comeback'],deck:[20,21,22,23,22,20],lvl:4,reward:140},
 {id:6,clan:6,fr:'L’Arène du périph',en:'Ring-road Arena',boss:'Marteau',desc:['Deck 100% Béton · Force brute','100% Concrete deck · Brute force'],deck:[24,25,26,27,26,27],lvl:4,reward:150},
 {id:7,clan:7,fr:'La Serre toxique',en:'Toxic Greenhouse',boss:'Dr. Kobra',desc:['Deck 100% Venin · Poison & Brouillard','100% Venom deck · Poison & Fog'],deck:[28,29,30,31,30,28],lvl:4,reward:160}
];
const FOES=['Le Baron','Kriss_77','LaMomie','Darkfeu','Nyx','Brique42','Vandale','MissTag'];
const TURN_SEC=40,PRICE=60,MAX_STARS=25,REWARD={win:30,draw:15,lose:10};
const START_OWNED=[0,1,4,5,8,9,12,13];
const DEFAULT_XP=Object.fromEntries(CARDS.map(c=>[c.i,c.i!==0&&START_OWNED.includes(c.i)?40:0]));

const $=s=>document.querySelector(s);
const shuffle=a=>a.map(x=>[Math.random(),x]).sort((p,q)=>p[0]-q[0]).map(x=>x[1]);
const store=invite12;

// Migration depuis 'bitume-fusion' si 'bitume-v2' n'existe pas encore
function loadSave(){
 const v2=store.get('bitume-v2',null);
 if(v2)return v2;
 const legacy=store.get('bitume-fusion',null);
 if(legacy){
  const owned=Array.isArray(legacy.owned)&&legacy.owned.length?legacy.owned:START_OWNED;
  const deck=Array.isArray(legacy.deck)&&legacy.deck.length>=4?legacy.deck:owned.slice(0,8);
  const xp=Object.fromEntries(CARDS.map(c=>[c.i,owned.includes(c.i)?40:0]));
  const migrated={owned,deck,xp,money:legacy.money??60,w:legacy.w??0,l:legacy.l??0,cleared:[]};
  store.set('bitume-v2',migrated);
  return migrated;
 }
 return {owned:START_OWNED,deck:START_OWNED,xp:DEFAULT_XP,money:60,w:0,l:0,cleared:[]};
}
let save=loadSave();

// Ascension · V6
const VERSION='14c' // seul endroit où changer le numéro affiché dans le jeu
let page='home',lastResult='',match='solo',finalBlow=-1,enemyRating=0,labHand=[],labMirror=false,koCause14=[null,null] // koCause14 : 'coup' ou 'terrain' par camp, fixé en fin de manche
const fresh=()=>({elo:350,high:350,claims:[],xp:0,volt:0,ko:0,avatar:0,nick:'',wins:0,losses:0,draws:0,packs:[1,0,0],draft:null,opening:null,prizes:[],opened:0})
save.v6={...fresh(),...save.v6}
save.v6.nick=String(save.v6.nick).replace(/[^\p{L}\d _-]/gu,'').trim().slice(0,16)
const progress=()=>save.v6
const update=patch=>persist({...save,v6:{...progress(),...patch}})
const valid=()=>save.deck.length>=4&&save.deck.length<=8&&deckStars()<=25&&mythN(save.deck)<=MYTH_MAX
const rank=n=>Math.min(4,Math.floor(n/500))
const names=()=>['Bronze',dual('Argent','Silver'),dual('Or','Gold'),dual('Diamant','Diamond'),dual('Légende du Bitume','Street Legend')]
const rarity=i=>CARDS[i]?.myth?4:[3,0,2,1,0,3,1,0,1,0,3,2,2,0,2,1, 3,0,2,1,1,0,3,0,0,0,2,1,1,0,3,2, 3,3, 1,2,0,3,2,0,1,2,1,3,2,0,1,2,3,0][i]
const grades=()=>[dual('Commune','Common'),'Rare',dual('Épique','Epic'),dual('Légendaire','Legendary'),dual('Mythique','Mythic')]
const palette=['#acefc9','#5bcaff','#ca88ff','#ffc841','#ff6ad5']
const face=(i,l=cardLvl(i))=>`<i class="face6" style="${skin(makeCardInstance(i,l))}"></i>`
// Optimisation mobile : tuiles et bandeau du menu — l'image n'est posée qu'à l'approche de l'écran (sans IntersectionObserver : tout de suite)
const tard=style=>{const m=/background-image:(url\([^)]*\))/.exec(style);return m?`style="${style.replace(m[0],'background-image:none')}" data-bg="${m[1]}"`:`style="${style}"`}
const voir14=typeof IntersectionObserver==='function'?new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const el=e.target;el.style.backgroundImage=el.dataset.bg;el.removeAttribute('data-bg');voir14.unobserve(el)}),{rootMargin:'300px'}):null
function poser14(root){voir14?.disconnect();root?.querySelectorAll('[data-bg]').forEach(el=>{if(voir14)voir14.observe(el);else{el.style.backgroundImage=el.dataset.bg;el.removeAttribute('data-bg')}})}
const faceTard=(i,l)=>`<i class="face6" ${tard(skin(makeCardInstance(i,l)))}></i>`
const btn=(a,label,id='',ok=true,cls='')=>`<button class="${cls}" data-a="v6${a}" data-id="${id}" ${ok?'':'disabled'}>${label}</button>`
function quests(){
 const v=progress()
 return [
 [dual('Gagner avec une équipe 100 % Volt','Win with an all-Volt deck'),v.volt,3,100],
 [dual('Mettre K.O. avec Râjah','Score a KO with Râjah'),v.ko,1,80],
 [dual('Enchaîner 5 victoires en Survie','Win 5 in a Survival run'),save.best||0,5,200],
 [dual('Faire évoluer HYE au maximum','Max out HYE'),cardLvl(0),3,150],
 [dual('Vaincre les quatre boss en solo','Beat all four solo bosses'),save.cleared.length,4,0],
 [dual('Vaincre les huit boss en solo','Beat all eight solo bosses'),save.cleared.length,BOSSES.length,300]]
}
function takeQuest(i){
 const q=quests()[i],v=progress()
 if(!q||v.claims.includes(i)||q[1]<q[2])return
 const packs=v.packs.slice();if(!q[3])packs[1]++
 v10().pts+=QUEST_PTS
 persist({...save,money:save.money+q[3],v6:{...v,packs,claims:[...v.claims,i]}})
}
function draftPick(i){
 const d=progress().draft||{team:[],w:0,l:0}
 if(d.team.length===4||d.closed)return
 if(i!==-1){
  if(!d.offer?.includes(i))return
  d.team.push(i)
 }else if(d.offer)return
 d.offer=d.team.length===4?[]:shuffle(POOL.filter(n=>!d.team.includes(n))).slice(0,3)
 update({draft:d})
}
function rival(lvl){
 const pair=shuffle([...CLANS.keys()]).slice(0,2)
 const ids=pair.flatMap(c=>shuffle([0,1,2,3]).slice(0,2).map(i=>4*c+i))
 return newPlayer(shuffle(ids),lvl)
}
function ranked(kind){
 if(kind==='league'&&!valid())return
 if(kind==='draft'&&(progress().draft?.team.length!==4||progress().draft.closed))return
 start(null,false,kind)
}
function settle(res){
 const v=progress(),won=res==='win',lost=res==='lose'
 let coins=0
 lastResult=''
 v.xp+=won?45:lost?15:25
 if(won&&match!=='draft'&&save.deck.every(i=>CARDS[i].c===0))v.volt++
 if(won&&finalBlow===5)v.ko=1
 if(match==='league'){
  v[won?'wins':lost?'losses':'draws']++
  const prev=v.elo,score=won?1:lost?0:.5
  v.elo=Math.max(0,prev+Math.round(100*(score-1/(1+10**((enemyRating-prev)/400)))))
  v.high=Math.max(v.high,v.elo)
  lastResult=`${names()[rank(v.elo)]} · ${v.elo} Elo (${v.elo>=prev?'+':''}${v.elo-prev})`
  for(let n=0;n<=rank(v.elo);n++)if(!v.prizes.includes(n)){
   v.prizes.push(n)
   if(n<3)coins+=[100,250,500][n]
   if(n===3){v.packs[2]++;lastResult+=' · Booster ★★★'}
   if(n===4)lastResult+=' · HYE PRIME'
  }
 }
 if(match==='draft'){
  const d=v.draft
  if(won)d.w++;if(lost)d.l++
  lastResult=`Draft · ${d.w}/7 ${dual('victoires','wins')} · ${d.l}/3 ${dual('défaites','losses')}`
  if(d.w===7||d.l===3){
   d.closed=true;d.chest=30+d.w*20;coins+=d.chest
   if(d.w>=3)v.packs[d.w===7?2:1]++
   lastResult+=` · ${dual('Coffre','Chest')} +${d.chest} B${d.w>=3?' + Booster':''}`
  }
 }
 return coins
}

// V7.5 — les éditions ne changent ni les identifiants ni les statistiques.
save.collector75={variants:[],equipped:{},...save.collector75}
const vault=()=>save.collector75
const versions=i=>CARDS[i].myth?[]:['GOLD','HOLO',...(i>=16&&i<32&&CARDS[i].maxLvl===3?['ALT']:[]),...(i===0?['CR']:[])]
const unlocked=(i,type)=>vault().variants.some(e=>e.id===i&&e.type===type)
const wearing=i=>unlocked(i,vault().equipped[i])?vault().equipped[i]:''
const special=c=>c.edition??(c.cpu?'':wearing(c.i))
const title75=()=>dual('Empereur du Bitume','Emperor of the Asphalt')
const cr75='background-image:url(hye5081.webp);background-size:cover;background-position:center'
function earn75(id,type){
 if(!save.owned.includes(id)||!versions(id).includes(type)||unlocked(id,type))return false
 vault().variants.push({id,type,...(type==='CR'?{serial:'CR-001'}:{})})
 if(!wearing(id)||type==='CR')vault().equipped[id]=type
 return true
}
function roll75(ids){
 const pool=ids.flatMap(id=>versions(id).filter(t=>t!=='CR'&&!unlocked(id,t)).map(type=>({id,type})))
 return shuffle(pool)[0]||null
}
let filterClan=-1,filterGrade=-1,filterFinish='',featured75=false,just75=false
function finishArt(c,type){
 if(type==='CR')return cr75
 if(type==='ALT')return skin7({...c,lvl:3},true)
 return skin(c)
}
function album75(){
 const all=CARDS.map(c=>c.i)
 const tally=ids=>ids.filter(i=>save.owned.includes(i)).length+'/'+ids.length
 const chips=(arr,key,pick,test)=>[btn(key,dual('Tous','All')+' '+tally(all),-1,true,pick<0?'active':''),
 ...arr.map((label,j)=>btn(key,label+' '+tally(all.filter(i=>test(i)===j)),j,true,pick===j?'active':''))].join('')
 const has=unlocked(0,'CR')
 const visible=all.filter(i=>(filterClan<0||CARDS[i].c===filterClan)&&(filterGrade<0||rarity(i)===filterGrade)&&(!filterFinish||versions(i).includes(filterFinish)))
 return `<section class="vault75">
 <div class="emperor75 ${featured75?'debut75':''}"><div class="foil75 hologram75" style="${cr75}"></div>
 <div><small>VOLT &nbsp; / &nbsp; COLLECTOR &nbsp; • &nbsp; CR-001</small><h2>HYE 5081</h2><strong>${title75()}</strong>
 <p>${dual('Il a couru plus vite que le dernier métro. Cette nuit, Paris lui a offert sa couronne.','He outran the last train. Tonight, Paris gave him its crown.')}</p>
 ${has?btn('equip',wearing(0)==='CR'?dual('Retirer','Remove'):dual('Équiper','Equip'),'0:CR',true,'go'):btn('crown',dual('Ouvrir mon écrin offert','Open my free case'),'',save.owned.includes(0),'go')}
 ${has?btn('replay75',dual('Revoir','Replay')):''}</div></div>
 <h2>Album · ${tally(all)} &nbsp; / &nbsp; ${vault().variants.length} ${dual('variantes','variants')}</h2>
 <p>${dual('Les compteurs par clan et rareté suivent tes personnages. Choisis une finition pour voir les éditions disponibles. Les variantes sont purement visuelles.','Clan and rarity counts track characters. Select a finish to see available editions. Variants are cosmetic only.')}</p>
 <div class="chips75">${chips(CLANS.map(k=>k[S.lang]),'clan75',filterClan,i=>CARDS[i].c)}</div>
 <div class="chips75">${chips(grades(),'grade75',filterGrade,rarity)}</div>
 <div class="chips75">${['','ALT','GOLD','HOLO','CR'].map(t=>btn('finish75',t?t+' '+all.filter(i=>unlocked(i,t)).length+'/'+all.filter(i=>versions(i).includes(t)).length:dual('Toutes','All'),t,true,filterFinish===t?'active':'')).join('')}</div>
 <div class="deck">${visible.map(i=>{
 const c=makeCardInstance(i),type=filterFinish||wearing(i),own=save.owned.includes(i)
 return `<div class="slot ${own?'':'locked'}">${cardHTML({...c,edition:type})}
 <small style="color:${palette[rarity(i)]}">${grades()[rarity(i)]} · ${own?(wearing(i)||dual('Classique','Classic')):dual('À débloquer','Locked')}</small>
 <div class="choices75">${versions(i).map(t=>btn('equip',(wearing(i)===t?'✓ ':unlocked(i,t)?'':'◇ ')+t,i+':'+t,own&&unlocked(i,t),wearing(i)===t?'active':'')).join('')}</div></div>`
 }).join('')||dual('Aucune carte avec ces filtres.','No matching cards.')}</div></section>`
}
function cue75(){
 featured75=true
 ;[330,494,660,988].forEach((f,j)=>setTimeout(()=>snd(f,.36,'triangle',.06),j*135))
}
document.addEventListener('pointerout',e=>{const v=e.target.closest?.('.card.v13');if(v&&!v.contains(e.relatedTarget))['--rx','--ry','--mx','--ph'].forEach(k=>v.style.removeProperty(k))})
document.addEventListener('pointermove',e=>{
 const v=e.target.closest?.('.card.v13')
 if(v&&!v.closest('.hand')&&!S.calm){const b=v.getBoundingClientRect(),x=(e.clientX-b.left)/b.width-.5,y=(e.clientY-b.top)/b.height-.5
  v.style.setProperty('--rx',x*14+'deg');v.style.setProperty('--ry',-y*14+'deg');v.style.setProperty('--mx',50+x*100+'%');v.style.setProperty('--ph',Math.min(1,Math.hypot(x,y)*2.2))}
 const card=e.target.closest?.('.hologram75,.holo7')
 if(!card)return
 const b=card.getBoundingClientRect()
 card.style.setProperty('--pos75',100-(e.clientX-b.left)/b.width*100+'%')
 card.style.setProperty('--tilt75',90+55*(e.clientY-b.top)/b.height+'deg')
})


function openPack(g){
 const v=progress()
 if(v.opening||g<0||g>2||!Number.isInteger(g))return
 let cost=0
 if(v.packs[g])v.packs[g]--
 else if(g===0&&save.money>=90)cost=90
 else return
 const ids=[]
 for(let j=0;j<3;j++){
  const pool=POOL.filter(i=>!ids.includes(i)&&(j||rarity(i)>=g))
  const bag=pool.flatMap(i=>Array([10,6,3,1][rarity(i)]).fill(i))
  ids.push(bag[Math.floor(Math.random()*bag.length)])
 }
 v.opening={ids:shuffle(ids),shown:[],g,bonus75:roll75(ids)};v.opened++
 persist({...save,money:save.money-cost,v6:v})
}
function reveal(){
 const v=progress(),p=v.opening
 if(!p)return
 if(p.shown.length===3){update({opening:null});return}
 const i=p.ids[p.shown.length],dup=save.owned.includes(i),refund=dup?[12,18,24,30][rarity(i)]:0
 p.shown.push(refund)
 if(dup)m8().frag+=FRAG[rarity(i)]
 if(!dup)save.owned=[...save.owned,i]
 const gift=p.bonus75
 just75=gift?.id===i&&earn75(i,gift.type)
 persist({...save,money:save.money+refund,v6:v})
 snd(350+rarity(i)*160,.3,'triangle',.07,1100)
}

// V8 — Marché de Paris : vendeurs IA, revente, fragments, forge, cadeau du jour et carte des quartiers.
save.v8={frag:0,offers:[],stamp:0,games:0,day:0,last:'',bonus7:false,...save.v8}
save.v9={delta:false,on:false,...save.v9}
const DELTA_FRAG=500,DELTA_COST=1000
const deltaFits=()=>!save.deck.includes(0)||deckStars()-cardLvl(0)+5<=MAX_STARS&&mythN(save.deck.filter(i=>i!==0))<MYTH_MAX
function forgeDelta(){
 if(save.v9.delta||!save.owned.includes(0)||m8().frag<DELTA_FRAG||save.money<DELTA_COST)return
 m8().frag-=DELTA_FRAG;save.money-=DELTA_COST;save.v9.delta=true;persist(save)
}
function toggleDelta(){if(save.v9.delta&&(save.v9.on||deltaFits())){save.v9.on=!save.v9.on;persist(save)}}
function delta9HTML(){
 const v=save.v9
 return `<h2>HYE 5081 · DELTA · MY-001</h2><div class="vye8">${cardHTML({...CARDS[0],...DELTA9})}<div><p>${dual('La forme Mythique de HYE. Il garde son XP et ses éditions, et tu choisis quand le jouer. Il compte pour 5★ dans ton équipe.','HYE’s Mythic form. He keeps his XP and editions, and you choose when to play it. He counts as 5★ in your deck.')}</p><p>${fxText(DELTA9.ab)} + ${FXT.stopAb[L()]}<br>Signature : DELTA OVERLOAD</p>`
  +(v.delta?btn('deltaon',v.on?dual('Revenir à HYE classique','Back to classic HYE'):dual('Jouer HYE DELTA','Play HYE DELTA'),'',v.on||deltaFits(),'go')+(!v.on&&!deltaFits()?`<small>${dual('Ton équipe dépasserait 25★.','Your deck would go over 25★.')}</small>`:'')
  :btn('delta',dual('Forger','Forge')+' · '+DELTA_FRAG+' ◆ + '+DELTA_COST+' B','',save.owned.includes(0)&&m8().frag>=DELTA_FRAG&&save.money>=DELTA_COST,'go'))+'</div></div>'
}
const m8=()=>save.v8
const VYE=32,REINE=33,VYE_PRICE=600,FORGE=30,REINE_FORGE=150,REFRESH=15,FRAG=[3,5,8,12]
const SELLERS=['Mlle Néon','Le Chineur','Pixel_93','Tonton Vinyle','Kiosque Zoé','Rat de Cave','Mme Mosaïque','Docteur Troc']
const DAILY=[['B',50],['F',15],['P',0],['B',80],['F',25],['P',1],['R',0]]
const SPOTS=[[52,50,'Châtelet'],[79,35,'Belleville'],[41,24,'Montmartre'],[76,72,'Bercy · Ivry'],[60,8,'Saint-Denis'],[38,74,'Montparnasse'],[56,92,'Gentilly'],[13,55,'Boulogne']]
let sellArm=-1,forged=null
const cote=(i,lvl,holo=false)=>Math.round([40,70,110,170][rarity(i)]*(1+.3*(lvl-1))*(holo?1.6:1))
const resale=i=>Math.round(cote(i,cardLvl(i))*.6)
const today=()=>new Date().toLocaleDateString('sv')
const dailyReady=()=>m8().last!==today()
const canForge=()=>save.owned.some(i=>versions(i).some(t=>t!=='CR'&&!unlocked(i,t)))
function sellPlan(i,owned=save.owned,deck=save.deck){ // équipe après revente, ou null si elle ne peut plus rester valide
 if(!owned.includes(i)||i===0||CARDS[i].cr||CARDS[i].myth||owned.length<=4)return null
 const rest=owned.filter(x=>x!==i),next=deck.filter(x=>x!==i)
 for(const x of [...rest].sort((a,b)=>cardLvl(a)-cardLvl(b)))if(next.length<4&&!next.includes(x))next.push(x)
 return next.reduce((s,x)=>s+stars9(x),0)<=MAX_STARS&&mythN(next)<=MYTH_MAX?next:null
}
function genOffers(){
 m8().offers=shuffle(POOL).slice(0,5).map((id,k)=>{
  const holo=k===0||Math.random()<.2,lvl=1+Math.floor(Math.random()**2*CARDS[id].maxLvl),trend=[1.15,1,.9][Math.floor(Math.random()*3)]
  return {id,lvl,holo,trend,seller:SELLERS[Math.floor(Math.random()*SELLERS.length)],price:Math.round(cote(id,lvl,holo)*trend)}
 })
 m8().stamp=m8().games
 v10().hist=[...v10().hist,avgOffers()].slice(-HIST_MAX)
 logCards10()
}
function gain(i,lvl=1){ // nouvelle carte, ou doublon changé en fragments
 if(save.owned.includes(i)){m8().frag+=FRAG[rarity(i)];return}
 save.owned=[...save.owned,i];save.xp={...save.xp,[i]:XP_REQ[lvl-1]}
}
function buy8(k){
 const o=k<0?{id:VYE,lvl:1,price:VYE_PRICE}:m8().offers[k]
 if(!o||o.sold||save.money<o.price||(k<0&&save.owned.includes(VYE)))return
 save.money-=o.price
 gain(o.id,o.lvl)
 if(o.holo&&!earn75(o.id,'HOLO'))m8().frag+=FRAG[rarity(o.id)]
 if(k>=0)o.sold=true
 persist(save)
}
function sell8(i){
 const deck=sellPlan(i)
 if(!deck)return
 const v=progress()
 // L'XP repart à zéro : racheter puis revendre ne rapporte rien.
 persist({...save,money:save.money+resale(i),owned:save.owned.filter(x=>x!==i),deck,xp:{...save.xp,[i]:0},v6:{...v,avatar:v.avatar===i?0:v.avatar}})
}
function forge8(){
 const g=m8().frag>=FORGE&&roll75(save.owned)
 if(!g)return
 m8().frag-=FORGE;earn75(g.id,g.type);forged=g;persist(save)
}
function forgeQueen(){
 if(m8().frag<REINE_FORGE||save.owned.includes(REINE))return
 m8().frag-=REINE_FORGE;gain(REINE);persist(save)
}
const dailyLabel=([k,n])=>k==='B'?`+${n} B`:k==='F'?`+${n} ◆`:k==='P'?'Booster '+['Street','Rare'][n]:!save.owned.includes(REINE)?dual('Reine du Périph','Ring-road Queen'):m8().bonus7?'Booster '+dual('Épique','Epic'):'+60 ◆'
function daily8(){
 if(!dailyReady())return
 const [k,n]=DAILY[m8().day%7],v=progress()
 if(k==='B')save.money+=n
 if(k==='F')m8().frag+=n
 if(k==='P')v.packs[n]++
 if(k==='R'){if(!save.owned.includes(REINE))gain(REINE);else if(!m8().bonus7){m8().frag+=60;m8().bonus7=true}else v.packs[2]++}
 m8().day++;m8().last=today();persist(save)
}
const trend8=o=>o.trend>1?`<b class="trend8 up">▲ +15 % ${dual('Forte demande','High demand')}</b>`:o.trend<1?`<b class="trend8 dn">▼ −10 % ${dual('Bonne affaire','Bargain')}</b>`:dual('Prix du marché','Market price')
function market8(){
 const m=m8()
 if(!m.offers.length||m.games>=m.stamp+3){genOffers();persist(save)}
 const day=m.day%7,ready=dailyReady(),vye=save.owned.includes(VYE)
 return `<h2>${dual('Le Marché de Paris','Paris Market')}</h2>
 <p>${dual('Des collectionneurs vendent leurs cartes. Les prix suivent la rareté, le niveau et la demande. Tu peux revendre une carte à 60 % de sa cote : tu gardes toujours au moins 4 cartes.','Collectors sell their cards. Prices follow rarity, level and demand. Sell a card for 60% of its value: you always keep at least 4 cards.')}</p>
 <h2>${dual('Cadeau du jour','Daily gift')}</h2><div class="cal8">${DAILY.map((r,j)=>`<div class="day8 ${j<day?'done8':j===day&&ready?'now8':''}"><small>${dual('Jour','Day')} ${j+1}</small><b>${dailyLabel(r)}</b>${j<day?'✓':''}</div>`).join('')}</div>
 ${btn('daily',ready?dual('Récupérer le cadeau','Claim gift'):dual('Reviens demain','Come back tomorrow'),'',ready,'go')}
 <h2>${dual('Offre Collector','Collector offer')} · CR-002</h2>
 <div class="vye8">${cardHTML(makeCardInstance(VYE,4))}<div><p>${dual(tales[VYE],stories[VYE].split('|'))[3]}</p><p>${CARDS[VYE].t[L()]} · ${fxText(CARDS[VYE].ab)}<br>Signature : ${sigText(VYE)}</p>${vye?'<b>✓ '+dual('Dans ta collection','In your collection')+'</b>':btn('mbuy',VYE_PRICE+' B',-1,save.money>=VYE_PRICE,'go')}</div></div>
 <h2>${dual('Historique des prix','Price history')}</h2>${priceChart10()}<h2>${dual('Vendeurs','Sellers')}</h2><p>${dual('Nouvelles annonces dans','New listings in')} ${Math.max(1,m.stamp+3-m.games)} ${dual('partie(s)','match(es)')} ${btn('mrefresh',dual('Renouveler','Refresh')+' · '+REFRESH+' B','',save.money>=REFRESH)}</p>
 <div class="deck">${m.offers.map((o,k)=>`<div class="slot"><small>${o.seller} · ${trend8(o)}</small>${cardHTML({...makeCardInstance(o.id,o.lvl),edition:o.holo?'HOLO':''})}${btn('mbuy',o.sold?dual('Vendu','Sold'):(o.holo?'HOLO · ':'')+o.price+' B',k,!o.sold&&save.money>=o.price,o.sold?'':'go')}${spark10(o.id)}<small>${save.owned.includes(o.id)?dual('Déjà possédée : fragments','Already owned: fragments'):dual('Nouvelle carte','New card')}</small></div>`).join('')}</div>
 <h2>Forge · ${m.frag} ◆</h2><p>${dual('Chaque doublon donne des fragments. Forge une variante Gold, Holo ou ALT de tes cartes, ou la Reine du Périph.','Every duplicate gives fragments. Forge a Gold, Holo or ALT variant of your cards, or the Ring-road Queen.')}</p>
 <div class="line6">${btn('forge',dual('Forger une variante','Forge a variant')+' · '+FORGE+' ◆','',m.frag>=FORGE&&canForge(),'go')}${btn('queen',(save.owned.includes(REINE)?'✓ ':'')+dual('Forger la Reine du Périph','Forge the Ring-road Queen')+' · '+REINE_FORGE+' ◆','',m.frag>=REINE_FORGE&&!save.owned.includes(REINE),'go')}${forged?`<b>✦ ${CARDS[forged.id].n} · ${forged.type}</b>`:''}</div>
 ${delta9HTML()}<h2>${dual('Revendre','Sell')}</h2>${save.owned.filter(i=>i!==0&&!CARDS[i].cr&&!CARDS[i].myth).map(i=>`<div class="line6 sell8">${face(i)}<div><b>${CARDS[i].n}</b><br>${cardLvl(i)}★ · ${grades()[rarity(i)]}${save.deck.includes(i)?' · '+dual('dans ton équipe','in your deck'):''}</div>${btn('msell',sellArm===i?dual('Confirmer','Confirm')+' · +'+resale(i)+' B':'+'+resale(i)+' B',i,!!sellPlan(i),sellArm===i?'go':'')}</div>`).join('')}`
}
function map8(ok){
 return `<div class="map8"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><ellipse class="ring8" cx="50" cy="54" rx="44" ry="36"/><path class="seine8" d="M100 70 C82 64 72 46 54 54 S30 44 20 60 S6 68 0 64"/>${BOSSES.map(b=>`<ellipse cx="${SPOTS[b.id][0]}" cy="${SPOTS[b.id][1]}" rx="11" ry="9" fill="${CLANS[b.clan].col}" opacity=".25"/>`).join('')}</svg>
 ${BOSSES.map(b=>{const [x,y,place]=SPOTS[b.id],done=save.cleared.includes(b.id);return `<button class="spot8 ${done?'done8':''}" style="left:${x}%;top:${y}%;--c:${CLANS[b.clan].col}" data-a="boss" data-id="${b.id}" ${ok?'':'disabled'} title="${b[S.lang]} · ${weather(b.clan)} · +${b.reward} B"><b>${b.boss}${done?' ✓':''}</b><small>${place}</small>${conqGauge(b.id)}</button>`}).join('')}</div>`
}

// V10A — L'Ère des Mythiques : Pass de Saison, conquête des quartiers, historique des prix, Prestige, entrée de DELTA.
save.v10={pts:0,claimed:[],conq:BOSSES.map(b=>save.cleared.includes(b.id)?25:0),done:[],hist:[],byCard:{},prestige:'',...save.v10}
const v10=()=>save.v10
const avgOffers=()=>Math.round(m8().offers.reduce((s,o)=>s+o.price,0)/Math.max(1,m8().offers.length))
if(!v10().hist.length&&m8().offers.length)v10().hist.push(avgOffers())
const CARD_HIST_MAX=16
function logCards10(){ // un relevé par carte proposée, 16 au maximum par personnage
 const b=v10().byCard
 for(const o of m8().offers)b[o.id]=[...(b[o.id]||[]),{p:o.price,l:o.lvl,h:o.holo?1:0}].slice(-CARD_HIST_MAX)
}
if(!Object.keys(v10().byCard).length&&m8().offers.length)logCards10()
function spark10(id){
 const h=v10().byCard[id]||[]
 if(h.length<2)return `<small class="spark10">${dual('Première annonce relevée','First listing on record')}</small>`
 const W=110,H=30,P=4,v=h.map(x=>x.p),lo=Math.min(...v),hi=Math.max(...v),span=Math.max(1,hi-lo)
 const pts=v.map((p,j)=>[P+j*(W-2*P)/(v.length-1),H-P-(p-lo)/span*(H-2*P)])
 return `<span class="spark10"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${CARDS[id].n} : ${v.join(', ')} B"><polyline points="${pts.map(q=>q.join(',')).join(' ')}"/>${pts.map(([x,y],j)=>`<circle cx="${x}" cy="${y}" r="${j===pts.length-1?3.5:2.5}" class="${j===pts.length-1?'now10':''}"><title>${h[j].p} B · ${dual('niv.','lv.')} ${h[j].l}${h[j].h?' · HOLO':''}</title></circle>`).join('')}</svg><small>${h.length} ${dual('annonces','listings')} · ${lo}–${hi} B</small></span>`
}
const PASS_STEP=200,PASS_MAX=30,PASS_PTS={win:100,draw:60,lose:40},QUEST_PTS=150,CONQ_BONUS=150,DELTA_DUP=300,HIST_MAX=12
const tier10=(pts=v10().pts)=>Math.min(PASS_MAX,Math.floor(pts/PASS_STEP))
const passReward=k=>k===PASS_MAX?['D',0]:k%10===0?['P',2]:k%5===0?['P',1]:k%3===0?['F',10+k]:['B',30+5*k]
const passReady=()=>Array.from({length:tier10()},(_,j)=>j+1).filter(k=>!v10().claimed.includes(k))
const passLabel=([k,n])=>k==='B'?`+${n} B`:k==='F'?`+${n} ◆`:k==='P'?'Booster '+['Street','Rare',dual('Épique','Epic')][n]:save.v9.delta&&!v10().claimed.includes(PASS_MAX)?`+${DELTA_DUP} ◆`:'HYE DELTA'
function claimPass(){ // idempotent : chaque palier n'est payé qu'une fois
 const v=progress(),packs=v.packs.slice()
 for(const k of passReady()){
  const [kind,n]=passReward(k)
  if(kind==='B')save.money+=n
  if(kind==='F')m8().frag+=n
  if(kind==='P')packs[n]++
  if(kind==='D'){if(save.v9.delta)m8().frag+=DELTA_DUP;else save.v9.delta=true} // forgé mais pas joué d'office
  v10().claimed.push(k)
 }
 persist({...save,v6:{...v,packs}})
}
function conquer10(res){ // boss battu : +25 %, sinon +5 % ; 150 B la première fois qu'un quartier atteint 100 %
 const id=S.mode?.id
 if(id==null)return 0
 const c=v10().conq
 c[id]=Math.min(100,c[id]+(res==='win'?25:5))
 if(c[id]<100||v10().done.includes(id))return 0
 v10().done.push(id);return CONQ_BONUS
}
function passHTML(){
 const v=v10(),tier=tier10(),ready=passReady(),into=v.pts%PASS_STEP
 return `<h2>${dual('Pass de Saison','Season Pass')} · ${dual('Saison 1','Season 1')}</h2>
 <p>${dual('Gratuit. Victoire +100 pts, nul +60, défaite +40, mission +150. Un palier tous les 200 pts. HYE DELTA t’attend au palier 30.','Free. Win +100 pts, draw +60, loss +40, mission +150. One tier every 200 pts. HYE DELTA waits at tier 30.')}</p>
 <div class="line6"><b>${dual('Palier','Tier')} ${tier}/${PASS_MAX} · ${v.pts} pts</b><span class="bar10"><i style="width:${tier===PASS_MAX?100:into/PASS_STEP*100}%"></i></span><span>${tier===PASS_MAX?dual('Pass terminé','Pass complete'):PASS_STEP-into+' '+dual('pts avant le palier','pts to tier')+' '+(tier+1)}</span></div>
 ${btn('pass',ready.length?dual('Récupérer','Claim')+' · '+ready.length:dual('Rien à récupérer','Nothing to claim'),'',ready.length>0,'go')}
 <div class="pass10">${Array.from({length:PASS_MAX},(_,j)=>{const k=j+1,r=passReward(k),got=v.claimed.includes(k);return `<div class="tier10 ${got?'got10':k<=tier?'ready10':''} ${r[0]==='D'?'myth10':''}">${r[0]==='D'?`<i class="face6" style="background-image:url(hye_delta.webp);background-size:cover"></i>`:''}<small>${k}</small><b>${passLabel(r)}</b>${got?'✓':''}</div>`}).join('')}</div>`
}
function priceChart10(){
 const h=v10().hist
 if(h.length<2)return `<p>${dual('L’historique se remplit à chaque renouvellement des annonces.','The history fills up each time listings are renewed.')}</p>`
 const W=300,H=96,P=14,lo=Math.min(...h),hi=Math.max(...h),span=Math.max(1,hi-lo)
 const pt=(v,j)=>[P+j*(W-2*P)/(h.length-1),H-P-(v-lo)/span*(H-2*P)]
 const pts=h.map(pt),last=h[h.length-1]
 return `<figure class="chart10"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${dual('Prix moyen des annonces','Average listing price')}: ${h.join(', ')} B">
 <line class="axis10" x1="${P}" y1="${H-P}" x2="${W-P}" y2="${H-P}"/>
 <polyline points="${pts.map(p=>p.join(',')).join(' ')}"/>
 ${pts.map(([x,y],j)=>`<circle cx="${x}" cy="${y}" r="4"><title>${dual('Renouvellement','Renewal')} ${j+1} · ${h[j]} B</title></circle>`).join('')}
 <text x="${pts[pts.length-1][0]}" y="${pts[pts.length-1][1]-8}" text-anchor="end">${last} B</text></svg>
 <figcaption>${dual('Prix moyen des 5 annonces','Average of the 5 listings')} · min ${lo} B · max ${hi} B · ${h.length} ${dual('relevés','readings')}</figcaption></figure>`
}
const conqGauge=id=>{const p=v10().conq[id];return `<span class="conq10 ${p>=100?'full10':''}" title="${dual('Conquête','Conquest')} ${p} %"><i style="width:${p}%"></i></span><em>${p} %</em>`}
const PRESTIGE=[
 ['rookie',['Rookie du Bitume','Asphalt Rookie'],'#acefc9',()=>true,['Toujours disponible','Always available']],
 ['collec',['Collectionneur','Collector'],'#ca88ff',()=>save.owned.length>=30,['30 cartes possédées','Own 30 cards']],
 ['pass15',['Élite de la Saison','Season Elite'],'#5bcaff',()=>tier10()>=15,['Palier 15 du Pass','Pass tier 15']],
 ['conq',['Conquérant','Conqueror'],'#ff944f',()=>v10().conq.some(x=>x>=100),['Un quartier conquis à 100 %','One district at 100%']],
 ['myth',['Porteur du Delta','Delta Bearer'],'#ffc841',()=>!!save.v9.delta,['Obtenir HYE DELTA','Get HYE DELTA']],
 ['empire',['Empereur de Paris','Emperor of Paris'],'#4deaff',()=>v10().conq.every(x=>x>=100),['Les 8 quartiers à 100 %','All 8 districts at 100%']]
]
const prestige10=()=>PRESTIGE.find(p=>p[0]===v10().prestige&&p[3]())||null
const prestigeTitle=()=>{const p=prestige10();return p?' · '+p[1][L()]:''}
function prestigeHTML(){
 return `<h2>Prestige</h2><p>${dual('Débloque des cadres et des titres. Le titre choisi s’affiche à l’accueil, le cadre autour de ton avatar.','Unlock frames and titles. Your title shows on the home screen, the frame around your avatar.')}</p>
 <div class="prest10">${PRESTIGE.map(([id,name,col,ok,how])=>`<button data-a="v6prest" data-id="${id}" class="${v10().prestige===id?'active':''}" style="--pf:${col}" ${ok()?'':'disabled'}><b>${name[L()]}</b><small>${ok()?(v10().prestige===id?dual('Équipé','Equipped'):dual('Équiper','Equip')):'🔒 '+how[L()]}</small></button>`).join('')}</div>`
}
async function deltaEntrance(){ // flash or/cyan, vibration et son grave à l'entrée de DELTA
 try{navigator.vibrate?.([70,40,140])}catch{}
 snd(55,1,'sawtooth',.13,32);snd(110,.7,'triangle',.08,55)
 if(S.calm||typeof matchMedia!=='undefined'&&matchMedia('(prefers-reduced-motion: reduce)').matches)return
 const fx=document.createElement('div');fx.className='delta10';fx.setAttribute('aria-hidden','true')
 fx.style.animationDuration=1.1/S.speed+'s';fx.innerHTML='<b>HYE DELTA</b><small>MY-001 · '+dual('Mythique','Mythic')+'</small>'
 document.body.append(fx);await wait(1100);fx.remove()
}

const LAB_IDS=CARDS.map(c=>c.i) // Labo : toutes les cartes, Mythiques et HYE compris, au niveau max
function labStart(how){
 labMirror=how==='mirror'
 labHand=[...labHand,...shuffle(LAB_IDS.filter(i=>!labHand.includes(i)))].slice(0,4)
 return start(how==='boss'?BOSSES[Math.random()*BOSSES.length|0]:null,false,'lab')
}
function lab13(){
 return `<h2>${dual('Laboratoire','Lab')}</h2><p class="notice75">${dual('Duels d\'essai au niveau max avec toutes les cartes. Aucun gain, aucune XP, rien n\'est enregistré.','Test duels at max level with every card. No rewards, no XP, nothing is saved.')}</p>
 <p>${dual('Ta main','Your hand')} : ${labHand.length}/4 ${dual('(complétée au hasard)','(random fill)')}</p>
 <div class="actions11">${btn('labgo',dual('Duel libre','Free duel'),'free',true,'go')}${btn('labgo',dual('Miroir','Mirror'),'mirror')}${btn('labgo','Boss','boss')}</div>
 <div class="lab13">${LAB_IDS.map(i=>btn('labpick',face(i,9)+'<small>'+CARDS[i].n+'</small>',i,true,labHand.includes(i)?'on13':'')).join('')}</div>`
}
function nav6(){
 const v=progress(),ready=quests().filter((q,i)=>q[1]>=q[2]&&!v.claims.includes(i)).length
 const tabs={home:dual('Ville','City'),league:dual('Ligue','League'),draft:'Draft',quests:'Missions'+(ready?' • '+ready:''),lab:'Labo',packs:'Boosters',market:dual('Marché','Market')+(dailyReady()?' • 1':''),pass:'Pass'+(passReady().length?' • '+passReady().length:''),pantheon:dual('Panthéon','Pantheon')+(mythReady().length?' • '+mythReady().length:''),cards:dual('Collection','Collection'),album:'Album',profile:dual('Profil','Profile')}
 return `<nav class="tabs6">${Object.entries(tabs).map(([k,n])=>btn('tab',n,k,true,page===k?'active':'')).join('')}</nav>`
}
const warning6=()=>valid()?'':`<p class="warn6">${dual('Ajuste ton équipe dans Collection : 25 étoiles et 2 Mythiques au plus.','Adjust your deck in Collection: 25 stars and 2 Mythics at most.')}</p>`
function hub6(){
 const v=progress(),d=v.draft
 return `<div class="city6"><div><small>BITUME / ${VERSION}</small><h2>${dual('Le Panthéon des Clans','Pantheon of the Clans')}</h2><p>${v.nick||dual('Joueur','Player')}${prestigeTitle()} · Pass ${tier10()}/${PASS_MAX} · ${dual('Niv.','Lv.')} ${1+Math.floor(v.xp/150)} · ${names()[rank(v.elo)]} / ${v.elo} Elo</p><div class="btns"><button class="go" data-a="quick" ${valid()?'':'disabled'}>${t('play')}</button>${btn('tab',dual('Mon équipe','My deck')+' • '+deckStars()+'★','cards')}</div></div>${btn('tab',unlocked(0,'CR')?'Album • CR-001':dual('Cadeau • HYE 5081','Gift • HYE 5081'),'album',true,'gift75')}<i class="face6 cr75m" style="${cr75}"></i></div>
 ${warning6()}<div class="tiles6">${[['league',dual('Ligue solo','Solo league'),names()[rank(v.elo)]+' / '+v.elo+' Elo',5],['draft',dual('Arène Draft','Draft arena'),d&&!d.closed?d.w+' / 7 • '+d.l+' / 3':dual('Choisis tes 4 cartes','Pick your 4 cards'),10],['packs','Boosters',v.opening?dual('À révéler','Reveal'):v.packs.reduce((a,b)=>a+b,0)+' × '+dual('disponible(s)','available'),13],['market',dual('Marché de Paris','Paris Market'),dailyReady()?dual('Cadeau du jour !','Daily gift!'):m8().frag+' ◆ fragments',VYE]].map(([k,n,label,i])=>btn('tab',`${faceTard(i,4)}<div><b>${n}</b><small>${label} ↗</small></div>`,k)).join('')}</div>`
}
function sub6(){
 const v=progress(),d=v.draft
 switch(page){
 case 'album':return album75()
 case 'lab':return lab13()
 case 'market':return market8()
 case 'pass':return passHTML()
 case 'pantheon':return pantheonHTML()
 case 'league':return `<h2>${dual('Ligue solo','Solo league')} / ${v.elo} Elo</h2>
 <p>${dual('Affronte une IA avec deux duos de clans. Limite de 25 étoiles. La première partie débloque la prime Bronze. Chaque prime est unique.','Face an AI with two clan pairs. 25-star cap. Play once for Bronze. Each prize is awarded once.')}</p>
 <p>${v.wins} V · ${v.losses} D · ${v.draws} = · Record ${v.high}</p>
 ${names().map((n,i)=>`<div class="line6 ${rank(v.elo)===i?'current6':''}"><b>${n}</b> ${i*500}+ Elo <span>${['100 B','250 B','500 B','Booster ★★★','HYE PRIME ✦'][i]} ${v.prizes.includes(i)?'✓':''}</span></div>`).join('')}
 ${warning6()}${btn('league',dual('Duel classé','Ranked duel'),'',valid(),'go')}`
 case 'draft':return `<h2>${dual('Arène','Arena')} / Draft</h2>
 <p>${dual('Choisis 4 cartes prêtées au niveau 3. Vise 7 victoires avant 3 défaites. Un nul ne compte pas. Coffre de 30 pièces + 20 par victoire. Booster rare dès 3 victoires, épique à 7.','Pick four borrowed level 3 cards. Reach 7 wins before 3 losses. Draws do not count. Chest of 30 coins + 20 per win. Rare pack at 3 wins, epic at 7.')}</p>
 ${!d||d.closed?(d?`<p>${d.w} V · ${d.l} D · +${d.chest} B ✓</p>`:'')+btn('new',dual('Faire ma sélection','Start picking'),' ',true,'go'):`<div class="team6">${d.team.map(i=>face(i,3)).join('')}<b>${d.team.length}/4 · ${d.w} V · ${d.l} D</b></div>
 ${d.offer.length?`<div class="three6">${d.offer.map(i=>`<div>${cardHTML(makeCardInstance(i,3))}${btn('pick',dual('Choisir','Pick')+' '+CARDS[i].n,i,true,'go')}</div>`).join('')}</div>`:btn('draft',dual('Combattre','Fight'),'',true,'go')}`}`
 case 'quests':return `<h2>Missions / ${v.claims.length} / ${quests().length}</h2>${quests().map(([n,p,total,reward],i)=>`<div class="line6">${face([0,5,10,0,14,18][i],4)}<div><b>${n}</b><br><progress max="${total}" value="${p}"></progress> ${Math.min(p,total)}/${total}</div>${btn('claim',v.claims.includes(i)?'✓':reward?'+'+reward+' B':'Booster ★★',i,!v.claims.includes(i)&&p>=total,'go')}</div>`).join('')}`
 case 'packs':{
 const p=v.opening
 if(p)return `<h2>${dual('Révélation','Reveal')} · ${p.shown.length}/3</h2>
 <div class="three6 ${p.shown.length?"":"tear6"}">${p.ids.map((i,j)=>j<p.shown.length?`<div class="flip6 ${p.bonus75?.id===i&&just75?"prize75":""} ${rarity(i)===3?"gold6":""} ${j===p.shown.length-1?"fresh6":""} halo10" style="--shine:${palette[rarity(i)]};--r:${rarity(i)}">${cardHTML({...makeCardInstance(i),edition:p.bonus75?.id===i?p.bonus75.type:""})}<b>${p.bonus75?.id===i?"✦ "+p.bonus75.type+" · ":""}${grades()[rarity(i)]} · ${p.shown[j]?'+'+p.shown[j]+' B · +'+FRAG[rarity(i)]+' ◆':dual('Nouvelle','New')}</b></div>`:`<div class="back6">B</div>`).join('')}</div>
 ${btn('reveal',p.shown.length===3?dual('Terminer','Done'):dual('Révéler la carte','Reveal card'),'',true,'go')}`
 return `<h2>Boosters</h2><p class="notice75">${dual('Une variante inédite incluse si une carte du tirage le permet. Retrouve tes éditions dans Album.','One new variant if available for your draw. Find your editions in Album.')}</p><p>${dual('3 cartes différentes. Les doublons valent de 12 à 30 pièces et des fragments pour la forge. Les boosters de récompense garantissent au moins une carte de la rareté indiquée ou supérieure.','3 different cards. Duplicates pay 12 to 30 coins plus forge fragments. Reward packs guarantee one card of the indicated rarity or higher.')}</p>
 <div class="three6">${v.packs.map((n,g)=>`<div><div class="wrap6" style="--shine:${palette[g]}">${face([1,5,10][g],4)}<b>BITUME</b><strong>${['Street','Rare',dual('Épique','Epic')][g]} × ${n}</strong></div>${btn('open',n?dual('Ouvrir','Open'):g?dual('À gagner','Earn in game'):'90 B',g,n>0||(!g&&save.money>=90),'go')}</div>`).join('')}</div>`}
 case 'profile':return `<p>Collector · ${vault().variants.length} / ${CARDS.reduce((s,c)=>s+versions(c.i).length,0)} ${unlocked(0,"CR")?" · CR-001":""}</p><h2>${v.nick||dual('Mon profil','My profile')}</h2><div class="team6 ${prestige10()?'frame10':''}" style="--pf:${prestige10()?.[2]||'transparent'}">${face(v.avatar,cardLvl(v.avatar))}<input id="nick6" maxlength="16" aria-label="Pseudo" placeholder="Pseudo" value="${v.nick}">${btn('name','OK')}</div>
 <p>${dual('Niveau','Level')} ${1+Math.floor(v.xp/150)} · ${v.xp%150}/150 XP · ${save.w} V · ${save.l} D</p>
 <div class="line6"><b>${names()[rank(v.elo)]} / ${v.elo} Elo</b><span>Collection ${save.owned.length}/${CARDS.length} · Missions ${v.claims.length}/${quests().length} · Boosters ${v.opened}</span></div>
 <div class="line6"><b>${dual("Trophées","Trophies")}</b><span>${v.prizes.map(n=>names()[n]+" ★").join("  ")||dual("Joue ton premier duel classé","Play your first ranked duel")}</span></div>${prestigeHTML()}<h2>Avatar</h2><div class="avatars6">${save.owned.map(i=>btn('avatar',face(i)+CARDS[i].n,i,true,v.avatar===i?'active':'')).join('')}</div>`
 }
 return ''
}
function action6(a,id){
 if(!['menu','end'].includes(S.ov?.type))return
 const i=+id
 featured75=false;just75=false;if(a!=='msell')sellArm=-1;if(a!=='forge')forged=null
 sfx.click()
 switch(a){
 case 'tab':page=id;break
 case 'clan75':filterClan=i;break
 case 'grade75':filterGrade=i;break
 case 'finish75':filterFinish=id;break
 case 'crown':if(earn75(0,'CR')){persist(save);cue75()}break
 case 'replay75':cue75();break
 case 'equip':{
  const [num,t]=id.split(':'),n=+num
  if(unlocked(n,t)){vault().equipped[n]=wearing(n)===t?'':t;persist(save)}
  break
 }
 case 'league':case 'draft':return ranked(a)
 case 'labpick':labHand=labHand.includes(i)?labHand.filter(x=>x!==i):[...labHand,i].slice(-4);break
 case 'labgo':return labStart(id)
 case 'claim':takeQuest(i);break
 case 'new':if(progress().draft?.closed)update({draft:null});draftPick(-1);break
 case 'pick':draftPick(i);break
 case 'open':openPack(i);if(progress().opening)snd(120,.52,'triangle',.08,1250);break
 case 'reveal':reveal();break
 case 'daily':daily8();break
 case 'mbuy':buy8(i);break
 case 'mrefresh':if(save.money>=REFRESH){save.money-=REFRESH;genOffers();persist(save)}break
 case 'msell':if(sellArm===i){sell8(i);sellArm=-1}else sellArm=i;break
 case 'forge':forge8();break
 case 'queen':forgeQueen();break
 case 'delta':forgeDelta();break
 case 'deltaon':toggleDelta();break
 case 'pass':claimPass();break
 case 'myclaim':claimMyth(i);break
 case 'myforge':forgeMyth(i);break
 case 'prest':if(PRESTIGE.some(p=>p[0]===id&&p[3]())){v10().prestige=v10().prestige===id?'':id;persist(save)}break
 case 'avatar':if(save.owned.includes(i))update({avatar:i});break
 case 'name':update({nick:$('#nick6').value.replace(/[^\p{L}\d _-]/gu,'').trim().slice(0,16)});break
 }
 render()
 if(a==='tab'||a==='open')$('#ov').scrollTop=0
}


const persist=next=>{save=next;store.set('bitume-v2',save)};

function cardLvl(id,xpVal=(save.xp[id]||0)){
 const c=CARDS[id];let l=1;
 if(c.myth)return 5 // fixe : pas de XP_REQ[4]
 for(let k=1;k<c.maxLvl;k++)if(xpVal>=XP_REQ[k])l=k+1;
 return l;
}
function resolveAbilityForLevel(baseAb,lvl,maxLvl){
 if(!baseAb||lvl<2)return null; // Éveil au niveau 2★
 if(lvl>=maxLvl||baseAb.vBase==null)return {...baseAb};
 return {...baseAb,v:baseAb.vBase};
}
const DELTA9={n:'HYE DELTA',lvl:5,maxLvl:5,p:8,d:5,ab:{k:'att',v:7,c:'first'},ab2:{k:'stopAb',c:'first'},baseAb:{k:'att',v:7,c:'first'},unlocked:true,isMax:true,img:'hye_delta.webp',cr:'MY-001',delta:true,edition:'',t:['MY-001 · Mythique','MY-001 · Mythic']}
const deltaOn=()=>!!(save.v9?.delta&&save.v9.on)
function makeCardInstance(id,forcedLvl=null){
 if(id===0&&forcedLvl==null&&deltaOn())return {...CARDS[0],...DELTA9} // jamais en Draft ni chez l'IA : ils passent un niveau forcé
 if(CARDS[id].myth)return {...CARDS[id],lvl:5,p:CARDS[id].p[0],d:CARDS[id].d[0],baseAb:CARDS[id].ab,unlocked:true,isMax:true}
 const base=CARDS[id],lvl=forcedLvl?Math.min(base.maxLvl,forcedLvl):cardLvl(id);
 const activeAb=resolveAbilityForLevel(base.ab,lvl,base.maxLvl);
 return {...base,lvl,p:base.p[lvl-1],d:base.d[lvl-1],ab:activeAb,baseAb:base.ab,unlocked:lvl>=2,isMax:lvl>=base.maxLvl};
}
const stars9=id=>id===0&&deltaOn()?5:cardLvl(id)
const deckStars=()=>save.deck.reduce((s,id)=>s+stars9(id),0);

const S={lang:store.get('cdb-lang','fr'),muted:store.get('cdb-mute',false),speed:store.get('cdb-speed',1),calm:store.get('cdb-calm',false),ov:null,me:null,op:null,round:0,msg:null,phase:'menu',sel:null,mode:null,lastXp:[]};
const wait=ms=>new Promise(r=>setTimeout(r,ms/S.speed));
const t=(k,o={})=>String(T[S.lang][k]).replace(/\{(\w+)\}/g,(_,x)=>o[x]);
const L=()=>S.lang==='fr'?0:1;
function fxText(e){
 if(!e)return t('none');
 let s=FXT[e.k][L()].replaceAll('{v}',e.v).replaceAll('{min}',e.min??1).replaceAll('{max}',e.max??12).replaceAll('{f}',e.flux??1)+(e.minBid?' · '+dual('mise','bid')+' ≥ '+e.minBid:'');
 return e.c?CND[e.c][L()]+(L()?': ':' : ')+s:s;
}

/* ---------- sound ---------- */
let AC;
function snd(f,d=.12,type='square',vol=.06,to){if(S.muted)return;try{AC=AC||new AudioContext();const n=AC.currentTime,o=AC.createOscillator(),g=AC.createGain();o.type=type;o.frequency.setValueAtTime(f,n);if(to)o.frequency.exponentialRampToValueAtTime(to,n+d);g.gain.setValueAtTime(vol,n);g.gain.exponentialRampToValueAtTime(.001,n+d);o.connect(g).connect(master14());o.start(n);o.stop(n+d)}catch{}}
let MASTER14 // V14b.1 : tous les sons passent par ce volume maître (0 si Son coupé), y compris ceux déjà programmés
function master14(){if(!MASTER14){MASTER14=AC.createGain();MASTER14.gain.value=S.muted?0:1;MASTER14.connect(AC.destination)}return MASTER14}
function mute14(){if(MASTER14){MASTER14.gain.cancelScheduledValues(0);MASTER14.gain.value=S.muted?0:1}} // valeur directe : une automatisation posée pendant une coupure (contexte suspendu) restait bloquée à 0
const sfx={click:()=>snd(660,.05),tick:()=>snd(1200,.03,'square',.03),hit:()=>{snd(200,.4,'sawtooth',.18,40);snd(90,.3,'square',.12,30)},win:()=>[523,659,784,1046].forEach((f,i)=>setTimeout(()=>snd(f,.18,'triangle',.1),i*110)),lose:()=>[392,330,262].forEach((f,i)=>setTimeout(()=>snd(f,.25,'triangle',.1),i*150)),round:()=>snd(330,.25,'sawtooth',.08,660)};

/* ---------- rules engine ---------- */
const bonusOn=(p,c)=>p.hand.filter(x=>x.c===c.c).length>1;
const side=(p,c,v,rage,first,foe)=>({card:c,volts:v,rage,first,prev:p.prev,bonus:bonusOn(p,c),round:S.round,behind:!!foe&&p.hp<foe.hp});
const COND={first:s=>s.first,second:s=>!s.first,rev:s=>s.prev==='l',r4:s=>s.round===4,behind:s=>s.behind,bet0:s=>s.volts===0,bet2:s=>s.volts<=2,bet3:s=>s.volts>=3,bet4:s=>s.volts>=4};
const condOk=(e,s,won)=>(!e.minBid||s.volts>=e.minBid)&&(!e.c||(e.c==='win'?won===true:e.c==='lose'?won===false:COND[e.c](s)));
const red=(val,v,min=0)=>val>min?Math.max(min,val-v):val;

function terrain(){return S.mode?.clan}
function weather(i){return [
 dual('Départ sous tension · +1 Flux chacun','Live start · +1 Flux each'),
 dual('Fournaise · +1 dégât en manche 4','Heatwave · +1 damage in round 4'),
 dual('Silence · pouvoirs bloqués en manche 1','Silence · abilities blocked in round 1'),
 dual('Pluie acide · −1 PV chacun par manche','Acid rain · −1 HP each round'),
 dual('Carrosserie · 1 dégât de moins chacun (min. 1)','Bodywork · 1 less damage each (min 1)'),
 dual('Écho des cryptes · effets de victoire doublés','Crypt echo · victory effects doubled'),
 dual('Chantier · Surchauffe à 2 Flux','Building site · Overheat costs 2 Flux'),
 dual('Air vicié · soins neutralisés','Foul air · healing blocked')
][i]}
const rageCost=()=>terrain()===6?2:3
function resolve(A,B){
 const sd=[A,B].map(s=>({
  s,
  fx:[
   ...(s.card.ab&&(s.card.unlocked!==false)?[{e:s.card.ab,src:'ab',stopped:terrain()===2&&S.round===1}]:[]),
   ...(s.card.ab2?[{e:s.card.ab2,src:'ab',stopped:terrain()===2&&S.round===1}]:[]),
   ...(s.bonus?[{e:CLANS[s.card.c].b,src:'bo',stopped:false}]:[])
  ]
 }));
 // 1. Stop Pouvoir / Stop Bonus s'appliquent en premier (symétrique)
 [0,1].forEach(x=>sd[x].fx.forEach(f=>{
  if(!(terrain()===2&&S.round===1&&f.src==='ab')&&condOk(f.e,sd[x].s)){
   if(f.e.k==='stopAb')sd[1-x].fx.filter(g=>g.src==='ab').forEach(g=>g.stopped=true);
   if(f.e.k==='stopBo')sd[1-x].fx.filter(g=>g.src==='bo').forEach(g=>g.stopped=true);
  }
 }));
 const on=x=>sd[x].fx.filter(f=>!f.stopped&&condOk(f.e,sd[x].s));
 const st=sd.map(x=>({p:x.s.card.p,d:x.s.card.d+Number(terrain()===1&&S.round===4),a:0}));
 [0,1].forEach(x=>on(x).forEach(({e})=>{if(e.k==='pow')st[x].p+=e.v;if(e.k==='dmg')st[x].d+=e.v;if(e.k==='att')st[x].a+=e.v}));
 [0,1].forEach(x=>on(x).forEach(({e})=>{const y=st[1-x];if(e.k==='opPow')y.p=red(y.p,e.v,e.min);if(e.k==='opDmg')y.d=red(y.d,e.v,e.min??1)}));
 const att=[0,1].map(x=>st[x].p*(sd[x].s.volts+1)+st[x].a);
 const attBrut=[...att]; // attaque avant les réductions adverses : sert seulement à l'affichage (baisse réellement appliquée)
 [0,1].forEach(x=>on(x).forEach(({e})=>{if(e.k==='opAtt')att[1-x]=red(att[1-x],e.v,e.min)}));
 const dmg=[0,1].map(x=>{const d=st[x].d+(sd[x].s.rage?2:0);return terrain()===4?Math.max(1,d-1):d});
 const w=att[0]!==att[1]?(att[0]>att[1]?0:1):A.card.p!==B.card.p?(A.card.p<B.card.p?0:1):(A.first?0:1);
 const post=[];
 [0,1].forEach(x=>sd[x].fx.forEach(f=>{
  f.on=!f.stopped&&condOk(f.e,sd[x].s,x===w);
  if(f.on&&['heal','volts','poison','regen','burn','drain'].includes(f.e.k)&&!(terrain()===7&&['heal','regen'].includes(f.e.k)))
   post.push({x,e:terrain()===5&&f.e.c==='win'?{...f.e,v:f.e.v*2,x2:true}:f.e});
 }));
 return {att,attBrut,dmg,p:st.map(s=>s.p),w,fx:sd.map(x=>x.fx),post};
}

{ // Auto-vérification du moteur de règles (évite les régressions)
 const c=(p,d,ab,cl=0)=>({p,d,ab,c:cl,i:0,n:'t',unlocked:true}),pl={hand:[],prev:null,hp:12},lo={hand:[],prev:null,hp:5};
 // 1. Formule d'attaque
 let r=resolve(side(pl,c(5,3,null),2,false,true,pl),side(pl,c(4,3,null),2,false,false,pl));
 console.assert(r.att[0]===15&&r.att[1]===12&&r.w===0,'attack formula');
 // 2. Réduction de dégâts & départage d'égalité à l'ouverture
 r=resolve(side(pl,c(6,4,null),0,false,true,pl),side(pl,c(6,4,{k:'opDmg',v:2,min:1}),0,false,false,pl));
 console.assert(r.dmg[0]===2&&r.w===0,'damage taken reduction, tie goes to opener');
 // 3. Condition En retard (behind)
 r=resolve(side(lo,c(5,3,{k:'att',v:4,c:'behind'}),0,false,false,pl),side(pl,c(7,3,null),0,false,true,lo));
 console.assert(r.att[0]===9&&r.w===0,'behind condition');
 // 4. Condition Mise nulle (bet0)
 r=resolve(side(pl,c(6,3,{k:'att',v:6,c:'bet0'}),1,false,true,pl),side(pl,c(6,3,null),1,false,false,pl));
 console.assert(r.att[0]===12,'zero-bet condition off when betting');
 // 5. Stop Pouvoir annule le pouvoir adverse (et réciproquement)
 r=resolve(side(pl,c(6,3,{k:'stopAb'}),0,false,true,pl),side(pl,c(6,3,{k:'att',v:5}),0,false,false,pl));
 console.assert(r.att[0]===6&&r.att[1]===6&&r.w===0,'stopAb cancels opponent ability');
 r=resolve(side(pl,c(6,3,{k:'stopAb'}),0,false,true,pl),side(pl,c(5,3,{k:'stopAb'}),0,false,false,pl));
 console.assert(r.fx[0][0].stopped&&r.fx[1][0].stopped,'symmetric stopAb cancels both');
 // 6. Stop Bonus annule le bonus de clan adverse
 const bPl={hand:[{c:0},{c:0}],prev:null,hp:12};
 r=resolve(side(pl,c(6,3,{k:'stopBo'},1),0,false,true,bPl),side(bPl,c(6,3,null,0),0,false,false,pl));
 console.assert(r.att[1]===6&&r.w===0,'stopBo cancels opponent clan bonus');
 // 7. Poison s'active uniquement en cas de victoire et génère un effet post-combat
 r=resolve(side(pl,c(7,3,{k:'poison',v:2,min:2,c:'win'}),0,false,true,pl),side(pl,c(5,3,null),0,false,false,pl));
 console.assert(r.w===0&&r.post.length===1&&r.post[0].e.k==='poison'&&r.post[0].e.v===2,'poison triggers on win');
 // 8. Terrains V7 : Chrome −1 dégât (min 1), Spectre double les effets de victoire, Venin bloque les soins, Béton surchauffe à 2
 S.mode={clan:4};r=resolve(side(pl,c(7,1,null),0,false,true,pl),side(pl,c(5,3,null),0,false,false,pl));console.assert(r.dmg[0]===1&&r.dmg[1]===2,'chrome terrain');
 S.mode={clan:5};r=resolve(side(pl,c(7,3,{k:'poison',v:2,min:2,c:'win'}),0,false,true,pl),side(pl,c(5,3,null),0,false,false,pl));console.assert(r.post[0].e.v===4,'spectre terrain');
 S.mode={clan:7};r=resolve(side(pl,c(7,3,{k:'heal',v:2,c:'win'}),0,false,true,pl),side(pl,c(5,3,null),0,false,false,pl));console.assert(!r.post.length,'venin terrain');
 S.mode={clan:6};console.assert(rageCost()===2,'beton terrain');S.mode=null;console.assert(rageCost()===3,'normal overheat');
 console.assert(CARDS.every(c=>c.p.length===c.d.length&&CLANS[c.c])&&BOSSES.every(b=>b.deck.every(i=>CARDS[i].c===b.clan)),'V7 data');
 console.assert(!POOL.includes(VYE)&&!POOL.includes(REINE)&&CARDS[VYE].c===0&&CARDS[REINE].c===6&&rarity(REINE)===3,'V8 collectors');
 console.assert(cote(1,1)<cote(1,3)&&cote(1,1,true)>cote(1,1)&&Math.round(cote(1,3)*.6)<cote(1,3),'V8 cote');
 const plan=sellPlan(4,[0,1,2,3,4],[1,2,3,4]);console.assert(plan&&plan.length===4&&!plan.includes(4)&&plan.includes(0),'V8 revente garde 4 cartes');
 console.assert(sellPlan(1,[0,1,2,3],[0,1,2,3])===null&&sellPlan(0,[0,1,2,3,4],[1,2,3,4])===null&&sellPlan(VYE,[0,1,2,3,VYE],[0,1,2,3])===null,'V8 revente bloquée');
 r=resolve(side(pl,c(5,3,{k:'att',v:5,c:'bet4'}),4,false,true,pl),side(pl,c(5,3,null),3,false,false,pl));console.assert(r.att[0]===30&&r.att[1]===20,'V9 bet4');
 r=resolve(side(pl,c(5,3,{k:'att',v:5,c:'bet4'}),3,false,true,pl),side(pl,c(5,3,null),3,false,false,pl));console.assert(r.att[0]===20,'V9 bet4 off');
 r=resolve(side(pl,c(4,3,{k:'burn',v:2,min:2,c:'lose'}),0,false,true,pl),side(pl,c(6,3,null),0,false,false,pl));console.assert(r.w===1&&r.post.length===1&&r.post[0].x===0&&r.post[0].e.k==='burn','V9 burn on defeat');
 S.mode={clan:7};r=resolve(side(pl,c(7,3,{k:'drain',v:2,c:'win'}),0,false,true,pl),side(pl,c(5,3,null),0,false,false,pl));console.assert(r.post[0]?.e.k==='drain','V9 drain kept in Venin (Flux only)');
 S.mode={clan:5};r=resolve(side(pl,c(7,3,{k:'drain',v:2,c:'win'}),0,false,true,pl),side(pl,c(5,3,null),0,false,false,pl));console.assert(r.post[0].e.v===4&&r.post[0].e.x2,'V9 drain doubled in Spectre');S.mode=null;
 {const D={...c(8,5,{k:'att',v:7,c:'first'}),ab2:{k:'stopAb',c:'first'}};
  r=resolve(side(pl,D,0,false,true,pl),side(pl,c(6,3,{k:'att',v:5}),0,false,false,pl));console.assert(r.att[0]===15&&r.att[1]===6,'V9 DELTA opening');
  r=resolve(side(pl,D,0,false,false,pl),side(pl,c(6,3,{k:'att',v:5}),0,false,true,pl));console.assert(r.att[0]===8&&r.att[1]===11,'V9 DELTA reply: no effect');
  r=resolve(side(pl,D,0,false,true,pl),side(pl,c(6,3,{k:'stopAb'}),0,false,false,pl));console.assert(r.att[0]===8&&r.fx[0].every(f=>f.stopped),'V9 stopAb blocks all of DELTA')}
}

/* ---------- AI ---------- */
function aiPick(self,foe,foeCard,selfFirst){
 const mine=self.hand.filter(c=>!c.used),foeLeft=foe.hand.filter(c=>!c.used);
 const theirs=foeCard?[foeCard]:foeLeft;
 const g=Math.max(0,Math.min(foe.volts,Math.round(foe.volts/foeLeft.length+Math.random()*3-1)));
 let best=null;
 for(const c of mine)for(let v=0;v<=self.volts;v++)for(const rage of [false,true]){
  const cost=v+(rage?rageCost():0);if(cost>self.volts)continue;
  let sc=0;
  for(const f of theirs){const r=resolve(side(self,c,v,rage,selfFirst,foe),side(foe,f,g,false,!selfFirst,self));
   sc+=r.w===0?r.dmg[0]+(r.dmg[0]>=foe.hp?20:0):-r.dmg[1]-(r.dmg[1]>=self.hp?20:0)}
  sc=sc/theirs.length-cost*(mine.length===1?0:1.1)+Math.random()*(match==='league'?[6,4,2,1,.4][rank(enemyRating)]:1.5);
  if(!best||sc>best.sc)best={c,v,rage,sc};
 }
 return {c:best.c,v:best.v,rage:best.rage};
}

/* ---------- rendering ---------- */
function starsHTML(lvl,max){
 return `<span class="stars">${'★'.repeat(lvl)}<em>${'★'.repeat(max-lvl)}</em></span>`;
}
// V13c : cadre premium sur toutes les cartes (sauf l'édition CR, qui garde son visuel) ; silhouette = rareté, couleurs = clan
const tier13=c=>c.myth||c.delta?'my13':['com13','rar13','epi13','leg13','my13'][rarity(c.i)]
function cardHTML(c,{cls='',bonus=true,i='',showXp=false}={}){
 const type=special(c),foil=type==='HOLO'||type==='CR',gold=type==='GOLD'||type==='CR'
 const v13=type!=='CR'
 const k=CLANS[c.c],xp=save.xp[c.i]||0;
 const prevReq=XP_REQ[c.lvl-1]||0,nextReq=XP_REQ[c.lvl]||prevReq;
 const pct=c.lvl>=c.maxLvl?100:Math.min(100,Math.max(0,(xp-prevReq)/(nextReq-prevReq)*100));
 const shownAb=c.ab||c.baseAb;
 let abClass='',abLabel=fxText(shownAb)+(c.ab2?' + '+fxText(c.ab2.c===shownAb?.c?{...c.ab2,c:undefined}:c.ab2):'');
 if(!c.unlocked){
  abClass='ab-lock';
  abLabel=`${fxText(shownAb)} (${t('abLocked')})`;
 }else if(!c.isMax&&c.baseAb&&c.baseAb.vBase!=null){
  abClass='ab-mid';
  abLabel=`${fxText(c.ab)} ${t('abBoost',{v:c.baseAb.v})}`;
 }
 const nums=`<div class="nums"><b title="${t('power')}"><i class="ip"></i>${c.p}</b><b title="${t('damage')}"><i class="id"></i>${c.d}</b></div>`
 const tr13=v13?tier13(c):''
 const fx13=v13?`${tr13==='my13'?`<i class="ring13"></i><i class="sh13">${'<b></b>'.repeat(5)}</i>`:''}${c.c===1?'<i class="ph13"></i>':''}<i class="em13">${'<b></b>'.repeat(7)}</i>${tr13==='leg13'?'<i class="cw13"></i>':''}<i class="gl13"></i>`:''
 return `<div class="card ${cls} ${v13?"v13 k13-"+CLAN_KEYS[c.c]+" "+tr13:""} ${gold||c.cr?"gold75":""} ${c.myth||c.delta?"myth115":""} ${c.i===0&&progress().prizes.includes(4)?"prime6":""}" style="--c:${k.col}" data-i="${i}" ${i!==''?'tabindex="0" role="button"':''}><div class="pic ${foil?'hologram75':c.isMax?'legend':''}" role="img" aria-label="${c.n}" style="${finishArt(c,type)}">${fx13}<span class="cl ${v13?(bonus?'on13':'off13'):''}" ${v13&&!bonus?`title="${t('bonus')} ${k[S.lang]} ${t('bonusOff')}"`:''}>${k[S.lang]}</span>${starsHTML(c.lvl,c.maxLvl)}<span class="nm">${type==="CR"?"HYE 5081 [CR]":c.n+(type?" • "+type:c.i===0&&progress().prizes.includes(4)?" PRIME":"")}</span></div>${tr13==='my13'?'<i class="crown13"></i>':''}${nums}${showXp?`<div class="xpbar"><i style="width:${pct}%"></i></div>`:''}<div class="tx"><p class="${abClass}"><span>${c.t[L()]}</span>${abLabel}</p><p class="bo ${bonus?'':'off'}"><span>${t('bonus')} ${k[S.lang]} ${bonus?'':t('bonusOff')}</span>${fxText(k.b)}</p></div>${c.res?`<span class="res ${c.res}">${c.res==='w'?'✓':'✗'}</span>`:''}</div>`;
}
const pips=n=>'<i></i>'.repeat(Math.max(0,n));
function barHTML(p,name,col){
 const dot=p.dot?(p.dot.k==='poison'?`<span class="badge-dot psn">−${p.dot.v} PV/t</span>`:`<span class="badge-dot reg">+${p.dot.v} PV/t</span>`):'';
 return `<div class="who">${p===S.me?face(progress().avatar):'<span class="av" style="--c:'+col+'">'+name.replace(/^#\d+ · /,'')[0]+'</span>'}${name}${dot}</div><div class="stat hp"><span>${t('life')}</span><strong>${p.hp}</strong><div class="meter"><i style="width:${Math.min(100,p.hp/12*100)}%"></i></div></div><div class="stat vt"><span>${t('volts')}</span><strong>${p.volts}</strong><div class="pips">${pips(p.volts)}</div></div>`;
}
function render(){
 document.documentElement.lang=S.lang;document.title=t('title');
 $('#langBtn').textContent=S.lang==='fr'?'EN':'FR';$('#sndBtn').textContent=S.muted?t('mute'):t('sound');$('#spdBtn').textContent='×'+S.speed;document.documentElement.classList.toggle('calm13',S.calm);$('#fxBtn').textContent=S.calm?dual('Effets réduits','Reduced FX'):dual('Effets','FX');
 if(S.me){
  $('#opBar').innerHTML=barHTML(S.op,S.opName,'#ff4b3e');$('#myBar').innerHTML=barHTML(S.me,progress().nick||t('you'),'#e6ff3c');
  $('#opHand').innerHTML=S.op.hand.map((c,i)=>{const pk=S.op.pend&&S.op.pend.c===c&&!c.used;return cardHTML(c,{cls:(c.used?'used ':'')+(pk?'picked':''),bonus:bonusOn(S.op,c),i:'o'+i}).replace(/<\/div>$/,pk?`<span class="tag">${t('theirPick')}</span></div>`:'</div>')}).join('');
  $('#myHand').innerHTML=S.me.hand.map((c,i)=>cardHTML(c,{cls:(c.used?'used ':'')+(S.phase==='myPick'&&!c.used?'playable':''),bonus:bonusOn(S.me,c),i:'m'+i})).join('');
 }
 $('#rnd').textContent=S.round?`${t('round')} ${S.round}/4`:'';
 $('#msg').textContent=(S.msg?t(S.msg[0],S.msg[1]):'')+(S.mode?' · '+weather(terrain()):'');
 renderOv();
}
function slotHTML(base){
 const c=makeCardInstance(base.i),own=save.owned.includes(c.i),inD=save.deck.includes(c.i),stars=deckStars();
 const wouldExceed=!inD&&(stars+c.lvl>MAX_STARS||mythN([...save.deck,c.i])>MYTH_MAX);
 let btns='';
 if(!own&&c.myth){
  btns=`<button data-a="v6tab" data-id="pantheon">${dual('Défi ou forge · Panthéon','Challenge or forge · Pantheon')}</button>`;
 }else if(!own&&c.cr){
  btns=`<button data-a="v6tab" data-id="market">${c.i===VYE?dual('Offre Collector · Marché','Collector offer · Market'):dual('Jour 7 ou forge · Marché','Day 7 or forge · Market')}</button>`;
 }else if(!own){
  btns=`<button data-a="buy" data-id="${c.i}" ${save.money<PRICE?'disabled':''}>${t('unlock',{p:PRICE})}</button>`;
 }else{
  const tog=inD
   ?`<button data-a="toggle" data-id="${c.i}" ${save.deck.length<=4?'disabled':''}>${t('inDeck')}</button>`
   :`<button class="go" data-a="toggle" data-id="${c.i}" ${save.deck.length>=8||wouldExceed?'disabled':''}>${t('add')}</button>`;
  const tCost=TRAIN_COSTS[c.lvl-1]||100;
  const trn=c.lvl<c.maxLvl
   ?`<button class="train" data-a="train" data-id="${c.i}" ${save.money<tCost||(inD&&stars+1>MAX_STARS)?'disabled':''}>${t('train',{p:tCost})}</button>`
   :'';
  btns=`<div class="slot-btns">${tog}${trn}</div>`;
 }
 return `<div class="slot ${own?'':'locked'} ${inD?'in':''}"><small style="color:${palette[rarity(c.i)]}">${grades()[rarity(c.i)]}</small>${cardHTML(c,{showXp:own})}${btns}<button data-a="show" data-id="${c.i}">${dual("Évolutions","Evolutions")}</button></div>`;
}
function bossHTML(b){
 const cl=CLANS[b.clan],cleared=save.cleared.includes(b.id),stars=deckStars(),ok=save.deck.length>=4&&stars<=MAX_STARS;
 return `<div class="boss" style="--c:${cl.col}"><div class="boss-top"><span>${b[S.lang]}</span><span>${b.boss}</span></div><p>${b.desc[L()]} · +${b.reward} ${dual("pièces","coins")}</p><strong style="color:var(--c)">${weather(b.clan)}</strong><button class="${cleared?'':'go'}" data-a="boss" data-id="${b.id}" ${!ok?'disabled':''}>${cleared?t('bossCleared'):t('bossFight',{s:b.lvl})}</button></div>`;
}
function renderOv(){
 const focus11=document.activeElement?.dataset.a
 const el=$('#ov'),o=S.ov;el.classList.toggle('show',!!o);if(!o){el.innerHTML='';return}
 refresh115()
 if(o.type==='end'){el.innerHTML=end11(o);return}
 if(o.type==='menu'){
  const stars=deckStars(),deckValid=valid();
  const body=page==='home'?hub6()+slots11(false)+`${survivalPanel(deckValid)}${feature()}<h2>${t('districts')}</h2>${map8(deckValid)}<details class="list8"><summary>${dual('Détails des quartiers','District details')}</summary><div class="bosses">${BOSSES.map(bossHTML).join('')}</div></details><details class="rules" ${!save.w&&!save.l?'open':''}><summary>${t('rules')}</summary><ul>${T[S.lang].rulesList.map(r=>`<li>${r}</li>`).join('')}</ul></details>`:page==='cards'?`<h2>${t('collection')} · ${t('deckCount',{n:save.deck.length})} <span class="star-cap ${stars>MAX_STARS?'over':''}">${t('starCap',{s:stars})}</span></h2><p class="hint">${t('colHint')}</p>${slots11(true)}<div class="deck">${CARDS.map(slotHTML).join('')}</div>`:sub6()
  el.innerHTML=`<div class="panel menu"><div class="head">${'<h1>Bitume</h1><span class="coin"><i>B</i>'+save.money+'</span></div>'}
  ${nav6()}${body}</div>`
  poser14(el)
 }else if(o.type==='info'){
  const story13=tales[o.c.i]&&!o.c.delta?dual(tales[o.c.i],stories[o.c.i].split('|'))[o.c.lvl-1]:''
  el.innerHTML=`<div class="panel info insp13">${cardHTML(o.c,{bonus:o.bonus})}${story13?`<p class="story13">${story13}</p>`:''}${stats11(o.c.i)}<button data-a="close">${t('close')}</button></div>`;
 }else if(o.type==='pick'){
  const {c,v,rage}=S.sel,rc=rageCost(),max=S.me.volts-(rage?rc:0);
  const foe=S.opFirst&&S.op.pend?side(S.op,S.op.pend.c,0,false,true,S.me):{card:{p:0,d:0,c:0,ab:null,i:-1,unlocked:false},volts:0,rage:false,first:false,prev:null,bonus:false,round:S.round,behind:false};
  const r=resolve(side(S.me,c,v,rage,!S.opFirst,S.op),foe);
  el.innerHTML=`<div class="panel pick">${cardHTML(c,{bonus:bonusOn(S.me,c)})}<div class="ctl"><small>${S.opFirst?dual('Riposte','Response'):dual('Estimation · adversaire inconnu','Estimate · unknown opponent')} / ${S.round} · ${S.me.volts} Flux</small><div class="atk"><small>${t('attack')}</small><strong>${r.att[0]}</strong></div><div class="math11"><span>${t('power')} <b>${r.p[0]}</b></span><span>Flux <b>${v}</b></span><span>${t('damage')} <b>${r.dmg[0]}</b></span></div>
 <p>${r.p[0]} × (${v} + 1) ${r.att[0]>=r.p[0]*(v+1)?'+':'−'} ${Math.abs(r.att[0]-r.p[0]*(v+1))} (${dual('effets','effects')}) = ${r.att[0]}</p><div class="row"><button data-a="zero11">0</button><button data-a="minus" aria-label="−1" ${v<=0?'disabled':''}>−</button><div class="vpips">${Array.from({length:Math.max(12,S.me.volts)},(_,i)=>`<i class="${i<v?'f':i>=S.me.volts?'x':''}"></i>`).join('')}</div><button data-a="plus" aria-label="+1" ${v>=max?'disabled':''}>+</button><button data-a="max11">MAX</button></div><p>${t('bet',{v,r:S.me.volts-v-(rage?rc:0)})}</p><label class="rage ${S.me.volts<rc&&!rage?'dis':''}"><input type="checkbox" id="rageBox" ${rage?'checked':''} ${S.me.volts<rc&&!rage?'disabled':''}>${t('rage',{c:rc})}</label><div class="btns"><button data-a="cancel">${t('cancel')}</button><button class="go" data-a="fight">${t('fight')}</button></div></div></div>`;
  if(['minus','plus','max11','zero11'].includes(focus11))el.querySelector('[data-a="'+focus11+'"]')?.focus({preventScroll:true})
 }
}
function banner(txt){const b=$('#banner');b.innerHTML=`<b>${txt}</b>`;setTimeout(()=>{if(b.firstChild&&b.firstChild.textContent===txt)b.innerHTML=''},1250)}

/* ---------- timer ---------- */
let timerId=null;
function startTimer(){
 stopTimer();const end=Date.now()+TURN_SEC*1000,bar=$('#timer i');$('#timer').classList.add('on');
 timerId=setInterval(()=>{const left=(end-Date.now())/1000/TURN_SEC;bar.style.width=Math.max(0,left*100)+'%';bar.style.background=left<.25?'var(--hot)':'var(--win)';
  if(left<=0){stopTimer();if(!S.sel)S.sel={c:S.me.hand.find(c=>!c.used),v:0,rage:false};fight()}},200);
}
function stopTimer(){clearInterval(timerId);timerId=null;$('#timer').classList.remove('on')}

/* ---------- flow ---------- */
const newPlayer=(ids,forcedLvl=null)=>({hp:12,volts:12,hand:ids.map(i=>makeCardInstance(i,forcedLvl)),prev:null,pend:null,dot:null});

let run=null
function survivalPanel(valid){
 const next=(run?.wins||0)+1
 return `<div class="survival"><div><b>V${VERSION} / ${dual('Survie','Survival')} · ${dual('Record','Best')} ${save.best||0}</b>
 <p>${dual('12 PV au départ · +3 PV par victoire · boss tous les 5 duels · défaite ou nul = fin de série','Start at 12 HP · +3 HP per win · boss every 5 duels · loss or draw ends the run')}</p>
 ${run?'<strong>'+dual('Victoires','Wins')+' × '+run.wins+' · '+(run.over?dual('Série terminée','Run over'):run.hp+' '+dual('PV','HP')+(next%5?'':' · BOSS'))+'</strong>':''}</div>
 <button data-a="survival" ${valid?'':'disabled'}>${run&&!run.over?dual('Continuer','Continue')+' #'+next:dual('Lancer la survie','Start survival')}</button></div>`
}
function survival(){
 if(!run||run.over)run={wins:0,hp:12}
 const n=run.wins+1
 start(n%5?null:BOSSES[(n/5-1)%BOSSES.length],true)
}
function start(boss=null,inRun=false,kind='solo'){
 if(kind!=='draft'&&kind!=='lab'&&!legal11(save.deck)){page='cards';S.ov={type:'menu'};render();return}
 log11=[];before11={q:quests().map(q=>q[1]),pts:v10().pts,frag:m8().frag,xp:progress().xp}
 match=kind;finalBlow=-1;koCause14=[null,null];lastResult='';page='home';$('#ov').scrollTop=0
 if(!inRun)run=null
 S.mode=boss;
 const mine=match==="lab"?[...labHand]:shuffle(match==="draft"?progress().draft.team:save.deck).slice(0,4);
 S.me=newPlayer(mine,match==='draft'?3:match==='lab'?9:null);
 if(match==='league'||match==='draft'){
  enemyRating=Math.max(0,progress().elo+Math.floor(Math.random()*201)-100)
  S.op=rival(match==='draft'?3:[1,2,3,3,4][rank(enemyRating)])
  S.opName=FOES[Math.floor(Math.random()*FOES.length)]+' · '+(match==='draft'?'Draft':enemyRating+' Elo')
 }else if(boss){
  S.op=newPlayer(shuffle(boss.deck).slice(0,4),boss.lvl);
  S.opName=`${boss.boss} (${boss[S.lang]})`;
 }else if(match==='lab'){
  S.op=newPlayer(labMirror?mine:shuffle(LAB_IDS.filter(i=>!mine.includes(i))).slice(0,4),9);
  S.opName='Labo · '+(labMirror?dual('Miroir','Mirror'):dual('Libre','Free'));
 }else{
  const avgLvl=Math.max(1,Math.round(mine.reduce((s,id)=>s+cardLvl(id),0)/4));
  S.op=newPlayer(shuffle(POOL.filter(i=>!mine.includes(i))).slice(0,4),run?Math.min(4,1+Math.floor(run.wins/2)):avgLvl);
  S.opName=FOES[Math.random()*FOES.length|0];
 }
 S.op.hand.forEach(c=>c.cpu=true)
 if(run){S.me.hp=run.hp;S.opName='#'+(run.wins+1)+' · '+S.opName}
 if(terrain()===0){S.me.volts++;S.op.volts++}
 const tally=S.op.hand.map(c=>c.c),home=boss?boss.clan:tally.sort((a,b)=>tally.filter(x=>x===b).length-tally.filter(x=>x===a).length)[0]
 $('.sky').style.backgroundImage=`url(bg_${CLAN_KEYS[home]}.webp)`
 S.round=0;tension14();S.first=Math.random()<.5?'me':'op';S.ov=null;S.msg=null;nextRound();
}
async function nextRound(){
 S.round++;S.me.pend=S.op.pend=null;S.phase='wait';S.msg=null;render();
 banner(`${t('round')} ${S.round}`);sfx.round();await wait(1200);
 S.opFirst=(S.round%2===1)===(S.first==='op');
 if(S.opFirst){S.msg=['thinking',{n:S.opName}];render();await wait(900);S.op.pend=aiPick(S.op,S.me,null,true);S.msg=['theyPicked',{n:S.opName}]}
 else S.msg=['yourTurn'];
 S.phase='myPick';render();startTimer();
}
async function fight(){
 if(S.phase!=='myPick'||!S.sel)return;
 const s=S.sel;S.me.pend={c:s.c,v:s.v,rage:s.rage};S.sel=null;S.ov=null;S.phase='wait';stopTimer();
 if(!S.opFirst){S.msg=['thinking',{n:S.opName}];render();await wait(1000);S.op.pend=aiPick(S.op,S.me,s.c,false);render();await wait(500)}
 clash();
}
const cost=p=>p.v+(p.rage?rageCost():0);
const chg=(a,b)=>a===b?`${b}`:`${a} → <b class="${b>a?'up':'dn'}">${b}</b>`;
async function clash(){
 S.phase='clash';
 const P=[S.me,S.op],r=resolve(side(S.me,S.me.pend.c,S.me.pend.v,S.me.pend.rage,!S.opFirst,S.op),side(S.op,S.op.pend.c,S.op.pend.v,S.op.pend.rage,S.opFirst,S.me));
 P.forEach(p=>p.volts-=cost(p.pend));
 const blk=x=>{const p=P[x],c=p.pend.c;return `<div class="cz ${x?'top':'bot'}" id="cz${x}">${cardHTML(c,{bonus:bonusOn(p,c)})}<div class="zi">${pvHTML14(p,x)}<div class="atk"><small>${t('attack')}</small><strong data-to="${r.att[x]}">0</strong></div><div class="pips">${pips(p.pend.v)}</div><small>${p.pend.v} ${t('volts')}</small>${p.pend.rage?`<span class="rg">${t('rageOn')}</span>`:''}<div class="st">${t('power')} ${chg(c.p,r.p[x])} · ${t('damage')} ${chg(c.d,r.dmg[x])}</div><ul>${r.fx[x].map(f=>`<li class="${f.stopped?'stop':f.on?'on':'off'}">${f.src==='bo'?t('bonus')+' · ':''}${fxText(f.e)} ${f.stopped?t('stopped'):''}</li>`).join('')}</ul></div></div>`};
 const el=$('#clash');el.innerHTML=`<div class="arena">${blk(1)}<div class="radar11">${radar11(S.op)}<b>VS</b>${radar11(S.me)}</div>${blk(0)}<button class="next" data-a="next" hidden>${t('next')}</button></div>`;
 el.classList.add('show');render();
 if(S.me.pend.c.delta)await deltaEntrance();else if(S.me.pend.c.myth)await mythEntrance(S.me.pend.c);
 const P14=[S.me.pend.c,S.op.pend.c],who14=P14.findIndex(c=>PERSO14[c.i]);if(who14>=0)say14(who14,P14[who14],'in');P14.forEach((c,x)=>ent14(x,c)) // V14b.1 : les deux entrées en même temps, une seule bulle
 P14.forEach((c,x)=>{const p=PERSO14[c.i];if(p&&ANIM14[p.sig]?.bloque&&!calm14()&&ab14(r,x)&&r.fx[1-x].some(f=>f.stopped&&f.src===(c.ab?.k==='stopBo'?'bo':'ab')))setTimeout(()=>ANIM14[p.sig].bloque({x,c,r}),700/S.speed)}) // V14c : Stop Pouvoir / Stop Bonus réellement appliqué
 P14.forEach((c,x)=>{const p=PERSO14[c.i];if(p&&ANIM14[p.sig]?.debut&&!calm14())setTimeout(()=>ANIM14[p.sig].debut({x,c,r,on:ab14(r,x),retire:r.attBrut[1-x]-r.att[1-x]}),700/S.speed)}) // V14c Lot 4 : effet dès l'affichage des attaques (baisse d'attaque adverse réellement appliquée)
 await wait(700);
 const nums=[...el.querySelectorAll('[data-to]')],t0=performance.now(),dur=1000/S.speed;
 await new Promise(done=>{const id=setInterval(()=>{const k=Math.min(1,(performance.now()-t0)/dur);nums.forEach(n=>n.textContent=Math.round(n.dataset.to*k));if(Math.random()<.4)sfx.tick();if(k>=1){clearInterval(id);done()}},30)});
 await wait(420);
 const w=r.w,l=1-w,W=P[w],Lo=P[l];
 const k14=flux14(W.pend) // V14a.2 : bulle → nom d'attaque et trajectoire → signature à l'impact → dégâts
 if(PERSO14[W.pend.c.i]){say14(w,W.pend.c,'atk');sig14(w,W.pend.c,k14,r);await wait(W.pend.c.isMax?150:460)} // V14a.1 : l'impact tombe à ~0,72 s, comme le pic de la signature
 await impact(W.pend.c,w,r.dmg[w])
 $('#cz'+w).classList.add('win');$('#cz'+l).classList.add('lose');sfx.hit();
 $('#cz'+l).style.setProperty('--k14',k14);$('#cz'+l).classList.add('hit14')
 Lo.hp=Math.max(0,Lo.hp-r.dmg[w]);setTimeout(()=>pv14(P),0);const coup0=Lo.hp===0;W.prev='w';Lo.prev='l';
 const float=(x,txt,cls='')=>$('#cz'+x).insertAdjacentHTML('beforeend',`<span class="float ${cls}">${txt}</span>`);
 float(l,'−'+r.dmg[w]);
 if(Lo.hp>0)setTimeout(()=>say14(l,Lo.pend.c,'lose'),650/S.speed)
 const poisoned=new Set(),burned=[0,0],soin=[0,0],vol=[0,0],gagne=[0,0] // effets réellement appliqués par camp : brûlure, PV rendus, Flux retiré à l'adversaire, Flux gagné
 r.post.forEach(({x,e})=>{
  if(e.k==='heal'){P[x].hp+=e.v;soin[x]+=e.v;float(x,'+'+e.v,'g')}
  if(e.k==='volts'){P[x].volts+=e.v;gagne[x]+=e.v}
  if(e.k==='poison'&&!(poisoned.has(1-x)&&P[1-x].dot.v>=e.v)){P[1-x].dot={k:'poison',v:e.v,min:e.min??1};poisoned.add(1-x)}
  if(e.k==='regen')P[x].dot={k:'regen',v:e.v,max:e.max??12,src:P[x].pend.c.i}; // src : personnage d'origine (affichage seulement)
  if(e.k==='burn'){const y=P[1-x],min=e.min??2;if(y.hp>min){const drop=Math.min(e.v,y.hp-min);y.hp-=drop;burned[x]+=drop;float(1-x,'−'+drop,'p')}}
  if(e.k==='drain'){if(terrain()!==7){P[x].hp+=e.v;soin[x]+=e.v;float(x,'+'+e.v,'g')}const av=P[1-x].volts;P[1-x].volts=Math.max(0,av-(e.flux??1)*(e.x2?2:1));vol[x]+=av-P[1-x].volts}
 });
 {const pw=PERSO14[W.pend.c.i];if(pw&&ANIM14[pw.sig]?.apres&&!calm14())ANIM14[pw.sig].apres({x:w,c:W.pend.c,r,on:ab14(r,w),round:S.round,soin:soin[w],vol:vol[w],gain:gagne[w]})} // V14c Lot 3 : effet sur la carte gagnante (valeurs réellement appliquées)
 {const pl=PERSO14[Lo.pend.c.i];if(pl&&ANIM14[pl.sig]?.perd&&!calm14())ANIM14[pl.sig].perd({x:l,c:Lo.pend.c,r,on:ab14(r,l),v:Lo.pend.v,round:S.round,brule:burned[l],gain:r.post.filter(q=>q.x===l&&q.e.k==='volts').reduce((n,q)=>n+q.e.v,0)})} // V14c : effet sur la carte qui perd (gain = Flux rendu, brule = PV retirés)
 // Application des effets continus (Poison / Soin) en fin de manche
 [0,1].forEach(x=>{
  const d=P[x].dot;if(!d)return;
  if(d.k==='poison'&&P[x].hp>d.min){const drop=Math.min(d.v,P[x].hp-d.min);P[x].hp-=drop;float(x,'−'+drop,'p')}
  if(d.k==='regen'&&P[x].hp<d.max){const add=Math.min(d.v,d.max-P[x].hp);P[x].hp+=add;float(x,'+'+add,'g');const ps=PERSO14[d.src];if(ps&&ANIM14[ps.sig]?.regen&&!calm14())ANIM14[ps.sig].regen({x,add})} // V14c Lot 4 : PV réellement régénérés
 });
 const avantPluie=P.map(p=>p.hp)
 if(terrain()===3)P.forEach((p,x)=>{if(p.hp>0){p.hp--;float(x,'−1 ☂','p')}})
 // V14c P2 : le K.-O. ne devient définitif qu'en fin de manche, tous effets résolus. Un joueur relevé (Soin, Régénération) n'a pas été mis K.-O. ;
 // un joueur achevé par la pluie (même relevé avant) est un K.-O. du terrain, crédité à aucune carte. Seul le crédit change : PV et résultats identiques.
 koCause14=P.map((p,x)=>p.hp>0?null:x===l&&coup0&&avantPluie[x]===0?'coup':'terrain')
 if(w===0&&koCause14[l]==='coup')finalBlow=W.pend.c.i
 log11.push({id:P[0].pend.c.i,a:P[0].pend.c.n,b:P[1].pend.c.n,x:r.att[0],y:r.att[1],w,hp:P.map(p=>p.hp).join(' / ')})
 W.pend.c.res='w';Lo.pend.c.res='l';
 pv14(P);S.msg=[w===0?'rwin':'rlose'];render();tension14()
 await wait(1050);
 S.phase='done';const nb=el.querySelector('.next');nb.hidden=false;nb.focus();
 S.clashTimer=setTimeout(endRound,6000/S.speed);
}
function endRound(){
 if(S.phase!=='done')return;S.phase='wait';clearTimeout(S.clashTimer);
 $('#clash').classList.remove('show');
 [S.me,S.op].forEach(p=>{p.pend.c.used=true});
 if(S.me.hp<=0||S.op.hp<=0||S.round>=4)return finish();
 nextRound();
}
async function finish(){
 S.phase='end';S.msg=null;tension14()
 const res=S.me.hp===S.op.hp?'draw':S.me.hp>S.op.hp?'win':'lose';
 if(match==='lab'){ // Labo : aucun gain, aucune écriture dans la sauvegarde
  S.lastXp=[];render()
  if(S.me.hp<=0||S.op.hp<=0)await ko14()
  res==='win'?sfx.win():sfx.lose()
  page='lab';S.ov={type:'end',res,earned:0};render();$('#ov').scrollTop=0;return
 }
 let earned=REWARD[res];
 const cleared=[...save.cleared];
 if(!run&&res==='win'&&S.mode&&!cleared.includes(S.mode.id)){earned+=S.mode.reward;cleared.push(S.mode.id)}
 if(run){
  run.over=res!=='win'
  if(!run.over){run.wins++;run.hp=Math.min(12,S.me.hp+3);earned+=S.mode?50:5}
 }
 const xpGain=res==='win'?25:res==='draw'?15:10;
 const nextXp={...save.xp};
 earned+=settle(res);
 for(const {id} of log11){
  const z=save.v11.stats[id]??={games:0,wins:0,ko:0}
  z.games++;if(res==='win')z.wins++;if(finalBlow===id&&res==='win')z.ko++
 }
 v10().pts+=PASS_PTS[res];earned+=conquer10(res);
 if(res==='win'&&S.mode?.id===1)save.v115.pyraWins++
 S.lastXp=match==='draft'?[]:S.me.hand.filter(c=>!c.myth).map(c=>{
  const oldL=cardLvl(c.i,nextXp[c.i]||0);
  nextXp[c.i]=(nextXp[c.i]||0)+xpGain;
  const newL=cardLvl(c.i,nextXp[c.i]);
  return {i:c.i,n:c.n,gain:xpGain,lvl:newL,up:newL>oldL};
 });
 persist({...save,v8:{...save.v8,games:save.v8.games+1},best:Math.max(save.best||0,run?.wins||0),money:save.money+earned,xp:nextXp,cleared,w:save.w+(res==='win'),l:save.l+(res==='lose')});
 render();
 if(S.me.hp<=0||S.op.hp<=0)await ko14()
 res==='win'?sfx.win():sfx.lose();
 page=match==='solo'?'home':match;S.ov={type:'end',res,earned};render();$('#ov').scrollTop=0;queue=S.lastXp.filter(x=>x.up).map(x=>x.i);if(queue.length)showNext();
}

/* ---------- input ---------- */
const dual=(a,b)=>L()?b:a
const forms=[
'Prodige du bitume|Éclair du périph’|Légende Volt',
'Dernière rame|Onde de choc|Reine des fréquences',
'Matelot du canal|Poings de fer|Champion des quais|Roi des abysses',
'Unité de service|Gardien du métro|Sentinelle céleste',
'Coursière|As du virage|Phénix de Paris',
'Tigre des rues|Fauve du ring|Maître du feu|Empereur des braises',
'Portier|Poings dorés|Champion du bloc|Titan du magma',
'Étincelle|Torche vivante|Soleil levant',
'Voyante|Tisseuse de brume|Oracle des astres',
'Ombre fugitive|Illusionniste|Maître des mirages',
'Exilé|Héritier|Prince de la nuit|Seigneur de l’éclipse',
'Noctambule|Voix des ténèbres|Reine de sang',
'Voix du quartier|Rebelle|Tête d’affiche|Roi du chaos',
'Jardinière des toits|Liane vive|Impératrice végétale',
'Rôdeur|Caïd des égouts|Monstre du fleuve|Léviathan',
'Graffeur|Spectre urbain|Peintre du futur',
'Riveteuse|Mécano volante|Ailes de titane|Reine des hangars',
'Coursier mécanique|Livreur turbo|Livraison express',
'Vieux ferrailleur|Forgeron d’acier|Samouraï chromé|Shogun zéro',
'Lynx des toits|Chasseur blindé|Griffe sonique',
'Somnambule|Dame des brumes|Lune blanche',
'Squelette farceur|Danseur macabre|Rire fantôme',
'Croque-mort|Maître des corbeaux|Seigneur des cryptes|Nuée funèbre',
'Chat de gouttière|Chat des ombres|Neuf vies',
'Ouvrière du chantier|Briseuse de murs|Faille urbaine',
'Chef de chantier|Bras hydraulique|Marteau-piqueur',
'Statue du square|Colosse de pierre|Gardien du rempart|Tour de force',
'Videur cornu|Taureau du ring|Champion du périph|Rodéo du périph',
'Apicultrice|Reine des guêpes|Essaim royal',
'Champignon farceur|Porteur de spores|Floraison sauvage',
'Charmeuse|Dame serpent|Gorgone de jade|Regard de jade',
'Chimiste masquée|Souffleuse de brume|Brouillard rose',
'Joueur du square|Cavalier de nuit|Maître du tempo|Stratège doré',
'Rookie de Gentilly|Échappée belle|Championne du sud|Reine du périph'
]
const enForms=['Street prodigy|Ring road flash|Volt legend','Last train|Shockwave|Frequency queen','Deckhand|Iron fists|Dock champion|Abyss king','Service unit|Metro guard|Sky sentinel','Courier|Corner ace|Phoenix of Paris','Street tiger|Ring beast|Fire master|Ember emperor','Bouncer|Golden fists|Block champion|Magma titan','Spark|Living torch|Rising sun','Seer|Mist weaver|Star oracle','Fleeting shadow|Illusionist|Master of mirages','Exile|Heir|Night prince|Eclipse lord','Night owl|Voice of darkness|Blood queen','Local voice|Rebel|Headliner|Chaos king','Rooftop gardener|Wild vine|Green empress','Prowler|Sewer boss|River monster|Leviathan','Graffiti writer|Urban ghost|Painter of tomorrow','Riveter|Flying mechanic|Titanium wings|Hangar queen','Mech courier|Turbo rider|Express delivery','Old scrapper|Steel smith|Chrome samurai|Zero shogun','Rooftop lynx|Armoured hunter|Sonic claw','Sleepwalker|Lady of mists|White moon','Prankster skeleton|Grave dancer|Ghost laugh','Undertaker|Raven master|Crypt lord|Funeral swarm','Alley cat|Shadow cat|Nine lives','Site worker|Wall breaker|Urban rift','Site foreman|Hydraulic arm|Jackhammer','Park statue|Stone colossus|Rampart guardian|Tower of strength','Horned bouncer|Ring bull|Ring-road champion|Ring-road rodeo','Beekeeper|Wasp queen|Royal swarm','Prankster mushroom|Spore carrier|Wild bloom','Charmer|Snake lady|Jade gorgon|Jade gaze','Masked chemist|Fog blower|Pink fog','Park hustler|Night knight|Tempo master|Golden strategist','Gentilly rookie|Breakaway|Southside champion|Queen of the Ring Road']
const tales=[
['Sur la dalle, HYE donne toujours trois secondes d’avance aux autres. Un soir, il défie le dernier métro.','Il bat la rame de deux stations. Sur le quai, une étincelle bleue court encore le long de ses lunettes.','Quand Paris plonge dans le noir, HYE traverse la ville en un éclair. Les lampadaires se rallument dans son sillage.'],
['Naya connaît le son de chaque rail. Elle enregistre les trains la nuit, sa planche sous le bras.','Une chute, un larsen. Son casque absorbe le choc et la propulse sur la rampe suivante.','Elle coupe le son. Toute la ville retient son souffle jusqu’à la première note.'],
['Récif décharge les péniches contre un bol de soupe.','Sous le pont, il apprend à boxer au rythme des écluses.','Il attend toujours le dernier round pour faire monter la marée.','Quand sa chaîne touche l’eau, même la Seine remonte le courant.'],
['On l’a oublié dans un atelier avec une clé de douze et le plan du réseau.','Depuis la grande panne, il escorte la dernière rame à pied.','Ses ailes illuminent les tunnels. Plus personne ne rentre seul.'],
['Rox livre les commandes encore chaudes.','Ses pneus dessinent des boucles de feu sur le périphérique.','Son moteur cale. Deux ailes de feu prennent le relais.'],
['Il a quitté le cirque avec la caisse.','Il rachète le ring du quartier.','Le public rugit. Ses rayures prennent feu.','Les Forges lui offrent leur couronne. Il la dédie au premier rang.'],
['Il reconnaît les habitués à leur rire.','Il a fondu ses pourboires en bagues.','Son rire couvre la cloche du ring.','Le sol se fissure à chaque éclat de rire.'],
['Le soir de la panne, il a éclairé son immeuble.','Il rallume la rue à mains nues.','À cinq heures, les boulangers le prennent pour le soleil.'],
['Elle lit les paumes à la sortie du métro.','Dans la fumée, elle voit ton prochain coup.','La nuit, elle remet les constellations dans le bon ordre.'],
['Une ombre a oublié de suivre son maître.','Sous son chapeau, une rue entière disparaît.','Il retourne la dernière carte et le ciel change de place.'],
['Il cherche son nom sur les anciens murs.','Un miroir lui rend son visage.','Chaque victoire lui rend un souvenir.','Sous l’éclipse, il reconnaît enfin son royaume.'],
['Elle attend minuit pour sortir.','Sa voix ouvre les portes du club interdit.','La lune vire au rouge dès le premier refrain.'],
['Le parking lui sert de scène.','Le quartier chante aux fenêtres.','Sa basse fait sauter les compteurs.','Les murs vibrent encore trois jours après le concert.'],
['Elle récupère les graines perdues sur les toits.','Une nuit, les racines répondent à son appel.','Au matin, un jardin suspendu relie les immeubles.'],
['Une paire d’yeux brille sous la grille.','Il garde les tunnels inondés.','Le fleuve gronde quand il se réveille.','Une île apparaît au milieu de la Seine. Elle ouvre la gueule.'],
['Il signe les palissades avant l’aube.','Ses fresques bougent quand les trains passent.','Ce matin, Paris ressemble au mur qu’il a peint hier.'],
['Elle répare les scooters du quartier avec trois rivets et beaucoup d’audace.','Un soir, elle soude des ailes sur son blouson et saute du toit.','Ses ailes de titane fendent l’orage au-dessus des usines.','Tous les hangars de la ville portent désormais sa signature.'],
['Ce petit robot livre les colis plus vite que les pigeons.','On a gonflé son moteur. Il double les motos sur le périph.','Une commande, un éclair orange, et le colis est déjà là.'],
['Il trie la ferraille depuis cinquante ans.','Dans sa forge, il plie l’acier comme du papier.','Son armure chromée renvoie la lumière des réverbères.','Le vieux maître n’a plus besoin de dégainer.'],
['Il saute de toit en toit sans jamais faire de bruit.','Une armure légère, des griffes d’acier, toujours aucun bruit.','Son cri brise les vitres trois rues plus loin.'],
['Elle marche les yeux fermés sur les corniches.','La brume la suit comme un manteau.','Quand elle lève la main, la lune se pose sur les toits.'],
['Il tague des sourires sur les murs du cimetière.','Il danse avec les ombres jusqu’à l’aube.','Son rire fait trembler les catacombes.'],
['Il connaît le nom gravé sur chaque tombe du quartier.','Les corbeaux lui apportent les secrets de la ville.','Sous la terre, toutes les cryptes lui obéissent.','D’un geste, il lâche une nuée noire sur ses rivaux.'],
['Un chat noir qui traverse toujours au mauvais moment.','Il disparaît dans une ombre et ressort dans une autre.','On l’a vu tomber neuf fois. Il est toujours là.'],
['Elle coule le béton des nouveaux immeubles.','Ses coups de poing fissurent les murs porteurs.','Quand elle frappe le sol, la rue s’ouvre en deux.'],
['Il dirige le chantier depuis sa pelleteuse.','Son bras mécanique soulève des poutres entières.','Il martèle le sol plus vite qu’un marteau-piqueur.'],
['Une statue du square qui a décidé de bouger.','Chaque pas laisse un cratère sur le trottoir.','Il protège le rempart du quartier depuis des siècles.','Même un bulldozer recule devant lui.'],
['Il garde la porte du club de boxe.','Sur le ring, il charge sans jamais reculer.','Le périph entier s’arrête pour le voir combattre.','Sa ceinture de champion pèse plus lourd qu’une moto.'],
['Elle élève des abeilles sur le toit de la serre.','Les guêpes la suivent partout en bourdonnant.','Un seul signe et l’essaim royal recouvre l’arène.'],
['Un petit champignon qui pousse dans les caves humides.','Chaque éternuement libère un nuage de spores.','Là où il passe, la ville se couvre de fleurs étranges.'],
['Elle charme les serpents du marché aux puces.','Les serpents s’enroulent autour d’elle comme une armure.','Ses cheveux sifflent quand elle se met en colère.','Un seul regard et ses rivaux se figent sur place.'],
['Elle mélange ses potions dans un labo de fortune.','Son masque filtre la brume qu’elle souffle sur l’arène.','Un brouillard rose avale l’arène et ses adversaires.'],
['Il a appris à jouer sous le métro aérien.','Chaque dernier train lui rapporte un nouvel adversaire.','Il laisse tomber sa dame. Le public retient son souffle.','VYE sourit. Il avait prévu la défaite trois coups plus tôt.'],
['À Gentilly, elle trace une piste à la craie sous les piliers.','Ses roues orange laissent une traînée dans la nuit.','Elle attend le dernier virage pour passer en tête.','Les phares dessinent une couronne. Cette nuit, le périph lui appartient.']]
const stories=[
'He gives everyone a three-second head start. Tonight he races the metro.|He beats the train by two stops. Sparks dance across his shades.|When Paris goes dark, streetlights flare back to life in his wake.',
'Board under her arm, Naya records the sound of each rail.|Her headphones absorb a fall and launch her up the next ramp.|She mutes the city. Everyone waits for the first note.',
'He unloads barges for a bowl of soup.|He learns to box to the rhythm of the locks.|He saves the rising tide for the last round.|When his chain touches water, the Seine flows backwards.',
'Left in a workshop with a wrench and a map.|Since the blackout he walks the last train home.|His wings light the tunnels. Nobody walks home alone.',
'Every order arrives hot.|Her tyres leave loops of fire on the ring road.|The engine stalls. Two fiery wings take over.',
'He left the circus with the cash box.|He buys the local ring.|The crowd roars. His stripes ignite.|The Forges crown him. He dedicates it to the front row.',
'He knows the regulars by their laughs.|He melted his tips into rings.|His laugh drowns out the bell.|The ground cracks every time he laughs.',
'He lit his building during the blackout.|He lights the street with bare hands.|At five, bakers mistake him for the sun.',
'She reads palms by the metro.|She sees your next move in smoke.|She puts the stars back in order at night.',
'A shadow forgot to follow its owner.|A whole street disappears under his hat.|He flips the last card and the sky shifts.',
'He searches old walls for his name.|A mirror returns his face.|Each victory restores a memory.|Under the eclipse he recognises his kingdom.',
'She waits for midnight.|Her voice opens the forbidden club.|The moon turns red at the first chorus.',
'The car park is his stage.|Neighbours sing at their windows.|His bass blows the fuses.|The walls still shake three days later.',
'She collects stray seeds on rooftops.|One night the roots answer her call.|By morning a hanging garden connects the buildings.',
'Eyes glow beneath the grate.|He guards the flooded tunnels.|The river rumbles when he wakes.|An island rises in the Seine. It opens its jaws.',
'He tags fences before dawn.|His murals move when trains pass.|Paris looks like the wall he painted yesterday.',
'She fixes every scooter in the block with three rivets and a lot of nerve.|One night she welds wings onto her jacket and jumps off the roof.|Her titanium wings cut through the storm above the factories.|Every hangar in town now bears her signature.',
'This little robot delivers faster than the pigeons.|Someone tuned his engine. He overtakes bikes on the ring road.|One order, an orange flash, and the parcel is already there.',
'He has sorted scrap metal for fifty years.|In his forge he folds steel like paper.|His chrome armour throws back the streetlights.|The old master no longer needs to draw his blade.',
'He leaps from roof to roof without a sound.|Light armour, steel claws, still not a sound.|His roar shatters windows three streets away.',
'She walks the ledges with her eyes closed.|The mist follows her like a cloak.|When she raises her hand, the moon settles on the rooftops.',
'He tags smiles on the cemetery walls.|He dances with the shadows until dawn.|His laugh shakes the catacombs.',
'He knows the name on every grave in the district.|Ravens bring him the city’s secrets.|Underground, every crypt obeys him.|With one gesture he unleashes a black swarm on his rivals.',
'A black cat that always crosses at the wrong moment.|He vanishes into one shadow and steps out of another.|He has been seen falling nine times. He is still here.',
'She pours the concrete for the new towers.|Her punches crack load-bearing walls.|When she hits the ground, the street splits in two.',
'He runs the site from his digger.|His mechanical arm lifts whole beams.|He pounds the ground faster than a jackhammer.',
'A park statue that decided to move.|Every step leaves a crater in the pavement.|He has guarded the district wall for centuries.|Even a bulldozer backs away from him.',
'He guards the door of the boxing club.|In the ring he charges and never backs down.|The whole ring road stops to watch him fight.|His champion belt weighs more than a motorbike.',
'She keeps bees on the greenhouse roof.|Wasps follow her everywhere, buzzing.|One signal and the royal swarm covers the arena.',
'A little mushroom growing in damp cellars.|Every sneeze releases a cloud of spores.|Wherever he goes, the city sprouts strange flowers.',
'She charms the snakes at the flea market.|Snakes coil around her like armour.|Her hair hisses when she gets angry.|One look and her rivals freeze on the spot.',
'She mixes potions in a makeshift lab.|Her mask filters the mist she blows over the arena.|A pink fog swallows the arena and her opponents.',
'He learned chess under the elevated tracks.|Every last train brings him a new opponent.|He lets his queen fall. The crowd holds its breath.|VYE smiles. He planned the loss three moves ago.',
'In Gentilly she chalks a track under the pillars.|Her orange wheels streak through the night.|She waits for the final bend to take the lead.|Headlights trace a crown. Tonight the ring road is hers.']
BASE.slice(34,50).forEach(b=>{forms.push(b.f[0]);enForms.push(b.f[1]);tales.push(b.p.map(()=>b.bio[0]));stories.push(b.p.map(()=>b.bio[1]).join('|'))})
console.assert(CARDS.length===57&&POOL.length===48&&POOL.every(i=>i<50)&&[forms,enForms,tales,stories].every(a=>a.length===50)&&!versions(34).includes('ALT')&&versions(17).includes('ALT')&&rarity(49)===0,'V9 data')
console.assert(tier10(5999)===29&&tier10(6000)===30&&tier10(99999)===30&&passReward(30)[0]==='D'&&passReward(10)[1]===2&&passReward(5)[1]===1&&v10().conq.length===8&&v10().conq.every(x=>x>=0&&x<=100)&&Object.values(v10().byCard).every(a=>a.length<=CARD_HIST_MAX),'V10A pass & conquest')
const CLAN_KEYS=['volt','braise','minuit','acide','chrome','spectre','beton','venin']
const FORM_COUNT=CARDS.reduce((s,c)=>s+(c.myth?0:c.maxLvl),0)
// Optimisation mobile : une image par carte (jeu/cartes/<planche>-<x>-<y>.webp, découpée par scripts/decouper-planches.cjs)
// au lieu de la planche entière ; 100 % 100 % reproduit exactement l'affichage de la case de la planche.
const tuile=(planche,x,y)=>`background-image:url(cartes/${planche}-${x}-${y}.webp);background-size:100% 100%`
// V7 : niv. 1 dans atlas_v7 (4×4, clan en ligne) ; evo_<clan> 3×4, 4★ → 2/3/4, 3★ → 2/ALT/3
function skin7(c,alt=false){
 const j=c.i-16,row=j%4
 if(c.lvl===1)return tuile('atlas_v7',row,c.c-4)
 const col=alt?1:c.maxLvl===3&&c.lvl===3?2:c.lvl-2
 return tuile('evo_'+CLAN_KEYS[c.c],col,row)
}
const EVO4_V9=[35,37,38,41,43,44,47,48] // ordre des cases de evo10b_4.webp
console.assert(EVO4_V9.join()===CARDS.filter(c=>c.i>=34&&c.i<=49&&c.maxLvl===4).map(c=>c.i).join(),'V10B evo4 tiles')
const skin=c=>{
 if(c.img)return `background-image:url(${c.img});background-size:cover;background-position:center 22%`
 if(c.myth)return mythArt(c.tile)
 if(c.i>=34&&c.i<=49){
  const level=Math.min(c.lvl||1,CARDS[c.i].maxLvl)
  const tile=level===4?EVO4_V9.indexOf(c.i):c.i-34
  return tuile(level===1?'atlas_v9':'evo10b_'+level,tile%4,Math.floor(tile/4))
 }
 if(c.i>=16)return skin7(c)
 const i=c.i,old=c.maxLvl===4&&c.lvl===2
 const name=old?'atlas':!i?'tri':'evolutions_'+['volt','braise','minuit','acide'][c.c]
 const x=old?i%4:c.lvl===1?0:c.isMax?2:1,y=old?c.c:i<4?Math.max(0,i-1):i%4
 return tuile(name,x,y)
}
const strip=(i,differe=false)=>Array.from({length:CARDS[i].maxLvl},(_,j)=>{const st=skin(makeCardInstance(i,j+1));return `<i class="volt ${cardLvl(i)===j+1?'current':''}" ${differe?tard(st):`style="${st}"`}></i>`}).join('')
function feature(){return `<button class="feature" data-a="show" data-id="1"><div><small>BITUME / ${CARDS.length}</small><strong>${dual('Évolutions','Evolutions')}</strong>${dual('Explorer les '+FORM_COUNT+' formes','Explore all '+FORM_COUNT+' forms')} ➜</div><div class="strip">${strip(1,true)}</div></button>`}
let viewId=1,viewLv=1,queue=[]
function showcase(i,n,up=false){
 viewId=i;viewLv=n
 if(CARDS[i].myth)return mythShowcase(i)
 const el=$('#evo'),c=makeCardInstance(i,n),k=CLANS[c.c],xp=save.xp[i]||0
 el.style.setProperty('--tone',k.col)
 el.innerHTML=`<header><b>${up?dual('ÉVOLUTION !','LEVEL UP!'):k[S.lang].toUpperCase()+' / '+String(i+1).padStart(2,'0')}</b><button data-a="translate">${L()?'FR':'EN'}</button><button data-a="exit" aria-label="${t('close')}">×</button></header>
 <div class="portraitBox"><div class="volt ${c.isMax?'legend holo7':''}" style="${skin(c)}"></div><section>
 <small>${c.n} · ${'★'.repeat(n)} · ${XP_REQ[n-1]} XP</small>
 <h2>${dual(forms,enForms)[i].split('|')[n-1]}</h2><p>${dual(tales[i],stories[i].split('|'))[n-1]}</p>
 <b>${t('power')} ${c.p} · ${t('damage')} ${c.d}</b><p class="skillText">${c.t[L()]} · ${c.ab?fxText(c.ab):dual('Éveil à 40 XP','Unlocks at 40 XP')}</p>
 ${stats11(i)}<div class="steps">${Array.from({length:c.maxLvl},(_,j)=>`<button data-a="form" data-id="${j+1}" class="${j+1===n?'chosen':''}">${j+1}★</button>`).join('')}</div>
 <p>${save.owned.includes(i)?dual('Ta carte','Your card')+' · '+cardLvl(i)+'★ · '+xp+' XP':dual('À débloquer','Locked')}</p></section></div>
 <footer><button data-a="prev">‹ ${CARDS[(i+CARDS.length-1)%CARDS.length].n}</button><button data-a="exit">${queue.length?dual('Suite','Next'):t('close')}</button><button data-a="nextArt">${CARDS[(i+1)%CARDS.length].n} ›</button></footer>`
 if(!el.open)el.showModal()
}
function showNext(){if(queue.length){const i=queue.shift();showcase(i,cardLvl(i),true)}else $('#evo').close()}
$('#evo').oncancel=()=>{queue=[]}


// V11 · Les Légendes du Bitume
save.v11={slots:[],stats:{},...save.v11}
let log11=[],before11,notice11=''
const clean11=n=>String(n||'').replace(/[^\p{L}\p{M}\d _★/-]/gu,'').trim().slice(0,24)
const total11=d=>d.reduce((a,i)=>a+stars9(i),0)
const legal11=d=>Array.isArray(d)&&d.length>=4&&d.length<=8&&new Set(d).size===d.length&&d.every(i=>CARDS[i]&&save.owned.includes(i))&&total11(d)<=MAX_STARS&&mythN(d)<=MYTH_MAX
function slots11(edit){
 return '<div class="slots11">'+Array.from({length:4},(_,i)=>{
 const s=save.v11.slots[i],ok=legal11(s?.ids),name=clean11(s?.name)||'Deck '+(i+1)
 const active=ok&&s.ids.join()===save.deck.join()
 return '<section>'+(edit?'<input id="slot11'+i+'" maxlength="24" aria-label="Deck '+(i+1)+'" value="'+name+'">':'')+
 '<button data-a="load11" data-id="'+i+'" '+(ok?'':'disabled')+'>'+(active?'✓ ':'')+name+' · '+(ok?total11(s.ids)+'★':s?dual('Indisponible','Unavailable'):'—')+'</button>'+
 (edit?'<small>'+(s?s.ids.map(x=>CARDS[x]?.n).join(' · '):dual('Emplacement libre','Empty slot'))+'</small><button data-a="save11" data-id="'+i+'" '+(legal11(save.deck)?'':'disabled')+'>'+dual('Enregistrer le deck actif','Save current deck')+'</button>':'')+'</section>'
 }).join('')+'</div><small role="status">'+notice11+'</small>'
}
function stats11(i){
 const s=save.v11.stats[i]||{}
 return '<div class="stats11">'+dual('Depuis la V11','Since V11')+' · '+(s.games||0)+' '+dual('matchs','games')+' / '+(s.wins||0)+' '+dual('victoires','wins')+' / '+(s.ko||0)+' K.O.</div>'
}
function radar11(p){
 return '<div class="reserve11">'+p.hand.map(c=>'<i title="'+c.n+'" aria-label="'+c.n+'" class="'+(c.used?'spent':c===p.pend.c?'dueling':'')+'" style="'+finishArt(c,special(c))+'"></i>').join('')+'</div>'
}
function end11(o){
 const draft=match==='draft',closed=draft&&progress().draft?.closed
 const again=closed?dual('Nouveau draft','New draft'):run&&!run.over?dual('Continuer','Continue'):dual('Rejouer','Play again')
 const rows=log11.map((l,i)=>'<div class="round11"><span>0'+(i+1)+'</span><b class="'+(!l.w?'lit11':'')+'">'+l.a+' · '+l.x+'</b><strong>VS</strong><b class="'+(l.w?'lit11':'')+'">'+l.y+' · '+l.b+'</b><small>'+l.hp+'</small></div>').join('')
 const xp=S.me.hand.map(c=>{
 const x=S.lastXp.find(z=>z.i===c.i),p=save.xp[c.i]||0,max=XP_REQ[c.maxLvl-1]||180
 return '<div><b>'+c.n+'</b> '+(x?'+'+x.gain+' XP'+(x.up?' ↑':''):c.myth?dual('Mythique','Mythic'):match==='lab'?'Labo':'Draft')+(x?'<progress max="'+max+'" value="'+p+'"></progress>':'')+'</div>'
 }).join('')
 const qs=quests().map(([n,p,g],i)=>({n,p:Math.min(g,p),g,i})).filter(q=>!progress().claims.includes(q.i)).sort((a,b)=>(b.p>before11.q[b.i])-(a.p>before11.q[a.i])||b.p/b.g-a.p/a.g)
 return '<div class="panel recap11"><small>BITUME / '+VERSION+' · '+S.opName+'</small><div class="head"><h1>'+t(o.res)+'</h1><h2>'+S.me.hp+' — '+S.op.hp+'</h2></div><b>+'+o.earned+' B · +'+(m8().frag-before11.frag)+' '+dual('fragments','shards')+' · +'+(progress().xp-before11.xp)+' XP</b> '+lastResult+
 '<h2>'+dual('Journal de bataille','Battle log')+' <small> / '+t('attack')+' · '+t('life')+'</small></h2>'+rows+'<div class="xp11">'+xp+'</div><b>Pass '+tier10()+'/30 · +'+(v10().pts-before11.pts)+' pts</b><progress max="200" value="'+(tier10()===30?200:v10().pts%200)+'"></progress>'+
 '<button data-a="missions11">Missions ↗</button> '+qs.slice(0,2).map(q=>'<p>'+q.n+' · '+q.p+'/'+q.g+'</p>').join('')+
 '<div class="actions11"><button data-a="home11">'+dual('Retour','Back')+'</button><button class="go" data-a="again11">'+again+'</button></div></div>'
}
function action11(a,i){
 if(a==='zero11'||a==='max11'){
 if(S.ov?.type!=='pick')return
 S.sel.v=a==='zero11'?0:S.me.volts-(S.sel.rage?rageCost():0);renderOv();return
 }
 if(S.ov?.type==='end'){
 if(a==='again11'){
 if(match==='lab')return start(S.mode,false,'lab')
 if(match==='draft'&&!progress().draft?.closed)return ranked('draft')
 if(match!=='draft'&&legal11(save.deck))return run?survival():match==='league'?ranked('league'):start(S.mode)
 page=match==='draft'?'draft':'cards'
 }
 if(a==='missions11')page='quests'
 S.ov={type:'menu'};render();$('#ov').scrollTop=0;return
 }
 if(S.ov?.type!=='menu'||!(i>=0&&i<4))return
 const slots=save.v11.slots,s=slots[i]
 if(a==='save11'&&legal11(save.deck)){
 if(s&&s.ids.join()!==save.deck.join()&&!confirm(dual('Remplacer ce deck ?','Replace this deck?')))return
 slots[i]={name:clean11($('#slot11'+i).value)||'Deck '+(i+1),ids:[...save.deck]}
 notice11=dual('Deck enregistré','Deck saved')
 }else if(a==='load11'&&legal11(s?.ids)){
 save.deck=[...s.ids];notice11=dual('Deck actif','Active deck')+' · '+clean11(s.name)
 }else return
 persist(save);render()
}
let hold11,blockTap11=0
for(const event of ['pointerup','pointercancel','pointermove'])document.addEventListener(event,e=>{
 if(event!=='pointermove'||Math.abs(e.movementX)+Math.abs(e.movementY)>5)clearTimeout(hold11)
})
document.addEventListener('pointerdown',e=>{
 const item=e.target.closest('.hand .card')
 if(e.pointerType!=='touch'||!item||S.ov||S.phase!=='myPick')return
 clearTimeout(hold11)
 hold11=setTimeout(()=>{
 if(!item.isConnected||S.ov||S.phase!=='myPick')return
 blockTap11=Date.now()+450
 item.dispatchEvent(new Event('contextmenu',{bubbles:true,cancelable:true}))
 },480)
})
document.addEventListener('contextmenu',e=>{
 const item=e.target.closest('.hand .card')
 if(!item||S.ov||S.phase!=='myPick')return
 e.preventDefault()
 const id=item.dataset.i,p=id[0]==='m'?S.me:S.op,c=p.hand[+id[1]]
 S.ov={type:'info',c,bonus:bonusOn(p,c)};render()
})


// V11.5 · Le Panthéon des Clans
// save.v115 : victoires contre Pyra et défis déjà atteints (un défi atteint le reste, même après une baisse d'Elo).
save.v115={pyraWins:save.cleared.includes(1)?1:0,done:[],...save.v115}
const MYTH_FRAG=500,MYTH_COST=1000
const MYTH_IDS=CARDS.filter(c=>c.myth).map(c=>c.i)
const mythArt=tile=>tuile('atlas_mythiques',tile%4,Math.floor(tile/4))
function goals115(){ // barres de progression par Mythique, à partir de données vérifiables de la sauvegarde
 const v=progress(),qs=quests(),doneQ=qs.filter((q,i)=>v.claims.includes(i)||q[1]>=q[2]).length
 return {
  0:[[v10().pts,PASS_MAX*PASS_STEP,dual('Points de Pass','Pass points')]],
  50:[[save.v115.pyraWins,3,dual('Victoires contre Pyra','Wins against Pyra')],[save.best||0,8,dual('Record de Survie','Best Survival run')]],
  51:[[Math.max(v.elo,v.high||0),1650,'Elo']],
  52:[[v.draft?.w||0,6,dual('Victoires du Draft en cours','Wins in current Draft')]],
  53:[[v10().conq.filter(n=>n>=100).length,4,dual('Quartiers à 100 %','Districts at 100%')]],
  54:[[doneQ,qs.length,'Missions']],
  55:[[save.w,30,dual('Victoires','Wins')]],
  56:[[m8().day,7,dual('Cadeaux du jour','Daily gifts')]]
 }
}
const mythOwned=i=>i===0?!!save.v9.delta:save.owned.includes(i)
const mythDone=i=>save.v115.done.includes(i)
const mythReady=()=>MYTH_IDS.filter(i=>mythDone(i)&&!mythOwned(i))
function refresh115(){ // mémorise les défis atteints ; écrit seulement s'il y a du nouveau
 const g=goals115(),fresh=MYTH_IDS.filter(i=>!mythDone(i)&&g[i].some(([n,max])=>n>=max))
 if(fresh.length){save.v115.done=[...save.v115.done,...fresh];persist(save)}
}
function claimMyth(i){ // gratuit si le défi est atteint ; une seule fois
 if(!MYTH_IDS.includes(i)||mythOwned(i)||!mythDone(i))return
 persist({...save,owned:[...save.owned,i]})
}
function forgeMyth(i){ // 500 fragments + 1 000 B, les deux débités dans la même écriture
 if(!MYTH_IDS.includes(i)||mythOwned(i)||m8().frag<MYTH_FRAG||save.money<MYTH_COST)return
 persist({...save,money:save.money-MYTH_COST,owned:[...save.owned,i],v8:{...save.v8,frag:save.v8.frag-MYTH_FRAG}})
}
const mythBars=i=>goals115()[i].map(([n,max,label])=>`<div class="bar115"><small>${label} · ${Math.min(n,max)} / ${max}</small><progress max="${max}" value="${Math.min(n,max)}"></progress></div>`).join(dual('<em>ou</em>','<em>or</em>'))
function mythRow(i){
 const delta=i===0,c=delta?{...CARDS[0],...DELTA9}:makeCardInstance(i),k=CLANS[c.c],own=mythOwned(i)
 const code=delta?'MY-001':c.myth,title=delta?dual('Delta du Bitume','Delta of the Streets'):c.t[L()]
 const unlock=delta?dual('Réclamer le palier 30 du Pass, ou la forge du Marché.','Claim Pass tier 30, or forge it at the Market.'):c.unlock[L()]
 const action=own?`<b class="own115">✓ ${dual('Dans ta collection','In your collection')}</b>`:delta?btn('tab',dual('Voir le Pass','Open the Pass'),'pass')
  :btn('myclaim',dual('Réclamer','Claim'),i,mythDone(i),'go')+btn('myforge',dual('Forger','Forge')+' · '+MYTH_FRAG+' ◆ + '+MYTH_COST+' B',i,m8().frag>=MYTH_FRAG&&save.money>=MYTH_COST)
 return `<article class="row115 ${own?'got115':''}" style="--c:${k.col}">${cardHTML(c)}<div><small>${code} · ${k[S.lang]}</small><h3>${c.n} <span>${title}</span></h3>
 <p>${delta?dual('Ouverture · Attaque +7 et Stop Pouvoir.','Opening · Attack +7 and Stop Ability.'):c.power[L()]}</p>
 <p class="goal115"><b>${dual('Défi','Challenge')} :</b> ${unlock}${!own&&mythDone(i)?' <b class="lit11">✓</b>':''}</p>${own?'':mythBars(i)}
 <div class="btns115">${action}${delta?'':`<button data-a="show" data-id="${i}">${dual('Fiche','Profile')}</button>`}</div></div></article>`
}
function pantheonHTML(){
 return `<section class="pantheon115"><header class="head115"><i style="${mythArt(0)}"></i><div><small>BITUME / ${VERSION}</small><h2>${dual('Le Panthéon des Clans','Pantheon of the Clans')}</h2>
 <p>${dual('Huit Mythiques, un par clan. Chacun compte 5★ et reste à son niveau maximal. Deux Mythiques au plus par deck, HYE DELTA compris. Débloque-les par un défi, ou forge-les au prix de ','Eight Mythics, one per clan. Each counts as 5★ and stays at max level. Two Mythics at most per deck, HYE DELTA included. Unlock them through a challenge, or forge them for ')}${MYTH_FRAG} ◆ + ${MYTH_COST} B.</p>
 <b>${[0,...MYTH_IDS].filter(mythOwned).length} / 8 · ${m8().frag} ◆ · ${save.money} B</b></div></header>
 ${[0,...MYTH_IDS].map(mythRow).join('')}</section>`
}
function mythShowcase(i){
 const el=$('#evo'),c=makeCardInstance(i),k=CLANS[c.c]
 el.style.setProperty('--tone',k.col)
 el.innerHTML=`<header><b>${c.myth} · ${dual('MYTHIQUE','MYTHIC')} · ${k[S.lang].toUpperCase()}</b><button data-a="translate">${L()?'FR':'EN'}</button><button data-a="exit" aria-label="${t('close')}">×</button></header>
 <div class="portraitBox"><div class="volt legend holo7 myth115" style="${skin(c)}"></div><section>
 <small>${c.n} · ★★★★★ · ${c.sig}</small><h2>${c.t[L()]}</h2><p>${c.bio[L()]}</p>
 <b>${t('power')} ${c.p} · ${t('damage')} ${c.d}</b><p class="skillText">${c.power[L()]}</p>
 ${stats11(i)}<p>${mythOwned(i)?'✓ '+dual('Dans ta collection','In your collection'):dual('Défi','Challenge')+' : '+c.unlock[L()]}</p></section></div>
 <footer><button data-a="prev">‹ ${CARDS[(i+CARDS.length-1)%CARDS.length].n}</button><button data-a="exit">${queue.length?dual('Suite','Next'):t('close')}</button><button data-a="nextArt">${CARDS[(i+1)%CARDS.length].n} ›</button></footer>`
 if(!el.open)el.showModal()
}
async function mythEntrance(c){ // entrée à la couleur du clan ; la signature reste réservée à la victoire (impact)
 try{navigator.vibrate?.([50,30,90])}catch{}
 snd([0,98,82,73,65,110,55,87][c.c],.9,'sawtooth',.11,40);snd(220,.5,'triangle',.06,440)
 if(S.calm||typeof matchMedia!=='undefined'&&matchMedia('(prefers-reduced-motion: reduce)').matches)return
 const fx=document.createElement('div');fx.className='delta10 entry115';fx.setAttribute('aria-hidden','true')
 fx.style.setProperty('--c',CLANS[c.c].col);fx.style.animationDuration=1.1/S.speed+'s'
 fx.innerHTML=`<i style="${mythArt(c.tile)}"></i><b>${c.n}</b><small>${c.myth} · ${c.t[L()]}</small>`
 document.body.append(fx);await wait(1100);fx.remove()
}
{ // Auto-vérification V11.5 : données, limites du deck, pouvoirs
 const pl={hand:[],prev:null,hp:12},foe=(p=6,d=3,ab=null,cl=0)=>({p,d,ab,c:cl,i:1,n:'t',unlocked:true}),M=i=>makeCardInstance(i)
 console.assert(MYTH_IDS.join()==='50,51,52,53,54,55,56'&&MYTH_IDS.every(i=>CARDS[i].c===i-49&&CARDS[i].tile===i-49&&cardLvl(i)===5&&rarity(i)===4&&!versions(i).length&&M(i).isMax),'V11.5 data')
 console.assert(mythN([50,51,1,2])===2&&mythN([50,51,52,1])===3&&sellPlan(50,[0,1,2,3,50],[1,2,3,50])===null,'V11.5 deck limit & no resale')
 let r=resolve(side(pl,M(50),3,false,true,pl),side(pl,foe(9),3,false,false,pl));console.assert(r.w===1&&r.post.some(p=>p.x===0&&p.e.k==='burn'),'V11.5 Kaïros burn with bid 3')
 r=resolve(side(pl,M(50),2,false,true,pl),side(pl,foe(9),3,false,false,pl));console.assert(!r.post.length,'V11.5 Kaïros no burn under bid 3')
 r=resolve(side(pl,M(51),0,false,true,pl),side(pl,foe(5),0,false,false,pl));console.assert(r.post[0].e.flux===2,'V11.5 Nyx drains 2 Flux')
 r=resolve(side(pl,foe(5),4,false,true,pl),side(pl,M(52),0,false,false,pl));console.assert(r.att[0]===17,'V11.5 Omega attack -8')
 r=resolve(side(pl,foe(5),0,false,true,pl),side(pl,M(52),0,false,false,pl));console.assert(r.att[0]===5,'V11.5 Omega min 5')
 const chrome={hand:[{c:4},{c:4}],prev:null,hp:12};r=resolve(side(chrome,M(53),0,false,true,pl),side(pl,foe(6,6),0,false,false,chrome));console.assert(r.p[0]===12&&r.dmg[1]===3,'V11.5 Atlas-X power 12, damage taken -3')
 r=resolve(side(pl,M(54),0,false,false,pl),side(pl,foe(6,3,{k:'att',v:9}),0,false,true,pl));console.assert(r.att[1]===6,'V11.5 Noctis reply stops ability')
 r=resolve(side(pl,M(54),0,false,true,pl),side(pl,foe(6,3,{k:'att',v:9}),0,false,false,pl));console.assert(r.att[1]===15,'V11.5 Noctis opening: no stop')
 const beton={hand:[{c:6},{c:6}],prev:'l',hp:12};r=resolve(side(beton,M(55),0,true,true,pl),side(pl,foe(5),0,false,false,beton));console.assert(r.p[0]===11&&r.dmg[0]===11,'V11.5 Goliath revenge')
 r=resolve(side(pl,M(56),0,false,true,pl),side(pl,foe(5),0,false,false,pl));console.assert(r.post.map(p=>p.e.k).join()==='poison,regen','V11.5 Medusa poison + regen')
 console.assert(fxText(CARDS[51].ab).includes('2')&&fxText(CARDS[50].ab2).includes('3'),'V11.5 effect texts')
}

function act(a,id){
 if(a.endsWith('11'))return action11(a,+id)
 if(a.startsWith('v6'))return action6(a.slice(2),id)
 if(a==='show')return showcase(+id,cardLvl(+id))
 if(a==='form')return showcase(viewId,+id)
 if(a==='exit')return showNext()
 if(a==='prev'||a==='nextArt'){let i=(viewId+(a==='prev'?CARDS.length-1:1))%CARDS.length;return showcase(i,cardLvl(i))}
 if(a==='translate'){act('lang');return showcase(viewId,viewLv)}
 if(a==='survival')return survival()
 if(a==='quick')return start()

 sfx.click();
 if(a==='lang'){S.lang=S.lang==='fr'?'en':'fr';store.set('cdb-lang',S.lang);render()}
 else if(a==='snd'){S.muted=!S.muted;store.set('cdb-mute',S.muted);mute14();render()}
 else if(a==='fx'){S.calm=!S.calm;store.set('cdb-calm',S.calm);render()}
 else if(a==='spd'){S.speed=S.speed===1?2:1;store.set('cdb-speed',S.speed);render()}
 else if(a==='start'){if(run){run=null;survival()}else start(S.mode)}
 else if(a==='boss')start(BOSSES[+id]);
 else if(a==='buy'){if(save.money>=PRICE&&!save.owned.includes(+id)&&!CARDS[+id]?.cr&&!CARDS[+id]?.myth)persist({...save,money:save.money-PRICE,owned:[...save.owned,+id]});render()}
 else if(a==='train'){
  const cid=+id,curLvl=cardLvl(cid),tCost=TRAIN_COSTS[curLvl-1]||100;
  if(save.money>=tCost&&curLvl<CARDS[cid].maxLvl){
   const nextXp={...save.xp,[cid]:XP_REQ[curLvl]};
   persist({...save,money:save.money-tCost,xp:nextXp});showcase(cid,cardLvl(cid),true);
  }
  render();
 }
 else if(a==='toggle'){
  const cid=+id,inD=save.deck.includes(cid);
  const d=inD?save.deck.filter(x=>x!==cid):[...save.deck,cid];
  const stars=d.reduce((s,x)=>s+stars9(x),0);
  if(d.length>=4&&d.length<=8&&(inD||stars<=MAX_STARS&&mythN(d)<=MYTH_MAX))persist({...save,deck:d});
  render();
 }
 else if(a==='close'){S.ov=null;render()}
 else if(a==='cancel'){S.sel=null;S.ov=null;render()}
 else if(a==='minus'){S.sel.v=Math.max(0,S.sel.v-1);renderOv()}
 else if(a==='plus'){S.sel.v=Math.min(S.me.volts-(S.sel.rage?rageCost():0),S.sel.v+1);renderOv()}
 else if(a==='fight')fight();
 else if(a==='next')endRound();
}
function onCard(id){
 if(S.ov)return
 const mine=id[0]==='m',p=mine?S.me:S.op,c=p.hand[+id.slice(1)];
 if(mine&&S.phase==='myPick'&&!c.used){S.sel={c,v:0,rage:false};S.ov={type:'pick'}}
 else S.ov={type:'info',c,bonus:bonusOn(p,c)};
 sfx.click();render();
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-a]');if(b){if(!b.disabled)act(b.dataset.a,b.dataset.id);return}
 const c=e.target.closest('.hand .card');if(c)return onCard(c.dataset.i);
 if(Date.now()>blockTap11&&e.target.id==='ov'&&S.ov&&S.ov.type==='info'){S.ov=null;render()}
});
document.addEventListener('change',e=>{if(e.target.id==='rageBox'){S.sel.rage=e.target.checked;S.sel.v=Math.min(S.sel.v,S.me.volts-(S.sel.rage?rageCost():0));renderOv()}});
document.addEventListener('keydown',e=>{if($('#evo').open)return;
 const c=e.target.closest&&e.target.closest('.hand .card');
 if(c&&(e.key==='Enter'||e.key===' ')){e.preventDefault();onCard(c.dataset.i)}
 if(e.key==='Escape'&&S.ov&&(S.ov.type==='info'||S.ov.type==='pick')){S.sel=null;S.ov=null;render()}
 if(S.ov&&S.ov.type==='pick'){if(e.key==='ArrowRight'||e.key==='+')act('plus');if(e.key==='ArrowLeft'||e.key==='-')act('minus')}
});

const signatures=[['Flash Parisien','Parisian Flash'],'Bass Drop','Tsunami','Overdrive','Fire Rush','Tiger Roar','Magma','Supernova','Astral','Mirage','Eclipse','Nocturne','Feedback','Ivy','Undertow','Wildstyle',...BASE.slice(16).map(b=>b.sig||b.t)]
const sigText=i=>{const s=signatures[i];return Array.isArray(s)?s[L()]:s}
/* ---------- V14a : personnalités (prototype ROX, RÂJAH, KAÏROS) ; les règles et les résultats ne changent pas ---------- */
const PERSO14={ // répliques [fr,en], effet signature, son synthétisé (k = intensité 0,25 à 1 selon le Flux misé)
 0:{in:['Essaie de suivre.','Try to keep up.'],atk:['Trop lent !','Too slow!'],win:['J\'étais déjà arrivé.','I was already there.'],lose:['Bien joué…','Nice one…'],sig:'hye',son:k=>sfx14('flash',k)},
 4:{in:['En selle.','Saddle up.'],atk:['Plein gaz !','Full throttle!'],win:['Livraison terminée.','Delivery done.'],lose:['Même pas mal.','Didn\'t even hurt.'],sig:'phx',son:k=>sfx14('moteur',k)},
 5:{in:['Mon territoire.','My turf.'],atk:['Tremble !','Tremble!'],win:['À genoux.','Kneel.'],lose:['Grrrr…','Grrrr…'],sig:'claw',son:k=>{sfx14('griffes',k);setTimeout(()=>sfx14('rugissement',k),330/S.speed)}}, // le rugissement tombe sur les griffes
 50:{in:['Contemple.','Behold.'],atk:['Éruption solaire.','Solar eruption.'],win:['Ainsi soit-il.','So be it.'],lose:['Intéressant.','Interesting.'],sig:'ecl',son:k=>sfx14('eruption',k)},
 // V14b — un représentant par clan restant
 9:{in:['Regarde bien le chapeau.','Watch the hat.'],atk:['Regarde ailleurs.','Look elsewhere.'],win:['Tu regardais au mauvais endroit.','You were looking in the wrong place.'],lose:['Même les magiciens se trompent…','Even magicians get it wrong…'],sig:'mir',son:k=>sfx14('mirage',k)},
 41:{in:['Expérience numéro 47 !','Experiment number 47!'],atk:['Pschitt !','Pschitt!'],win:['Ah… mauvais dosage !','Oops… wrong dosage!'],lose:['Note : moins de mousse.','Note to self: less foam.'],sig:'psc',son:k=>sfx14('chimie',k)},
 16:{in:['Trois rivets suffiront.','Three rivets will do.'],atk:['Décollage !','Liftoff!'],win:['J\'ai fabriqué ma propre liberté.','I built my own freedom.'],lose:['Je répare et je reviens.','I\'ll fix it and be back.'],sig:'riv',son:k=>sfx14('meca',k)},
 44:{in:['Chut.','Shh.'],atk:['Silence.','Silence.'],win:['Tu m\'entends encore ?','Can you still hear me?'],lose:['Friture sur la ligne…','Static on the line…'],sig:'fel',son:k=>sfx14('masque',k)},
 24:{in:['Casque obligatoire.','Hard hats on.'],atk:['Ça va secouer !','Brace yourself!'],win:['Paris tremble avec moi.','Paris shakes with me.'],lose:['Fissure superficielle.','Just a hairline crack.'],sig:'dal',son:k=>sfx14('faille',k)},
 30:{in:['Ne me regarde pas.','Don\'t look at me.'],atk:['Croise mon regard.','Meet my gaze.'],win:['Tu aurais dû fermer les yeux.','You should have closed your eyes.'],lose:['Simple mue.','Just shedding skin.'],sig:'bas',son:k=>sfx14('serpent',k)}
}
let CUT14=null // Fêlure : coupure sonore brève. On ne touche jamais au réglage Son : on suspend puis on relance le moteur audio s'il tournait.
function cut14(ms){
 if(CUT14||S.muted||calm14()||typeof AC==='undefined'||!AC||AC.state!=='running')return
 const pause=AC.suspend().catch(()=>{});CUT14={pause,timer:setTimeout(uncut14,ms/S.speed)}
}
if(typeof document!=='undefined'&&document.addEventListener)document.addEventListener('visibilitychange',()=>uncut14()) // page masquée puis revenue : jamais de coupure qui traîne
function uncut14(){ // appelée à la fin de la coupure, au K.-O. passé d'un clic et en fin de K.-O. : le son revient toujours
 if(!CUT14)return
 const {pause,timer}=CUT14;CUT14=null;clearTimeout(timer);pause.then(()=>AC.resume()).catch(()=>{})
}
const SONS14={} // V14c : bruitages ajoutés par les fichiers de clan (jeu/clans/*.js)
let NOISE14,REV14 // bruit blanc partagé (2 s) et réverbération (réponse impulsionnelle 1,8 s), créés au premier son
function sfx14(kind,k=1){ // bruitages en couches : bruit filtré + oscillateurs + sous-grave + réverbération ; muet si Son coupé ou Effets réduits
 if(S.muted||S.calm)return
 try{
  AC=AC||new AudioContext();const n=AC.currentTime,R=AC.sampleRate
  if(!NOISE14){NOISE14=AC.createBuffer(1,R*2,R);const d=NOISE14.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}
  if(!REV14){const ir=AC.createBuffer(2,R*1.8,R);for(let c=0;c<2;c++){const d=ir.getChannelData(c);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/d.length,3)}
   REV14=AC.createConvolver();REV14.buffer=ir;const rg=AC.createGain();rg.gain.value=.5;REV14.connect(rg).connect(master14())}
  const wet={moteur:.18,rugissement:.3,griffes:.15,eruption:.5,flash:.22,ko:.4}[kind]??.25
  const out=AC.createGain();out.gain.value=.55+.45*k;out.connect(master14());const send=AC.createGain();send.gain.value=wet;out.connect(send).connect(REV14)
  const env=(g,vol,at,dur,atk=.04)=>{g.gain.setValueAtTime(.0001,n+at);g.gain.exponentialRampToValueAtTime(vol,n+at+atk);g.gain.exponentialRampToValueAtTime(.0001,n+at+dur)}
  const noise=(type,f0,f1,q,vol,at,dur,atk,gate=0)=>{const src=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain();src.buffer=NOISE14;src.loop=true;src.playbackRate.value=.7+Math.random()*.6
   f.type=type;f.Q.value=q;f.frequency.setValueAtTime(f0,n+at);f.frequency.exponentialRampToValueAtTime(f1,n+at+dur);env(g,vol,at,dur,atk);let tail=g
   if(gate){const gg=AC.createGain(),l=AC.createOscillator(),lg=AC.createGain();l.type='square';l.frequency.value=gate;lg.gain.value=.5;gg.gain.value=.5;l.connect(lg).connect(gg.gain);l.start(n+at);l.stop(n+at+dur);g.connect(gg);tail=gg}
   src.connect(f).connect(g);tail.connect(out);src.start(n+at);src.stop(n+at+dur+.05)}
  const tone=(type,f0,f1,vol,at,dur,atk,lfo=0,depth=0,lp=0,q=1)=>{const o=AC.createOscillator(),g=AC.createGain();o.type=type;o.frequency.setValueAtTime(f0,n+at);o.frequency.exponentialRampToValueAtTime(f1,n+at+dur);env(g,vol,at,dur,atk)
   let node=o;if(lp){const f=AC.createBiquadFilter();f.type='lowpass';f.frequency.value=lp;f.Q.value=q;o.connect(f);node=f}
   if(lfo){const l=AC.createOscillator(),lg=AC.createGain();l.frequency.value=lfo;lg.gain.value=depth;l.connect(lg).connect(o.frequency);l.start(n+at);l.stop(n+at+dur)}
   node.connect(g).connect(out);o.start(n+at);o.stop(n+at+dur+.05)}
  if(kind==='moteur'){ // ROX : démarreur, montée en régime à deux cylindres, retour de flamme, combustion au contact
   tone('sawtooth',44,170,.15,0,.62,.03,24,10,650,4);tone('sawtooth',88,330,.07,.02,.6,.04,24,18,900,3);tone('square',44,150,.05,0,.6,.05,12,6,300)
   noise('lowpass',260,1800,1.5,.2,0,.62,.05,30);noise('bandpass',900,700,6,.22,.5,.08,.005)
   noise('lowpass',180,1100,.8,.42,.55,.5,.03);tone('sine',60,38,.3,.55,.45,.01)}
  if(kind==='griffes'){ // RÂJAH : trois raclements (sur les trois griffures)
   for(const at of [.3,.38,.46]){noise('highpass',6500,2200,1.2,.32,at,.13,.004);noise('bandpass',1800,900,3,.18,at+.01,.1,.004)}}
  if(kind==='rugissement'){ // RÂJAH : gorge, grognement vibré, sous-grave, souffle
   noise('bandpass',1100,240,2.2,.5,0,1,.07);tone('sawtooth',175,70,.16,0,.95,.05,10,18,850,2);tone('sawtooth',236,92,.08,.02,.9,.06,13,22,1000,2)
   tone('sine',64,38,.3,0,.85,.03);noise('lowpass',500,200,.7,.12,.1,.8,.1)}
  if(kind==='eruption'){ // KAÏROS : aspiration (suspension), silence, puis déflagration grave et chant solaire
   noise('lowpass',200,3200,.9,.35,0,.55,.5);tone('sine',90,180,.06,0,.55,.5)
   tone('sine',36,26,.45,.6,1.6,.01);tone('triangle',72,52,.14,.6,1.3,.02);noise('lowpass',900,90,.8,.45,.6,1,.01);tone('sine',1180,1770,.035,.7,1.1,.2,5,20)}
  if(kind==='flash'){ // HYE : crépitement électrique, souffle supersonique (Doppler), claquement sec
   noise('bandpass',3200,4200,4,.3,0,.18,.005,55);tone('square',2100,260,.05,0,.12,.004)
   noise('bandpass',420,5200,1.3,.35,.2,.28,.18);noise('bandpass',5200,700,1.3,.3,.48,.18,.01)
   noise('highpass',2600,1200,.7,.55,.64,.1,.002);tone('sine',1700,60,.28,.64,.22,.002);tone('sine',70,40,.25,.65,.3,.005)}
  if(kind==='mirage'){ // MIRO : cartes qui battent, souffle qui s'inverse, carillon
   for(const at of [0,.05,.1,.15,.2])noise('bandpass',2600,1800,3,.12,at,.05,.004);noise('bandpass',300,2600,1.2,.25,.2,.45,.35);tone('sine',1320,1760,.05,.5,.6,.02,7,18);tone('sine',990,1320,.04,.56,.5,.02);tone('sine',55,40,.25,.68,.4,.01)}
  if(kind==='chimie'){ // PROF. PSCHITT : bouillonnement, giclée, pop comique et mousse
   for(const [at,f] of [[0,520],[.07,760],[.13,610],[.2,880],[.26,700],[.32,940]])tone('sine',f,f*1.6,.08,at,.06,.005);noise('highpass',3000,6500,.8,.3,.36,.3,.02);tone('sine',700,120,.22,.66,.14,.004);noise('bandpass',5000,2500,1,.18,.7,.5,.05,40)}
  if(kind==='meca'){ // RIVET : cliquets, vérin, verrouillage métallique, étincelles
   for(let i=0;i<6;i++)noise('highpass',4200,3800,2,.22,i*.055,.018,.002);noise('bandpass',1400,700,2,.22,.33,.2,.04);tone('square',523,515,.07,.53,.35,.002,0,0,2600);tone('square',784,770,.05,.53,.3,.002,0,0,3000);tone('sine',90,45,.28,.68,.3,.005);noise('highpass',6000,9000,.7,.12,.7,.25,.003,60)}
  if(kind==='masque'){ // FÊLURE : respiration discrète, distorsion, signal qui revient
   noise('bandpass',700,950,2.2,.16,.02,.36,.18);noise('bandpass',1800,2400,6,.22,.42,.24,.01,90);tone('sawtooth',120,90,.06,.44,.22,.01,30,40,900);tone('sine',70,35,.3,.68,.3,.005)}
  if(kind==='faille'){ // DALLE : prise d'élan, suspension, impact lourd, fissure qui court
   tone('sine',45,62,.14,0,.2,.06);tone('sine',85,28,.55,.28,.6,.005);noise('lowpass',1200,60,1,.5,.28,.5,.004);noise('bandpass',900,2400,2,.2,.45,.35,.02,45);noise('lowpass',400,120,.8,.22,.6,.35,.03)}
  if(kind==='serpent'){ // BASILIC : sifflement sinueux, frappe soudaine, claquement
   noise('highpass',5500,7000,.8,.16,0,.6,.08,9);tone('triangle',330,440,.05,.05,.5,.06,5,60);noise('highpass',2500,1200,.7,.45,.66,.06,.001);tone('sine',1400,180,.25,.66,.12,.001);tone('sine',60,38,.22,.7,.3,.005)}
  SONS14[kind]?.({noise,tone,k}) // V14c : sons des fichiers de clan
  if(kind==='ko'){ // coup final : impact sourd + souffle + queue réverbérée
   tone('sine',95,30,.5,0,1,.01);noise('lowpass',1500,60,1,.5,0,.9,.01);noise('highpass',3000,6000,.7,.07,0,.25,.005)}
 }catch{} // volontairement muet (Web Audio absent ou bloqué) : une erreur de son ne s'affiche donc pas ; tests/audio.test.cjs vérifie le son du grand Ω
}
// V14a.2 : PV et Flux des deux joueurs toujours visibles pendant le combat (au-dessus des effets)
const pvHTML14=(p,x)=>`<div class="pv14" id="pv14-${x}"><b>${t('life')} <span>${p.hp}</span></b><i style="--v:${Math.max(0,p.hp)/12}"></i><small>${t('volts')} ${p.volts}</small></div>`
function pv14(P){P.forEach((p,x)=>{const e=$('#pv14-'+x);if(!e)return;const was=+e.querySelector('span').textContent;e.outerHTML=pvHTML14(p,x);if(p.hp<was){const n=$('#pv14-'+x);n.classList.add('down14')}})}
const calm14=()=>S.calm||(typeof matchMedia!=='undefined'&&matchMedia('(prefers-reduced-motion: reduce)').matches)
const flux14=pend=>Math.min(1,Math.max(.25,(pend.v+(pend.rage?3:0))/12))
function say14(x,c,key){ // une seule bulle à la fois, au-dessus de la carte : les statistiques restent visibles
 const p=PERSO14[c.i],z=$('#cz'+x);if(!p||!z)return
 document.querySelectorAll('.bub14').forEach(b=>b.remove())
 z.insertAdjacentHTML('beforeend',`<span class="bub14 x${x}" style="animation-duration:${1.3/S.speed}s">${dual(...p[key])}</span>`)
 const b=z.lastElementChild;setTimeout(()=>b.remove(),1300/S.speed)
}
const INNER14={ // V14b : éléments de chaque signature d'attaque (les pilotes gardent leur balisage)
 mir:c=>`<i class="sh" style="${skin(c)}"><b class="ey"></b></i><b class="fog"></b><b class="td"></b><b class="td t2"></b>`,
 psc:()=>'<b class="flask"></b>'+'<b class="d"></b>'.repeat(4)+'<b class="stain"></b>'+[...Array(7)].map((_,i)=>`<b class="bub" style="--bx:${[-.5,.4,-.2,.55,.05,-.45,.3][i]};--by:${[-.3,-.45,.35,.2,-.6,.25,.5][i]};--bs:${[.22,.16,.12,.2,.1,.14,.18][i]};--bd:${(.62+i*.035).toFixed(3)}"></b>`).join(''),
 riv:()=>'<b class="g"></b>'.repeat(3)+'<b class="w"><i></i><i></i><i></i></b><b class="w r"><i></i><i></i><i></i></b><b class="sp"></b>',
 fel:c=>`<i class="gh" style="${skin(c)}"></i><b class="glitch"></b><b class="line"></b>`,
 dal:()=>'<b class="dust"></b>'+'<b class="db"></b>'.repeat(5)+'<svg class="crack" viewBox="0 0 100 20" preserveAspectRatio="none" aria-hidden="true"><path class="o" pathLength="1" d="M2 11 L7 9 L9 13 L15 10 L19 12 L22 7 L27 10 L31 8 L34 14 L40 11 L44 12 L47 6 L53 9 L57 8 L60 13 L66 10 L70 11 L73 6 L79 9 L83 8 L86 14 L92 10 L98 11 M22 7 L20 2 M34 14 L33 19 M47 6 L50 1 M60 13 L63 18 M73 6 L71 2 M86 14 L89 19"/><path pathLength="1" d="M2 11 L7 9 L9 13 L15 10 L19 12 L22 7 L27 10 L31 8 L34 14 L40 11 L44 12 L47 6 L53 9 L57 8 L60 13 L66 10 L70 11 L73 6 L79 9 L83 8 L86 14 L92 10 L98 11 M22 7 L20 2 M34 14 L33 19 M47 6 L50 1 M60 13 L63 18 M73 6 L71 2 M86 14 L89 19"/></svg>',
 bas:()=>'<svg class="snake" viewBox="0 0 100 30" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M2 15 C10 2 18 2 26 15 S42 28 50 15 S66 2 74 15 S90 28 98 15"/></svg><b class="eyes"></b>'
}
const KOX14={ // V14b : décor propre à chaque K.-O.
 mir:c=>`<i class="sh" style="${skin(c)}"></i><b class="hat"></b>`,
 psc:()=>'<b class="cloud"></b>'+[...Array(14)].map((_,i)=>`<b class="fo" style="--fx:${[-38,34,-26,30,-12,16,-40,42,-6,24,-30,8,36,-20][i]}vw;--fy:${[-30,-26,22,28,-38,-34,4,-6,30,34,-14,40,12,-24][i]}vh;--fs:${[1.6,1,.7,1.3,.8,1.1,.6,1.4,.9,.7,1.2,.6,1,.8][i]};animation-delay:calc(var(--d14,2.4s) * ${(.08+(i%5)*.03).toFixed(2)})"></b>`).join(''),
 riv:()=>'<b class="w"><i></i><i></i><i></i></b><b class="w r"><i></i><i></i><i></i></b>'+[...Array(10)].map((_,i)=>`<b class="sp" style="left:${8+i*9.4}%;animation-delay:calc(var(--d14,2.4s) * ${(.2+(i*7%5)*.06).toFixed(2)})"></b>`).join(''),
 fel:()=>'<b class="line"></b><b class="nosig"></b>',
 dal:()=>'<svg class="crack" viewBox="0 0 100 100" aria-hidden="true"><path pathLength="1" d="M50 100 L46 80 L54 64 L44 48 L52 30 L47 12 M46 80 L24 70 L10 76 M54 64 L78 58 L92 66 M44 48 L28 38 M52 30 L70 22"/></svg>'+'<b class="chunk"></b>'.repeat(4),
 bas:()=>'<b class="stone"></b><svg class="crack" viewBox="0 0 100 100" aria-hidden="true"><path pathLength="1" d="M50 18 L46 34 L56 48 L44 62 L52 80 M46 34 L32 40 M56 48 L70 44 M44 62 L30 72"/></svg>'
}
/* V14c — registre central des animations : une entrée par signature (PERSO14[id].sig).
 entree : style V14b complet (entrée animée 0,7 s, carte de l'attaquant qui joue, effets calés sur les vraies cartes, impact propre)
 attaque(c) : éléments de la signature d'attaque · ko(c) : décor propre au K.-O. (sinon la signature d'attaque est reprise)
 calme(x,c,o) : alternative facultative pour Effets réduits / mouvements réduits (sinon rien n'est animé)
 intensite(k,o) : intensité de la signature (sinon selon le Flux misé) · perd(o) : effet sur la carte qui perd la manche
 bloque(o) : le pouvoir de ce personnage a réellement neutralisé un pouvoir adverse (Stop Pouvoir)
 apres(o) : effet sur la carte gagnante après les effets de fin de manche (o.soin PV rendus, o.vol Flux retiré, o.gain Flux gagné)
 debut(o) : effet dès l'affichage des attaques, gagnant ou perdant (o.retire = attaque adverse réellement retirée) · regen({x,add}) : PV réellement régénérés à chaque manche
 o = {x, k, r (résultat de resolve), on (pouvoir réellement actif), v (mise), round, gain (Flux rendu), brule (PV retirés par sa brûlure)}
 L'audio reste PERSO14[id].son(k) : son intensité dépend du Flux misé. */
const ANIM14={
 hye:{attaque:c=>`<b class="gl"></b><b class="ring"></b>${('<i style="'+skin(c)+'"></i>').repeat(3)}<b class="zap"></b>`},
 phx:{attaque:()=>'<b></b>'.repeat(5)},claw:{attaque:()=>'<b></b>'.repeat(3)},ecl:{attaque:()=>'<b></b>'},
 ...Object.fromEntries(['mir','psc','riv','fel','dal','bas'].map(s=>[s,{entree:true,attaque:INNER14[s],ko:KOX14[s]}]))
}
const full14=sig=>!!ANIM14[sig]?.entree
const ab14=(r,x)=>!!r?.fx?.[x]?.some(f=>f.src==='ab'&&f.on) // pouvoir réellement appliqué par resolve() (niveau, condition, Stop Pouvoir)
// V14c : fichiers de clan (jeu/clans/*.js, chargés avant jeu.js) — ils ajoutent leurs personnages sans modifier les autres
if(typeof window!=='undefined')(window.BITUME_CLANS14||[]).forEach(f=>{try{f({PERSO14,ANIM14,SONS14,sfx14,skin,dual,S,$})}catch(e){console.error('clan',e)}})
function snake14(A,B,ar){ // V14b.1 : serpent en pixels réels, tête qui suit le corps (offset-path)
 const x0=A.left-ar.left+A.width/2,y0=A.top-ar.top+A.height*.32,x1=B.left-ar.left+B.width/2,y1=B.top-ar.top+B.height*.32,amp=A.height*.16,n=3
 let d=`M${x0.toFixed(1)} ${y0.toFixed(1)}`
 for(let i=0;i<n;i++){const a=i/n,b=(i+1)/n,xa=x0+(x1-x0)*a,xb=x0+(x1-x0)*b,ya=y0+(y1-y0)*a,yb=y0+(y1-y0)*b,s=i%2?1:-1
  d+=` C${(xa+(xb-xa)*.33).toFixed(1)} ${(ya+s*amp).toFixed(1)} ${(xa+(xb-xa)*.66).toFixed(1)} ${(yb+s*amp).toFixed(1)} ${xb.toFixed(1)} ${yb.toFixed(1)}`}
 return `<svg class="snake" viewBox="0 0 ${ar.width.toFixed(0)} ${ar.height.toFixed(0)}" aria-hidden="true"><path class="o" pathLength="1" d="${d}"/><path pathLength="1" d="${d}"/></svg><b class="head" style="offset-path:path('${d}')"><i></i></b><b class="eyes"></b>`
}
function ent14(x,c){ // V14b : courte entrée du personnage (0,7 s), sans masquer ses statistiques
 const p=PERSO14[c.i],z=$('#cz'+x);if(!p||!full14(p.sig)||!z||calm14())return
 z.style.setProperty('--e14',.7/S.speed+'s');z.classList.add('in14',p.sig+'in14');setTimeout(()=>z.classList.remove('in14',p.sig+'in14'),700/S.speed)
}
const inner14=(p,c,o)=>ANIM14[p.sig]?.attaque?.(c,o)??''
function sig14(x,c,k,r){ // effet signature ≤ 0,8 s
 const p=PERSO14[c.i],a=$('#clash .arena');if(!p||!a)return
 const o={x,k,r,on:ab14(r,x),v:[S.me,S.op][x]?.pend?.v??0,round:S.round,foe:[S.me,S.op][1-x]?.pend?.c};k=o.k=ANIM14[p.sig]?.intensite?.(k,o)??k
 if(!S.calm)p.son(k)
 if(calm14()){ANIM14[p.sig]?.calme?.(x,c,o);return}
 const fx=document.createElement('i');fx.className=`sig14 ${p.sig}14 from${x}`;fx.style.cssText=`--k14:${k};--s14:${.8/S.speed}s;animation-duration:${.8/S.speed}s`
 const full=full14(p.sig),ar=full&&a.getBoundingClientRect(),q=i=>$('#cz'+i+'>.card')?.getBoundingClientRect(),A=full&&q(x),B=full&&q(1-x) // V14b : effets calés sur les vraies cartes (PC, mobile, 9:16)
 o.geo=A&&B?{A,B,ar}:null
 fx.innerHTML=inner14(p,c,o)
 if(full){
  if(A&&B&&p.sig==='bas')fx.innerHTML=snake14(A,B,ar)
  if(A&&B)[['--wx',A.left-ar.left+A.width/2],['--wy',A.top-ar.top+A.height/2],['--lx',B.left-ar.left+B.width/2],['--ly',B.top-ar.top+B.height/2],['--cw',A.width],['--ch',A.height]].forEach(([k,v])=>fx.style.setProperty(k,v+'px')),fx.style.setProperty('--dir',B.left>=A.left?1:-1)}
 if(p.sig==='ecl'){const z=$('#clash');z?.classList.add('ts'+x);setTimeout(()=>z?.classList.remove('ts'+x),700/S.speed)} // KAÏROS : le temps s'arrête autour de lui
 if(full14(p.sig)){const z=$('#clash'),cl='ak-'+p.sig+x;z.style.setProperty('--s14',.8/S.speed+'s');z.classList.add(cl);setTimeout(()=>z.classList.remove(cl),800/S.speed)} // V14b : la carte de l'attaquant joue aussi
 if(p.sig==='fel')cut14(280) // Fêlure : 280 ms de silence au début de l'attaque
 a.append(fx);setTimeout(()=>fx.remove(),800/S.speed)
}
function tension14(){ // monte avec les manches et les PV perdus (vignette du décor)
 const v=S.phase==='end'||!S.round?0:Math.max((S.round-1)/3,1-Math.min(S.me.hp,S.op.hp)/12)
 document.documentElement.style.setProperty('--t14',Math.max(0,v).toFixed(2))
}
async function ko14(){ // K.-O. V14a.2 : coup final figé + flash, puis scène du personnage (2,4 s ; 3,2 s Mythique), passable
 const bandeau14=async txt=>{document.body.classList.add('bandeau14');try{banner(txt);await wait(1300)}finally{document.body.classList.remove('bandeau14')}} // manche et terrain masqués le temps du bandeau, toujours rétablis
 if(S.me.hp<=0&&S.op.hp<=0)return bandeau14(dual('ÉGALITÉ · DOUBLE K.-O.','DRAW · DOUBLE K.O.')) // V14c P2 : 0-0 = égalité, aucune scène de personnage
 if(koCause14[S.me.hp<=0?0:1]==='terrain')return bandeau14(dual('K.-O. · PLUIE ACIDE','K.O. · ACID RAIN')) // K.-O. du terrain, identifié comme tel
 const W=S.me.hp>S.op.hp?S.me:S.op,c=W.pend?.c,p=c&&PERSO14[c.i]
 if(!p||calm14()){banner(t('ko'));await wait(1300);return}
 const hye=p.sig==='hye',T=[]
 if(!hye){sfx14('ko');try{navigator.vibrate?.([60,40,120])}catch{};document.body.insertAdjacentHTML('beforeend','<i class="flash14" aria-hidden="true"></i>')}
 $('#clash')?.classList.add('freeze14')
 await wait(380);document.querySelector('.flash14')?.remove();$('#clash')?.classList.remove('freeze14')
 if(hye){T.push(setTimeout(()=>sfx14('flash',1),300/S.speed),setTimeout(()=>{sfx14('ko');try{navigator.vibrate?.([40,30,160])}catch{}},1200/S.speed))}else p.son(1)
 const dur=(c.myth?3200:2400)/S.speed,ov=document.createElement('div')
 const ks=ANIM14[p.sig]?.koSon;if(ks)T.push(setTimeout(()=>sfx14(ks.son,1),ks.t*dur)) // V14c Lot 4.1 : son calé sur un moment de la scène (suit ×2, annulé si on passe)
 ov.className=`ko14 ${p.sig}k14`;ov.style.setProperty('--d14',dur+'ms');ov.setAttribute('role','button');ov.tabIndex=0
 const afterimages=hye?'<i class="ai14" style="'+skin(c)+'"></i>'.repeat(3)+'<svg class="eiffel14" viewBox="0 -12 100 174" aria-hidden="true"><path class="glow" pathLength="1" d="M10.0 160.0 L36.0 104.0 L43.0 62.0 L47.5 22.0 L50.0 0.0 M30.0 160.0 L41.0 104.0 L46.0 62.0 L48.8 22.0 L50.0 0.0 M10.0 160.0 L32.8 146.0 M30.0 160.0 L16.5 146.0 M16.5 146.0 L35.5 132.0 M32.8 146.0 L23.0 132.0 M23.0 132.0 L38.2 118.0 M35.5 132.0 L29.5 118.0 M29.5 118.0 L41.0 104.0 M38.2 118.0 L36.0 104.0 M36.0 104.0 L42.2 93.5 M41.0 104.0 L37.8 93.5 M37.8 93.5 L43.5 83.0 M42.2 93.5 L39.5 83.0 M39.5 83.0 L44.8 72.5 M43.5 83.0 L41.2 72.5 M41.2 72.5 L46.0 62.0 M44.8 72.5 L43.0 62.0 M43.0 62.0 L46.7 52.0 M46.0 62.0 L44.1 52.0 M44.1 52.0 L47.4 42.0 M46.7 52.0 L45.2 42.0 M45.2 42.0 L48.1 32.0 M47.4 42.0 L46.4 32.0 M46.4 32.0 L48.8 22.0 M48.1 32.0 L47.5 22.0 M90.0 160.0 L64.0 104.0 L57.0 62.0 L52.5 22.0 L50.0 0.0 M70.0 160.0 L59.0 104.0 L54.0 62.0 L51.2 22.0 L50.0 0.0 M90.0 160.0 L67.2 146.0 M70.0 160.0 L83.5 146.0 M83.5 146.0 L64.5 132.0 M67.2 146.0 L77.0 132.0 M77.0 132.0 L61.8 118.0 M64.5 132.0 L70.5 118.0 M70.5 118.0 L59.0 104.0 M61.8 118.0 L64.0 104.0 M64.0 104.0 L57.8 93.5 M59.0 104.0 L62.2 93.5 M62.2 93.5 L56.5 83.0 M57.8 93.5 L60.5 83.0 M60.5 83.0 L55.2 72.5 M56.5 83.0 L58.8 72.5 M58.8 72.5 L54.0 62.0 M55.2 72.5 L57.0 62.0 M57.0 62.0 L53.3 52.0 M54.0 62.0 L55.9 52.0 M55.9 52.0 L52.6 42.0 M53.3 52.0 L54.8 42.0 M54.8 42.0 L51.9 32.0 M52.6 42.0 L53.6 32.0 M53.6 32.0 L51.2 22.0 M51.9 32.0 L52.5 22.0 M34.0 104.0 L66.0 104.0 M35.0 100.0 L65.0 100.0 M35.0 104.0 L35.0 100.0 M38.0 104.0 L38.0 100.0 M41.0 104.0 L41.0 100.0 M44.0 104.0 L44.0 100.0 M47.0 104.0 L47.0 100.0 M50.0 104.0 L50.0 100.0 M53.0 104.0 L53.0 100.0 M56.0 104.0 L56.0 100.0 M59.0 104.0 L59.0 100.0 M62.0 104.0 L62.0 100.0 M65.0 104.0 L65.0 100.0 M42.0 62.0 L58.0 62.0 M43.0 59.0 L57.0 59.0 M43.0 62.0 L43.0 59.0 M45.8 62.0 L45.8 59.0 M48.6 62.0 L48.6 59.0 M51.4 62.0 L51.4 59.0 M54.2 62.0 L54.2 59.0 M57.0 62.0 L57.0 59.0 M46.8 22.0 L53.2 22.0 M47.8 20.0 L52.2 20.0 M47.8 22.0 L47.8 20.0 M50.0 22.0 L50.0 20.0 M52.2 22.0 L52.2 20.0 M30 160 Q50 120 70 160 M44 160 Q50 140 56 160 M50.0 0.0 L50.0 -10.0"/><path pathLength="1" d="M10.0 160.0 L36.0 104.0 L43.0 62.0 L47.5 22.0 L50.0 0.0 M30.0 160.0 L41.0 104.0 L46.0 62.0 L48.8 22.0 L50.0 0.0 M10.0 160.0 L32.8 146.0 M30.0 160.0 L16.5 146.0 M16.5 146.0 L35.5 132.0 M32.8 146.0 L23.0 132.0 M23.0 132.0 L38.2 118.0 M35.5 132.0 L29.5 118.0 M29.5 118.0 L41.0 104.0 M38.2 118.0 L36.0 104.0 M36.0 104.0 L42.2 93.5 M41.0 104.0 L37.8 93.5 M37.8 93.5 L43.5 83.0 M42.2 93.5 L39.5 83.0 M39.5 83.0 L44.8 72.5 M43.5 83.0 L41.2 72.5 M41.2 72.5 L46.0 62.0 M44.8 72.5 L43.0 62.0 M43.0 62.0 L46.7 52.0 M46.0 62.0 L44.1 52.0 M44.1 52.0 L47.4 42.0 M46.7 52.0 L45.2 42.0 M45.2 42.0 L48.1 32.0 M47.4 42.0 L46.4 32.0 M46.4 32.0 L48.8 22.0 M48.1 32.0 L47.5 22.0 M90.0 160.0 L64.0 104.0 L57.0 62.0 L52.5 22.0 L50.0 0.0 M70.0 160.0 L59.0 104.0 L54.0 62.0 L51.2 22.0 L50.0 0.0 M90.0 160.0 L67.2 146.0 M70.0 160.0 L83.5 146.0 M83.5 146.0 L64.5 132.0 M67.2 146.0 L77.0 132.0 M77.0 132.0 L61.8 118.0 M64.5 132.0 L70.5 118.0 M70.5 118.0 L59.0 104.0 M61.8 118.0 L64.0 104.0 M64.0 104.0 L57.8 93.5 M59.0 104.0 L62.2 93.5 M62.2 93.5 L56.5 83.0 M57.8 93.5 L60.5 83.0 M60.5 83.0 L55.2 72.5 M56.5 83.0 L58.8 72.5 M58.8 72.5 L54.0 62.0 M55.2 72.5 L57.0 62.0 M57.0 62.0 L53.3 52.0 M54.0 62.0 L55.9 52.0 M55.9 52.0 L52.6 42.0 M53.3 52.0 L54.8 42.0 M54.8 42.0 L51.9 32.0 M52.6 42.0 L53.6 32.0 M53.6 32.0 L51.2 22.0 M51.9 32.0 L52.5 22.0 M34.0 104.0 L66.0 104.0 M35.0 100.0 L65.0 100.0 M35.0 104.0 L35.0 100.0 M38.0 104.0 L38.0 100.0 M41.0 104.0 L41.0 100.0 M44.0 104.0 L44.0 100.0 M47.0 104.0 L47.0 100.0 M50.0 104.0 L50.0 100.0 M53.0 104.0 L53.0 100.0 M56.0 104.0 L56.0 100.0 M59.0 104.0 L59.0 100.0 M62.0 104.0 L62.0 100.0 M65.0 104.0 L65.0 100.0 M42.0 62.0 L58.0 62.0 M43.0 59.0 L57.0 59.0 M43.0 62.0 L43.0 59.0 M45.8 62.0 L45.8 59.0 M48.6 62.0 L48.6 59.0 M51.4 62.0 L51.4 59.0 M54.2 62.0 L54.2 59.0 M57.0 62.0 L57.0 59.0 M46.8 22.0 L53.2 22.0 M47.8 20.0 L52.2 20.0 M47.8 22.0 L47.8 20.0 M50.0 22.0 L50.0 20.0 M52.2 22.0 L52.2 20.0 M30 160 Q50 120 70 160 M44 160 Q50 140 56 160 M50.0 0.0 L50.0 -10.0"/></svg>':''
 ov.innerHTML=`<i class="por14" style="${skin(c)}"></i>${afterimages}${hye||ANIM14[p.sig]?.ko?'':`<i class="sig14 ${p.sig}14">${inner14(p,c)}</i>`}${ANIM14[p.sig]?.ko?.(c)??''}<b>${t('ko')}</b><span class="bub14">${dual(...p.win)}</span><em>${c.n} · ${(Array.isArray(c.sig)?c.sig[L()]:c.sig)||sigText(c.i)}</em><small>${dual('Toucher pour passer','Tap to skip')}</small>`
 document.body.append(ov);ov.focus()
 if(p.sig==='fel')cut14(320) // Fêlure : signal interrompu au K.-O.
 await new Promise(r=>{const id=setTimeout(r,dur);ov.onclick=ov.onkeydown=()=>{clearTimeout(id);T.forEach(clearTimeout);uncut14();r()}})
 uncut14();ov.remove()
}
async function impact(card,w,damage){
 if(typeof matchMedia==='undefined'||matchMedia('(prefers-reduced-motion: reduce)').matches||S.calm)return
 const arena=$('#clash .arena'),canvas=document.createElement('canvas'),g=canvas.getContext('2d')
 if(!g||!arena)return
 const center=i=>{const b=$('#cz'+i+' .card').getBoundingClientRect();return [b.left+b.width/2,b.top+b.height*.32]}
 const [x,y]=center(w),[u,v]=center(1-w),clan=card.c,k=[0,1,2,3,0,2,1,3][clan],crown=special(card)==='CR'||!!card.delta,legend=card.isMax||crown,color=crown?'#ffcf50':CLANS[clan].col
 const width=innerWidth,height=innerHeight,ratio=Math.min(devicePixelRatio,1.5)
 canvas.width=width*ratio;canvas.height=height*ratio;g.scale(ratio,ratio)
 canvas.className='strike';canvas.setAttribute('aria-hidden','true');document.body.append(canvas)
 const wind=(legend?570:260)/S.speed,tail=760/S.speed,start=performance.now(),own=full14(PERSO14[card.i]?.sig) // V14b : leur signature remplace aussi les anneaux et les éclats génériques
 const points=Array.from({length:legend?66:34},()=>[Math.random()*6.283,Math.random(),Math.random()])
 function stroke(coords,c,size){
  g.beginPath();coords.forEach(([a,b],i)=>i?g.lineTo(a,b):g.moveTo(a,b));g.strokeStyle=c;g.lineWidth=size;g.stroke()
 }
 function ring(cx,cy,r,c,size,arc=6.284){
  g.beginPath();g.arc(cx,cy,r,0,arc);g.strokeStyle=c;g.lineWidth=size;g.stroke()
 }
 function draw(now){
  const elapsed=now-start,t=Math.min(1,elapsed/wind),p=Math.max(0,(elapsed-wind)/tail)
  if(p>=1||!arena.isConnected){canvas.remove();return}
  g.clearRect(0,0,width,height)
  const q=t**3,a=x+(u-x)*q,b=y+(v-y)*q
  g.save();g.globalAlpha=1-p
  if(legend&&!own){ // V14b : pas de voile sombre sur leurs effets
   g.fillStyle='#06031988';g.fillRect(0,0,width,height)
  }
  if(legend&&!own){
   g.save();g.translate(x,y);g.rotate(t*2+card.i)
   for(let j=0;j<3+card.i%4;j++){
    g.rotate(Math.PI*2/(3+card.i%4));stroke([[50,-15],[105+30*t,0],[53,3]],color,4)
   }
   g.restore()
  }
  g.shadowColor=color;g.shadowBlur=10
  if(PERSO14[card.i]){} // V14a.2 : la signature du personnage remplace la trajectoire générique du clan
  else if(k===0){
   for(let j=-1;j<=1;j++){
    const bolt=Array.from({length:19},(_,i)=>{const f=i/18;return [x+(a-x)*f+Math.sin(f*Math.PI)*(j*50+Math.random()*52-26),y+(b-y)*f]})
    stroke(bolt,clan===4?'#8d99ae':'#138bff',8);stroke(bolt,'#efffff',2)
   }
  }else if(k===2){
   for(let j=0;j<6;j++){
    g.save();g.translate(a,b);g.rotate(j*1.05+t*5+p*3);ring(0,0,16+j*11+160*p,j%2?color:clan===5?'#312e81':'#6825be',10-j,3.8);g.restore()
   }
   g.fillStyle='#10071f';g.beginPath();g.arc(a,b,40,0,7);g.fill()
  }else{
   for(let j=0;j<20;j++){
    const f=q*(1-j/25),r=(20-j)*1.6
    g.fillStyle=clan===6?(j%2?'#d97706':'#a8a29e'):clan===7?(j%2?'#10b981':'#f0abfc'):k===1?(j%2?'#ff4924':'#ffb620'):(j%2?'#90dc11':'#e6ff80')
    g.beginPath();g.arc(x+(u-x)*f+Math.sin(j)*14,y+(v-y)*f-(k===3?70*Math.sin(f*3.14):j*2),r,0,7);g.fill()
   }
  }
  if(legend&&!own){
   g.save();g.translate(a,b);g.rotate(Math.atan2(v-y,u-x))
   const form=card.i%4
   for(let j=0;j<5;j++){
    const r=28+17*j+35*p
    if(form===0)stroke([[-r*1.6,-r/3],[-r,0],[-r*1.6,r/3]],color,5)
    if(form===1)ring(-j*18,0,r*(.5+t),color,3)
    if(form===2)stroke([[-r,80*Math.sin(j+t*6)],[0,j*15-30],[r,80*Math.cos(j+t*6)]],color,4)
    if(form===3){g.rotate(t*.4+.8);stroke([[0,0],[r,-40],[r*1.6,0]],color,5)}
   }
   g.restore()
  }
  if(p>0&&!own){
   ring(u,v,10+190*p,color,10*(1-p))
   g.shadowBlur=0
   for(const [angle,r,h] of points){
    const d=(60+220*r)*Math.sqrt(p),dx=Math.cos(angle),dy=Math.sin(angle)
    const X=u+dx*d,Y=v+dy*d+(k===3?150:k===1?-130:0)*p*p
    if(k===3){g.fillStyle=color;g.beginPath();g.ellipse(X,Y,2+6*h,4+12*h,angle,0,7);g.fill()}
    else stroke([[X,Y],[X-dx*32*h,Y-dy*32*h]],h>.65?'white':color,2+6*r)
   }
  }
  if(legend){
   g.translate(width/2,height/2);g.rotate(-.08);g.shadowBlur=0
   g.font='italic '+Math.min(66,width/9)+'px Bangers, sans-serif';g.textAlign='center';g.lineWidth=9;g.strokeStyle='#12091d';g.fillStyle=color
   if(crown){
    const size=Math.min(1,width/460)
    g.save();g.scale(size,size);g.translate(0,-95+18*Math.sin(t*3))
    stroke([[-66,-30],[-35,-6],[0,-55],[35,-6],[66,-30],[50,14],[-50,14],[-66,-30]],'#ffcc41',7)
    stroke([[-47,25],[47,25]],'#fff9cd',5);g.restore()
   }
   const label=card.delta?'DELTA OVERLOAD':crown?'HYE 5081 • CR':sigText(card.i)
   g.strokeText(label,0,0,width*.9);g.fillText(label,0,0,width*.9)
  }
  g.restore();requestAnimationFrame(draw)
 }
 requestAnimationFrame(draw)
 if(!PERSO14[card.i])snd([970,210,310,590,700,260,120,480][clan],wind/1000,['triangle','sawtooth','sine','square'][k],.038,[170,52,75,1200,140,60,40,900][clan])
 await wait(legend?570:260)
 const power=Math.min(10,damage*1.25)
 arena.animate?.([{transform:'translateX(0)'},{transform:'translateX('+power+'px)'},{transform:'translateX(-'+power+'px)'},{transform:'translateX(0)'}],{duration:190/S.speed})
}

S.ov={type:'menu'};render();
}



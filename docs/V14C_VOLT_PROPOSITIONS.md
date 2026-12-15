# BITUME — V14c Lot 1 : propositions artistiques du clan Volt

> **Statut : validé par le créateur et intégré (V14c Lot 1, commits `5eebec9` et `11862da`).** HYE reste strictement inchangé (signature, K.-O., répliques, sons).
>
> **Écarts entre ces propositions et le jeu livré** (le code fait foi : `jeu/clans/volt.js` et `volt.css`) :
> - Pouvoirs : chaque effet lit ce que `resolve()` a réellement appliqué (niveau ≥ 2★, condition, Stop Pouvoir de Basilic) — Sona mise ≤ 2, Zip mise ≥ 4, Récif manche 4, Naya et VYE GOLD (+N Flux réellement rendu), B-12 (blindage).
> - Récif : marée 16 % / 30 % / 46 % / 66 % de l'écran aux manches 1 à 4, 70 % et crête si son pouvoir s'applique en manche 4 ; eau translucide pour garder les cartes lisibles.
> - Zip : le chrono s'affiche sous la carte (au-dessus, il était caché par la bulle).
> - Effets réduits et animations réduites : étiquette fixe au nom de la signature, aucun mouvement.
> - Numéro de version affiché : 14c.
> Analyse faite sur les vraies cartes du jeu (illustrations de chaque niveau, pouvoirs, récits, raretés) au commit `d28eb49`.

## 0. Cadre commun (identique aux dix personnages existants)

| Moment | Durée | Règle |
|---|---|---|
| Entrée | 0,7 s | Les deux cartes entrent ensemble, une seule bulle ; statistiques toujours visibles |
| Attaque (signature) | ≤ 0,8 s | Intensité selon le Flux misé ; l'impact tombe vers 0,72 s |
| K.-O. | 2,4 s, passable d'un toucher | Coup figé + flash, puis scène propre au personnage |
| Effets réduits / mouvements réduits | — | Champ `calme` du registre : une image fixe + le nom de la signature, sans mouvement |
| Son | Synthétisé (pas de fichier) | Passe par le volume maître ; muet si Son coupé |

**Base partagée du clan Volt (mutualisée, un seul fichier `jeu/clans/volt.css` + `volt.js`)** : arcs électriques bleu cyan, étincelles, grésillement court. Chaque personnage ajoute **un seul motif propre**, lisible en noir et blanc, pour ne jamais ressembler à HYE (éclair doré, tour Eiffel en treillis, rémanences).

### Points relevés à l'analyse
1. **VYE GOLD a la même illustration à ses 4 niveaux** : sa progression visuelle repose aujourd'hui sur le cadre seul. À trancher : nouvelles illustrations (hors périmètre du lot) ou effets plus présents aux niveaux élevés.
2. **Naya et Sona portent toutes deux un casque audio** : il faut deux univers sonores nettement séparés (Naya = rail, choc, larsen ; Sona = ondes radio, antenne, fréquence).
3. **Zip est livreur, comme Rox (Braise)**, et rapide comme HYE : Zip doit se distinguer par **le trajet** (itinéraire, colis, tampon « LIVRÉ »), jamais par le feu ni par l'éclair doré.
4. Le registre `ANIM14` (étape 2) accueille ces six entrées sans toucher aux dix existantes.

---

## 1. Naya — « Bass Drop » · Commune · 3★
**Carte :** Puissance 5/6/7, Dégâts 3. *Seconde chance* : défaite de manche → +1 Flux (+2 au max).
**Illustration :** cheveux blancs, casque bleu, pansement, planche ; 3★ : yeux lumineux, couronne de laurier dorée, ciel électrique.
**Récits :** elle enregistre les trains la nuit · une chute, un larsen · « elle coupe le son, la ville retient son souffle ».

| | Proposition |
|---|---|
| Motif propre | **Onde de choc concentrique** qui part du casque, comme une enceinte qui « tape » |
| Entrée | Elle pose la planche : une onde basse fait vibrer le bas de la carte |
| Attaque | Silence de 0,1 s puis **drop** : trois anneaux d'onde vers l'adversaire, la carte adverse tremble sur le temps fort |
| K.-O. | Le décor se fige en vu-mètre ; les barres montent toutes au rouge puis s'éteignent d'un coup ; « Dernière rame » |
| Pouvoir lisible | Quand elle perd une manche : petite note qui remonte vers sa jauge de Flux (+1/+2) |
| Son | Sous-grave qui descend + claquement ; au K.-O., larsen bref coupé net |
| Effets réduits | Image fixe : un seul anneau sur la carte |
| Répliques | Entrée « Monte le son. » / *Turn it up.* · Attaque « Drop ! » / *Drop!* · Victoire « Tu as senti la basse ? » / *Felt the bass?* · Défaite « Larsen… » / *Feedback…* |

## 2. Récif — « Tsunami » · Épique · 4★
**Carte :** Puissance 4/5/5/6, Dégâts 4/4/5/5. *Dernier mot* : manche 4 → Dégâts +1 (+2 au max).
**Illustration :** requin docker, bonnet, cordage puis chaîne ; 4★ : armure et couronne dorées, eau électrifiée.
**Récits :** péniches, boxe au rythme des écluses, « il attend toujours le dernier round pour faire monter la marée ».

| | Proposition |
|---|---|
| Motif propre | **Marée qui monte** : une ligne d'eau traverse l'écran de bas en haut |
| Entrée | Clapotis et chaîne qui tinte ; la ligne d'eau apparaît au pied de sa carte |
| Attaque | Coup de poing-chaîne, puis **vague** qui balaie la carte adverse ; arcs électriques dans l'écume |
| Pouvoir lisible | **La marée monte à chaque manche** : très basse en manche 1, haute en manche 4 (quand son pouvoir s'active) |
| K.-O. | La Seine déborde : l'écran se remplit d'eau sombre, l'aileron traverse, la chaîne tombe au fond |
| Son | Ressac grave + chaîne métallique ; au K.-O., grondement d'écluse |
| Effets réduits | Image fixe : niveau d'eau statique |
| Répliques | Entrée « Marée basse… pour l'instant. » / *Low tide… for now.* · Attaque « Tsunami ! » · Victoire « La Seine est à moi. » / *The Seine is mine.* · Défaite « Juste une vaguelette. » / *Just a ripple.* |

## 3. B-12 — « Overdrive » · Rare · 3★
**Carte :** Puissance 5/5/6, Dégâts 3/4/4. *Blindage* : dégâts subis −1 (−2 au max).
**Illustration :** robot rouillé à l'œil cyan, clé à molette ; 3★ : halo et ailes lumineuses.
**Récits :** oublié dans un atelier · escorte la dernière rame à pied depuis la grande panne · « ses ailes illuminent les tunnels ».

| | Proposition |
|---|---|
| Motif propre | **Plaques de blindage** + l'œil-projecteur qui balaie |
| Entrée | Démarrage : l'œil s'allume en trois clignements, vapeur aux articulations |
| Attaque | Surchauffe : jauge qui passe au rouge, **coup de bélier** avec ondes de choc métalliques |
| Pouvoir lisible | Quand il encaisse : les plaques s'emboîtent devant la carte, le chiffre de dégâts **rebondit** et baisse (−1/−2) |
| K.-O. | Tunnel de métro éteint ; seul son faisceau balaie, puis ses ailes s'allument et rallument les lampes une à une |
| Son | Servomoteurs, sirène courte, impact métallique |
| Effets réduits | Image fixe : faisceau immobile |
| Répliques | Entrée « Escorte activée. » / *Escort online.* · Attaque « Surchauffe ! » / *Overdrive!* · Victoire « Personne ne rentre seul. » / *No one walks home alone.* · Défaite « Blindage… endommagé. » / *Plating… damaged.* |

## 4. Sona — « Onde pirate » · Rare · 3★
**Carte :** Puissance 5/6/7, Dégâts 2/3/3. *Basse tension* : mise ≤ 2 → Attaque +4 (+7 au max).
**Illustration :** chignons blancs, casque, pansement ; 3★ : couronne d'ondes, toits de Paris, cri dans le micro.
**Bio :** capte les radios pirates du quartier et les mixe en direct sur les toits.

| | Proposition |
|---|---|
| Motif propre | **Cadran de fréquence** (aiguille qui cherche la station) + antennes sur les toits |
| Entrée | Grésillement de recherche de station, l'aiguille se cale |
| Attaque | Une **onde radio sinusoïdale** relie les deux cartes ; l'adversaire est brouillé (lignes de parasites) |
| Pouvoir lisible | **Intensité inversée** : plus la mise est basse, plus l'onde est nette et forte (mise ≤ 2 = pleine puissance) — l'inverse des autres personnages |
| K.-O. | Les antennes des toits s'allument en chaîne ; la ville entière passe sur sa fréquence : « ON AIR » |
| Son | Balayage radio, parasites, accord clair quand la station est trouvée |
| Effets réduits | Image fixe : cadran calé |
| Répliques | Entrée « Tu écoutes Radio Sona. » / *You're tuned to Radio Sona.* · Attaque « Sur toutes les ondes ! » / *On every frequency!* · Victoire « Fin de l'émission. » / *That's a wrap.* · Défaite « Perte du signal… » / *Signal lost…* |

## 5. Zip — « Dernière livraison » · Épique · 4★
**Carte :** Puissance 5/6/6/7, Dégâts 2/3/3/3. *Course express* : mise ≥ 4 → Dégâts +1 (+3 au max).
**Illustration :** coursier à pied, lunettes jaunes, sac de livraison, quais ; 4★ : éclairs jaunes.
**Bio :** livre n'importe quoi en dix minutes, même quand le périph est bloqué.

| | Proposition |
|---|---|
| Motif propre | **Itinéraire** tracé (pointillés de GPS) et **colis** |
| Entrée | Son de notification, le colis apparaît sous son bras |
| Attaque | Un tracé d'itinéraire zigzague jusqu'à l'adversaire ; le colis arrive et **tampon « LIVRÉ »** sur la carte adverse |
| Pouvoir lisible | Mise ≥ 4 : chrono « 10:00 » qui s'affiche, tampon « EXPRESS » au lieu de « LIVRÉ » |
| K.-O. | Plan de Paris vu du dessus, son trajet s'illumine en jaune d'un bout à l'autre ; « Livré en 9:58 » |
| Son | Notification, pas de course, tampon sec |
| À éviter | Feu, roues, moto (Rox) ; éclair doré et rémanences (HYE) |
| Effets réduits | Image fixe : tampon « LIVRÉ » |
| Répliques | Entrée « Colis pour toi. » / *Package for you.* · Attaque « Express ! » · Victoire « Livré. Signe ici. » / *Delivered. Sign here.* · Défaite « Adresse introuvable… » / *Address not found…* |

## 6. VYE GOLD — « Échec et Volt » · Légendaire · 4★
**Carte :** Puissance 5/6/6/7, Dégâts 2/2/3/3. *Gambit doré* : défaite de manche → +1 Flux (+3 au max).
**Illustration (identique aux 4 niveaux) :** joueur d'échecs, lunettes dorées, cavalier doré, ciel en damier, tour Eiffel.
**Récits :** joue sous le métro aérien · « il laisse tomber sa dame » · « il avait prévu la défaite trois coups plus tôt ».

| | Proposition |
|---|---|
| Motif propre | **Échiquier en perspective** au sol et **cavalier doré** |
| Entrée | Le damier se déploie sous les deux cartes ; il pose le cavalier |
| Attaque | Le cavalier fait **un saut en L** électrifié vers la carte adverse ; « ÉCHEC » s'inscrit |
| Pouvoir lisible | Quand il perd une manche : une pièce sacrifiée tombe, et le Flux gagné (+1/+3) remonte vers lui — **le gambit** se voit |
| K.-O. | Plan large de l'échiquier : toutes les pièces adverses tombent en domino ; « ÉCHEC ET VOLT » |
| Progression | Sans nouvelles illustrations : ajouter une pièce de plus sur l'échiquier à chaque niveau (pion, cavalier, tour, dame) |
| À éviter | Éclair doré et lunettes en gros plan (geste de HYE) |
| Son | Pièce posée sur bois, horloge d'échecs, accord grave doré |
| Effets réduits | Image fixe : cavalier sur la case |
| Répliques | Entrée « Les blancs commencent. » / *White moves first.* · Attaque « Échec. » / *Check.* · Victoire « Trois coups d'avance. » / *Three moves ahead.* · Défaite « Sacrifice calculé. » / *Calculated sacrifice.* |

---

## 7. Intégration (étape 4, réalisée)
- Fichiers dédiés `jeu/clans/volt.js` et `volt.css`, enregistrés dans `ANIM14` et `PERSO14` sans modifier les dix personnages existants.
- Démonstrations PC 16:9 et mobile 9:16 avec son ; rapport comparatif des performances (avant / après).
- Tests : les six ajoutés au banc Playwright (signature, K.-O., sans erreur) ; 10 000 duels identiques à la référence (les règles ne changent pas).

## 8. Décisions du créateur (prises : les six validées, répliques gardées, intensité inversée de Sona, progression par effets pour VYE GOLD)
1. Valider, modifier ou refuser chacune des six signatures.
2. VYE GOLD : progression par effets (proposée) ou nouvelles illustrations plus tard ?
3. Sona : accepter l'**intensité inversée** (plus forte à petite mise), seule exception à la règle commune ?
4. Répliques : les garder, les réécrire, ou en confier l'écriture à une autre IA ?

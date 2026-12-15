# BITUME — Progression, évolution et économie (V15, proposition)

> **Statut : PROPOSITION. Aucun barème ni tarif n'est retenu** tant que le créateur ne l'a pas validé.
> Documentation et simulation indépendantes : aucun changement du moteur, des sauvegardes, de Supabase ou du SEO.
> Référence moteur : V14b.1, commit `47441ab`. Volet artistique : `docs/EVOLUTIONS_ARTISTIQUES.md`.

## Principe directeur

**« Dans BITUME, chaque duel doit laisser une trace, chaque carte doit avoir une histoire et chaque progression doit avoir de la valeur. »**

Objectif fixé par le créateur et ChatGPT : la **première évolution après 3 à 5 duels**, puis des évolutions supérieures qui demandent progressivement plus d'investissement.

Une **évolution** combine :
- un nouveau niveau d'étoiles ;
- une nouvelle illustration ;
- une étape narrative ;
- selon le personnage, un changement de statistiques ou un pouvoir débloqué.

Les niveaux maximaux actuels de chaque personnage sont respectés : 2★ à 4★. Le 5★ évolutif reste une hypothèse future. Les Mythiques restent fixes à 5★.

---

## A. État actuel du moteur (vérifié dans `jeu/jeu.js` au commit `47441ab`)

| Élément | Code | Valeur actuelle |
|---|---|---|
| Seuils d'XP **cumulés** | `XP_REQ` | `[0, 40, 100, 180]` : soit +40, +60 puis +80 XP par palier |
| Niveau d'une carte | `cardLvl()` | Plus haut seuil atteint, plafonné à `maxLvl` (nombre de valeurs de Puissance de la carte : 2 à 4). Mythiques fixes à 5. |
| Pouvoir | `resolveAbilityForLevel()` | Aucun pouvoir au 1★. Éveil au 2★ à la valeur `vBase`, plein effet `v` au niveau max. |
| Entraînement payant | `TRAIN_COSTS` + action `train` | **30 / 60 / 100 B**, prix fixe. L'XP saute au seuil suivant. Refusé si le plafond de 25★ de l'équipe serait dépassé. |
| XP d'une carte par duel | `xpGain` dans `finish()` | Victoire +25, nul +15, défaite +10, pour **chaque carte tirée** (`S.me.hand`), jouée ou non. Rien en Draft, rien pour les Mythiques, rien au Labo. |
| Stockage | `save.xp` | Une valeur **par personnage** (`save.xp[id]`), pas par exemplaire. |
| Deck de départ | `START_OWNED`, `DEFAULT_XP` | HYE, Naya, Rox, Râjah, Sylla, Miro, Knox, Zéna. HYE à 0 XP (1★), les 7 autres à 40 XP (2★). 60 B au départ. |
| Tirage | `start()` | 4 cartes tirées au hasard dans l'équipe de 4 à 8 cartes, 4 manches au plus, 12 PV. Le duel s'arrête au K.-O. |
| Adversaire du duel Rapide | `start()` | 4 cartes au hasard, au **niveau moyen de ma main**. |
| Évolutions successives | `S.lastXp`, `queue`, `showNext()` | Une présentation `#evo` par carte qui monte, à la suite. |
| Bitumes par duel | `REWARD` | Victoire 30, nul 15, défaite 10. Hors ligue, `settle()` ne verse rien. |
| Ligue | `settle()` | Primes de rang uniques : 100 / 250 / 500 B, booster ★★★ au rang 3. |
| Boss solo | `S.mode.reward` | 80 à 160 B, la première victoire seulement. |
| Conquête | `conquer10()` | +150 B la première fois qu'un quartier atteint 100 %. |
| Pass | `PASS_PTS`, `passReward()` | 100 / 60 / 40 points par duel, un palier tous les 200 points, 30 paliers. Les paliers « B » versent 30 + 5 × palier : **1 680 B au total**, une seule fois. |
| Missions | `quests()` | 6 missions uniques, de 0 à 300 B (dont « Faire évoluer HYE au maximum », 150 B). |
| Revente | `sell8()`, `resale()` | 60 % de la cote. **L'XP repart à zéro** : c'est voulu, pour qu'acheter puis revendre ne rapporte rien. |
| Marché | `m8()`, `gain()` | Offres générées avec un niveau tiré au hasard. Une carte achetée reçoit l'XP du seuil de son niveau. Un doublon devient des fragments. |
| **XP du joueur** | `settle()` : `v.xp` | Victoire +45, nul +25, défaite +15. Un niveau de joueur tous les 150 XP. **Ce compteur est distinct de l'XP des personnages.** |
| Statistiques par carte | `save.v11.stats[id]` | Duels, victoires, K.-O. : utilisables pour des missions rétroactives. |

---

## B. Principes de progression proposés

Chaque principe est suivi de son écart avec le moteur actuel.

| Principe | Écart avec la V14b.1 |
|---|---|
| Chaque **exemplaire** a son niveau et son XP, individuels et permanents. | `save.xp` est indexé par personnage et les doublons deviennent des fragments. Il faut changer le modèle de sauvegarde (voir F). |
| Une carte gagne de l'XP même après une défaite. | Déjà vrai (+10). |
| La performance individuelle influence la progression. | Nouveau : aujourd'hui toutes les cartes tirées gagnent la même XP. |
| L'évolution naturelle est gratuite et automatique après le duel. | Déjà vrai. |
| Plusieurs personnages peuvent évoluer après un même combat. | Déjà vrai (`queue`). |
| Les présentations se passent une par une ou toutes ensemble, et restent consultables depuis l'Album. | Une par une seulement aujourd'hui. Le bouton « Tout passer » et l'historique dans l'Album sont à faire. |
| L'évolution accélérée coûte des Bitumes, avec **confirmation avant paiement**. | Aujourd'hui, `train` paie sans confirmation. |
| L'XP acquise **réduit proportionnellement** le prix restant. | Nouveau : le prix est fixe aujourd'hui. |
| Les exemplaires **gardent leur niveau et leur XP à la revente**. | **Contraire au moteur actuel**, qui remet l'XP à zéro exprès. Il faut d'abord étudier le risque d'arbitrage (voir E). |
| Les missions permanentes comptent les performances passées quand les données existent. | `save.v11.stats` contient déjà duels, victoires et K.-O. par carte. |

---

## C. Barème expérimental d'XP des personnages

| Situation | XP du personnage |
|---|---:|
| Hors équipe | 0 |
| Dans l'équipe mais non tirée | 0 |
| Tirée mais non jouée (duel écourté par K.-O.) | +1 |
| Manche perdue | +5 |
| Manche gagnée | +15 |
| K.-O. réalisé | +5 de plus |
| Victoire du duel | +5 par carte jouée |

L'XP du joueur reste comptée à part, sans changement (`v.xp`).

Exemple : une carte jouée qui gagne sa manche, porte le K.-O. et dont l'équipe gagne le duel reçoit 15 + 5 + 5 = 25 XP. La même carte, si sa manche est perdue dans un duel perdu, reçoit 5 XP. Ce calcul est vérifié par un auto-test dans le script.

### Seuils comparés

Les chiffres des scénarios sont des **XP supplémentaires par palier**. Le moteur, lui, utilise des **seuils cumulés**.

| Scénario | 1★→2★ | 2★→3★ | 3★→4★ | 4★→5★ | Seuils cumulés | Gains d'XP |
|---|---:|---:|---:|---:|---|---|
| Actuel | 40 | 60 | 80 | — | 0 / 40 / 100 / 180 | Actuels (+25 / +15 / +10 par carte tirée) |
| Rapide | 50 | 100 | 200 | 400 | 0 / 50 / 150 / 350 / 750 | Barème C |
| Intermédiaire | 75 | 150 | 300 | 600 | 0 / 75 / 225 / 525 / 1 125 | Barème C |
| Exigeant | 100 | 250 | 500 | 1 000 | 0 / 100 / 350 / 850 / 1 850 | Barème C |
| Hybride | 40 | 100 | 250 | 600 | 0 / 40 / 140 / 390 / 990 | Barème C |
| Hybride + initiation | 40 | 100 | 250 | 600 | 0 / 40 / 140 / 390 / 990 | Gains actuels pendant les **10 premiers duels**, puis barème C |

La durée de l'initiation (10 duels) est une hypothèse de travail : la directive ne la fixe pas.

---

## D. Évolution accélérée

**Formule proposée :** prix restant = coût maximal × (1 − XP acquise dans le palier ÷ XP nécessaire au palier), arrondi à l'unité supérieure.

| Évolution | Actuels (prix fixe) | Hybride (prix maximal) | Initiaux (prix maximal) |
|---|---:|---:|---:|
| 1★ → 2★ | 30 B | 100 B | 500 B |
| 2★ → 3★ | 60 B | 350 B | 1 500 B |
| 3★ → 4★ | 100 B | 1 000 B | 4 000 B |
| 4★ → 5★ | — | 3 000 B | 10 000 B |

Exemple hybride : HYE a 28 XP sur les 40 du palier 1★ → 2★, donc il reste 100 × (1 − 28/40) = 30 B à payer.

Les résultats de simulation sont dans la section 3 (tableau T5). **Aucun tarif définitif avant validation.**

---

## E. Marché communautaire (à concevoir)

Fonctions prévues :
- **prix libre** fixé par le vendeur, avec une **estimation indicative** (la cote `cote()` du moteur peut servir de base) ;
- **plusieurs offres** pour un même personnage, avec le vendeur et le **niveau réel** de l'exemplaire affichés ;
- **filtres** : prix, évolution, rareté, clan, édition, possession ;
- **conservation des doublons**, alors qu'aujourd'hui un doublon devient des fragments ;
- une évolution **inférieure** peut être plus recherchée qu'une évolution supérieure, par exemple pour son illustration ou pour le plafond de 25★ : le prix libre doit le permettre.

Risques à étudier avant toute mise en ligne :

1. **Profit automatique entre évolution payée et revente.** Avec les prix actuels, faire évoluer une Légendaire du 1★ au 2★ coûte 30 B et augmente sa revente au moteur d'environ 31 B : le bilan est nul ou légèrement positif. Aujourd'hui, la remise à zéro de l'XP à la revente neutralise ce risque. Si le niveau est conservé à la revente, ce garde-fou disparaît. Avec la grille hybride (100 / 350 / 1 000 B), l'évolution payée rapporte au plus +31 B à la revente : **aucun profit**. Sur un marché à prix libre, le risque devient : acheter bas, faire évoluer à prix réduit grâce à l'XP déjà acquise, revendre plus haut. Il faut une commission de vente ou un délai de revente.
2. **Inflation.** Un joueur moyen gagne environ **20 B par duel** sans le Pass, et **37 B par duel** sur ses 100 premiers duels avec le Pass (1 680 B de paliers). Avec les prix actuels, ce revenu rend l'évolution payée quasi gratuite (voir T5).
3. **Comptes multiples et transferts de Bitumes** par des ventes à prix extrêmes : fixer un plafond et un plancher relatifs à l'estimation.
4. **Supabase** : un marché entre joueurs exige des transactions côté serveur. Hors du périmètre de ce document, aucune modification n'est faite.

---

## F. Migration (garantie de non-perte)

**Règle :** aucun joueur ne perd une carte, un niveau, des Bitumes, de l'XP ni une mission acquise à cause d'un changement de barème.

Conversion proposée, carte par carte, au premier chargement après la mise à jour :
1. Lire l'ancien niveau L avec les anciens seuils (`cardLvl` actuel).
2. Lire la part du palier déjà faite : f = (XP − ancien seuil L) ÷ (ancien seuil L+1 − ancien seuil L), ou 0 au niveau max.
3. Nouvelle XP = nouveau seuil L + f × (nouveau seuil L+1 − nouveau seuil L). Le niveau ne baisse jamais.
4. Conserver l'ancienne valeur dans un champ de secours (par exemple `xpV14`) pour pouvoir revenir en arrière.
5. Passage aux exemplaires : chaque personnage possédé devient un exemplaire avec cette XP. Les fragments déjà obtenus restent acquis.

Exemples de conversion vers l'hybride (seuils 0 / 40 / 140 / 390) :

| Ancienne XP | Ancien niveau | Part du palier | Nouvelle XP | Nouveau niveau |
|---:|---|---:|---:|---|
| 0 (HYE neuf) | 1★ | 0 % | 0 | 1★ |
| 40 | 2★ | 0 % | 40 | 2★ |
| 70 | 2★ | 50 % | 90 | 2★ |
| 120 | 3★ | 25 % | 202,5 → 203 | 3★ |
| 180 et plus | 4★ (max) | — | 390 | 4★ |

Points à valider :
- les invités : la sauvegarde de session `bitume-v12-guest:` suit la même conversion ;
- les comptes Supabase : la conversion se fait dans le navigateur, sans changer le schéma, tant que la structure `save` reste compatible ;
- la mission « Faire évoluer HYE au maximum » reste acquise.

---

## 3. Simulation indépendante

### Méthode

- **Script** : `progression-v15.cjs`, hors du dépôt. Il charge le vrai `jeu/jeu.js` du commit `47441ab` en lecture seule, comme `bitume-balance-sim`. Graine 15, 10 000 parcours par combinaison, horizon de 400 duels.
- **Duels réels** : 40 000 duels du vrai moteur par profil et taille d'équipe (résolution `resolve`, IA `aiPick`, Flux, poison, soin, K.-O.).
  - Pour chaque duel, on note les cartes tirées, la carte jouée à chaque manche, la manche gagnée ou perdue, le K.-O. et le résultat.
  - Chaque parcours tire ensuite ses duels dans cette banque.
- **Adversaire** : celui du duel Rapide du moteur, avec 4 cartes au hasard au niveau moyen de ma main.
- **Profils** :
  - débutant : il choisit carte et Flux au hasard, contre l'IA ;
  - moyen : IA contre IA ;
  - expérimenté : IA contre un adversaire qui joue au hasard.
- **Équipes** : 4 cartes (HYE, Naya, Rox, Râjah), 6 (avec Sylla et Miro), 8 (tout le deck de départ). Niveaux de départ réels : HYE 1★, les autres 2★.
- **Première évolution** :
  - « de l'équipe » : n'importe quelle carte qui gagne un niveau naturellement ;
  - « d'un personnage précis » : Rox, de 2★ à 3★.

Résultats réels des duels de la banque (8 cartes) :

| Profil, 8 cartes | Victoires | Nuls | Défaites | Duels écourtés par K.-O. | Cartes tirées non jouées (moy. par duel) |
|---|---:|---:|---:|---:|---:|
| Débutant | 32 % | 10 % | 58 % | 4 % | 0,04 |
| Moyen | 47 % | 10 % | 42 % | 6 % | 0,10 |
| Expérimenté | 63 % | 10 % | 27 % | 6 % | 0,10 |

### T1 — Première évolution naturelle, joueur moyen, 8 cartes

Les pourcentages donnent la probabilité d'avoir vu au moins une évolution dans l'équipe au bout de 3, 5 ou 10 duels. Médiane et 90e centile sont en nombre de duels.

| Scénario | après 3 duels | après 5 | après 10 | médiane | 90e centile | 1re évolution de Rox (médiane / 90e) | au moins une double évolution en 20 duels |
|---|---:|---:|---:|---:|---:|---:|---:|
| Actuel | 46 % | 92 % | 100 % | 4 | 5 | 7 / 12 | 99 % |
| Rapide | 2 % | 15 % | 83 % | 8 | 11 | 16 / 23 | 71 % |
| Intermédiaire | 0 % | 1 % | 29 % | 13 | 17 | 23 / 32 | 18 % |
| Exigeant | 0 % | 0 % | 6 % | 17 | 24 | 39 / 49 | 0 % |
| Hybride | 9 % | 32 % | 91 % | 7 | 10 | 16 / 23 | 70 % |
| **Hybride + initiation** | **22 %** | **58 %** | **100 %** | **5** | **8** | **12 / 20** | **86 %** |

Ces chiffres recoupent l'estimation préliminaire de ChatGPT : 4, 8, 13 et 17 duels de médiane pour Actuel, Rapide, Intermédiaire et Exigeant. Ici on obtient 4, 8, 13 et 17.

**La première évolution de l'équipe est presque toujours celle de HYE**, la seule carte qui part de 1★ avec un palier court de 40 XP. Avec 8 cartes, HYE n'est tiré qu'un duel sur deux, ce qui freine cette première évolution.

### T2 — Tous profils et tailles d'équipe

Chaque case donne : probabilité d'une évolution dans les 5 premiers duels · médiane / 90e centile.

| Scénario | Profil | 4 cartes | 6 cartes | 8 cartes |
|---|---|---|---|---|
| Actuel | Débutant | 100 % · 3 / 4 | 94 % · 4 / 5 | 77 % · 4 / 6 |
| Actuel | Moyen | 100 % · 3 / 3 | 99 % · 3 / 5 | 92 % · 4 / 5 |
| Actuel | Expérimenté | 100 % · 2 / 3 | 100 % · 3 / 4 | 98 % · 3 / 4 |
| Rapide | Débutant | 88 % · 4 / 6 | 31 % · 7 / 9 | 13 % · 9 / 12 |
| Rapide | Moyen | 74 % · 5 / 6 | 35 % · 6 / 9 | 15 % · 8 / 11 |
| Rapide | Expérimenté | 76 % · 5 / 6 | 42 % · 6 / 8 | 21 % · 7 / 10 |
| Intermédiaire | Débutant | 22 % · 6 / 8 | 3 % · 10 / 14 | 1 % · 13 / 18 |
| Intermédiaire | Moyen | 16 % · 7 / 9 | 4 % · 9 / 13 | 1 % · 13 / 17 |
| Intermédiaire | Expérimenté | 18 % · 7 / 9 | 7 % · 9 / 12 | 2 % · 11 / 15 |
| Exigeant | Débutant | 0 % · 8 / 10 | 0 % · 13 / 18 | 0 % · 18 / 25 |
| Exigeant | Moyen | 0 % · 9 / 12 | 0 % · 13 / 18 | 0 % · 17 / 24 |
| Exigeant | Expérimenté | 1 % · 9 / 12 | 0 % · 12 / 17 | 0 % · 15 / 22 |
| Hybride | Débutant | 97 % · 3 / 5 | 54 % · 5 / 8 | 27 % · 7 / 11 |
| Hybride | Moyen | 90 % · 4 / 6 | 55 % · 5 / 8 | 32 % · 7 / 10 |
| Hybride | Expérimenté | 90 % · 4 / 6 | 63 % · 5 / 7 | 40 % · 6 / 9 |
| Hybride + initiation | Débutant | 100 % · 3 / 4 | 75 % · 4 / 7 | 45 % · 6 / 9 |
| Hybride + initiation | Moyen | 100 % · 3 / 3 | 85 % · 4 / 6 | 58 % · 5 / 8 |
| Hybride + initiation | Expérimenté | 100 % · 2 / 3 | 93 % · 3 / 5 | 72 % · 4 / 7 |

Avec le barème C et 4 cartes, le débutant progresse parfois plus vite que le joueur moyen. Raison : les duels du joueur moyen finissent plus souvent par un K.-O. avant la 4e manche, et une carte tirée mais non jouée ne reçoit que +1.

### T3 — Temps nécessaire pour chaque palier, joueur moyen, 8 cartes (médiane / 90e centile, en duels)

| Palier | Actuel | Rapide | Intermédiaire | Exigeant | Hybride | Hybride + initiation |
|---|---:|---:|---:|---:|---:|---:|
| HYE 2★ | 5 / 9 | 9 / 14 | 13 / 19 | 17 / 24 | 7 / 12 | 5 / 9 |
| HYE 3★ (max) | 12 / 18 | 25 / 34 | 38 / 48 | 59 / 72 | 24 / 32 | 19 / 28 |
| Rox 3★ (max) | 7 / 12 | 16 / 23 | 23 / 32 | 39 / 49 | 16 / 23 | 12 / 20 |
| Râjah 3★ | 7 / 11 | 16 / 23 | 23 / 32 | 39 / 49 | 16 / 23 | 11 / 19 |
| Râjah 4★ (max) | 15 / 22 | 46 / 58 | 69 / 84 | 115 / 133 | 54 / 67 | 50 / 63 |
| Knox 4★ (max) | 16 / 23 | 50 / 62 | 74 / 88 | 124 / 141 | 58 / 71 | 54 / 67 |
| Équipe entière au max | 19 / 25 | 53 / 64 | 78 / 91 | 128 / 144 | 62 / 73 | 57 / 69 |

**Personnage favori.** Ces temps valent pour une équipe de 8 cartes tirées au hasard. Un joueur qui ne garde que 4 cartes autour de son favori le fait progresser environ deux fois plus vite : son favori est tiré à chaque duel au lieu d'un sur deux (voir T2, colonne 4 cartes).

**Doubles évolutions.** Probabilité d'en voir au moins une dans les 20 premiers duels : 99 % pour l'actuel, 70 % pour l'hybride, 86 % pour hybride + initiation, 0 % pour l'exigeant.

### T5 — Économie : 100 duels, joueur moyen, 8 cartes, seuils hybrides et barème C

Revenus réels du moteur : `REWARD` et paliers « B » du Pass, plus 60 B de départ. Cela fait **environ 3 740 B en 100 duels**, dont 1 680 B du Pass. Les primes de ligue, de boss, de conquête et de missions ne sont pas comptées.

| Tarifs | Comportement | Dépensé en 100 duels | Achats | Prix moyen d'un achat | Solde restant | HYE au max (médiane, en duels) | Équipe au max (médiane, en duels) |
|---|---|---:|---:|---:|---:|---:|---:|
| Actuels 30/60/100 (prix fixe) | N'achète jamais | 0 B | 0 | — | 3 738 B | 24 | 62 |
| Actuels 30/60/100 (prix fixe) | Impatient (HYE dès que possible) | 90 B | 2 | 45 B | 3 651 B | 2 | 61 |
| Actuels 30/60/100 (prix fixe) | Patient (HYE à 75 % du palier) | 81 B | 1,7 | 47 B | 3 658 B | 19 | 61 |
| Actuels 30/60/100 (prix fixe) | Collectionneur (la moins chère, toujours) | 665 B | 10,2 | 65 B | 3 074 B | 2 | **21** |
| Hybride 100/350/1 000/3 000 | N'achète jamais | 0 B | 0 | — | 3 740 B | 24 | 62 |
| Hybride 100/350/1 000/3 000 | Impatient | 278 B | 2 | 139 B | 3 461 B | 9 | 62 |
| Hybride 100/350/1 000/3 000 | Patient | 83 B | 1,7 | 49 B | 3 656 B | 19 | 62 |
| Hybride 100/350/1 000/3 000 | Collectionneur | 1 382 B | 10,5 | 132 B | 2 358 B | 16 | **42** |
| Initiaux 500/1 500/4 000/10 000 | N'achète jamais | 0 B | 0 | — | 3 740 B | 24 | 61 |
| Initiaux 500/1 500/4 000/10 000 | Impatient | 457 B | 1,8 | 254 B | 3 281 B | 18 | 62 |
| Initiaux 500/1 500/4 000/10 000 | Patient | 348 B | 1,7 | 205 B | 3 391 B | 19 | 61 |
| Initiaux 500/1 500/4 000/10 000 | Collectionneur | 1 868 B | 7,3 | 256 B | 1 870 B | 21 | **55** |

Lecture :
- **Prix actuels** : ils sont si bas face aux revenus que l'évolution payée remplace la progression. Un collectionneur met toute l'équipe au max en 21 duels au lieu de 62.
- **Prix hybrides** : l'achat raccourcit nettement le chemin (42 duels au lieu de 62) sans le supprimer, et coûte environ un tiers des revenus.
- **Prix initiaux** : l'accélération ne fait gagner que quelques duels pour un prix élevé. Un joueur rationnel attendra plutôt.
- **Prix dégressifs** : un joueur patient ne paie presque rien, autour de 49 B par achat. C'est voulu par la formule, mais l'évolution payée devient alors une simple commodité.

### Limites

1. **Banque de duels à niveau fixe.**
   - Les duels sont joués aux niveaux de départ. Les montées de niveau ne changent pas les victoires suivantes.
   - Justification : l'adversaire Rapide du moteur suit le niveau moyen de ma main, donc l'écart reste faible.
   - En ligue, l'adversaire dépend de l'Elo : l'effet n'est pas mesuré.
2. **Profils approximatifs.** Ils sont modélisés par l'IA ou le hasard, pas par de vrais joueurs (32 %, 47 % et 63 % de victoires).
3. **Tirage uniforme.** Un joueur réel favorise ses cartes en composant son équipe. L'effet est seulement approché par la colonne 4 cartes.
4. **Revenus partiels.** Le Pass est compté une seule fois ; ligue, boss, conquête, missions, boosters et fragments sont exclus.
5. **Durée de l'initiation** fixée à 10 duels par hypothèse.
6. **Pas de temps en minutes.** Aucune mesure de la durée réelle d'un duel n'a été faite.
7. **4★→5★ non simulé**, faute de personnage à 5★ évolutif.

### Recommandation (proposition, décision du créateur)

**Scénario recommandé : hybride + initiation.** C'est le seul scénario nouveau qui atteint l'objectif « première évolution en 3 à 5 duels » à la médiane pour le joueur moyen à 8 cartes : médiane 5, 90e centile 8, 100 % en 10 duels. Les paliers supérieurs restent de vrais objectifs : environ 19 duels pour HYE au max, 50 pour un 4★, 57 pour toute l'équipe. L'actuel, lui, monte toute l'équipe au max en 19 duels.

Les scénarios intermédiaire et exigeant **ratent l'objectif d'accueil** : 1 % et 0 % de chances d'une évolution dans les 5 premiers duels. Ils ne conviennent qu'aux paliers élevés.

**Leviers à tester avant décision**, pour fiabiliser les 3 à 5 duels (le 90e centile est aujourd'hui à 8) :
- garantir HYE dans la main pendant les 3 premiers duels, comme un tutoriel ;
- ou appliquer l'initiation par carte (jusqu'à sa première évolution) plutôt que par compte.

**Tarifs :** la grille hybride 100 / 350 / 1 000 / 3 000 B avec le prix dégressif est la seule des trois qui garde à la fois la valeur de l'évolution naturelle et l'intérêt de l'achat. **Ne pas** conserver la revente avec niveau sans commission ou délai (risque E-1).

**Prochaine étape suggérée :** une simulation complémentaire de ces deux leviers et d'une commission de marché, toujours hors moteur.

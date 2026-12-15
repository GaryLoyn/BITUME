# BITUME — Mémoire des personnages (document de conception)

> **Statut : proposition.** Rien de ce document n'est implémenté sauf ce qui est marqué « existe ». Le créateur de BITUME décide ; aucune IA ne rend une proposition officielle.
>
> Principe directeur proposé : **« Chaque duel laisse une trace. Chaque carte raconte une histoire. Chaque joueur écrit sa légende. »**

## 0. Ce qui existe déjà dans le moteur (V14b.1)

| Élément | Où | Ce qu'il retient |
|---|---|---|
| Statistiques par personnage | `save.v11.stats[id]` = `{games, wins, ko}` | Parties jouées, victoires, K.-O. portés — **par personnage, pas par exemplaire**, incrémentés à chaque fin de duel (hors Labo) |
| XP et niveau | `save.xp[id]` | XP **par personnage** ; une revente (`sell8`) remet l'XP à 0, volontairement |
| Éditions | `save.collector75.variants` = `[{id, type, serial?}]` | GOLD, HOLO, ALT et CR ; seule l'édition CR de HYE porte un numéro (`CR-001`) |
| Album | onglet Album (`album75`) | Compteurs de collection par clan, rareté et finition ; formes et récits par niveau |
| Doublons | `gain()` | Un doublon devient des fragments : **il n'existe pas aujourd'hui deux exemplaires distincts d'un même personnage** |

Conséquence : toute la mémoire « par exemplaire » ci-dessous suppose d'abord un **identifiant d'exemplaire** dans la sauvegarde (même prérequis que l'XP par exemplaire de `EVOLUTION_ECONOMIE.md`, section B). C'est un changement de modèle de sauvegarde à décider plus tard, avec une migration qui ne fait rien perdre.

## 1. Deux natures d'informations

| | Statistiques cumulatives | Souvenirs marquants |
|---|---|---|
| Nature | Compteurs qui augmentent | Événements datés, uniques |
| Exemples | Duels, victoires, K.-O., séries, XP | Obtention, première victoire, premier K.-O., chaque évolution, double évolution, maîtrise atteinte, record battu |
| Affichage | Tableau chiffré | Frise / chronique avec date et adversaire (pseudo masqué par défaut) |
| Volume | Fixe (quelques nombres) | Borné (voir § 5) |

## 2. La fiche d'un exemplaire (maquette, données fictives)

```
⚡ HYE — Mon premier exemplaire                  (exemple fictif)
───────────────────────────────────────────────
Obtenu le         15 décembre 2026
Duels             1 847      Victoires   1 203      K.-O.   426
Évolutions        3          Maîtrise    💎 Diamant
Meilleure série   27 victoires
Distinction       Premier personnage obtenu
Souvenirs         ▸ 1re victoire · ▸ 1er K.-O. · ▸ Double évolution (duel 12)
```

### Souvenirs proposés

| Souvenir | Déclencheur | Une seule fois ? |
|---|---|---|
| Obtention | Exemplaire reçu (départ, booster, marché, récompense) | Oui |
| Première victoire | 1er duel gagné avec l'exemplaire joué | Oui |
| Premier K.-O. | 1er coup final porté | Oui |
| Évolution N | Passage de niveau (naturel ou accéléré, précisé) | Une par niveau |
| Double évolution | Deux niveaux franchis dans le même duel, ou deux cartes qui évoluent ensemble | Oui par exemplaire |
| Victoire après défaite | Évolution obtenue lors d'un duel perdu | Oui |
| Maîtrise | Duels disputés **et** victoires (barème provisoire, § 6.1) | Une par palier |
| Record | Meilleure série de victoires, plus gros dégâts | Remplacé quand battu |

### Archives narratives
Chaque évolution débloque déjà une forme et un récit (`forms`/`tales`). La fiche relie le souvenir daté au récit : « Le 3 janvier, HYE a changé de lunettes. » Aucun texte confidentiel du lore n'est nécessaire : seuls les récits déjà publics sont repris.

## 3. Vente d'un exemplaire : ce qui part, ce qui reste

| Information | Après la vente |
|---|---|
| Niveau d'évolution | Transféré avec l'exemplaire |
| XP de l'exemplaire | Transférée |
| Édition (Holo, Gold, Collector, ALT, CR) | Transférée |
| Numéro de série | Transféré |
| Victoires, K.-O., séries obtenues par le vendeur | **Conservées par le vendeur** (Archives personnelles) |
| Premier K.-O., première victoire du vendeur | **Conservés par le vendeur** |
| Maîtrise personnelle | **Conservée par le vendeur** |
| Notes personnelles | Strictement privées, jamais transmises |
| Prix d'achat payé | Privé |
| Identité des anciens propriétaires | Non transmise dans l'album de l'acheteur |

- L'acheteur **commence sa propre histoire** : compteurs à zéro pour lui, premier souvenir « Obtention (marché) ».
- Le vendeur garde dans ses **Archives** une fiche figée : « HYE #… — vendue le … », avec tous ses souvenirs. *Tu peux vendre ta première HYE sans perdre les souvenirs construits avec elle.*
- Historique visible par l'acheteur : **oui, très limité** aux caractéristiques propres de l'exemplaire (voir § 6.3). Aucun historique personnel identifiable.
- Rappel de cohérence : aujourd'hui `sell8` remet l'XP à 0 pour empêcher d'acheter, faire évoluer et revendre avec profit. Transférer le niveau demande la commission ou le délai étudiés dans `EVOLUTION_ECONOMIE.md` (section E).

## 4. Confidentialité de la mémoire

- Fiches, souvenirs et archives sont **privés par défaut**.
- Partage **volontaire** carte par carte (option « Partager les souvenirs de mes personnages », voir `CONFIDENTIALITE_RGPD.md`).
- Les adversaires apparaissant dans un souvenir sont affichés **sans pseudo** tant que leur profil n'est pas public.
- La suppression du compte efface aussi les Archives (voir les règles de conservation).

## 5. Contraintes techniques à étudier (sans rien changer maintenant)

- **Taille de sauvegarde** : l'état complet est aujourd'hui un seul document JSON (`player_saves.state`). Les souvenirs doivent être bornés (ex. 20 par exemplaire, les cumulatifs restant des compteurs) ou stockés à part.
- **Antitriche** : en ligne, les souvenirs et compteurs sont écrits par le client. Pour qu'une maîtrise ou une série « compte » face aux autres joueurs, il faudra une validation côté serveur.
- **Migration** : les `v11.stats` actuels deviennent les compteurs du premier exemplaire de chaque personnage ; la date d'obtention inconnue s'affiche « avant V15 ».
- **Invité** : une partie invitée vit dans l'onglet ; sa mémoire disparaît avec elle, sauf import dans un compte (déjà prévu pour la sauvegarde).

## 6. Orientations retenues (complément V15, en attente de validation finale du créateur)

Les quatre questions ouvertes de la première version ont reçu une orientation. Elles restent des **propositions** jusqu'à la validation du créateur ; rien n'est implémenté.

### 6.1 Maîtrise personnelle : duels disputés **et** victoires

| Maîtrise | Duels disputés | Victoires |
|---|---:|---:|
| 🥉 Bronze | 20 | 5 |
| 🥈 Argent | 75 | 25 |
| 🥇 Or | 200 | 75 |
| 💎 Diamant | 500 | 200 |
| 👑 Légende | 1 000 | 400 |

- **Barème provisoire, à simuler** avant décision (avec le simulateur V15 : temps médian pour atteindre chaque palier selon les profils de joueur).
- Les deux seuils doivent être atteints. « Disputé » = l'exemplaire a été **joué** dans au moins une manche du duel (pas seulement tiré dans la main).
- La maîtrise est **personnelle** : elle n'apporte **aucun avantage statistique en combat**, et elle reste au joueur après une vente.
- Point d'attention : le nom « Légende » existe déjà comme rang de ligue (« Légende du Bitume », 2 000 Elo). Il faudra distinguer visuellement les deux, ou renommer l'un d'eux.

### 6.2 Laboratoire et Réalisateur exclus

Le Labo et le mode Réalisateur restent des **espaces d'expérimentation sans conséquence** : aucune statistique officielle, aucun souvenir, aucune progression de maîtrise. C'est déjà le cas pour les statistiques actuelles (`finish()` n'écrit rien en Labo).

### 6.3 Vente : le vendeur garde ses souvenirs, l'exemplaire ne transmet que ses caractéristiques

- Le vendeur conserve **tous** ses souvenirs, compteurs et maîtrises dans sa **Mémoire** (fiche figée « vendue le … »).
- L'acheteur voit seulement les **caractéristiques propres de l'exemplaire** :

| Visible par l'acheteur | Toujours privé |
|---|---|
| Année de création de l'exemplaire | Souvenirs personnels |
| Numéro de série | Anciens pseudonymes et nombre de propriétaires |
| Évolutions atteintes (niveau) | Transactions et prix |
| Édition d'origine (Classique, Holo, Gold, Collector…) | Maîtrises des anciens propriétaires |

### 6.4 Trois noms, trois fonctions

| Appellation | Fonction |
|---|---|
| **Archives de Paris** | Histoire de l'univers et de la Grande Panne (narration) |
| **Mémoire** | Souvenirs personnels de chaque exemplaire |
| **Légende** | Proposition de distinction supérieure de maîtrise |

## 7. Identifiant unique par exemplaire et migration sans perte

### 7.1 Ce qu'il faut pouvoir représenter (exemple fictif)

| Caractéristique | HYE #000124 | HYE #008752 |
|---|---|---|
| Niveau | ⭐⭐⭐⭐ | ⭐ |
| Duels | 1 847 | 0 |
| Maîtrise personnelle | Diamant | Débutant |
| Édition | Classique | Holo |
| Origine | Première carte | Booster |
| Destination | À conserver | À vendre |

### 7.2 Proposition de modèle (à concevoir, rien n'est changé)

- Chaque exemplaire porte un **identifiant unique et définitif** (`uid`), attribué une seule fois et jamais réutilisé, même après vente ou suppression.
- Pour les comptes en ligne, l'identifiant devra être **attribué côté serveur** (Supabase) afin d'être unique entre joueurs et utilisable par le futur marché ; une partie invitée utilise un identifiant local provisoire, remplacé à l'import dans un compte.
- Données **de l'exemplaire** (voyagent avec lui) : `uid`, personnage, niveau, XP, édition, numéro de série, date de création, origine.
- Données **du joueur sur cet exemplaire** (restent au joueur) : compteurs, souvenirs, maîtrise, notes.
- Fin de la conversion automatique des doublons en fragments, à décider avec l'économie V15 : garder la possibilité de **recycler volontairement** un exemplaire en fragments.

### 7.3 Migration (principes)

1. Chaque personnage possédé aujourd'hui devient **un exemplaire** avec un nouvel `uid`.
2. Il reprend exactement le niveau et l'XP actuels (`save.xp`), son édition portée (`collector75.equipped`) et ses éditions débloquées ; le numéro `CR-001` est conservé.
3. Les compteurs `v11.stats` deviennent les compteurs du joueur sur cet exemplaire ; l'origine s'affiche « avant V15 », la date d'obtention est inconnue.
4. Les fragments déjà accumulés restent intacts.
5. L'ancienne sauvegarde est copiée à l'identique dans un champ de secours avant conversion ; la migration est **rejouable sans effet en double**.
6. **Aucune progression ne baisse** : niveau, XP, pièces, fragments, éditions et statistiques sont vérifiés avant/après, sur les comptes de test d'abord.
7. Elle s'applique aussi aux parties invitées en cours et aux anciennes parties locales importées.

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
| Maîtrise | Seuils de duels joués (paliers à définir, ex. Bronze → Diamant) | Une par palier |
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
- Point à trancher : afficher à l'acheteur un **historique anonyme** (« 3 propriétaires précédents », niveau atteint) ? Proposition : seulement le nombre de propriétaires, sans pseudo ni date.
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

## 6. Questions ouvertes pour le créateur

1. Paliers de maîtrise : sur les duels joués, les victoires, ou les deux ?
2. Les souvenirs comptent-ils en Labo et en mode Réalisateur ? (Proposition : non, comme aujourd'hui pour les statistiques.)
3. Historique anonyme visible par l'acheteur : oui ou non ?
4. Nom de la section : « Archives », « Mémoire », « Légende » ?

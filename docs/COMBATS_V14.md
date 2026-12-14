# COMBATS V14 — animations et signatures

Statuts : voir [AGENTS.md](../AGENTS.md). La spécification V14a « Paris en guerre » est ✅ Validée par le créateur (14/12/2026). Tout ce qui suit est 🛠️ Implémenté et 🧪 Testé sur `develop` (V14a.2), **non publié**.

## Règles d'or (✅)

- Attaque normale < 1 s ; K.-O. de 2 à 4 s, passable d'un toucher ou d'une touche.
- Une seule bulle à la fois ; aucun effet ne masque les PV, le Flux ni les dégâts.
- Mises secrètes jusqu'à la révélation ; animations proportionnelles au Flux misé, après révélation.
- Réglages respectés : ×2, Son, Effets réduits, mouvement réduit du système.
- Règles et résultats inchangés (simulateur : même empreinte) ; objectif 60 images par seconde.
- Test TikTok des 3 secondes : on comprend qui attaque, ce qui se passe et le résultat.

## Les quatre personnages de référence

| Personnage | Entrée | Attaque | Victoire (K.-O.) | Défaite |
|---|---|---|---|---|
| **HYE** | Essaie de suivre. | Trop lent ! | J'étais déjà arrivé. | Bien joué… |
| **ROX** | En selle. | Plein gaz ! | Livraison terminée. | Même pas mal. |
| **RÂJAH** | Mon territoire. | Tremble ! | À genoux. | Grrrr… |
| **KAÏROS** | Contemple. | Éruption solaire. | Ainsi soit-il. | Intéressant. |

Répliques en anglais : dans `PERSO14` (`jeu/jeu.js`), testées dans les deux langues.

| Personnage | Signature d'attaque (0,8 s) | Son | K.-O. |
|---|---|---|---|
| **HYE** (Volt) | FLASH PARISIEN : reflet sur les lunettes, anneau de charge, trois images rémanentes, impact néon | crépitement électrique, souffle de vitesse, claquement sec | 2,4 s : silence, rémanences, Paris s'éteint, un éclair dessine la tour Eiffel, « J'étais déjà arrivé. » |
| **ROX** (Braise) | FIRE RUSH : phénix aux plumes incandescentes et langues de feu | moteur, retour de flamme, combustion | 2,4 s : phénix, « Livraison terminée. » |
| **RÂJAH** (Braise) | TIGER ROAR : trois griffures successives sur l'illustration adverse, jamais sur les chiffres | trois raclements puis rugissement | 2,4 s : écran rouge, griffes géantes, secousse 0,35 s |
| **KAÏROS** (Mythique Braise) | SOLAR ERUPTION : éclipse noire et dorée, cadran qui recule, l'adversaire passe en noir et blanc (le temps s'arrête) | aspiration, silence, déflagration grave | 3,2 s (Mythique) : éclipse, « Ainsi soit-il. » |

## Déroulé d'une attaque (×1)

0 s bulle → 0,15 s nom de l'attaque et trajectoire → ≈ 0,72 s signature et impact → dégâts. Avant le K.-O. : coup final figé avec flash et secousse, puis la scène du personnage avec son portrait.

## Autres éléments

- **Tension dynamique** : le décor s'assombrit et rougit sur les bords selon la manche et les PV restants (tous les duels).
- **Bandeau PV · Flux** permanent sous chaque carte pendant le combat.
- **Sons** synthétisés en direct (Web Audio), en couches avec réverbération ; muets si le Son est coupé ou les Effets réduits. 💡 Proposé : enregistrements sous licence libre (Pixabay, Mixkit) pour un rendu plus naturel, non téléchargés à ce jour.
- **Effets réduits** : aucune signature, aucun flash, aucune scène de K.-O. ; bulles fixes.

## Mode Réalisateur (outil de développement, jamais publié)

- Branches `feature/realisateur`, `fix/ralenti-mobile` (PR nº 1), `fix/realisateur-finitions` (PR nº 2). Ouverture : `jeu/?realisateur=1` ou Ctrl+Alt+R.
- Une prise = une vraie manche du Labo : mêmes règles, aucune récompense, aucune écriture de sauvegarde ni Supabase.
- Ralenti ×1 / ×0,5 / ×0,25 (animations **et** départs des sons), K.-O. forcé, K.-O. direct, répétition (Échap pour arrêter), cadre 9:16 réel avec bandes noires, interface masquée.

## Mesures

Voir [TESTS.md](TESTS.md) : durées aux trois vitesses, synchronisation son/image, cadre 9:16, fluidité.

## Suite

- V14b : un personnage emblématique par clan restant, avec réplique, signature, son et K.-O. — personnages à choisir avec le créateur.
- V14c : les 57 personnages.

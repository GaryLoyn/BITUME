# TESTS — vérifications et anomalies

Statuts : voir [AGENTS.md](../AGENTS.md). Chaque ligne dit **ce qui a été vérifié, comment, et ce qui ne l'a pas été**.

## Méthodes

| Méthode | Ce qu'elle prouve |
|---|---|
| Simulateur d'équilibrage (moteur réel, 3 000 à 10 000 duels, graine fixe) | Empreinte identique avant/après = règles inchangées |
| `console.assert` au chargement de `jeu.js` | Données, moteur, pouvoirs |
| Instantané de `localStorage` et `sessionStorage` avant/après | Le Labo et le Réalisateur n'écrivent rien |
| Interception de `fetch` | Aucune requête Supabase pendant un test |
| Chrome sans fenêtre (CDP), 1280×720 et 390×844 | Mesures de durées, de cadre et vidéos |
| Analyse des MP4 exportés (corrélation son/image à 30 i/s) | Synchronisation des vidéos livrées |

## Résultats (14/12/2026)

| Vérification | Résultat | Statut |
|---|---|---|
| Règles V14a.2 vs V13c | Empreinte identique (3 000 et 10 000 duels) | 🧪 |
| Signatures aux trois vitesses | 0,8 / 1,6 / 3,2 s pour les quatre personnages, sans double ralentissement | 🧪 |
| Sons au ralenti (PR nº 2) | Combustion de ROX 510 / 1 100 / 2 200 ms pour un impact à 734 / 1 453 / 2 904 ms ; même rapport pour HYE, RÂJAH, KAÏROS | 🧪 |
| Secousse du K.-O. de RÂJAH | 351 / 704 / 1 404 ms, départ à 96 / 196 / 396 ms | 🧪 |
| Durée des K.-O. | 2,4 s ; KAÏROS 3,2 s ; passables | 🧪 |
| Cadre 9:16 (PR nº 2) | PC 405×720, mobile 390×693, ratio 0,5625 pour l'attaque, le K.-O. et le résultat ; cartes, PV et chiffres dans le cadre | 🧪 |
| Effets réduits | Aucune signature, aucun flash, aucune scène de K.-O. | 🧪 |
| Labo / Réalisateur | Sauvegarde identique, 0 requête réseau, 0 gain | 🧪 |
| Répliques FR / EN | Toutes correctes | 🧪 |
| Fluidité | V14a.2 ≈ V14a.1 (médiane 92 contre 94 i/s, p95 16,9 ms) | 🧪 |
| SEO, fichier Google, `cloud.js` | Identiques à la V12 | 🧪 |

## Anomalies connues

| Anomalie | État |
|---|---|
| L'enregistreur vidéo décale le son (jusqu'à 0,4 s d'avance). Vidéos PC des finitions recalées ; copies « -son-recale » pour les démos V14a.2 et Réalisateur | Contournée à l'export |
| Le navigateur intégré de Claude, masqué, fige les animations : mesures faussées | Mesurer dans Chrome sans fenêtre |
| Le défi de Kaïros ne compte les victoires contre Pyra que depuis la V11.5 | Ouverte |
| Un adversaire IA s'appelle « Nyx », comme la Mythique | Ouverte |
| En mode connecté, langue, son et vitesse ne sont pas mémorisés | Ouverte (V12) |
| Équilibrage : Râjah, Gator, Medusa, Kaïros, Atlas-X, Nyx > 55 % ; Sylla, Soren < 45 % | 💡 constat, à décider |

## Jamais testé à ce jour

- Un **vrai smartphone** pour la V13c, la V14 et le Réalisateur (seulement simulé à 390×844).
- La sauvegarde Supabase en conditions réelles pour la V14 (aucun test sur un vrai compte, par règle).
- « Rejouer » du Réalisateur en utilisation réelle par le créateur.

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

## Quatre types de vérification — à ne jamais confondre

| Type | Qui / comment | Ce que ça ne prouve pas |
|---|---|---|
| 🤖 **Automatisé (Chrome / Node)** | Une IA lance Chrome piloté par script (écran 1280×720) ou le moteur sous Node, et mesure | Le rendu sur un vrai appareil, le ressenti |
| 📱 **Mobile simulé** | Même Chrome, écran émulé à 390×844 (ou 375×812), toucher simulé | Performances réelles d'un téléphone, Safari iOS, vibrations, son du haut-parleur |
| 📞 **Téléphone physique** | Le créateur (ou un testeur) joue sur un vrai téléphone | — |
| 👤 **Validation du créateur** | Le créateur regarde, joue ou écoute, et valide explicitement | Rien d'autre ne la remplace (voir [DECISIONS.md](DECISIONS.md)) |

Un **contre-audit d'une autre IA** (ChatGPT, Gemini, Copilot…) relayé par le créateur reste un avis 🤖 : ce n'est ni un test physique ni une validation du créateur, sauf s'il le dit.

## Résultats (14/12/2026)

| Vérification | Type | Branche | Résultat |
|---|---|---|---|
| Règles V14a.2 vs V13c | 🤖 Node (simulateur) | `develop` | Empreinte identique (3 000 et 10 000 duels) |
| Signatures aux trois vitesses | 🤖 Chrome | PR nº 2 | 0,8 / 1,6 / 3,2 s pour les quatre personnages, sans double ralentissement |
| Sons au ralenti | 🤖 Chrome | PR nº 2 | Combustion de ROX 510 / 1 100 / 2 200 ms pour un impact à 734 / 1 453 / 2 904 ms ; même rapport pour HYE, RÂJAH, KAÏROS. Correction confirmée aussi par un contre-audit d'IA |
| Secousse du K.-O. de RÂJAH | 🤖 Chrome | PR nº 2 | 351 / 704 / 1 404 ms, départ à 96 / 196 / 396 ms |
| Durée des K.-O. | 🤖 Chrome · 📱 simulé | `develop` | 2,4 s ; KAÏROS 3,2 s ; passables |
| Cadre 9:16 | 🤖 Chrome (PC) · 📱 simulé (390×844) | PR nº 2 | 405×720 et 390×693, ratio 0,5625 pour l'attaque, le K.-O. et le résultat |
| Effets réduits | 🤖 Chrome | `develop` et PR nº 2 | Aucune signature, aucun flash, aucune scène de K.-O. |
| Labo / Réalisateur sans écriture | 🤖 Chrome | `develop`, branches Réalisateur | Sauvegarde identique, 0 requête réseau, 0 gain |
| Répliques FR / EN | 🤖 Chrome | `develop` | Toutes correctes |
| Fluidité | 🤖 Chrome (PC uniquement) | `develop` | Médiane 92 contre 94 i/s (V14a.1), p95 16,9 ms — **aucune mesure sur téléphone** |
| SEO, fichier Google, `cloud.js` | 🤖 comparaison de fichiers | `develop`, PR nº 2 | Identiques à la V12 |
| Synchronisation des vidéos exportées | 🤖 analyse des MP4 | — | PC recalée à 0 ms, mobile −33 ms |
| V12 : comptes, duel, synchronisation PC ↔ mobile | 📞 téléphone physique (Android) · 👤 | `main` | Validé par le créateur le 13/12 sur ses vidéos |
| Direction artistique V14a.2 et corrections visuelles | 👤 sur vidéos | `develop`, PR nº 2 | Validée par le créateur le 14/12 |

## Anomalies connues

| Anomalie | État |
|---|---|
| L'enregistreur vidéo décale le son (jusqu'à 0,4 s d'avance). Vidéos PC des finitions recalées ; copies « -son-recale » pour les démos V14a.2 et Réalisateur | Contournée à l'export |
| Le navigateur intégré de Claude, masqué, fige les animations : mesures faussées | Mesurer dans Chrome sans fenêtre |
| Le défi de Kaïros ne compte les victoires contre Pyra que depuis la V11.5 | Ouverte |
| Un adversaire IA s'appelle « Nyx », comme la Mythique | Ouverte |
| En mode connecté, langue, son et vitesse ne sont pas mémorisés | Ouverte (V12) |
| Équilibrage : Râjah, Gator, Medusa, Kaïros, Atlas-X, Nyx > 55 % ; Sylla, Soren < 45 % | 💡 constat, à décider |
| **Fragilité `S.opName`** (PR nº 2, `realisateur14.js`) : « Rejouer » ne rejoue la prise que si le nom de l'adversaire contient « Réalisateur » ou « Director ». Si ce libellé change (texte, traduction), le bouton relance un Labo d'une seule carte, comme avant la correction | Ouverte · 💡 correction : marquer la prise par un indicateur posé par `scene14()` au lieu de lire un texte affiché |
| **Fragilité `:has()`** (PR nº 2) : le panneau est masqué sur le résultat par `body:has(#ov.show .recap11)`. Sans `:has()` (Chrome/Edge < 105, Safari < 15.4, Firefox < 121), le panneau reste visible sur le résultat ; si l'écran de fin change de classe (`recap11`), le masquage cesse sans erreur visible | Ouverte, sans effet sur le jeu publié (outil de dev) · 💡 correction : ajouter et retirer une classe sur `body` depuis le script |

## Jamais testé à ce jour

- 📞 Un **vrai smartphone** pour la V13c, la V14 et le Réalisateur (seulement 📱 simulé à 390×844).
- 👤 Validation visuelle et sonore du créateur sur les vidéos corrigées des PR nº 1 et nº 2.
- La sauvegarde Supabase en conditions réelles pour la V14 (aucun test sur un vrai compte, par règle).
- « Rejouer » du Réalisateur en utilisation réelle par le créateur.

# AGENTS.md — Collaboration du studio BITUME

## 1. Principes de collaboration

Le fondateur de BITUME est le directeur créatif et le décisionnaire final. Chaque IA peut exprimer un désaccord argumenté, en distinguant les faits vérifiés, les informations rapportées et les propositions.

Une seule IA modifie le moteur à la fois. **Claude en est actuellement responsable.** Les autres IA travaillent en lecture seule, sauf autorisation explicite portant sur un changement documentaire précis. Une autorisation documentaire ne permet pas de modifier le code.

Cette organisation réduit les conflits de changements, mais ne garantit pas l’absence de régression : les tests restent indispensables.

## 2. Rôles du studio

| Membre | Responsabilité principale |
|---|---|
| Fondateur | Direction créative, décisions et validation finale |
| ChatGPT | Direction artistique, gameplay, univers et expérience joueur |
| Claude | Développement, intégration et animations ; responsable actuel du moteur |
| DeepSeek | Architecture, performances et simulations économiques |
| GitHub Copilot | Contrôle qualité, documentation et non-régression |
| Gemini | Analyse audiovisuelle, marketing et communication |
| GLM | Contre-vérification technique indépendante |

### Répartition immédiate

Cette répartition correspond au chantier en cours et ne remplace pas les responsabilités générales ci-dessus :

| Membre | Mission immédiate |
|---|---|
| ChatGPT | Direction artistique et cohérence du Lot 3 Minuit |
| Claude | Développement du Lot 3 Minuit |
| DeepSeek | Audit technique et anticipation de V15 |
| GitHub Copilot | Formalisation documentaire de `AGENTS.md`, après accord |
| Gemini | Analyse des futures démonstrations |
| GLM | Contre-vérification indépendante |
| Fondateur | Arbitrage et validation finale |

Ces rôles définissent des missions, pas une infaillibilité. Toute IA peut signaler une erreur ou une divergence à partir d’éléments vérifiables.

## 3. Références et hiérarchie des sources

La source de référence dépend de l’information recherchée :

| Information recherchée | Référence prioritaire |
|---|---|
| Décision officielle | Décisions explicites du fondateur et `DECISIONS.md`, s’il existe |
| Fonctionnement réel du jeu | Code du commit précisément examiné |
| Personnages, statistiques, raretés et signatures implémentées | Données du moteur ; un roster extrait sert de contrôle secondaire |
| Fonctionnement attendu | Cahier des charges explicitement validé par le fondateur |
| Résultats techniques | Tests réellement exécutés et rapports datés, associés à un commit |
| Développement futur | `ROADMAP.md`, s’il existe ; sinon, décisions explicites du fondateur |
| Organisation et autorisations des IA | Ce fichier `AGENTS.md` |

Une décision validée décrit l’intention ; le code décrit ce qui fonctionne effectivement dans le commit examiné. **Toute divergence entre les deux doit être signalée**, sans être résolue silencieusement ni entraîner une modification du code.

Une proposition, une maquette, un document marketing ou une analyse d’IA ne devient pas automatiquement une décision ou le canon artistique du jeu. Si une source attendue est absente, le signaler plutôt que d’en inventer le contenu.

## 4. Instantané historique V14c — commit `b9a96de`

Cette section est un instantané documentaire associé au commit `b9a96de`, pas une source fiable des effectifs futurs. Pour tout état ultérieur, vérifier directement le moteur et les tests du commit concerné.

- **Lot 1 Volt** : 6 personnages animés.
- **Lot 2 Braise** : 4 personnages animés.
- Avec les 10 personnages animés auparavant, le total indiqué à cet instantané est de **20 personnages animés sur 57**.
- **Lot 3 Minuit** : 6 personnages proposés pour l’animation, Sylla et Pix comprises. Si les six sont approuvés et implémentés, l’objectif est **26 sur 57**. Une proposition n’est pas une animation livrée.
- **Lot 4** : choix entre Acide et Chrome encore à arbitrer.

Ces nombres ne doivent pas être réutilisés comme effectifs actuels sans vérification. Distinguer les personnages présents au roster de ceux effectivement animés. Ne pas affirmer que Minuit ne compte que quatre personnages à animer, que le Lot 1 Volt est encore le prochain chantier, que le total courant est 16, ni que le Lot 4 est déjà choisi.

## 5. Protection de l’identité artistique

Chaque personnage doit posséder une identité reconnaissable. Les animations respectent les signatures, les personnalités et les univers des clans ; elles rendent lisibles les effets réellement appliqués par le moteur.

Principes prioritaires :

- Lisibilité immédiate, y compris pendant un duel.
- Fluidité sur mobile et attention aux performances des appareils modestes.
- Identité visuelle et sonore distinctive pour chaque personnage et chaque clan.
- Respect du bluff et des informations cachées : aucun effet ne révèle un choix ou une mise avant le moment autorisé par le jeu.
- Conservation des illustrations originales ; ne pas les remplacer, retoucher ou supprimer sans approbation explicite du fondateur.
- Respect des paramètres et préférences d’accessibilité, notamment des effets réduits et des animations réduites.

Toute modification majeure du design, du lore, des signatures ou des répliques nécessite l’approbation du fondateur. Les propositions créatives restent identifiées comme telles jusqu’à leur validation. Les propositions marketing ne modifient jamais automatiquement le canon artistique.

## 6. Modifications et autorisations

- Claude est la seule IA autorisée actuellement à modifier le moteur. Toute autre modification de code exige une autorisation explicite du fondateur et une clarification de la responsabilité du moteur.
- Les autres IA peuvent analyser et conseiller en lecture seule. Elles ne modifient pas le code, ne fusionnent pas et ne publient pas.
- Les changements documentaires ne sont autorisés qu’avec une autorisation explicite. Préserver les instructions existantes et signaler toute contradiction avant de les modifier.
- Aucune fusion ou publication sans autorisation explicite du fondateur.
- Aucune modification de l’économie, des sauvegardes, de Supabase ou du SEO sans autorisation explicite du fondateur.
- Une autorisation portant sur un fichier ou un périmètre précis ne vaut pas autorisation d’en modifier d’autres.

## 7. Statuts des affirmations

Employer ces statuts dans les audits, bilans et propositions :

| Statut | Signification |
|---|---|
| 💡 Proposé | Idée en discussion, non validée |
| ✅ Approuvé | Décision explicitement validée par le fondateur |
| 🛠️ Implémenté | Présent dans le code ou le document indiqué |
| 🧪 Testé | Test réellement exécuté ; préciser la commande et le résultat |
| 📱 Validé Android | Vérifié sur un appareil Android physique ; préciser l’appareil et les conditions |
| 🚀 Publié | Vérifié comme disponible en production |
| 🟡 Rapporté | Information reçue d’une autre IA ou personne, non vérifiée indépendamment |
| ❓ Non vérifié | Preuve insuffisante ou contrôle non effectué |

Ces statuts ne sont pas interchangeables ni nécessairement séquentiels. Par exemple, « rapporté comme testé » ne signifie pas « testé par l’auteur du rapport ».

## 8. Exigences pour les audits et comptes rendus

Tout audit technique doit préciser :

1. La branche et le SHA complet du commit examiné.
2. Les fichiers effectivement consultés.
3. Les commandes et tests réellement exécutés, avec leurs résultats.
4. Les contrôles non exécutés ou impossibles, et les limites rencontrées.

Ne jamais présenter un test comme passé s’il n’a pas été exécuté. Ne jamais déduire un voyant vert, une publication, une validation Android ou une mesure de performance sans preuve correspondante.

Ne pas inventer de personnage, rareté, statistique, signature, résultat de test ou mesure de performance. Citer la source vérifiée ou utiliser « Non vérifié ». Si le code contredit un document, citer les deux éléments et expliquer l’écart.

## 9. Qualité et non-régression

Les changements du moteur doivent suivre les tests pertinents du projet et préserver les comportements existants, sauf décision explicite contraire du fondateur. Les résultats des tests doivent être associés au commit testé ; un succès sur un ancien commit ne valide pas les commits ultérieurs.

Les animations doivent respecter les règles réellement appliquées par le moteur, notamment les conditions de pouvoir, les effets effectivement résolus et la protection du bluff. Ne pas déduire un effet visuel d’une simple condition si le moteur ne l’a pas réellement appliqué.

Aucun test automatisé, revue de code ou organisation des rôles ne garantit à lui seul zéro régression.

## 10. Protocole de passation

Chaque livraison ou passation entre IA indique :

- Version concernée.
- Branche.
- Commit de départ.
- Commit de livraison, ou « sans commit » si aucun commit n’a été créé.
- Objectif et périmètre autorisé.
- Fichiers modifiés.
- Fonctionnalités implémentées ou documents créés.
- Tests exécutés et résultats.
- Éléments non vérifiés.
- Risques identifiés.
- Décisions en attente.
- Prochaine étape recommandée, sans la présenter comme une autorisation.

Une IA qui reprend le projet doit pouvoir identifier immédiatement le périmètre autorisé, l’état vérifié et les limites de la passation. Les informations rapportées par l’IA précédente restent « Rapporté » tant qu’elles n’ont pas été contrôlées indépendamment.

## Principe directeur

Chaque duel doit laisser une trace.

Chaque carte doit avoir une histoire.

Chaque progression doit avoir de la valeur.

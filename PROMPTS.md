# PROMPTS.md — GiveLife

Ce document retrace le processus de conception et développement assisté par IA
du projet GiveLife, conformément aux exigences du Figma to Code Challenge —
Édition 4. Il privilégie l'honnêteté intellectuelle à l'exhaustivité technique :
chaque section indique l'outil utilisé, les prompts significatifs, les
ajustements manuels effectués (quoi et pourquoi), et les limites rencontrées.

---

## Outils IA utilisés

| Outil | Rôle dans le projet |
|---|---|
| **Claude (Anthropic)** | Cadrage stratégique, architecture UX, recherche de données réelles (ANTS/OMS), direction artistique (palette, typographie, logo), génération du prompt de design pour Stitch, rédaction du contenu final des 10 sections, audit de captures d'écran en cours de build, génération de prompts de correction pour Antigravity |
| **ChatGPT** | Recherche de plateformes de référence design, audit critique du travail produit avec Claude, proposition de format alternatif pour les 4 étapes du don (cartes + progression visuelle), affinement du parcours utilisateur, proposition du visuel Hero à 3 photos défilantes |
| **Gemini** | Génération et assistance au développement du code React/TypeScript, utilisé au sein d'Antigravity |
| **Antigravity** | Environnement de développement (IDE) utilisé pour intégrer, exécuter, tester et itérer sur le projet — Gemini y opère comme agent de code |
| **Superdesign** | Génération de la maquette visuelle finale à partir du prompt de design détaillé, en complément de ChatGPT pour affiner certaines sections |

---

## Séquence des prompts significatifs

### Phase 1 — Stratégie et nommage (Claude)

**Contexte** : lecture du brief complet, extraction des contraintes (contenu
obligatoire C1-C8, 8 centres minimum, simulateur d'éligibilité, contraintes
techniques, exigence PROMPTS.md).

**Prompt clé** : demande de pistes de noms de projet en tenant compte du
positionnement (public novice, freins organisationnels, besoin de clarté).
→ Résultat : shortlist de noms (Dovia, DonProche, MonPremierDon...), le nom
**GiveLife** a finalement été choisi par décision humaine, hors de la liste
proposée par l'IA — l'IA a ensuite validé sa pertinence et signalé un point
d'attention (existence d'organisations "Give Life" dans le don d'organes aux
États-Unis, non bloquant pour un challenge).

### Phase 2 — Architecture UX (Claude puis ChatGPT)

Décisions prises tour à tour et confrontées entre les deux IA :
- Ordre des sections : le choix initial (4 étapes avant "Pourquoi donner", pour
  désamorcer la peur avant de renforcer la motivation) a ensuite été discuté
  avec ChatGPT, qui a proposé un parcours affiné : *Je découvre → Je comprends
  le don → Je suis rassuré → Je vérifie mon éligibilité → Je trouve un centre →
  Je peux passer à l'action*.
- Structure de la navbar : trois propositions comparées (A/B/C), option B
  retenue : `GiveLife | Pourquoi donner | Les étapes | Éligibilité | Centres | FAQ | [Trouver un centre]`.

**Ajustement manuel** : arbitrage final sur l'ordre "Pourquoi donner" vs "4
étapes" fait par [Oswald], pas uniquement par IA — voir README section
"Positionnement" pour la justification retenue.

### Phase 3 — Direction artistique (Claude)

**Prompt clé** : demande de palette de couleurs "évitant le cliché rouge +
goutte de sang + croix médicale", accompagnée d'une image de référence à
éviter (site "Blood Donation" trouvé en ligne par [Oswald], utilisé comme
contre-exemple explicite).

→ Résultat : palette terracotta / sable / vert sauge, typographies Lora +
Space Grotesk (recherche web menée par Claude sur les tendances 2026 en
typographie santé/wellness pour justifier le choix).

**Itération sur le logo** : plusieurs variantes générées (point du "i" en
pastille, wordmark bicolore, icône onde + wordmark). Demande explicite de
[Oswald] d'intégrer une référence au sang malgré la contrainte initiale
("on peut voir un peu de sang sur le logo ?") → ajustement : goutte de sang
stylisée intégrée de façon abstraite plutôt que littérale (fondue dans une
courbe de pouls, puis simplifiée en points de "i" pour le rendu final).

**Ajustement manuel signalé par une IA tierce** : ChatGPT a averti que le
temps passé sur le logo était prématuré ("vous êtes allé un peu trop loin
trop tôt") et a recommandé de geler l'identité visuelle pour se concentrer
sur contenu → architecture → wireframe → UI → développement. Ce conseil a
été suivi : le logo n'a plus été retouché après ce point.

### Phase 4 — Données des centres (Claude, recherche web)

**Limite rencontrée** : la page officielle listant les sites de collecte de
l'ANTS (antsbenin.org) charge son contenu en JavaScript et n'a pas pu être
extraite par outil de fetch automatique. Recherche alternative menée sur la
structure officielle (6 CDTS) et les établissements identifiables (ANTS
siège, CNHU-HKM), avec adresses/téléphones vérifiés pour ces deux entités
uniquement.

**Décision assumée** : plutôt que d'inventer des données pour combler le
manque, un choix explicite a été fait de construire des données
**plausibles mais clairement labellisées comme telles** dans le fichier
source (`centres.ts`), avec mention en tête de fichier. Décision humaine
validée après présentation de deux alternatives par l'IA.

### Phase 5 — Contenu final (Claude)

Rédaction complète des textes des 10 sections (titres, sous-titres, textes
des 4 étapes, messages du simulateur selon chaque cas d'éligibilité, FAQ,
textes du ticket de préparation) en une seule passe, verrouillée avant le
passage au wireframe — suivant explicitement le conseil de ChatGPT
(contenu → architecture → wireframe → UI → développement).

### Phase 6 — Wireframe et maquette (Claude → Superdesign + ChatGPT)

Génération d'un prompt de design détaillé (voir `prompt-design-tools.md`),
intégrant toutes les décisions de contenu et de direction artistique
verrouillées en amont (palette, typographie, logo, structure des 10
sections). Ce prompt a été utilisé dans **Superdesign** pour générer une
première version de la maquette visuelle, avec l'appui complémentaire de
ChatGPT pour affiner certaines sections.

**Ajustement manuel** : la maquette générée par Superdesign n'a pas été
suivie telle quelle — elle a servi de base de travail, retouchée et adaptée
section par section avant intégration au code. À titre d'exemple, **la section des 4 étapes du don** a été repensée : initialement proposée comme une simple liste statique, elle a été transformée manuellement en un composant interactif (timeline cliquable avec images dynamiques) pour rendre la découverte plus engageante et moins monotone.

### Phase 7 — Développement (Gemini dans Antigravity)

Environnement utilisé : **Antigravity** comme IDE, avec **Gemini** comme
agent de génération/assistance au code React/TypeScript, à partir des
wireframes, du contenu verrouillé et des prompts de correction fournis par
Claude.

**Difficultés techniques rencontrées et résolues** :
- **Contraste texte/fond invisible** sur le bandeau de clôture (CTA final) :
  le titre était bien défini en blanc dans le composant, mais une règle CSS
  globale forçait tous les `h2` en vert foncé, provoquant un effet
  "caméléon" (texte vert sur fond vert, invisible). Corrigé en surchargeant
  localement la classe de couleur sur ce titre précis.
- **Centres manquants à l'affichage** : seuls 3 centres sur 8 semblaient
  visibles. Cause réelle : la liste était scrollable mais la barre de
  défilement n'était pas visible sur certains écrans, donnant l'illusion
  d'une liste tronquée. Corrigé en stylisant explicitement la scrollbar.
- **Logo, mise en forme des pages, responsive** : plusieurs ajustements
  visuels et de mise en page corrigés au fil des itérations jusqu'à
  résolution complète.
- **Accessibilité clavier** : implémentation d'un anneau de focus visible
  sur tous les éléments interactifs, navigation Tab/Entrée/Espace sur le
  simulateur et les accordéons (FAQ, étapes).
- **Responsive mobile** : bascule en onglets "Liste"/"Carte" pour le
  répertoire de centres, ajustement du ratio du carrousel Hero (4/3) sur
  mobile, passage du tableau des réserves en une colonne sur petit écran.

**Prompt de correction documenté** (généré par Claude, exécuté via Gemini
dans Antigravity) : correction de 4 points identifiés lors d'un audit de
capture d'écran — stats ANTS manquantes dans "Pourquoi donner", bandeau de
clôture vide avant le footer, accessibilité clavier, audit responsive
390-1440px. Voir prompt complet dans `prompt-corrections-antigravity.md`.
Les 4 points ont été résolus avec succès, avec un cycle d'itérations
supplémentaires pour corriger les effets de bord identifiés ensuite
(contraste du CTA, affichage des 8 centres).

**Synchronisation finale de la documentation** : le contenu du README.md a
été fourni intégralement par [Oswald] à Gemini pour intégration, avec
correction de trois détails techniques pour rester fidèle à l'architecture
réelle du code (extension `centres.ts` au lieu de `centres.json`, structure
de dossiers réelle, absence d'un fichier `faq.js` séparé — la FAQ étant
gérée directement dans le composant). Le parcours utilisateur décrit dans
le README a également été corrigé pour retirer une étape "Se préparer"
supprimée en cours de projet et ajouter l'étape "Pourquoi donner" manquante,
afin de rester fidèle à l'ordre réel des sections codées.

**Initialisation du projet** : Gemini a reçu, pour démarrer, le brief complet
du challenge, le design/wireframe validé (issu de la Phase 6, Superdesign +
ChatGPT) et l'ensemble des contenus déjà rédigés et verrouillés (Phase 5).
Le développement n'est donc pas parti d'une page blanche à interpréter par
l'IA : la matière stratégique, visuelle et textuelle était déjà figée en
amont, ce qui a limité les dérives d'interprétation pendant le codage.

---

## Ajustements manuels effectués (quoi et pourquoi)

| Ajustement | Pourquoi |
|---|---|
| Nom du projet choisi hors des suggestions IA (GiveLife) | Préférence humaine directe, plus universel et immédiatement compréhensible que les alternatives proposées |
| Ordre des sections Hero → Pourquoi donner → 4 étapes | Arbitrage humain confirmé après confrontation de deux logiques IA différentes (rassurance immédiate vs motivation d'abord) |
| Ajout d'une référence au sang dans le logo malgré la contrainte anti-cliché initiale | Décision humaine : jugé plus honnête sur le sujet du site qu'une abstraction totale, à condition de rester stylisé et non littéral |
| Gel du logo en cours de projet | Suivant l'avertissement de ChatGPT sur le risque de sur-investir le temps disponible dans l'identité visuelle avant le contenu |
| Données des centres construites comme "plausibles et labellisées" plutôt que 100% vérifiées | Impossibilité technique d'extraire la liste officielle complète dans le temps imparti ; choix d'honnêteté plutôt que d'invention silencieuse |
| Maquette Superdesign retouchée section par section plutôt qu'implémentée telle quelle | Écarts entre la proposition générée et la cohérence recherchée avec le contenu et la direction artistique déjà verrouillés |
| Corrections manuelles sur le logo, la mise en forme des pages et le responsive | Bugs et écarts de rendu identifiés en cours de développement dans Antigravity, corrigés jusqu'à résolution complète |

---

## Limites rencontrées

- Impossibilité d'extraire automatiquement la liste complète et à jour des
  centres de collecte ANTS (contenu chargé en JavaScript, non accessible aux
  outils de fetch utilisés).
- Absence de données publiques fiables sur l'état réel des réserves de sang
  en temps réel au Bénin — la section "État des réserves" est donc
  explicitement illustrative.
- Difficultés de rendu CSS ponctuelles pendant le développement (règle
  globale de couleur des titres écrasant une couleur locale, provoquant un
  texte invisible sur le bandeau de clôture) et un défaut d'affichage de la
  liste des centres dû à une scrollbar non stylisée, laissant croire à une
  liste tronquée — deux limites resolues en cours de projet, détaillées en
  Phase 7.

---

## Note méthodologique

Deux assistants IA (Claude et ChatGPT) ont été utilisés en parallèle et de
façon croisée : certaines décisions prises avec l'un ont été soumises à
l'autre pour critique, ce qui a permis d'identifier au moins deux
divergences de recommandation (format des 4 étapes du don, composition
visuelle du Hero) et de trancher consciemment plutôt que de suivre la
première proposition venue. Cette confrontation croisée est elle-même un
choix méthodologique assumé, cohérent avec l'esprit du thème du challenge
("Un sujet, une IA, votre instinct").

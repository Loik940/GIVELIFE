# GiveLife

Landing page d'information sur le don de sang au Bénin — projet réalisé dans le cadre du **Figma to Code Challenge — Édition 4** ("Un sujet, une IA, votre instinct").

---

## 1. Présentation du projet

GiveLife est une page unique, purement informative, destinée aux adultes n'ayant **jamais donné leur sang** au Bénin. Aucune maquette Figma n'était fournie pour ce challenge : la stratégie produit, la structure narrative, l'identité visuelle et l'implémentation ont été entièrement pensées et pilotées pour ce projet.

**Objectif** : qu'un visiteur reparte avec trois certitudes claires :

1. **Puis-je donner ?** → simulateur d'éligibilité
2. **Où puis-je donner ?** → répertoire de centres de transfusion
3. **Comment cela va-t-il se passer ?** → parcours du don expliqué étape par étape

Le site s'adresse à un public souvent freiné par la peur, le manque d'information ou des questions d'organisation — le ton est donc volontairement rassurant et pédagogique plutôt que clinique.

---

## 2. Parcours utilisateur

GiveLife suit un parcours progressif conçu pour accompagner un primo-donneur :

1. **Découvrir** — comprendre immédiatement ce qu'est GiveLife et à quoi sert la plateforme.
2. **Sensibiliser** ("Pourquoi donner") — prendre conscience de l'impact vital et immédiat d'un don de sang.
3. **Comprendre** ("Les étapes") — découvrir visuellement comment se déroule un don pour lever l'inconnu.
4. **Vérifier** ("Éligibilité") — utiliser le simulateur pour tester son aptitude indicative au don.
5. **Trouver** ("Centres") — rechercher et localiser un centre parmi les 8 établissements référencés.
6. **S'informer** ("Réserves" & "FAQ") — consulter l'état illustratif des réserves et les réponses aux questions fréquentes.
7. **Agir** — sauter le pas grâce au CTA final invitant à se rendre en centre.

---

## 3. Fonctionnalités principales

-  Simulateur d'éligibilité interactif
-  Explication du parcours du don
-  Répertoire de 8 centres au Bénin
-  Recherche et filtrage des centres
-  Carte interactive Leaflet / OpenStreetMap
-  État illustratif des réserves par groupe sanguin
-  FAQ interactive
-  Responsive 390px → 1440px
-  Navigation clavier et focus visible

---

## 4. Stack technique

- **React** + **Vite** + **TypeScript** — build et développement
- **Tailwind CSS** — styles utilitaires
- **Leaflet** + **OpenStreetMap** — carte interactive des centres (choisi spécifiquement car il ne nécessite aucune clé API, contrairement à Google Maps ou Mapbox — garantit que la démo fonctionne pour n'importe qui clone le dépôt, sans dépendance à une clé personnelle)
- **Données statiques locales** (TypeScript) — aucun backend, conformément à la contrainte du brief
- Pas de librairie UI préconçue (shadcn/Radix non utilisés) — identité visuelle entièrement originale

---

## 5. Partis pris de conception

### Positionnement

Le frein principal identifié n'est pas motivationnel (les gens savent déjà que donner du sang est utile) mais lié à **l'inconnu concret** — d'où le choix de faire intervenir très tôt la section "Pourquoi donner", suivie du parcours "Votre premier don en 4 étapes" : on introduit progressivement la motivation puis on désamorce l'appréhension liée à l'inconnu.

### Identité visuelle

Volontairement éloignée des codes classiques du secteur (rouge saturé, croix médicale, iconographie clinique). Palette chaude terracotta / sable / vert sauge, typographies Lora (titres) et Space Grotesk (texte courant). Le logo intègre deux gouttes de sang stylisées en guise de points sur les "i" de "GiveLife" — seule référence graphique directe au sang, le reste de l'identité s'appuie sur une forme organique abstraite (courbe de pouls) plutôt que sur une imagerie médicale littérale.

### Données des centres

Le Bénin est structuré en 6 Centres Départementaux de Transfusion Sanguine (CDTS) encadrant des Postes de Transfusion Sanguine. Les 8 centres du répertoire s'appuient sur cette structure officielle réelle (ANTS) et sur des établissements identifiés (ANTS siège, CNHU-HKM). Certaines coordonnées et informations de contact restent à vérifier auprès des sources officielles et sont utilisées dans le prototype à des fins de démonstration — voir la mention en tête du fichier `centres.ts`. Ce projet n'est pas affilié à l'ANTS et ses données sont fournies à titre éducatif.

### État des réserves

Aucune donnée fiable de réserves en temps réel n'étant accessible publiquement, la section affiche des niveaux **illustratifs et clairement labellisés comme tels**, plutôt qu'une fausse jauge dynamique qui laisserait croire à un flux de données réel.

### Algorithme d'éligibilité

Implémente strictement les règles fournies par le brief (âge 18-65 ans, poids ≥ 50 kg, délai post-don de 3 mois pour un homme / 4 mois pour une femme), sans ajout de critères médicaux supplémentaires. Un disclaimer reste visible en permanence sous le résultat : seul un entretien médical professionnel peut confirmer l'aptitude réelle au don.

### Accessibilité

Navigation clavier complète sur les éléments interactifs (accordéon FAQ, cartes des 4 étapes, simulateur, filtres du répertoire), focus visible, attributs ARIA sur les composants à état (`aria-expanded`, `aria-controls`).

### Responsive

Optimisé de 390px à 1440px. Le répertoire de centres bascule en onglets "Liste" / "Carte" sur mobile plutôt qu'en empilement vertical, pour éviter un défilement trop long.

---

## 6. Utilisation de l'IA

L'IA a été utilisée comme un outil de conception, d'exploration et de productivité tout au long du projet.

Elle a notamment servi à :

- explorer différentes pistes de naming ;
- challenger le positionnement et la proposition de valeur ;
- explorer plusieurs directions d'identité visuelle ;
- analyser la hiérarchie de l'information ;
- identifier des problèmes UX et responsive ;
- assister certaines étapes de développement ;
- proposer des pistes de correction et d'amélioration.

Les décisions finales n'ont pas été systématiquement reprises telles quelles : chaque proposition générée a été confrontée au brief, à la cohérence du produit, à l'expérience utilisateur recherchée et aux contraintes techniques. Les choix finaux résultent donc d'une combinaison entre exploration assistée par IA et arbitrage humain.

L'ensemble des prompts significatifs, des itérations et des modifications humaines est documenté dans [`PROMPTS.md`](./PROMPTS.md).

---

## 7. Structure du projet

```text
src/
├── assets/
│   └── images/          # Photos et ressources visuelles
├── components/
│   ├── centers/         # Composants spécifiques à la carte (CenterCard)
│   ├── layout/          # Éléments globaux (Navbar, Footer)
│   └── ui/              # Composants réutilisables (Button, SectionLabel)
├── data/
│   └── centres.ts       # Données statiques des 8 centres de transfusion
├── sections/            # Sections de la landing page (Hero, DonationSteps, EligibilitySimulator, etc.)
└── utils/
    └── index.ts         # Utilitaires globaux
```

---

## 8. Installation et lancement

```bash
npm install
npm run dev
```

Build de production :

```bash
npm run build
```

---

## 9. Notes importantes

* Les données de contact des centres sont **à vérifier auprès de l'ANTS** avant tout usage réel — ce projet est un exercice de conception réalisé dans le cadre d'un challenge, pas un outil médical officiel.
* Le détail du processus de conception (outils IA utilisés, prompts, arbitrages humains) est documenté dans `PROMPTS.md`, conformément aux exigences du challenge.

---

## 10. Limites du prototype

GiveLife est un prototype réalisé dans le cadre d'un challenge et ne constitue pas un service officiel de l'ANTS ni un outil médical.

Avant une éventuelle mise en production, plusieurs éléments devraient être validés :

* les coordonnées et horaires des centres ;
* les informations relatives aux modalités de don ;
* les données de réserves ;
* les règles d'éligibilité avec des professionnels de santé ;
* les contenus médicaux et informatifs ;
* l'expérience utilisateur auprès de véritables primo-donneurs.

---

## 11. Perspectives

Si GiveLife devait évoluer au-delà du challenge, les principales pistes seraient :

* connexion des centres à une source de données officielle ;
* mise à jour des horaires et disponibilités ;
* données de réserves réellement synchronisées ;
* système de notification pour les besoins urgents ;
* validation médicale du parcours d'éligibilité ;
* tests utilisateurs avec des primo-donneurs béninois ;
* amélioration progressive de l'accessibilité ;
* prise en charge de plusieurs langues adaptées au contexte béninois.

---

## 12. Auteur

Oswald Loïk TCHEGNON — [GitHub](https://github.com/Loik940)

Réalisé dans le cadre du Figma to Code Challenge — Édition 4.

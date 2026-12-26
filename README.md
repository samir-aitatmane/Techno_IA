# Les maths de l'IA, pas à pas

Plateforme interactive en français pour comprendre, manipuler et démontrer les mathématiques de l'intelligence artificielle.

![Aperçu de la plateforme](img/apercu.png)

## Présentation

J'ai créé ce projet à partir d'un constat : les cours de mathématiques pour l'IA sont souvent soit trop simplifiés, soit difficiles d'accès. J'ai voulu réunir les deux approches. Chaque notion part d'une image concrète, puis avance jusqu'à la définition rigoureuse et à la démonstration.

Mon parti pris est que l'on retient mieux ce que l'on a manipulé et démontré soi-même. La plateforme fait donc agir l'apprenant à chaque étape.

## Démarche pédagogique

J'ai organisé chaque chapitre en cinq temps :

| Étape           | Objectif                                                                        |
| --------------- | ------------------------------------------------------------------------------- |
| **Comprendre**  | Saisir l'idée grâce à une image simple et à une formule expliquée avec des mots |
| **Manipuler**   | Expérimenter dans un labo visuel, avec une mission à réussir                    |
| **Démontrer**   | Construire la preuve en choisissant chaque étape du raisonnement                |
| **Se tester**   | Vérifier ses acquis avec quatre questions commentées                            |
| **Approfondir** | Lire le cours complet : définitions, preuves, exemples calculés et exercices    |

## Contenu

Le projet comprend 16 chapitres, 15 labos interactifs, 15 démonstrations guidées, 60 questions et un cours complet de 123 pages au format PDF.

| Partie                   | Chapitres                                                                                                      |
| ------------------------ | -------------------------------------------------------------------------------------------------------------- |
| **Les outils**           | Algèbre linéaire, calcul différentiel, probabilités, théorie de l'information                                  |
| **Apprendre**            | Optimisation, théorie de l'apprentissage, modèles linéaires et noyaux                                          |
| **Les réseaux**          | Réseaux de neurones, architectures et attention                                                                |
| **Les grandes familles** | Apprentissage non supervisé, inférence bayésienne, modèles génératifs, renforcement, grands modèles de langage |
| **Aller plus loin**      | Exercices corrigés, IA juste, robuste et compréhensible                                                        |

### Quelques labos

- **Réseau de neurones** : entraîner un réseau en direct et observer sa frontière de décision se former.
- **Descente de gradient** : régler le pas et l'inertie pour atteindre le fond d'une vallée.
- **Attention** : visualiser quels mots s'écoutent dans une phrase.
- **Diffusion** : transformer un nuage de bruit en dessin.
- **Renforcement** : propager la valeur d'un trésor dans une grille.
- **Confidentialité différentielle** : mesurer le compromis entre secret et précision.

## Public visé

- Les étudiants en mathématiques, informatique ou science des données.
- Les enseignants qui cherchent des supports visuels.
- Les curieux, qui peuvent suivre les images et les labos sans prérequis.

Les démonstrations supposent un niveau de licence scientifique.

## Choix techniques

J'ai développé la plateforme en HTML, CSS et JavaScript, sans framework ni étape de compilation. J'ai retenu quatre principes :

- **Légèreté** : le site est statique et fonctionne hors ligne.
- **Respect de la vie privée** : il n'y a ni compte ni collecte de données. La progression reste dans le navigateur.
- **Accessibilité** : l'interface s'adapte au téléphone et aux thèmes clair et sombre, et utilise une police conçue pour la lisibilité.
- **Transparence** : les calculs des labos sont écrits dans le code du projet et peuvent être lus et modifiés.

Les formules sont affichées avec KaTeX. Les programmes d'accompagnement utilisent Python et NumPy.

## Utilisation

Il suffit d'ouvrir `index.html` dans un navigateur récent. Aucune installation n'est nécessaire.

Les programmes du dossier `python/` demandent NumPy :

```bash
pip install numpy
python python/reseau_spirales.py
```

## Structure du projet

```text
index.html            page principale
css/                  apparence de la plateforme
js/contenu.js         images, formules, démonstrations et quiz
js/labos/             labos interactifs
js/outils.js          fonctions communes aux labos
js/app.js             navigation et progression
cours/                texte complet des chapitres
cours-complet.pdf     cours au format PDF
python/               programmes d'accompagnement
outils/verifier.py    vérification automatique des pages
polices/, vendor/     polices et bibliothèque d'affichage des formules
```

## Qualité et limites

J'ai mis en place un script qui parcourt les pages, déroule chaque démonstration, répond à chaque quiz et signale les erreurs techniques.

Quelques points restent à connaître :

- Les démonstrations n'ont pas encore fait l'objet d'une relecture universitaire.
- Certaines preuves avancées sont présentées sous forme d'esquisse, et signalées comme telles.
- Les références bibliographiques sont à vérifier avant toute citation.
- Dans le labo sur l'attention, les vecteurs sont choisis à la main. Dans celui sur la diffusion, le bruit est calculé exactement au lieu d'être appris.

Toute remarque ou correction est la bienvenue.

## Évolutions envisagées

- Faire relire les démonstrations par des enseignants.
- Ajouter des labos sur la convolution, les noyaux et la causalité.
- Proposer davantage d'exercices guidés.
- Traduire la plateforme en anglais.

## Crédits

Ce projet s'appuie sur des composants libres :

- [KaTeX](https://katex.org) (licence MIT), pour l'affichage des formules mathématiques.
- Playwrite FR Moderne et Atkinson Hyperlegible (licence SIL Open Font License), pour les polices de caractères.

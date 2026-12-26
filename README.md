# Les maths de l'IA, pas à pas

Une plateforme en français pour apprendre les mathématiques de l'intelligence artificielle, de l'image racontée à un enfant jusqu'au niveau master 2.

![Aperçu du site](img/apercu.png)

## Ce qu'on y fait

Chaque chapitre se parcourt en quatre gestes, puis donne accès au cours complet.

| Onglet | Ce que fait l'élève |
| --- | --- |
| Comprendre | lit une image simple et une formule expliquée en mots |
| Manipuler | règle un labo visuel pour réussir une mission |
| Démontrer | construit la preuve en choisissant chaque étape |
| Se tester | répond à quatre questions |
| Cours complet | lit le chapitre détaillé, avec preuves et exercices |

Il y a 16 chapitres et 15 labos : matrices, rétropropagation, Bayes, entropie, descente de gradient, sur-apprentissage, régression, réseau de neurones entraîné en direct, attention, k-means, processus gaussiens, diffusion, renforcement, mot suivant et confidentialité.

La progression est gardée dans le navigateur de chacun. Aucun compte, aucun serveur, aucune donnée envoyée.

## Ouvrir le site

Ouvre `index.html` dans un navigateur. Il n'y a rien à installer et cela fonctionne hors ligne.

## Le mettre en ligne avec GitHub Pages

1. Crée un dépôt sur GitHub et envoie-y tout le contenu de ce dossier, avec `index.html` à la racine.
2. Va dans **Settings**, puis **Pages**.
3. Sous **Build and deployment**, choisis **Deploy from a branch**, la branche `main` et le dossier `/ (root)`.
4. Enregistre. Au bout de quelques minutes, le site est à l'adresse `https://TON-NOM.github.io/NOM-DU-DEPOT/`.

Avec un compte gratuit, le dépôt doit être public pour utiliser GitHub Pages.

En ligne de commande, depuis ce dossier :

```bash
git init -b main
git add .
git commit -m "Première version"
git remote add origin https://github.com/TON-NOM/NOM-DU-DEPOT.git
git push -u origin main
```

## Organisation

```text
index.html            page unique
css/style.css         apparence : cahier Seyès et tableau vert, thèmes clair et sombre
js/contenu.js         images, formules, démonstrations guidées et quiz
js/outils.js          curseurs, canvas, hasard à graine, algèbre
js/labos/             les labos, un objet par chapitre
js/app.js             navigation, progression, affichage
cours/chNN.js         texte complet de chaque chapitre
cours-complet.pdf     le cours en 123 pages
python/               quatre programmes à exécuter (NumPy)
outils/verifier.py    test automatique de toutes les pages
vendor/katex/         affichage des formules
polices/              polices de caractères
```

## Modifier le contenu

**Une démonstration ou un quiz** se change dans `js/contenu.js`. Les formules s'écrivent en TeX, entre `$...$`. À chaque étape, `bon` est la bonne réponse et `faux` la liste des mauvaises. L'ordre est mélangé à l'affichage.

**Un labo** est un objet `LABOS[n]` avec un `titre`, une `mission` et une fonction `creer(zone, reussi)`. Elle remplit `zone` et appelle `reussi()` quand la mission est accomplie.

Après une modification, lance `python outils/verifier.py`.

## Limites

- Les démonstrations n'ont pas été relues par un enseignant. Si tu trouves une erreur, ouvre une *issue*.
- Certaines preuves avancées sont seulement esquissées, et signalées comme telles.
- Les références du cours ont été écrites de mémoire : vérifie-les avant de les citer.
- Dans les labos sur l'attention et la diffusion, les vecteurs ou le bruit sont fournis, et non appris. Le site le précise.
- Le texte et le code ont été écrits avec l'aide de Claude, une IA d'Anthropic.

## Licences

KaTeX est sous licence MIT (`vendor/katex/LICENSE`). Les polices Playwrite FR Moderne et Atkinson Hyperlegible ont leurs licences dans `polices/`.

La licence du cours et du code n'est pas encore choisie. Sans fichier `LICENSE`, les autres peuvent lire ce projet, mais pas le réutiliser librement.

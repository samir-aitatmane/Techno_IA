// Contenu pédagogique de chaque chapitre.
// Les formules sont en TeX entre $...$ (en ligne) ou $$...$$ (centrées).
//
// demo.etapes : à chaque étape l'élève choisit la bonne suite.
//   q = question, bon = bonne réponse, faux = mauvaises réponses,
//   ligne = ce qui s'écrit au tableau, dit = l'explication.
// quiz : [question, bonne réponse, [mauvaises réponses], explication]
// L'ordre des réponses est mélangé à l'affichage.

const R = String.raw;

const ETAGES = [
  { nom: 'Les outils', phrase: 'Écrire les données, mesurer une pente, une chance, une surprise', ch: [1, 2, 3, 4] },
  { nom: 'Apprendre', phrase: 'Tourner les boutons, et réussir sur des exemples jamais vus', ch: [5, 6, 7] },
  { nom: 'Les réseaux', phrase: 'Empiler des machines simples et leur donner la bonne forme', ch: [8, 9] },
  { nom: 'Les grandes familles', phrase: 'Ranger, douter, inventer, décider, parler', ch: [10, 11, 12, 13, 14] },
  { nom: 'Aller plus loin', phrase: 'S’entraîner, puis penser une IA juste et sûre', ch: [15, 16] }
];

const CHAPITRES = {
  1: {
    nom: 'Algèbre linéaire', sous: 'Ranger le monde dans des listes',
    image: ['Pour décrire un chat à un ordinateur, on lui donne une liste de nombres : 4 kilos, 4 pattes, 24 moustaches. Cette liste est un vecteur, comme une adresse sur une carte. Deux chats qui se ressemblent habitent près l’un de l’autre.', 'Une matrice est une machine : une flèche entre, une autre flèche sort. Elle peut étirer, tourner ou aplatir, mais elle garde toujours les lignes droites.'],
    idee: [R`Av=\lambda v`, 'La machine A étire la flèche v sans la faire tourner. Le facteur d’étirement λ est la valeur propre.'],
    mots: [['Vecteur', 'une liste de nombres, vue comme une flèche'], ['Déterminant', 'combien de fois la surface est multipliée'], ['Rang', 'le nombre de directions qui survivent à la machine']],
    demo: {
      titre: 'L’inégalité de Cauchy-Schwarz', enonce: R`Montrer que pour tous vecteurs $x$ et $y$ : $$|\langle x,y\rangle|\le\|x\|\,\|y\|$$`,
      etapes: [
        { q: 'On suppose y ≠ 0. De quoi peut-on être certain sans aucun calcul ?', bon: 'Le carré d’une longueur n’est jamais négatif', faux: ['Le produit scalaire n’est jamais négatif', 'Les deux vecteurs ont la même longueur'], ligne: R`$$\|x-ty\|^2\ge0\quad\text{pour tout réel }t$$`, dit: 'On regarde la distance entre x et un multiple de y. Une distance au carré est toujours positive ou nulle.' },
        { q: 'Comment faire apparaître le produit scalaire ?', bon: 'Développer le carré', faux: ['Prendre le logarithme', 'Dériver par rapport à x'], ligne: R`$$\|x\|^2-2t\langle x,y\rangle+t^2\|y\|^2\ge0$$`, dit: 'C’est la même formule que (a − b)², avec un produit scalaire à la place du produit.' },
        { q: 'L’inégalité est vraie pour tout t. Lequel choisir ?', bon: R`$t=\langle x,y\rangle/\|y\|^2$, qui rend l’expression la plus petite possible`, faux: [R`$t=0$, qui fait disparaître les termes gênants`, R`$t=1$, qui donne la forme la plus simple à lire`], ligne: R`$$t=\frac{\langle x,y\rangle}{\|y\|^2}\ \Longrightarrow\ \|x\|^2-\frac{\langle x,y\rangle^2}{\|y\|^2}\ge0$$`, dit: 'Plus l’expression est petite, plus l’inégalité est instructive. Avec t = 0, on aurait seulement ‖x‖² ≥ 0.' },
        { q: 'Comment conclure ?', bon: 'Multiplier par ‖y‖², puis prendre la racine carrée', faux: ['Diviser par ‖x‖², puis élever au carré', 'Ajouter ‖y‖² des deux côtés'], ligne: R`$$\langle x,y\rangle^2\le\|x\|^2\|y\|^2\ \Longrightarrow\ |\langle x,y\rangle|\le\|x\|\,\|y\|\quad\blacksquare$$`, dit: 'Si y = 0, les deux côtés valent 0, donc le résultat reste vrai.' }
      ]
    },
    quiz: [
      ['Que veut dire un déterminant nul ?', 'La machine écrase l’espace et perd de l’information', ['La machine ne change rien à la figure', 'La machine fait tourner la figure d’un quart de tour'], 'La surface devient nulle : plusieurs entrées donnent la même sortie, donc on ne peut pas revenir en arrière.'],
      ['Deux vecteurs ont un produit scalaire nul. Ils sont…', 'perpendiculaires, ou l’un d’eux est nul', ['parallèles et de même sens', 'forcément tous les deux nuls'], R`$\langle x,y\rangle=\|x\|\|y\|\cos\alpha$ : le cosinus de l’angle droit vaut 0.`],
      ['Une matrice symétrique a pour valeurs propres 3 et 1. Son déterminant vaut…', '3', ['4', '2'], 'Le déterminant est le produit des valeurs propres, et la trace leur somme.'],
      ['À quoi sert la SVD tronquée ?', 'À garder les directions qui comptent le plus', ['À rendre toute matrice inversible', 'À trier les lignes par ordre croissant'], 'C’est le théorème d’Eckart-Young : garder les plus grandes valeurs singulières donne la meilleure approximation de rang donné.']
    ]
  },
  2: {
    nom: 'Calcul différentiel', sous: 'Savoir dans quel sens tourner le bouton',
    image: ['Tu es sur une colline dans le brouillard. Avec ton pied, tu sens la pente : c’est la dérivée. S’il y a plusieurs directions, le gradient est la flèche qui montre où ça monte le plus.', 'Une équipe de cuisiniers rate un gâteau. On part du goût raté et on remonte la chaîne : chacun reçoit sa part de la faute, puis corrige. C’est la rétropropagation.'],
    idee: [R`\frac{\partial L}{\partial w}=\frac{\partial L}{\partial \hat y}\cdot\frac{\partial \hat y}{\partial w}`, 'L’effet du bouton w sur l’erreur est un produit d’effets, comme dans une chaîne de roues dentées.'],
    mots: [['Dérivée', 'la pente en un point'], ['Gradient', 'la flèche de plus forte montée'], ['Rétropropagation', 'le calcul de toutes les pentes en un seul retour']],
    demo: {
      titre: 'La formule de la rétropropagation', enonce: R`Un réseau calcule $z^{\ell+1}=W^{\ell+1}\sigma(z^{\ell})+b^{\ell+1}$. On note $\delta^{\ell}=\partial L/\partial z^{\ell}$. Montrer que $$\delta^{\ell}=\big((W^{\ell+1})^\top\delta^{\ell+1}\big)\odot\sigma'(z^{\ell})$$`,
      etapes: [
        { q: R`Par où $z_j^{\ell}$ agit-il sur l’erreur $L$ ?`, bon: 'Par tous les neurones de la couche suivante', faux: ['Seulement par le neurone j de la couche suivante', 'Directement, sans passer par une autre couche'], ligne: R`$$\delta_j^{\ell}=\sum_i\frac{\partial L}{\partial z_i^{\ell+1}}\cdot\frac{\partial z_i^{\ell+1}}{\partial z_j^{\ell}}$$`, dit: 'C’est la règle de la chaîne : on additionne les effets de tous les chemins.' },
        { q: R`Le premier facteur, $\partial L/\partial z_i^{\ell+1}$, a déjà un nom. Lequel ?`, bon: R`$\delta_i^{\ell+1}$, la faute de la couche suivante`, faux: [R`$W_{ij}^{\ell+1}$, le poids de la liaison`, R`$b_i^{\ell+1}$, le biais du neurone`], ligne: R`$$\delta_j^{\ell}=\sum_i\delta_i^{\ell+1}\cdot\frac{\partial z_i^{\ell+1}}{\partial z_j^{\ell}}$$`, dit: 'Tout l’intérêt est là : en partant de la fin, ce terme est déjà calculé.' },
        { q: R`Que vaut $\partial z_i^{\ell+1}/\partial z_j^{\ell}$ ?`, bon: R`$W_{ij}^{\ell+1}\,\sigma'(z_j^{\ell})$`, faux: [R`$W_{ij}^{\ell+1}\,\sigma(z_j^{\ell})$`, R`$W_{ij}^{\ell+1}+\sigma'(z_j^{\ell})$`], ligne: R`$$\delta_j^{\ell}=\sum_i\delta_i^{\ell+1}W_{ij}^{\ell+1}\,\sigma'(z_j^{\ell})$$`, dit: R`Dans $z_i^{\ell+1}=\sum_k W_{ik}\sigma(z_k)+b_i$, seul le terme $k=j$ dépend de $z_j$.` },
        { q: R`La somme $\sum_i W_{ij}\delta_i$ est une ligne de quel produit ?`, bon: R`$(W^{\ell+1})^\top\delta^{\ell+1}$, avec la transposée`, faux: [R`$W^{\ell+1}\delta^{\ell+1}$, sans la transposée`, R`$\delta^{\ell+1}(W^{\ell+1})^{-1}$, avec l’inverse`], ligne: R`$$\delta^{\ell}=\big((W^{\ell+1})^\top\delta^{\ell+1}\big)\odot\sigma'(z^{\ell})\quad\blacksquare$$`, dit: 'On somme sur le premier indice de W, donc on lit la matrice par colonnes : c’est la transposée. Le symbole ⊙ multiplie terme à terme.' }
      ]
    },
    quiz: [
      ['Le gradient en un point est la direction…', 'où la fonction monte le plus vite', ['où la fonction descend le plus vite', 'qui mène tout droit au minimum global'], 'Pour descendre, on prend donc l’opposé du gradient. Et il ne donne qu’une information locale.'],
      ['Pourquoi remonter depuis la sortie plutôt que partir de l’entrée ?', 'L’erreur est un seul nombre, alors une passe suffit', ['L’entrée est inconnue pendant l’apprentissage', 'Les matrices ne sont inversibles que dans ce sens'], 'Une passe en mode inverse donne toutes les dérivées d’une sortie. Le mode direct demanderait une passe par paramètre.'],
      ['En un point où le gradient est nul, la hessienne a une valeur propre positive et une négative. C’est…', 'un point selle', ['un minimum local', 'un maximum local'], 'Ça monte dans une direction et ça descend dans une autre, comme sur une selle de cheval.'],
      ['Un neurone ReLU a z = −3. Quel gradient laisse-t-il passer ?', 'Aucun', ['Le gradient entier', 'Le gradient multiplié par −3'], 'ReLU est plate pour z < 0, donc sa dérivée vaut 0 : le neurone est éteint.']
    ]
  },
  3: {
    nom: 'Probabilités', sous: 'Parler proprement du hasard',
    image: ['Un sac contient des billes. Tu ne sais pas laquelle va sortir, mais tu sais lesquelles sortent souvent. L’espérance est le centre des tirages, la variance dit s’ils sont serrés ou éparpillés.', 'Tu entends du bruit dans la cuisine. Avant, tu pensais que le chat dormait. Maintenant tu changes d’avis. La règle de Bayes dit de combien.'],
    idee: [R`p(\theta\mid x)=\frac{p(x\mid\theta)\,p(\theta)}{p(x)}`, 'Ce que je crois après = ce que je croyais avant, multiplié par la qualité de l’explication.'],
    mots: [['Espérance', 'la moyenne si on rejouait à l’infini'], ['Variance', 'l’éparpillement autour de la moyenne'], ['Vraisemblance', 'à quel point une histoire explique ce qu’on voit']],
    demo: {
      titre: 'L’inégalité de Tchebychev', enonce: R`$X$ a pour espérance $\mu$ et pour variance $\sigma^2$. Montrer que pour tout $t>0$ : $$\mathbb P(|X-\mu|\ge t)\le\frac{\sigma^2}{t^2}$$`,
      etapes: [
        { q: 'Commençons par une variable Z ≥ 0 et un seuil a > 0. Quelle inégalité est toujours vraie ?', bon: R`$a\cdot\mathbb 1[Z\ge a]\le Z$`, faux: [R`$a\cdot\mathbb 1[Z\ge a]\ge Z$`, R`$\mathbb 1[Z\ge a]\le a\cdot Z$`], ligne: R`$$a\cdot\mathbb 1[Z\ge a]\le Z$$`, dit: 'Si Z < a, le côté gauche vaut 0 et Z est positive. Si Z ≥ a, le côté gauche vaut a, qui est au plus Z.' },
        { q: 'Comment passer aux probabilités ?', bon: 'Prendre l’espérance des deux côtés', faux: ['Dériver les deux côtés par rapport à a', 'Prendre la variance des deux côtés'], ligne: R`$$\mathbb P(Z\ge a)\le\frac{\mathbb E[Z]}{a}\qquad\text{(Markov)}$$`, dit: 'L’espérance d’une indicatrice est une probabilité, et l’espérance respecte l’ordre.' },
        { q: 'Quelle variable positive Z choisir pour faire apparaître la variance ?', bon: R`$Z=(X-\mu)^2$`, faux: [R`$Z=X-\mu$`, R`$Z=|X|$`], ligne: R`$$\mathbb P\big((X-\mu)^2\ge a\big)\le\frac{\mathbb E[(X-\mu)^2]}{a}=\frac{\sigma^2}{a}$$`, dit: 'Son espérance est la variance, par définition.' },
        { q: 'Il reste à choisir a.', bon: R`$a=t^2$`, faux: [R`$a=t$`, R`$a=\sigma^2$`], ligne: R`$$\mathbb P(|X-\mu|\ge t)=\mathbb P\big((X-\mu)^2\ge t^2\big)\le\frac{\sigma^2}{t^2}\quad\blacksquare$$`, dit: 'Les deux événements sont les mêmes, car t est positif. Appliqué à une moyenne, ce résultat donne la loi des grands nombres.' }
      ]
    },
    quiz: [
      ['Pour être 10 fois plus précis avec une moyenne, il faut…', '100 fois plus de données', ['10 fois plus de données', '20 fois plus de données'], R`L’erreur décroît en $1/\sqrt n$.`],
      ['Une alarme fiable à 90 % sonne pour un événement très rare. L’événement est…', 'souvent peu probable malgré l’alarme', ['probable à 90 % exactement', 'certain dès qu’elle sonne deux fois'], 'C’est l’oubli du taux de base : les fausses alertes, même rares, peuvent être plus nombreuses que les vraies.'],
      ['Deux variables non corrélées sont-elles indépendantes ?', 'Pas toujours', ['Oui, toujours', 'Non, jamais'], R`Contre-exemple : $X\sim\mathcal N(0,1)$ et $Y=X^2$. C’est vrai si le couple est gaussien.`],
      ['Minimiser l’erreur quadratique revient à supposer un bruit…', 'gaussien', ['de Laplace', 'uniforme'], 'La log-vraisemblance gaussienne est, à une constante près, moins l’erreur quadratique.']
    ]
  },
  4: {
    nom: 'Théorie de l’information', sous: 'Mesurer la surprise',
    image: ['« Le soleil s’est levé » ne surprend personne. « Il neige en août » surprend beaucoup. L’information d’une nouvelle est sa surprise, et l’entropie est la surprise moyenne.', 'Si tu crois qu’une pièce est équilibrée alors qu’elle est truquée, tu es surpris plus souvent que nécessaire. La divergence KL mesure cette surprise en trop.'],
    idee: [R`H(p,q)=H(p)+\mathrm{KL}(p\,\|\,q)`, 'Surprise subie = surprise inévitable + surprise due à tes erreurs. Une IA ne peut réduire que la seconde.'],
    mots: [['Entropie', 'la surprise moyenne'], ['Divergence KL', 'la surprise en trop'], ['Entropie croisée', 'la note d’erreur des classifieurs et des LLM']],
    demo: {
      titre: 'KL n’est jamais négative', enonce: R`Montrer que $\mathrm{KL}(p\|q)=\mathbb E_{x\sim p}\big[\log\frac{p(x)}{q(x)}\big]\ge0$.`,
      etapes: [
        { q: 'Pour utiliser la concavité du logarithme, que regarde-t-on ?', bon: 'L’opposé, −KL, où le rapport est retourné', faux: ['Le carré de KL, qui est toujours positif', 'L’exponentielle de KL, qui supprime le log'], ligne: R`$$-\mathrm{KL}(p\|q)=\mathbb E_p\Big[\log\frac{q(x)}{p(x)}\Big]$$`, dit: 'Changer le signe d’un logarithme retourne la fraction.' },
        { q: 'Que dit l’inégalité de Jensen pour le logarithme, qui est concave ?', bon: R`$\mathbb E[\log Z]\le\log\mathbb E[Z]$`, faux: [R`$\mathbb E[\log Z]\ge\log\mathbb E[Z]$`, R`$\mathbb E[\log Z]=\log\mathbb E[Z]$`], ligne: R`$$\mathbb E_p\Big[\log\frac qp\Big]\le\log\mathbb E_p\Big[\frac qp\Big]$$`, dit: 'Pour une courbe en forme de colline, la moyenne des hauteurs est sous la hauteur du point moyen.' },
        { q: R`Que vaut $\mathbb E_p[q/p]$ ?`, bon: 'La somme des q(x) là où p(x) > 0, donc au plus 1', faux: ['La somme des p(x)², donc au moins 1', 'L’entropie de q, donc un nombre positif'], ligne: R`$$\mathbb E_p\Big[\frac qp\Big]=\sum_{p(x)>0}p(x)\frac{q(x)}{p(x)}\le1$$`, dit: 'Les p(x) se simplifient, et les probabilités de q totalisent 1.' },
        { q: 'Comment conclure ?', bon: 'log 1 = 0, donc −KL ≤ 0', faux: ['log 1 = 1, donc −KL ≤ 1', 'log 0 = 0, donc −KL = 0'], ligne: R`$$-\mathrm{KL}(p\|q)\le\log1=0\ \Longrightarrow\ \mathrm{KL}(p\|q)\ge0\quad\blacksquare$$`, dit: 'La stricte concavité du logarithme montre aussi que KL = 0 seulement si p = q.' }
      ]
    },
    quiz: [
      ['Quelle loi sur 8 issues a la plus grande entropie ?', 'La loi uniforme, avec 3 bits', ['La loi certaine, avec 8 bits', 'La loi uniforme, avec 8 bits'], R`$\log_2 8=3$ : il faut trois questions oui/non.`],
      ['Un classifieur donne 0,01 à la bonne classe. Sa perte est…', 'grande, environ 4,6', ['petite, environ 0,01', 'nulle, car la classe existe'], R`$-\ln 0{,}01\approx4{,}6$. Se tromper avec assurance coûte très cher.`],
      ['KL(p‖q) et KL(q‖p) sont…', 'différentes en général', ['toujours égales', 'toujours opposées'], 'KL n’est pas une distance : elle n’est pas symétrique.'],
      ['Entraîner un LLM à l’entropie croisée, c’est lui apprendre à…', 'être le moins surpris possible par le mot suivant', ['écrire les phrases les plus longues possible', 'choisir toujours le mot le plus rare'], 'C’est exactement maximiser la vraisemblance des textes lus.']
    ]
  },
  5: {
    nom: 'Optimisation', sous: 'Descendre la montagne dans le brouillard',
    image: ['Tu sens la pente, tu fais un petit pas vers le bas, tu recommences. Pas trop petit, sinon c’est interminable. Pas trop grand, sinon tu sautes par-dessus le creux.', 'Demander son avis à toute l’école prend des heures. Demander à 32 élèves au hasard donne une réponse un peu bruitée, mais tu avances beaucoup plus vite. C’est la descente stochastique.'],
    idee: [R`\theta_{t+1}=\theta_t-\eta\,\nabla L(\theta_t)`, 'Nouveaux boutons = anciens boutons, moins un petit pas dans le sens de la montée.'],
    mots: [['Pas η', 'la longueur de chaque enjambée'], ['Convexe', 'en forme de bol, avec un seul fond'], ['Inertie', 'l’élan gardé des pas précédents']],
    demo: {
      titre: 'Le lemme de descente', enonce: R`$f$ est $M$-lisse : $f(y)\le f(x)+\langle\nabla f(x),y-x\rangle+\frac M2\|y-x\|^2$. Montrer qu’un pas $\eta=1/M$ fait toujours baisser $f$ d’au moins $\frac1{2M}\|\nabla f(x)\|^2$.`,
      etapes: [
        { q: 'Quel point y faut-il choisir dans l’inégalité ?', bon: R`Le point après un pas : $y=x-\eta\nabla f(x)$`, faux: [R`Le minimum inconnu : $y=x^\star$`, R`Le point opposé : $y=x+\eta\nabla f(x)$`], ligne: R`$$y-x=-\eta\,\nabla f(x)$$`, dit: 'On veut comparer f avant et après un pas, donc on prend ces deux points.' },
        { q: 'Que devient le produit scalaire ?', bon: R`$-\eta\,\|\nabla f(x)\|^2$`, faux: [R`$+\eta\,\|\nabla f(x)\|^2$`, R`$-\eta^2\,\|\nabla f(x)\|$`], ligne: R`$$f(y)\le f(x)-\eta\|\nabla f(x)\|^2+\frac{M\eta^2}2\|\nabla f(x)\|^2$$`, dit: 'Un vecteur multiplié par lui-même donne sa longueur au carré. Le dernier terme est la pénalité due aux virages.' },
        { q: 'On factorise. Quel facteur obtient-on ?', bon: R`$\eta\big(1-\frac{M\eta}2\big)$`, faux: [R`$\eta\big(1+\frac{M\eta}2\big)$`, R`$\eta-\frac M2$`], ligne: R`$$f(y)\le f(x)-\eta\Big(1-\frac{M\eta}2\Big)\|\nabla f(x)\|^2$$`, dit: 'Ce facteur est positif seulement si η < 2/M. Au-delà, on n’a plus de garantie : c’est le zigzag, puis l’explosion.' },
        { q: 'On remplace η par 1/M.', bon: R`Le facteur devient $\frac1{2M}$`, faux: [R`Le facteur devient $\frac1M$`, 'Le facteur devient 0'], ligne: R`$$f(y)\le f(x)-\frac1{2M}\|\nabla f(x)\|^2\quad\blacksquare$$`, dit: 'Tant que la pente n’est pas nulle, l’erreur baisse. Et on n’a jamais supposé f convexe.' }
      ]
    },
    quiz: [
      ['La perte explose dès les premiers pas. Le plus probable est que…', 'le pas η est trop grand', ['le pas η est trop petit', 'la fonction est convexe'], 'On saute de plus en plus haut de l’autre côté de la vallée.'],
      ['Pourquoi une vallée très allongée ralentit-elle la descente ?', 'Le pas est limité par la direction raide, trop petit pour la plate', ['Le gradient y est toujours nul', 'La vallée allongée contient plusieurs minimums'], R`La vitesse dépend du conditionnement $\kappa=M/\mu$.`],
      ['Pour une fonction convexe, un point où le gradient est nul est…', 'un minimum global', ['un point selle', 'un minimum local seulement'], 'La courbe reste au-dessus de sa tangente, ici horizontale.'],
      ['Un mini-lot donne un gradient…', 'bruité mais juste en moyenne', ['toujours exact', 'faux en moyenne mais sans bruit'], 'C’est un estimateur sans biais. Son bruit diminue quand le lot grandit.']
    ]
  },
  6: {
    nom: 'Théorie de l’apprentissage', sous: 'Réussir l’examen après les exercices',
    image: ['Un élève qui apprend les réponses par cœur a 20 sur 20 aux exercices et 5 sur 20 à l’examen. On veut un élève qui comprend.', 'Donne-lui des réponses tirées à pile ou face. S’il arrive à les apprendre quand même, c’est qu’il peut apprendre n’importe quoi, donc son succès ne prouve rien.'],
    idee: [R`\text{erreur}=\text{biais}^2+\text{variance}+\text{bruit}`, 'Trop simple, on vise à côté. Trop souple, on s’éparpille. Le bruit, lui, reste toujours.'],
    mots: [['Risque', 'l’erreur moyenne à l’examen'], ['Sur-apprentissage', 'réciter au lieu de comprendre'], ['Dimension VC', 'le nombre de points que la classe sait colorier de toutes les façons']],
    demo: {
      titre: 'Biais et variance', enonce: R`$Y=f^\star(x)+\varepsilon$ avec $\mathbb E\varepsilon=0$ et $\operatorname{Var}\varepsilon=\sigma^2$, indépendant du modèle appris $\hat f$. Montrer que $$\mathbb E\big[(\hat f-Y)^2\big]=\text{biais}^2+\text{variance}+\sigma^2$$`,
      etapes: [
        { q: R`Quelle quantité ajouter et retrancher dans $\hat f-Y$ ?`, bon: R`$\mathbb E\hat f$, la prédiction moyenne`, faux: [R`$\sigma^2$, la variance du bruit`, R`$\hat f^2$, le carré de la prédiction`], ligne: R`$$\hat f-Y=(\hat f-\mathbb E\hat f)+(\mathbb E\hat f-f^\star)-\varepsilon$$`, dit: 'On fait apparaître trois écarts : l’éparpillement, l’erreur de visée et le bruit.' },
        { q: 'On élève au carré et on prend l’espérance. Que deviennent les produits croisés ?', bon: 'Ils ont tous une espérance nulle', faux: ['Ils s’ajoutent et doublent la variance', 'Ils sont égaux au biais au carré'], ligne: R`$$\mathbb E\big[(\hat f-\mathbb E\hat f)(\mathbb E\hat f-f^\star)\big]=0,\quad \mathbb E[\varepsilon\,(\cdots)]=0$$`, dit: R`$\mathbb E\hat f-f^\star$ est un nombre fixe, et $\hat f-\mathbb E\hat f$ est de moyenne nulle. Le bruit est centré et indépendant.` },
        { q: R`Comment s’appelle $\mathbb E[(\hat f-\mathbb E\hat f)^2]$ ?`, bon: 'La variance du modèle appris', faux: ['Le biais au carré du modèle appris', 'Le risque empirique du modèle appris'], ligne: R`$$\underbrace{(\mathbb E\hat f-f^\star)^2}_{\text{biais}^2}+\underbrace{\operatorname{Var}(\hat f)}_{\text{variance}}+\underbrace{\mathbb E[\varepsilon^2]}_{\sigma^2}\quad\blacksquare$$`, dit: 'C’est la définition même de la variance. Le terme σ² ne dépend pas du modèle : aucun apprentissage ne peut le supprimer.' }
      ]
    },
    quiz: [
      ['Très bon aux exercices, mauvais à l’examen. C’est…', 'du sur-apprentissage', ['du sous-apprentissage', 'un biais trop élevé'], 'Le modèle a une variance trop forte : il a retenu le bruit.'],
      ['On compare 100 modèles sur le jeu de test et on garde le meilleur. Son score est…', 'trop optimiste', ['trop pessimiste', 'sans aucun biais'], 'Parmi 100 essais, l’un a eu de la chance. Il faut choisir sur un jeu de validation.'],
      ['Le théorème « no free lunch » dit que…', 'sans hypothèse sur le monde, on ne peut pas généraliser', ['les gros modèles coûtent toujours trop cher', 'il existe un algorithme meilleur que tous les autres'], 'Apprendre demande un biais inductif, c’est-à-dire un pari sur la forme du monde.'],
      ['La double descente montre que…', 'l’erreur peut redescendre quand le modèle devient très grand', ['l’erreur descend toujours deux fois par passage', 'il faut diviser le pas par deux en cours de route'], 'Au-delà du seuil d’interpolation, l’algorithme choisit parmi une infinité de solutions, souvent la plus douce.']
    ]
  },
  7: {
    nom: 'Modèles linéaires et noyaux', sous: 'Tracer la bonne frontière',
    image: ['Des punaises sont plantées sur un tableau. Tu cherches la règle droite qui passe au plus près de toutes : c’est la régression.', 'Des billes rouges sont au centre d’une table, des bleues autour. Aucune règle ne les sépare. Tape sous la table : les rouges sautent plus haut, et une feuille de papier les sépare. C’est l’astuce du noyau.'],
    idee: [R`\hat w=(X^\top X)^{-1}X^\top y`, 'La meilleure droite se calcule en une seule formule, sans tâtonner.'],
    mots: [['Moindres carrés', 'rendre minimale la surface des carrés d’erreur'], ['Ridge', 'préférer les petits coefficients'], ['Noyau', 'un produit scalaire calculé dans un espace caché']],
    demo: {
      titre: 'L’équation de la meilleure droite', enonce: R`Trouver le $w$ qui minimise $f(w)=\|Xw-y\|^2$, quand $X^\top X$ est inversible.`,
      etapes: [
        { q: 'La fonction f est convexe. Que chercher ?', bon: 'Un point où le gradient est nul', faux: ['Un point où f vaut exactement zéro', 'Un point où la hessienne est nulle'], ligne: R`$$\nabla f(\hat w)=0$$`, dit: 'Pour une fonction convexe, tout point critique est un minimum global. f(w) = 0 serait en général impossible.' },
        { q: R`Quel est le gradient de $\|Xw-y\|^2$ ?`, bon: R`$2X^\top(Xw-y)$`, faux: [R`$2X(Xw-y)$`, R`$2(Xw-y)$`], ligne: R`$$\nabla f(w)=2X^\top(Xw-y)$$`, dit: 'Contrôle par les tailles : w a d composantes et Xw − y en a n. Seule Xᵀ, de taille d × n, donne un vecteur de taille d.' },
        { q: 'On annule le gradient. Qu’obtient-on ?', bon: R`$X^\top X\,\hat w=X^\top y$`, faux: [R`$X\hat w=y$`, R`$XX^\top\hat w=Xy$`], ligne: R`$$X^\top X\,\hat w=X^\top y$$`, dit: 'Ce sont les équations normales. Xŵ = y n’a en général pas de solution : les punaises ne sont pas alignées.' },
        { q: R`Que dit géométriquement $X^\top(y-X\hat w)=0$ ?`, bon: 'L’erreur est perpendiculaire à toutes les colonnes de X', faux: ['L’erreur est parallèle à toutes les colonnes de X', 'L’erreur est égale à zéro pour chaque exemple'], ligne: R`$$\hat w=(X^\top X)^{-1}X^\top y\quad\blacksquare$$`, dit: 'Xŵ est l’ombre de y sur l’espace des colonnes, au sens de la projection orthogonale.' }
      ]
    },
    quiz: [
      ['Que fait la pénalité ridge quand λ devient très grand ?', 'Elle ramène tous les coefficients vers zéro', ['Elle rend tous les coefficients très grands', 'Elle supprime toute erreur d’entraînement'], 'Le modèle devient presque constant : beaucoup de biais, peu de variance.'],
      ['Quelle pénalité donne des coefficients exactement nuls ?', R`Le lasso, avec $\|w\|_1$`, [R`Ridge, avec $\|w\|_2^2$`, 'Aucune des deux ne peut le faire'], 'Le losange du lasso a des pointes sur les axes.'],
      ['Dans un SVM, les vecteurs de support sont…', 'les points au bord de la marge ou qui la violent', ['les points les plus éloignés de la frontière', 'les moyennes de chaque classe'], 'Retirer les autres points ne changerait pas la frontière.'],
      ['Une forêt aléatoire réduit surtout…', 'la variance', ['le biais', 'le bruit du monde'], 'On moyenne des arbres peu corrélés entre eux.']
    ]
  },
  8: {
    nom: 'Réseaux de neurones', sous: 'Empiler des machines simples',
    image: ['Un neurone est un petit juge. Il écoute plusieurs avis, donne plus de poids à certains, additionne, puis décide s’il parle.', 'Un réseau, ce sont des étages de juges. Les premiers voient des traits, les suivants des oreilles, les derniers un chat.'],
    idee: [R`a=\sigma(Wx+b)`, 'Mélanger, ajouter un seuil, puis plier. Sans le pli σ, cent étages ne vaudraient pas mieux qu’un seul.'],
    mots: [['Activation', 'le pli qui rend le réseau souple'], ['Couche cachée', 'un étage intermédiaire'], ['Initialisation', 'le réglage de départ des boutons, au hasard']],
    demo: {
      titre: 'L’initialisation de He', enonce: R`Une couche ReLU a $N$ entrées. Les poids sont indépendants, centrés, de variance $v$. Trouver $v$ pour que le signal garde la même variance d’une couche à l’autre.`,
      etapes: [
        { q: R`$z=\sum_{j=1}^N W_ja_j$, avec des termes centrés et non corrélés. Que vaut $\operatorname{Var}(z)$ ?`, bon: 'La somme des variances des termes', faux: ['Le produit des variances des termes', 'La plus grande variance parmi les termes'], ligne: R`$$\operatorname{Var}(z)=\sum_{j=1}^N\operatorname{Var}(W_ja_j)$$`, dit: 'Les poids sont indépendants et centrés, donc les termes croisés s’annulent.' },
        { q: R`$W_j$ est centré et indépendant de $a_j$. Que vaut $\operatorname{Var}(W_ja_j)$ ?`, bon: R`$v\cdot\mathbb E[a_j^2]$`, faux: [R`$v\cdot(\mathbb E a_j)^2$`, R`$v+\operatorname{Var}(a_j)$`], ligne: R`$$\operatorname{Var}(z)=N\,v\,\mathbb E[a^2]$$`, dit: R`Comme $\mathbb E[W_ja_j]=0$, la variance est $\mathbb E[W_j^2a_j^2]=\mathbb E[W_j^2]\,\mathbb E[a_j^2]$.` },
        { q: R`$a=\mathrm{ReLU}(z')$ avec $z'$ symétrique autour de 0. Que vaut $\mathbb E[a^2]$ ?`, bon: R`La moitié de $\operatorname{Var}(z')$`, faux: [R`Le double de $\operatorname{Var}(z')$`, R`Exactement $\operatorname{Var}(z')$`], ligne: R`$$\mathbb E[a^2]=\tfrac12\operatorname{Var}(z')$$`, dit: 'ReLU met à zéro la moitié négative. Par symétrie, il reste exactement la moitié de la somme des carrés.' },
        { q: 'Quelle condition garde la variance constante ?', bon: R`$N\,v\cdot\frac12=1$`, faux: [R`$N\,v=1$`, R`$N+v=2$`], ligne: R`$$\operatorname{Var}(z)=\frac{Nv}2\operatorname{Var}(z')\ \Longrightarrow\ v=\frac2N\quad\blacksquare$$`, dit: 'Si le facteur valait 0,5 au lieu de 1, il ne resterait qu’un milliardième de la variance après 30 couches.' }
      ]
    },
    quiz: [
      ['Pourquoi faut-il une activation non linéaire ?', 'Sinon plusieurs couches équivalent à une seule', ['Sinon les poids ne peuvent pas être négatifs', 'Sinon le réseau ne peut pas être dérivé'], R`$W_2(W_1x)=(W_2W_1)x$ : le produit de deux matrices est une matrice.`],
      ['Que dit le théorème d’approximation universelle ?', 'Un réseau assez large peut approcher toute fonction continue sur un compact', ['La descente de gradient trouve toujours la meilleure solution', 'Un réseau à deux neurones suffit pour toute tâche'], 'Il ne dit ni combien de neurones il faut, ni comment les trouver.'],
      ['Tous les poids sont mis à zéro au départ. Que se passe-t-il ?', 'Les neurones d’une couche restent tous identiques', ['Le réseau apprend plus vite que d’habitude', 'Le réseau devient exactement convexe'], 'Ils reçoivent tous le même gradient. Le hasard brise cette symétrie.'],
      ['À quoi sert une connexion résiduelle ?', 'À donner au gradient un chemin direct', ['À diviser par deux le nombre de poids', 'À rendre la sortie toujours positive'], R`La jacobienne devient $I+J$ : le terme $I$ laisse passer le signal.`]
    ]
  },
  9: {
    nom: 'Architectures', sous: 'Donner au réseau la bonne forme',
    image: ['Tu cherches un personnage dans un grand dessin avec une petite loupe. C’est la même loupe partout : pas besoin de réapprendre dans chaque coin. C’est la convolution.', 'Dans une bibliothèque, tu arrives avec une question. Chaque livre porte une étiquette et un contenu. Tu mélanges les contenus, surtout ceux dont l’étiquette répond à ta question. C’est l’attention.'],
    idee: [R`\operatorname{softmax}\!\Big(\frac{QK^\top}{\sqrt{d_k}}\Big)V`, 'Comparer les questions aux étiquettes, transformer en pourcentages, puis mélanger les contenus.'],
    mots: [['Question, clé, valeur', 'ce que je cherche, ce que j’annonce, ce que je donne'], ['Équivariance', 'décaler l’entrée décale la sortie'], ['Masque causal', 'interdire de lire la suite']],
    demo: {
      titre: 'Pourquoi diviser par √d', enonce: R`Les composantes de $q$ et $k$ (dimension $d$) sont indépendantes, centrées, de variance 1. Montrer que $\langle q,k\rangle/\sqrt d$ a pour variance 1.`,
      etapes: [
        { q: R`Quelle est la moyenne de $q_ik_i$ ?`, bon: 'Zéro, car les deux sont indépendants et centrés', faux: ['Un, car les deux ont une variance de 1', 'd, car il y a d composantes'], ligne: R`$$\mathbb E[q_ik_i]=\mathbb E[q_i]\,\mathbb E[k_i]=0$$`, dit: 'L’espérance d’un produit de variables indépendantes est le produit des espérances.' },
        { q: R`Et la variance de $q_ik_i$ ?`, bon: R`$\mathbb E[q_i^2]\,\mathbb E[k_i^2]=1$`, faux: [R`$\mathbb E[q_i^2]+\mathbb E[k_i^2]=2$`, R`$(\mathbb E[q_i]\,\mathbb E[k_i])^2=0$`], ligne: R`$$\operatorname{Var}(q_ik_i)=\mathbb E[q_i^2k_i^2]=1$$`, dit: 'La moyenne est nulle, donc la variance est l’espérance du carré.' },
        { q: R`Quelle est la variance de la somme $\langle q,k\rangle$ ?`, bon: 'd, car on additionne d termes indépendants', faux: ['1, car chaque terme a une variance de 1', 'd², car il y a d × d produits'], ligne: R`$$\operatorname{Var}(\langle q,k\rangle)=\sum_{i=1}^d1=d$$`, dit: 'Les scores grandissent donc avec la dimension, comme √d.' },
        { q: R`Quel est l’effet d’une division par $c$ sur la variance ?`, bon: R`Elle est divisée par $c^2$`, faux: [R`Elle est divisée par $c$`, 'Elle ne change pas'], ligne: R`$$\operatorname{Var}\Big(\frac{\langle q,k\rangle}{\sqrt d}\Big)=\frac d{(\sqrt d)^2}=1\quad\blacksquare$$`, dit: 'Sans cette division, le softmax deviendrait presque « tout ou rien » et son gradient s’éteindrait.' }
      ]
    },
    quiz: [
      ['Une convolution 3 × 3 (un canal, sans biais) sur une image de 1 000 × 1 000 a combien de poids ?', '9', ['1 000 000', '9 000 000'], 'Le même filtre glisse partout.'],
      ['Sans encodage de position, l’attention…', 'ne voit pas l’ordre des mots', ['ne peut pas comparer deux mots', 'lit toujours de droite à gauche'], 'Permuter les mots permute simplement les sorties.'],
      ['Le masque causal sert à…', 'empêcher un mot de regarder les suivants', ['supprimer les mots les moins fréquents', 'forcer chaque mot à s’écouter lui-même'], 'On met −∞ sur les scores du futur : leur poids devient nul après le softmax.'],
      ['Si le texte est deux fois plus long, le tableau des scores d’attention est…', 'quatre fois plus grand', ['deux fois plus grand', 'de la même taille'], R`Il a $n^2$ cases.`]
    ]
  },
  10: {
    nom: 'Apprentissage non supervisé', sous: 'Ranger sans qu’on te dise comment',
    image: ['Tu veux photographier un poisson plat. De face, on ne voit qu’un trait. De profil, on voit tout. L’analyse en composantes principales trouve le meilleur angle de photo.', 'On place des maîtresses dans la cour. Chaque élève va vers la plus proche, puis chaque maîtresse se met au milieu de son groupe. On recommence jusqu’à ce que plus personne ne bouge.'],
    idee: [R`J=\sum_i\|x_i-\mu_{c_i}\|^2`, 'Le coût est la somme des distances au carré entre chaque point et le centre de son groupe.'],
    mots: [['Centre', 'la moyenne d’un groupe'], ['Composante principale', 'la direction où les données s’étalent le plus'], ['Variable cachée', 'l’information qu’on ne voit pas mais qu’on devine']],
    demo: {
      titre: 'k-means s’arrête toujours', enonce: R`Montrer que l’algorithme des k-moyennes s’arrête après un nombre fini d’étapes. (Un point ne change de groupe que s’il y gagne strictement.)`,
      etapes: [
        { q: 'Chaque point va vers le centre le plus proche. Que fait le coût J ?', bon: 'Il ne peut pas augmenter', faux: ['Il ne peut pas diminuer', 'Il augmente puis diminue'], ligne: R`$$J(c^{\text{nouveau}},\mu)\le J(c,\mu)$$`, dit: 'Chaque terme de la somme est remplacé par un terme plus petit ou égal.' },
        { q: R`Quel point $m$ minimise $\sum_{i\in G}\|x_i-m\|^2$ ?`, bon: 'La moyenne du groupe G', faux: ['Le point de G le plus central', 'La médiane de chaque coordonnée'], ligne: R`$$2\sum_{i\in G}(m-x_i)=0\ \Longrightarrow\ m=\frac1{|G|}\sum_{i\in G}x_i$$`, dit: 'Le gradient s’annule en la moyenne, et la fonction est convexe.' },
        { q: 'Donc, quand on déplace les centres…', bon: 'J ne peut pas augmenter non plus', faux: ['J reste toujours exactement constant', 'J peut remonter un peu'], ligne: R`$$J(c,\mu^{\text{nouveau}})\le J(c,\mu)$$`, dit: 'Les deux étapes font baisser le coût, ou le laissent tel quel.' },
        { q: 'Pourquoi cela ne peut-il pas durer éternellement ?', bon: 'Il existe un nombre fini de façons de répartir les points', faux: ['Les nombres réels finissent toujours par se répéter', 'Le coût J est un nombre entier positif'], ligne: R`$$\text{au plus }k^n\text{ répartitions, et }J\text{ baisse strictement à chaque changement}\quad\blacksquare$$`, dit: 'On ne revient jamais sur une ancienne répartition. Mais le résultat final peut n’être qu’un minimum local.' }
      ]
    },
    quiz: [
      ['Le premier axe d’une ACP est la direction…', 'de plus grande variance', ['de plus petite variance', 'de la moyenne des données'], 'C’est le vecteur propre de plus grande valeur propre de la covariance.'],
      ['k-means trouve-t-il toujours le meilleur regroupement ?', 'Non, cela dépend des centres de départ', ['Oui, car le coût diminue toujours', 'Oui, dès que k est assez grand'], 'Il s’arrête dans un minimum local. On relance donc plusieurs fois.'],
      ['Dans l’algorithme EM, l’étape E consiste à…', 'estimer à quel groupe appartient chaque point', ['effacer les points trop éloignés', 'choisir le nombre de groupes'], 'L’étape M met ensuite à jour le portrait de chaque groupe.'],
      ['Sur un dessin t-SNE, à quoi se fier d’abord ?', 'Aux voisinages proches', ['À la distance entre les paquets', 'À la taille des paquets'], 'La méthode préserve surtout les voisins. Les grandes distances peuvent tromper.']
    ]
  },
  11: {
    nom: 'Inférence bayésienne', sous: 'Savoir dire « je ne suis pas sûr »',
    image: ['Au lieu d’écouter un seul expert, tu écoutes tous les experts, et tu fais plus confiance à ceux qui ont eu raison jusqu’ici.', 'On tend des élastiques souples entre des punaises. Près d’une punaise, on sait où passe l’élastique. Loin d’elles, il peut être n’importe où.'],
    idee: [R`\text{après}\ \propto\ \text{vraisemblance}\times\text{avant}`, 'On multiplie, puis on ajuste pour que le total fasse 100 %.'],
    mots: [['A priori', 'ce que je crois avant de voir'], ['A posteriori', 'ce que je crois après avoir vu'], ['Processus gaussien', 'une loi de probabilité sur des courbes entières']],
    demo: {
      titre: 'Metropolis-Hastings respecte la loi cible', enonce: R`On propose $x'\sim q(\cdot|x)$ et on l’accepte avec probabilité $\alpha(x,x')=\min\Big(1,\frac{\pi(x')q(x|x')}{\pi(x)q(x'|x)}\Big)$. Montrer que $\pi$ est conservée.`,
      etapes: [
        { q: 'Quelle propriété simple suffit à prouver que π est conservée ?', bon: 'L’équilibre détaillé : autant de passages de x vers x′ que de x′ vers x', faux: ['La symétrie de la cible : π(x) = π(x′) pour tous x et x′', 'Le déterminisme : chaque point a un seul successeur possible'], ligne: R`$$\text{But : }\pi(x)\,P(x\to x')=\pi(x')\,P(x'\to x)$$`, dit: 'Si les échanges s’équilibrent deux à deux, la répartition globale ne bouge plus.' },
        { q: R`Pour $x\ne x'$, que vaut $P(x\to x')$ ?`, bon: 'La probabilité de proposer x′, fois celle de l’accepter', faux: ['La probabilité de proposer x′, plus celle de l’accepter', 'La probabilité d’accepter x′, divisée par celle de proposer'], ligne: R`$$P(x\to x')=q(x'|x)\,\alpha(x,x')$$`, dit: 'Il faut que les deux événements arrivent l’un après l’autre.' },
        { q: R`On multiplie par $\pi(x)$ et on rentre dans le minimum. Qu’obtient-on ?`, bon: R`$\min\big(\pi(x)q(x'|x),\ \pi(x')q(x|x')\big)$`, faux: [R`$\max\big(\pi(x)q(x'|x),\ \pi(x')q(x|x')\big)$`, R`$\pi(x)q(x'|x)+\pi(x')q(x|x')$`], ligne: R`$$\pi(x)q(x'|x)\alpha(x,x')=\min\big(\pi(x)q(x'|x),\ \pi(x')q(x|x')\big)$$`, dit: 'Multiplier un minimum par un nombre positif multiplie chacun de ses deux termes.' },
        { q: 'Que remarque-t-on dans cette expression ?', bon: 'Elle ne change pas quand on échange x et x′', faux: ['Elle est toujours égale à 1', 'Elle ne dépend pas de la cible π'], ligne: R`$$\pi(x)P(x\to x')=\pi(x')P(x'\to x)\quad\blacksquare$$`, dit: 'En intégrant sur x, on obtient que π est invariante. Et la constante inconnue de π se simplifie dans le rapport.' }
      ]
    },
    quiz: [
      ['A priori uniforme, 3 piles sur 3 lancers. La probabilité prédite de pile est…', '4/5', ['1', '1/2'], R`Moyenne d’une loi Bêta(4, 1) : $\frac{4}{5}$. Bayes ne conclut pas trop vite.`],
      ['Loin de toute mesure, un processus gaussien (noyau RBF) prédit…', 'sa moyenne de départ, avec un grand doute', ['la dernière valeur mesurée, sans doute', 'une valeur infinie, avec un doute nul'], 'Il avoue qu’il ne sait pas.'],
      ['Collecter plus de données réduit l’incertitude…', 'épistémique', ['aléatoire', 'des deux sortes, jusqu’à zéro'], 'L’incertitude aléatoire vient du monde lui-même : elle reste.'],
      ['Pourquoi utiliser MCMC ?', 'Parce que la constante de normalisation est souvent incalculable', ['Parce que c’est toujours plus rapide que le variationnel', 'Parce qu’il donne la solution exacte en un pas'], 'MCMC n’a besoin de π qu’à une constante près.']
    ]
  },
  12: {
    nom: 'Modèles génératifs', sous: 'Apprendre à inventer',
    image: ['Laisse tomber une goutte d’encre dans l’eau : le dessin se brouille jusqu’au gris. On apprend à la machine à passer le film à l’envers, une image à la fois. C’est la diffusion.', 'Un faussaire peint de faux tableaux, un détective cherche les faux. Chacun rend l’autre meilleur. C’est un réseau antagoniste.'],
    idee: [R`x_t=\sqrt{A_t}\,x_0+\sqrt{1-A_t}\,\varepsilon`, 'L’image brouillée est un mélange : un peu de l’image d’origine, un peu de bruit.'],
    mots: [['Bruit', 'du hasard pur, sans aucune forme'], ['Score', 'la flèche vers les images plus plausibles'], ['Espace latent', 'le carnet de résumés où les images sont rangées']],
    demo: {
      titre: 'Le raccourci de la diffusion', enonce: R`À chaque étape, $x_t=\sqrt{\alpha_t}\,x_{t-1}+\sqrt{1-\alpha_t}\,\varepsilon_t$ avec $\varepsilon_t\sim\mathcal N(0,I)$ indépendants. On pose $A_t=\alpha_1\cdots\alpha_t$. Montrer que $x_t$ a la même loi que $\sqrt{A_t}\,x_0+\sqrt{1-A_t}\,\varepsilon$.`,
      etapes: [
        { q: 'La formule parle de chaque étape t. Quelle méthode choisir ?', bon: 'La récurrence sur t', faux: ['Le raisonnement par l’absurde', 'La dérivation par rapport à t'], ligne: R`$$t=1:\quad x_1=\sqrt{\alpha_1}\,x_0+\sqrt{1-\alpha_1}\,\varepsilon_1,\qquad A_1=\alpha_1\ \checkmark$$`, dit: 'Au premier pas, la formule est exactement la définition.' },
        { q: R`On suppose la formule vraie au rang $t-1$. Que fait-on ?`, bon: R`On remplace $x_{t-1}$ par sa formule dans $x_t$`, faux: [R`On remplace $x_0$ par zéro dans $x_t$`, 'On prend le logarithme de la définition'], ligne: R`$$x_t=\sqrt{\alpha_tA_{t-1}}\,x_0+\sqrt{\alpha_t(1-A_{t-1})}\,\varepsilon'+\sqrt{1-\alpha_t}\,\varepsilon_t$$`, dit: R`Le premier coefficient vaut déjà $\sqrt{A_t}$, car $\alpha_tA_{t-1}=A_t$.` },
        { q: 'Il reste deux bruits gaussiens indépendants. Leur somme est…', bon: 'gaussienne, et les variances s’ajoutent', faux: ['gaussienne, et les écarts-types s’ajoutent', 'uniforme, d’après le théorème central limite'], ligne: R`$$\text{variance}=\alpha_t(1-A_{t-1})+(1-\alpha_t)$$`, dit: 'Ce sont bien les variances, et non les écarts-types, qui s’additionnent.' },
        { q: 'On simplifie cette variance.', bon: R`$1-\alpha_tA_{t-1}=1-A_t$`, faux: [R`$1+\alpha_tA_{t-1}=1+A_t$`, R`$\alpha_t-A_{t-1}$`], ligne: R`$$\alpha_t-\alpha_tA_{t-1}+1-\alpha_t=1-A_t\quad\blacksquare$$`, dit: 'On peut donc sauter directement à n’importe quel niveau de bruit. C’est ce qui rend l’entraînement rapide.' }
      ]
    },
    quiz: [
      ['Pendant l’entraînement d’un modèle de diffusion, le réseau apprend à…', 'deviner le bruit ajouté à l’image', ['classer les images par catégorie', 'compresser l’image en un seul nombre'], 'Une simple erreur quadratique entre vrai bruit et bruit prédit.'],
      ['Pourquoi les images d’un VAE simple sont-elles souvent floues ?', 'Il fait la moyenne de plusieurs images possibles', ['Il oublie toujours les couleurs', 'Il travaille avec trop peu de bruit'], 'La meilleure réponse pour l’erreur quadratique est la moyenne conditionnelle.'],
      ['Dans un GAN parfaitement équilibré, le détective répond…', '1/2 partout', ['1 partout', '0 partout'], R`$D^\star=\frac{p}{p+q}$, qui vaut 1/2 quand $p=q$.`],
      ['Que fait un guidage plus fort ?', 'Il suit mieux la consigne, avec moins de variété', ['Il donne plus de variété, en ignorant la consigne', 'Il supprime le besoin d’entraîner le réseau'], 'On exagère l’effet de la consigne à chaque pas.']
    ]
  },
  13: {
    nom: 'Apprentissage par renforcement', sous: 'Apprendre par l’essai et la récompense',
    image: ['Un chiot essaie des choses. Parfois il reçoit un biscuit, parfois rien. Il doit deviner quelles actions mènent aux biscuits, même longtemps après.', 'La valeur d’une case du jeu, c’est la récompense de la case plus la valeur de la case suivante, un peu diminuée. La bonne nouvelle remonte de case en case, comme une rumeur.'],
    idee: [R`V(s)=\max_a\big[r(s,a)+\gamma V(s')\big]`, 'Valeur d’ici = meilleure récompense tout de suite + un peu moins que la valeur d’après.'],
    mots: [['Politique', 'la règle qui dit quoi faire dans chaque situation'], ['Escompte γ', 'la patience : combien vaut demain'], ['Exploration', 'essayer du nouveau pour ne rien rater']],
    demo: {
      titre: 'L’équation de Bellman a une seule solution', enonce: R`On pose $(\mathcal TV)(s)=\max_a\big[r(s,a)+\gamma\sum_{s'}P(s'|s,a)V(s')\big]$ avec $0\le\gamma<1$. Montrer que $\mathcal T$ a un unique point fixe.`,
      etapes: [
        { q: 'Quel théorème donne un point fixe unique ?', bon: 'Le théorème de Banach, pour une contraction', faux: ['Le théorème de Pythagore, pour une projection', 'Le théorème central limite, pour une somme'], ligne: R`$$\text{But : }\|\mathcal TU-\mathcal TV\|_\infty\le\gamma\,\|U-V\|_\infty$$`, dit: 'Une contraction rapproche toujours deux points. En la répétant, tout se resserre vers un seul.' },
        { q: 'Comment comparer deux maximums ?', bon: R`$|\max f-\max g|\le\max|f-g|$`, faux: [R`$|\max f-\max g|\ge\max|f-g|$`, R`$\max f-\max g=\max(f-g)$`], ligne: R`$$|(\mathcal TU)(s)-(\mathcal TV)(s)|\le\max_a\Big|\gamma\sum_{s'}P(s'|s,a)\big(U(s')-V(s')\big)\Big|$$`, dit: 'Les récompenses r(s, a) sont les mêmes des deux côtés : elles disparaissent.' },
        { q: 'Comment majorer la somme pondérée ?', bon: 'Une moyenne d’écarts est au plus le plus grand écart', faux: ['Une moyenne d’écarts est toujours égale à zéro', 'Une moyenne d’écarts est au moins le plus grand écart'], ligne: R`$$\sum_{s'}P(s'|s,a)\,|U(s')-V(s')|\le\|U-V\|_\infty$$`, dit: 'Les probabilités sont positives et totalisent 1.' },
        { q: 'Que reste-t-il, et pourquoi est-ce suffisant ?', bon: 'Un facteur γ < 1, donc une contraction', faux: ['Un facteur 1, donc une rotation', 'Un facteur 1/γ, donc une expansion'], ligne: R`$$\|\mathcal TU-\mathcal TV\|_\infty\le\gamma\|U-V\|_\infty,\quad\gamma<1\quad\blacksquare$$`, dit: 'Après k tours, l’erreur est au plus γᵏ fois l’erreur de départ. C’est la rumeur qui se propage dans le labo.' }
      ]
    },
    quiz: [
      ['Avec γ proche de 0, l’agent est…', 'impatient : il ne regarde que la récompense immédiate', ['patient : il planifie très loin', 'incapable de recevoir une récompense'], 'Avec γ = 0,99, il regarde environ 100 pas devant lui.'],
      ['Pourquoi faut-il parfois agir au hasard ?', 'Pour découvrir une meilleure option encore inconnue', ['Pour réduire la récompense totale', 'Pour rendre l’environnement déterministe'], 'C’est le dilemme entre explorer et exploiter.'],
      ['Que fait le gradient de politique ?', 'Il rend plus probables les actions qui ont bien marché', ['Il rend toutes les actions équiprobables', 'Il calcule le modèle exact de l’environnement'], R`Il suit $\mathbb E[G\,\nabla\log\pi]$.`],
      ['Soustraire une « baseline » sert à…', 'réduire la variance sans ajouter de biais', ['augmenter toutes les récompenses', 'supprimer le besoin d’explorer'], R`Car $\mathbb E[\nabla\log\pi(a|s)]=0$.`]
    ]
  },
  14: {
    nom: 'Grands modèles de langage', sous: 'Deviner le mot suivant, très bien',
    image: ['« Il était une… » : tu as déjà dit « fois » dans ta tête. Un grand modèle de langage joue à ce jeu des milliards de fois. Pour bien deviner, il finit par apprendre la grammaire, des faits et des raisonnements.', 'Ensuite, on lui montre deux réponses et un humain désigne la meilleure. Il apprend ainsi à répondre comme on le souhaite.'],
    idee: [R`p(\text{texte})=\prod_tp(w_t\mid w_1,\dots,w_{t-1})`, 'La probabilité d’un texte est le produit des probabilités de chaque mot, sachant les précédents.'],
    mots: [['Token', 'un morceau de mot'], ['Température', 'le degré d’audace dans le choix du mot'], ['Perplexité', 'entre combien de mots le modèle hésite']],
    demo: {
      titre: 'Le décodage spéculatif ne triche pas', enonce: R`Un petit modèle propose un mot $y\sim q$. On l’accepte avec probabilité $\min(1,p(y)/q(y))$. Sinon, on tire selon la loi proportionnelle à $\max(p-q,0)$. Montrer que le mot final suit exactement la loi $p$ du grand modèle.`,
      etapes: [
        { q: 'Quelle est la probabilité de proposer y, puis de l’accepter ?', bon: R`$\min(q(y),\,p(y))$`, faux: [R`$\max(q(y),\,p(y))$`, R`$q(y)\cdot p(y)$`], ligne: R`$$q(y)\cdot\min\Big(1,\frac{p(y)}{q(y)}\Big)=\min\big(q(y),p(y)\big)$$`, dit: 'On multiplie les deux probabilités et on rentre q(y) dans le minimum.' },
        { q: R`Quelle est la probabilité totale de refus $\rho$ ?`, bon: R`$1-\sum_y\min(p(y),q(y))$`, faux: [R`$\sum_y\min(p(y),q(y))$`, R`$1-\sum_yp(y)\,q(y)$`], ligne: R`$$\rho=1-\sum_y\min(p,q)$$`, dit: 'C’est un moins la probabilité d’accepter un mot, quel qu’il soit.' },
        { q: R`Comment réécrire $\rho$ à l’aide de $\max(p-q,0)$ ?`, bon: R`$p-\min(p,q)=\max(p-q,0)$, puis on somme`, faux: [R`$p+\min(p,q)=\max(p-q,0)$, puis on somme`, R`$q-\min(p,q)=\max(p-q,0)$, puis on somme`], ligne: R`$$\rho=\sum_y\big(p(y)-\min(p(y),q(y))\big)=\sum_y\max\big(p(y)-q(y),0\big)$$`, dit: 'On a utilisé que les p(y) totalisent 1. ρ est donc exactement la constante de normalisation du second tirage.' },
        { q: 'On additionne les deux façons d’obtenir y.', bon: R`$\min(p,q)+\max(p-q,0)=p$`, faux: [R`$\min(p,q)+\max(p-q,0)=q$`, R`$\min(p,q)+\max(p-q,0)=1$`], ligne: R`$$\min(p,q)+\rho\cdot\frac{\max(p-q,0)}{\rho}=p(y)\quad\blacksquare$$`, dit: 'Si p ≤ q, on a p + 0. Si p > q, on a q + (p − q). On va plus vite sans rien changer à la loi.' }
      ]
    },
    quiz: [
      ['Avec une température très basse, le modèle…', 'choisit presque toujours le mot le plus probable', ['choisit les mots presque au hasard', 'refuse de choisir un mot'], 'Diviser les scores par un petit nombre creuse les écarts.'],
      ['Une perplexité de 8 veut dire que le modèle…', 'hésite comme entre 8 mots équiprobables', ['se trompe 8 fois sur 10', 'connaît seulement 8 mots'], R`La perplexité est $e^{L}$, où $L$ est la perte moyenne en nats.`],
      ['Pourquoi un LLM peut-il affirmer une chose fausse ?', 'Sa perte récompense le probable, pas le vrai', ['Il choisit de mentir pour gagner du temps', 'Il ne lit jamais le début de la question'], 'C’est une hallucination : un texte plausible mais faux.'],
      ['LoRA adapte un modèle en…', 'ajoutant une correction de petit rang', ['réapprenant tous les poids', 'supprimant la moitié des couches'], R`$W'=W+\frac\alpha rBA$ : quelques post-it au lieu de réécrire l’encyclopédie.`]
    ]
  },
  15: { nom: 'Exercices corrigés', sous: 'Treize problèmes pour s’entraîner', lecture: true },
  16: {
    nom: 'IA juste, robuste et compréhensible', sous: 'Bien faire, et pas seulement bien prédire',
    image: ['Quand les gens ouvrent leur parapluie, il pleut. Mais ouvrir ton parapluie ne fait pas pleuvoir. Voir n’est pas faire : c’est la différence entre corrélation et cause.', 'Un sondage doit donner la même impression, que tu y répondes ou non. Alors personne ne peut deviner ta réponse. C’est la confidentialité différentielle.'],
    idee: [R`\mathbb P(M(D)\in S)\le e^{\varepsilon}\,\mathbb P(M(D')\in S)`, 'Avec ou sans toi dans la base, le résultat se ressemble. Plus ε est petit, plus ton secret est protégé.'],
    mots: [['Cause', 'ce qui change le résultat quand on agit dessus'], ['Confidentialité', 'ne rien laisser deviner sur une personne'], ['Attribution', 'dire quelle entrée a compté dans la réponse']],
    demo: {
      titre: 'Le mécanisme de Laplace protège', enonce: R`Une statistique $f$ change d’au plus $\Delta$ quand une personne change. On publie $f(D)$ plus un bruit de densité $\frac1{2b}e^{-|u|/b}$ avec $b=\Delta/\varepsilon$. Montrer que c’est $\varepsilon$-confidentiel.`,
      etapes: [
        { q: 'Que faut-il comparer ?', bon: 'Les densités du résultat z pour deux bases voisines D et D′', faux: ['Les moyennes de z pour deux bruits différents', 'Les tailles des deux bases voisines D et D′'], ligne: R`$$\frac{p_D(z)}{p_{D'}(z)}=\frac{e^{-|z-f(D)|/b}}{e^{-|z-f(D')|/b}}$$`, dit: 'Si ce rapport est borné en tout point z, il l’est aussi pour tout ensemble de résultats S.' },
        { q: 'On regroupe les exponentielles.', bon: R`$\exp\big((|z-f(D')|-|z-f(D)|)/b\big)$`, faux: [R`$\exp\big((|z-f(D')|+|z-f(D)|)/b\big)$`, R`$\exp\big(|z-f(D')|\cdot|z-f(D)|/b\big)$`], ligne: R`$$=\exp\Big(\frac{|z-f(D')|-|z-f(D)|}b\Big)$$`, dit: 'Diviser deux exponentielles revient à soustraire leurs exposants.' },
        { q: 'Quelle inégalité élimine z ?', bon: 'L’inégalité triangulaire', faux: ['L’inégalité de Tchebychev', 'L’inégalité de Jensen'], ligne: R`$$|z-f(D')|-|z-f(D)|\le|f(D)-f(D')|\le\Delta$$`, dit: 'La seconde inégalité est l’hypothèse : une seule personne change f d’au plus Δ.' },
        { q: 'On remplace b par Δ/ε.', bon: R`Le rapport est au plus $e^{\Delta/b}=e^{\varepsilon}$`, faux: [R`Le rapport est au plus $e^{\Delta b}=e^{\Delta^2/\varepsilon}$`, R`Le rapport est au plus $\Delta/b=\varepsilon$`], ligne: R`$$\frac{p_D(z)}{p_{D'}(z)}\le e^{\Delta/b}=e^{\varepsilon}\quad\blacksquare$$`, dit: 'Le bruit est réglé exactement pour couvrir l’effet d’une personne.' }
      ]
    },
    quiz: [
      ['Une méthode gagne dans chaque groupe mais perd au total. C’est…', 'le paradoxe de Simpson', ['le théorème de Banach', 'la loi des grands nombres'], 'Une troisième variable influence à la fois le choix de la méthode et le résultat.'],
      ['Quel est l’effet d’un ε plus petit ?', 'Plus de confidentialité, mais moins de précision', ['Moins de confidentialité, mais plus de précision', 'Plus de confidentialité et plus de précision'], 'Il faut ajouter plus de bruit.'],
      ['Pourquoi tirer au sort qui reçoit un traitement ?', 'Pour supprimer les facteurs de confusion', ['Pour que tout le monde reçoive le traitement', 'Pour réduire le nombre de participants'], 'Les deux groupes se ressemblent alors en moyenne, sur tout le reste.'],
      ['Deux groupes ont des proportions réelles différentes. Peut-on égaliser à la fois la précision et les deux taux d’erreur ?', 'Non, sauf cas particuliers comme un modèle parfait', ['Oui, avec un modèle assez grand', 'Oui, avec assez de données'], 'C’est un théorème. Il faut choisir un critère d’équité, et ce choix est humain.']
    ]
  }
};

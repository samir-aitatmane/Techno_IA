// 16. Compléments : une IA juste, robuste et compréhensible
// Texte du cours en HTML. Les formules sont en TeX dans <span class="tex">.
window.COURS = window.COURS || {};
window.COURS[16] = String.raw`
<h3 id="s16-1">16.1 Causalité : voir n’est pas faire</h3>
<p><strong>L’image.</strong> Quand les gens ouvrent leur parapluie, il pleut. Mais ouvrir ton parapluie ne fait pas pleuvoir.</p>
<p><strong>Le paradoxe de Simpson.</strong> Deux méthodes de révision, A et B, sur 700 élèves :</p>
<div class="defile"><table>

<thead>
<tr class="header">
<th>Examen</th>
<th>Méthode A</th>
<th>Méthode B</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td>Facile</td>
<td>81 sur 87 (93 %)</td>
<td>234 sur 270 (87 %)</td>
</tr>
<tr class="even">
<td>Difficile</td>
<td>192 sur 263 (73 %)</td>
<td>55 sur 80 (69 %)</td>
</tr>
<tr class="odd">
<td>Total</td>
<td>273 sur 350 (78 %)</td>
<td>289 sur 350 (83 %)</td>
</tr>
</tbody>
</table></div>
<p>A gagne dans chaque catégorie, mais B gagne au total ! La raison : A a surtout été utilisée pour les examens difficiles. La difficulté influence à la fois le choix de la méthode et le résultat. C’est un <strong>facteur de confusion</strong>.</p>
<p><strong>L’opérateur do.</strong> p(y | x) décrit ce qu’on observe quand X = x. p(y | do(x)) décrit ce qui arrive si l’on <strong>impose</strong> X = x. Si un ensemble Z bloque tous les chemins de confusion et ne contient aucune conséquence de X, la formule d’ajustement donne :</p>
<p><span class="tex">p(y \mid do(x)) = \sum_{z}^{}p(y \mid x,z)\text{ }p(z)</span></p>
<p><strong>Application.</strong> La part d’examens faciles est 357/700 = 0,51. Pour A : 0,51 × 0,931 + 0,49 × 0,730 ≈ 0,83. Pour B : 0,51 × 0,867 + 0,49 × 0,688 ≈ 0,78. A est bien la meilleure méthode, si la difficulté est la seule confusion.</p>
<p><strong>Modèle causal structurel.</strong> Chaque variable est une fonction de ses causes et d’un bruit : X<sub>j</sub> = f<sub>j</sub>(parents, U<sub>j</sub>). Intervenir, c’est remplacer une équation. Trois questions de plus en plus dures : voir, faire, imaginer (« et si j’avais fait autrement ? »).</p>
<p><strong>Effet moyen d’un traitement.</strong> Avec Y(1) et Y(0) les résultats avec et sans traitement, T ∈ {0, 1} et e(z) = ℙ(T = 1 | Z = z) strictement entre 0 et 1, on a, sans confusion cachée :</p>
<p><span class="tex">{\mathbb{E}}\lbrack Y(1) - Y(0)\rbrack = {\mathbb{E}}\left\lbrack \frac{TY}{e(Z)} - \frac{(1 - T)Y}{1 - e(Z)} \right\rbrack</span></p>
<p>Tirer au sort le traitement rend e(z) connu et supprime la confusion : c’est la force de l’essai aléatoire.</p>
<h3 id="s16-2">16.2 Attaques adverses et robustesse</h3>
<p><strong>L’image.</strong> Un petit autocollant invisible à l’œil, et la machine prend un panda pour un singe.</p>
<p><strong>Pourquoi c’est possible.</strong> Pour un modèle linéaire f(x) = ⟨w, x⟩, une modification de chaque pixel d’au plus e change la sortie d’au plus :</p>
<p><span class="tex">\max_{\| h\|_{\infty} \leq e}\langle w,h\rangle = e\text{ }\| w\|_{1},\text{\quad\quad}h^{\star} = e\text{ }\operatorname{sign}(w)</span></p>
<p>Avec 150 000 pixels et des poids de taille moyenne 0,01, un changement de 0,01 par pixel déplace la sortie de 15. Des miettes partout font une montagne.</p>
<p><strong>Entraînement robuste.</strong> On apprend contre le pire cas :</p>
<p><span class="tex">\min_{\theta}\text{~}{\mathbb{E}}\left\lbrack \max_{\| h\| \leq e}\ell(f_{\theta}(x + h),y) \right\rbrack</span></p>
<p>Le maximum intérieur est approché par quelques pas de gradient projeté. Le prix est souvent une baisse d’exactitude sur les images normales.</p>
<p><strong>Une garantie.</strong> On lisse le classifieur en votant sur des copies bruitées x + 𝒩(0, s²I). Si la classe gagnante a une probabilité d’au moins p<sub>A</sub> et les autres d’au plus p<sub>B</sub>, la réponse ne change pour aucune perturbation de norme L² inférieure à (Cohen et al., 2019) :</p>
<p><span class="tex">\rho = \frac{s}{2}\left( \Phi^{- 1}(p_{A}) - \Phi^{- 1}(p_{B}) \right)</span></p>
<h3 id="s16-3">16.3 Confidentialité différentielle</h3>
<p><strong>L’image.</strong> Un sondage doit donner la même impression, que tu y répondes ou non. Alors personne ne peut deviner ta réponse.</p>
<p><strong>Définition.</strong> Un algorithme M est (ε, δ)-confidentiel si, pour toutes bases D et D′ différant d’une personne et tout ensemble de sorties S :</p>
<p><span class="tex">{\mathbb{P}}(M(D) \in S) \leq e^{\varepsilon}\text{ }{\mathbb{P}}(M(D^{\prime}) \in S) + \delta</span></p>
<p><strong>Mécanisme de Laplace.</strong> Soit f une statistique qui change d’au plus Δ quand une personne change. Ajouter un bruit de Laplace d’échelle b = Δ/ε donne (ε, 0).</p>
<p><em>Preuve.</em> Le rapport des densités en un point z vaut :</p>
<p><span class="tex">\frac{e^{- |z - f(D)|/b}}{e^{- |z - f(D^{\prime})|/b}} \leq e^{|f(D) - f(D^{\prime})|/b} \leq e^{\Delta/b} = e^{\varepsilon}\text{\quad\quad}\blacksquare</span></p>
<p><strong>Exemple.</strong> Compter les élèves gauchers : Δ = 1. Avec ε = 0,5, on ajoute un bruit d’échelle 2, donc d’écart-type 2√2 ≈ 2,8. Sur 1 000 élèves, c’est négligeable. Sur 5, le résultat ne veut plus rien dire.</p>
<p><strong>Composition.</strong> Poser k questions à ε chacune coûte au plus kε. La confidentialité est un budget qui se dépense.</p>
<p><strong>Réponse aléatoire.</strong> Lance une pièce. Pile : dis la vérité. Face : relance et réponds oui si pile, non si face. Si la vraie proportion est p, la fréquence de oui est p/2 + 1/4, donc p s’estime. Mais chaque réponse reste niable. Ici ε = ln 3.</p>
<p><strong>DP-SGD.</strong> On écrête le gradient de <strong>chaque exemple</strong> à une norme c, on additionne, puis on ajoute un bruit gaussien d’écart-type proportionnel à c. Aucun exemple ne peut alors laisser une grosse empreinte.</p>
<h3 id="s16-4">16.4 Équité : on ne peut pas tout avoir</h3>
<p>Un score décide d’un prêt pour deux groupes. Trois demandes semblent raisonnables :</p>
<ul>
<li><p><strong>Parité</strong> : même taux d’acceptation.</p></li>
<li><p><strong>Chances égalisées</strong> : mêmes taux de faux positifs et de faux négatifs.</p></li>
<li><p><strong>Calibration</strong> : une décision positive a la même fiabilité dans les deux groupes.</p></li>
</ul>
<p><strong>Théorème (Chouldechova, 2017 ; Kleinberg et al., 2016).</strong> Si la proportion réelle p diffère entre les groupes, on ne peut pas égaliser à la fois la précision (PPV), le taux de faux positifs (FPR) et le taux de faux négatifs (FNR), sauf classifieur parfait ou cas dégénéré.</p>
<p><em>Preuve.</em> Dans une population de taille 1, les vrais positifs pèsent p(1 − FNR) et les faux positifs (1 − p)FPR. La définition de PPV donne :</p>
<p><span class="tex">\operatorname{FPR} = \frac{p}{1 - p} \cdot \frac{1 - PPV}{PPV} \cdot (1 - \operatorname{FNR})</span></p>
<p>Si PPV et FNR sont égaux dans les deux groupes et que p diffère, FPR diffère forcément. ∎</p>
<p>Les maths ne disent pas quel critère choisir. Elles montrent qu’il <strong>faut</strong> choisir, et que ce choix relève de valeurs humaines.</p>
<h3 id="s16-5">16.5 Apprentissage en ligne : apprendre contre un adversaire</h3>
<p><strong>L’image.</strong> Chaque matin, N météorologues donnent leur avis. Tu ne sais pas qui est bon, et le temps peut même être farceur. Tu veux finir presque aussi bien que le meilleur d’entre eux.</p>
<p><strong>Algorithme Hedge.</strong> Chaque expert k a un poids w<sub>k</sub> = 1 au départ. On suit p<sub>t</sub> proportionnel aux poids. Après avoir vu les pertes ℓ<sub>t</sub>(k) ∈ [0, 1], on fait w<sub>k</sub> ← w<sub>k</sub>·e<sup>−ηℓ<sub>t</sub>(k)</sup>.</p>
<p><strong>Théorème.</strong> Avec η = √(8 ln N/T), pour <strong>toute</strong> suite de pertes :</p>
<p><span class="tex">\sum_{t = 1}^{T}\langle p_{t},\ell_{t}\rangle - \min_{k}{\sum_{t = 1}^{T}\ell_{t}}(k) \leq \sqrt{\frac{T\ln N}{2}}</span></p>
<p><em>Preuve.</em> Soit W<sub>t</sub> la somme des poids après t tours, avec W<sub>0</sub> = N.</p>
<ol type="1">
<li><p>Majoration, par le lemme de Hoeffding :</p></li>
</ol>
<p><span class="tex">\ln\frac{W_{t}}{W_{t - 1}} = \ln{\mathbb{E}}_{k \sim p_{t}}\left\lbrack e^{- \eta\ell_{t}(k)} \right\rbrack \leq - \eta\langle p_{t},\ell_{t}\rangle + \frac{\eta^{2}}{8}</span></p>
<ol start="2" type="1">
<li><p>Minoration : W<sub>T</sub> est au moins le poids du meilleur expert, donc ln W<sub>T</sub> ≥ −η·min<sub>kΣℓ</sub><sub>t</sub>(k).</p></li>
</ol>
<p>On combine : −η·min<sub>k</sub> Σℓ<sub>t</sub>(k) − ln N ≤ −ηΣ⟨p<sub>t</sub>, ℓ<sub>t</sub>⟩ + η²T/8. On divise par η et on remplace η. ∎</p>
<p>Le regret moyen par jour, √(ln N/(2T)), tend vers 0. Avec 1 000 experts et 365 jours, il est d’au plus 0,097. Aucune hypothèse de hasard n’a été faite sur le temps.</p>
<h3 id="s16-6">16.6 Comprendre ce que pense un réseau</h3>
<p><strong>Attribution par gradient.</strong> ∇<sub>x</sub> f(x) dit quels pixels comptent localement. Les <strong>gradients intégrés</strong>, entre une image de référence x₀ et x, ont une propriété de bilan :</p>
<p><span class="tex">{GI}_{i} = (x_{i} - x_{0,i})\int_{0}^{1}\frac{\partial f}{\partial x_{i}}\left( x_{0} + u(x - x_{0}) \right)du,\text{\quad\quad}\sum_{i}^{}{GI}_{i} = f(x) - f(x_{0})</span></p>
<p><em>Preuve.</em> La somme est l’intégrale de la dérivée de u ↦ f(x₀ + u(x − x₀)). ∎</p>
<p><strong>Valeurs de Shapley.</strong> Comment partager équitablement un gain entre joueurs ? On moyenne la contribution de chacun sur tous les ordres d’arrivée. Avec m joueurs :</p>
<p><span class="tex">\phi_{i} = \sum_{S ∌ i}^{}\frac{|S|!\text{ }(m - |S| - 1)!}{m!}\left\lbrack v(S \cup \{ i\}) - v(S) \right\rbrack</span></p>
<p><strong>Exemple.</strong> Anna seule gagne 10, Bilal seul 20, ensemble 50. Anna apporte 10 si elle arrive la première, 30 si elle arrive la seconde : sa part est 20. Celle de Bilal est (20 + 40)/2 = 30. Le total est bien 50.</p>
<p><strong>Superposition.</strong> Un réseau de d neurones peut représenter bien plus de d idées, si peu d’idées sont actives à la fois. En effet, en grande dimension, il existe un nombre exponentiel de directions presque perpendiculaires (10.14). Un neurone isolé mélange donc souvent plusieurs idées.</p>
<p><strong>Auto-encodeurs parcimonieux.</strong> Pour démêler ces idées, on réécrit une activation a avec un grand dictionnaire dont peu d’éléments s’allument :</p>
<p><span class="tex">h = \operatorname{ReLU}(W_{e}a + b_{e}),\text{\quad\quad}\min\text{~}\| a - W_{d}h - b_{d}\|^{2} + \lambda\| h\|_{1}</span></p>
<p>Chaque colonne de W<sub>d</sub> correspond souvent à une notion lisible. Pour vérifier qu’une notion <strong>cause</strong> le comportement, on modifie son activation et on regarde ce qui change : c’est l’opérateur do du 16.1, appliqué à un réseau.</p>
<h3 id="s16-7">16.7 Calculer à plusieurs machines</h3>
<p><strong>L’image.</strong> Pour peindre une très grande maison, on peut donner une pièce à chacun, ou donner une couche de peinture à chacun.</p>
<ul>
<li><p><strong>Parallélisme de données</strong> : chaque machine a une copie du modèle et une part du lot. On moyenne les gradients. Le résultat est exact, car le gradient d’une moyenne est la moyenne des gradients.</p></li>
<li><p><strong>Parallélisme de tenseurs</strong> : on coupe chaque matrice en blocs, W = [W₁ W₂], et Wx = W₁x₁ + W₂x₂.</p></li>
<li><p><strong>Parallélisme de couches</strong> : chaque machine garde quelques étages et passe le résultat à la suivante.</p></li>
</ul>
<p><strong>Moyenner en anneau.</strong> Avec m machines et un gradient de N nombres, chacune envoie environ 2N(m − 1)/m nombres au total. Ce volume reste sous 2N, quel que soit m.</p>
<p><strong>Loi d’Amdahl.</strong> Si une fraction f du travail ne peut pas se partager, l’accélération est au plus :</p>
<p><span class="tex">\frac{1}{f + (1 - f)/m} \leq \frac{1}{f}</span></p>
<p>Avec f = 5 %, on ne dépasse jamais 20 fois, même avec un million de machines.</p>
<p><strong>Apprentissage fédéré.</strong> Les données restent sur les téléphones. Chacun fait quelques pas locaux, puis le serveur moyenne les modèles, pondérés par la quantité de données. Si les données diffèrent beaucoup d’un téléphone à l’autre, les modèles locaux s’écartent et la moyenne se dégrade.</p>
<h3 id="s16-8">16.8 Exercices du chapitre</h3>
<ol type="1">
<li><p>Vérifie que la réponse aléatoire du 16.3 a bien ε = ln 3.</p></li>
<li><p>Un juge humain accepte 60 % des dossiers du groupe 1 et 60 % du groupe 2. Quel critère d’équité est garanti ?</p></li>
<li><p>Avec 8 machines et f = 10 %, quelle accélération maximale ?</p></li>
</ol>
<p><strong>Corrigés.</strong></p>
<ol type="1">
<li><p>Si la vérité est oui, on dit oui avec probabilité 1/2 + 1/4 = 3/4. Si elle est non, avec probabilité 1/4. Le rapport maximal est 3.</p></li>
<li><p>Seulement la parité. On ne sait rien des erreurs commises.</p></li>
<li><p>1/(0,1 + 0,9/8) ≈ 4,7.</p></li>
</ol>
`;

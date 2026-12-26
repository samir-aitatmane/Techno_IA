// 7. Modèles linéaires, noyaux et arbres
// Texte du cours en HTML. Les formules sont en TeX dans <span class="tex">.
window.COURS = window.COURS || {};
window.COURS[7] = String.raw`
<h3 id="s7-1">7.1 Régression linéaire et ridge</h3>
<p><strong>L’image.</strong> Des punaises sont plantées sur un tableau. Tu cherches la règle droite qui passe au plus près de toutes.</p>
<p><strong>Les maths.</strong> X est la matrice n × d des données, y le vecteur des réponses.</p>
<p><span class="tex">\min_{w}\| Xw - y\|^{2}\text{~} \Longrightarrow \text{~}X^{\top}X\text{ }w = X^{\top}y\text{~} \Longrightarrow \text{~}\hat{w} = \left( X^{\top}X \right)^{- 1}X^{\top}y\text{\quad}\text{(si }X^{\top}X\text{ inversible)}</span></p>
<p><strong>Géométrie.</strong> Xŵ est la projection orthogonale de y sur l’espace des colonnes de X. Le résidu est perpendiculaire à cet espace.</p>
<p><strong>Gauss-Markov.</strong> Si le bruit est centré, non corrélé et de même variance, ŵ a la plus petite variance parmi les estimateurs linéaires sans biais.</p>
<p><strong>Ridge.</strong> On ajoute une pénalité sur la taille de w :</p>
<p><span class="tex">\min_{w}\frac{1}{n}\| Xw - y\|^{2} + \lambda\| w\|^{2}\text{~} \Longrightarrow \text{~}{\hat{w}}_{\lambda} = \left( X^{\top}X + n\lambda I \right)^{- 1}X^{\top}y</span></p>
<p>Cette matrice est toujours inversible si λ &gt; 0. Dans la base de la SVD, ridge multiplie chaque direction i par σᵢ²/(σᵢ² + nλ) : il éteint surtout les directions faibles.</p>
<p><strong>Lasso.</strong> Avec la pénalité λ‖w‖₁, beaucoup de coefficients deviennent exactement nuls. Pour un problème à une variable, min<sub>w</sub> ½(w − a)² + λ|w| a pour solution le seuillage doux :</p>
<p><span class="tex">S_{\lambda}(a) = \operatorname{sign}(a)\max(|a| - \lambda,0)</span></p>
<h3 id="s7-2">7.2 Régression logistique et softmax</h3>
<p><strong>L’image.</strong> Au lieu de dire « chat » ou « pas chat », la machine dit « chat, sûr à 87 % ».</p>
<p><strong>Les maths.</strong> Avec y ∈ {0, 1} et s(t) = 1/(1 + e⁻ᵗ), on pose pᵢ = s(w·xᵢ) :</p>
<p><span class="tex">L(w) = - \frac{1}{n}\sum_{i}^{}\left\lbrack y_{i}\log p_{i} + (1 - y_{i})\log(1 - p_{i}) \right\rbrack,\text{\quad}\nabla L = \frac{1}{n}X^{\top}(p - y),\text{\quad}\nabla^{2}L = \frac{1}{n}X^{\top}{diag}\left( p_{i}(1 - p_{i}) \right)X \succeq 0</span></p>
<p>La perte est donc convexe. Le calcul du gradient utilise s′ = s(1 − s), qui simplifie tout.</p>
<p>Pour K classes, avec des scores z :</p>
<p><span class="tex">p_{k} = \frac{e^{z_{k}}}{\sum_{j}^{}e^{z_{j}}},\text{\quad\quad}\frac{\partial p_{k}}{\partial z_{j}} = p_{k}(\delta_{kj} - p_{j}),\text{\quad\quad}\frac{\partial( - \log p_{y})}{\partial z_{k}} = p_{k} - 1\lbrack k = y\rbrack</span></p>
<p>Le gradient est « ce que tu as dit moins ce qui était vrai ». C’est ce signal qui démarre la rétropropagation dans un LLM.</p>
<h3 id="s7-3">7.3 Machines à vecteurs de support (SVM)</h3>
<p><strong>L’image.</strong> Entre deux villages qui se disputent, trace la route la plus large possible.</p>
<p><strong>Les maths.</strong> Avec yᵢ ∈ {−1, +1}, la largeur de la route est 2/‖w‖. La version souple autorise des dépassements ξᵢ :</p>
<p><span class="tex">\min_{w,b,\xi}\text{~}\frac{1}{2}\| w\|^{2} + C\sum_{i}^{}\xi_{i}\text{\quad}\text{s.c.}\text{\quad}y_{i}(\langle w,x_{i}\rangle + b) \geq 1 - \xi_{i},\text{~}\xi_{i} \geq 0</span></p>
<p><em>Dual, par le lagrangien.</em> La stationnarité donne w = Σαᵢyᵢxᵢ, Σαᵢyᵢ = 0 et 0 ≤ αᵢ ≤ C. On remplace :</p>
<p><span class="tex">\max_{\alpha}\text{~}\sum_{i}^{}\alpha_{i} - \frac{1}{2}\sum_{i,j}^{}\alpha_{i}\alpha_{j}y_{i}y_{j}\langle x_{i},x_{j}\rangle\text{\quad}\text{s.c.}\text{\quad}0 \leq \alpha_{i} \leq C,\text{~}\sum_{i}^{}\alpha_{i}y_{i} = 0</span></p>
<p>Par complémentarité, αᵢ &gt; 0 seulement pour les points au bord de la route ou qui la violent. Ce sont les <strong>vecteurs de support</strong>. Les données n’apparaissent que par des produits scalaires : c’est la porte d’entrée des noyaux.</p>
<h3 id="s7-4">7.4 Noyaux et RKHS</h3>
<p><strong>L’image.</strong> Des billes rouges au centre d’une table, des bleues autour. Aucune règle ne les sépare. Tape sous la table : les rouges sautent plus haut. Une feuille de papier horizontale les sépare maintenant.</p>
<p><strong>Les maths.</strong> Un noyau est une fonction symétrique k telle que toute matrice K<sub>ij</sub> = k(xᵢ, xⱼ) est SDP.</p>
<p><strong>Théorème de Moore-Aronszajn.</strong> À chaque noyau k correspond un unique espace de Hilbert 𝓗 de fonctions, avec k(x, ·) ∈ 𝓗 et la propriété reproduisante :</p>
<p><span class="tex">f(x) = \left\langle f,k(x, \cdot ) \right\rangle_{\mathcal{H}},\text{\quad\quad}k(x,y) = \left\langle \varphi(x),\varphi(y) \right\rangle_{\mathcal{H}},\text{\quad}\varphi(x) = k(x, \cdot )</span></p>
<p>On calcule donc un produit scalaire dans un espace immense, voire infini, sans jamais y aller.</p>
<div class="defile"><table>

<thead>
<tr class="header">
<th>Noyau</th>
<th>Formule</th>
<th>Espace</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td>Linéaire</td>
<td>⟨x, y⟩</td>
<td>dimension d</td>
</tr>
<tr class="even">
<td>Polynomial</td>
<td>(⟨x, y⟩ + c)ᵖ, c ≥ 0</td>
<td>monômes de degré ≤ p</td>
</tr>
<tr class="odd">
<td>Gaussien (RBF)</td>
<td>exp(−‖x − y‖²/(2ℓ²))</td>
<td>dimension infinie</td>
</tr>
</tbody>
</table></div>
<p><strong>Théorème du représentant.</strong> Tout minimiseur sur 𝓗 de (1/n)Σℓ(f(xᵢ), yᵢ) + λ‖f‖²<sub>𝓗</sub>, avec λ &gt; 0, s’écrit f = Σαᵢk(xᵢ, ·).</p>
<p><em>Preuve.</em> On décompose f = f<sub>∥</sub> + f<sub>⊥</sub>, où f<sub>∥</sub> est dans l’espace engendré par les k(xᵢ, ·). Alors f(xᵢ) = ⟨f, k(xᵢ, ·)⟩ = f<sub>∥</sub>(xᵢ), donc la perte ne voit pas f<sub>⊥</sub>. Or ‖f‖² = ‖f<sub>∥</sub>‖² + ‖f<sub>⊥</sub>‖². Au minimum, f<sub>⊥</sub> = 0. ∎</p>
<p><strong>Ridge à noyau.</strong> On obtient α = (K + nλI)⁻¹y. Le coût est O(n³), d’où la difficulté sur de très grandes données.</p>
<h3 id="s7-5">7.5 Arbres, forêts et boosting</h3>
<p><strong>L’image.</strong> Un arbre joue à « Qui est-ce ? » : il pose des questions oui/non. Une forêt fait voter beaucoup d’arbres. Le boosting engage une suite d’élèves où chacun corrige les erreurs des précédents.</p>
<p><strong>Arbre.</strong> On coupe pour réduire au mieux l’impureté, par exemple l’indice de Gini Σp<sub>k</sub>(1 − p<sub>k</sub>) ou l’entropie.</p>
<p><strong>Forêt.</strong> Si B arbres ont chacun une variance σ² et une corrélation deux à deux ρ, la variance de leur moyenne est :</p>
<p><span class="tex">{Var}\left( \frac{1}{B}\sum_{b = 1}^{B}T_{b} \right) = \rho\sigma^{2} + \frac{1 - \rho}{B}\sigma^{2}</span></p>
<p>Ajouter des arbres ne supprime que le second terme. On tire donc des variables au hasard à chaque coupe pour faire baisser ρ.</p>
<p><strong>Boosting de gradient.</strong> C’est une descente de gradient dans l’espace des fonctions : F<sub>m</sub> = F<sub>m−1</sub> + νh<sub>m</sub>, où h<sub>m</sub> est un arbre ajusté sur −∂ℓ(yᵢ, F)/∂F pris en F<sub>m−1</sub>(xᵢ).</p>
<h3 id="s7-6">7.6 Une régression entièrement à la main</h3>
<p>Points (1, 2), (2, 3), (3, 5). On cherche y ≈ ax + b.</p>
<ol type="1">
<li><p>Moyennes : x̄ = 2 et ȳ = 10/3.</p></li>
<li><p>Écarts de x : −1, 0, 1. Écarts de y : −4/3, −1/3, 5/3.</p></li>
<li><p>a = Σ(écart x · écart y)/Σ(écart x)² = (4/3 + 0 + 5/3)/2 = 1,5.</p></li>
<li><p>b = ȳ − a·x̄ = 10/3 − 3 = 1/3.</p></li>
<li><p>Résidus : 1/6, −1/3, 1/6. Leur somme est nulle, et leur produit scalaire avec x aussi : 1/6 − 2/3 + 1/2 = 0.</p></li>
</ol>
<p>Ce dernier point est la perpendicularité annoncée au 7.1.</p>
<p><strong>Coefficient de détermination.</strong> R² = 1 − Σrésidus²/Σ(y − ȳ)² = 1 − (1/6)/(14/3) ≈ 0,964. La droite explique 96 % de la variance de y.</p>
<h3 id="s7-7">7.7 Preuve du théorème de Gauss-Markov</h3>
<p>y = Xw + ε, avec 𝔼ε = 0 et Cov(ε) = σ²I. Soit w̃ = Cy un estimateur linéaire sans biais : 𝔼[Cy] = CXw = w pour tout w, donc CX = I.</p>
<p>On écrit C = (XᵀX)⁻¹Xᵀ + D. Alors DX = 0, et :</p>
<p><span class="tex">\operatorname{Cov}(\tilde{w}) = \sigma^{2}CC^{\top} = \sigma^{2}\left( X^{\top}X \right)^{- 1} + \sigma^{2}DD^{\top} \succeq \sigma^{2}\left( X^{\top}X \right)^{- 1} = \operatorname{Cov}(\hat{w})</span></p>
<p>Les termes croisés s’annulent car (XᵀX)⁻¹XᵀDᵀ = (XᵀX)⁻¹(DX)ᵀ = 0. ∎</p>
<p><strong>Pourquoi utiliser ridge quand même ?</strong> Gauss-Markov ne compare que les estimateurs sans biais. Ridge accepte un peu de biais pour perdre beaucoup de variance. Hoerl et Kennard ont montré qu’il existe toujours un λ &gt; 0 dont l’erreur quadratique moyenne est plus petite que celle des moindres carrés, si σ² &gt; 0.</p>
<h3 id="s7-8">7.8 Ridge vu par la SVD</h3>
<p>Avec X = UΣVᵀ, en notant s<sub>i</sub> les valeurs singulières :</p>
<p><span class="tex">X{\hat{w}}_{\lambda} = \sum_{i}^{}u_{i}\text{ }\frac{s_{i}^{2}}{s_{i}^{2} + n\lambda}\text{ }\langle u_{i},y\rangle,\text{\quad\quad}\operatorname{df}(\lambda) = \sum_{i}^{}\frac{s_{i}^{2}}{s_{i}^{2} + n\lambda}</span></p>
<p>df(λ) est le nombre <strong>effectif</strong> de paramètres. Il descend de d (si λ = 0 et X de rang d) à 0 (si λ → ∞).</p>
<p><strong>Exemple.</strong> s² = (100, 1) et nλ = 1. Les facteurs valent 0,990 et 0,5, donc df ≈ 1,49. La direction forte passe presque intacte, la direction faible est divisée par deux.</p>
<h3 id="s7-9">7.9 Pourquoi le lasso donne des zéros exacts</h3>
<p><strong>L’image.</strong> La contrainte L² est une balle : on la touche n’importe où. La contrainte L¹ est un losange : on le touche presque toujours sur une pointe, et les pointes sont sur les axes.</p>
<p><strong>Preuve pour une variable.</strong> On minimise ½(w − a)² + λ|w|. La condition d’optimalité est 0 ∈ w − a + λ∂|w|.</p>
<ul>
<li><p>Si w &gt; 0 : w = a − λ, possible seulement si a &gt; λ.</p></li>
<li><p>Si w &lt; 0 : w = a + λ, possible seulement si a &lt; −λ.</p></li>
<li><p>Si w = 0 : il faut a ∈ [−λ, λ].</p></li>
</ul>
<p>Tout un intervalle de valeurs de a donne w = 0. ∎ Avec ridge, w = a/(1 + λ) n’est nul que si a = 0.</p>
<p><strong>Descente par coordonnée.</strong> On fixe toutes les variables sauf w<sub>j</sub> et on résout exactement. Si les colonnes vérifient ‖X<sub>j</sub>‖² = n, pour l’objectif (1/2n)‖Xw − y‖² + λ‖w‖₁ :</p>
<p><span class="tex">w_{j} \leftarrow S_{\lambda}\left( \frac{1}{n}X_{j}^{\top}\left( y - \sum_{k \neq j}^{}X_{k}w_{k} \right) \right)</span></p>
<p><strong>Elastic net.</strong> On mélange les deux pénalités. Le lasso choisit parfois au hasard entre deux variables jumelles ; l’elastic net les garde ensemble.</p>
<h3 id="s7-10">7.10 Modèles linéaires généralisés</h3>
<p>On combine une famille exponentielle (3.16) et un score linéaire η = ⟨w, x⟩.</p>
<div class="defile"><table>

<thead>
<tr class="header">
<th>Réponse y</th>
<th>Loi</th>
<th>Prédiction 𝔼[Y|x]</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td>Réelle</td>
<td>gaussienne</td>
<td>η</td>
</tr>
<tr class="even">
<td>0 ou 1</td>
<td>Bernoulli</td>
<td>1/(1 + e<sup>−η</sup>)</td>
</tr>
<tr class="odd">
<td>Comptage</td>
<td>Poisson</td>
<td>e^η</td>
</tr>
</tbody>
</table></div>
<p>Dans les trois cas, le gradient de la perte a la même forme : (prédiction − y)·x. Ce n’est pas un hasard, c’est la propriété ∇A(η) = 𝔼[T].</p>
<p><strong>Newton pour la logistique.</strong> Avec S = diag(p<sub>i</sub>(1 − p<sub>i</sub>)), un pas de Newton est une régression pondérée :</p>
<p><span class="tex">w \leftarrow \left( X^{\top}SX \right)^{- 1}X^{\top}S\text{ }\left( Xw + S^{- 1}(y - p) \right)</span></p>
<p><strong>Un piège.</strong> Si une droite sépare parfaitement les classes, la perte logistique n’a pas de minimum : on peut toujours faire grandir ‖w‖. Il faut régulariser ou s’arrêter tôt.</p>
<h3 id="s7-11">7.11 Modèles génératifs simples : Bayes naïf et analyse discriminante</h3>
<p><strong>Bayes naïf.</strong> On suppose les caractéristiques indépendantes sachant la classe :</p>
<p><span class="tex">p(y = c \mid x) \propto p(y = c)\prod_{j = 1}^{d}p(x_{j} \mid y = c)</span></p>
<p>L’hypothèse est presque toujours fausse, mais le classement est souvent correct. Pour éviter une probabilité nulle quand un mot n’a jamais été vu, on ajoute 1 à chaque comptage (lissage de Laplace).</p>
<p><strong>Analyse discriminante linéaire (LDA).</strong> Si X | y = c suit 𝒩(μ<sub>c</sub>, Σ), avec la même covariance pour toutes les classes, alors :</p>
<p><span class="tex">\log\frac{p(y = 1 \mid x)}{p(y = 0 \mid x)} = \left( \mu_{1} - \mu_{0} \right)^{\top}\Sigma^{- 1}x + \text{constante}</span></p>
<p><em>Preuve.</em> Les termes quadratiques xᵀΣ⁻¹x sont identiques et s’annulent. ∎ La frontière est donc une droite, et on retrouve la forme logistique. Avec des covariances différentes, la frontière est quadratique (QDA).</p>
<h3 id="s7-12">7.12 Les k plus proches voisins et la malédiction de la dimension</h3>
<p><strong>L’image.</strong> Pour deviner si tu aimeras un film, demande à tes trois amis aux goûts les plus proches.</p>
<p><strong>Théorème (Cover et Hart, 1967).</strong> Quand n → ∞, sous des hypothèses faibles, l’erreur du plus proche voisin en classification binaire vérifie R ≤ 2R*(1 − R*), où R* est l’erreur de Bayes.</p>
<p><em>Idée.</em> Le voisin est si proche que p(y = 1|x) = q est la même. L’erreur est 2q(1 − q), alors que Bayes fait min(q, 1 − q). ∎</p>
<p><strong>La malédiction.</strong> Pour capturer 1 % des points d’un cube uniforme en dimension d, il faut un petit cube de côté 0,01<sup>1/d</sup> : 0,1 en dimension 2, 0,63 en dimension 10, 0,955 en dimension 100. En grande dimension, les « voisins » ne sont plus voisins du tout. On s’en sort parce que les vraies données vivent souvent près d’une surface de petite dimension.</p>
<h3 id="s7-13">7.13 Un SVM résolu à la main</h3>
<p>Point positif x₊ = (2, 2), point négatif x₋ = (0, 0). Par symétrie, w est dans la direction (1, 1) : w = c(1, 1). Les contraintes sont actives :</p>
<p><span class="tex">\langle w,x_{+}\rangle + b = 4c + b = 1,\text{\quad\quad}\langle w,x_{-}\rangle + b = b = - 1</span></p>
<p>Donc b = −1 et c = 1/2. La largeur de la route est 2/‖w‖ = 2/(√2/2) = 2√2 ≈ 2,83, exactement la distance entre les deux points. Avec w = Σα<sub>i</sub> y<sub>i</sub> x<sub>i</sub>, on lit α = 1/4 pour chaque point.</p>
<p><strong>Forme sans contrainte.</strong> Le SVM souple minimise en fait une perte charnière régularisée :</p>
<p><span class="tex">\min_{w,b}\text{~}\frac{1}{2}\| w\|^{2} + C\sum_{i}^{}{\max\left( 0,\text{ }1 - y_{i}(\langle w,x_{i}\rangle + b) \right)}</span></p>
<p>La différence avec la logistique est seulement la perte. La charnière ignore les points bien classés avec marge, la logistique ne les oublie jamais tout à fait.</p>
<h3 id="s7-14">7.14 Fabriquer des noyaux</h3>
<p><strong>Règles.</strong> Si k₁ et k₂ sont des noyaux, alors k₁ + k₂, c·k₁ (c ≥ 0), k₁·k₂ et toute limite simple de noyaux en sont aussi.</p>
<p><em>Preuve pour le produit.</em> K₁ et K₂ sont les covariances de deux vecteurs gaussiens centrés indépendants Z et Z′. Le vecteur Z ⊙ Z′ a pour covariance K₁ ⊙ K₂, qui est donc SDP. ∎</p>
<p><strong>Le noyau gaussien en est un.</strong></p>
<p><span class="tex">e^{- \| x - y\|^{2}/(2\ell^{2})} = e^{- \| x\|^{2}/(2\ell^{2})}\text{ }e^{\langle x,y\rangle/\ell^{2}}\text{ }e^{- \| y\|^{2}/(2\ell^{2})}</span></p>
<p>Le facteur central est une série de puissances à coefficients positifs de ⟨x, y⟩, donc un noyau. Multiplier par g(x)g(y) garde un noyau. ∎</p>
<p><strong>Exemple d’espace caché.</strong> Dans ℝ², (⟨x, y⟩)² = ⟨φ(x), φ(y)⟩ avec φ(x) = (x₁², √2·x₁x₂, x₂²). Un cercle x₁² + x₂² = 1 devient un plan dans cet espace.</p>
<p><strong>Passer à l’échelle.</strong> Pour un noyau invariant par translation, le théorème de Bochner donne k(x − y) = 𝔼<sub>ω</sub>[cos(⟨ω, x − y⟩)]. On tire D fréquences et on calcule des caractéristiques aléatoires :</p>
<p><span class="tex">z(x) = \sqrt{\frac{2}{D}}\left( \cos(\langle\omega_{j},x\rangle + b_{j}) \right)_{j \leq D},\text{\quad\quad}b_{j} \sim \mathcal{U}\lbrack 0,2\pi\rbrack,\text{\quad\quad}{\mathbb{E}}\langle z(x),z(y)\rangle = k(x,y)</span></p>
<p>Un modèle linéaire sur z remplace alors l’algorithme en O(n³).</p>
<h3 id="s7-15">7.15 Une coupe d’arbre à la main</h3>
<p>Dix fruits : 5 pommes, 5 oranges. Gini de départ : 0,5·0,5 + 0,5·0,5 = 0,5.</p>
<p><strong>Question A : « est-il lisse ? »</strong> Oui : 4 pommes, 1 orange. Non : 1 pomme, 4 oranges. Chaque côté a pour Gini 1 − 0,64 − 0,04 = 0,32. Le gain est 0,5 − 0,32 = 0,18.</p>
<p><strong>Question B : « pèse-t-il plus de 200 g ? »</strong> Oui : 2 pommes, 3 oranges. Non : 3 pommes, 2 oranges. Gini 0,48 de chaque côté. Le gain est 0,02.</p>
<p>On choisit la question A. On recommence dans chaque branche, jusqu’à une règle d’arrêt.</p>
<h3 id="s7-16">7.16 AdaBoost et la perte exponentielle</h3>
<p>On cherche F = Σα<sub>m</sub> h<sub>m</sub>, avec h<sub>m</sub>(x) ∈ {−1, 1}, qui minimise Σe<sup>−y<sub>iF</sub>(x<sub>i</sub>)</sup>. À l’étape m, on pose les poids w<sub>i</sub> = e<sup>−y<sub>iF</sub><sub>m−1</sub>(x<sub>i</sub>)</sup> et l’erreur pondérée e = Σ<sub>h(x<sub>i</sub>)≠y<sub>i</sub></sub>w<sub>i</sub>/Σw<sub>i</sub>. On minimise en α :</p>
<p><span class="tex">(1 - e)\text{ }e^{- \alpha} + e\text{ }e^{\alpha}\text{~} \Longrightarrow \text{~}\alpha = \frac{1}{2}\ln\frac{1 - e}{e}</span></p>
<p>Ici e (italique) est l’erreur et e (droit) l’exponentielle. Un élève à e = 0,5 reçoit α = 0 : il n’apporte rien. À e = 0,1, α ≈ 1,10. À chaque tour, le facteur sur la perte est 2√(e(1 − e)) &lt; 1. L’erreur d’entraînement décroît donc exponentiellement si chaque élève fait mieux que le hasard d’une marge fixe. ∎</p>
<p><strong>Boosting du second ordre.</strong> Avec g<sub>i</sub> et h<sub>i</sub> les dérivées première et seconde de la perte, la valeur optimale d’une feuille j et le score d’un arbre à T feuilles (comme dans XGBoost) sont :</p>
<p><span class="tex">w_{j}^{\star} = - \frac{\sum_{i \in j}^{}g_{i}}{\sum_{i \in j}^{}h_{i} + \lambda},\text{\quad\quad}\text{score} = - \frac{1}{2}\sum_{j}^{}\frac{\left( \sum_{i \in j}^{}g_{i} \right)^{2}}{\sum_{i \in j}^{}h_{i} + \lambda} + \gamma T</span></p>
<p>Sur les données en tableau, ces méthodes restent des références très solides face aux réseaux.</p>
<h3 id="s7-17">7.17 Exercices du chapitre</h3>
<ol type="1">
<li><p>Montre que ridge équivaut à ajouter √(nλ)·I sous X et des zéros sous y, puis à faire des moindres carrés.</p></li>
<li><p>Donne la prédiction de Bayes pour la perte absolue.</p></li>
<li><p>Montre que k(x, y) = min(x, y) est un noyau sur [0, ∞).</p></li>
</ol>
<p><strong>Corrigés.</strong></p>
<ol type="1">
<li><p>‖X̃w − ỹ‖² = ‖Xw − y‖² + nλ‖w‖².</p></li>
<li><p>La médiane conditionnelle de Y sachant X, d’après l’exercice 3 du 3.18.</p></li>
<li><p>min(x, y) = ∫𝟙[t ≤ x]𝟙[t ≤ y]dt sur [0, ∞) : c’est un produit scalaire de fonctions.</p></li>
</ol>
<p><strong>À retenir.</strong> Un modèle linéaire devient très puissant dès qu’on change la façon de représenter les données.</p>
`;

// 3. Probabilités et statistique : parler proprement du hasard
// Texte du cours en HTML. Les formules sont en TeX dans <span class="tex">.
window.COURS = window.COURS || {};
window.COURS[3] = String.raw`
<h3 id="s3-1">3.1 Variables aléatoires, espérance, variance</h3>
<p><strong>L’image.</strong> Un sac contient des billes. Tu ne sais pas laquelle va sortir, mais tu sais lesquelles sortent souvent. L’espérance est le centre des tirages, la variance dit s’ils sont serrés ou éparpillés.</p>
<p><strong>Les maths.</strong> Sur un espace probabilisé (Ω, 𝓕, ℙ), une variable aléatoire X est une application mesurable. Si X a une densité p :</p>
<p><span class="tex">{\mathbb{E}}\lbrack g(X)\rbrack = \int_{}^{}g(x)p(x)\text{ }dx,\text{\quad}\operatorname{Var}(X) = {\mathbb{E}}\lbrack(X - {\mathbb{E}}X)^{2}\rbrack = {\mathbb{E}}\lbrack X^{2}\rbrack - ({\mathbb{E}}X)^{2}</span></p>
<p><span class="tex">\operatorname{Cov}(X) = {\mathbb{E}}\left\lbrack (X - \mu)(X - \mu)^{\top} \right\rbrack \succeq 0,\text{\quad\quad}\operatorname{Cov}(AX) = ACov(X)A^{\top}</span></p>
<p>L’espérance est toujours linéaire. La variance d’une somme est la somme des variances si les variables sont non corrélées.</p>
<h3 id="s3-2">3.2 Conditionnement et Bayes</h3>
<p><strong>L’image.</strong> Tu entends du bruit dans la cuisine. Avant, tu pensais que le chat dormait. Maintenant tu changes d’avis. Bayes est la règle pour changer d’avis juste comme il faut.</p>
<p><strong>Les maths.</strong></p>
<p><span class="tex">p(\theta \mid x) = \frac{p(x \mid \theta)\text{ }p(\theta)}{p(x)},\text{\quad\quad}p(x) = \int_{}^{}p(x \mid \theta)p(\theta)\text{ }d\theta</span></p>
<p>Le résultat p(θ|x) est la loi <em>a posteriori</em> : vraisemblance × <em>a priori</em>, divisé par une constante.</p>
<p><strong>Deux identités à savoir par cœur :</strong></p>
<p><span class="tex">{\mathbb{E}}\lbrack X\rbrack = {\mathbb{E}}\left\lbrack {\mathbb{E}}\lbrack X \mid Y\rbrack \right\rbrack,\text{\quad\quad}\operatorname{Var}(X) = {\mathbb{E}}\lbrack \operatorname{Var}(X \mid Y)\rbrack + \operatorname{Var}({\mathbb{E}}\lbrack X \mid Y\rbrack)</span></p>
<p>L’espérance conditionnelle 𝔼[Y|X] est la meilleure prédiction de Y à partir de X pour l’erreur quadratique (preuve au 6.1).</p>
<h3 id="s3-3">3.3 La loi gaussienne</h3>
<p><strong>L’image.</strong> Mesure la taille de tous les enfants de l’école : beaucoup sont au milieu, peu sont très grands ou très petits. Le dessin fait une cloche.</p>
<p><strong>Les maths.</strong> En dimension d, avec Σ définie positive :</p>
<p><span class="tex">\mathcal{N}(x;\mu,\Sigma) = \frac{1}{(2\pi)^{d/2}\det(\Sigma)^{1/2}}\exp\left( - \frac{1}{2}(x - \mu)^{\top}\Sigma^{- 1}(x - \mu) \right)</span></p>
<p>Si X est gaussien, alors AX + b l’est aussi, de loi 𝒩(Aμ + b, AΣAᵀ). Si (X₁, X₂) est gaussien, la loi conditionnelle l’est encore :</p>
<p><span class="tex">X_{1} \mid X_{2} = x_{2} \sim \mathcal{N}\left( \mu_{1} + \Sigma_{12}\Sigma_{22}^{- 1}(x_{2} - \mu_{2}),\text{\;}\Sigma_{11} - \Sigma_{12}\Sigma_{22}^{- 1}\Sigma_{21} \right)</span></p>
<p>Cette formule contient toute la régression par processus gaussiens (chapitre 11).</p>
<h3 id="s3-4">3.4 Loi des grands nombres et théorème central limite</h3>
<p><strong>L’image.</strong> Un seul lancer de pièce ne dit rien. Mille lancers disent presque tout.</p>
<p><strong>Les maths.</strong> Pour X₁, …, Xₙ indépendantes de même loi, d’espérance μ et de variance σ² finie :</p>
<p><span class="tex">{\bar{X}}_{n}\text{\;}\overset{\text{p.s.}}{\longrightarrow}\text{\;}\mu,\text{\quad\quad}\sqrt{n}\text{ }({\bar{X}}_{n} - \mu)\text{\;}\overset{\mathcal{L}}{\longrightarrow}\text{\;}\mathcal{N}(0,\sigma^{2})</span></p>
<p>L’erreur décroît en 1/√n : pour être 10 fois plus précis, il faut 100 fois plus de données. La loi forte ne demande en fait que 𝔼|X| &lt; ∞.</p>
<h3 id="s3-5">3.5 Inégalités de concentration</h3>
<p><strong>L’image.</strong> On veut une promesse chiffrée : « avec 1 000 essais, je me trompe de plus de 5 % très rarement ».</p>
<p><strong>Les maths.</strong></p>
<ul>
<li><p><strong>Markov</strong> : si X ≥ 0 et a &gt; 0, alors ℙ(X ≥ a) ≤ 𝔼[X]/a, car a·𝟙(X ≥ a) ≤ X.</p></li>
<li><p><strong>Tchebychev</strong> : ℙ(|X − μ| ≥ t) ≤ σ²/t². C’est Markov appliqué à (X − μ)².</p></li>
<li><p><strong>Hoeffding</strong> : si les Xᵢ sont indépendantes, à valeurs dans [a, b] :</p></li>
</ul>
<p><span class="tex">{\mathbb{P}}\left( |{\bar{X}}_{n} - {\mathbb{E}}{\bar{X}}_{n}| \geq t \right) \leq 2\exp\left( - \frac{2nt^{2}}{(b - a)^{2}} \right)</span></p>
<p><em>Preuve.</em> Pour s &gt; 0, Markov appliqué à l’exponentielle (méthode de Chernoff) donne, avec Yᵢ = Xᵢ − 𝔼Xᵢ :</p>
<p><span class="tex">{\mathbb{P}}\left( \sum_{i}^{}Y_{i} \geq nt \right) \leq e^{- snt}\prod_{i}^{}{\mathbb{E}}\lbrack e^{sY_{i}}\rbrack \leq \exp\left( - snt + \frac{ns^{2}(b - a)^{2}}{8} \right)</span></p>
<p>La seconde inégalité est le <strong>lemme de Hoeffding</strong>. Pour le voir, posons ψ(s) = log 𝔼[eˢʸ]. On a ψ(0) = ψ′(0) = 0. De plus ψ″(s) est la variance d’une variable à valeurs dans un intervalle de longueur b − a, donc au plus (b − a)²/4. Taylor donne ψ(s) ≤ s²(b − a)²/8. On choisit s = 4t/(b − a)², puis on double pour l’autre côté. ■</p>
<p><strong>McDiarmid</strong> généralise ce résultat : si changer une seule entrée de g(X₁, …, Xₙ) la modifie d’au plus cᵢ, alors :</p>
<p><span class="tex">{\mathbb{P}}(g - {\mathbb{E}}g \geq t) \leq \exp\left( - \frac{2t^{2}}{\sum_{i}^{}c_{i}^{2}} \right)</span></p>
<h3 id="s3-6">3.6 Maximum de vraisemblance</h3>
<p><strong>L’image.</strong> Tu trouves des miettes de chocolat. Quelle histoire les rend le plus probables : « le petit frère a mangé un gâteau » ou « il a plu du chocolat » ? On garde l’histoire qui explique le mieux ce qu’on voit.</p>
<p><strong>Les maths.</strong></p>
<p><span class="tex">{\hat{\theta}}_{MV} = \arg{\max_{\theta}{\sum_{i = 1}^{n}{\log p_{\theta}}}}(x_{i}),\text{\quad\quad}{\hat{\theta}}_{MAP} = \arg{\max_{\theta}\left\lbrack \sum_{i = 1}^{n}{\log p_{\theta}}(x_{i}) + \log p(\theta) \right\rbrack}</span></p>
<p><strong>Le lien avec les fonctions de perte :</strong></p>
<div class="defile"><table>

<thead>
<tr class="header">
<th>Hypothèse sur les données</th>
<th>Perte obtenue</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td>Y = f<sub>θ</sub>(x) + bruit gaussien</td>
<td>erreur quadratique</td>
</tr>
<tr class="even">
<td>Y = f<sub>θ</sub>(x) + bruit de Laplace</td>
<td>erreur absolue</td>
</tr>
<tr class="odd">
<td>Y vaut 0 ou 1 (Bernoulli)</td>
<td>entropie croisée binaire</td>
</tr>
<tr class="even">
<td>Y parmi K classes</td>
<td>entropie croisée avec softmax</td>
</tr>
<tr class="odd">
<td><em>a priori</em> gaussien sur θ</td>
<td>pénalité L² (ridge)</td>
</tr>
<tr class="even">
<td><em>a priori</em> de Laplace sur θ</td>
<td>pénalité L¹ (lasso)</td>
</tr>
</tbody>
</table></div>
<p><strong>Information de Fisher et borne de Cramér-Rao.</strong> Sous conditions de régularité, avec s<sub>θ</sub> = ∇<sub>θ</sub> log p<sub>θ</sub>(X) :</p>
<p><span class="tex">I(\theta) = {\mathbb{E}}\lbrack s_{\theta}s_{\theta}^{\top}\rbrack = - {\mathbb{E}}\lbrack\nabla_{\theta}^{2}\log p_{\theta}(X)\rbrack,\text{\quad\quad}\operatorname{Cov}(\hat{\theta}) \succeq \frac{1}{n}I(\theta)^{- 1}\text{~}\text{(sans biais)}</span></p>
<p><span class="tex">\sqrt{n}({\hat{\theta}}_{MV} - \theta^{\star})\text{\;}\overset{\mathcal{L}}{\longrightarrow}\text{\;}\mathcal{N}\left( 0,I\left( \theta^{\star} \right)^{- 1} \right)</span></p>
<p>Le maximum de vraisemblance atteint donc asymptotiquement la meilleure précision possible.</p>
<h3 id="s3-7">3.7 Les règles du jeu : tribu, mesure, indépendance</h3>
<p><strong>L’image.</strong> Avant de parier, il faut fixer la liste des questions auxquelles on saura répondre. Cette liste s’appelle une tribu.</p>
<p><strong>Les maths.</strong> Un espace probabilisé contient trois objets :</p>
<ul>
<li><p>Ω, l’ensemble des issues.</p></li>
<li><p>𝓕, une tribu : une famille de parties de Ω contenant Ω, stable par complémentaire et par union dénombrable.</p></li>
<li><p>ℙ, une mesure avec ℙ(Ω) = 1 et ℙ(∪A<sub>i</sub>) = Σℙ(A<sub>i</sub>) pour des événements disjoints deux à deux.</p></li>
</ul>
<p><strong>Pourquoi une tribu ?</strong> Sur [0, 1], avec l’axiome du choix, il existe des ensembles si tordus qu’aucune longueur invariante par translation ne peut leur être donnée. On se limite donc aux ensembles raisonnables.</p>
<p><strong>Indépendance.</strong> A et B sont indépendants si ℙ(A ∩ B) = ℙ(A)ℙ(B). Pour des variables à densité, cela s’écrit p(x, y) = p(x)p(y).</p>
<p><strong>Piège classique.</strong> Non corrélé n’implique pas indépendant. Si X ~ 𝒩(0, 1) et Y = X², alors Cov(X, Y) = 𝔼[X³] = 0, pourtant Y est entièrement déterminé par X.</p>
<h3 id="s3-8">3.8 Les lois à connaître</h3>
<div class="defile"><table>

<thead>
<tr class="header">
<th>Loi</th>
<th>Probabilité ou densité</th>
<th>Espérance</th>
<th>Variance</th>
<th>Usage</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td>Bernoulli(p)</td>
<td>p si 1, 1 − p si 0</td>
<td>p</td>
<td>p(1 − p)</td>
<td>oui ou non</td>
</tr>
<tr class="even">
<td>Binomiale(n, p)</td>
<td>C(n, k)pᵏ(1 − p)ⁿ⁻ᵏ</td>
<td>np</td>
<td>np(1 − p)</td>
<td>nombre de succès</td>
</tr>
<tr class="odd">
<td>Géométrique(p)</td>
<td>p(1 − p)ᵏ⁻¹</td>
<td>1/p</td>
<td>(1 − p)/p²</td>
<td>attente du premier succès</td>
</tr>
<tr class="even">
<td>Poisson(λ)</td>
<td>e<sup>−λ</sup>λᵏ/k!</td>
<td>λ</td>
<td>λ</td>
<td>comptages</td>
</tr>
<tr class="odd">
<td>Uniforme[a, b]</td>
<td>1/(b − a)</td>
<td>(a + b)/2</td>
<td>(b − a)²/12</td>
<td>initialisation</td>
</tr>
<tr class="even">
<td>Exponentielle(λ)</td>
<td>λe<sup>−λx</sup></td>
<td>1/λ</td>
<td>1/λ²</td>
<td>durées</td>
</tr>
<tr class="odd">
<td>Laplace(μ, b)</td>
<td>e<sup>−∣x−μ∣/b</sup>/(2b)</td>
<td>μ</td>
<td>2b²</td>
<td>lasso, confidentialité</td>
</tr>
<tr class="even">
<td>Bêta(a, b)</td>
<td>∝ xᵃ⁻¹(1 − x)ᵇ⁻¹</td>
<td>a/(a + b)</td>
<td>ab/((a + b)²(a + b + 1))</td>
<td><em>a priori</em> sur une probabilité</td>
</tr>
</tbody>
</table></div>
<p><strong>Variance de la binomiale, sans calcul lourd.</strong> C’est la somme de n Bernoulli indépendantes, donc n·p(1 − p).</p>
<h3 id="s3-9">3.9 Bayes à la main : l’alarme</h3>
<p>Une alarme de maison détecte 90 % des vrais cambriolages. Elle sonne aussi 9 % des nuits sans cambriolage. Il y a un cambriolage 1 nuit sur 100. L’alarme sonne : quelle est la probabilité d’un cambriolage ?</p>
<p><strong>Avec des nombres entiers.</strong> Sur 10 000 nuits, 100 ont un cambriolage, dont 90 déclenchent l’alarme. Sur les 9 900 autres, 891 la déclenchent aussi. Donc :</p>
<p><span class="tex">{\mathbb{P}}(\text{cambriolage} \mid \text{alarme}) = \frac{90}{90 + 891} \approx 9,2\text{ }\%</span></p>
<p>L’intuition crie « 90 % ». Elle oublie que l’événement est rare. Cette erreur s’appelle l’<strong>oubli du taux de base</strong>. Elle explique pourquoi un détecteur d’événements rares a souvent beaucoup de fausses alertes.</p>
<p><strong>Forme en cotes, très pratique.</strong> Cote <em>a posteriori</em> = cote <em>a priori</em> × rapport de vraisemblance. Ici (1/99) × (0,9/0,09) = 10/99, soit 10/109 ≈ 9,2 %.</p>
<h3 id="s3-10">3.10 Changement de variable</h3>
<p><strong>L’image.</strong> On étire une pâte : là où elle s’étire, elle s’amincit. La quantité totale ne change pas.</p>
<p>Si Y = g(X), avec g bijective et différentiable ainsi que son inverse :</p>
<p><span class="tex">p_{Y}(y) = p_{X}(g^{- 1}(y))\text{ }|\det J_{g^{- 1}}(y)|</span></p>
<p><strong>Exemple.</strong> X uniforme sur [0, 1] et Y = −ln X. Alors g⁻¹(y) = e<sup>−y</sup>, de dérivée −e<sup>−y</sup>. Donc p<sub>Y</sub>(y) = e<sup>−y</sup> pour y &gt; 0 : c’est la loi exponentielle.</p>
<p><strong>Méthode de l’inverse.</strong> Si F est une fonction de répartition continue strictement croissante et U est uniforme sur [0, 1], alors F⁻¹(U) a pour répartition F, car ℙ(F⁻¹(U) ≤ x) = ℙ(U ≤ F(x)) = F(x). ∎ L’ordinateur fabrique ainsi beaucoup de lois à partir d’une seule.</p>
<h3 id="s3-11">3.11 Démonstration du conditionnement gaussien</h3>
<p>Soit (X₁, X₂) gaussien, avec Σ₂₂ inversible. On pose :</p>
<p><span class="tex">Z = X_{1} - \Sigma_{12}\Sigma_{22}^{- 1}X_{2}</span></p>
<ol type="1">
<li><p>(Z, X₂) est gaussien, comme transformée linéaire d’un vecteur gaussien.</p></li>
<li><p>Cov(Z, X₂) = Σ₁₂ − Σ₁₂Σ₂₂⁻¹Σ₂₂ = 0. Pour un vecteur gaussien, cela implique que Z et X₂ sont indépendants.</p></li>
<li><p>Donc, sachant X₂ = x₂, X₁ = Z + Σ₁₂Σ₂₂⁻¹x₂, où Z garde sa loi.</p></li>
<li><p>𝔼Z = μ₁ − Σ₁₂Σ₂₂⁻¹μ₂ et Cov(Z) = Σ₁₁ − Σ₁₂Σ₂₂⁻¹Σ₂₁. On retrouve la formule du 3.3. ∎</p></li>
</ol>
<p><strong>Exemple.</strong> Deux notes de moyenne 10, d’écart-type 2 et de corrélation 0,8. Un élève a 14 à la première. La seconde suit une loi de moyenne 10 + 0,8 × 4 = 13,2 et de variance 4 × (1 − 0,64) = 1,44, donc d’écart-type 1,2.</p>
<h3 id="s3-12">3.12 Preuves de la loi des grands nombres et du TCL</h3>
<p><strong>Loi faible.</strong> Var(X̄<sub>n</sub>) = σ²/n. Tchebychev donne, pour tout t &gt; 0 :</p>
<p><span class="tex">{\mathbb{P}}(|{\bar{X}}_{n} - \mu| \geq t) \leq \frac{\sigma^{2}}{nt^{2}}\text{\;}\underset{n \rightarrow \infty}{\overset{}{\longrightarrow}}\text{\;}0\text{\quad\quad}\blacksquare</span></p>
<p><strong>Théorème central limite (idée).</strong> On suppose μ = 0 et σ = 1. La fonction caractéristique φ(u) = 𝔼[e<sup>iuX</sup>] vérifie φ(u) = 1 − u²/2 + o(u²). Par indépendance :</p>
<p><span class="tex">{\mathbb{E}}\left\lbrack e^{iu\sqrt{n}{\bar{X}}_{n}} \right\rbrack = \varphi\left( \frac{u}{\sqrt{n}} \right)^{n} = \left( 1 - \frac{u^{2}}{2n} + o\left( \frac{1}{n} \right) \right)^{n} \longrightarrow e^{- u^{2}/2}</span></p>
<p>C’est la fonction caractéristique de 𝒩(0, 1). Le théorème de continuité de Lévy conclut. ∎</p>
<p><strong>Intervalle de confiance.</strong> Un modèle a 870 bonnes réponses sur 1 000. L’estimation est 0,87, d’écart-type √(0,87 × 0,13/1000) ≈ 0,0106. L’intervalle à 95 % est 0,87 ± 1,96 × 0,0106, soit environ [0,849 ; 0,891]. Un concurrent à 0,88 sur un autre échantillon n’est donc pas clairement meilleur.</p>
<p><strong>Bootstrap.</strong> Sans formule d’écart-type, on tire B nouveaux échantillons avec remise dans les données, on recalcule la statistique à chaque fois, et on regarde sa dispersion.</p>
<h3 id="s3-13">3.13 Variables sous-gaussiennes et inégalité de Bernstein</h3>
<p><strong>Définition.</strong> X centrée est σ-sous-gaussienne si, pour tout s réel :</p>
<p><span class="tex">{\mathbb{E}}\lbrack e^{sX}\rbrack \leq e^{s^{2}\sigma^{2}/2}</span></p>
<p>Alors ℙ(X ≥ t) ≤ e<sup>−t²/(2σ²)</sup> : ses queues sont au plus celles d’une gaussienne. Une variable centrée à valeurs dans [a, b] est (b − a)/2-sous-gaussienne : c’est le lemme de Hoeffding.</p>
<p><strong>Inégalité maximale.</strong> Si X₁, …, X<sub>N</sub> sont σ-sous-gaussiennes, même dépendantes, alors :</p>
<p><span class="tex">{\mathbb{E}}\left\lbrack \max_{i \leq N}X_{i} \right\rbrack \leq \sigma\sqrt{2\ln N}</span></p>
<p><em>Preuve.</em> Pour s &gt; 0, Jensen donne e<sup>s𝔼max</sup> ≤ 𝔼[e<sup>s max</sup>] ≤ Σ𝔼[e<sup>sX<sub>i</sub></sup>] ≤ N e<sup>s²σ²/2</sup>. On prend le logarithme, on divise par s, et on choisit s = √(2 ln N)/σ. ∎ Le maximum de mille essais n’est donc pas si grand : le logarithme est très lent.</p>
<p><strong>Bernstein.</strong> Si les X<sub>i</sub> sont indépendantes, centrées, |X<sub>i</sub>| ≤ b et de variance au plus σ² :</p>
<p><span class="tex">{\mathbb{P}}({\bar{X}}_{n} \geq t) \leq \exp\left( - \frac{nt^{2}}{2\sigma^{2} + 2bt/3} \right)</span></p>
<p>Si la variance est petite, cette borne bat largement Hoeffding.</p>
<h3 id="s3-14">3.14 Maximum de vraisemblance : trois calculs complets</h3>
<p><strong>Pièce.</strong> On observe h piles sur n. La log-vraisemblance est h ln p + (n − h) ln(1 − p). Sa dérivée h/p − (n − h)/(1 − p) s’annule en p̂ = h/n.</p>
<p><strong>Gaussienne.</strong> La log-vraisemblance est −(n/2)ln(2πσ²) − Σ(x<sub>i</sub> − μ)²/(2σ²). On annule les dérivées :</p>
<p><span class="tex">\hat{\mu} = \frac{1}{n}\sum_{i}^{}x_{i},\text{\quad\quad}{\hat{\sigma}}^{2} = \frac{1}{n}\sum_{i}^{}\left( x_{i} - \hat{\mu} \right)^{2}</span></p>
<p><strong>Un biais caché.</strong> 𝔼[σ̂²] = ((n − 1)/n)σ². En effet, Σ(x<sub>i</sub> − μ̂)² = Σ(x<sub>i</sub> − μ)² − n(μ̂ − μ)², d’espérance nσ² − σ². On divise donc souvent par n − 1.</p>
<p><strong>Uniforme sur [0, θ].</strong> La vraisemblance vaut θ⁻ⁿ si θ ≥ max x<sub>i</sub>, et 0 sinon. Le maximum est θ̂ = max x<sub>i</sub>. Ici, pas de dérivée nulle : le maximum est au bord. Les hypothèses de régularité de la théorie de Fisher ne sont pas vérifiées.</p>
<h3 id="s3-15">3.15 Preuve de l’inégalité de Cramér-Rao</h3>
<p>Pour un paramètre réel et T(X) sans biais, on dérive 𝔼<sub>θ</sub>[T] = θ sous l’intégrale :</p>
<p><span class="tex">1 = \int_{}^{}T(x)\text{ }\partial_{\theta}p_{\theta}(x)\text{ }dx = {\mathbb{E}}\lbrack T\text{ }s_{\theta}\rbrack = \operatorname{Cov}(T,s_{\theta})</span></p>
<p>La dernière égalité vient de 𝔼[s<sub>θ</sub>] = ∂<sub>θ</sub>∫p<sub>θ</sub> = 0. Cauchy-Schwarz donne 1 ≤ Var(T)·Var(s<sub>θ</sub>) = Var(T)·I<sub>n</sub>(θ), avec I<sub>n</sub>(θ) = nI(θ) pour n observations indépendantes. ∎</p>
<p><strong>Exemple.</strong> Pour une Bernoulli, I(p) = 1/(p(1 − p)). La borne est p(1 − p)/n, exactement la variance de p̂ = h/n : cet estimateur est donc optimal parmi les sans-biais.</p>
<h3 id="s3-16">3.16 Familles exponentielles</h3>
<p><span class="tex">p_{\eta}(x) = h(x)\exp\left( \langle\eta,T(x)\rangle - A(\eta) \right)</span></p>
<p>Bernoulli, gaussienne, Poisson, exponentielle et Bêta en font partie. La fonction A contient tous les moments :</p>
<p><span class="tex">\nabla A(\eta) = {\mathbb{E}}\lbrack T(X)\rbrack,\text{\quad\quad}\nabla^{2}A(\eta) = \operatorname{Cov}(T(X)) \succeq 0</span></p>
<p><em>Preuve du premier point.</em> A(η) = log∫h(x)e<sup>⟨η, T(x)⟩</sup>dx. On dérive : ∇A = ∫T·h·e<sup>⟨η,T⟩−A</sup> = 𝔼[T]. ∎</p>
<p>La log-vraisemblance est donc concave en η, et le maximum de vraisemblance égalise les moments : 𝔼<sub>η</sub>[T] = moyenne empirique de T. Pour Bernoulli, η = ln(p/(1 − p)), et l’inverse est la sigmoïde. Voilà d’où sort la régression logistique.</p>
<h3 id="s3-17">3.17 Chaînes de Markov</h3>
<p><strong>L’image.</strong> Une grenouille saute de nénuphar en nénuphar. Son prochain saut dépend seulement de l’endroit où elle est, pas de son passé.</p>
<p><strong>Les maths.</strong> ℙ(X<sub>t+1</sub> = j | passé) = P<sub>ij</sub> si X<sub>t</sub> = i. La loi évolue selon μ<sub>t+1</sub> = μ<sub>t</sub> P. Une loi stationnaire vérifie π = πP.</p>
<p><strong>Exemple.</strong> Beau temps → beau : 0,9. Pluie → pluie : 0,6. À l’équilibre, le flux du beau vers la pluie égale le flux inverse : 0,1·π<sub>B</sub> = 0,4·π<sub>P</sub>. Avec π<sub>B</sub> + π<sub>P</sub> = 1, on trouve π = (0,8 ; 0,2).</p>
<p><strong>Théorème.</strong> Une chaîne finie, irréductible et apériodique a une unique loi stationnaire, et converge vers elle quel que soit le départ. C’est le socle de MCMC (11.4) et du renforcement (13).</p>
<h3 id="s3-18">3.18 Exercices du chapitre</h3>
<ol type="1">
<li><p>Combien de cartons d’une collection de n images faut-il acheter en moyenne pour l’avoir complète ?</p></li>
<li><p>X et Y sont indépendantes, de loi 𝒩(0, 1). Quelle est la loi de X + Y ? De X − Y ? Sont-elles indépendantes ?</p></li>
<li><p>Montre que 𝔼[(X − c)²] est minimale en c = 𝔼X, et que 𝔼|X − c| est minimale en la médiane (loi à densité).</p></li>
</ol>
<p><strong>Corrigés.</strong></p>
<ol type="1">
<li><p>Quand on a k images, la prochaine nouvelle arrive après n/(n − k) achats en moyenne. Le total est n(1 + 1/2 + … + 1/n). Pour n = 50, environ 225 achats.</p></li>
<li><p>Les deux suivent 𝒩(0, 2). Cov(X + Y, X − Y) = 1 − 1 = 0 et le couple est gaussien, donc elles sont indépendantes.</p></li>
<li><p>Le premier point : 𝔼[(X − c)²] = Var X + (𝔼X − c)². Le second : la dérivée en c vaut ℙ(X &lt; c) − ℙ(X &gt; c), nulle quand c est la médiane.</p></li>
</ol>
<p><strong>À retenir.</strong> Choisir une perte, c’est choisir une hypothèse sur le hasard.</p>
`;

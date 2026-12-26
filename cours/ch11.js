// 11. Inférence bayésienne : savoir dire « je ne suis pas sûr »
// Texte du cours en HTML. Les formules sont en TeX dans <span class="tex">.
window.COURS = window.COURS || {};
window.COURS[11] = String.raw`
<h3 id="s11-1">11.1 Prédire avec toutes les hypothèses</h3>
<p><strong>L’image.</strong> Au lieu d’écouter un seul expert, tu écoutes tous les experts, et tu fais plus confiance à ceux qui ont eu raison jusqu’ici.</p>
<p><span class="tex">p(y \mid x,D) = \int_{}^{}p(y \mid x,\theta)\text{ }p(\theta \mid D)\text{ }d\theta</span></p>
<p><strong>Exemple exact : la pièce.</strong> Avec un <em>a priori</em> Beta(a, b) sur la probabilité de pile, après h piles et t faces, l’<em>a posteriori</em> est Beta(a + h, b + t). La moyenne vaut (a + h)/(a + b + h + t). Avec a = b = 1 et 3 piles sur 3, on prédit 4/5, et non 100 %.</p>
<h3 id="s11-2">11.2 Régression linéaire bayésienne</h3>
<p>Si w ~ 𝒩(0, τ²I) et y = Xw + ε avec ε ~ 𝒩(0, σ²I), alors :</p>
<p><span class="tex">w \mid D \sim \mathcal{N}(m,S),\text{\quad\quad}S = \left( \frac{1}{\sigma^{2}}X^{\top}X + \frac{1}{\tau^{2}}I \right)^{- 1},\text{\quad\quad}m = \frac{1}{\sigma^{2}}SX^{\top}y</span></p>
<p>La moyenne m est la solution ridge avec nλ = σ²/τ². Bayes ajoute l’incertitude S.</p>
<h3 id="s11-3">11.3 Processus gaussiens</h3>
<p><strong>L’image.</strong> On tend des élastiques souples entre des punaises. Près d’une punaise, on sait où passe l’élastique. Loin, il peut être n’importe où.</p>
<p><strong>Les maths.</strong> f ~ GP(0, k) signifie que, pour tout ensemble fini de points, (f(x₁), …, f(x<sub>m</sub>)) est gaussien de covariance k(xᵢ, xⱼ). Avec y = f(X) + bruit de variance σ², et k<sub>*</sub> le vecteur des k(xᵢ, x<sub>*</sub>) :</p>
<p><span class="tex">f(x_{\ast}) \mid D \sim \mathcal{N}\left( k_{\ast}^{\top}\left( K + \sigma^{2}I \right)^{- 1}y,\text{\;}\text{\;}k(x_{\ast},x_{\ast}) - k_{\ast}^{\top}\left( K + \sigma^{2}I \right)^{- 1}k_{\ast} \right)</span></p>
<p><em>Preuve.</em> C’est la formule de conditionnement gaussien (3.3) appliquée au vecteur (f(x<sub>*</sub>), y). ∎</p>
<p>On règle les paramètres du noyau en maximisant la vraisemblance marginale, qui équilibre seule ajustement et simplicité :</p>
<p><span class="tex">\log p(y) = - \frac{1}{2}y^{\top}\left( K + \sigma^{2}I \right)^{- 1}y - \frac{1}{2}\log\det(K + \sigma^{2}I) - \frac{n}{2}\log{2\pi}</span></p>
<h3 id="s11-4">11.4 Monte-Carlo par chaînes de Markov (MCMC)</h3>
<p><strong>L’image.</strong> Un promeneur explore une ville la nuit. Il reste plus longtemps dans les quartiers éclairés. En notant où il passe, on obtient la carte des lumières.</p>
<p><strong>Les maths.</strong> On connaît la densité cible π seulement à une constante près (la constante p(D) de Bayes est souvent incalculable). <strong>Metropolis-Hastings</strong>, depuis x :</p>
<ol type="1">
<li><p>Proposer x′ ~ q(x′|x).</p></li>
<li><p>L’accepter avec probabilité α(x, x′), sinon rester en x.</p></li>
</ol>
<p><span class="tex">\alpha(x,x^{\prime}) = \min\left( 1,\frac{\pi(x^{\prime})\text{ }q(x \mid x^{\prime})}{\pi(x)\text{ }q(x^{\prime} \mid x)} \right)</span></p>
<p><strong>Théorème.</strong> π est invariante pour cette chaîne.</p>
<p><em>Preuve.</em> Pour x ≠ x′, on vérifie l’équilibre détaillé :</p>
<p><span class="tex">\pi(x)q(x^{\prime} \mid x)\alpha(x,x^{\prime}) = \min\left( \pi(x)q(x^{\prime} \mid x),\text{ }\pi(x^{\prime})q(x \mid x^{\prime}) \right) = \pi(x^{\prime})q(x \mid x^{\prime})\alpha(x^{\prime},x)</span></p>
<p>L’expression du milieu est symétrique. En intégrant sur x, on obtient que π est conservée. ∎ Si la chaîne est de plus irréductible et apériodique, elle converge vers π.</p>
<p><strong>Langevin.</strong> On suit le gradient de log π en ajoutant du bruit. Cette idée revient dans la diffusion :</p>
<p><span class="tex">x_{t + 1} = x_{t} + \eta\text{ }\nabla\log\pi(x_{t}) + \sqrt{2\eta}\text{ }\xi_{t},\text{\quad\quad}\xi_{t} \sim \mathcal{N}(0,I)</span></p>
<h3 id="s11-5">11.5 Inférence variationnelle</h3>
<p><strong>L’image.</strong> La vraie forme est trop compliquée à dessiner. On cherche la pâte à modeler simple qui lui ressemble le plus.</p>
<p>On cherche q<sub>φ</sub> dans une famille simple qui minimise KL(q<sub>φ</sub>‖p(θ|D)). Par l’identité du 10.3, cela revient à maximiser l’ELBO, qui ne demande pas de connaître p(D) :</p>
<p><span class="tex">\operatorname{ELBO}(\varphi) = {\mathbb{E}}_{q_{\varphi}}\lbrack\log p(D \mid \theta)\rbrack - \operatorname{KL}\left( q_{\varphi}(\theta)\text{ }\|\text{ }p(\theta) \right)</span></p>
<p>MCMC est exact à la limite mais lent. Le variationnel est rapide mais biaisé, et sous-estime souvent l’incertitude.</p>
<h3 id="s11-6">11.6 Lois conjuguées</h3>
<p><strong>L’image.</strong> Certaines pâtes gardent leur forme quand on y ajoute de la farine. Une loi conjuguée garde sa forme quand on y ajoute des données.</p>
<div class="defile"><table>

<thead>
<tr class="header">
<th>Données</th>
<th><em>A priori</em></th>
<th><em>A posteriori</em></th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td>h piles, t faces</td>
<td>Bêta(a, b)</td>
<td>Bêta(a + h, b + t)</td>
</tr>
<tr class="even">
<td>comptages n₁, …, n<sub>K</sub></td>
<td>Dirichlet(a₁, …, a<sub>K</sub>)</td>
<td>Dirichlet(a<sub>k</sub> + n<sub>k</sub>)</td>
</tr>
<tr class="odd">
<td>n valeurs de Poisson, somme S</td>
<td>Gamma(a, b)</td>
<td>Gamma(a + S, b + n)</td>
</tr>
<tr class="even">
<td>n valeurs 𝒩(μ, σ²), σ connu</td>
<td>𝒩(m₀, τ²)</td>
<td>gaussienne, ci-dessous</td>
</tr>
</tbody>
</table></div>
<p><strong>Preuve pour la pièce.</strong> p(θ|D) ∝ θʰ(1 − θ)ᵗ·θᵃ⁻¹(1 − θ)ᵇ⁻¹ = θᵃ⁺ʰ⁻¹(1 − θ)ᵇ⁺ᵗ⁻¹. On reconnaît une Bêta. ∎</p>
<p><strong>Cas gaussien.</strong> En complétant le carré :</p>
<p><span class="tex">\frac{1}{\tau_{n}^{2}} = \frac{1}{\tau^{2}} + \frac{n}{\sigma^{2}},\text{\quad\quad}m_{n} = \tau_{n}^{2}\left( \frac{m_{0}}{\tau^{2}} + \frac{n\bar{x}}{\sigma^{2}} \right)</span></p>
<p>Les <strong>précisions</strong> (inverses des variances) s’additionnent. La moyenne finale est une moyenne pondérée entre l’opinion de départ et les données.</p>
<p><strong>Exemple.</strong> Je crois qu’un colis pèse 10 kg, avec un écart-type de 2. Une balance d’écart-type 1 affiche 15. Précisions : 0,25 et 1. La nouvelle moyenne est (0,25 × 10 + 1 × 15)/1,25 = 14, et la variance 0,8. La balance est plus fiable, donc elle pèse plus dans le résultat.</p>
<h3 id="s11-7">11.7 Comparer deux modèles : l’évidence</h3>
<p><strong>L’image.</strong> Un élève prédit « entre 1 et 1 000 », un autre « entre 40 et 50 ». La réponse est 43. Les deux ont raison, mais le second mérite plus de points : il a pris un risque.</p>
<p>L’évidence d’un modèle M est la probabilité moyenne qu’il donnait aux données :</p>
<p><span class="tex">p(D \mid M) = \int_{}^{}p(D \mid \theta,M)\text{ }p(\theta \mid M)\text{ }d\theta</span></p>
<p>Un modèle trop souple étale sa probabilité partout et en donne peu à chaque jeu de données. C’est un <strong>rasoir d’Occam</strong> automatique.</p>
<p><strong>Exemple.</strong> On observe une suite précise de 10 lancers avec 9 piles. Modèle « pièce équilibrée » : 2⁻¹⁰ ≈ 0,00098. Modèle « biais inconnu uniforme » : ∫θ⁹(1 − θ)dθ = 1/110 ≈ 0,0091. Le second est 9,3 fois mieux soutenu. Avec 5 piles, le résultat s’inverse : 0,00098 contre 1/2772 ≈ 0,00036.</p>
<p><strong>Approximation de Laplace.</strong> On remplace la bosse par une gaussienne centrée au maximum θ̂, avec H la hessienne de −log p(D, θ) :</p>
<p><span class="tex">\log p(D) \approx \log p(D \mid \hat{\theta}) + \log p(\hat{\theta}) + \frac{d}{2}\log{2\pi} - \frac{1}{2}\log{\det H}</span></p>
<p>Comme H grandit comme n, log det H ≈ d log n. En gardant les termes dominants, on obtient le critère <strong>BIC</strong> : log p(D) ≈ log p(D|θ̂) − (d/2)log n.</p>
<h3 id="s11-8">11.8 Échantillonnage d’importance</h3>
<p>On veut 𝔼<sub>π</sub>[f], mais on ne sait tirer que selon q :</p>
<p><span class="tex">{\mathbb{E}}_{\pi}\lbrack f\rbrack = {\mathbb{E}}_{q}\left\lbrack \frac{\pi(x)}{q(x)}f(x) \right\rbrack \approx \frac{\sum_{i}^{}w_{i}f(x_{i})}{\sum_{i}^{}w_{i}},\text{\quad\quad}w_{i} = \frac{\pi(x_{i})}{q(x_{i})}</span></p>
<p>La version normalisée fonctionne même si π n’est connue qu’à une constante près. Sa qualité se mesure par la <strong>taille effective</strong> :</p>
<p><span class="tex">n_{eff} = \frac{\left( \sum_{i}^{}w_{i} \right)^{2}}{\sum_{i}^{}w_{i}^{2}}</span></p>
<p>Si un seul poids domine, n<sub>eff</sub> ≈ 1 : mille tirages n’en valent qu’un. Cela arrive presque toujours en grande dimension, d’où MCMC.</p>
<h3 id="s11-9">11.9 Gibbs et Monte-Carlo hamiltonien</h3>
<p><strong>Gibbs.</strong> On retire chaque variable à son tour selon sa loi conditionnelle, les autres étant fixées. C’est un Metropolis-Hastings dont la proposition est toujours acceptée.</p>
<p><em>Preuve.</em> On note x₋ⱼ toutes les coordonnées sauf la j-ième. La proposition tire x′ⱼ selon π(· | x₋ⱼ) et garde les autres coordonnées. Le rapport vaut :</p>
<p><span class="tex">\frac{\pi(x^{\prime})\text{ }q(x \mid x^{\prime})}{\pi(x)\text{ }q(x^{\prime} \mid x)} = \frac{\pi(x_{j}^{\prime} \mid x_{- j})\pi(x_{- j})\text{ }\pi(x_{j} \mid x_{- j})}{\pi(x_{j} \mid x_{- j})\pi(x_{- j})\text{ }\pi(x_{j}^{\prime} \mid x_{- j})} = 1\text{\quad\quad}\blacksquare</span></p>
<p><strong>Hamiltonien (HMC).</strong> On imagine une bille sur le relief U(x) = −log π(x), et on lui donne une pichenette v ~ 𝒩(0, I). Elle roule, ce qui la mène loin sans quitter les zones probables. Un pas de saute-mouton (<em>leapfrog</em>) :</p>
<p><span class="tex">v \leftarrow v - \frac{\eta}{2}\nabla U(x),\text{\quad\quad}x \leftarrow x + \eta v,\text{\quad\quad}v \leftarrow v - \frac{\eta}{2}\nabla U(x)</span></p>
<p>Ce schéma est réversible et conserve les volumes. On corrige la petite erreur d’énergie par une acceptation de Metropolis. HMC explore bien mieux que la marche au hasard en grande dimension.</p>
<p><strong>Vérifier une chaîne.</strong> On jette le début. On lance plusieurs chaînes depuis des départs différents, et on compare la variance entre chaînes à la variance interne (statistique R̂, proche de 1 si tout va bien).</p>
<h3 id="s11-10">11.10 Champ moyen : la mise à jour exacte</h3>
<p>On suppose q(θ) = Πq<sub>j</sub>(θ<sub>j</sub>). En fixant tous les facteurs sauf un, l’ELBO est maximal pour :</p>
<p><span class="tex">q_{j}^{\star}(\theta_{j}) \propto \exp\left( {\mathbb{E}}_{q_{- j}}\left\lbrack \log p(\theta,D) \right\rbrack \right)</span></p>
<p><em>Preuve.</em> En fonction de q<sub>j</sub> seul, l’ELBO vaut 𝔼<sub>q<sub>j</sub></sub>[log q<sub>j*</sub>] − 𝔼<sub>q<sub>j</sub></sub>[log q<sub>j</sub>] + constante = −KL(q<sub>j</sub>‖q<sub>j*</sub>) + constante. Gibbs conclut. ∎ On met à jour les facteurs à tour de rôle, et l’ELBO monte à chaque fois.</p>
<p><strong>Pourquoi l’incertitude est sous-estimée.</strong> Prenons deux variables gaussiennes de variance 1 et de corrélation 0,9. Le champ moyen trouve pour chacune la variance 1 − 0,81 = 0,19 au lieu de 1. Il voit la largeur de la crête, pas sa longueur.</p>
<h3 id="s11-11">11.11 Incertitude dans les réseaux</h3>
<p><strong>Deux sortes d’incertitude.</strong></p>
<ul>
<li><p><strong>Aléatoire</strong> : le monde est bruité. Plus de données n’aide pas.</p></li>
<li><p><strong>Épistémique</strong> : on ne sait pas encore. Plus de données aide.</p></li>
</ul>
<p>La formule de la variance totale (3.2) les sépare :</p>
<p><span class="tex">\operatorname{Var}(Y \mid x) = \underset{\text{aléatoire}}{\overset{{\mathbb{E}}_{\theta}\lbrack \operatorname{Var}(Y \mid x,\theta)\rbrack}{\underbrace{}}} + \underset{\text{épistémique}}{\overset{{Var}_{\theta}({\mathbb{E}}\lbrack Y \mid x,\theta\rbrack)}{\underbrace{}}}</span></p>
<p><strong>Ensembles profonds.</strong> On entraîne cinq réseaux avec des hasards différents. S’ils sont d’accord, on a confiance. S’ils se disputent, l’incertitude épistémique est grande. C’est simple, cher et souvent très bon.</p>
<p><strong>Approximation de Laplace, dropout à la prédiction, SG-Langevin</strong> sont d’autres solutions, moins coûteuses ou plus proches de Bayes.</p>
<h3 id="s11-12">11.12 Prédiction conforme : une garantie sans hypothèse de loi</h3>
<p><strong>L’image.</strong> Au lieu de dire « il fera 20° », je dis « entre 17° et 23° », et je promets d’avoir raison 9 fois sur 10.</p>
<p><strong>Méthode.</strong> On garde n exemples de calibration que le modèle f n’a pas vus.</p>
<ol type="1">
<li><p>On calcule les scores s<sub>i</sub> = |y<sub>i</sub> − f(x<sub>i</sub>)|.</p></li>
<li><p>On prend q̂, le ⌈(n + 1)(1 − α)⌉-ième plus petit score.</p></li>
<li><p>On annonce l’intervalle C(x) = [f(x) − q̂, f(x) + q̂].</p></li>
</ol>
<p><strong>Théorème.</strong> Si les n exemples et le nouveau sont échangeables, alors ℙ(Y ∈ C(X)) ≥ 1 − α.</p>
<p><em>Preuve.</em> Le score du nouvel exemple a un rang uniforme parmi les n + 1 scores (en départageant les égalités au hasard). La probabilité que ce rang soit au plus ⌈(n + 1)(1 − α)⌉ est au moins 1 − α. ∎</p>
<p><strong>Exemple.</strong> n = 99 et α = 0,1 : on prend le 90e plus petit score. La garantie vaut quel que soit le modèle, même mauvais : l’intervalle est alors simplement très large. Elle est vraie en moyenne sur les x, pas pour chaque x.</p>
<h3 id="s11-13">11.13 Suivre un état caché : Kalman et HMM</h3>
<p><strong>L’image.</strong> Tu suis un sous-marin. Entre deux bips du sonar, tu devines où il va. À chaque bip, tu corriges.</p>
<p><strong>Modèle.</strong> x<sub>t</sub> = Ax<sub>t−1</sub> + bruit(Q), et y<sub>t</sub> = Cx<sub>t</sub> + bruit(R). Tout est gaussien, donc la croyance reste gaussienne, de moyenne m et de covariance S.</p>
<p><span class="tex">\begin{aligned}
\text{prédire :}\text{\quad} &amp; \bar{m} = Am,\text{\quad\quad}\bar{S} = ASA^{\top} + Q \\[3mm] 
\text{corriger :}\text{\quad} &amp; K = \bar{S}C^{\top}\left( C\bar{S}C^{\top} + R \right)^{- 1},\text{\quad\quad}m = \bar{m} + K(y - C\bar{m}),\text{\quad\quad}S = (I - KC)\bar{S}
\end{aligned}</span></p>
<p>La correction est la formule de conditionnement gaussien (3.3). K, le gain de Kalman, dit à quel point faire confiance à la mesure. En dimension 1 avec S̄ = 4 et R = 1, K = 0,8 : c’est l’exemple du colis (11.6).</p>
<p><strong>Chaîne de Markov cachée.</strong> Si l’état prend K valeurs, on calcule α<sub>t</sub>(k) = p(y₁, …, y<sub>t</sub>, z<sub>t</sub> = k) de proche en proche :</p>
<p><span class="tex">\alpha_{t}(k) = p(y_{t} \mid z_{t} = k)\sum_{j}^{}\alpha_{t - 1}(j)\text{ }P_{jk}</span></p>
<p>Le coût est O(TK²) au lieu de Kᵀ chemins. En remplaçant la somme par un maximum, on obtient l’algorithme de <strong>Viterbi</strong>, qui trouve la suite d’états la plus probable.</p>
<h3 id="s11-14">11.14 Optimisation bayésienne</h3>
<p><strong>L’image.</strong> Tu cherches le meilleur endroit pour creuser un puits, et chaque forage coûte cher. Tu creuses là où c’est prometteur, ou là où tu ne sais rien.</p>
<p>On modélise la fonction inconnue par un processus gaussien, de moyenne m(x) et d’écart-type s(x). Pour maximiser, on choisit le point suivant par amélioration espérée. Avec f⁺ la meilleure valeur connue et u = (m(x) − f⁺)/s(x) :</p>
<p><span class="tex">\operatorname{EI}(x) = {\mathbb{E}}\left\lbrack \max(f(x) - f^{+},0) \right\rbrack = (m(x) - f^{+})\text{ }\Phi(u) + s(x)\text{ }\varphi(u)</span></p>
<p>Le premier terme exploite, le second explore. C’est utile pour régler les hyperparamètres d’un gros modèle.</p>
<h3 id="s11-15">11.15 Exercices du chapitre</h3>
<ol type="1">
<li><p><em>A priori</em> Bêta(2, 2), puis 7 piles et 3 faces. Donne la moyenne <em>a posteriori</em> et le MAP.</p></li>
<li><p>Vérifie que la moyenne <em>a posteriori</em> minimise l’erreur quadratique espérée.</p></li>
<li><p>Que devient la prédiction d’un processus gaussien à noyau RBF très loin des données ?</p></li>
</ol>
<p><strong>Corrigés.</strong></p>
<ol type="1">
<li><p>Bêta(9, 5) : moyenne 9/14 ≈ 0,643. MAP (9 − 1)/(14 − 2) = 0,667.</p></li>
<li><p>C’est le résultat du 6.1, appliqué à la loi de θ sachant D.</p></li>
<li><p>k<sub>*</sub> → 0, donc la moyenne revient à 0 et la variance à k(x, x) : le modèle avoue qu’il ne sait pas.</p></li>
</ol>
<p><strong>À retenir.</strong> Un bon modèle ne donne pas seulement une réponse : il donne aussi sa confiance.</p>
`;

// 4. Théorie de l’information : mesurer la surprise
// Texte du cours en HTML. Les formules sont en TeX dans <span class="tex">.
window.COURS = window.COURS || {};
window.COURS[4] = String.raw`
<h3 id="s4-1">4.1 Entropie</h3>
<p><strong>L’image.</strong> « Le soleil s’est levé » ne surprend personne. « Il neige en août » surprend beaucoup. L’information d’une nouvelle est sa surprise. L’entropie est la surprise moyenne.</p>
<p><strong>Les maths.</strong> La surprise d’un événement de probabilité p est −log p. En moyenne :</p>
<p><span class="tex">H(p) = - \sum_{x}^{}p(x)\log p(x)</span></p>
<p>Pour K issues possibles, 0 ≤ H(p) ≤ log K. Le maximum est atteint par la loi uniforme (le dé équilibré).</p>
<p><strong>Pourquoi un logarithme ?</strong> Deux événements indépendants ont une probabilité p × q, et leurs surprises doivent s’additionner. Seul le logarithme (à une constante près) transforme les produits en sommes de façon continue.</p>
<h3 id="s4-2">4.2 Divergence de Kullback-Leibler</h3>
<p><strong>L’image.</strong> Tu crois que la pièce est équilibrée, mais elle est truquée. La divergence KL mesure la surprise en trop que tu subis à cause de ta mauvaise croyance.</p>
<p><strong>Les maths.</strong></p>
<p><span class="tex">\operatorname{KL}(p\text{ }\|\text{ }q) = {\mathbb{E}}_{x \sim p}\left\lbrack \log\frac{p(x)}{q(x)} \right\rbrack</span></p>
<p><strong>Inégalité de Gibbs.</strong> KL(p‖q) ≥ 0, avec égalité si et seulement si p = q presque partout.</p>
<p><em>Preuve.</em> Le logarithme est concave. L’inégalité de Jensen donne :</p>
<p><span class="tex">- \operatorname{KL}(p\| q) = {\mathbb{E}}_{p}\left\lbrack \log\frac{q}{p} \right\rbrack \leq \log{\mathbb{E}}_{p}\left\lbrack \frac{q}{p} \right\rbrack \leq \log 1 = 0</span></p>
<p>La stricte concavité donne le cas d’égalité. ■</p>
<p><strong>Attention.</strong> KL n’est pas une distance : KL(p‖q) ≠ KL(q‖p) en général. Minimiser KL(p‖q) en q force q à couvrir toute la masse de p. Minimiser KL(q‖p) pousse q à se concentrer sur un seul mode.</p>
<p><strong>Entre deux gaussiennes</strong> de dimension d (formule utilisée par les VAE) :</p>
<p><span class="tex">\operatorname{KL}\left( \mathcal{N}(\mu,\operatorname{diag}(\sigma^{2}))\text{ }\|\text{ }\mathcal{N}(0,I) \right) = \frac{1}{2}\sum_{j = 1}^{d}\left( \mu_{j}^{2} + \sigma_{j}^{2} - 1 - \log\sigma_{j}^{2} \right)</span></p>
<h3 id="s4-3">4.3 Entropie croisée : la perte des classifieurs et des LLM</h3>
<p><span class="tex">H(p,q) = - {\mathbb{E}}_{x \sim p}\lbrack\log q(x)\rbrack = H(p) + \operatorname{KL}(p\| q)</span></p>
<p>Comme H(p) ne dépend pas du modèle q, trois phrases deviennent équivalentes : minimiser l’entropie croisée, minimiser KL(données‖modèle), maximiser la vraisemblance.</p>
<p><strong>Exemple.</strong> L’image est un chat. Si le modèle donne « chat » à 0,9, la perte vaut −ln 0,9 ≈ 0,105. S’il donne 0,01, elle vaut −ln 0,01 ≈ 4,6. Se tromper avec assurance coûte très cher.</p>
<h3 id="s4-4">4.4 Information mutuelle</h3>
<p><strong>L’image.</strong> Combien savoir la météo t’aide-t-il à deviner si ton ami a un parapluie ?</p>
<p><span class="tex">I(X;Y) = \operatorname{KL}\left( p(x,y)\text{ }\|\text{ }p(x)p(y) \right) = H(X) - H(X \mid Y) \geq 0</span></p>
<p><strong>Inégalité de traitement des données.</strong> Si X → Y → Z est une chaîne de Markov, alors I(X; Z) ≤ I(X; Y). Aucun calcul sur Y ne peut créer de l’information sur X.</p>
<h3 id="s4-5">4.5 Transport optimal</h3>
<p><strong>L’image.</strong> Tu as un tas de sable et un trou d’une autre forme. Quel est l’effort minimal pour remplir le trou ?</p>
<p><span class="tex">W_{1}(p,q) = \inf_{\gamma \in \Pi(p,q)}{\mathbb{E}}_{(x,y) \sim \gamma}\| x - y\| = \sup_{\| f\|_{Lip} \leq 1}{\mathbb{E}}_{p}\lbrack f\rbrack - {\mathbb{E}}_{q}\lbrack f\rbrack</span></p>
<p>Π(p, q) est l’ensemble des lois jointes de marginales p et q. L’égalité est la dualité de Kantorovich-Rubinstein. Cette distance reste utile même quand p et q ne se touchent pas, alors que KL devient infinie (chapitre 12).</p>
<h3 id="s4-6">4.6 L’entropie comme nombre de questions</h3>
<p><strong>L’image.</strong> Au jeu « Devine à quoi je pense », combien de questions oui/non faut-il en moyenne ? C’est l’entropie, comptée en bits (logarithme en base 2).</p>
<p><strong>Exemples.</strong></p>
<ul>
<li><p>Pièce équilibrée : 1 bit, donc une question.</p></li>
<li><p>Dé à 8 faces : log₂ 8 = 3 bits.</p></li>
<li><p>Pièce truquée à 90 % : −0,9 log₂ 0,9 − 0,1 log₂ 0,1 ≈ 0,469 bit. On devine presque à coup sûr.</p></li>
<li><p>Pièce à deux faces identiques : 0 bit.</p></li>
</ul>
<p>En apprentissage, on utilise souvent le logarithme népérien. L’unité est alors le <em>nat</em>, et 1 nat ≈ 1,443 bit.</p>
<p><strong>Preuve que la loi uniforme maximise l’entropie.</strong> Soit u la loi uniforme sur K issues :</p>
<p><span class="tex">0 \leq \operatorname{KL}(p\| u) = \sum_{x}^{}p(x)\log\frac{p(x)}{1/K} = \log K - H(p)\text{\quad\quad}\blacksquare</span></p>
<h3 id="s4-7">4.7 Codage : pourquoi l’entropie est une limite physique</h3>
<p><strong>L’image.</strong> En morse, la lettre fréquente E s’écrit avec un seul point. Les lettres rares ont des codes longs. On gagne ainsi du temps en moyenne.</p>
<p><strong>Inégalité de Kraft.</strong> Un code binaire où aucun mot n’est le début d’un autre, de longueurs ℓ(x), existe si et seulement si Σ2<sup>−ℓ(x)</sup> ≤ 1.</p>
<p><strong>Théorème de Shannon.</strong> La longueur moyenne optimale L* de codage d’un symbole vérifie :</p>
<p><span class="tex">H_{2}(p) \leq L^{\star} &lt; H_{2}(p) + 1</span></p>
<p><em>Preuve.</em> Borne inférieure : on pose Z = Σ2<sup>−ℓ(x)</sup> ≤ 1 et q(x) = 2<sup>−ℓ(x)</sup>/Z. Alors 𝔼[ℓ] − H₂(p) = KL₂(p‖q) − log₂ Z ≥ 0. Borne supérieure : ℓ(x) = ⌈−log₂ p(x)⌉ vérifie Kraft et ajoute moins de 1 bit. ∎</p>
<p><strong>Exemple de Huffman.</strong> Quatre lettres de probabilités 1/2, 1/4, 1/8, 1/8 reçoivent les codes 0, 10, 110, 111. La longueur moyenne est 0,5 + 0,5 + 0,375 + 0,375 = 1,75 bit, égale à l’entropie. Un code fixe coûterait 2 bits.</p>
<p><strong>Lien avec les LLM.</strong> Coder un texte avec un modèle q coûte H(p, q) bits par token. Un meilleur modèle de langage est donc, littéralement, un meilleur compresseur.</p>
<h3 id="s4-8">4.8 Entropie jointe et règle de la chaîne</h3>
<p><span class="tex">H(X,Y) = H(X) + H(Y \mid X),\text{\quad\quad}H(Y \mid X) = {\mathbb{E}}_{x}\left\lbrack H(Y \mid X = x) \right\rbrack</span></p>
<p><em>Preuve.</em> −log p(x, y) = −log p(x) − log p(y|x). On prend l’espérance. ∎</p>
<p><strong>Conditionner ne peut que réduire l’entropie en moyenne</strong> : H(Y|X) ≤ H(Y), car la différence est I(X; Y) ≥ 0. Une observation particulière peut toutefois augmenter l’incertitude.</p>
<p><strong>Exemple.</strong> Deux bits X et Y indépendants et équilibrés, et Z = X ⊕ Y (OU exclusif). I(X; Z) = 0 : seul, X n’apprend rien sur Z. Mais I(X; Z | Y) = 1 bit : avec Y, X révèle tout. Les informations ne s’additionnent pas toujours simplement.</p>
<p><strong>KL en chaîne.</strong></p>
<p><span class="tex">\operatorname{KL}\left( p(x,y)\| q(x,y) \right) = \operatorname{KL}\left( p(x)\| q(x) \right) + {\mathbb{E}}_{x \sim p}\text{ }\operatorname{KL}\left( p(y \mid x)\| q(y \mid x) \right)</span></p>
<p>Cette formule découpe la perte d’un modèle de diffusion étape par étape (12.4).</p>
<h3 id="s4-9">4.9 Preuve de l’inégalité de traitement des données</h3>
<p>Pour X → Y → Z, on développe I(X; Y, Z) de deux façons :</p>
<p><span class="tex">I(X;Y,Z) = I(X;Z) + I(X;Y \mid Z) = I(X;Y) + I(X;Z \mid Y)</span></p>
<p>Comme X et Z sont indépendants sachant Y, le dernier terme est nul. Comme I(X; Y | Z) ≥ 0, on a I(X; Z) ≤ I(X; Y). ∎</p>
<p><strong>Inégalité de Fano.</strong> Si l’on devine X parmi K valeurs à partir de Y, avec une probabilité d’erreur e :</p>
<p><span class="tex">H(X \mid Y) \leq h(e) + e\log(K - 1),\text{\quad\quad}h(e) = - e\log e - (1 - e)\log(1 - e)</span></p>
<p>Quand les observations contiennent trop peu d’information, aucun algorithme, même parfait, ne peut réussir. C’est l’outil standard des bornes inférieures en statistique.</p>
<h3 id="s4-10">4.10 Entropie différentielle et entropie maximale</h3>
<p>Pour une densité, h(p) = −∫p log p. Elle peut être négative : pour l’uniforme sur [0, a], elle vaut log a. Seules les différences et les KL ont un sens absolu.</p>
<p>Pour une gaussienne de dimension d :</p>
<p><span class="tex">h\left( \mathcal{N}(\mu,\Sigma) \right) = \frac{1}{2}\log\left( (2\pi e)^{d}\det\Sigma \right)</span></p>
<p><strong>Théorème.</strong> Parmi les densités de covariance Σ, la gaussienne a la plus grande entropie.</p>
<p><em>Preuve.</em> Soit p de même moyenne et même covariance que la gaussienne g. Comme log g est un polynôme de degré 2, 𝔼<sub>p</sub>[log g] = 𝔼<sub>g</sub>[log g] = −h(g). Donc 0 ≤ KL(p‖g) = −h(p) + h(g). ∎</p>
<p><strong>Lecture.</strong> Choisir une gaussienne quand on ne connaît que la moyenne et la covariance, c’est ne rien supposer de plus.</p>
<p>Plus généralement, l’entropie maximale sous des contraintes 𝔼[T(X)] = t donne une famille exponentielle (3.16). Le softmax est l’un de ces cas :</p>
<p><span class="tex">\max_{p}\text{~}\sum_{k}^{}p_{k}z_{k} + \tau H(p)\text{~} \Longrightarrow \text{~}p_{k} = \frac{e^{z_{k}/\tau}}{\sum_{j}^{}e^{z_{j}/\tau}}</span></p>
<h3 id="s4-11">4.11 KL entre deux gaussiennes générales</h3>
<p><span class="tex">\operatorname{KL}\left( \mathcal{N}_{0}\|\mathcal{N}_{1} \right) = \frac{1}{2}\left\lbrack \operatorname{tr}(\Sigma_{1}^{- 1}\Sigma_{0}) + \left( \mu_{1} - \mu_{0} \right)^{\top}\Sigma_{1}^{- 1}(\mu_{1} - \mu_{0}) - d + \log\frac{\det\Sigma_{1}}{\det\Sigma_{0}} \right\rbrack</span></p>
<p><em>Preuve.</em> On prend l’espérance sous 𝒩₀ de log(p₀/p₁). On utilise 𝔼[(x − μ)ᵀM(x − μ)] = tr(MΣ₀) si μ = μ₀, plus le carré de l’écart des moyennes sinon. ∎</p>
<p>Si les deux covariances valent σ²I, il reste ‖μ₁ − μ₀‖²/(2σ²). Comparer deux gaussiennes de même forme revient à comparer leurs centres. C’est la raison pour laquelle la perte de diffusion est une simple erreur quadratique.</p>
<h3 id="s4-12">4.12 Autres divergences</h3>
<p><strong>f-divergences.</strong> Pour f convexe avec f(1) = 0 :</p>
<p><span class="tex">D_{f}(p\| q) = {\mathbb{E}}_{q}\left\lbrack f\left( \frac{p(x)}{q(x)} \right) \right\rbrack \geq 0</span></p>
<div class="defile"><table>

<thead>
<tr class="header">
<th>Nom</th>
<th>f(t)</th>
<th>Propriété</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td>KL(p‖q)</td>
<td>t log t</td>
<td>peut être infinie</td>
</tr>
<tr class="even">
<td>KL(q‖p)</td>
<td>−log t</td>
<td>cherche un mode</td>
</tr>
<tr class="odd">
<td>Variation totale</td>
<td>½∣t − 1∣</td>
<td>vraie distance, entre 0 et 1</td>
</tr>
<tr class="even">
<td>Khi-deux</td>
<td>(t − 1)²</td>
<td>très sensible aux grands rapports</td>
</tr>
<tr class="odd">
<td>Hellinger²</td>
<td>(√t − 1)²</td>
<td>sa racine carrée est une distance</td>
</tr>
</tbody>
</table></div>
<p><strong>Variation totale.</strong> TV(p, q) = sup<sub>A</sub> |p(A) − q(A)|. C’est le meilleur avantage possible d’un détective : avec un tirage et des chances égales, il distingue p de q avec probabilité de succès au plus (1 + TV)/2.</p>
<p><strong>Inégalité de Pinsker</strong> (KL en nats) :</p>
<p><span class="tex">\operatorname{TV}(p,q) \leq \sqrt{\frac{1}{2}\operatorname{KL}(p\| q)}</span></p>
<p>Une petite perte d’entropie croisée garantit donc que les deux lois se ressemblent vraiment.</p>
<h3 id="s4-13">4.13 Transport optimal, plus en détail</h3>
<p><strong>En dimension 1</strong>, la solution est simple : on range les deux tas par ordre croissant et on associe le premier au premier, le deuxième au deuxième, et ainsi de suite.</p>
<p><strong>Exemple.</strong> Deux tas de trois grains : {0, 1, 3} et {5, 6, 8}. Chaque grain avance de 5, donc W₁ = 5. KL entre ces deux lois est infinie, car leurs supports sont disjoints : elle ne voit pas la distance.</p>
<p><strong>Entre gaussiennes</strong>, W₂² a une forme fermée :</p>
<p><span class="tex">W_{2}^{2} = \|\mu_{0} - \mu_{1}\|^{2} + {tr}\left( \Sigma_{0} + \Sigma_{1} - 2\left( \Sigma_{1}^{1/2}\Sigma_{0}\Sigma_{1}^{1/2} \right)^{1/2} \right)</span></p>
<p>C’est la formule du score FID, qui compare des images générées à de vraies images.</p>
<p><strong>Version régularisée (Sinkhorn).</strong> Résoudre le transport exact sur n points coûte de l’ordre de n³. On ajoute une pénalité d’entropie de force ε. La solution a la forme γ = diag(u)·K·diag(v), avec K<sub>ij</sub> = e<sup>−C<sub>ij</sub>/ε</sup>. On alterne, avec des divisions terme à terme :</p>
<p><span class="tex">u \leftarrow \frac{a}{Kv},\text{\quad\quad}v \leftarrow \frac{b}{K^{\top}u}</span></p>
<p>Chaque étape corrige une marge : d’abord les lignes, puis les colonnes.</p>
<h3 id="s4-14">4.14 Le goulot d’information</h3>
<p><strong>L’image.</strong> Fais un résumé d’une leçon : garde ce qui servira à l’examen, jette le reste.</p>
<p>On cherche une représentation T de X utile pour prédire Y :</p>
<p><span class="tex">\min_{p(t|x)}\text{~}I(X;T) - \beta\text{ }I(T;Y)</span></p>
<p>Le premier terme force à oublier, le second à garder l’essentiel. Le VAE (12.1) optimise une borne d’un objectif de ce type.</p>
<h3 id="s4-15">4.15 Exercices du chapitre</h3>
<ol type="1">
<li><p>Calcule H(X, Y), H(Y|X) et I(X; Y) pour la table : p(0,0) = 1/2, p(0,1) = 0, p(1,0) = 1/4, p(1,1) = 1/4.</p></li>
<li><p>Montre que H(g(X)) ≤ H(X) pour toute fonction g.</p></li>
<li><p>Un modèle de langage a une perte de 2,0 nats par token. Quelle est sa perplexité ? Combien de bits par token ?</p></li>
</ol>
<p><strong>Corrigés.</strong></p>
<ol type="1">
<li><p>H(X, Y) = 1,5 bit. X est équilibrée, donc H(X) = 1 et H(Y|X) = 0,5 bit. ℙ(Y = 0) = 3/4, donc H(Y) ≈ 0,811 et I(X; Y) ≈ 0,311 bit.</p></li>
<li><p>H(X, g(X)) = H(X) + 0, mais aussi H(g(X)) + H(X|g(X)) ≥ H(g(X)).</p></li>
<li><p>e² ≈ 7,39. En bits : 2,0/ln 2 ≈ 2,89.</p></li>
</ol>
<p><strong>À retenir.</strong> Un modèle de langage est entraîné à être le moins surpris possible par le mot suivant.</p>
`;

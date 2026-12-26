// 2. Calcul différentiel : savoir dans quel sens tourner le bouton
// Texte du cours en HTML. Les formules sont en TeX dans <span class="tex">.
window.COURS = window.COURS || {};
window.COURS[2] = String.raw`
<h3 id="s2-1">2.1 Dérivée et gradient</h3>
<p><strong>L’image.</strong> Tu es sur une colline dans le brouillard. Avec ton pied, tu sens la pente. La dérivée est cette pente. Avec plusieurs directions possibles, le gradient est la flèche qui montre où ça monte le plus.</p>
<p><strong>Les maths.</strong> f : ℝᵈ → ℝ est différentiable en x s’il existe un vecteur ∇f(x) tel que :</p>
<p><span class="tex">f(x + h) = f(x) + \langle\nabla f(x),h\rangle + o(\| h\|),\text{\quad\quad}\nabla f = \left( \frac{\partial f}{\partial x_{1}},\ldots,\frac{\partial f}{\partial x_{d}} \right)^{\top}</span></p>
<p><strong>Pourquoi le gradient est la plus forte montée.</strong> Pour une direction u de norme 1, la pente vaut ⟨∇f(x), u⟩. Par Cauchy-Schwarz elle est au plus ‖∇f(x)‖, avec égalité quand u est dans le sens du gradient. Pour descendre, on va donc dans le sens −∇f(x). ■</p>
<h3 id="s2-2">2.2 Jacobienne, hessienne, Taylor</h3>
<p><strong>L’image.</strong> Le gradient dit si ça penche. La hessienne dit si on est dans un bol, sur une bosse ou sur une selle de cheval.</p>
<p><strong>Les maths.</strong> Pour f : ℝᵈ → ℝᵐ, la jacobienne est la matrice m × d des dérivées J<sub>ij</sub> = ∂fᵢ/∂xⱼ. Pour f à valeurs réelles de classe C², la hessienne H<sub>ij</sub> = ∂²f/∂xᵢ∂xⱼ est symétrique (théorème de Schwarz), et :</p>
<p><span class="tex">f(x + h) = f(x) + \nabla f(x)^{\top}h + \frac{1}{2}h^{\top}H(x)h + o(\| h\|^{2})</span></p>
<p>En un point où ∇f = 0 :</p>
<ul>
<li><p>H définie positive : minimum local strict (le bol).</p></li>
<li><p>H définie négative : maximum local strict (la bosse).</p></li>
<li><p>H avec des valeurs propres des deux signes : point selle.</p></li>
</ul>
<p><strong>Gradients à connaître :</strong></p>
<p><span class="tex">\nabla_{x}(a^{\top}x) = a,\text{\quad}\nabla_{x}(x^{\top}Ax) = (A + A^{\top})x,\text{\quad}\nabla_{x}\| Ax - b\|^{2} = 2A^{\top}(Ax - b),\text{\quad}\nabla_{X}\log{\det X} = X^{- \top}</span></p>
<h3 id="s2-3">2.3 Règle de la chaîne</h3>
<p><strong>L’image.</strong> Des roues dentées se touchent. Si la première fait tourner la deuxième 3 fois plus vite, et la deuxième la troisième 2 fois plus vite, alors la première fait tourner la troisième 3 × 2 = 6 fois plus vite.</p>
<p><strong>Les maths.</strong></p>
<p><span class="tex">J_{g \circ f}(x) = J_{g}(f(x))\text{ }J_{f}(x)</span></p>
<h3 id="s2-4">2.4 Rétropropagation</h3>
<p><strong>L’image.</strong> Une équipe de cuisiniers rate un gâteau. On part du goût raté et on remonte la chaîne : quelle part de la faute revient au dernier cuisinier, puis à l’avant-dernier, et ainsi de suite ? Chacun corrige selon sa part.</p>
<p><img src="img/retropropagation.png" alt="Schéma" loading="lazy"></p>
<p>Rétropropagation dans un réseau à deux couches</p>
<p><strong>Les maths.</strong> Un réseau à K couches calcule, à partir de a⁰ = x :</p>
<p><span class="tex">z^{\ell} = W^{\ell}a^{\ell - 1} + b^{\ell},\text{\quad\quad}a^{\ell} = \sigma(z^{\ell}),\text{\quad\quad}L = \mathcal{L}(a^{K},y)</span></p>
<p>On définit la part de faute de la couche ℓ par δˡ = ∂L/∂zˡ. Alors, avec ⊙ le produit terme à terme :</p>
<p><span class="tex">\begin{aligned}
\delta^{K} &amp; = \nabla_{a^{K}}\mathcal{L} \odot \sigma^{\prime}(z^{K}) \\[3mm] 
\delta^{\ell} &amp; = \left( \left( W^{\ell + 1} \right)^{\top}\delta^{\ell + 1} \right) \odot \sigma^{\prime}(z^{\ell}) \\[3mm] 
\frac{\partial L}{\partial W^{\ell}} &amp; = \delta^{\ell}\left( a^{\ell - 1} \right)^{\top},\text{\quad\quad}\frac{\partial L}{\partial b^{\ell}} = \delta^{\ell}
\end{aligned}</span></p>
<p><em>Preuve.</em> Comme zˡ⁺¹ = Wˡ⁺¹σ(zˡ) + bˡ⁺¹, la règle de la chaîne donne :</p>
<p><span class="tex">\delta_{j}^{\ell} = \sum_{i}^{}\frac{\partial L}{\partial z_{i}^{\ell + 1}}\frac{\partial z_{i}^{\ell + 1}}{\partial z_{j}^{\ell}} = \sum_{i}^{}\delta_{i}^{\ell + 1}W_{ij}^{\ell + 1}\sigma^{\prime}(z_{j}^{\ell})</span></p>
<p>Ensuite ∂zᵢˡ/∂Wᵢⱼˡ = aⱼˡ⁻¹ donne la dernière ligne. ■</p>
<p><strong>Pourquoi c’est rapide.</strong> Calculer le gradient coûte seulement quelques fois le calcul de la réponse, quel que soit le nombre de paramètres. En effet, on multiplie de droite à gauche des matrices par un vecteur, jamais des matrices entre elles. C’est la <strong>différentiation automatique en mode inverse</strong>. Le prix à payer est la mémoire : il faut garder tous les aˡ.</p>
<p><strong>Exemple à la main.</strong> Un neurone ŷ = wx avec x = 2, w = 3, y = 10 et L = (ŷ − y)². On trouve ŷ = 6 et L = 16. Puis ∂L/∂w = 2(6 − 10) × 2 = −16. Le signe est négatif : il faut augmenter w. Avec un pas de 0,1, w devient 4,6, ŷ = 9,2 et L tombe à 0,64.</p>
<h3 id="s2-5">2.5 La dérivée depuis le début</h3>
<p><strong>L’image.</strong> Tu regardes le compteur de vitesse d’une voiture. La position dit où tu es, la dérivée dit à quelle vitesse cela change en ce moment.</p>
<p><strong>Définition.</strong> Pour f : ℝ → ℝ :</p>
<p><span class="tex">f^{\prime}(x) = \lim_{h \rightarrow 0}\frac{f(x + h) - f(x)}{h}</span></p>
<p><strong>Exemple avec f(x) = x².</strong> Le quotient vaut (2xh + h²)/h = 2x + h, qui tend vers 2x. En x = 3, la pente est 6 : si x augmente de 0,01, f augmente d’environ 0,06. La valeur exacte est 3,01² − 9 = 0,0601.</p>
<div class="defile"><table>

<thead>
<tr class="header">
<th>f(x)</th>
<th>f′(x)</th>
<th>Où on la rencontre</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td>xᵖ</td>
<td>p·xᵖ⁻¹</td>
<td>erreur quadratique</td>
</tr>
<tr class="even">
<td>eˣ</td>
<td>eˣ</td>
<td>softmax</td>
</tr>
<tr class="odd">
<td>ln x</td>
<td>1/x</td>
<td>vraisemblance</td>
</tr>
<tr class="even">
<td>1/(1 + e⁻ˣ)</td>
<td>s(x)(1 − s(x))</td>
<td>régression logistique</td>
</tr>
<tr class="odd">
<td>tanh x</td>
<td>1 − tanh² x</td>
<td>réseaux récurrents</td>
</tr>
<tr class="even">
<td>ln(1 + eˣ)</td>
<td>s(x)</td>
<td>perte logistique</td>
</tr>
</tbody>
</table></div>
<p><strong>Règles.</strong> (uv)′ = u′v + uv′, (u/v)′ = (u′v − uv′)/v², (f∘g)′ = (f′∘g)·g′.</p>
<p><strong>Dérivée de la sigmoïde, pas à pas.</strong> s = (1 + e⁻ˣ)⁻¹, donc :</p>
<p><span class="tex">s^{\prime}(x) = \frac{e^{- x}}{\left( 1 + e^{- x} \right)^{2}} = \frac{1}{1 + e^{- x}} \cdot \frac{e^{- x}}{1 + e^{- x}} = s(x)\left( 1 - s(x) \right)</span></p>
<p>Elle est maximale en 0, où elle vaut 1/4. C’est pourquoi une longue chaîne de sigmoïdes éteint le gradient.</p>
<h3 id="s2-6">2.6 Dérivées partielles : attention au piège</h3>
<p>Une dérivée partielle regarde une seule direction. Avoir toutes ses dérivées partielles ne suffit pas pour être différentiable.</p>
<p><strong>Contre-exemple.</strong> f(x, y) = xy/(x² + y²) avec f(0, 0) = 0. Les deux dérivées partielles en 0 existent et valent 0, car f est nulle sur les axes. Mais f(t, t) = 1/2 pour tout t ≠ 0 : f n’est même pas continue en 0.</p>
<p><strong>Théorème.</strong> Si les dérivées partielles existent et sont continues au voisinage de x, alors f est différentiable en x.</p>
<p><strong>Et ReLU ?</strong> Elle n’est pas dérivable en 0. En pratique, on choisit une valeur entre 0 et 1, le plus souvent 0. Pour une fonction convexe, l’ensemble des pentes possibles s’appelle le <strong>sous-différentiel</strong> :</p>
<p><span class="tex">\partial f(x) = \{ g:\text{~}f(y) \geq f(x) + \langle g,y - x\rangle\text{~}\text{~}\forall y\}</span></p>
<p>Pour ReLU, ∂f(0) = [0, 1]. Pour |x|, ∂f(0) = [−1, 1].</p>
<h3 id="s2-7">2.7 Calcul matriciel : la méthode des différentielles</h3>
<p><strong>L’idée.</strong> Au lieu de dériver coefficient par coefficient, on perturbe X en X + H, on garde les termes du premier ordre en H, et on les met sous la forme ⟨G, H⟩ = tr(GᵀH). Alors G est le gradient.</p>
<p><strong>Exemple 1 : f(x) = xᵀAx.</strong></p>
<p><span class="tex">(x + h)^{\top}A(x + h) = x^{\top}Ax + h^{\top}Ax + x^{\top}Ah + O(\| h\|^{2}) = f(x) + \langle(A + A^{\top})x,h\rangle + O(\| h\|^{2})</span></p>
<p><strong>Exemple 2 : f(W) = ½‖XW − Y‖²<sub>F</sub>.</strong> Le terme linéaire est tr((XW − Y)ᵀXH), donc :</p>
<p><span class="tex">\nabla_{W}f = X^{\top}(XW - Y)</span></p>
<p><strong>Exemple 3 : f(X) = log det X, avec det X &gt; 0.</strong> On écrit det(X + H) = det X · det(I + X⁻¹H). Or det(I + E) = 1 + tr(E) + O(‖E‖²), donc :</p>
<p><span class="tex">\log\det(X + H) = \log{\det X} + \operatorname{tr}(X^{- 1}H) + O(\| H\|^{2})\text{~} \Longrightarrow \text{~}\nabla f = X^{- \top}</span></p>
<p><strong>Exemple 4 : l’inverse.</strong> En différentiant XX⁻¹ = I, on trouve d(X⁻¹) = −X⁻¹(dX)X⁻¹.</p>
<p><strong>Réflexe de contrôle.</strong> Le gradient par rapport à W a toujours la même forme que W. Si les tailles ne collent pas, le calcul est faux.</p>
<h3 id="s2-8">2.8 Softmax et entropie croisée, sans rien sauter</h3>
<p>On a des scores z₁, …, z<sub>K</sub>, p<sub>k</sub> = e<sup>z<sub>k</sub></sup>/S avec S = Σe<sup>z<sub>j</sub></sup>, et la bonne classe y. La perte est L = −log p<sub>y</sub> = −z<sub>y</sub> + log S.</p>
<ol type="1">
<li><p>La dérivée de −z<sub>y</sub> par rapport à z<sub>k</sub> vaut −1 si k = y, et 0 sinon.</p></li>
<li><p>La dérivée de log S par rapport à z<sub>k</sub> vaut e<sup>z<sub>k</sub></sup>/S = p<sub>k</sub>.</p></li>
<li><p>Donc ∂L/∂z<sub>k</sub> = p<sub>k</sub> − 𝟙[k = y].</p></li>
</ol>
<p><strong>Exemple chiffré.</strong> Scores (2, 1, 0), bonne classe : la deuxième. On a p ≈ (0,665 ; 0,245 ; 0,090). Le gradient vaut (0,665 ; −0,755 ; 0,090). La descente baisse les scores 1 et 3 et monte le score 2. La somme des composantes est nulle, comme toujours.</p>
<p><strong>La hessienne</strong> vaut diag(p) − ppᵀ. Elle est SDP, car uᵀ(diag(p) − ppᵀ)u est la variance de la variable qui vaut u<sub>k</sub> avec probabilité p<sub>k</sub>. La perte est donc convexe en z.</p>
<p><strong>Stabilité numérique.</strong> e<sup>1000</sup> dépasse la capacité d’un ordinateur. On utilise l’identité suivante, avec m = max z<sub>k</sub> :</p>
<p><span class="tex">\log{\sum_{k}^{}e^{z_{k}}} = m + \log{\sum_{k}^{}e^{z_{k} - m}}</span></p>
<h3 id="s2-9">2.9 Une rétropropagation complète à deux couches</h3>
<p><strong>Données.</strong> x = (1, 2), y = 4. Première matrice W¹ de lignes (1, −1) et (0,5 ; 1). Activation ReLU. Deuxième matrice W² = (1, 2). Pas de biais. Perte L = ½(ŷ − y)².</p>
<p><strong>Aller.</strong></p>
<ol type="1">
<li><p>z¹ = (1·1 − 1·2 ; 0,5·1 + 1·2) = (−1 ; 2,5).</p></li>
<li><p>a¹ = ReLU(z¹) = (0 ; 2,5).</p></li>
<li><p>ŷ = 1·0 + 2·2,5 = 5.</p></li>
<li><p>L = ½(5 − 4)² = 0,5.</p></li>
</ol>
<p><strong>Retour.</strong></p>
<ol type="1">
<li><p>δ² = ŷ − y = 1.</p></li>
<li><p>∂L/∂W² = δ²·(a¹)ᵀ = (0 ; 2,5).</p></li>
<li><p>(W²)ᵀδ² = (1, 2), et ReLU′(z¹) = (0, 1). Donc δ¹ = (0, 2).</p></li>
<li><p>∂L/∂W¹ = δ¹xᵀ, de lignes (0, 0) et (2, 4).</p></li>
</ol>
<p><strong>Pas de descente avec η = 0,05.</strong> W² devient (1 ; 1,875). La deuxième ligne de W¹ devient (0,4 ; 0,8). On recalcule : z¹ = (−1 ; 2), ŷ = 3,75 et L = 0,03125. L’erreur a été divisée par 16.</p>
<p><strong>Ce qu’on remarque.</strong> Le premier neurone était éteint (z &lt; 0) : il ne reçoit aucun gradient et ne bouge pas. S’il est éteint pour toutes les données, il est « mort ».</p>
<h3 id="s2-10">2.10 Mode direct ou mode inverse ?</h3>
<p><strong>L’image.</strong> Une rivière a mille sources et une embouchure. Pour savoir quelle source pollue, mieux vaut remonter depuis l’embouchure que suivre mille gouttes une par une.</p>
<p>Pour f = f<sub>K</sub> ∘ … ∘ f₁, la jacobienne est J<sub>K</sub>⋯J₁.</p>
<ul>
<li><p><strong>Mode direct</strong> : on calcule J<sub>K</sub>(⋯(J₂(J₁v))). Une passe donne une colonne, c’est-à-dire l’effet d’une entrée. Coût total : d passes.</p></li>
<li><p><strong>Mode inverse</strong> : on calcule ((uᵀJ<sub>K</sub>)J<sub>K−1</sub>)⋯. Une passe donne une ligne, c’est-à-dire la sensibilité d’une sortie. Coût total : m passes.</p></li>
</ul>
<p>En apprentissage, la sortie est un seul nombre (m = 1) et d atteint des milliards. Le mode inverse gagne sans discussion.</p>
<p><strong>Réduire la mémoire.</strong> Avec le <em>checkpointing</em>, on ne garde qu’une couche sur √K et on recalcule les autres au retour. La mémoire passe de O(K) à O(√K), pour environ une passe avant supplémentaire.</p>
<p><strong>Produit hessienne-vecteur.</strong> On n’écrit jamais la hessienne, de taille d × d. On calcule Hv en dérivant une seconde fois :</p>
<p><span class="tex">Hv = \nabla_{\theta}\left\langle \nabla_{\theta}L(\theta),v \right\rangle</span></p>
<p>Le coût reste de quelques passes. Avec la méthode de la puissance (1.12), on obtient ainsi la plus grande courbure d’un réseau.</p>
<h3 id="s2-11">2.11 Vérifier un gradient numériquement</h3>
<p>On compare le gradient calculé à une différence centrée :</p>
<p><span class="tex">\frac{\partial L}{\partial\theta_{i}} \approx \frac{L(\theta + \varepsilon e_{i}) - L(\theta - \varepsilon e_{i})}{2\varepsilon}</span></p>
<p>Par Taylor, l’erreur est en O(ε²), contre O(ε) pour la différence simple. Trop petit, ε fait dominer l’arrondi. En double précision, ε ≈ 10⁻⁵ est un bon choix. L’écart relatif attendu est inférieur à environ 10⁻⁶.</p>
<h3 id="s2-12">2.12 Théorème des fonctions implicites</h3>
<p><strong>L’image.</strong> Tu règles la température du four (λ), et la recette idéale (θ*) change toute seule. Comment change-t-elle quand on tourne un peu le thermostat ?</p>
<p>Soit θ*(λ) défini par ∇<sub>θ</sub> L(θ*, λ) = 0, avec une hessienne inversible. En dérivant cette égalité par rapport à λ :</p>
<p><span class="tex">\frac{d\theta^{\star}}{d\lambda} = - \left\lbrack \nabla_{\theta\theta}^{2}L \right\rbrack^{- 1}\nabla_{\theta\lambda}^{2}L</span></p>
<p>Cette formule permet de régler des hyperparamètres par gradient, sans dériver à travers tout l’entraînement.</p>
<h3 id="s2-13">2.13 Exercices du chapitre</h3>
<ol type="1">
<li><p>Calcule le gradient de f(x) = ln(1 + e<sup>⟨w, x⟩</sup>) par rapport à x.</p></li>
<li><p>Trouve et classe les points critiques de f(x, y) = x² − y².</p></li>
<li><p>Montre que le gradient est orthogonal aux lignes de niveau.</p></li>
<li><p>Calcule ∇<sub>w</sub> de ½‖Xw − y‖² + (λ/2)‖w‖².</p></li>
</ol>
<p><strong>Corrigés.</strong></p>
<ol type="1">
<li><p>∇f = s(⟨w, x⟩)·w.</p></li>
<li><p>∇f = (2x, −2y) s’annule en (0, 0). La hessienne diag(2, −2) a des signes opposés : c’est un point selle.</p></li>
<li><p>Si f(c(t)) est constante le long d’une courbe c, alors ⟨∇f(c(t)), c′(t)⟩ = 0.</p></li>
<li><p>Xᵀ(Xw − y) + λw.</p></li>
</ol>
<p><strong>À retenir.</strong> Le gradient dit comment tourner chaque bouton, et la rétropropagation les calcule tous en un seul retour en arrière.</p>
`;

// 15. Exercices corrigés
// Texte du cours en HTML. Les formules sont en TeX dans <span class="tex">.
window.COURS = window.COURS || {};
window.COURS[15] = String.raw`
<p>Cherche au moins dix minutes avant de lire le corrigé.</p>
<h3 id="s15-1">Exercice 1 : un pas de rétropropagation à la main</h3>
<p>Soit ŷ = w₂·ReLU(w₁x) avec x = 1, w₁ = 2, w₂ = −1, y = 1 et L = ½(ŷ − y)². Calcule les gradients, puis fais un pas avec η = 0,1.</p>
<p><strong>Corrigé.</strong> Aller : z = 2, a = 2, ŷ = −2, L = 4,5. Retour : ∂L/∂ŷ = −3. Donc ∂L/∂w₂ = −3 × 2 = −6 et ∂L/∂w₁ = −3 × (−1) × 1 × 1 = 3. Après le pas : w₁ = 1,7 et w₂ = −0,4. Alors ŷ = −0,68 et L ≈ 1,41. L’erreur a bien baissé.</p>
<h3 id="s15-2">Exercice 2 : le OU exclusif</h3>
<p>Montre qu’aucun séparateur affine ne calcule XOR, puis donne un réseau à deux ReLU qui le fait.</p>
<p><strong>Corrigé.</strong> Supposons f(x) = w₁x₁ + w₂x₂ + b, avec f &gt; 0 sur (0, 1) et (1, 0), et f ≤ 0 sur (0, 0) et (1, 1). En additionnant, w₁ + w₂ + 2b &gt; 0 d’un côté et w₁ + w₂ + 2b ≤ 0 de l’autre : contradiction. Le réseau suivant convient, avec les valeurs 0, 1, 1, 0 :</p>
<p><span class="tex">f(x) = \operatorname{ReLU}(x_{1} + x_{2}) - 2\text{ }\operatorname{ReLU}(x_{1} + x_{2} - 1)</span></p>
<h3 id="s15-3">Exercice 3 : ridge est un <em>a priori</em> gaussien</h3>
<p>Montre que le MAP de y = Xw + ε, avec ε ~ 𝒩(0, σ²I) et w ~ 𝒩(0, τ²I), est une régression ridge.</p>
<p><strong>Corrigé.</strong> L’opposé du log de l’<em>a posteriori</em> vaut, à une constante près, ‖Xw − y‖²/(2σ²) + ‖w‖²/(2τ²). On multiplie par 2σ²/n : on obtient (1/n)‖Xw − y‖² + λ‖w‖² avec λ = σ²/(nτ²).</p>
<h3 id="s15-4">Exercice 4 : le pas trop grand</h3>
<p>Pour f(θ) = (a/2)θ² avec a &gt; 0, pour quels η &gt; 0 la descente de gradient converge-t-elle ?</p>
<p><strong>Corrigé.</strong> θ<sub>t+1</sub> = (1 − ηa)θ<sub>t</sub>. Il faut |1 − ηa| &lt; 1, donc 0 &lt; η &lt; 2/a. Le pas η = 1/a arrive au but en un coup.</p>
<h3 id="s15-5">Exercice 5 : combien d’exemples de test ?</h3>
<p>Combien d’exemples indépendants faut-il pour estimer un taux d’erreur à ±0,05 près, avec une confiance de 95 % ?</p>
<p><strong>Corrigé.</strong> Hoeffding : 2exp(−2n × 0,05²) ≤ 0,05, donc n ≥ ln(40)/0,005 ≈ 737,8. Il faut 738 exemples.</p>
<h3 id="s15-6">Exercice 6 : KL n’est pas symétrique</h3>
<p>Calcule KL(p‖q) et KL(q‖p) pour p = Bernoulli(0,5) et q = Bernoulli(0,9).</p>
<p><strong>Corrigé.</strong> KL(p‖q) = 0,5 ln(0,5/0,9) + 0,5 ln(0,5/0,1) ≈ 0,511. KL(q‖p) = 0,9 ln(0,9/0,5) + 0,1 ln(0,1/0,5) ≈ 0,368.</p>
<h3 id="s15-7">Exercice 7 : une ACP à la main</h3>
<p>Points : (2, 2), (−2, −2), (1, −1), (−1, 1). Trouve les axes principaux.</p>
<p><strong>Corrigé.</strong> Les données sont centrées. La covariance (1/n)XᵀX a 2,5 sur la diagonale et 1,5 ailleurs. Ses valeurs propres sont 4, de direction (1, 1)/√2, et 1, de direction (1, −1)/√2. Le premier axe explique 4/5 = 80 % de la variance.</p>
<h3 id="s15-8">Exercice 8 : compter les paramètres</h3>
<p>Un bloc Transformer a d = 512, 8 têtes avec d<sub>k</sub> = d/8, et un MLP de largeur 2 048. Combien de poids, sans biais ni normalisation ?</p>
<p><strong>Corrigé.</strong> Attention : W<sub>Q</sub>, W<sub>K</sub>, W<sub>V</sub> et W<sub>O</sub> ont chacune 512² poids, soit 4 × 262 144 = 1 048 576. MLP : 2 × 512 × 2 048 = 2 097 152. Total : 3 145 728. Les deux tiers sont dans le MLP.</p>
<h3 id="s15-9">Exercice 9 : le gain de LoRA</h3>
<p>Pour W de taille 4 096 × 4 096 et r = 8, quelle fraction des poids apprend-on ?</p>
<p><strong>Corrigé.</strong> 8 × (4 096 + 4 096) = 65 536 sur 16 777 216, soit environ 0,39 %.</p>
<h3 id="s15-10">Exercice 10 : résoudre Bellman</h3>
<p>En A, l’action « rester » rapporte 1 et l’action « partir » rapporte 0 et mène en B. En B, on reste et on gagne 2 à chaque pas. γ = 0,9. Que faire en A ?</p>
<p><strong>Corrigé.</strong> V(B) = 2/(1 − 0,9) = 20. Rester toujours en A vaut 1/(1 − 0,9) = 10. Partir vaut 0,9 × 20 = 18. Donc V(A) = 18 et il faut partir. Vérification : 1 + 0,9 × 18 = 17,2 &lt; 18.</p>
<h3 id="s15-11">Exercice 11 : la KL du VAE</h3>
<p>Démontre KL(𝒩(μ, σ²)‖𝒩(0, 1)) = ½(μ² + σ² − 1 − ln σ²).</p>
<p><strong>Corrigé.</strong> Le log du rapport des densités est −½ ln σ² − (x − μ)²/(2σ²) + x²/2. Sous 𝒩(μ, σ²), 𝔼[(x − μ)²] = σ² et 𝔼[x²] = μ² + σ². On obtient −½ ln σ² − ½ + ½(μ² + σ²).</p>
<h3 id="s15-12">Exercice 12 : le raccourci de la diffusion</h3>
<p>Montre que x<sub>t</sub> = √A<sub>t</sub> x₀ + √(1 − A<sub>t</sub>) ε, avec ε ~ 𝒩(0, I).</p>
<p><strong>Corrigé.</strong> Pour t = 1, c’est la définition. Supposons-le au rang t − 1. Alors x<sub>t</sub> = √α<sub>t</sub> x<sub>t−1</sub> + √(1 − α<sub>t</sub>) ε′ a pour moyenne √(α<sub>t</sub> A<sub>t−1</sub>) x₀ = √A<sub>t</sub> x₀. Les deux bruits sont gaussiens et indépendants, donc leurs variances s’ajoutent :</p>
<p><span class="tex">\alpha_{t}(1 - A_{t - 1}) + (1 - \alpha_{t}) = 1 - \alpha_{t}A_{t - 1} = 1 - A_{t}\text{\quad\quad}\blacksquare</span></p>
<h3 id="s15-13">Exercice 13 : coder une attention</h3>
<p>Écris une attention causale en NumPy.</p>
<p><strong>Corrigé.</strong></p>
<pre>import numpy as np

def softmax(z):
    z = z - z.max(axis=-1, keepdims=True)   # évite les débordements
    e = np.exp(z)
    return e / e.sum(axis=-1, keepdims=True)

def attention_causale(X, WQ, WK, WV):
    Q, K, V = X @ WQ, X @ WK, X @ WV
    n, dk = Q.shape
    scores = Q @ K.T / np.sqrt(dk)
    futur = np.triu(np.ones((n, n), dtype=bool), k=1)
    scores[futur] = -np.inf                 # interdit de lire l&#x27;avenir
    P = softmax(scores)
    return P @ V, P

rng = np.random.default_rng(0)
X = rng.normal(size=(4, 8))
WQ, WK, WV = (rng.normal(size=(8, 8)) for _ in range(3))
sortie, P = attention_causale(X, WQ, WK, WV)
print(P.round(2))        # triangulaire inférieure
print(P.sum(axis=1))     # chaque ligne vaut 1</pre>
`;

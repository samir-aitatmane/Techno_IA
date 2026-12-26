// 8. Réseaux de neurones : empiler des machines simples
// Texte du cours en HTML. Les formules sont en TeX dans <span class="tex">.
window.COURS = window.COURS || {};
window.COURS[8] = String.raw`
<h3 id="s8-1">8.1 Du neurone au réseau</h3>
<p><strong>L’image.</strong> Un neurone est un petit juge. Il écoute plusieurs avis, donne plus de poids à certains, additionne, puis décide s’il parle. Un réseau, ce sont des étages de juges : les premiers voient des traits, les suivants des oreilles, les derniers un chat.</p>
<p><strong>Les maths.</strong></p>
<p><span class="tex">f_{\theta}(x) = W^{K}\sigma\left( W^{K - 1}\sigma(\cdots\sigma(W^{1}x + b^{1})\cdots) + b^{K - 1} \right) + b^{K}</span></p>
<p><strong>Pourquoi σ ne peut pas être linéaire.</strong> Sinon W²(W¹x) = (W²W¹)x : cent couches vaudraient une seule matrice.</p>
<div class="defile"><table>

<thead>
<tr class="header">
<th>Activation</th>
<th>Formule</th>
<th>Dérivée</th>
<th>Remarque</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td>Sigmoïde</td>
<td>1/(1 + e⁻ᵗ)</td>
<td>s(1 − s) ≤ 1/4</td>
<td>gradients qui s’éteignent</td>
</tr>
<tr class="even">
<td>Tanh</td>
<td>tanh t</td>
<td>1 − tanh² t</td>
<td>centrée en 0</td>
</tr>
<tr class="odd">
<td>ReLU</td>
<td>max(0, t)</td>
<td>0 ou 1</td>
<td>simple, mais neurones « morts » possibles</td>
</tr>
<tr class="even">
<td>GELU</td>
<td>tΦ(t)</td>
<td>Φ(t) + tφ(t)</td>
<td>courante dans les Transformers</td>
</tr>
</tbody>
</table></div>
<p>Φ et φ sont la fonction de répartition et la densité de 𝒩(0, 1).</p>
<h3 id="s8-2">8.2 Approximation universelle</h3>
<p><strong>L’image.</strong> Avec assez de briques Lego, on peut imiter n’importe quelle forme d’aussi près qu’on veut.</p>
<p><strong>Théorème (Cybenko 1989, Hornik 1991, Leshno et al. 1993).</strong> Soit σ continue et non polynomiale. Pour toute fonction continue f sur un compact C ⊂ ℝᵈ et tout ε &gt; 0, il existe N, aᵢ, bᵢ, wᵢ tels que :</p>
<p><span class="tex">\sup_{x \in C}|f(x) - \sum_{i = 1}^{N}a_{i}\text{ }\sigma(\langle w_{i},x\rangle + b_{i})| &lt; \varepsilon</span></p>
<p><em>Idée de preuve (σ sigmoïdale).</em> Supposons que ces sommes ne soient pas denses dans C(C). Par Hahn-Banach et Riesz, il existe une mesure signée m ≠ 0 telle que ∫σ(⟨w, x⟩ + b)dm = 0 pour tous w et b. En faisant tendre l’échelle de w vers l’infini, σ devient l’indicatrice d’un demi-espace. Donc m est nulle sur tous les demi-espaces, sa transformée de Fourier est nulle, et m = 0 : contradiction. ∎</p>
<p><em>Preuve élémentaire (d = 1, ReLU).</em> Une fonction continue sur [a, b] est uniformément approchée par une fonction affine par morceaux. Or toute fonction de ce type est une constante plus une somme de ReLU, un par changement de pente. ∎</p>
<p><strong>Ce que le théorème ne dit pas</strong> : ni combien de neurones il faut, ni comment les trouver, ni si le résultat généralise.</p>
<p><strong>Pourquoi la profondeur aide.</strong> La fonction « dent de scie » composée k fois a de l’ordre de 2ᵏ morceaux. Un réseau ReLU profond la calcule avec O(k) neurones, un réseau à une couche en exige de l’ordre de 2ᵏ. Plier une feuille plusieurs fois crée beaucoup de couches très vite.</p>
<h3 id="s8-3">8.3 Initialisation et gradients qui explosent ou s’éteignent</h3>
<p><strong>L’image.</strong> Au téléphone arabe, si chacun parle un peu plus bas que le précédent, le dernier n’entend rien. Si chacun crie plus fort, le dernier est assourdi.</p>
<p><strong>Les maths.</strong> Le gradient traverse un produit de K matrices, donc :</p>
<p><span class="tex">\|\delta^{1}\| \leq \left( \prod_{\ell = 1}^{K - 1}\| W^{\ell + 1}\|\text{ }\max|\sigma^{\prime}| \right)\|\delta^{K}\|</span></p>
<p>Si chaque facteur vaut 0,5 et K = 50, il reste au plus 0,5⁴⁹ ≈ 2 × 10⁻¹⁵.</p>
<p><strong>Initialisation de He.</strong> Poids indépendants, centrés, de variance v, et N entrées par couche. Alors Var(z<sub>ℓ+1</sub>) = N·v·𝔼[(a<sub>ℓ</sub>)²]. Si z<sub>ℓ</sub> est symétrique et σ = ReLU, 𝔼[(a<sub>ℓ</sub>)²] = Var(z<sub>ℓ</sub>)/2. Pour garder la variance constante :</p>
<p><span class="tex">N \cdot v \cdot \frac{1}{2} = 1\text{~} \Longrightarrow \text{~}\operatorname{Var}(W_{ij}) = \frac{2}{N_{\text{entrée}}}\text{~}\text{(He)},\text{\quad\quad}\frac{2}{N_{\text{entrée}} + N_{\text{sortie}}}\text{~}\text{(Glorot, pour tanh)}</span></p>
<h3 id="s8-4">8.4 Connexions résiduelles et normalisation</h3>
<p><strong>L’image.</strong> On construit un ascenseur à côté de l’escalier : le message passe sans être déformé à chaque étage.</p>
<p><strong>Résidu.</strong> Avec a<sub>ℓ+1</sub> = a<sub>ℓ</sub> + F<sub>ℓ</sub>(a<sub>ℓ</sub>), la jacobienne devient I + J<sub>F</sub>. Le produit de ces matrices contient toujours un terme I : le gradient a un chemin direct.</p>
<p><strong>Normalisation de couche (LayerNorm).</strong> Avec m et s² la moyenne et la variance des composantes de a, et γ, β appris :</p>
<p><span class="tex">\operatorname{LN}(a) = \gamma \odot \frac{a - m}{\sqrt{s^{2} + \varepsilon}} + \beta</span></p>
<p>La normalisation de lot (BatchNorm) fait la même chose, mais calcule m et s² sur les exemples du mini-lot, pour chaque composante.</p>
<h3 id="s8-5">8.5 Régularisation</h3>
<ul>
<li><p><strong>Décroissance des poids</strong> : ajouter (λ/2)‖θ‖² à la perte. Pour SGD, cela multiplie θ par (1 − ηλ) à chaque pas.</p></li>
<li><p><strong>Dropout</strong> : éteindre chaque neurone avec probabilité p et diviser les autres par 1 − p. L’espérance est inchangée, car (1 − p) × a/(1 − p) = a. Personne ne peut compter sur un seul copain.</p></li>
<li><p><strong>Arrêt précoce</strong> : s’arrêter quand l’erreur de validation remonte.</p></li>
<li><p><strong>Augmentation de données</strong> : un chat retourné reste un chat.</p></li>
</ul>
<h3 id="s8-6">8.6 Biais implicite de la descente de gradient</h3>
<p><strong>Théorème.</strong> Si X (n × d, avec d &gt; n) est de rang n, la descente de gradient sur ‖Xw − y‖², partie de w₀ = 0 avec un pas assez petit, converge vers la solution de norme minimale w = Xᵀ(XXᵀ)⁻¹y.</p>
<p><em>Preuve.</em> Chaque gradient 2Xᵀ(Xw − y) est dans l’image de Xᵀ, donc w<sub>t</sub> y reste. La limite vérifie Xw = y. Toute autre solution s’écrit w + u avec Xu = 0, donc u ⟂ Im(Xᵀ) et ‖w + u‖² = ‖w‖² + ‖u‖² ≥ ‖w‖². ∎</p>
<p>Parmi toutes les solutions parfaites, l’algorithme choisit donc la plus simple sans qu’on le lui demande. C’est une clé de la double descente.</p>
<h3 id="s8-7">8.7 Noyau tangent (NTK)</h3>
<p><strong>L’image.</strong> Un très gros paquebot a tellement de boutons qu’il suffit de tourner chacun d’un cheveu pour changer de cap.</p>
<p><strong>Les maths.</strong> Pour un réseau très large, avec la paramétrisation adaptée, les poids bougent peu et on peut linéariser :</p>
<p><span class="tex">f_{\theta}(x) \approx f_{\theta_{0}}(x) + \langle\nabla_{\theta}f_{\theta_{0}}(x),\theta - \theta_{0}\rangle,\text{\quad\quad}\Theta(x,x^{\prime}) = \langle\nabla_{\theta}f_{\theta_{0}}(x),\nabla_{\theta}f_{\theta_{0}}(x^{\prime})\rangle</span></p>
<p>Sous le flot de gradient dθ/dt = −∇L avec L = ½Σ(f(xᵢ) − yᵢ)², les prédictions u sur les données d’entraînement suivent :</p>
<p><span class="tex">\frac{du}{dt} = - \Theta\text{ }(u - y)\text{~} \Longrightarrow \text{~}u(t) - y = e^{- \Theta t}(u(0) - y)</span></p>
<p>Si Θ est définie positive, l’erreur d’entraînement tend vers 0 exponentiellement vite. <strong>Limite</strong> : ce régime décrit un réseau qui n’apprend pas de nouvelles représentations, alors que les vrais réseaux le font.</p>
<h3 id="s8-8">8.8 Le perceptron, ancêtre de tout</h3>
<p><strong>L’algorithme (Rosenblatt, 1958).</strong> On part de w = 0. Pour chaque exemple mal classé, avec y ∈ {−1, +1}, on fait w ← w + y·x.</p>
<p><strong>Théorème (Novikoff).</strong> S’il existe u avec ‖u‖ = 1 et y<sub>i</sub>⟨u, x<sub>i</sub>⟩ ≥ m &gt; 0 pour tout i, et si ‖x<sub>i</sub>‖ ≤ ρ, alors le nombre d’erreurs est au plus (ρ/m)².</p>
<p><em>Preuve.</em> Après k erreurs :</p>
<ol type="1">
<li><p>⟨w, u⟩ augmente d’au moins m à chaque erreur, donc ⟨w, u⟩ ≥ km.</p></li>
<li><p>‖w + yx‖² = ‖w‖² + 2y⟨w, x⟩ + ‖x‖² ≤ ‖w‖² + ρ², car y⟨w, x⟩ ≤ 0. Donc ‖w‖² ≤ kρ².</p></li>
<li><p>Cauchy-Schwarz : km ≤ ‖w‖ ≤ √k·ρ, d’où k ≤ (ρ/m)². ∎</p></li>
</ol>
<p>Si les données ne sont pas séparables, comme pour XOR, l’algorithme ne s’arrête jamais. Il a fallu ajouter des couches.</p>
<h3 id="s8-9">8.9 Que font vraiment les couches cachées ?</h3>
<p>Un réseau ReLU découpe l’espace en régions. Dans chaque région, il est affine. Chaque neurone ajoute un pli.</p>
<p><strong>Exemple en dimension 1.</strong> La fonction chapeau, qui vaut 0 en 0, 1 en 1/2 et 0 en 1, s’écrit sur [0, 1] :</p>
<p><span class="tex">h(x) = 2\text{ }\operatorname{ReLU}(x) - 4\text{ }\operatorname{ReLU}(x - \frac{1}{2})</span></p>
<p>Composons : h∘h a deux chapeaux, h∘h∘h en a quatre. Avec k compositions, on obtient 2<sup>k−1</sup> chapeaux, donc 2ᵏ morceaux affines, pour seulement 2k neurones.</p>
<p><strong>Pourquoi un réseau plat n’y arrive pas.</strong> En dimension 1, une couche de N neurones ReLU a au plus N + 1 morceaux. Il faut donc N ≥ 2ᵏ − 1. Pour k = 20, la profondeur demande 40 neurones, la largeur plus d’un million. ∎</p>
<p><strong>Théorème de Barron.</strong> Pour les fonctions dont la transformée de Fourier vérifie C<sub>f</sub> = ∫‖ω‖|f̂(ω)|dω &lt; ∞, un réseau à une couche de N neurones sigmoïdaux atteint, pour une probabilité portée par une boule de rayon ρ :</p>
<p><span class="tex">\min_{f_{N}}\text{~}\| f - f_{N}\|_{L^{2}}^{2} \leq \frac{\left( 2\rho C_{f} \right)^{2}}{N}</span></p>
<p>La vitesse 1/N ne dépend pas explicitement de la dimension, même si C<sub>f</sub> peut cacher une forte dépendance.</p>
<h3 id="s8-10">8.10 Compter les paramètres et les opérations</h3>
<p>Une couche dense de N entrées vers P sorties a N·P poids et P biais.</p>
<p><strong>Exemple.</strong> Un réseau 784 → 128 → 10 pour lire des chiffres :</p>
<ul>
<li><p>Première couche : 784 × 128 + 128 = 100 480.</p></li>
<li><p>Deuxième couche : 128 × 10 + 10 = 1 290.</p></li>
<li><p>Total : 101 770 paramètres.</p></li>
</ul>
<p>En précision 32 bits, cela fait environ 0,4 Mo. L’entraînement avec Adam garde en plus le gradient et deux moyennes par paramètre : il faut compter environ quatre fois plus, sans les activations.</p>
<h3 id="s8-11">8.11 L’initialisation testée par le calcul</h3>
<p>Couches de 100 neurones ReLU, entrée de variance 1, et 30 couches. La variance de z est multipliée à chaque couche par 100·v/2.</p>
<div class="defile"><table>

<thead>
<tr class="header">
<th>Variance v des poids</th>
<th>Facteur par couche</th>
<th>Après 30 couches</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td>0,01</td>
<td>0,5</td>
<td>≈ 9 × 10⁻¹⁰ : le signal disparaît</td>
</tr>
<tr class="even">
<td>0,02 (He)</td>
<td>1</td>
<td>1 : le signal passe</td>
</tr>
<tr class="odd">
<td>0,04</td>
<td>2</td>
<td>≈ 10⁹ : le signal explose</td>
</tr>
</tbody>
</table></div>
<p><strong>Pourquoi pas tout à zéro ?</strong> Si tous les neurones d’une couche ont les mêmes poids, ils reçoivent le même gradient et restent identiques pour toujours. Le hasard brise cette symétrie.</p>
<h3 id="s8-12">8.12 Dropout, bruit et arrêt précoce : la même famille</h3>
<p><strong>Dropout en régression linéaire.</strong> On multiplie chaque entrée x<sub>ij</sub> par un masque m<sub>ij</sub>/(1 − p), où m<sub>ij</sub> vaut 1 avec probabilité 1 − p. En moyenne sur les masques :</p>
<p><span class="tex">{\mathbb{E}}\|(\tilde{X})w - y\|^{2} = \| Xw - y\|^{2} + \frac{p}{1 - p}\sum_{j}^{}\| X_{j}\|^{2}w_{j}^{2}</span></p>
<p><em>Preuve.</em> L’espérance de l’entrée masquée est x<sub>ij</sub>, et sa variance est x<sub>ij</sub>²·p/(1 − p). L’erreur quadratique est le carré de la moyenne plus la variance. ∎ Le dropout est ici une pénalité ridge adaptée à chaque colonne.</p>
<p><strong>Bruit sur les entrées.</strong> Ajouter un bruit gaussien de variance s² à chaque entrée donne ‖Xw − y‖² + ns²‖w‖² : c’est exactement ridge.</p>
<p><strong>Arrêt précoce.</strong> Pour la descente de gradient sur ½‖Xw − y‖² partie de 0, la composante de la prédiction selon u<sub>i</sub> après t pas est multipliée par :</p>
<p><span class="tex">1 - \left( 1 - \eta s_{i}^{2} \right)^{t}\text{\quad\quad}\text{contre}\text{\quad\quad}\frac{s_{i}^{2}}{s_{i}^{2} + \lambda}\text{~}\text{pour ridge}</span></p>
<p>Les deux laissent passer les directions fortes et retiennent les faibles. Un temps t joue le rôle de 1/(ηλ).</p>
<h3 id="s8-13">8.13 Biais implicite en classification</h3>
<p><strong>Théorème (Soudry et al., 2018).</strong> Sur des données linéairement séparables, la descente de gradient sur la perte logistique, avec un pas assez petit, fait diverger ‖w<sub>t</sub>‖, mais la direction converge :</p>
<p><span class="tex">\frac{w_{t}}{\| w_{t}\|} \longrightarrow \frac{w_{SVM}}{\| w_{SVM}\|}</span></p>
<p><em>Intuition.</em> Quand ‖w‖ grandit, la perte Σe<sup>−y<sub>i</sub>⟨w,x<sub>i</sub>⟩</sup> est dominée par les points de plus petite marge. Le gradient devient une combinaison de ces seuls points : ce sont les vecteurs de support. ∎</p>
<p>La convergence est lente, en 1/ln t. C’est pourquoi le test peut continuer à s’améliorer longtemps après que l’erreur d’entraînement a atteint 0.</p>
<h3 id="s8-14">8.14 Paysage de perte : plat ou pointu</h3>
<p><strong>L’image.</strong> Un minimum plat est une grande cuvette : si le terrain bouge un peu, tu restes en bas. Un minimum pointu est une fissure : au moindre décalage, tu es en haut.</p>
<p>La plus grande valeur propre λ<sub>max</sub> de la hessienne mesure le côté pointu. Le 5.9 montre que la descente est instable si η &gt; 2/λ<sub>max</sub>. Le pas choisit donc lui-même les minimums : un grand η interdit les fissures.</p>
<p><strong>Bord de stabilité.</strong> En lot complet, on observe souvent que λ<sub>max</sub> monte pendant l’entraînement jusqu’à environ 2/η, puis oscille autour.</p>
<p><strong>SAM</strong> cherche explicitement une zone plate :</p>
<p><span class="tex">\min_{\theta}\text{~}\max_{\| e\| \leq r}L(\theta + e),\text{\quad\quad}e^{\star} \approx r\text{ }\frac{\nabla L(\theta)}{\|\nabla L(\theta)\|}</span></p>
<p><strong>Prudence.</strong> Dans un réseau ReLU, multiplier une couche par c et diviser la suivante par c ne change pas la fonction, mais change la hessienne. « Plat » dépend donc de la façon d’écrire le réseau.</p>
<h3 id="s8-15">8.15 Diagnostiquer un entraînement</h3>
<div class="defile"><table>

<thead>
<tr class="header">
<th>Symptôme</th>
<th>Cause probable</th>
<th>Essai</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td>La perte devient NaN</td>
<td>pas trop grand, log de 0</td>
<td>diviser η par 10, écrêter</td>
</tr>
<tr class="even">
<td>La perte ne bouge pas</td>
<td>pas trop petit, neurones morts</td>
<td>augmenter η, revoir l’initialisation</td>
</tr>
<tr class="odd">
<td>Entraînement bon, test mauvais</td>
<td>sur-apprentissage</td>
<td>plus de données, régulariser</td>
</tr>
<tr class="even">
<td>Les deux mauvais</td>
<td>modèle trop petit ou données bruitées</td>
<td>agrandir, entraîner plus longtemps</td>
</tr>
<tr class="odd">
<td>Test meilleur que prévu</td>
<td>fuite de données</td>
<td>vérifier le découpage</td>
</tr>
</tbody>
</table></div>
<p><strong>Le test des dix exemples.</strong> Avant tout, vérifie que le réseau peut apprendre par cœur dix exemples. S’il n’y arrive pas, il y a une erreur dans le code.</p>
<h3 id="s8-16">8.16 Un réseau complet en NumPy</h3>
<p>Ce programme sépare deux spirales entremêlées. Il contient tout : initialisation de He, aller, retour, vérification numérique et Adam.</p>
<pre>import numpy as np

rng = np.random.default_rng(0)

# Données : deux spirales entremêlées, une par classe
n = 200
t = np.linspace(0.5, 3 * np.pi, n)
A = np.c_[t * np.cos(t), t * np.sin(t)]
X = np.r_[A, -A] / 10 + rng.normal(scale=0.02, size=(2 * n, 2))
y = np.r_[np.zeros(n, int), np.ones(n, int)]

# Initialisation de He
tailles = [2, 64, 64, 2]
W = [rng.normal(size=(a, b)) * np.sqrt(2 / a)
     for a, b in zip(tailles[:-1], tailles[1:])]
b = [np.zeros(k) for k in tailles[1:]]

def aller(X):
    a, zs, acts = X, [], [X]
    for l in range(3):
        z = a @ W[l] + b[l]
        a = np.maximum(z, 0) if l &lt; 2 else z
        zs.append(z); acts.append(a)
    return zs, acts

def perte_et_gradients(X, y):
    zs, acts = aller(X)
    s = zs[-1] - zs[-1].max(axis=1, keepdims=True)
    p = np.exp(s); p /= p.sum(axis=1, keepdims=True)
    m = len(y)
    L = -np.log(p[np.arange(m), y]).mean()
    d = p.copy(); d[np.arange(m), y] -= 1; d /= m   # p - vérité
    gW, gb = [None] * 3, [None] * 3
    for l in reversed(range(3)):
        gW[l] = acts[l].T @ d
        gb[l] = d.sum(axis=0)
        if l &gt; 0:
            d = (d @ W[l].T) * (zs[l - 1] &gt; 0)
    return L, gW, gb

# Vérification numérique d&#x27;une dérivée
L, gW, gb = perte_et_gradients(X, y)
eps = 1e-5
W[1][3, 5] += eps; Lp = perte_et_gradients(X, y)[0]
W[1][3, 5] -= 2 * eps; Lm = perte_et_gradients(X, y)[0]
W[1][3, 5] += eps
print(&quot;écart :&quot;, abs((Lp - Lm) / (2 * eps) - gW[1][3, 5]))

# Entraînement avec Adam
P = W + b
m1 = [np.zeros_like(p) for p in P]
m2 = [np.zeros_like(p) for p in P]
for k in range(1, 2001):
    L, gW, gb = perte_et_gradients(X, y)
    for i, g in enumerate(gW + gb):
        m1[i] = 0.9 * m1[i] + 0.1 * g
        m2[i] = 0.999 * m2[i] + 0.001 * g**2
        P[i] -= 0.003 * (m1[i] / (1 - 0.9**k)) / (
            np.sqrt(m2[i] / (1 - 0.999**k)) + 1e-8)
    if k % 500 == 0:
        juste = (aller(X)[1][-1].argmax(axis=1) == y).mean()
        print(k, &quot;perte&quot;, round(L, 4), &quot;exactitude&quot;, juste)</pre>
<p><strong>Résultat obtenu.</strong> L’écart entre gradient calculé et gradient numérique est d’environ 3 × 10⁻¹². Après 500 pas, la perte vaut 0,0006 et l’exactitude d’entraînement 100 %. Les données sont ici en lignes, d’où l’ordre a @ W.</p>
<h3 id="s8-17">8.17 Exercices du chapitre</h3>
<ol type="1">
<li><p>Écris min(x, y) avec des ReLU.</p></li>
<li><p>Montre qu’un réseau ReLU sans biais est positivement homogène en x : f(cx) = c·f(x) pour c &gt; 0.</p></li>
<li><p>Combien de neurones ReLU suffisent pour approcher x² sur [0, 1] à 10⁻⁴ près avec une couche ?</p></li>
</ol>
<p><strong>Corrigés.</strong></p>
<ol type="1">
<li><p>min(x, y) = y − ReLU(y − x).</p></li>
<li><p>ReLU(cz) = c·ReLU(z) pour c &gt; 0. On remonte couche par couche.</p></li>
<li><p>Interpoler x² sur un pas h donne une erreur maximale h²/4. Il faut h ≤ 0,02, donc 50 morceaux et environ 50 neurones.</p></li>
</ol>
<p><strong>À retenir.</strong> Un réseau peut tout représenter. Le difficile est de faire circuler le gradient et de généraliser.</p>
`;

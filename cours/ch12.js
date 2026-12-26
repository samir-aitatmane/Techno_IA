// 12. Modèles génératifs : apprendre à inventer
// Texte du cours en HTML. Les formules sont en TeX dans <span class="tex">.
window.COURS = window.COURS || {};
window.COURS[12] = String.raw`
<p><strong>Le but.</strong> À partir d’exemples tirés d’une loi inconnue p, construire une loi p<sub>θ</sub> dont on sait tirer de nouveaux exemples.</p>
<h3 id="s12-1">12.1 Auto-encodeur variationnel (VAE)</h3>
<p><strong>L’image.</strong> Tu résumes un dessin en trois mots, et ton ami le redessine à partir des mots. Si tous les résumés sont bien rangés, on peut inventer trois mots et obtenir un nouveau dessin.</p>
<p><strong>Les maths.</strong> z ~ 𝒩(0, I), puis x ~ p<sub>θ</sub>(x|z). La loi p<sub>θ</sub>(z|x) est incalculable, donc un encodeur q<sub>φ</sub>(z|x) = 𝒩(μ<sub>φ</sub>(x), diag σ<sub>φ</sub>²(x)) l’approche. L’ELBO devient :</p>
<p><span class="tex">\log p_{\theta}(x) \geq \underset{\text{bien redessiner}}{\overset{{\mathbb{E}}_{q_{\varphi}(z \mid x)}\lbrack\log p_{\theta}(x \mid z)\rbrack}{\underbrace{}}} - \underset{\text{bien ranger}}{\overset{KL\left( q_{\varphi}(z \mid x)\text{ }\|\text{ }\mathcal{N}(0,I) \right)}{\underbrace{}}}</span></p>
<p><strong>Astuce de reparamétrisation.</strong> On ne peut pas dériver à travers un tirage. On écrit donc z = μ<sub>φ</sub>(x) + σ<sub>φ</sub>(x) ⊙ ε avec ε ~ 𝒩(0, I). Le hasard est sorti de la route du gradient :</p>
<p><span class="tex">\nabla_{\varphi}\text{ }{\mathbb{E}}_{q_{\varphi}}\lbrack h(z)\rbrack = {\mathbb{E}}_{\varepsilon}\left\lbrack \nabla_{\varphi}h(\mu_{\varphi} + \sigma_{\varphi} \odot \varepsilon) \right\rbrack</span></p>
<h3 id="s12-2">12.2 Réseaux antagonistes (GAN)</h3>
<p><strong>L’image.</strong> Un faussaire peint de faux tableaux, un détective cherche les faux. Chacun rend l’autre meilleur.</p>
<p><span class="tex">\min_{G}\max_{D}\text{~}V(D,G) = {\mathbb{E}}_{x \sim p}\lbrack\log D(x)\rbrack + {\mathbb{E}}_{z}\lbrack\log(1 - D(G(z)))\rbrack</span></p>
<p><strong>Théorème.</strong> Soit q la loi de G(z). Le meilleur détective est D*(x) = p(x)/(p(x) + q(x)), et :</p>
<p><span class="tex">V(D^{\star},G) = - \log 4 + 2\text{ }\operatorname{JS}(p,q),\text{\quad\quad}\operatorname{JS}(p,q) = \frac{1}{2}\operatorname{KL}\left( p\text{ }\|\text{ }\frac{p + q}{2} \right) + \frac{1}{2}\operatorname{KL}\left( q\text{ }\|\text{ }\frac{p + q}{2} \right)</span></p>
<p><em>Preuve.</em> À x fixé, on maximise p log D + q log(1 − D). La dérivée p/D − q/(1 − D) s’annule en D = p/(p + q). On remplace, puis on fait apparaître (p + q)/2 en sortant deux fois −log 2. ∎ Le minimum −log 4 est atteint exactement quand q = p.</p>
<p><strong>Le problème.</strong> Si p et q ne se touchent pas, JS vaut toujours log 2 : le gradient est nul. Le <strong>GAN de Wasserstein</strong> remplace JS par W₁ (4.5) avec un critique 1-lipschitzien, et garde un gradient utile.</p>
<h3 id="s12-3">12.3 Flots normalisants</h3>
<p><strong>L’image.</strong> On part d’une boule de pâte et on la pétrit avec des gestes que l’on sait défaire.</p>
<p>Si x = g(z) avec g bijective et différentiable, ainsi que son inverse :</p>
<p><span class="tex">\log p_{X}(x) = \log p_{Z}(g^{- 1}(x)) + \log|\det J_{g^{- 1}}(x)|</span></p>
<p>Pour un calcul rapide du déterminant, on utilise des couches de couplage : y₁ = z₁ et y₂ = z₂ ⊙ exp(s(z₁)) + t(z₁). La jacobienne est triangulaire, et le log-déterminant vaut Σsᵢ(z₁).</p>
<h3 id="s12-4">12.4 Diffusion</h3>
<p><strong>L’image.</strong> Laisse tomber une goutte d’encre dans l’eau : le dessin se brouille jusqu’au gris uniforme. On apprend à la machine à passer le film à l’envers, une image à la fois.</p>
<p><strong>Aller (on ajoute du bruit).</strong> Avec 0 &lt; β<sub>t</sub> &lt; 1, α<sub>t</sub> = 1 − β<sub>t</sub> et A<sub>t</sub> = α₁α₂⋯α<sub>t</sub> :</p>
<p><span class="tex">q(x_{t} \mid x_{t - 1}) = \mathcal{N}(\sqrt{\alpha_{t}}\text{ }x_{t - 1},\beta_{t}I)\text{~} \Longrightarrow \text{~}x_{t} = \sqrt{A_{t}}\text{ }x_{0} + \sqrt{1 - A_{t}}\text{ }\varepsilon,\text{\quad}\varepsilon \sim \mathcal{N}(0,I)</span></p>
<p>On peut donc sauter directement à n’importe quelle étape t (preuve à l’exercice 12).</p>
<p><strong>Retour (on enlève le bruit).</strong> Sachant x₀, la marche arrière est une gaussienne connue, par Bayes :</p>
<p><span class="tex">q(x_{t - 1} \mid x_{t},x_{0}) = \mathcal{N}({\tilde{\mu}}_{t},{\tilde{\beta}}_{t}I),\text{\quad}{\tilde{\mu}}_{t} = \frac{1}{\sqrt{\alpha_{t}}}\left( x_{t} - \frac{\beta_{t}}{\sqrt{1 - A_{t}}}\varepsilon \right),\text{\quad}{\tilde{\beta}}_{t} = \frac{1 - A_{t - 1}}{1 - A_{t}}\beta_{t}</span></p>
<p>On maximise un ELBO. Chaque terme est une KL entre gaussiennes de même variance, donc un écart quadratique entre moyennes. Prédire la moyenne revient à prédire le bruit ε. En oubliant les poids, il reste :</p>
<p><span class="tex">L(\theta) = {\mathbb{E}}_{t,x_{0},\varepsilon}\left\lbrack \|\varepsilon - \varepsilon_{\theta}\left( \sqrt{A_{t}}\text{ }x_{0} + \sqrt{1 - A_{t}}\text{ }\varepsilon,\text{\;}t \right)\|^{2} \right\rbrack</span></p>
<p><strong>Génération.</strong> On part de x<sub>T</sub> ~ 𝒩(0, I) et on applique, pour t = T, …, 1, avec ξ = 0 au dernier pas :</p>
<p><span class="tex">x_{t - 1} = \frac{1}{\sqrt{\alpha_{t}}}\left( x_{t} - \frac{\beta_{t}}{\sqrt{1 - A_{t}}}\varepsilon_{\theta}(x_{t},t) \right) + \sqrt{\beta_{t}}\text{ }\xi,\text{\quad\quad}\xi \sim \mathcal{N}(0,I)</span></p>
<p><strong>Lien avec le score.</strong> Le score est ∇ log p<sub>t</sub>(x), la flèche vers les images plus plausibles. La formule de Tweedie donne :</p>
<p><span class="tex">\nabla_{x_{t}}\log p_{t}(x_{t}) = - \frac{{\mathbb{E}}\lbrack\varepsilon \mid x_{t}\rbrack}{\sqrt{1 - A_{t}}}</span></p>
<p>Prédire le bruit, c’est donc apprendre le score.</p>
<p><strong>Temps continu.</strong> L’aller est une équation différentielle stochastique. Le retour (Anderson, 1982) en est une autre, et une équation ordinaire a les mêmes lois marginales :</p>
<p><span class="tex">\begin{aligned}
\text{aller :}\text{\quad} &amp; dx = f(x,t)\text{ }dt + g(t)\text{ }dW \\[3mm] 
\text{retour :}\text{\quad} &amp; dx = \left\lbrack f(x,t) - g(t)^{2}\nabla\log p_{t}(x) \right\rbrack dt + g(t)\text{ }d\bar{W} \\[3mm] 
\text{ODE :}\text{\quad} &amp; dx = \left\lbrack f(x,t) - \frac{1}{2}g(t)^{2}\nabla\log p_{t}(x) \right\rbrack dt
\end{aligned}</span></p>
<p><strong>Guidage sans classifieur.</strong> Pour suivre une consigne c, on exagère son effet avec w &gt; 1 :</p>
<p><span class="tex">\hat{\varepsilon} = \varepsilon_{\theta}(x_{t},t,\varnothing) + w\left( \varepsilon_{\theta}(x_{t},t,c) - \varepsilon_{\theta}(x_{t},t,\varnothing) \right)</span></p>
<h3 id="s12-5">12.5 Appariement de flots (<em>flow matching</em>)</h3>
<p><strong>L’image.</strong> Au lieu d’une promenade zigzagante, on apprend le vent qui porte chaque grain de sable vers sa place.</p>
<p>On relie un bruit x₀ à une donnée x₁ par x<sub>t</sub> = (1 − t)x₀ + t x₁, et on apprend la vitesse :</p>
<p><span class="tex">L(\theta) = {\mathbb{E}}_{t,x_{0},x_{1}}\| v_{\theta}(x_{t},t) - (x_{1} - x_{0})\|^{2}</span></p>
<p>Le minimiseur est v(x, t) = 𝔼[x₁ − x₀ | x<sub>t</sub> = x], par le résultat du 6.1. Résoudre dx/dt = v(x, t) de t = 0 à 1 transporte le bruit vers les données.</p>
<h3 id="s12-6">Comparaison</h3>
<div class="defile"><table>

<thead>
<tr class="header">
<th>Famille</th>
<th>Vraisemblance</th>
<th>Génération</th>
<th>Point faible</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td>VAE</td>
<td>borne inférieure</td>
<td>un seul passage</td>
<td>images souvent floues</td>
</tr>
<tr class="even">
<td>GAN</td>
<td>aucune</td>
<td>un seul passage</td>
<td>entraînement instable, modes oubliés</td>
</tr>
<tr class="odd">
<td>Flot normalisant</td>
<td>exacte</td>
<td>un seul passage (couplage)</td>
<td>architecture contrainte</td>
</tr>
<tr class="even">
<td>Diffusion, <em>flow matching</em></td>
<td>borne, ou exacte via l’ODE</td>
<td>plusieurs passages</td>
<td>génération plus lente</td>
</tr>
<tr class="odd">
<td>Autorégressif (LLM)</td>
<td>exacte</td>
<td>un passage par mot</td>
<td>génération séquentielle</td>
</tr>
</tbody>
</table></div>
<h3 id="s12-7">12.6 Le VAE en détail</h3>
<p><strong>Dérivation de l’ELBO par Jensen.</strong></p>
<p><span class="tex">\log p_{\theta}(x) = \log{\mathbb{E}}_{q_{\varphi}(z|x)}\left\lbrack \frac{p_{\theta}(x \mid z)p(z)}{q_{\varphi}(z \mid x)} \right\rbrack \geq {\mathbb{E}}_{q_{\varphi}}\left\lbrack \log p_{\theta}(x \mid z) \right\rbrack - \operatorname{KL}\left( q_{\varphi}(z \mid x)\| p(z) \right)</span></p>
<p>L’écart exact est KL(q<sub>φ</sub>(z|x)‖p<sub>θ</sub>(z|x)), d’après le 10.3. Un encodeur trop simple laisse donc un écart, même avec un entraînement parfait.</p>
<p><strong>La perte concrète.</strong> Si p<sub>θ</sub>(x|z) = 𝒩(D<sub>θ</sub>(z), s²I), avec un seul tirage ε par exemple :</p>
<p><span class="tex">L = \frac{1}{2s^{2}}\| x - D_{\theta}(\mu + \sigma \odot \varepsilon)\|^{2} + \frac{1}{2}\sum_{j}^{}\left( \mu_{j}^{2} + \sigma_{j}^{2} - 1 - \log\sigma_{j}^{2} \right)</span></p>
<p><strong>Pourquoi les images sont floues.</strong> Quand plusieurs images nettes sont possibles pour un même z, la meilleure réponse pour l’erreur quadratique est leur moyenne (6.1). Une moyenne de visages nets est un visage flou.</p>
<p><strong>Effondrement <em>a posteriori</em>.</strong> Si le décodeur est très puissant, il peut ignorer z. L’encodeur rend alors q(z|x) = p(z), et la KL vaut 0. On y remédie en augmentant peu à peu le poids de la KL, ou en affaiblissant le décodeur.</p>
<p><strong>β-VAE.</strong> On multiplie la KL par β. Avec β &gt; 1, les axes de z sont souvent plus lisibles, mais la reconstruction se dégrade.</p>
<p><strong>VQ-VAE.</strong> Le code z est choisi dans un dictionnaire fini de vecteurs e<sub>k</sub>, le plus proche de la sortie de l’encodeur. L’image devient une suite de mots, qu’un Transformer peut ensuite apprendre à écrire.</p>
<h3 id="s12-8">12.7 Le GAN en détail</h3>
<p><strong>La perte qui marche en pratique.</strong> Au début, D reconnaît facilement les faux : D(G(z)) ≈ 0. Le terme log(1 − D) est alors plat, et G n’apprend rien. On fait plutôt maximiser log D(G(z)) à G. En notant D = s(a), où a est le score avant sigmoïde :</p>
<p><span class="tex">\frac{\partial}{\partial a}\log(1 - s(a)) = - s(a) \approx 0,\text{\quad\quad}\frac{\partial}{\partial a}\log s(a) = 1 - s(a) \approx 1</span></p>
<p>Même but, mais un vrai signal quand G est mauvais.</p>
<p><strong>Un jeu qui tourne en rond.</strong> Considérons min<sub>x</sub> max<sub>y</sub> xy. L’équilibre est (0, 0). La descente-montée simultanée donne :</p>
<p><span class="tex">x_{t + 1} = x_{t} - \eta y_{t},\text{\quad}y_{t + 1} = y_{t} + \eta x_{t}\text{~} \Longrightarrow \text{~}x_{t + 1}^{2} + y_{t + 1}^{2} = (1 + \eta^{2})(x_{t}^{2} + y_{t}^{2})</span></p>
<p>On s’éloigne en spirale, quel que soit η. ∎ Voilà, en miniature, pourquoi les GAN sont instables.</p>
<p><strong>GAN de Wasserstein.</strong> Avec un critique f 1-lipschitzien :</p>
<p><span class="tex">\min_{G}\text{~}\max_{\| f\|_{Lip} \leq 1}\text{~}{\mathbb{E}}_{x \sim p}\lbrack f(x)\rbrack - {\mathbb{E}}_{z}\lbrack f(G(z))\rbrack</span></p>
<p>On impose la contrainte par une pénalité (‖∇f(x̂)‖ − 1)², où x̂ est tiré entre un vrai et un faux exemple, ou en divisant chaque matrice par sa plus grande valeur singulière (normalisation spectrale).</p>
<p><strong>Exemple.</strong> Deux lois concentrées en 0 et en θ. JS vaut log 2 pour tout θ ≠ 0 : aucun indice. W₁ vaut |θ| : plus on approche, plus elle baisse.</p>
<h3 id="s12-9">12.8 Diffusion : l’ELBO pas à pas</h3>
<p>On traite x₁, …, x<sub>T</sub> comme des variables cachées. L’ELBO se découpe :</p>
<p><span class="tex">\begin{aligned}
 - \log p_{\theta}(x_{0}) \leq \text{~} &amp; \operatorname{KL}\left( q(x_{T}|x_{0})\| p(x_{T}) \right) - {\mathbb{E}}\log p_{\theta}(x_{0}|x_{1}) \\[3mm] 
 &amp; + \sum_{t = 2}^{T}{\mathbb{E}}\text{ }\operatorname{KL}\left( q(x_{t - 1}|x_{t},x_{0})\| p_{\theta}(x_{t - 1}|x_{t}) \right)
\end{aligned}</span></p>
<p>Le premier terme est presque nul et ne contient aucun paramètre à apprendre.</p>
<p><em>Preuve.</em> On part de 𝔼<sub>q</sub>[−log p(x<sub>T</sub>) − Σlog p<sub>θ</sub>(x<sub>t−1</sub>|x<sub>t</sub>) + Σlog q(x<sub>t</sub>|x<sub>t−1</sub>)]. Pour t ≥ 2, Bayes donne :</p>
<p><span class="tex">q(x_{t} \mid x_{t - 1}) = q(x_{t - 1} \mid x_{t},x_{0})\text{ }\frac{q(x_{t} \mid x_{0})}{q(x_{t - 1} \mid x_{0})}</span></p>
<p>Les rapports se télescopent et laissent q(x<sub>T</sub>|x₀)/q(x₁|x₀). Ce dernier dénominateur se simplifie avec le terme t = 1. ∎</p>
<p><strong>La marche arrière sachant x₀.</strong> Le logarithme de q(x<sub>t−1</sub>|x<sub>t</sub>, x₀) est quadratique en x<sub>t−1</sub>. On additionne les précisions, comme au 11.6 :</p>
<p><span class="tex">\frac{1}{{\tilde{\beta}}_{t}} = \frac{\alpha_{t}}{\beta_{t}} + \frac{1}{1 - A_{t - 1}} = \frac{1 - A_{t}}{\beta_{t}(1 - A_{t - 1})},\text{\quad\quad}{\tilde{\mu}}_{t} = \frac{\sqrt{\alpha_{t}}(1 - A_{t - 1})}{1 - A_{t}}x_{t} + \frac{\sqrt{A_{t - 1}}\text{ }\beta_{t}}{1 - A_{t}}x_{0}</span></p>
<p>En remplaçant x₀ par (x<sub>t</sub> − √(1 − A<sub>t</sub>) ε)/√A<sub>t</sub>, on retrouve la formule du 12.4. ∎</p>
<h3 id="s12-10">12.9 Apprendre le score sans le connaître</h3>
<p>On voudrait minimiser 𝔼‖s<sub>θ</sub>(x<sub>t</sub>) − ∇log p<sub>t</sub>(x<sub>t</sub>)‖², mais ∇log p<sub>t</sub> est inconnu.</p>
<p><strong>Théorème (Vincent, 2011).</strong> À une constante indépendante de θ près, on peut remplacer ce score par celui de la loi conditionnelle, qui est connu :</p>
<p><span class="tex">{\mathbb{E}}\| s_{\theta}(x_{t}) - \nabla\log p_{t}(x_{t})\|^{2} = {\mathbb{E}}\| s_{\theta}(x_{t}) - \nabla_{x_{t}}\log p(x_{t} \mid x_{0})\|^{2} + \text{constante}</span></p>
<p><em>Preuve.</em> On développe les deux carrés. Les termes ‖s<sub>θ</sub>‖² sont identiques. Pour les termes croisés :</p>
<p><span class="tex">{\mathbb{E}}\langle s_{\theta},\nabla\log p_{t}\rangle = \int_{}^{}\langle s_{\theta}(x),\nabla p_{t}(x)\rangle dx = \iint_{}^{}\langle s_{\theta}(x),\nabla_{x}p(x \mid x_{0})\rangle p(x_{0})\text{ }dx_{0}\text{ }dx = {\mathbb{E}}\langle s_{\theta},\nabla\log p(x_{t} \mid x_{0})\rangle\text{~}\blacksquare</span></p>
<p>Ici p(x<sub>t</sub>|x₀) est gaussienne, donc son score vaut −ε/√(1 − A<sub>t</sub>). Prédire le bruit est donc bien apprendre le score.</p>
<p><strong>Formule de Tweedie.</strong> Le meilleur débruitage en un coup s’obtient directement :</p>
<p><span class="tex">{\mathbb{E}}\lbrack x_{0} \mid x_{t}\rbrack = \frac{x_{t} + (1 - A_{t})\nabla\log p_{t}(x_{t})}{\sqrt{A_{t}}}</span></p>
<h3 id="s12-11">12.10 Générer plus vite : DDIM</h3>
<p>On estime d’abord l’image propre, puis on la rebruite au niveau suivant, sans ajouter de hasard :</p>
<p><span class="tex">{\hat{x}}_{0} = \frac{x_{t} - \sqrt{1 - A_{t}}\text{ }\varepsilon_{\theta}(x_{t},t)}{\sqrt{A_{t}}},\text{\quad\quad}x_{t^{\prime}} = \sqrt{A_{t^{\prime}}}\text{ }{\hat{x}}_{0} + \sqrt{1 - A_{t^{\prime}}}\text{ }\varepsilon_{\theta}(x_{t},t)</span></p>
<p>On peut sauter de t à t′ bien plus petit : 20 à 50 pas au lieu de 1 000. C’est une discrétisation de l’équation ordinaire du 12.4. Le même bruit de départ donne toujours la même image.</p>
<p><strong>Diffusion latente.</strong> On fait la diffusion sur le code z d’un auto-encodeur plutôt que sur les pixels. Une image de 512 × 512 × 3 devient par exemple 64 × 64 × 4, soit 48 fois moins de nombres.</p>
<p><strong>Pourquoi le guidage fonctionne.</strong> Bayes donne ∇log p(x|c) = ∇log p(x) + ∇log p(c|x). Le guidage multiplie le second terme par w. On vise donc une loi proportionnelle à p(x)·p(c|x)ʷ à chaque niveau de bruit : plus fidèle à la consigne, mais moins variée. Ce n’est pas exactement la loi que produit l’échantillonnage complet.</p>
<h3 id="s12-12">12.11 Une diffusion complète en dimension 1</h3>
<p>Ici le bruit idéal se calcule exactement, car les données sont un mélange de deux gaussiennes. On peut donc voir le mécanisme sans entraîner de réseau.</p>
<pre>import numpy as np

rng = np.random.default_rng(0)
# Données en dimension 1 : deux paquets, autour de -2 et de +2
centres, s0 = np.array([-2.0, 2.0]), 0.3

T = 200
beta = np.linspace(1e-4, 0.05, T)
alpha = 1 - beta
A = np.cumprod(alpha)

def bruit_ideal(x, t):
    # E[bruit | x_t], calculable exactement pour un mélange de gaussiennes
    v = A[t] * s0**2 + 1 - A[t]
    m = np.sqrt(A[t]) * centres
    logw = -(x[:, None] - m)**2 / (2 * v)
    w = np.exp(logw - logw.max(axis=1, keepdims=True))
    w /= w.sum(axis=1, keepdims=True)
    score = (w * (m - x[:, None]) / v).sum(axis=1)
    return -np.sqrt(1 - A[t]) * score

x = rng.normal(size=20000)               # bruit pur
for t in reversed(range(T)):
    e = bruit_ideal(x, t)
    x = (x - beta[t] / np.sqrt(1 - A[t]) * e) / np.sqrt(alpha[t])
    if t &gt; 0:
        x += np.sqrt(beta[t]) * rng.normal(size=x.size)

print(&quot;part à droite :&quot;, (x &gt; 0).mean().round(2))
print(&quot;centre droit :&quot;, x[x &gt; 0].mean().round(2), &quot;écart-type :&quot;, x[x &gt; 0].std().round(2))</pre>
<p><strong>Résultat obtenu.</strong> 50 % des points vont à droite, autour de 1,99, avec un écart-type de 0,31. La cible était 50 %, 2 et 0,3. Du bruit pur est devenu deux paquets bien placés.</p>
<p><strong>Pour aller plus loin.</strong> Remplace bruit<sub>ideal</sub> par le petit réseau du 8.16, entraîné avec la perte du 12.4.</p>
<h3 id="s12-13">12.12 Pourquoi l’appariement de flots est correct</h3>
<p>Soit p<sub>t</sub> la loi de x<sub>t</sub> = (1 − t)x₀ + t·x₁, et v(x, t) = 𝔼[x₁ − x₀ | x<sub>t</sub> = x].</p>
<p><strong>Théorème.</strong> Suivre dx/dt = v(x, t) à partir de la loi du bruit donne la loi p<sub>t</sub> à chaque instant (sous des hypothèses de régularité).</p>
<p><em>Preuve.</em> Pour une fonction test h lisse :</p>
<p><span class="tex">\frac{d}{dt}{\mathbb{E}}\lbrack h(x_{t})\rbrack = {\mathbb{E}}\left\lbrack \langle\nabla h(x_{t}),x_{1} - x_{0}\rangle \right\rbrack = {\mathbb{E}}\left\lbrack \langle\nabla h(x_{t}),v(x_{t},t)\rangle \right\rbrack</span></p>
<p>La seconde égalité vient du conditionnement par x<sub>t</sub>. C’est la forme faible de l’équation de continuité ∂<sub>t</sub> p<sub>t</sub> + div(p<sub>t</sub> v) = 0, qui est aussi celle que vérifie la loi des trajectoires de l’équation différentielle. Les deux lois partent du même point, donc elles coïncident. ∎</p>
<p><strong>Remarque.</strong> Les chemins appris ne sont pas forcément droits, car les lignes x₀ → x₁ se croisent, et v en fait la moyenne. Des chemins plus droits demandent moins de pas de calcul.</p>
<h3 id="s12-14">12.13 Modèles à énergie</h3>
<p><span class="tex">p_{\theta}(x) = \frac{e^{- E_{\theta}(x)}}{Z_{\theta}},\text{\quad\quad}\nabla_{\theta}\left( - \log p_{\theta}(x) \right) = \nabla_{\theta}E_{\theta}(x) - {\mathbb{E}}_{x^{\prime} \sim p_{\theta}}\left\lbrack \nabla_{\theta}E_{\theta}(x^{\prime}) \right\rbrack</span></p>
<p><em>Preuve.</em> ∇log Z = (1/Z)∫−∇E·e<sup>−E</sup> = −𝔼<sub>p<sub>θ</sub></sub>[∇E]. ∎</p>
<p><strong>Lecture.</strong> On creuse des vallées sous les vraies données et on remonte le terrain là où le modèle rêve. Les rêves x′ s’obtiennent par Langevin (11.4). La constante Z<sub>θ</sub>, incalculable, n’est jamais nécessaire : le score ∇<sub>x</sub> log p = −∇<sub>x</sub> E ne la contient pas.</p>
<h3 id="s12-15">12.14 Évaluer un générateur</h3>
<ul>
<li><p><strong>Vraisemblance</strong> : précise, mais une bonne vraisemblance n’assure pas de belles images.</p></li>
<li><p><strong>FID</strong> : on extrait des caractéristiques d’un réseau, on ajuste une gaussienne aux vraies et une aux fausses, puis on calcule W₂² (4.13). Plus c’est petit, mieux c’est. Le score est biaisé si l’on a peu d’images.</p></li>
<li><p><strong>Précision et rappel</strong> : les images générées sont-elles réalistes ? Couvrent-elles toute la variété ?</p></li>
<li><p><strong>Copie</strong> : on vérifie que les images ne sont pas recopiées de l’entraînement, en cherchant les plus proches voisins.</p></li>
</ul>
<h3 id="s12-16">12.15 Exercices du chapitre</h3>
<ol type="1">
<li><p>Calcule le log-déterminant de la couche de couplage du 12.3 et son inverse.</p></li>
<li><p>Que vaut A<sub>T</sub> si β<sub>t</sub> = 0,02 pour 1 000 pas ? Pourquoi est-ce rassurant ?</p></li>
<li><p>Montre que JS(p, q) ≤ log 2.</p></li>
</ol>
<p><strong>Corrigés.</strong></p>
<ol type="1">
<li><p>La jacobienne est triangulaire par blocs, de diagonale 1 et exp(s<sub>i</sub>(z₁)), donc Σs<sub>i</sub>(z₁). Inverse : z₁ = y₁ et z₂ = (y₂ − t(z₁)) ⊙ exp(−s(z₁)). On n’inverse jamais les réseaux s et t.</p></li>
<li><p>0,98¹⁰⁰⁰ ≈ 1,7 × 10⁻⁹. L’image de départ a disparu : x<sub>T</sub> est presque un pur 𝒩(0, I), d’où l’on sait partir.</p></li>
<li><p>p/((p + q)/2) ≤ 2, donc chaque KL est au plus log 2, et leur moyenne aussi.</p></li>
</ol>
<p><strong>À retenir.</strong> Générer, c’est transformer du hasard simple en hasard intéressant.</p>
`;

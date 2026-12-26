// 5. Optimisation : descendre la montagne dans le brouillard
// Texte du cours en HTML. Les formules sont en TeX dans <span class="tex">.
window.COURS = window.COURS || {};
window.COURS[5] = String.raw`
<h3 id="s5-1">5.1 Convexité</h3>
<p><strong>L’image.</strong> Un bol a un seul fond : si tu descends toujours, tu y arrives. Une chaîne de montagnes a plein de creux : tu peux rester coincé dans un petit.</p>
<p><strong>Les maths.</strong> f est convexe si, pour tous x, y et t ∈ [0, 1] :</p>
<p><span class="tex">f(tx + (1 - t)y) \leq tf(x) + (1 - t)f(y)</span></p>
<p>Si f est différentiable, cela équivaut à : la courbe est au-dessus de ses tangentes. Si f est C², cela équivaut à : la hessienne est SDP partout.</p>
<p><span class="tex">f(y) \geq f(x) + \langle\nabla f(x),y - x\rangle</span></p>
<p><strong>Conséquence.</strong> Si ∇f(x*) = 0, alors f(y) ≥ f(x*) pour tout y. Tout point critique est donc un minimum global. ∎</p>
<p><strong>Deux qualités mesurables d’une fonction :</strong></p>
<ul>
<li><p><strong>M-lisse</strong> : ‖∇f(x) − ∇f(y)‖ ≤ M‖x − y‖. Le terrain n’a pas de virage trop brusque.</p></li>
<li><p><strong>μ-fortement convexe</strong> : f(y) ≥ f(x) + ⟨∇f(x), y − x⟩ + (μ/2)‖y − x‖². Le bol est bien creusé partout.</p></li>
</ul>
<h3 id="s5-2">5.2 Descente de gradient</h3>
<p><strong>L’image.</strong> Tu sens la pente, tu fais un petit pas vers le bas, tu recommences. Pas trop petits : c’est interminable. Pas trop grands : tu sautes par-dessus le creux.</p>
<p><span class="tex">\theta_{t + 1} = \theta_{t} - \eta\text{ }\nabla f(\theta_{t})</span></p>
<p><strong>Lemme de descente.</strong> Si f est M-lisse et η = 1/M, alors :</p>
<p><span class="tex">f(\theta_{t + 1}) \leq f(\theta_{t}) - \frac{1}{2M}\|\nabla f(\theta_{t})\|^{2}</span></p>
<p><em>Preuve.</em> La M-lissité donne f(y) ≤ f(x) + ⟨∇f(x), y − x⟩ + (M/2)‖y − x‖². On remplace y par x − ∇f(x)/M. ∎</p>
<p><strong>Théorème.</strong> Avec η = 1/M :</p>
<p><span class="tex">\begin{aligned}
\text{convexe :}\text{\quad} &amp; f(\theta_{T}) - f^{\star} \leq \frac{M\|\theta_{0} - \theta^{\star}\|^{2}}{2T} \\[3mm] 
\mu\text{-fortement convexe :}\text{\quad} &amp; f(\theta_{T}) - f^{\star} \leq \left( 1 - \frac{\mu}{M} \right)^{T}\left( f(\theta_{0}) - f^{\star} \right)
\end{aligned}</span></p>
<p><em>Preuve, cas convexe.</em> On note g = ∇f(θ<sub>t</sub>). La convexité donne f(θ<sub>t</sub>) ≤ f* + ⟨g, θ<sub>t</sub> − θ*⟩. Avec le lemme, puis en complétant le carré :</p>
<p><span class="tex">f(\theta_{t + 1}) - f^{\star} \leq \langle g,\theta_{t} - \theta^{\star}\rangle - \frac{\| g\|^{2}}{2M} = \frac{M}{2}\left( \|\theta_{t} - \theta^{\star}\|^{2} - \|\theta_{t + 1} - \theta^{\star}\|^{2} \right)</span></p>
<p>On somme sur t : la somme se télescope. Comme f(θ<sub>t</sub>) décroît, le dernier terme est inférieur à la moyenne. ∎</p>
<p><em>Preuve, cas fortement convexe.</em> En minimisant les deux côtés de la définition en y, on obtient ‖∇f(θ)‖² ≥ 2μ(f(θ) − f*). On l’injecte dans le lemme, puis on itère. ∎</p>
<p>Le rapport κ = M/μ est le conditionnement : il fixe la vitesse. Une vallée très allongée (κ grand) fait zigzaguer la descente.</p>
<h3 id="s5-3">5.3 Descente de gradient stochastique (SGD)</h3>
<p><strong>L’image.</strong> Demander son avis à toute l’école prend des heures. Tu demandes à 32 élèves au hasard. La réponse est un peu bruitée, mais tu avances beaucoup plus vite.</p>
<p><strong>Les maths.</strong> On remplace ∇f par un estimateur sans biais g<sub>t</sub> calculé sur un mini-lot B :</p>
<p><span class="tex">g_{t} = \frac{1}{|B|}\sum_{i \in B}^{}\nabla\ell_{i}(\theta_{t}),\text{\quad\quad}{\mathbb{E}}\lbrack g_{t} \mid \theta_{t}\rbrack = \nabla f(\theta_{t})</span></p>
<p><strong>Théorème.</strong> Si f est convexe, 𝔼‖g<sub>t</sub>‖² ≤ G² et ‖θ₀ − θ*‖ ≤ D, alors avec η = D/(G√T) :</p>
<p><span class="tex">{\mathbb{E}}\left\lbrack f({\bar{\theta}}_{T}) \right\rbrack - f^{\star} \leq \frac{DG}{\sqrt{T}},\text{\quad\quad}{\bar{\theta}}_{T} = \frac{1}{T}\sum_{t &lt; T}^{}\theta_{t}</span></p>
<p><em>Preuve.</em> On développe le carré :</p>
<p><span class="tex">{\mathbb{E}}\|\theta_{t + 1} - \theta^{\star}\|^{2} = {\mathbb{E}}\|\theta_{t} - \theta^{\star}\|^{2} - 2\eta\text{ }{\mathbb{E}}\langle\nabla f(\theta_{t}),\theta_{t} - \theta^{\star}\rangle + \eta^{2}\text{ }{\mathbb{E}}\| g_{t}\|^{2}</span></p>
<p>Par convexité, le produit scalaire est au moins f(θ<sub>t</sub>) − f*. On somme sur t et on divise par 2ηT. On obtient D²/(2ηT) + ηG²/2, minimal pour le η annoncé. Jensen conclut pour la moyenne. ∎</p>
<p>Pour que θ<sub>t</sub> converge avec un pas variable, les conditions classiques de Robbins-Monro sont Ση<sub>t</sub> = ∞ et Ση<sub>t</sub>² &lt; ∞.</p>
<h3 id="s5-4">5.4 Inertie, Adam, AdamW</h3>
<p><strong>L’image.</strong> L’inertie, c’est une bille qui prend de l’élan. Adam, c’est donner à chaque bouton sa propre taille de pas : petits pas pour les boutons nerveux, grands pas pour les endormis.</p>
<p><strong>Inertie :</strong> v<sub>t+1</sub> = βv<sub>t</sub> + g<sub>t</sub>, puis θ<sub>t+1</sub> = θ<sub>t</sub> − ηv<sub>t+1</sub>. L’accélération de Nesterov fait passer l’erreur de O(1/T) à O(1/T²) dans le cas convexe lisse, ce qui est optimal pour les méthodes du premier ordre.</p>
<p><strong>Adam</strong> (opérations terme à terme) :</p>
<p><span class="tex">\begin{aligned}
m_{t} &amp; = \beta_{1}m_{t - 1} + (1 - \beta_{1})g_{t}, &amp; \text{\quad}v_{t} &amp; = \beta_{2}v_{t - 1} + (1 - \beta_{2})g_{t}^{2} \\[3mm] 
{\hat{m}}_{t} &amp; = \frac{m_{t}}{1 - \beta_{1}^{t}}, &amp; \text{\quad}{\hat{v}}_{t} &amp; = \frac{v_{t}}{1 - \beta_{2}^{t}} \\[3mm] 
\theta_{t + 1} &amp; = \theta_{t} - \eta\text{ }\frac{{\hat{m}}_{t}}{\sqrt{{\hat{v}}_{t}} + \varepsilon} &amp; \text{\quad} &amp; 
\end{aligned}</span></p>
<p><em>Pourquoi diviser par 1 − β₁ᵗ ?</em> Si m₀ = 0 et si 𝔼[g] est constante, alors 𝔼[m<sub>t</sub>] = (1 − β₁ᵗ)𝔼[g]. La division enlève ce biais de démarrage. <strong>AdamW</strong> ajoute à chaque pas −ηλθ<sub>t</sub>, séparément du gradient adapté.</p>
<h3 id="s5-5">5.5 Méthode de Newton</h3>
<p>On minimise l’approximation de Taylor d’ordre 2, ce qui donne θ<sub>t+1</sub> = θ<sub>t</sub> − H⁻¹∇f(θ<sub>t</sub>). Près du minimum, la convergence est quadratique : le nombre de chiffres justes double à chaque pas. Mais stocker H coûte d² nombres, ce qui est impossible pour des milliards de paramètres.</p>
<h3 id="s5-6">5.6 Contraintes, Lagrange et KKT</h3>
<p><strong>L’image.</strong> Trouver le point le plus bas du jardin sans franchir la clôture. Soit le creux est à l’intérieur, soit tu es appuyé contre la clôture et elle te repousse.</p>
<p><strong>Les maths.</strong> Pour min f(x) sous g<sub>i</sub>(x) ≤ 0 et h<sub>j</sub>(x) = 0 :</p>
<p><span class="tex">\mathcal{L}(x,\lambda,\nu) = f(x) + \sum_{i}^{}\lambda_{i}g_{i}(x) + \sum_{j}^{}\nu_{j}h_{j}(x),\text{\quad\quad}\lambda \geq 0</span></p>
<p>Les <strong>conditions KKT</strong> sont :</p>
<ol type="1">
<li><p>Stationnarité : ∇ₓ𝓛 = 0.</p></li>
<li><p>Admissibilité primale : g<sub>i</sub>(x) ≤ 0 et h<sub>j</sub>(x) = 0.</p></li>
<li><p>Admissibilité duale : λ<sub>i</sub> ≥ 0.</p></li>
<li><p>Complémentarité : λ<sub>i</sub> g<sub>i</sub>(x) = 0. La clôture ne pousse que si on la touche.</p></li>
</ol>
<p>Pour un problème convexe (f et g<sub>i</sub> convexes, h<sub>j</sub> affines), elles suffisent. Elles sont aussi nécessaires sous la condition de Slater (il existe un point strictement admissible).</p>
<h3 id="s5-7">5.7 Le cas non convexe des réseaux</h3>
<p>La perte d’un réseau n’est pas convexe. Le lemme de descente reste vrai, et en sommant on obtient seulement un point presque critique :</p>
<p><span class="tex">\min_{t &lt; T}\|\nabla f(\theta_{t})\|^{2} \leq \frac{2M(f(\theta_{0}) - f^{\star})}{T}</span></p>
<p>En pratique, les grands réseaux trouvent quand même de très bons points. L’explication complète est encore un sujet de recherche ; une partie est au chapitre 8.</p>
<h3 id="s5-8">5.8 Reconnaître une fonction convexe</h3>
<p><strong>Fonctions convexes de base</strong> : affine, x², eˣ, −ln x, |x|, toute norme, log Σeˣⁱ.</p>
<p><strong>Opérations qui gardent la convexité :</strong></p>
<ul>
<li><p>Somme à coefficients positifs.</p></li>
<li><p>Maximum de fonctions convexes.</p></li>
<li><p>Composition avec une fonction affine : f(Ax + b).</p></li>
<li><p>Composition h∘f, si h est convexe croissante et f convexe.</p></li>
</ul>
<p><strong>Exemple.</strong> La perte charnière max(0, 1 − y⟨w, x⟩) est un maximum de deux fonctions affines de w, donc convexe. La perte logistique ln(1 + e<sup>−y⟨w, x⟩</sup>) aussi.</p>
<p><strong>Contre-exemple.</strong> Un réseau minuscule ŷ = w₁w₂ avec la perte (w₁w₂ − 1)² n’est pas convexe. (1, 1) et (−1, −1) sont des minimums de valeur 0, mais leur milieu (0, 0) vaut 1.</p>
<p><strong>Inégalité de Jensen.</strong> Pour f convexe, f(𝔼X) ≤ 𝔼f(X).</p>
<p><em>Preuve.</em> La tangente en 𝔼X donne f(X) ≥ f(𝔼X) + ⟨g, X − 𝔼X⟩. On prend l’espérance : le second terme s’annule. ∎</p>
<h3 id="s5-9">5.9 La descente de gradient sur un bol quadratique</h3>
<p>Prenons f(θ) = ½θᵀHθ, avec H de valeurs propres entre μ et M. Dans la base propre, chaque direction évolue seule :</p>
<p><span class="tex">\theta_{t}^{(i)} = \left( 1 - \eta\lambda_{i} \right)^{t}\text{ }\theta_{0}^{(i)}</span></p>
<p>Le meilleur pas équilibre la direction la plus plate et la plus raide :</p>
<p><span class="tex">\eta^{\star} = \frac{2}{M + \mu},\text{\quad\quad}\text{facteur par pas} = \frac{\kappa - 1}{\kappa + 1}</span></p>
<p><strong>Exemple.</strong> f(x, y) = ½(x² + 10y²), départ (10, 1).</p>
<ul>
<li><p>Avec η = 0,1 : x est multiplié par 0,9 à chaque pas, y arrive en 0 au premier pas. Après 10 pas, x ≈ 3,49.</p></li>
<li><p>Avec η = 0,19 : x est multiplié par 0,81, y par −0,9. La coordonnée y change de signe à chaque pas : c’est le zigzag.</p></li>
<li><p>Avec η = 0,21 : y est multiplié par −1,1. Le calcul explose.</p></li>
</ul>
<p><strong>Le préconditionnement.</strong> Changer d’échelle les axes pour rendre le bol rond ramène κ vers 1. Normaliser les données, BatchNorm et Adam poursuivent ce but.</p>
<h3 id="s5-10">5.10 L’inertie accélère vraiment</h3>
<p>Sur un bol quadratique, l’inertie bien réglée remplace κ par √κ :</p>
<p><span class="tex">\frac{\kappa - 1}{\kappa + 1}\text{\quad} \longrightarrow \text{\quad}\frac{\sqrt{\kappa} - 1}{\sqrt{\kappa} + 1}</span></p>
<p><strong>Exemple avec κ = 100.</strong> Le facteur passe de 0,980 à 0,818. Pour diviser l’erreur par un million, il faut environ 691 pas sans inertie, et 69 avec.</p>
<p><strong>Méthode de Nesterov.</strong> On regarde d’abord où l’élan nous emmène, puis on mesure la pente à cet endroit :</p>
<p><span class="tex">u_{t} = \theta_{t} + \beta_{t}(\theta_{t} - \theta_{t - 1}),\text{\quad\quad}\theta_{t + 1} = u_{t} - \frac{1}{M}\nabla f(u_{t})</span></p>
<p>Avec β<sub>t</sub> = (t − 1)/(t + 2), on obtient dans le cas convexe lisse :</p>
<p><span class="tex">f(\theta_{T}) - f^{\star} \leq \frac{2M\|\theta_{0} - \theta^{\star}\|^{2}}{(T + 1)^{2}}</span></p>
<p>Aucune méthode n’utilisant que des gradients ne fait mieux en ordre de grandeur, sur la classe entière et en grande dimension.</p>
<h3 id="s5-11">5.11 Un pas d’Adam à la main</h3>
<p>Paramètres habituels : β₁ = 0,9, β₂ = 0,999, η = 0,001. Premier gradient g₁ = 4.</p>
<ol type="1">
<li><p>m₁ = 0,1 × 4 = 0,4 et v₁ = 0,001 × 16 = 0,016.</p></li>
<li><p>Correction du biais : m̂₁ = 0,4/0,1 = 4 et v̂₁ = 0,016/0,001 = 16.</p></li>
<li><p>Pas : 0,001 × 4/√16 = 0,001.</p></li>
</ol>
<p>Avec g₁ = 0,0004, on obtient le même pas de 0,001. Au premier pas, Adam ne regarde donc que le <strong>signe</strong> du gradient. Il est insensible à l’échelle de la perte.</p>
<p><strong>Une limite.</strong> Il existe des problèmes convexes simples où Adam ne converge pas vers l’optimum (Reddi et al., 2018). La variante AMSGrad utilise le maximum des v̂ passés pour réparer la preuve.</p>
<h3 id="s5-12">5.12 Bruit, taille de lot et programme de pas</h3>
<p>Le gradient d’un mini-lot de taille B a une variance d’environ σ²/B. Près d’un minimum μ-fortement convexe, SGD à pas constant ne s’arrête pas : il flotte dans une boule. Pour M-lissité et bruit de variance σ²/B, avec η ≤ 1/M :</p>
<p><span class="tex">{\mathbb{E}}\lbrack f(\theta_{t})\rbrack - f^{\star} \leq (1 - \eta\mu)^{t}\left( f(\theta_{0}) - f^{\star} \right) + \frac{\eta M\sigma^{2}}{2\mu B}</span></p>
<p><em>Preuve.</em> La M-lissité donne 𝔼f(θ<sub>t+1</sub>) ≤ f(θ<sub>t</sub>) − η(1 − ηM/2)‖∇f‖² + η²Mσ²/(2B). Comme η ≤ 1/M, le coefficient est au moins η/2. On utilise ‖∇f‖² ≥ 2μ(f − f*), puis on somme une série géométrique. ∎</p>
<p><strong>Lecture.</strong> Le premier terme aime les grands pas, le second les petits. D’où les programmes de pas :</p>
<ul>
<li><p><strong>Échauffement</strong> (<em>warmup</em>) : augmenter η de 0 à sa valeur maximale, car les premiers gradients sont peu fiables.</p></li>
<li><p><strong>Décroissance en cosinus</strong>, de η<sub>max</sub> à 0 sur T pas :</p></li>
</ul>
<p><span class="tex">\eta_{t} = \frac{\eta_{\max}}{2}\left( 1 + \cos\frac{\pi t}{T} \right)</span></p>
<ul>
<li><p><strong>Règle linéaire</strong> : si l’on double B, on double souvent η, car le rapport η/B fixe le niveau de bruit. Cette règle a des limites pour les très grands lots.</p></li>
</ul>
<p><strong>Écrêtage.</strong> Si ‖g‖ dépasse c, on remplace g par c·g/‖g‖. Un gradient géant isolé ne peut plus détruire l’entraînement.</p>
<h3 id="s5-13">5.13 Fonctions pointues : opérateur proximal et ISTA</h3>
<p><strong>L’image.</strong> On glisse sur la pente lisse, puis on laisse un aimant nous coller aux axes. Beaucoup de coordonnées finissent exactement à 0.</p>
<p>Pour minimiser f + h, avec f lisse et h convexe simple mais pointue :</p>
<p><span class="tex">{prox}_{\eta h}(u) = \arg{\min_{x}\left\{ h(x) + \frac{1}{2\eta}\| x - u\|^{2} \right\}},\text{\quad\quad}\theta_{t + 1} = {prox}_{\eta h}\left( \theta_{t} - \eta\nabla f(\theta_{t}) \right)</span></p>
<ul>
<li><p>Si h = λ‖·‖₁, le prox est le seuillage doux S<sub>ηλ</sub>. L’algorithme s’appelle ISTA et résout le lasso.</p></li>
<li><p>Si h vaut 0 sur un convexe C et +∞ ailleurs, le prox est la projection sur C. On retrouve la descente projetée.</p></li>
</ul>
<p>La vitesse reste O(1/T), et O(1/T²) avec l’accélération (FISTA).</p>
<h3 id="s5-14">5.14 Dualité, avec un exemple complet</h3>
<p><strong>Fonction duale.</strong> d(λ, ν) = inf<sub>x</sub> 𝓛(x, λ, ν).</p>
<p><strong>Dualité faible.</strong> Pour λ ≥ 0, d(λ, ν) ≤ p*, la valeur optimale du problème.</p>
<p><em>Preuve.</em> Pour x admissible, λ<sub>i</sub> g<sub>i</sub>(x) ≤ 0 et ν<sub>j</sub> h<sub>j</sub>(x) = 0, donc 𝓛(x, λ, ν) ≤ f(x). On prend l’infimum. ∎</p>
<p>Le <strong>saut de dualité</strong> p* − max d est nul pour un problème convexe vérifiant Slater. On dispose alors d’un certificat : si une solution et un multiplicateur donnent la même valeur, les deux sont optimaux.</p>
<p><strong>Exemple.</strong> Minimiser x² + y² sous x + y ≥ 1.</p>
<ol type="1">
<li><p>𝓛 = x² + y² + λ(1 − x − y).</p></li>
<li><p>Stationnarité : x = y = λ/2.</p></li>
<li><p>Duale : d(λ) = λ − λ²/2, maximale en λ = 1, de valeur 1/2.</p></li>
<li><p>Solution : x = y = 1/2, de valeur 1/2. Les deux coïncident.</p></li>
</ol>
<p><strong>Sens de λ.</strong> Si la contrainte devient x + y ≥ 1 + e, la valeur optimale (1 + e)²/2 augmente d’environ λ·e = e. Le multiplicateur est le <strong>prix</strong> de la contrainte.</p>
<h3 id="s5-15">5.15 Points selles et grandes dimensions</h3>
<p><strong>L’image.</strong> Sur une selle de cheval, une bille posée au centre tient en équilibre. Le moindre souffle la fait tomber.</p>
<p><strong>Pourquoi il y a beaucoup de selles.</strong> En dimension d, un point critique est un minimum si les d courbures sont toutes positives. Si, de façon très simplifiée, chaque signe se tirait à pile ou face, la probabilité serait 2⁻ᵈ. Les selles seraient donc de loin les plus fréquentes.</p>
<p><strong>Bonne nouvelle.</strong> Partie d’un point tiré au hasard selon une densité, la descente de gradient à pas η &lt; 1/M évite presque sûrement les selles strictes (Lee et al., 2016). Mais elle peut y perdre beaucoup de temps. Le bruit de SGD aide à en sortir.</p>
<p><strong>Condition de Polyak-Łojasiewicz (PL).</strong> ‖∇f(θ)‖² ≥ 2μ(f(θ) − f*). Elle n’exige pas la convexité, et suffit à la preuve de convergence linéaire du 5.2. Certains réseaux très larges la vérifient le long de l’entraînement.</p>
<h3 id="s5-16">5.16 Descente miroir et gradient naturel</h3>
<p><strong>L’image.</strong> Sur une carte plate, le chemin droit de Paris à New York semble horizontal. Sur le globe, le plus court passe plus au nord. Il faut mesurer avec la bonne règle.</p>
<p>La descente de gradient s’écrit aussi :</p>
<p><span class="tex">\theta_{t + 1} = \arg{\min_{\theta}\left\{ \langle\nabla f(\theta_{t}),\theta\rangle + \frac{1}{2\eta}\|\theta - \theta_{t}\|^{2} \right\}}</span></p>
<p>On peut remplacer la distance au carré par une autre. Sur les probabilités, avec KL, on obtient une mise à jour multiplicative :</p>
<p><span class="tex">p_{t + 1}(k) \propto p_{t}(k)\text{ }e^{- \eta\text{ }\partial_{k}f(p_{t})}</span></p>
<p>Pour un modèle p<sub>θ</sub>, la distance KL locale est donnée par l’information de Fisher : KL(p<sub>θ</sub>‖p<sub>θ+h</sub>) ≈ ½hᵀI(θ)h. Le <strong>gradient naturel</strong> en découle :</p>
<p><span class="tex">\theta_{t + 1} = \theta_{t} - \eta\text{ }I\left( \theta_{t} \right)^{- 1}\nabla L(\theta_{t})</span></p>
<p>À l’ordre infinitésimal, il ne dépend pas de la façon de paramétrer le modèle. Il inspire TRPO en renforcement (13.10).</p>
<h3 id="s5-17">5.17 Exercices du chapitre</h3>
<ol type="1">
<li><p>Montre que toute somme de fonctions μ-fortement convexe et convexe est μ-fortement convexe.</p></li>
<li><p>Calcule le prox de h(x) = (λ/2)x².</p></li>
<li><p>Projette un point u sur la boule de rayon B.</p></li>
<li><p>Minimise x − ln x sur x &gt; 0.</p></li>
</ol>
<p><strong>Corrigés.</strong></p>
<ol type="1">
<li><p>On additionne les deux inégalités de minoration.</p></li>
<li><p>On annule λx + (x − u)/η : prox(u) = u/(1 + ηλ). C’est la décroissance des poids.</p></li>
<li><p>Si ‖u‖ ≤ B, u lui-même. Sinon B·u/‖u‖.</p></li>
<li><p>La dérivée 1 − 1/x s’annule en x = 1. La dérivée seconde 1/x² est positive, donc c’est le minimum global, de valeur 1.</p></li>
</ol>
<p><strong>À retenir.</strong> Apprendre, c’est descendre une pente mesurée sur de petits échantillons.</p>
`;

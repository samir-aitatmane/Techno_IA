// 6. Théorie de l’apprentissage : pourquoi réussir l’examen après les exercices
// Texte du cours en HTML. Les formules sont en TeX dans <span class="tex">.
window.COURS = window.COURS || {};
window.COURS[6] = String.raw`
<h3 id="s6-1">6.1 Risque et prédicteur de Bayes</h3>
<p><strong>L’image.</strong> Un élève qui apprend les réponses par cœur a 20/20 aux exercices et 5/20 à l’examen. On veut un élève qui comprend.</p>
<p><strong>Les maths.</strong> Les données (X, Y) suivent une loi P inconnue. Pour un prédicteur f et une perte ℓ :</p>
<p><span class="tex">R(f) = {\mathbb{E}}_{(X,Y) \sim P}\lbrack\ell(f(X),Y)\rbrack\text{~}\text{(examen)},\text{\quad\quad}{\hat{R}}_{n}(f) = \frac{1}{n}\sum_{i = 1}^{n}\ell(f(x_{i}),y_{i})\text{~}\text{(exercices)}</span></p>
<p><strong>Le meilleur prédicteur possible.</strong> Pour la perte quadratique, c’est f*(x) = 𝔼[Y|X = x].</p>
<p><em>Preuve.</em> On ajoute et on retranche f*(X) :</p>
<p><span class="tex">{\mathbb{E}}\lbrack\left( f(X) - Y \right)^{2}\rbrack = {\mathbb{E}}\lbrack\left( f(X) - f^{\star}(X) \right)^{2}\rbrack + {\mathbb{E}}\lbrack\left( f^{\star}(X) - Y \right)^{2}\rbrack</span></p>
<p>Le terme croisé est nul, car 𝔼[f*(X) − Y | X] = 0. Le minimum est donc atteint en f = f*. ∎</p>
<p>Pour la classification avec perte 0-1, f*(x) est la classe la plus probable sachant x.</p>
<p><strong>Trois sources d’erreur.</strong> Soit 𝓗 la classe de modèles, f<sub>𝓗</sub> le meilleur de la classe et f̂ le modèle obtenu :</p>
<p><span class="tex">R(\hat{f}) - R(f^{\star}) = \underset{\text{estimation + optimisation}}{\overset{R(\hat{f}) - R(f_{\mathcal{H}})}{\underbrace{}}} + \underset{\text{approximation}}{\overset{R(f_{\mathcal{H}}) - R(f^{\star})}{\underbrace{}}}</span></p>
<h3 id="s6-2">6.2 Compromis biais-variance</h3>
<p><strong>L’image.</strong> Un archer peut viser toujours à côté, mais groupé (biais). Ou viser juste en moyenne, mais éparpillé (variance).</p>
<p><strong>Les maths.</strong> Si Y = f*(x) + ε, avec 𝔼ε = 0, Var ε = σ², et ε indépendant de l’échantillon d’apprentissage D :</p>
<p><span class="tex">{\mathbb{E}}_{D,\varepsilon}\left\lbrack \left( {\hat{f}}_{D}(x) - Y \right)^{2} \right\rbrack = \underset{\text{biais}^{2}}{\overset{\left( {\mathbb{E}}_{D}{\hat{f}}_{D}(x) - f^{\star}(x) \right)^{2}}{\underbrace{}}} + \underset{\text{variance}}{\overset{{Var}_{D}({\hat{f}}_{D}(x))}{\underbrace{}}} + \underset{\text{bruit}}{\overset{\sigma^{2}}{\underbrace{}}}</span></p>
<p><em>Preuve.</em> On écrit f̂ − Y = (f̂ − 𝔼f̂) + (𝔼f̂ − f*) − ε. Les termes croisés sont d’espérance nulle. ∎</p>
<h3 id="s6-3">6.3 Garantie PAC pour une classe finie</h3>
<p><strong>L’image.</strong> Si tu essaies 1 000 stratégies, l’une aura l’air géniale par pure chance. Il faut plus d’exercices pour repérer la vraie bonne.</p>
<p><strong>Théorème.</strong> Si ℓ ∈ [0, 1] et 𝓗 est finie, alors avec probabilité au moins 1 − δ, pour tout h ∈ 𝓗 :</p>
<p><span class="tex">|R(h) - {\hat{R}}_{n}(h)| \leq \sqrt{\frac{\ln|\mathcal{H}| + \ln(2/\delta)}{2n}}</span></p>
<p><em>Preuve.</em> Hoeffding donne, pour un h fixé, une probabilité d’échec d’au plus 2e<sup>−2nt²</sup>. L’union sur 𝓗 donne 2|𝓗|e<sup>−2nt²</sup>. On pose cette quantité égale à δ et on résout en t. ∎</p>
<p><strong>Conséquence.</strong> Si ĥ minimise le risque empirique et ε désigne la borne ci-dessus, alors R(ĥ) ≤ min<sub>h</sub> R(h) + 2ε.</p>
<h3 id="s6-4">6.4 Dimension de Vapnik-Chervonenkis (VC)</h3>
<p><strong>L’image.</strong> Combien de points peux-tu poser pour que la classe sache toujours séparer les rouges des bleus, quel que soit le coloriage ? Ce nombre mesure sa souplesse.</p>
<p><strong>Les maths.</strong> 𝓗 pulvérise un ensemble de m points si elle réalise les 2ᵐ étiquetages. VCdim(𝓗) est le plus grand m pour lequel un tel ensemble existe. Les séparateurs affines de ℝᵈ ont une dimension VC de d + 1.</p>
<p><strong>Lemme de Sauer-Shelah.</strong> Si v = VCdim(𝓗) est finie, le nombre d’étiquetages de n points est borné par :</p>
<p><span class="tex">\Pi_{\mathcal{H}}(n) \leq \sum_{i = 0}^{v}\binom{n}{i} \leq \left( \frac{en}{v} \right)^{v}\text{\quad\quad}(n \geq v)</span></p>
<p>La croissance est polynomiale et non plus en 2ⁿ. On en tire une erreur de généralisation d’ordre √(v ln(n/v)/n). Le <strong>théorème fondamental</strong> de l’apprentissage statistique dit que, pour la classification binaire, 𝓗 est apprenable au sens PAC si et seulement si sa dimension VC est finie.</p>
<h3 id="s6-5">6.5 Complexité de Rademacher</h3>
<p><strong>L’image.</strong> Donne à l’élève des réponses tirées à pile ou face. S’il arrive à les « apprendre » quand même, c’est qu’il sait apprendre n’importe quoi, donc son succès ne prouve rien.</p>
<p><strong>Les maths.</strong> Les σᵢ valent ±1 avec probabilité 1/2, indépendamment :</p>
<p><span class="tex">\Re_{n}(\mathcal{F}) = {\mathbb{E}}\left\lbrack \sup_{f \in \mathcal{F}}\frac{1}{n}\sum_{i = 1}^{n}\sigma_{i}f(X_{i}) \right\rbrack</span></p>
<p><strong>Théorème.</strong> Pour 𝓕 à valeurs dans [0, 1], avec probabilité au moins 1 − δ, pour tout f ∈ 𝓕 :</p>
<p><span class="tex">{\mathbb{E}}\lbrack f(X)\rbrack \leq \frac{1}{n}\sum_{i = 1}^{n}f(X_{i}) + 2\text{ }\Re_{n}(\mathcal{F}) + \sqrt{\frac{\ln(1/\delta)}{2n}}</span></p>
<p><em>Preuve.</em></p>
<ol type="1">
<li><p>Soit Φ = sup<sub>f</sub> (𝔼f − moyenne empirique de f). Changer un Xᵢ change Φ d’au plus 1/n. McDiarmid donne Φ ≤ 𝔼Φ + √(ln(1/δ)/(2n)).</p></li>
<li><p><strong>Symétrisation.</strong> On introduit un échantillon fantôme X′ de même loi. Par Jensen, puis car f(X′ᵢ) − f(Xᵢ) est de loi symétrique :</p></li>
</ol>
<p><span class="tex">{\mathbb{E}}\Phi \leq {\mathbb{E}}\sup_{f}\frac{1}{n}\sum_{i}^{}\left( f(X_{i}^{\prime}) - f(X_{i}) \right) = {\mathbb{E}}\sup_{f}\frac{1}{n}\sum_{i}^{}\sigma_{i}\left( f(X_{i}^{\prime}) - f(X_{i}) \right) \leq 2\text{ }\Re_{n}(\mathcal{F})\text{\quad}\blacksquare</span></p>
<p><strong>Exemple linéaire.</strong> Pour 𝓕 = {x ↦ ⟨w, x⟩, ‖w‖ ≤ B} et ‖X‖ ≤ ρ, on a 𝔑ₙ ≤ Bρ/√n.</p>
<p><em>Preuve.</em> Le supremum vaut (B/n)‖ΣσᵢXᵢ‖. Par Jensen, son espérance est au plus (B/n)√(Σ𝔼‖Xᵢ‖²) ≤ Bρ/√n. ∎</p>
<p>La dimension d n’apparaît pas. Un modèle à très grand nombre de paramètres peut donc généraliser si sa norme reste petite.</p>
<h3 id="s6-6">6.6 PAC-Bayes</h3>
<p>Soit P une loi <em>a priori</em> sur les modèles, choisie avant de voir les données. Pour une perte dans [0, 1], avec probabilité au moins 1 − δ, pour toute loi Q :</p>
<p><span class="tex">{\mathbb{E}}_{h \sim Q}R(h) \leq {\mathbb{E}}_{h \sim Q}{\hat{R}}_{n}(h) + \sqrt{\frac{KL(Q\| P) + \ln(2\sqrt{n}/\delta)}{2n}}</span></p>
<p>Plus on s’éloigne de son idée de départ, plus on doit payer.</p>
<h3 id="s6-7">6.7 Pas de repas gratuit, et double descente</h3>
<p><strong>Théorème « no free lunch ».</strong> En moyenne sur tous les problèmes possibles, aucun algorithme ne bat les autres sur les points non vus. Apprendre exige donc une hypothèse sur le monde (un biais inductif).</p>
<p><strong>Double descente.</strong> La courbe classique de l’erreur de test est en U : elle baisse puis remonte. Dans les modèles très grands, on observe souvent qu’elle remonte près du seuil où le modèle interpole tout juste les données, puis <strong>redescend</strong> au-delà. Compter les paramètres ne suffit donc pas à mesurer la complexité.</p>
<h3 id="s6-8">6.8 En pratique : entraînement, validation, test</h3>
<p><strong>L’image.</strong> Les exercices servent à apprendre. L’examen blanc sert à choisir sa méthode de révision. Le vrai examen ne se passe qu’une fois.</p>
<ul>
<li><p><strong>Entraînement</strong> : on ajuste θ.</p></li>
<li><p><strong>Validation</strong> : on choisit les hyperparamètres (taille du modèle, λ, η).</p></li>
<li><p><strong>Test</strong> : on mesure une seule fois, à la fin.</p></li>
</ul>
<p>Si l’on choisit parmi N modèles sur le jeu de test, l’inégalité du 6.3 s’applique avec |𝓗| = N : le score affiché devient trop optimiste.</p>
<p><strong>Validation croisée à k plis.</strong> On coupe les données en k morceaux. On entraîne k fois sur k − 1 morceaux, on valide sur le dernier, et on moyenne.</p>
<p><strong>Fuites de données.</strong> Trois pièges fréquents :</p>
<ul>
<li><p>Normaliser avec la moyenne calculée sur toutes les données, test compris.</p></li>
<li><p>Mettre deux photos de la même personne dans l’entraînement et dans le test.</p></li>
<li><p>Mélanger passé et futur dans une série temporelle.</p></li>
</ul>
<h3 id="s6-9">6.9 Mesurer un classifieur</h3>
<p><strong>Exemple.</strong> 1 000 messages, dont 60 spams. Le filtre en signale 50, dont 40 à raison.</p>
<div class="defile"><table>

<thead>
<tr class="header">
<th></th>
<th>Signalé spam</th>
<th>Non signalé</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td>Vrai spam</td>
<td>40 (vrais positifs)</td>
<td>20 (faux négatifs)</td>
</tr>
<tr class="even">
<td>Message normal</td>
<td>10 (faux positifs)</td>
<td>930 (vrais négatifs)</td>
</tr>
</tbody>
</table></div>
<ul>
<li><p><strong>Exactitude</strong> : (40 + 930)/1000 = 97 %. Mais ne jamais rien signaler donnerait déjà 94 %.</p></li>
<li><p><strong>Précision</strong> : 40/50 = 80 %. Quand le filtre crie, a-t-il raison ?</p></li>
<li><p><strong>Rappel</strong> : 40/60 ≈ 67 %. Combien de spams attrape-t-il ?</p></li>
<li><p><strong>F1</strong> : moyenne harmonique des deux, 2 × 0,8 × 0,667/(0,8 + 0,667) ≈ 0,727.</p></li>
</ul>
<p><strong>Courbe ROC et aire (AUC).</strong> On fait varier le seuil et on trace le rappel en fonction du taux de faux positifs. L’aire a un sens simple, pour des scores sans égalité :</p>
<p><span class="tex">\operatorname{AUC} = {\mathbb{P}}\left( \text{score}(x_{+}) &gt; \text{score}(x_{-}) \right)</span></p>
<p>C’est la probabilité de bien classer un couple (positif, négatif) tiré au hasard. Quand les positifs sont très rares, la courbe précision-rappel est plus parlante.</p>
<h3 id="s6-10">6.10 Calculer une dimension VC</h3>
<p>Pour prouver que VCdim = v, il faut deux choses : un ensemble de v points pulvérisé, et l’impossibilité pour <strong>tous</strong> les ensembles de v + 1 points.</p>
<p><strong>Intervalles de ℝ : dimension 2.</strong> Deux points a &lt; b : l’intervalle peut contenir aucun, l’un, l’autre ou les deux. Trois points a &lt; b &lt; c : impossible de contenir a et c sans b.</p>
<p><strong>Rectangles du plan parallèles aux axes : dimension 4.</strong> Quatre points en losange sont pulvérisés. Pour cinq points, on prend le plus à gauche, le plus à droite, le plus haut et le plus bas. Tout rectangle qui les contient contient aussi le cinquième.</p>
<p><strong>Séparateurs affines de ℝᵈ : dimension d + 1.</strong></p>
<p><em>Minoration.</em> L’origine et les d vecteurs de base sont pulvérisés : pour des étiquettes y₀, …, y<sub>d</sub> dans {−1, +1}, on prend b = y₀/2 et w<sub>i</sub> = y<sub>i</sub>, donc ⟨w, e<sub>i</sub>⟩ + b est du signe de y<sub>i</sub>.</p>
<p><em>Majoration.</em> Le théorème de Radon dit que d + 2 points se partagent en deux groupes dont les enveloppes convexes se coupent. Aucun hyperplan ne peut séparer ces deux groupes. ∎</p>
<p><strong>Attention.</strong> La dimension VC n’est pas le nombre de paramètres. La famille x ↦ signe(sin(ax)), avec un seul paramètre a, a une dimension VC infinie.</p>
<h3 id="s6-11">6.11 Preuve du lemme de Sauer-Shelah</h3>
<p>On montre par récurrence sur n un énoncé plus fort (Pajor) : une famille d’étiquetages de n points contient au plus autant d’éléments qu’il y a de sous-ensembles de points pulvérisés.</p>
<p><em>Preuve.</em> Pour n = 0, c’est clair. Soit 𝓗 une famille sur n points, et p un point. On note 𝓗₀ et 𝓗₁ les étiquetages donnant 0 et 1 à p, vus sur les n − 1 autres points. Alors |𝓗| = |𝓗₀| + |𝓗₁|. Par récurrence, 𝓗₀ et 𝓗₁ pulvérisent chacun au moins |𝓗₀| et |𝓗₁| ensembles.</p>
<ul>
<li><p>Un ensemble S pulvérisé par une seule des deux est pulvérisé par 𝓗.</p></li>
<li><p>S’il l’est par les deux, alors S <strong>et</strong> S ∪ {p} sont pulvérisés par 𝓗.</p></li>
</ul>
<p>Le total est donc au moins |𝓗₀| + |𝓗₁| = |𝓗|. ∎</p>
<p>Si VCdim = v, seuls des ensembles de taille au plus v sont pulvérisés. Il y en a au plus Σ<sub>i≤v</sub> C(n, i) : c’est le lemme de Sauer.</p>
<h3 id="s6-12">6.12 Outils pour calculer une complexité de Rademacher</h3>
<p><strong>Lemme de Massart.</strong> Si F est un ensemble fini de N vecteurs de ℝⁿ de norme au plus ρ :</p>
<p><span class="tex">{\mathbb{E}}\left\lbrack \max_{a \in F}\frac{1}{n}\sum_{i}^{}\sigma_{i}a_{i} \right\rbrack \leq \frac{\rho\sqrt{2\ln N}}{n}</span></p>
<p><em>Preuve.</em> Σσ<sub>i</sub> a<sub>i</sub> est ‖a‖-sous-gaussienne, par le lemme de Hoeffding. On applique l’inégalité maximale du 3.13. ∎</p>
<p>Avec des fonctions à valeurs dans {0, 1}, ρ ≤ √n et N ≤ (en/v)ᵛ par Sauer. On retrouve √(2v ln(en/v)/n) : la théorie VC est un cas particulier.</p>
<p><strong>Lemme de contraction (Talagrand).</strong> Si ψ est c-lipschitzienne, alors 𝔑<sub>n</sub>(ψ∘𝓕) ≤ c·𝔑<sub>n</sub>(𝓕). On passe ainsi du modèle à la perte sans effort.</p>
<p><strong>Application : borne de marge.</strong> Pour un classifieur linéaire avec ‖w‖ ≤ B, ‖x‖ ≤ ρ et une marge m &gt; 0, avec probabilité au moins 1 − δ :</p>
<p><span class="tex">{\mathbb{P}}\left( Y\langle w,X\rangle \leq 0 \right) \leq \frac{1}{n}\sum_{i}^{}1\left\lbrack y_{i}\langle w,x_{i}\rangle &lt; m \right\rbrack + \frac{2B\rho}{m\sqrt{n}} + \sqrt{\frac{\ln(1/\delta)}{2n}}</span></p>
<p><em>Preuve.</em> On intercale entre les deux indicatrices une fonction rampe à valeurs dans [0, 1], (1/m)-lipschitzienne. On applique le théorème du 6.5, la contraction et l’exemple linéaire. ∎ La dimension n’apparaît pas : c’est la justification théorique des SVM.</p>
<h3 id="s6-13">6.13 Stabilité algorithmique</h3>
<p><strong>L’image.</strong> Si changer un seul exercice du cahier bouleverse tout ce que l’élève a compris, c’est qu’il apprenait par cœur.</p>
<p><strong>Définition.</strong> Un algorithme est β-stable si remplacer un exemple d’entraînement change sa perte en tout point d’au plus β.</p>
<p><strong>Théorème.</strong> Si l’algorithme est β-stable, alors |𝔼[R(f̂) − R̂<sub>n</sub>(f̂)]| ≤ β.</p>
<p><em>Preuve.</em> Soit Z′<sub>i</sub> un exemple neuf et f̂⁽ⁱ⁾ le modèle appris en remplaçant Z<sub>i</sub> par Z′<sub>i</sub>. Par échange des rôles de Z<sub>i</sub> et Z′<sub>i</sub>, 𝔼[ℓ(f̂, Z<sub>i</sub>)] = 𝔼[ℓ(f̂⁽ⁱ⁾, Z′<sub>i</sub>)]. Or 𝔼[R(f̂)] = 𝔼[ℓ(f̂, Z′<sub>i</sub>)]. La différence est au plus β. On moyenne sur i. ∎</p>
<p><strong>Exemple.</strong> La minimisation d’une perte convexe G-lipschitzienne en w, avec la pénalité (λ/2)‖w‖², est stable avec :</p>
<p><span class="tex">\beta \leq \frac{2G^{2}}{\lambda n}</span></p>
<p>La régularisation rend donc l’apprentissage stable, et la stabilité fait généraliser. Ce raisonnement ne regarde pas la taille de la classe de modèles.</p>
<h3 id="s6-14">6.14 Preuve d’un théorème « no free lunch »</h3>
<p><strong>Théorème.</strong> Soit un domaine d’au moins 2n points et un algorithme A recevant n exemples. Il existe une fonction parfaite f : domaine → {0, 1} et une loi P pour lesquelles 𝔼[R(A)] ≥ 1/4.</p>
<p><em>Preuve.</em> On prend P uniforme sur 2n points et f tirée au hasard parmi les 2²ⁿ fonctions. Au moins n points n’ont pas été vus. Sur chacun, f vaut 0 ou 1 avec probabilité 1/2, indépendamment de ce que l’algorithme a vu, donc il se trompe une fois sur deux. L’erreur moyenne est au moins (n/2n) × 1/2 = 1/4. Une moyenne d’au moins 1/4 implique qu’une fonction f particulière donne au moins 1/4. ∎</p>
<p><strong>Morale.</strong> Sans hypothèse sur le monde, voir la moitié des cas n’apprend rien sur l’autre moitié.</p>
<h3 id="s6-15">6.15 Comprendre la double descente sur un exemple</h3>
<p>Prenons la régression linéaire à d variables gaussiennes, n exemples, un bruit de variance σ², et la solution de norme minimale. En moyenne, la partie de l’erreur due au bruit vaut :</p>
<p><span class="tex">\text{variance} = \begin{cases}
\sigma^{2}\text{ }\tfrac{d}{n - d - 1} &amp; \text{si }d &lt; n - 1 \\[3mm] 
\sigma^{2}\text{ }\tfrac{n}{d - n - 1} &amp; \text{si }d &gt; n + 1
\end{cases}\ </span></p>
<p><strong>Avec n = 100 et σ² = 1.</strong> Pour d = 50 : 1,02. Pour d = 90 : 10. Pour d = 98 : 98. Pour d = 110 : 11,1. Pour d = 200 : 1,01. Pour d = 1 000 : 0,11.</p>
<p><strong>Pourquoi le pic ?</strong> Quand d ≈ n, il existe une seule façon de passer par tous les points, et elle est contorsionnée. Quand d est beaucoup plus grand, il y a une infinité de façons, et l’algorithme choisit la plus petite, donc la plus douce. Le biais, lui, dépend du signal : le bilan total n’est pas toujours meilleur à droite du pic.</p>
<h3 id="s6-16">6.16 Décalage de distribution</h3>
<p><strong>L’image.</strong> Apprendre à conduire en été, puis rouler sur la neige.</p>
<p>Si les données d’entraînement suivent p et celles d’usage suivent q, avec la même règle P(Y|X), on peut repondérer :</p>
<p><span class="tex">{\mathbb{E}}_{q}\lbrack\ell(f(X),Y)\rbrack = {\mathbb{E}}_{p}\left\lbrack \frac{q(X)}{p(X)}\text{ }\ell(f(X),Y) \right\rbrack</span></p>
<p>Il faut que p soit non nulle partout où q l’est. Si les poids sont très grands, la variance explose. En pratique, on surveille les données après la mise en service.</p>
<h3 id="s6-17">6.17 Exercices du chapitre</h3>
<ol type="1">
<li><p>Combien d’exemples suffisent pour que l’écart risque-risque empirique soit d’au plus 0,05, uniformément sur 1 000 modèles, avec confiance 95 % ?</p></li>
<li><p>Quelle est la dimension VC des fonctions x ↦ 𝟙[x ≥ a] sur ℝ ?</p></li>
<li><p>Montre que 𝔑<sub>n</sub> ne change pas si l’on remplace 𝓕 par son enveloppe convexe.</p></li>
</ol>
<p><strong>Corrigés.</strong></p>
<ol type="1">
<li><p>n ≥ (ln 1000 + ln 40)/(2 × 0,0025) ≈ (6,908 + 3,689)/0,005 ≈ 2 120. Passer d’un à mille modèles multiplie n par moins de 3.</p></li>
<li><p>Elle vaut 1 : un point est pulvérisé, mais pour x &lt; y, on ne peut étiqueter x = 1 et y = 0.</p></li>
<li><p>Le supremum d’une fonction linéaire sur une enveloppe convexe est le même que sur l’ensemble. C’est pourquoi faire voter des modèles n’augmente pas cette complexité.</p></li>
</ol>
<p><strong>À retenir.</strong> L’écart entre exercices et examen dépend de la richesse de la classe divisée par la quantité de données.</p>
`;

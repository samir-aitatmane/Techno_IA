// 13. Apprentissage par renforcement : apprendre avec des bonbons
// Texte du cours en HTML. Les formules sont en TeX dans <span class="tex">.
window.COURS = window.COURS || {};
window.COURS[13] = String.raw`
<h3 id="s13-1">13.1 Processus de décision markovien</h3>
<p><strong>L’image.</strong> Un chiot essaie des choses. Parfois il reçoit un biscuit, parfois rien. Il doit deviner quelles actions mènent aux biscuits, même longtemps après.</p>
<p><strong>Les maths.</strong> Un MDP est (S, A, P, r, γ) : états, actions, transitions P(s′|s, a), récompense bornée r(s, a) et escompte γ ∈ [0, 1). Un biscuit demain vaut un peu moins qu’un biscuit aujourd’hui. Pour une politique π(a|s) :</p>
<p><span class="tex">V^{\pi}(s) = {\mathbb{E}}_{\pi}\left\lbrack \sum_{t \geq 0}^{}\gamma^{t}r(s_{t},a_{t})\text{ }|\text{ }s_{0} = s \right\rbrack,\text{\quad\quad}Q^{\pi}(s,a) = r(s,a) + \gamma\text{ }{\mathbb{E}}_{s^{\prime} \sim P( \cdot |s,a)}\lbrack V^{\pi}(s^{\prime})\rbrack</span></p>
<h3 id="s13-2">13.2 Équations de Bellman</h3>
<p><strong>L’image.</strong> La valeur d’une case du jeu, c’est la récompense de la case plus la valeur de la case suivante.</p>
<p><span class="tex">V^{\star}(s) = (\mathcal{T}V^{\star})(s),\text{\quad\quad}(\mathcal{T}V)(s) = \max_{a}\left\lbrack r(s,a) + \gamma\sum_{s^{\prime}}^{}P(s^{\prime} \mid s,a)V(s^{\prime}) \right\rbrack</span></p>
<p><strong>Théorème.</strong> 𝓣 est une contraction de rapport γ pour la norme ‖·‖∞. Elle a donc un unique point fixe V*, et V<sub>k+1</sub> = 𝓣V<sub>k</sub> converge vers lui.</p>
<p><em>Preuve.</em> Comme |max f − max g| ≤ max|f − g| :</p>
<p><span class="tex">|(\mathcal{T}U)(s) - (\mathcal{T}V)(s)| \leq \gamma\max_{a}{\sum_{s^{\prime}}^{}P}(s^{\prime} \mid s,a)|U(s^{\prime}) - V(s^{\prime})| \leq \gamma\| U - V\|_{\infty}</span></p>
<p>Le théorème du point fixe de Banach conclut, et l’erreur après k tours est au plus γᵏ‖V₀ − V*‖∞. ∎ La politique qui choisit l’action maximale est optimale.</p>
<h3 id="s13-3">13.3 Q-learning</h3>
<p>On ne connaît pas P : on apprend en jouant. Après avoir vu (s, a, r, s′) :</p>
<p><span class="tex">Q(s,a) \leftarrow Q(s,a) + \alpha\left\lbrack \underset{\text{erreur de différence temporelle}}{\overset{r + \gamma\max_{a^{\prime}}Q(s^{\prime},a^{\prime}) - Q(s,a)}{\underbrace{}}} \right\rbrack</span></p>
<p>Dans le cas fini, Q converge vers Q* presque sûrement si chaque paire (s, a) est visitée une infinité de fois et si les pas vérifient Robbins-Monro. <strong>DQN</strong> remplace le tableau par un réseau, avec une mémoire de rejeu et un réseau cible figé pour stabiliser.</p>
<p><strong>Exploration.</strong> Toujours manger au même restaurant empêche de découvrir le meilleur. La règle ε-gloutonne joue au hasard avec probabilité ε. Pour les bandits, UCB choisit l’action maximisant, pour des récompenses dans [0, 1] et N<sub>a</sub> essais de a :</p>
<p><span class="tex">{\hat{\mu}}_{a} + \sqrt{\frac{2\ln t}{N_{a}}}</span></p>
<p>La racine vient de Hoeffding (3.5) : on est optimiste envers ce qu’on connaît mal.</p>
<h3 id="s13-4">13.4 Gradient de politique</h3>
<p><strong>L’image.</strong> On refait plus souvent ce qui a bien marché, moins souvent ce qui a raté.</p>
<p><strong>Théorème.</strong> Soit J(θ) = 𝔼[G(τ)], où τ est une trajectoire de T pas et G(τ) sa récompense totale. Alors :</p>
<p><span class="tex">\nabla_{\theta}J = {\mathbb{E}}_{\tau \sim \pi_{\theta}}\left\lbrack G(\tau)\sum_{t = 0}^{T - 1}\nabla_{\theta}\log\pi_{\theta}(a_{t} \mid s_{t}) \right\rbrack</span></p>
<p><em>Preuve.</em> On utilise ∇p = p∇log p :</p>
<p><span class="tex">\nabla_{\theta}\int_{}^{}p_{\theta}(\tau)G(\tau)d\tau = \int_{}^{}p_{\theta}(\tau)\text{ }\nabla_{\theta}\log p_{\theta}(\tau)\text{ }G(\tau)d\tau</span></p>
<p>Or log p<sub>θ</sub>(τ) = log p(s₀) + Σ log π<sub>θ</sub>(a<sub>t</sub>|s<sub>t</sub>) + Σ log P(s<sub>t+1</sub>|s<sub>t</sub>, a<sub>t</sub>). Les transitions ne dépendent pas de θ et disparaissent. ∎</p>
<p><strong>Baseline.</strong> On peut retrancher une fonction b(s) sans biais, car :</p>
<p><span class="tex">{\mathbb{E}}_{a \sim \pi_{\theta}}\lbrack\nabla_{\theta}\log\pi_{\theta}(a \mid s)\text{ }b(s)\rbrack = b(s)\text{ }\nabla_{\theta}\sum_{a}^{}\pi_{\theta}(a \mid s) = b(s)\nabla_{\theta}1 = 0</span></p>
<p>Avec b = Vᵖⁱ, on pondère par l’<strong>avantage</strong> Adv(s, a) = Q(s, a) − V(s) : « cette action était-elle meilleure que d’habitude ? ». La variance baisse beaucoup. Un acteur choisit, un critique estime V : c’est l’<strong>acteur-critique</strong>.</p>
<h3 id="s13-5">13.5 PPO</h3>
<p><strong>L’image.</strong> On améliore sa recette, mais jamais trop d’un coup, sinon on ne sait plus ce qui a marché.</p>
<p>Avec ρ<sub>t</sub> = π<sub>θ</sub>(a<sub>t</sub>|s<sub>t</sub>)/π<sub>ancien</sub>(a<sub>t</sub>|s<sub>t</sub>) et l’avantage estimé Adv<sub>t</sub>, on maximise :</p>
<p><span class="tex">L^{CLIP}(\theta) = {\mathbb{E}}_{t}\left\lbrack \min\left( \rho_{t}\text{ }{Adv}_{t},\text{~}\operatorname{clip}(\rho_{t},1 - \varepsilon,1 + \varepsilon)\text{ }{Adv}_{t} \right) \right\rbrack</span></p>
<h3 id="s13-6">13.6 Un petit monde résolu à la main</h3>
<p>Un couloir de 6 cases, numérotées de 0 à 5. Le trésor est en case 5 et rapporte 1 quand on y arrive, puis la partie s’arrête. On peut aller à gauche ou à droite, et γ = 0,9.</p>
<p><strong>Itération sur les valeurs.</strong> On part de V = 0 partout.</p>
<div class="defile"><table>

<thead>
<tr class="header">
<th>Tour</th>
<th>Case 0</th>
<th>Case 1</th>
<th>Case 2</th>
<th>Case 3</th>
<th>Case 4</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td>1</td>
<td>0</td>
<td>0</td>
<td>0</td>
<td>0</td>
<td>1</td>
</tr>
<tr class="even">
<td>2</td>
<td>0</td>
<td>0</td>
<td>0</td>
<td>0,9</td>
<td>1</td>
</tr>
<tr class="odd">
<td>3</td>
<td>0</td>
<td>0</td>
<td>0,81</td>
<td>0,9</td>
<td>1</td>
</tr>
<tr class="even">
<td>4</td>
<td>0</td>
<td>0,729</td>
<td>0,81</td>
<td>0,9</td>
<td>1</td>
</tr>
<tr class="odd">
<td>5</td>
<td>0,6561</td>
<td>0,729</td>
<td>0,81</td>
<td>0,9</td>
<td>1</td>
</tr>
</tbody>
</table></div>
<p>La bonne nouvelle remonte d’une case par tour, comme une rumeur. Après 5 tours, on a la valeur exacte : 0,9 à la puissance du nombre de pas avant le dernier.</p>
<h3 id="s13-7">13.7 Évaluer puis améliorer une politique</h3>
<p><strong>Évaluation exacte.</strong> Pour une politique π fixée, avec P<sub>π</sub> la matrice de transition et r<sub>π</sub> le vecteur des récompenses :</p>
<p><span class="tex">V^{\pi} = r_{\pi} + \gamma P_{\pi}V^{\pi}\text{~} \Longrightarrow \text{~}V^{\pi} = \left( I - \gamma P_{\pi} \right)^{- 1}r_{\pi}</span></p>
<p>L’inverse existe, car les valeurs propres de P<sub>π</sub> sont de module au plus 1 et γ &lt; 1.</p>
<p><strong>Théorème d’amélioration.</strong> Soit π′(s) une action qui maximise Q<sup>π</sup>(s, ·). Alors V<sup>π′</sup> ≥ V<sup>π</sup> en tout état.</p>
<p><em>Preuve.</em> Notons 𝓣<sub>π′</sub> l’opérateur de Bellman de π′. Par construction, 𝓣<sub>π′</sub>V<sup>π</sup> ≥ V<sup>π</sup>. Cet opérateur est croissant, donc en l’appliquant plusieurs fois :</p>
<p><span class="tex">V^{\pi} \leq \mathcal{T}_{\pi^{\prime}}V^{\pi} \leq \mathcal{T}_{\pi^{\prime}}^{2}V^{\pi} \leq \cdots \longrightarrow V^{\pi^{\prime}}\text{\quad\quad}\blacksquare</span></p>
<p><strong>Itération sur les politiques.</strong> On alterne évaluation et amélioration. Il y a un nombre fini de politiques déterministes et chaque étape améliore, donc l’algorithme s’arrête. À l’arrêt, V vérifie l’équation d’optimalité de Bellman.</p>
<h3 id="s13-8">13.8 Apprendre par l’expérience : Monte-Carlo, TD et SARSA</h3>
<p><strong>L’image.</strong> Tu rentres de l’école. Monte-Carlo attend d’être arrivé pour corriger sa prévision de durée. TD corrige à chaque carrefour : « il y a un bouchon, j’arriverai plus tard ».</p>
<p><span class="tex">\begin{aligned}
\text{Monte-Carlo :}\text{\quad} &amp; V(s_{t}) \leftarrow V(s_{t}) + \alpha\left\lbrack G_{t} - V(s_{t}) \right\rbrack,\text{\quad\quad}G_{t} = \sum_{k \geq 0}^{}\gamma^{k}r_{t + k} \\[3mm] 
\text{TD(0) :}\text{\quad} &amp; V(s_{t}) \leftarrow V(s_{t}) + \alpha\left\lbrack r_{t} + \gamma V(s_{t + 1}) - V(s_{t}) \right\rbrack
\end{aligned}</span></p>
<div class="defile"><table>

<thead>
<tr class="header">
<th></th>
<th>Monte-Carlo</th>
<th>TD</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td>Biais</td>
<td>aucun</td>
<td>oui, tant que V est faux</td>
</tr>
<tr class="even">
<td>Variance</td>
<td>forte</td>
<td>faible</td>
</tr>
<tr class="odd">
<td>Attend la fin ?</td>
<td>oui</td>
<td>non</td>
</tr>
</tbody>
</table></div>
<p><strong>SARSA contre Q-learning.</strong> SARSA utilise l’action a′ réellement choisie ensuite :</p>
<p><span class="tex">Q(s,a) \leftarrow Q(s,a) + \alpha\left\lbrack r + \gamma Q(s^{\prime},a^{\prime}) - Q(s,a) \right\rbrack</span></p>
<p>Il apprend la valeur de ce qu’il fait vraiment, exploration comprise. Au bord d’une falaise, SARSA marche prudemment loin du vide. Q-learning longe le bord, car c’est optimal si l’on ne trébuche jamais.</p>
<p><strong>La triade dangereuse.</strong> Approximation par une fonction, cibles qui dépendent de l’estimation, et données venant d’une autre politique : les trois ensemble peuvent faire diverger l’apprentissage. DQN y répond par la mémoire de rejeu et le réseau cible.</p>
<p><strong>Biais de maximisation.</strong> 𝔼[max Q̂] ≥ max 𝔼[Q̂], par Jensen. Q-learning est donc trop optimiste. Le double Q-learning choisit l’action avec un réseau et l’évalue avec un autre.</p>
<h3 id="s13-9">13.9 Bandits : le prix de la curiosité</h3>
<p><strong>L’image.</strong> Dix machines à bonbons, l’une est plus généreuse. Combien de pièces perds-tu avant de la trouver ?</p>
<p>Soit μ* la meilleure moyenne et D<sub>a</sub> = μ* − μ<sub>a</sub> l’écart de la machine a. Le <strong>regret</strong> après T essais est :</p>
<p><span class="tex">{Reg}_{T} = T\mu^{\star} - {\mathbb{E}}\left\lbrack \sum_{t = 1}^{T}r_{t} \right\rbrack = \sum_{a}^{}D_{a}\text{ }{\mathbb{E}}\lbrack N_{a}(T)\rbrack</span></p>
<p><strong>Théorème (Auer et al., 2002).</strong> Pour UCB avec le bonus du 13.3 et des récompenses dans [0, 1] :</p>
<p><span class="tex">{\mathbb{E}}\lbrack N_{a}(T)\rbrack \leq \frac{8\ln T}{D_{a}^{2}} + 1 + \frac{\pi^{2}}{3}</span></p>
<p><em>Idée de preuve.</em> Si l’on joue une mauvaise machine a au temps t, l’un de ces trois faits est vrai :</p>
<ol type="1">
<li><p>La meilleure machine est très sous-estimée.</p></li>
<li><p>La machine a est très surestimée.</p></li>
<li><p>Le bonus de a dépasse D<sub>a</sub>/2, donc N<sub>a</sub> &lt; 8 ln t/D<sub>a</sub>².</p></li>
</ol>
<p>Par Hoeffding, les faits 1 et 2 ont chacun une probabilité d’au plus t⁻⁴ pour des nombres d’essais donnés. Leur somme sur tous les cas converge. Il reste le troisième. ∎</p>
<p>Le regret croît donc comme ln T, contre T pour une stratégie qui se trompe toujours aussi souvent. Lai et Robbins ont montré qu’on ne peut pas faire mieux que ln T en ordre de grandeur.</p>
<p><strong>Échantillonnage de Thompson.</strong> On tire une valeur plausible de chaque machine selon son <em>a posteriori</em> Bêta(1 + succès, 1 + échecs), puis on joue la meilleure. C’est très simple et souvent excellent.</p>
<h3 id="s13-10">13.10 Théorème général du gradient de politique et TRPO</h3>
<p><strong>Théorème (Sutton et al., 2000).</strong> Avec d<sup>π</sup>(s) = (1 − γ)Σγᵗℙ(s<sub>t</sub> = s), la fréquence escomptée des visites :</p>
<p><span class="tex">\nabla_{\theta}J(\theta) = \frac{1}{1 - \gamma}\text{ }{\mathbb{E}}_{s \sim d^{\pi},\text{ }a \sim \pi_{\theta}}\left\lbrack \nabla_{\theta}\log\pi_{\theta}(a \mid s)\text{ }Q^{\pi}(s,a) \right\rbrack</span></p>
<p><em>Preuve.</em> On dérive V<sup>π</sup>(s) = Σ<sub>aπ</sub>(a|s)Q<sup>π</sup>(s, a) :</p>
<p><span class="tex">\nabla V^{\pi}(s) = \sum_{a}^{}{\nabla\pi}(a \mid s)Q^{\pi}(s,a) + \gamma\sum_{a}^{}\pi(a \mid s)\sum_{s^{\prime}}^{}P(s^{\prime} \mid s,a)\nabla V^{\pi}(s^{\prime})</span></p>
<p>On déroule la récurrence : le premier terme apparaît à chaque instant t, pondéré par γᵗ et par la probabilité d’être en s. On remplace enfin ∇π par π∇log π. ∎ Remarquable : on n’a jamais besoin de dériver la fréquence de visite des états.</p>
<p><strong>Lemme de différence de performance.</strong> Pour deux politiques π et π′ :</p>
<p><span class="tex">J(\pi^{\prime}) - J(\pi) = \frac{1}{1 - \gamma}\text{ }{\mathbb{E}}_{s \sim d^{\pi^{\prime}},\text{ }a \sim \pi^{\prime}}\left\lbrack {Adv}^{\pi}(s,a) \right\rbrack</span></p>
<p><em>Preuve.</em> Σγᵗ Adv<sup>π</sup>(s<sub>t</sub>, a<sub>t</sub>) = Σγᵗ[r<sub>t</sub> + γV<sup>π</sup>(s<sub>t+1</sub>) − V<sup>π</sup>(s<sub>t</sub>)] en espérance le long de π′. La somme se télescope en J(π′) − 𝔼V<sup>π</sup>(s₀). ∎</p>
<p><strong>TRPO.</strong> On ne connaît pas d<sup>π′</sup>, mais si π′ est proche de π, on peut utiliser d<sup>π</sup>. D’où un problème sous contrainte :</p>
<p><span class="tex">\max_{\theta}\text{~}{\mathbb{E}}\left\lbrack \frac{\pi_{\theta}(a \mid s)}{\pi_{ancien}(a \mid s)}\operatorname{Adv}(s,a) \right\rbrack\text{\quad}\text{s.c.}\text{\quad}{\mathbb{E}}\text{ }\operatorname{KL}\left( \pi_{ancien}\|\pi_{\theta} \right) \leq \delta</span></p>
<p>Au premier ordre, la solution est un pas de gradient naturel (5.16). PPO remplace la contrainte par un écrêtage, plus simple à coder.</p>
<h3 id="s13-11">13.11 Estimer l’avantage : GAE</h3>
<p>Avec l’erreur TD δ<sub>t</sub> = r<sub>t</sub> + γV(s<sub>t+1</sub>) − V(s<sub>t</sub>), on mélange les horizons :</p>
<p><span class="tex">{Adv}_{t}^{GAE} = \sum_{k \geq 0}^{}(\gamma\lambda)^{k}\text{ }\delta_{t + k}</span></p>
<ul>
<li><p>λ = 0 : on garde δ<sub>t</sub> seul. Peu de variance, mais du biais si V est faux.</p></li>
<li><p>λ = 1 : la somme se télescope en G<sub>t</sub> − V(s<sub>t</sub>). Pas de biais dû à V, mais beaucoup de variance.</p></li>
<li><p>En pratique, λ ≈ 0,95 est un compromis fréquent.</p></li>
</ul>
<p>On calcule en partant de la fin : Adv<sub>t</sub> = δ<sub>t</sub> + γλ·Adv<sub>t+1</sub>.</p>
<h3 id="s13-12">13.12 Renforcement à entropie maximale (SAC)</h3>
<p><strong>L’image.</strong> Apprendre plusieurs chemins pour l’école, pas un seul. Si une rue est fermée, on sait encore venir.</p>
<p>On ajoute une récompense pour la variété : r + τH(π(·|s)). L’équation de Bellman devient douce :</p>
<p><span class="tex">V(s) = \tau\log{\sum_{a}^{}e^{Q(s,a)/\tau}},\text{\quad\quad}\pi(a \mid s) = e^{(Q(s,a) - V(s))/\tau}</span></p>
<p><em>Preuve.</em> C’est le problème « récompense plus entropie » du 4.10 : sa solution est un softmax et sa valeur un log-somme-exponentielle. ∎ Quand τ → 0, on retrouve le maximum habituel.</p>
<h3 id="s13-13">13.13 Planifier avec un modèle : recherche arborescente</h3>
<p><strong>L’image.</strong> Avant de jouer aux échecs, tu imagines : « si je fais ça, il fera ça… ».</p>
<p>La recherche Monte-Carlo (MCTS) répète quatre gestes : descendre dans l’arbre, ajouter une feuille, l’évaluer, remonter le résultat. Pour descendre, on traite chaque nœud comme un bandit. Dans AlphaZero :</p>
<p><span class="tex">a = \arg{\max_{a}\left\lbrack Q(s,a) + c\text{ }P(a \mid s)\text{ }\frac{\sqrt{\sum_{b}^{}N(s,b)}}{1 + N(s,a)} \right\rbrack}</span></p>
<p>P vient d’un réseau qui donne une intuition. Les visites de l’arbre deviennent ensuite la cible d’entraînement de ce réseau. L’intuition guide la réflexion, et la réflexion améliore l’intuition.</p>
<h3 id="s13-14">13.14 Plusieurs joueurs</h3>
<p><strong>Équilibre de Nash.</strong> Une situation où aucun joueur ne gagne à changer seul de stratégie. À pierre-feuille-ciseaux, l’équilibre est de jouer chaque coup une fois sur trois.</p>
<p><strong>Théorème du minimax (von Neumann, 1928).</strong> Pour un jeu fini à somme nulle de matrice M, avec x et y des probabilités :</p>
<p><span class="tex">\max_{x}\min_{y}\text{ }x^{\top}My = \min_{y}\max_{x}\text{ }x^{\top}My</span></p>
<p>Si deux joueurs utilisent chacun un algorithme sans regret (16.5), la moyenne de leurs stratégies converge vers cet équilibre. C’est un des principes des programmes de poker.</p>
<h3 id="s13-15">13.15 Façonner la récompense sans tricher</h3>
<p><strong>Le danger.</strong> On récompense un robot pour chaque saleté ramassée. Il apprend à renverser la poubelle pour ramasser encore.</p>
<p><strong>Théorème (Ng et al., 1999).</strong> Ajouter à la récompense F(s, s′) = γΨ(s′) − Ψ(s), pour une fonction Ψ quelconque, ne change pas les politiques optimales.</p>
<p><em>Preuve.</em> Le long d’une trajectoire infinie, avec Ψ bornée :</p>
<p><span class="tex">\sum_{t \geq 0}^{}\gamma^{t}\left\lbrack \gamma\Psi(s_{t + 1}) - \Psi(s_{t}) \right\rbrack = - \Psi(s_{0})</span></p>
<p>Cette quantité ne dépend pas des actions choisies. ∎ On peut donc aider l’élève par des indices de ce type, sans fausser le but.</p>
<h3 id="s13-16">13.16 Q-learning complet</h3>
<pre>import numpy as np

rng = np.random.default_rng(0)
# Couloir de 6 cases ; le trésor est en case 5. Actions : 0 = gauche, 1 = droite
nS, gamma, alpha, eps = 6, 0.9, 0.5, 0.2
Q = np.zeros((nS, 2))
for episode in range(500):
    s = 0
    while s != 5:
        a = rng.integers(2) if rng.random() &lt; eps or Q[s, 0] == Q[s, 1] else Q[s].argmax()
        s2 = min(s + 1, 5) if a == 1 else max(s - 1, 0)
        r = 1.0 if s2 == 5 else 0.0
        cible = r + gamma * Q[s2].max() * (s2 != 5)
        Q[s, a] += alpha * (cible - Q[s, a])
        s = s2
print(Q[:5].round(3))</pre>
<p><strong>Résultat obtenu.</strong> La colonne « droite » vaut 0,656, 0,729, 0,81, 0,9 et 1. Ce sont exactement les valeurs calculées à la main au 13.6, retrouvées par pur essai-erreur.</p>
<h3 id="s13-17">13.17 Exercices du chapitre</h3>
<ol type="1">
<li><p>Une récompense de 1 à chaque pas, pour toujours, avec γ = 0,99. Quelle valeur ?</p></li>
<li><p>Combien de tours d’itération sur les valeurs pour diviser l’erreur par 1 000, avec γ = 0,9 ?</p></li>
<li><p>Calcule ∇<sub>z</sub> log π(a) pour une politique softmax de scores z.</p></li>
</ol>
<p><strong>Corrigés.</strong></p>
<ol type="1">
<li><p>1/(1 − 0,99) = 100. L’horizon effectif est d’environ 100 pas.</p></li>
<li><p>0,9ᵏ ≤ 0,001 donne k ≥ 65,6, donc 66 tours.</p></li>
<li><p>e<sub>a</sub> − π, avec e<sub>a</sub> le vecteur qui vaut 1 en a : comme au 2.8, au signe près.</p></li>
</ol>
<p><strong>À retenir.</strong> Le renforcement apprend sans corrigé : seulement avec des notes, parfois tardives.</p>
`;

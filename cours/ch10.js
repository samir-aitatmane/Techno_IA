// 10. Apprentissage non supervisé : ranger sans qu’on te dise comment
// Texte du cours en HTML. Les formules sont en TeX dans <span class="tex">.
window.COURS = window.COURS || {};
window.COURS[10] = String.raw`
<h3 id="s10-1">10.1 Analyse en composantes principales (ACP)</h3>
<p><strong>L’image.</strong> Tu veux photographier un poisson plat. De face, on ne voit qu’un trait. De profil, on voit tout le poisson. L’ACP trouve le meilleur angle de photo.</p>
<p><strong>Les maths.</strong> Les données sont centrées, de covariance C = (1/n)XᵀX. On cherche la direction de variance maximale :</p>
<p><span class="tex">\max_{\| v\| = 1}v^{\top}Cv\text{~} \Longrightarrow \text{~}Cv = \lambda v,\text{\quad\quad}\text{variance captée} = \lambda</span></p>
<p><em>Preuve.</em> Le lagrangien vᵀCv − λ(vᵀv − 1) donne 2Cv = 2λv. La valeur atteinte est vᵀCv = λ, donc on prend la plus grande valeur propre. On recommence dans l’orthogonal pour les suivantes. ∎</p>
<p>La part de variance expliquée par k axes est (λ₁ + … + λ<sub>k</sub>)/tr(C). Par Eckart-Young (1.4), c’est aussi la meilleure reconstruction linéaire de dimension k. En pratique, on calcule la SVD de X : λᵢ = σᵢ²/n.</p>
<h3 id="s10-2">10.2 k-means</h3>
<p><strong>L’image.</strong> On place k maîtresses dans la cour. Chaque enfant va vers la plus proche. Chaque maîtresse se met au milieu de son groupe. On recommence jusqu’à ce que plus personne ne bouge.</p>
<p><span class="tex">J(c,\mu) = \sum_{i = 1}^{n}\| x_{i} - \mu_{c_{i}}\|^{2}</span></p>
<p><strong>L’algorithme s’arrête toujours.</strong> Affecter au plus proche ne peut pas augmenter J. Prendre la moyenne non plus, car la moyenne minimise la somme des carrés. Le nombre d’affectations est fini. ∎ Mais le résultat peut n’être qu’un minimum local : on relance plusieurs fois.</p>
<h3 id="s10-3">10.3 Mélange de gaussiennes et algorithme EM</h3>
<p><strong>L’image.</strong> Des enfants de trois écoles sont mélangés dans un parc, sans uniforme. Tu devines l’école de chacun (« plutôt 70 % école A »), puis tu corriges ton portrait de chaque école, et ainsi de suite.</p>
<p><strong>Les maths.</strong> p(x) = Σ<sub>k</sub> π<sub>k</sub> 𝒩(x; μ<sub>k</sub>, Σ<sub>k</sub>), avec une variable cachée z (le groupe). Pour toute loi q(z) :</p>
<p><span class="tex">\log p_{\theta}(x) = \underset{\text{ELBO}(q,\theta)}{\overset{{\mathbb{E}}_{q}\left\lbrack \log\frac{p_{\theta}(x,z)}{q(z)} \right\rbrack}{\underbrace{}}} + \underset{\geq 0}{\overset{KL\left( q(z)\text{ }\|\text{ }p_{\theta}(z \mid x) \right)}{\underbrace{}}}</span></p>
<p><em>Preuve.</em> On écrit log p(x) = log p(x, z) − log p(z|x), on ajoute et retranche log q(z), et on prend l’espérance sous q. ∎</p>
<ul>
<li><p><strong>Étape E</strong> : q(z) = p<sub>θ</sub>(z|x). La KL devient nulle, la borne touche la courbe.</p></li>
<li><p><strong>Étape M</strong> : on maximise l’ELBO en θ.</p></li>
</ul>
<p>La vraisemblance ne diminue donc jamais. Pour les gaussiennes :</p>
<p><span class="tex">\begin{aligned}
\gamma_{ik} &amp; = \frac{\pi_{k}\mathcal{N}(x_{i};\mu_{k},\Sigma_{k})}{\sum_{j}^{}\pi_{j}\mathcal{N}(x_{i};\mu_{j},\Sigma_{j})},\text{\quad\quad}N_{k} = \sum_{i}^{}\gamma_{ik} \\[3mm] 
\mu_{k} &amp; = \frac{1}{N_{k}}\sum_{i}^{}\gamma_{ik}x_{i},\text{\quad}\Sigma_{k} = \frac{1}{N_{k}}\sum_{i}^{}\gamma_{ik}(x_{i} - \mu_{k})\left( x_{i} - \mu_{k} \right)^{\top},\text{\quad}\pi_{k} = \frac{N_{k}}{n}
\end{aligned}</span></p>
<p>Avec Σ<sub>k</sub> = εI et ε → 0, on retrouve k-means. L’ELBO revient au chapitre 12.</p>
<h3 id="s10-4">10.4 Regroupement spectral</h3>
<p><strong>L’image.</strong> Au lieu de regarder où sont les enfants, on regarde qui tient la main de qui.</p>
<p>Soit A la matrice d’adjacence pondérée et D celle des degrés. Le laplacien L = D − A vérifie :</p>
<p><span class="tex">f^{\top}Lf = \frac{1}{2}\sum_{i,j}^{}A_{ij}\left( f_{i} - f_{j} \right)^{2} \geq 0</span></p>
<p>La multiplicité de la valeur propre 0 est le nombre de composantes connexes du graphe. On prend les vecteurs propres des plus petites valeurs propres comme nouvelles coordonnées, puis on applique k-means.</p>
<h3 id="s10-5">10.5 Apprentissage contrastif</h3>
<p><strong>L’image.</strong> Deux photos du même chien doivent être voisines ; un chien et un camion doivent être loin.</p>
<p>Avec des représentations normées u, un exemple positif v₊ et N candidats dont v₊ (perte InfoNCE) :</p>
<p><span class="tex">L = - \log\frac{\exp(\langle u,v_{+}\rangle/\tau)}{\sum_{j = 1}^{N}\exp(\langle u,v_{j}\rangle/\tau)}</span></p>
<p>C’est une entropie croisée où la bonne classe est le bon partenaire. En espérance, log N − L minore l’information mutuelle entre les deux vues.</p>
<h3 id="s10-6">10.6 L’ACP en pratique</h3>
<p><strong>La recette.</strong></p>
<ol type="1">
<li><p>Centrer chaque colonne.</p></li>
<li><p>Diviser par l’écart-type si les unités diffèrent (des euros et des mètres, par exemple).</p></li>
<li><p>Calculer la SVD de X.</p></li>
<li><p>Garder k axes, par exemple assez pour expliquer 95 % de la variance.</p></li>
<li><p>Projeter : Z = XV<sub>k</sub>. Pour revenir : X ≈ ZV<sub>k</sub>ᵀ.</p></li>
</ol>
<p><strong>Deux définitions, un seul résultat.</strong> Maximiser la variance gardée ou minimiser l’erreur de reconstruction, c’est pareil. Pour une projection P de rang k et des données centrées, Pythagore donne :</p>
<p><span class="tex">\underset{\text{fixe}}{\overset{\sum_{i}^{}\| x_{i}\|^{2}}{\underbrace{}}} = \underset{\text{variance gardée}}{\overset{\sum_{i}^{}\| Px_{i}\|^{2}}{\underbrace{}}} + \underset{\text{erreur}}{\overset{\sum_{i}^{}\| x_{i} - Px_{i}\|^{2}}{\underbrace{}}}\text{\quad\quad}\blacksquare</span></p>
<p><strong>Auto-encodeur linéaire.</strong> Un réseau x → Ex → DEx, entraîné à recopier son entrée avec k neurones au milieu, trouve le même sous-espace que l’ACP, par Eckart-Young. Avec des activations non linéaires, il peut suivre des surfaces courbes.</p>
<p><strong>ACP à noyau.</strong> On centre la matrice de noyau, K<sub>c</sub> = HKH avec H = I − (1/n)11ᵀ, puis on la diagonalise. Si K<sub>c</sub> a = nλa avec nλ‖a‖² = 1, la coordonnée d’un point sur cet axe est la somme des a<sub>i</sub> k<sub>c</sub>(x<sub>i</sub>, x). On déroule ainsi des formes courbes.</p>
<h3 id="s10-7">10.7 ACP probabiliste</h3>
<p>On suppose z ~ 𝒩(0, I<sub>k</sub>) et x = Wz + μ + bruit de loi 𝒩(0, s²I<sub>d</sub>). Alors :</p>
<p><span class="tex">x \sim \mathcal{N}(\mu,\text{\;}WW^{\top} + s^{2}I)</span></p>
<p>Le maximum de vraisemblance (Tipping et Bishop, 1999) est, à une rotation près :</p>
<p><span class="tex">W = V_{k}\left( \Lambda_{k} - s^{2}I \right)^{1/2},\text{\quad\quad}s^{2} = \frac{1}{d - k}\sum_{i &gt; k}^{}\lambda_{i}</span></p>
<p>Le bruit estimé est la moyenne des variances jetées. L’intérêt : on obtient une vraie densité, donc on peut comparer des modèles, gérer des valeurs manquantes et repérer des anomalies. Le VAE (12.1) est la version non linéaire de ce modèle.</p>
<h3 id="s10-8">10.8 k-means à la main</h3>
<p>Points sur une droite : 1, 2, 9, 10. On cherche deux groupes, avec comme centres de départ 1 et 2.</p>
<ol type="1">
<li><p>Affectation : 1 va au centre 1. Les points 2, 9 et 10 vont au centre 2.</p></li>
<li><p>Nouveaux centres : 1 et (2 + 9 + 10)/3 = 7.</p></li>
<li><p>Affectation : 1 et 2 vont au premier centre, 9 et 10 au second.</p></li>
<li><p>Nouveaux centres : 1,5 et 9,5.</p></li>
<li><p>Plus rien ne bouge. J = 4 × 0,25 = 1.</p></li>
</ol>
<p><strong>k-means++.</strong> On choisit le premier centre au hasard, puis chaque centre suivant avec une probabilité proportionnelle au carré de la distance au centre le plus proche. L’espérance de J est alors au plus 8(ln k + 2) fois l’optimum (Arthur et Vassilvitskii, 2007).</p>
<p><strong>Choisir k.</strong> J baisse toujours quand k augmente, donc on ne peut pas simplement le minimiser. On regarde le coude de la courbe, ou la <strong>silhouette</strong> : pour un point, a est sa distance moyenne à son groupe et b celle au groupe voisin le plus proche.</p>
<p><span class="tex">s = \frac{b - a}{\max(a,b)} \in \lbrack - 1,1\rbrack</span></p>
<p>Proche de 1, le point est bien rangé. Négatif, il est sans doute dans le mauvais groupe.</p>
<p><strong>Limites.</strong> k-means aime les groupes ronds et de tailles voisines. Il échoue sur deux croissants emboîtés. DBSCAN, qui relie les points denses de proche en proche, ou le regroupement spectral (10.4) y arrivent.</p>
<h3 id="s10-9">10.9 EM : dérivation complète de l’étape M</h3>
<p>À responsabilités fixées, on maximise :</p>
<p><span class="tex">\sum_{i,k}^{}\gamma_{ik}\left\lbrack \log\pi_{k} - \frac{1}{2}\log{\det\Sigma_{k}} - \frac{1}{2}\left( x_{i} - \mu_{k} \right)^{\top}\Sigma_{k}^{- 1}(x_{i} - \mu_{k}) \right\rbrack + \text{constante}</span></p>
<ol type="1">
<li><p><strong>En μ<sub>k</sub>.</strong> Le gradient est Σ<sub>k</sub>⁻¹Σ<sub>iγ</sub><sub>ik</sub>(x<sub>i</sub> − μ<sub>k</sub>) = 0, donc μ<sub>k</sub> est la moyenne pondérée.</p></li>
<li><p><strong>En Σ<sub>k</sub>.</strong> On pose Λ = Σ<sub>k</sub>⁻¹. Le gradient en Λ est ½N<sub>kΛ</sub>⁻¹ − ½Σ<sub>iγ</sub><sub>ik</sub>(x<sub>i</sub> − μ<sub>k</sub>)(x<sub>i</sub> − μ<sub>k</sub>)ᵀ = 0. On lit Σ<sub>k</sub>.</p></li>
<li><p><strong>En π.</strong> Sous Σπ<sub>k</sub> = 1, Lagrange donne N<sub>k</sub>/π<sub>k</sub> = constante, donc π<sub>k</sub> = N<sub>k</sub>/n. ∎</p></li>
</ol>
<p><strong>Preuve que la vraisemblance ne baisse jamais.</strong> Soit q<sub>t</sub> l’étape E faite en θ<sub>t</sub> :</p>
<p><span class="tex">\ell(\theta_{t + 1}) \geq \operatorname{ELBO}(q_{t},\theta_{t + 1}) \geq \operatorname{ELBO}(q_{t},\theta_{t}) = \ell(\theta_{t})</span></p>
<p>Première inégalité : KL ≥ 0. Deuxième : étape M. Égalité : après l’étape E, la KL est nulle. ∎</p>
<p><strong>Danger.</strong> Si un groupe se réduit à un seul point, sa variance tend vers 0 et la vraisemblance vers l’infini. On impose une variance minimale ou un <em>a priori</em>.</p>
<h3 id="s10-10">10.10 EM en vingt lignes</h3>
<pre>import numpy as np

rng = np.random.default_rng(1)
x = np.r_[rng.normal(-2, 0.6, 300), rng.normal(1.5, 1.0, 700)]

pi, mu, var = np.array([0.5, 0.5]), np.array([-1.0, 1.0]), np.array([1.0, 1.0])
for it in range(200):
    # Étape E : à quel groupe appartient chaque point ?
    dens = pi * np.exp(-(x[:, None] - mu)**2 / (2 * var)) / np.sqrt(2 * np.pi * var)
    g = dens / dens.sum(axis=1, keepdims=True)
    # Étape M : on refait le portrait de chaque groupe
    N = g.sum(axis=0)
    mu = (g * x[:, None]).sum(axis=0) / N
    var = (g * (x[:, None] - mu)**2).sum(axis=0) / N
    pi = N / len(x)
print(&quot;poids&quot;, pi.round(2), &quot;moyennes&quot;, mu.round(2), &quot;écarts-types&quot;, np.sqrt(var).round(2))</pre>
<p><strong>Résultat obtenu.</strong> Poids 0,30 et 0,70, moyennes −2,09 et 1,45, écarts-types 0,52 et 1,02. Les vraies valeurs étaient 0,3 et 0,7, −2 et 1,5, 0,6 et 1,0. L’algorithme n’a jamais vu à quel groupe appartenait chaque point.</p>
<h3 id="s10-11">10.11 Analyse en composantes indépendantes</h3>
<p><strong>L’image.</strong> Deux personnes parlent en même temps, deux micros enregistrent. Peut-on retrouver chaque voix ?</p>
<p>On suppose x = As, avec des sources s<sub>j</sub> indépendantes et A inconnue. L’ACP décorrèle, mais une rotation reste libre. L’ICA la fixe en cherchant les directions les <strong>moins gaussiennes</strong> : par le théorème central limite, un mélange est souvent plus gaussien que ses sources.</p>
<p><strong>Théorème (Comon, 1994).</strong> Si au plus une source est gaussienne et A est inversible, A est identifiable, à l’ordre et à l’échelle près.</p>
<p><strong>Pourquoi exclure les gaussiennes ?</strong> Un vecteur 𝒩(0, I) garde la même loi après toute rotation. Rien ne permet alors de retrouver les axes.</p>
<h3 id="s10-12">10.12 Factorisation non négative</h3>
<p>On cherche X ≈ WH avec W ≥ 0 et H ≥ 0. Comme on ne peut qu’additionner, les morceaux appris ressemblent à des parties : un nez, des yeux, un thème de texte. Les mises à jour multiplicatives de Lee et Seung gardent les nombres positifs, avec des opérations terme à terme :</p>
<p><span class="tex">H \leftarrow H \odot \frac{W^{\top}X}{W^{\top}WH},\text{\quad\quad}W \leftarrow W \odot \frac{XH^{\top}}{WHH^{\top}}</span></p>
<h3 id="s10-13">10.13 Dessiner en deux dimensions : t-SNE</h3>
<p><strong>L’image.</strong> Tu fais le plan de table d’un mariage. Les amis proches doivent être côte à côte. Pour les autres, peu importe la distance exacte.</p>
<p>On définit une probabilité de voisinage p<sub>ij</sub> dans l’espace d’origine, avec une gaussienne dont la largeur est réglée par la « perplexité ». Sur le dessin, on utilise une loi à queue lourde :</p>
<p><span class="tex">q_{ij} = \frac{\left( 1 + \| y_{i} - y_{j}\|^{2} \right)^{- 1}}{\sum_{k \neq l}^{}\left( 1 + \| y_{k} - y_{l}\|^{2} \right)^{- 1}},\text{\quad\quad}\min_{y}\text{~}\operatorname{KL}(P\text{ }\|\text{ }Q)</span></p>
<p>La queue lourde laisse de la place aux points moyennement éloignés, qui s’entasseraient sinon au centre.</p>
<p><strong>Comment lire le dessin.</strong> Les voisinages sont fiables. La taille des paquets et la distance entre paquets ne le sont pas toujours. On essaie plusieurs perplexités avant de conclure.</p>
<h3 id="s10-14">10.14 Projections aléatoires : le lemme de Johnson-Lindenstrauss</h3>
<p><strong>L’image.</strong> Même une photo prise au hasard garde à peu près les distances, si la photo a assez de dimensions.</p>
<p><strong>Théorème.</strong> Pour n points de ℝᵈ et 0 &lt; e &lt; 1, il existe une application linéaire f vers ℝᵏ, avec k de l’ordre de ln(n)/e², telle que pour tous i, j :</p>
<p><span class="tex">(1 - e)\| x_{i} - x_{j}\|^{2} \leq \| f(x_{i}) - f(x_{j})\|^{2} \leq (1 + e)\| x_{i} - x_{j}\|^{2}</span></p>
<p><em>Preuve.</em> On prend f(x) = Gx/√k, avec G à coefficients 𝒩(0, 1) indépendants. Pour u fixé de norme 1, ‖Gu‖² suit une loi du khi-deux à k degrés. Chernoff donne :</p>
<p><span class="tex">{\mathbb{P}}\left( |\frac{1}{k}\| Gu\|^{2} - 1| &gt; e \right) \leq 2\exp\left( - \frac{k}{4}(e^{2} - e^{3}) \right)</span></p>
<p>On fait l’union sur les n(n − 1)/2 paires. La probabilité d’échec est inférieure à 1 dès que k &gt; 8 ln n/(e² − e³). ∎</p>
<p>La dimension de départ d n’apparaît pas. C’est ce qui permet de chercher vite parmi des millions de vecteurs.</p>
<h3 id="s10-15">10.15 Exercices du chapitre</h3>
<ol type="1">
<li><p>Montre que la moyenne minimise Σ‖x<sub>i</sub> − c‖².</p></li>
<li><p>Après une ACP, quelle est la corrélation entre deux composantes différentes ?</p></li>
<li><p>Donne la valeur propre 0 du laplacien d’un graphe connexe, et son vecteur propre.</p></li>
</ol>
<p><strong>Corrigés.</strong></p>
<ol type="1">
<li><p>Le gradient 2Σ(c − x<sub>i</sub>) s’annule en c = x̄. La fonction est strictement convexe.</p></li>
<li><p>Zéro : (1/n)ZᵀZ = VᵀCV est diagonale.</p></li>
<li><p>L1 = D1 − A1 = 0 : le vecteur constant. Si fᵀLf = 0, alors f prend la même valeur aux deux bouts de chaque arête, donc partout.</p></li>
</ol>
<p><strong>À retenir.</strong> Même sans réponses, les données ont une forme, et les maths savent la trouver.</p>
`;

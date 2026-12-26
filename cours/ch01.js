// 1. Algèbre linéaire : ranger le monde dans des listes
// Texte du cours en HTML. Les formules sont en TeX dans <span class="tex">.
window.COURS = window.COURS || {};
window.COURS[1] = String.raw`
<h3 id="s1-1">1.1 Vecteurs et produit scalaire</h3>
<p><strong>L’image.</strong> Pour décrire un chat à un ordinateur, on lui donne une liste : poids 4, pattes 4, moustaches 24. Cette liste est un vecteur, c’est-à-dire l’adresse du chat sur une carte. Deux chats qui se ressemblent habitent près l’un de l’autre.</p>
<p><strong>Les maths.</strong> Pour x et y dans ℝᵈ :</p>
<p><span class="tex">\langle x,y\rangle = \sum_{i = 1}^{d}x_{i}y_{i} = \| x\|\text{ }\| y\|\cos\alpha,\text{\quad\quad}\| x\| = \sqrt{\langle x,x\rangle}</span></p>
<p>Le cosinus vaut 1 si les flèches pointent dans le même sens, 0 si elles sont perpendiculaires, −1 si elles s’opposent. L’attention des Transformers (chapitre 9) repose sur ce nombre.</p>
<p><strong>Inégalité de Cauchy-Schwarz.</strong> On a toujours |⟨x, y⟩| ≤ ‖x‖ ‖y‖.</p>
<p><em>Preuve.</em> Si y = 0, c’est évident. Sinon, pour tout réel t, la quantité ‖x − ty‖² est positive. On choisit t = ⟨x, y⟩/‖y‖² :</p>
<p><span class="tex">0 \leq \| x - ty\|^{2} = \| x\|^{2} - \frac{\left\langle x,y \right\rangle^{2}}{\| y\|^{2}}\text{\quad} \Longrightarrow \text{\quad}\left\langle x,y \right\rangle^{2} \leq \| x\|^{2}\| y\|^{2}\text{\quad\quad}\blacksquare</span></p>
<p><strong>Autres normes utiles.</strong> ‖x‖₁ = Σ|xᵢ| (la distance en suivant les rues) et ‖x‖∞ = max|xᵢ|.</p>
<h3 id="s1-2">1.2 Matrices</h3>
<p><strong>L’image.</strong> Une matrice est une machine : une flèche entre, une autre flèche sort. Elle peut étirer, tourner, aplatir. Mais elle garde les lignes droites et ne déplace jamais l’origine.</p>
<p><strong>Les maths.</strong> Une matrice A de taille m × d représente une application linéaire de ℝᵈ vers ℝᵐ :</p>
<p><span class="tex">(Ax)_{i} = \sum_{j = 1}^{d}A_{ij}x_{j},\text{\quad\quad}(AB)_{ij} = \sum_{k}^{}A_{ik}B_{kj}</span></p>
<ul>
<li><p><strong>Image</strong> : l’ensemble des sorties possibles. Sa dimension est le <strong>rang</strong> de A.</p></li>
<li><p><strong>Noyau</strong> : les entrées envoyées sur 0, donc l’information perdue.</p></li>
<li><p><strong>Théorème du rang</strong> : rang(A) + dim ker(A) = d. Ce qui entre est soit gardé, soit perdu.</p></li>
<li><p><strong>Trace</strong> : tr(A) = Σ Aᵢᵢ, avec tr(AB) = tr(BA).</p></li>
</ul>
<h3 id="s1-3">1.3 Valeurs propres et théorème spectral</h3>
<p><strong>L’image.</strong> Quand on étire un élastique, certaines flèches changent seulement de longueur, sans tourner. Ce sont les vecteurs propres. Le facteur d’étirement est la valeur propre.</p>
<p><strong>Les maths.</strong> On cherche v ≠ 0 et λ tels que Av = λv.</p>
<p><strong>Théorème spectral.</strong> Toute matrice réelle symétrique A s’écrit A = QΛQᵀ, avec Q orthogonale et Λ diagonale réelle.</p>
<p><em>Preuve, par récurrence sur d.</em> La fonction continue x ↦ xᵀAx atteint son maximum sur la sphère unité, qui est compacte, en un point v. La condition de Lagrange donne 2Av = 2λv, donc v est vecteur propre. L’espace orthogonal à v est stable, car si u ⟂ v :</p>
<p><span class="tex">\langle Au,v\rangle = \langle u,Av\rangle = \lambda\langle u,v\rangle = 0</span></p>
<p>On applique alors l’hypothèse de récurrence à cet espace de dimension d − 1. ■</p>
<p><strong>Matrice semi-définie positive (SDP).</strong> C’est une matrice symétrique avec xᵀAx ≥ 0 pour tout x, donc à valeurs propres positives. Les matrices de covariance et de noyau en sont.</p>
<h3 id="s1-4">1.4 Décomposition en valeurs singulières (SVD)</h3>
<p><strong>L’image.</strong> Toute machine linéaire, même bizarre, fait trois gestes : tourner, étirer selon les axes, tourner encore.</p>
<p><strong>Les maths.</strong> Pour toute matrice A de taille m × d et de rang r :</p>
<p><span class="tex">A = U\Sigma V^{\top} = \sum_{i = 1}^{r}\sigma_{i}\text{ }u_{i}v_{i}^{\top},\text{\quad\quad}\sigma_{1} \geq \ldots \geq \sigma_{r} &gt; 0</span></p>
<p><em>Preuve.</em> AᵀA est SDP. Le théorème spectral fournit une base orthonormée vᵢ avec AᵀAvᵢ = σᵢ²vᵢ. Pour σᵢ &gt; 0, on pose uᵢ = Avᵢ/σᵢ. Ces vecteurs sont orthonormés, car ⟨uᵢ, uⱼ⟩ = vᵢᵀAᵀAvⱼ/(σᵢσⱼ) = δᵢⱼ. On complète les uᵢ en une base. ■</p>
<p><strong>Théorème d’Eckart-Young.</strong> La meilleure approximation de A de rang k s’obtient en gardant les k plus grandes valeurs singulières :</p>
<p><span class="tex">\min_{rang(B) \leq k}\| A - B\|_{F}^{2} = \sum_{i &gt; k}^{}\sigma_{i}^{2},\text{\quad\quad}B^{\star} = \sum_{i \leq k}^{}\sigma_{i}u_{i}v_{i}^{\top}</span></p>
<p>C’est la raison mathématique de la compression d’images, de l’ACP (chapitre 10), et l’inspiration de LoRA (chapitre 14).</p>
<p><strong>Conditionnement.</strong> κ(A) = σ<sub>max</sub>/σ<sub>min</sub>. S’il est grand, une petite erreur en entrée peut devenir énorme en sortie, et l’optimisation ralentit (chapitre 5).</p>
<h3 id="s1-5">1.5 Espaces vectoriels, bases et dimension</h3>
<p><strong>L’image.</strong> Avec du rouge, du jaune et du bleu, un peintre fabrique toutes ses couleurs. Ces trois pots forment une base. S’il ajoute un pot d’orange, il n’obtient rien de nouveau : l’orange était déjà fabricable.</p>
<p><strong>Les maths.</strong> Des vecteurs v₁, …, v<sub>k</sub> sont <strong>libres</strong> si la seule combinaison nulle est la combinaison triviale :</p>
<p><span class="tex">\sum_{i = 1}^{k}c_{i}v_{i} = 0\text{~} \Longrightarrow \text{~}c_{1} = \ldots = c_{k} = 0</span></p>
<p>Ils sont <strong>générateurs</strong> si tout vecteur s’écrit comme leur combinaison. Une <strong>base</strong> est une famille libre et génératrice. Toutes les bases d’un même espace ont le même nombre d’éléments, appelé dimension.</p>
<p><strong>L’écriture dans une base est unique.</strong> Si x = Σa<sub>i</sub> v<sub>i</sub> = Σb<sub>i</sub> v<sub>i</sub>, alors Σ(a<sub>i</sub> − b<sub>i</sub>)v<sub>i</sub> = 0, donc a<sub>i</sub> = b<sub>i</sub> pour tout i. ∎</p>
<p><strong>Exemple.</strong> (1, 0), (0, 1) est une base de ℝ². (1, 1), (1, −1) aussi : (3, 1) = 2·(1, 1) + 1·(1, −1). En revanche (1, 2), (2, 4) n’en est pas une, car le second vecteur est le double du premier.</p>
<p><strong>Pourquoi l’IA s’en sert.</strong> Une couche de réseau change de base : elle réécrit la même donnée avec d’autres « pots de couleur », plus utiles pour la tâche.</p>
<h3 id="s1-6">1.6 Projection orthogonale et Gram-Schmidt</h3>
<p><strong>L’image.</strong> À midi, le soleil est au-dessus de toi. Ton ombre au sol est la projection de ton corps. C’est le point du sol le plus proche de ta tête.</p>
<p><strong>Théorème.</strong> Soit F un sous-espace de ℝᵈ, de base orthonormée u₁, …, u<sub>k</sub>, et U la matrice de colonnes u<sub>i</sub>. Le point de F le plus proche de x est :</p>
<p><span class="tex">P_{F}x = \sum_{i = 1}^{k}\langle x,u_{i}\rangle u_{i} = UU^{\top}x</span></p>
<p><em>Preuve.</em> Posons p = UUᵀx. Pour tout j, ⟨x − p, u<sub>j</sub>⟩ = ⟨x, u<sub>j</sub>⟩ − ⟨x, u<sub>j</sub>⟩ = 0, donc x − p est orthogonal à F. Pour tout y dans F, p − y est dans F, et Pythagore donne :</p>
<p><span class="tex">\| x - y\|^{2} = \| x - p\|^{2} + \| p - y\|^{2} \geq \| x - p\|^{2}</span></p>
<p>L’égalité n’a lieu que si y = p. ∎</p>
<p>Une matrice de projection orthogonale vérifie P² = P (projeter deux fois ne change rien) et Pᵀ = P. Ses valeurs propres valent 0 ou 1.</p>
<p><strong>Si la base n’est pas orthonormée.</strong> Soit X une matrice de colonnes libres. La projection sur l’espace de ses colonnes est :</p>
<p><span class="tex">P = X\left( X^{\top}X \right)^{- 1}X^{\top}</span></p>
<p>C’est exactement la formule cachée dans la régression linéaire (chapitre 7).</p>
<p><strong>Procédé de Gram-Schmidt.</strong> Il transforme une famille libre v₁, …, v<sub>k</sub> en famille orthonormée. À chaque étape, on retire l’ombre sur les directions déjà construites, puis on normalise :</p>
<p><span class="tex">w_{j} = v_{j} - \sum_{i &lt; j}^{}\langle v_{j},u_{i}\rangle u_{i},\text{\quad\quad}u_{j} = \frac{w_{j}}{\| w_{j}\|}</span></p>
<p><strong>Exemple calculé.</strong> v₁ = (3, 4) et v₂ = (1, 2).</p>
<ol type="1">
<li><p>‖v₁‖ = 5, donc u₁ = (0,6 ; 0,8).</p></li>
<li><p>⟨v₂, u₁⟩ = 0,6 + 1,6 = 2,2.</p></li>
<li><p>w₂ = (1, 2) − 2,2·(0,6 ; 0,8) = (−0,32 ; 0,24).</p></li>
<li><p>‖w₂‖ = 0,4, donc u₂ = (−0,8 ; 0,6).</p></li>
<li><p>Vérification : ⟨u₁, u₂⟩ = −0,48 + 0,48 = 0.</p></li>
</ol>
<p>Sous forme matricielle, on obtient la <strong>décomposition QR</strong> : A = QR, avec Q orthogonale et R triangulaire supérieure.</p>
<h3 id="s1-7">1.7 Déterminant et inversibilité</h3>
<p><strong>L’image.</strong> Dessine un carré de surface 1 sur une feuille élastique, puis déforme la feuille. Le déterminant dit combien de fois la surface a grandi. S’il vaut 0, le carré est devenu un trait : on ne peut plus revenir en arrière.</p>
<p><strong>Les maths.</strong> Pour une matrice 2 × 2 de lignes (a, b) et (c, d), le déterminant vaut ad − bc. En général :</p>
<p><span class="tex">\det(AB) = \det A\text{ }\det B,\text{\quad\quad}\det(A^{\top}) = \det A,\text{\quad\quad}\det A = \prod_{i}^{}\lambda_{i},\text{\quad\quad}{tr}A = \sum_{i}^{}\lambda_{i}</span></p>
<p>Pour une matrice carrée A de taille d, les affirmations suivantes sont équivalentes :</p>
<ul>
<li><p>A est inversible.</p></li>
<li><p>det A ≠ 0.</p></li>
<li><p>ker A = {0}.</p></li>
<li><p>rang A = d.</p></li>
<li><p>0 n’est pas valeur propre de A.</p></li>
</ul>
<p>Le déterminant intervient dans la densité gaussienne (3.3) et dans les flots normalisants (12.3), car il mesure comment un volume de probabilité se dilate.</p>
<h3 id="s1-8">1.8 Une diagonalisation et une SVD faites à la main</h3>
<p><strong>Diagonaliser</strong> A, de lignes (2, 1) et (1, 2).</p>
<ol type="1">
<li><p>Polynôme caractéristique : (2 − λ)² − 1 = 0, donc λ = 3 ou λ = 1.</p></li>
<li><p>Pour λ = 3 : (A − 3I)v = 0 donne v₁ = v₂, soit la direction (1, 1)/√2.</p></li>
<li><p>Pour λ = 1 : v₁ = −v₂, soit la direction (1, −1)/√2.</p></li>
<li><p>Vérification : trace = 4 = 3 + 1 et déterminant = 3 = 3 × 1.</p></li>
</ol>
<p>Utilité immédiate : les puissances deviennent faciles, car A¹⁰ = QΛ¹⁰Qᵀ, avec Λ¹⁰ = diag(59 049, 1).</p>
<p><strong>Calculer la SVD</strong> de A, de lignes (3, 0) et (4, 5).</p>
<p><span class="tex">A^{\top}A = \begin{pmatrix}
25 &amp; 20 \\
20 &amp; 25
\end{pmatrix},\text{\quad\quad}\lambda = 45\text{~}\text{ou}\text{~}5,\text{\quad\quad}\sigma_{1} = \sqrt{45} \approx 6,71,\text{\quad}\sigma_{2} = \sqrt{5} \approx 2,24</span></p>
<p><span class="tex">v_{1} = \frac{1}{\sqrt{2}}(1,1),\text{\quad}v_{2} = \frac{1}{\sqrt{2}}(1, - 1),\text{\quad}u_{1} = \frac{Av_{1}}{\sigma_{1}} = \frac{1}{\sqrt{10}}(1,3),\text{\quad}u_{2} = \frac{Av_{2}}{\sigma_{2}} = \frac{1}{\sqrt{10}}(3, - 1)</span></p>
<p>On vérifie que ⟨u₁, u₂⟩ = (3 − 3)/10 = 0. La meilleure approximation de rang 1 garde 45/(45 + 5) = 90 % de l’énergie ‖A‖²<sub>F</sub> = 50.</p>
<p><strong>Combien gagne-t-on en compressant ?</strong> Une image de 1 000 × 1 000 pixels contient un million de nombres. Une SVD tronquée au rang 50 en stocke 50 × (1 000 + 1 000 + 1) = 100 050, soit dix fois moins.</p>
<h3 id="s1-9">1.9 Quotient de Rayleigh et principe min-max</h3>
<p><strong>L’image.</strong> Un ballon de rugby a une direction très longue et une direction très courte. En tournant autour, on mesure toutes les longueurs intermédiaires, jamais plus que la longue ni moins que la courte.</p>
<p><strong>Théorème.</strong> Pour A symétrique, de valeurs propres λ₁ ≥ … ≥ λ<sub>d</sub> :</p>
<p><span class="tex">\lambda_{d} \leq \frac{x^{\top}Ax}{x^{\top}x} \leq \lambda_{1}\text{\quad\quad}(x \neq 0)</span></p>
<p><em>Preuve.</em> On écrit x = Σc<sub>i</sub> q<sub>i</sub> dans la base propre. Le quotient vaut Σλ<sub>i</sub> c<sub>i</sub>² / Σc<sub>i</sub>², c’est-à-dire une moyenne pondérée des λ<sub>i</sub>. ∎</p>
<p><strong>Théorème de Courant-Fischer.</strong></p>
<p><span class="tex">\lambda_{k} = \max_{\dim F = k}\text{~}\min_{x \in F,\text{~}x \neq 0}\frac{x^{\top}Ax}{x^{\top}x}</span></p>
<p><em>Preuve.</em> Avec F = Vect(q₁, …, q<sub>k</sub>), le minimum vaut λ<sub>k</sub>, donc le membre de droite est au moins λ<sub>k</sub>. Réciproquement, soit F de dimension k et G = Vect(q<sub>k</sub>, …, q<sub>d</sub>), de dimension d − k + 1. Comme k + (d − k + 1) &gt; d, il existe x ≠ 0 dans F ∩ G. Sur G, le quotient est au plus λ<sub>k</sub>. ∎</p>
<h3 id="s1-10">1.10 Preuve du théorème d’Eckart-Young</h3>
<p><strong>En norme d’opérateur.</strong> Pour toute B de rang au plus k, ‖A − B‖ ≥ σ<sub>k+1</sub>.</p>
<p><em>Preuve.</em> Le noyau de B est de dimension au moins d − k. L’espace Vect(v₁, …, v<sub>k+1</sub>) est de dimension k + 1. La somme des dimensions dépasse d, donc il existe un vecteur unitaire x dans l’intersection. Alors Bx = 0 et :</p>
<p><span class="tex">\| A - B\|^{2} \geq \|(A - B)x\|^{2} = \| Ax\|^{2} = \sum_{i \leq k + 1}^{}\sigma_{i}^{2}\left\langle x,v_{i} \right\rangle^{2} \geq \sigma_{k + 1}^{2}</span></p>
<p>La SVD tronquée atteint cette borne. ∎</p>
<p><strong>En norme de Frobenius.</strong> On utilise l’inégalité de Weyl pour les valeurs singulières : σ<sub>i+j−1</sub>(M + N) ≤ σ<sub>i</sub>(M) + σ<sub>j</sub>(N). Avec M = A − B, N = B et j = k + 1, on a σ<sub>k+1</sub>(B) = 0, donc σ<sub>i+k</sub>(A) ≤ σ<sub>i</sub>(A − B). On élève au carré et on somme sur i :</p>
<p><span class="tex">\| A - B\|_{F}^{2} = \sum_{i}^{}\sigma_{i}(A - B)^{2} \geq \sum_{i &gt; k}^{}\sigma_{i}(A)^{2}\text{\quad\quad}\blacksquare</span></p>
<h3 id="s1-11">1.11 Pseudo-inverse de Moore-Penrose</h3>
<p><strong>L’image.</strong> Parfois la question n’a pas de réponse exacte, ou elle en a trop. La pseudo-inverse donne la réponse la moins fausse et, s’il en reste plusieurs, la plus petite.</p>
<p>Avec A = Σσ<sub>i</sub> u<sub>i</sub> v<sub>i</sub>ᵀ (sur les σ<sub>i</sub> &gt; 0) :</p>
<p><span class="tex">A^{+} = \sum_{i = 1}^{r}\frac{1}{\sigma_{i}}v_{i}u_{i}^{\top},\text{\quad\quad}x^{\star} = A^{+}b</span></p>
<p>x* minimise ‖Ax − b‖ et, parmi tous les minimiseurs, a la plus petite norme.</p>
<p><em>Preuve.</em> On décompose b dans la base des u<sub>i</sub>. Pour x = Σc<sub>i</sub> v<sub>i</sub>, on a :</p>
<p><span class="tex">\| Ax - b\|^{2} = \sum_{i \leq r}^{}\left( \sigma_{i}c_{i} - \langle b,u_{i}\rangle \right)^{2} + \sum_{i &gt; r}^{}\left\langle b,u_{i} \right\rangle^{2}</span></p>
<p>Le minimum impose c<sub>i</sub> = ⟨b, u<sub>i</sub>⟩/σ<sub>i</sub> pour i ≤ r. Les autres c<sub>i</sub> sont libres, et la norme minimale les met à 0. ∎</p>
<p><strong>Mise en garde numérique.</strong> Diviser par un σ<sub>i</sub> minuscule amplifie le bruit. On coupe donc les σ<sub>i</sub> sous un seuil, ou l’on régularise (ridge, 7.1).</p>
<h3 id="s1-12">1.12 Méthode de la puissance</h3>
<p><strong>L’image.</strong> Mélange un sirop encore et encore : au bout d’un moment, tout tourne dans la même direction.</p>
<p>On part d’un vecteur x₀ et on répète :</p>
<p><span class="tex">x_{t + 1} = \frac{Ax_{t}}{\| Ax_{t}\|}</span></p>
<p><em>Pourquoi cela marche (A symétrique, |λ₁| &gt; |λ₂|).</em> Avec x₀ = Σc<sub>i</sub> q<sub>i</sub> et c₁ ≠ 0 :</p>
<p><span class="tex">A^{t}x_{0} = \lambda_{1}^{t}\left( c_{1}q_{1} + \sum_{i \geq 2}^{}c_{i}\left( \frac{\lambda_{i}}{\lambda_{1}} \right)^{t}q_{i} \right)</span></p>
<p>Les termes de la somme tendent vers 0 à la vitesse |λ₂/λ₁|ᵗ. ∎ C’est le principe de PageRank et des SVD approchées sur de très grandes matrices.</p>
<h3 id="s1-13">1.13 Deux identités très utilisées</h3>
<p><strong>Complément de Schur.</strong> Pour une matrice par blocs symétrique avec C définie positive :</p>
<p><span class="tex">\begin{pmatrix}
A &amp; B \\
B^{\top} &amp; C
\end{pmatrix} \succeq 0 \Longleftrightarrow A - BC^{- 1}B^{\top} \succeq 0</span></p>
<p>C’est lui qui apparaît comme covariance conditionnelle d’une gaussienne (3.3).</p>
<p><strong>Identité de Woodbury.</strong></p>
<p><span class="tex">(A + UCV)^{- 1} = A^{- 1} - A^{- 1}U\left( C^{- 1} + VA^{- 1}U \right)^{- 1}VA^{- 1}</span></p>
<p>Si U a k colonnes avec k petit, on remplace l’inversion d’une matrice d × d par celle d’une matrice k × k. Conséquence directe, valable pour λ &gt; 0 :</p>
<p><span class="tex">\left( X^{\top}X + \lambda I_{d} \right)^{- 1}X^{\top} = X^{\top}\left( XX^{\top} + \lambda I_{n} \right)^{- 1}</span></p>
<p><em>Preuve.</em> Xᵀ(XXᵀ + λI) = (XᵀX + λI)Xᵀ. On multiplie à gauche et à droite par les inverses. ∎ On choisit ainsi la plus petite des deux tailles, d ou n. C’est la clé du passage aux noyaux.</p>
<h3 id="s1-14">1.14 Tenseurs et produits par lots</h3>
<p>Un <strong>tenseur</strong> est un tableau à plusieurs indices. Une photo couleur en a trois : hauteur, largeur, couleur. Un lot de 32 photos de 224 × 224 pixels est un tenseur 32 × 3 × 224 × 224, soit 4 816 896 nombres.</p>
<p>La notation d’Einstein sous-entend la somme sur les indices répétés. Ainsi np.einsum('bij,bjk-&gt;bik', A, B) multiplie des matrices lot par lot :</p>
<p><span class="tex">C_{bik} = \sum_{j}^{}A_{bij}B_{bjk}</span></p>
<p><strong>Coûts à connaître.</strong> Produit matrice-vecteur m × d : m·d multiplications. Produit de matrices m × d par d × p : m·d·p. L’ordre des parenthèses compte : pour un vecteur x, A(Bx) est bien moins cher que (AB)x.</p>
<h3 id="s1-15">1.15 Exercices du chapitre</h3>
<ol type="1">
<li><p>Montre que ‖x + y‖ ≤ ‖x‖ + ‖y‖.</p></li>
<li><p>Montre que AᵀA et A ont le même noyau.</p></li>
<li><p>Une matrice SDP peut-elle avoir un coefficient diagonal négatif ?</p></li>
<li><p>Projette (1, 2, 3) sur le plan engendré par (1, 0, 0) et (0, 1, 1).</p></li>
</ol>
<p><strong>Corrigés.</strong></p>
<ol type="1">
<li><p>‖x + y‖² = ‖x‖² + 2⟨x, y⟩ + ‖y‖² ≤ (‖x‖ + ‖y‖)² par Cauchy-Schwarz.</p></li>
<li><p>Si Ax = 0, alors AᵀAx = 0. Si AᵀAx = 0, alors ‖Ax‖² = xᵀAᵀAx = 0, donc Ax = 0.</p></li>
<li><p>Non : A<sub>ii</sub> = e<sub>i</sub>ᵀAe<sub>i</sub> ≥ 0.</p></li>
<li><p>La base orthonormée est (1, 0, 0) et (0, 1, 1)/√2. La projection vaut (1, 0, 0) + (5/√2)·(0, 1, 1)/√2 = (1 ; 2,5 ; 2,5).</p></li>
</ol>
<p><strong>À retenir.</strong> Une donnée est un vecteur, une couche de réseau est une matrice, et la SVD dit quelles directions comptent.</p>
`;

// 9. Architectures : donner au réseau la bonne forme
// Texte du cours en HTML. Les formules sont en TeX dans <span class="tex">.
window.COURS = window.COURS || {};
window.COURS[9] = String.raw`
<h3 id="s9-1">9.1 Convolution</h3>
<p><strong>L’image.</strong> Tu cherches Charlie dans un grand dessin en déplaçant une petite loupe. C’est la même loupe partout : pas besoin de réapprendre à reconnaître Charlie dans chaque coin.</p>
<p><strong>Les maths.</strong> Pour une image x et un filtre w de taille k × k (les bibliothèques calculent cette corrélation croisée) :</p>
<p><span class="tex">(x \star w)_{i,j} = \sum_{a = 0}^{k - 1}{\sum_{b = 0}^{k - 1}w_{a,b}}\text{ }x_{i + a,j + b}</span></p>
<p><strong>Équivariance.</strong> Si T décale l’image, alors (Tx) ⋆ w = T(x ⋆ w) : décaler l’entrée décale la sortie (hors effets de bord).</p>
<p><em>Preuve.</em> On note (Tx)(i, j) = x(i − u, j − v). Alors :</p>
<p><span class="tex">\left( (Tx) \star w \right)_{i,j} = \sum_{a,b}^{}w_{a,b}\text{ }x_{i - u + a,\text{ }j - v + b} = (x \star w)_{i - u,\text{ }j - v}\text{\quad\quad}\blacksquare</span></p>
<p><strong>Taille de sortie</strong> pour une entrée n, un bord p et un pas s : ⌊(n + 2p − k)/s⌋ + 1.</p>
<p><strong>Économie.</strong> Une couche dense entre deux images 224 × 224 à un canal demande environ 2,5 milliards de poids. Un filtre 3 × 3 en demande 9.</p>
<h3 id="s9-2">9.2 Réseaux récurrents et LSTM</h3>
<p><strong>L’image.</strong> Lire une phrase mot à mot en gardant un petit carnet de notes.</p>
<p><strong>Les maths.</strong> h<sub>t</sub> = tanh(W h<sub>t−1</sub> + U x<sub>t</sub> + b). Le gradient sur T pas contient un produit de T jacobiennes, et il s’éteint ou explose. Le LSTM ajoute une mémoire c<sub>t</sub> avec des portes entre 0 et 1 :</p>
<p><span class="tex">\begin{aligned}
f_{t},i_{t},o_{t} &amp; = s\left( W_{\bullet}\lbrack h_{t - 1},x_{t}\rbrack + b_{\bullet} \right) \\[3mm] 
c_{t} &amp; = f_{t} \odot c_{t - 1} + i_{t} \odot \tanh(W_{c}\lbrack h_{t - 1},x_{t}\rbrack + b_{c}) \\[3mm] 
h_{t} &amp; = o_{t} \odot \tanh(c_{t})
\end{aligned}</span></p>
<p>Si la porte d’oubli f<sub>t</sub> vaut presque 1, la mémoire traverse le temps presque intacte.</p>
<h3 id="s9-3">9.3 Attention</h3>
<p><strong>L’image.</strong> Dans une bibliothèque, tu arrives avec une question (<em>query</em>). Chaque livre porte une étiquette (<em>key</em>) et un contenu (<em>value</em>). Tu compares ta question aux étiquettes, puis tu mélanges les contenus, surtout ceux des livres qui correspondent.</p>
<p><strong>Les maths.</strong> Les n mots sont les lignes de X (taille n × d). On pose Q = XW<sub>Q</sub>, K = XW<sub>K</sub>, V = XW<sub>V</sub> :</p>
<p><span class="tex">\operatorname{Attention}(Q,K,V) = \operatorname{softmax}\left( \frac{QK^{\top}}{\sqrt{d_{k}}} \right)V</span></p>
<p>Le softmax s’applique à chaque ligne : chaque mot répartit 100 % de son attention entre les mots.</p>
<p><strong>Pourquoi diviser par √d<sub>k</sub> ?</strong> Si les composantes de q et k sont indépendantes, centrées et de variance 1 :</p>
<p><span class="tex">\operatorname{Var}(\langle q,k\rangle) = \sum_{i = 1}^{d_{k}}{Var}(q_{i}k_{i}) = d_{k}</span></p>
<p>Sans division, les scores grandissent comme √d<sub>k</sub>. Le softmax devient alors presque « tout ou rien », et sa dérivée p<sub>k</sub>(δ<sub>kj</sub> − p<sub>j</sub>) s’approche de 0. La division ramène la variance à 1. ∎</p>
<p><strong>Exemple à la main.</strong> Un mot a les scores (2, 1, 0) après division. Le softmax donne environ (0,665 ; 0,245 ; 0,090). Sa nouvelle représentation est 0,665v₁ + 0,245v₂ + 0,090v₃.</p>
<p><strong>Têtes multiples.</strong> On fait h attentions en parallèle et on recolle : MH(X) = [tête₁, …, tête<sub>h</sub>]W<sub>O</sub>. Une tête peut suivre la grammaire, une autre les pronoms.</p>
<p><strong>Masque causal.</strong> Pour prédire le mot suivant, on interdit de regarder le futur : on met −∞ aux scores (i, j) avec j &gt; i, donc leur poids devient 0.</p>
<p><strong>Coût.</strong> O(n²d) en temps et O(n²) en mémoire pour les scores, d’où la difficulté des très longs textes.</p>
<h3 id="s9-4">9.4 Encodage de position</h3>
<p><strong>Le problème.</strong> Sans masque ni position, l’attention ne voit pas l’ordre. Pour toute permutation Π des lignes, Att(ΠX) = Π Att(X). « Le chien mord l’homme » et « l’homme mord le chien » seraient un même sac de mots.</p>
<p><strong>Sinusoïdes (Transformer d’origine) :</strong></p>
<p><span class="tex">PE_{(t,2i)} = \sin\left( t/10000^{2i/d} \right),\text{\quad\quad}PE_{(t,2i + 1)} = \cos\left( t/10000^{2i/d} \right)</span></p>
<p><strong>RoPE.</strong> On tourne chaque paire de composantes de q et k d’un angle tω proportionnel à la position t. Comme une rotation vérifie R(t)ᵀR(u) = R(u − t) :</p>
<p><span class="tex">\langle R(t)q,R(u)k\rangle = \langle q,R(u - t)k\rangle</span></p>
<p>Le score ne dépend que de la distance entre les mots, pas de leur place absolue. ∎</p>
<h3 id="s9-5">9.5 Le bloc Transformer</h3>
<p><span class="tex">\begin{aligned}
X^{\prime} &amp; = X + \operatorname{MH}(\operatorname{LN}(X)) \\[3mm] 
X^{\prime\prime} &amp; = X^{\prime} + \operatorname{MLP}(\operatorname{LN}(X^{\prime})),\text{\quad\quad}\operatorname{MLP}(u) = \sigma(uW_{1} + b_{1})W_{2} + b_{2}
\end{aligned}</span></p>
<p><img src="img/transformer.png" alt="Schéma" loading="lazy"></p>
<p>Bloc Transformer · 2 étapes, 2 raccourcis</p>
<p>L’attention fait <strong>parler les mots entre eux</strong>. Le MLP fait <strong>réfléchir chaque mot tout seul</strong>. On empile ces blocs des dizaines de fois.</p>
<h3 id="s9-6">9.6 Réseaux de graphes</h3>
<p><strong>L’image.</strong> Chaque personne demande à ses amis ce qu’ils pensent, puis met à jour son avis. Après k tours, elle a entendu les amis à distance k.</p>
<p><span class="tex">H^{(\ell + 1)} = \sigma\left( {\tilde{D}}^{- 1/2}\tilde{A}{\tilde{D}}^{- 1/2}H^{(\ell)}W^{(\ell)} \right),\text{\quad\quad}\tilde{A} = A + I</span></p>
<p>A est la matrice d’adjacence et D̃ la matrice diagonale des degrés de Ã.</p>
<p><strong>L’idée qui unit tout.</strong> Chaque architecture encode une symétrie : translation pour la convolution, permutation pour les graphes et l’attention.</p>
<h3 id="s9-7">9.7 Une convolution à la main</h3>
<p>Signal x = (0, 0, 1, 1, 1, 0) et filtre w = (−1, 1).</p>
<p>On fait glisser : (0·(−1) + 0·1, 0·(−1) + 1·1, 1·(−1) + 1·1, 0, 1·(−1) + 0·1) = (0, 1, 0, 0, −1).</p>
<p>Le filtre répond +1 là où le signal monte et −1 là où il descend. C’est un <strong>détecteur de bord</strong>. Personne ne programme ces filtres : le réseau les découvre par descente de gradient.</p>
<p><strong>Convolution et matrice.</strong> Une convolution est une couche dense dont la matrice a des poids partagés le long des diagonales (matrice de Toeplitz). Pour l’exemple ci-dessus, chaque ligne contient (−1, 1), décalé d’un cran.</p>
<p><strong>Canaux.</strong> Avec C<sub>in</sub> canaux d’entrée et C<sub>out</sub> de sortie, un filtre k × k a :</p>
<p><span class="tex">C_{\text{out}}\text{ }(C_{\text{in}}\text{ }k^{2} + 1)\text{~}\text{paramètres}</span></p>
<p>Une couche 3 × 3 de 64 vers 128 canaux en a 128 × (576 + 1) = 73 856, quelle que soit la taille de l’image.</p>
<h3 id="s9-8">9.8 Champ réceptif et sous-échantillonnage</h3>
<p><strong>L’image.</strong> Le premier étage regarde par le trou d’une serrure. L’étage du dessus regarde plusieurs serrures à la fois, donc il voit plus large.</p>
<p>Avec K couches de filtres k × k et un pas de 1, un neurone voit K(k − 1) + 1 pixels de côté. Dix couches 3 × 3 ne voient que 21 pixels.</p>
<p>Pour voir plus large, on réduit l’image. En général, avec des pas s<sub>j</sub> :</p>
<p><span class="tex">r_{\ell} = r_{\ell - 1} + (k_{\ell} - 1)\prod_{j &lt; \ell}^{}s_{j},\text{\quad\quad}r_{0} = 1</span></p>
<p><strong>Agrégation (<em>pooling</em>).</strong> Prendre le maximum sur des carrés 2 × 2 rend la réponse peu sensible à un petit décalage. La convolution est équivariante, l’agrégation globale est <strong>invariante</strong> : peu importe où est le chat.</p>
<p><strong>Deux filtres 3 × 3 valent mieux qu’un 5 × 5.</strong> Même champ réceptif, 18 poids au lieu de 25, et une non-linéarité de plus.</p>
<h3 id="s9-9">9.9 Symétries et groupes</h3>
<p><strong>Les maths.</strong> Un groupe G agit sur les entrées et les sorties. Une fonction F est :</p>
<ul>
<li><p><strong>équivariante</strong> si F(g·x) = g·F(x) pour tout g.</p></li>
<li><p><strong>invariante</strong> si F(g·x) = F(x).</p></li>
</ul>
<p><strong>Théorème.</strong> Une application linéaire sur les signaux périodiques est équivariante par translation si et seulement si c’est une convolution.</p>
<p><em>Preuve.</em> Soit e₀ l’impulsion en 0 et T<sub>j</sub> la translation de j. Tout signal s’écrit x = Σx<sub>j</sub> T<sub>j</sub> e₀. Par linéarité et équivariance :</p>
<p><span class="tex">F(x) = \sum_{j}^{}x_{j}\text{ }T_{j}F(e_{0}),\text{\quad\quad}F(x)_{i} = \sum_{j}^{}x_{j}\text{ }w_{i - j}\text{\quad}\text{avec }w = F(e_{0})</span></p>
<p>C’est la formule d’une convolution. La réciproque est le 9.1. ∎</p>
<p>La convolution n’est donc pas une astuce : c’est la <strong>seule</strong> réponse linéaire possible à la demande « traite tous les endroits pareil ».</p>
<p><strong>Ensembles.</strong> Toute fonction continue et invariante par permutation de n nombres dans un compact s’écrit ρ(Σφ(x<sub>i</sub>)), avec φ à valeurs dans une dimension suffisante (Deep Sets). On traite chacun, on additionne, puis on conclut.</p>
<h3 id="s9-10">9.10 Rétropropagation à travers le temps</h3>
<p>Pour h<sub>t</sub> = tanh(z<sub>t</sub>), avec z<sub>t</sub> = Wh<sub>t−1</sub> + Ux<sub>t</sub> + b, et une perte finale L(h<sub>T</sub>) :</p>
<p><span class="tex">\frac{\partial L}{\partial h_{t}} = \left( \prod_{s = t + 1}^{T}W^{\top}{diag}\left( 1 - \tanh^{2}(z_{s}) \right) \right)\frac{\partial L}{\partial h_{T}},\text{\quad\quad}\frac{\partial L}{\partial W} = \sum_{t}^{}\delta_{t}h_{t - 1}^{\top}</span></p>
<p>Le produit est ordonné de s = t + 1 à gauche jusqu’à s = T à droite. Sa norme est au plus ‖W‖<sup>T−t</sup>.</p>
<ul>
<li><p>Si ‖W‖ &lt; 1, le gradient s’éteint : le réseau oublie le début de la phrase.</p></li>
<li><p>Si W a une valeur propre de module supérieur à 1, il peut exploser : on écrête.</p></li>
</ul>
<p><strong>Exemple.</strong> 0,9¹⁰⁰ ≈ 2,7 × 10⁻⁵ et 1,1¹⁰⁰ ≈ 13 781. Un écart infime sur ‖W‖ change tout.</p>
<p><strong>Modèles à espace d’états.</strong> On rend la récurrence linéaire, h<sub>t</sub> = Ah<sub>t−1</sub> + Bx<sub>t</sub> et y<sub>t</sub> = Ch<sub>t</sub>. Alors y est une convolution de x par le noyau CAʲB, calculable en parallèle. En choisissant bien A, on garde une mémoire longue avec un coût linéaire en la longueur.</p>
<h3 id="s9-11">9.11 Une attention entièrement à la main</h3>
<p>Trois mots, d<sub>k</sub> = 2, sans masque. On prend Q = K = V, de lignes q₁ = (1, 0), q₂ = (0, 1), q₃ = (1, 1).</p>
<p><strong>Étape 1, les scores QKᵀ :</strong> ligne 1 = (1, 0, 1), ligne 2 = (0, 1, 1), ligne 3 = (1, 1, 2).</p>
<p><strong>Étape 2, on divise par √2 ≈ 1,414 :</strong> la ligne 1 devient (0,707 ; 0 ; 0,707).</p>
<p><strong>Étape 3, softmax de la ligne 1.</strong> Les exponentielles sont (2,028 ; 1 ; 2,028), de somme 5,056. Les poids sont (0,401 ; 0,198 ; 0,401).</p>
<p><strong>Étape 4, mélange des valeurs :</strong> 0,401·(1, 0) + 0,198·(0, 1) + 0,401·(1, 1) = (0,802 ; 0,599).</p>
<p>Le mot 1 était (1, 0). Il a absorbé un peu du mot 3, qui lui ressemble : il est devenu (0,80 ; 0,60). C’est ainsi que « avocat » prend un sens différent près de « tribunal » et près de « salade ».</p>
<h3 id="s9-12">9.12 L’attention comme moyenne pondérée</h3>
<p>L’estimateur de Nadaraya-Watson (1964) prédit y en un point q par une moyenne pondérée des voisins :</p>
<p><span class="tex">\hat{y}(q) = \sum_{i}^{}\frac{\kappa(q,k_{i})}{\sum_{j}^{}\kappa(q,k_{j})}\text{ }v_{i}</span></p>
<p>Avec κ(q, k) = e<sup>⟨q,k⟩/√d</sup>, c’est exactement l’attention. La nouveauté du Transformer est que q, k et v sont <strong>appris</strong>.</p>
<p><strong>Attention croisée.</strong> Q vient d’une phrase, K et V d’une autre. Le traducteur regarde ainsi la phrase d’origine. Un générateur d’images regarde de même le texte de la consigne.</p>
<p><strong>Attention linéaire.</strong> Si l’on remplace e<sup>⟨q,k⟩</sup> par ⟨φ(q), φ(k)⟩, on peut changer l’ordre des calculs :</p>
<p><span class="tex">\sum_{i}^{}\langle\varphi(q),\varphi(k_{i})\rangle v_{i}^{\top} = \varphi(q)^{\top}\left( \sum_{i}^{}\varphi(k_{i})v_{i}^{\top} \right)</span></p>
<p>La parenthèse ne dépend pas de q : le coût devient linéaire en n. Le prix est une attention moins précise.</p>
<h3 id="s9-13">9.13 Pourquoi les Transformers ont besoin de tout</h3>
<p><strong>L’attention seule s’aplatit.</strong> Sans raccourcis ni MLP, empiler des couches d’attention fait converger les représentations vers une matrice de rang 1, à vitesse doublement exponentielle dans la profondeur (Dong et al., 2021). Tous les mots finissent par se ressembler. Les raccourcis et le MLP l’empêchent.</p>
<p><strong>Normalisation avant ou après ?</strong> Le Transformer d’origine normalisait après l’addition. La plupart des grands modèles normalisent avant : le raccourci reste une voie libre du premier au dernier étage, et l’entraînement est plus stable.</p>
<p><strong>Compter un modèle de type GPT.</strong> Avec D blocs de largeur d, un MLP de largeur 4d et un vocabulaire de V tokens :</p>
<p><span class="tex">N \approx 12\text{ }D\text{ }d^{2} + V\text{ }d</span></p>
<p>Pour d = 768, D = 12 et V = 50 257 : 12 × 12 × 589 824 ≈ 84,9 millions, plus 38,6 millions de plongements, soit environ 124 millions avec les positions et les biais. C’est la taille du plus petit GPT-2.</p>
<h3 id="s9-14">9.14 Transformers pour les images</h3>
<p>On découpe une image 224 × 224 en carrés de 16 × 16. On obtient 14 × 14 = 196 « mots » de 16 × 16 × 3 = 768 nombres. On ajoute une position et on applique un Transformer.</p>
<p><strong>Compromis.</strong> Le Transformer ne sait pas d’avance que deux pixels voisins sont liés. Avec peu de données, la convolution gagne souvent. Avec énormément de données, ou une forte augmentation, le Transformer rattrape ce savoir.</p>
<h3 id="s9-15">9.15 Réseaux de graphes : ce qu’ils peuvent voir</h3>
<p>Forme générale d’une couche à passage de messages, où v est un sommet et N(v) ses voisins :</p>
<p><span class="tex">h_{v}^{(\ell + 1)} = U\left( h_{v}^{(\ell)},\text{~}\sum_{u \in N(v)}^{}M\left( h_{v}^{(\ell)},h_{u}^{(\ell)} \right) \right)</span></p>
<p><strong>Théorème (Xu et al., Morris et al., 2019).</strong> Partant de sommets identiques, un tel réseau ne distingue jamais deux graphes que le test de Weisfeiler-Leman ne distingue pas.</p>
<p><strong>Exemple.</strong> Un hexagone et deux triangles séparés. Dans les deux cas, chaque sommet a deux voisins, qui ont deux voisins, et ainsi de suite. Le réseau donne la même réponse aux deux. Pour les séparer, il faut ajouter de l’information, par exemple une position dans le graphe.</p>
<p><strong>Lissage excessif.</strong> Après trop de couches, tous les sommets d’une composante se ressemblent. C’est la chaîne de Markov du 3.17 qui converge vers son équilibre.</p>
<h3 id="s9-16">9.16 Exercices du chapitre</h3>
<ol type="1">
<li><p>Entrée 32 × 32, filtre 5 × 5, bord 2, pas 2 : quelle taille de sortie ?</p></li>
<li><p>Montre que Att(ΠX) = Π·Att(X) pour une permutation Π, sans masque ni position.</p></li>
<li><p>Deux scores égaux avant softmax donnent-ils toujours des poids égaux ?</p></li>
<li><p>Montre qu’ajouter une même constante à toute une ligne de scores ne change rien.</p></li>
</ol>
<p><strong>Corrigés.</strong></p>
<ol type="1">
<li><p>⌊(32 + 4 − 5)/2⌋ + 1 = 15 + 1 = 16.</p></li>
<li><p>Les scores deviennent ΠQKᵀΠᵀ. Le softmax par ligne commute avec les permutations : softmax(ΠSΠᵀ) = Π·softmax(S)·Πᵀ. On multiplie par ΠV, et ΠᵀΠ = I.</p></li>
<li><p>Oui, dans une même ligne.</p></li>
<li><p>Le facteur eᶜ se simplifie entre numérateur et dénominateur.</p></li>
</ol>
<p><strong>À retenir.</strong> Une bonne architecture évite au réseau d’apprendre ce qu’on savait déjà.</p>
`;

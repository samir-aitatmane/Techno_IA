// 14. Grands modèles de langage : deviner le mot suivant, très bien
// Texte du cours en HTML. Les formules sont en TeX dans <span class="tex">.
window.COURS = window.COURS || {};
window.COURS[14] = String.raw`
<h3 id="s14-1">14.1 Le principe</h3>
<p><strong>L’image.</strong> « Il était une… » : tu as déjà dit « fois » dans ta tête. Un LLM joue à ce jeu des milliards de fois. Pour bien deviner, il finit par apprendre la grammaire, des faits et des raisonnements.</p>
<p><strong>Les maths.</strong> Le texte est découpé en <em>tokens</em> (morceaux de mots) w₁, …, w<sub>T</sub>. La règle de la chaîne des probabilités est exacte :</p>
<p><span class="tex">p_{\theta}(w_{1},\ldots,w_{T}) = \prod_{t = 1}^{T}p_{\theta}(w_{t} \mid w_{&lt; t}),\text{\quad\quad}L(\theta) = - \frac{1}{T}\sum_{t = 1}^{T}{\log p_{\theta}}(w_{t} \mid w_{&lt; t})</span></p>
<p>La <strong>perplexité</strong> est exp(L). Une perplexité de 8 veut dire : le modèle hésite comme s’il choisissait entre 8 mots équiprobables.</p>
<p><strong>Plongements.</strong> Chaque token devient un vecteur, ligne d’une matrice E. Des mots employés dans les mêmes contextes ont des vecteurs proches.</p>
<p><strong>Découpage BPE.</strong> On part des caractères ou des octets, puis on fusionne de façon répétée la paire voisine la plus fréquente.</p>
<h3 id="s14-2">14.2 Choisir le mot : température et échantillonnage</h3>
<p><strong>L’image.</strong> Température basse : l’élève prudent donne toujours la réponse la plus sûre. Température haute : l’élève rêveur tente des choses.</p>
<p><span class="tex">p_{k} = \frac{\exp(z_{k}/\tau)}{\sum_{j}^{}\exp(z_{j}/\tau)}</span></p>
<p>Si τ → 0, on prend toujours le maximum. Si τ → ∞, on tire uniformément. Le <em>top-p</em> ne garde que le plus petit ensemble de mots dont la probabilité cumulée atteint p.</p>
<h3 id="s14-3">14.3 Lois d’échelle</h3>
<p><strong>L’image.</strong> Plus gros cerveau, plus de livres, plus de temps d’étude : les notes montent, de façon régulière mais de plus en plus lente.</p>
<p>Empiriquement, pour N paramètres et D tokens (forme de Hoffmann et al., 2022, dite « Chinchilla ») :</p>
<p><span class="tex">L(N,D) \approx E + \frac{A}{N^{a}} + \frac{B}{D^{b}},\text{\quad\quad}C \approx 6ND\text{~}\text{opérations}</span></p>
<p>E est l’erreur incompressible, due à l’entropie du langage. À budget C fixé, on remplace D par C/(6N) et on dérive en N. L’optimum équilibre les deux termes : aA/Nᵃ = bB/Dᵇ. Les auteurs ont mesuré a et b proches l’un de l’autre, d’où une règle d’environ 20 tokens par paramètre. Ce sont des ajustements expérimentaux, pas des théorèmes.</p>
<h3 id="s14-4">14.4 LoRA : adapter sans tout réapprendre</h3>
<p><strong>L’image.</strong> Plutôt que de réécrire l’encyclopédie, on colle quelques post-it.</p>
<p>On fige W (taille m × d) et on apprend une correction de petit rang r :</p>
<p><span class="tex">W^{\prime} = W + \frac{\alpha}{r}BA,\text{\quad\quad}B \in {\mathbb{R}}^{m \times r},\text{~}A \in {\mathbb{R}}^{r \times d},\text{\quad\quad}B_{\text{init}} = 0</span></p>
<p>On passe de m·d à r(m + d) paramètres. L’initialisation B = 0 garantit qu’on part exactement du modèle d’origine.</p>
<h3 id="s14-5">14.5 RLHF : apprendre les préférences humaines</h3>
<p><strong>L’image.</strong> On montre deux réponses à un humain, il désigne la meilleure. La machine apprend un « goûteur » qui imite l’humain, puis cuisine pour plaire au goûteur.</p>
<p><strong>Modèle de récompense (Bradley-Terry).</strong> Avec s la sigmoïde, y₊ préférée à y₋ :</p>
<p><span class="tex">{\mathbb{P}}(y_{+} \succ y_{-} \mid x) = s\left( r(x,y_{+}) - r(x,y_{-}) \right),\text{\quad\quad}L = - \log s\left( r(x,y_{+}) - r(x,y_{-}) \right)</span></p>
<p><strong>Optimisation.</strong> On maximise la récompense sans trop s’éloigner du modèle de référence, sinon la machine triche avec le goûteur :</p>
<p><span class="tex">\max_{\pi}\text{~}{\mathbb{E}}_{y \sim \pi( \cdot |x)}\lbrack r(x,y)\rbrack - \beta\text{ }\operatorname{KL}\left( \pi( \cdot \mid x)\text{ }\|\text{ }\pi_{ref}( \cdot \mid x) \right)</span></p>
<p><strong>Théorème.</strong> La solution est :</p>
<p><span class="tex">\pi^{\star}(y \mid x) = \frac{1}{Z(x)}\text{ }\pi_{ref}(y \mid x)\text{ }e^{r(x,y)/\beta}</span></p>
<p><em>Preuve.</em> On remplace r par β log(π*/π<sub>ref</sub>) + β log Z dans l’objectif. Il vaut β log Z(x) − β KL(π‖π*). Par Gibbs, le maximum est atteint en π = π*. ∎</p>
<h3 id="s14-6">14.6 DPO : la même chose sans goûteur</h3>
<p>On inverse la formule : r(x, y) = β log(π*(y|x)/π<sub>ref</sub>(y|x)) + β log Z(x). Dans Bradley-Terry, seule la différence de deux récompenses compte, donc <strong>Z(x) s’annule</strong>. Il reste une simple classification :</p>
<p><span class="tex">L_{DPO}(\theta) = - {\mathbb{E}}\left\lbrack \log s\left( \beta\log\frac{\pi_{\theta}(y_{+} \mid x)}{\pi_{ref}(y_{+} \mid x)} - \beta\log\frac{\pi_{\theta}(y_{-} \mid x)}{\pi_{ref}(y_{-} \mid x)} \right) \right\rbrack</span></p>
<h3 id="s14-7">14.7 Rendre le modèle rapide</h3>
<ul>
<li><p><strong>Cache clé-valeur</strong> : on garde les K et V des mots déjà lus. Produire un nouveau mot coûte alors O(n) en attention au lieu de O(n²).</p></li>
<li><p><strong>Quantification</strong> : on arrondit les poids sur b bits, ŵ = Δ·arrondi(w/Δ). L’erreur est au plus Δ/2 hors saturation, avec une variance d’environ Δ²/12.</p></li>
<li><p><strong>Mélange d’experts</strong> : la sortie est Σ<sub>k</sub> g<sub>k</sub>(x)E<sub>k</sub>(x), où l’aiguilleur g n’active que quelques experts. Beaucoup de paramètres, peu de calcul par mot.</p></li>
<li><p><strong>Distillation</strong> : un petit élève imite un grand professeur en minimisant KL(p<sub>prof</sub>‖p_élève).</p></li>
</ul>
<h3 id="s14-8">14.8 Recherche de documents (RAG)</h3>
<p><strong>L’image.</strong> Un examen à livre ouvert.</p>
<p>On encode la question en u et chaque passage en vᵢ. On prend les passages de plus grand cos(u, vᵢ) et on les ajoute au texte d’entrée. Le modèle s’appuie alors sur une source au lieu de sa seule mémoire.</p>
<h3 id="s14-9">14.9 Ce que la perte ne garantit pas</h3>
<p>La perte récompense le texte <strong>probable</strong>, pas le texte <strong>vrai</strong>. Un modèle peut donc affirmer une chose fausse avec assurance : c’est une hallucination. On évalue aussi la <strong>calibration</strong> : parmi les réponses données à 80 % de confiance, 80 % doivent être justes.</p>
<p><span class="tex">\operatorname{ECE} = \sum_{m}^{}\frac{|B_{m}|}{n}\text{ }|exactitude(B_{m}) - confiance(B_{m})|</span></p>
<p>Les B<sub>m</sub> regroupent les prédictions par niveau de confiance.</p>
<h3 id="s14-10">14.10 Des mots aux vecteurs</h3>
<p><strong>L’image.</strong> « Dis-moi qui sont tes voisins, je te dirai qui tu es. » On devine le sens d’un mot inconnu par les mots autour.</p>
<p><strong>Skip-gram avec exemples négatifs (Mikolov et al., 2013).</strong> Pour un mot w et un vrai voisin c, avec k faux voisins c′ tirés au hasard :</p>
<p><span class="tex">L = - \log s(\langle u_{w},v_{c}\rangle) - \sum_{i = 1}^{k}{\log s}( - \langle u_{w},v_{c_{i}^{\prime}}\rangle)</span></p>
<p><strong>Ce que cela calcule (Levy et Goldberg, 2014).</strong> À l’optimum, si la dimension est assez grande :</p>
<p><span class="tex">\langle u_{w},v_{c}\rangle = \log\frac{p(w,c)}{p(w)p(c)} - \log k</span></p>
<p>C’est l’information mutuelle ponctuelle, décalée. Les vecteurs de mots factorisent donc une matrice de co-occurrences : on retrouve l’esprit de la SVD (1.4).</p>
<p><strong>Arithmétique du sens.</strong> roi − homme + femme ≈ reine, car les différences de vecteurs encodent des rapports de probabilités.</p>
<p>Dans un LLM, le vecteur de départ est fixe par token, puis chaque couche le modifie selon le contexte.</p>
<h3 id="s14-11">14.11 Le découpage BPE à la main</h3>
<p>Corpus : « bas » 5 fois, « base » 3 fois, « bat » 2 fois. On part des lettres.</p>
<ol type="1">
<li><p>Paires : (b, a) apparaît 10 fois, (a, s) 8 fois, (s, e) 3 fois, (a, t) 2 fois. On fusionne « ba ».</p></li>
<li><p>Paires : (ba, s) 8 fois, (s, e) 3 fois, (ba, t) 2 fois. On fusionne « bas ».</p></li>
<li><p>Paires : (bas, e) 3 fois, (ba, t) 2 fois. On fusionne « base ».</p></li>
</ol>
<p>Le vocabulaire devient {b, a, s, e, t, ba, bas, base}. Un mot nouveau comme « basse » s’écrit bas + s + e. Rien n’est jamais inconnu.</p>
<p><strong>Conséquences.</strong> Un LLM ne voit pas les lettres, mais des morceaux. Compter les lettres d’un mot lui est donc peu naturel. Une langue peu présente dans le corpus est coupée en plus de morceaux, et coûte plus cher.</p>
<h3 id="s14-12">14.12 L’entraînement, chiffres en main</h3>
<p><strong>Budget de calcul.</strong> Pourquoi C ≈ 6ND ? Une passe avant fait environ une multiplication et une addition par paramètre et par token, soit 2 opérations. Le retour coûte à peu près deux fois l’aller, soit 4. Total : 6.</p>
<p><strong>Exemple.</strong> Avec C = 10²³ opérations et D = 20N :</p>
<p><span class="tex">C = 120N^{2}\text{~} \Longrightarrow \text{~}N = \sqrt{\frac{10^{23}}{120}} \approx 2,9 \times 10^{10},\text{\quad\quad}D \approx 5,8 \times 10^{11}</span></p>
<p>Soit 29 milliards de paramètres et 580 milliards de tokens. Sur 1 000 accélérateurs utiles à 5 × 10¹⁴ opérations par seconde chacun, cela prend 2 × 10⁵ secondes, environ 2,3 jours.</p>
<p><strong>Pourquoi s’éloigner de cette règle ?</strong> Elle minimise le coût d’entraînement. Si le modèle doit servir des milliards de fois, on préfère un modèle plus petit entraîné plus longtemps, car il coûte moins cher à chaque réponse.</p>
<p><strong>Capacités soudaines ?</strong> Certaines tâches semblent apparaître d’un coup avec la taille. Une partie de cet effet vient de la mesure : si une réponse demande 10 étapes justes et que chaque étape réussit avec probabilité p, le succès vaut p¹⁰. Quand p passe doucement de 0,8 à 0,95, p¹⁰ bondit de 0,11 à 0,60.</p>
<h3 id="s14-13">14.13 Apprendre dans le contexte</h3>
<p><strong>L’image.</strong> On montre trois exemples de traduction, et l’élève continue tout seul, sans avoir changé un seul neurone.</p>
<p><strong>Un lien exact dans un cas simple.</strong> Prenons une régression linéaire dont les exemples (x<sub>i</sub>, y<sub>i</sub>) sont dans le contexte. Un pas de gradient depuis w = 0, sur ½Σ(⟨w, x<sub>i</sub>⟩ − y<sub>i</sub>)², donne :</p>
<p><span class="tex">w_{1} = \eta\sum_{i}^{}y_{i}x_{i},\text{\quad\quad}\langle w_{1},x\rangle = \sum_{i}^{}\eta\text{ }\langle x_{i},x\rangle\text{ }y_{i}</span></p>
<p>C’est une attention <strong>sans softmax</strong>, avec pour question x, pour clés les x<sub>i</sub> et pour valeurs les y<sub>i</sub>. ∎ Une couche peut donc imiter un pas d’apprentissage. Dans les vrais LLM, le mécanisme complet reste un sujet de recherche.</p>
<p><strong>Têtes d’induction.</strong> On observe des têtes d’attention qui repèrent « A B … A » et prédisent « B ». Elles copient des motifs vus plus tôt.</p>
<h3 id="s14-14">14.14 Suivre des consignes</h3>
<p>Après le pré-entraînement, un LLM continue un texte. Il ne répond pas forcément. L’<strong>ajustement aux consignes</strong> l’entraîne sur des couples (demande, bonne réponse), avec la même entropie croisée, comptée seulement sur la réponse :</p>
<p><span class="tex">L = - \sum_{t \in \text{réponse}}^{}{\log p_{\theta}}(w_{t} \mid w_{&lt; t})</span></p>
<p><strong>Raisonner par étapes.</strong> Écrire les étapes intermédiaires augmente le calcul disponible : chaque token généré est une passe de plus dans le réseau. De plus, une étape écrite devient une entrée sur laquelle s’appuyer.</p>
<p><strong>Voter.</strong> On tire plusieurs raisonnements et on garde la réponse majoritaire. Si les essais étaient indépendants, avec p &gt; 1/2 pour une question à deux réponses, Hoeffding donne une erreur d’au plus exp(−2m(p − 1/2)²) avec m essais. En pratique ils ne sont pas indépendants, donc le gain plafonne.</p>
<h3 id="s14-15">14.15 RLHF en chiffres, et ses pièges</h3>
<p><strong>Exemple.</strong> Deux réponses, équiprobables dans le modèle de référence, de récompenses 1 et 0. La solution du 14.5 donne :</p>
<ul>
<li><p>β = 1 : probabilités e/(e + 1) ≈ 0,73 et 0,27.</p></li>
<li><p>β = 0,1 : ≈ 0,99995 et 0,00005. Presque plus de variété.</p></li>
<li><p>β = 10 : ≈ 0,525 et 0,475. Presque aucun changement.</p></li>
</ul>
<p><strong>Loi de Goodhart.</strong> Quand une mesure devient un but, elle cesse d’être une bonne mesure. Le goûteur appris n’est qu’une copie r̂ du goût humain. Si on l’optimise trop, la vraie qualité monte, puis redescend. La pénalité KL et l’arrêt précoce limitent ce phénomène.</p>
<p><strong>Apprendre avec des réponses vérifiables.</strong> Pour les maths ou le code, on peut contrôler la réponse automatiquement. On tire K réponses à une question, de récompenses r<sub>1</sub>, …, r<sub>K</sub>, et on compare chacune au groupe (idée de GRPO) :</p>
<p><span class="tex">{Adv}_{i} = \frac{r_{i} - moyenne(r)}{écart - type(r) + \varepsilon}</span></p>
<p>Le groupe sert de baseline (13.4) : pas besoin d’un réseau critique.</p>
<p><strong>Gradient de DPO.</strong> Avec u le terme entre parenthèses dans la sigmoïde du 14.6 :</p>
<p><span class="tex">\nabla L_{DPO} = - \beta\text{ }(1 - s(u))\left\lbrack \nabla\log\pi_{\theta}(y_{+} \mid x) - \nabla\log\pi_{\theta}(y_{-} \mid x) \right\rbrack</span></p>
<p>Si la paire est déjà bien classée, s(u) ≈ 1 et elle ne pèse plus rien.</p>
<h3 id="s14-16">14.16 Écrire plus vite : décodage spéculatif</h3>
<p><strong>L’image.</strong> Un stagiaire rapide écrit un brouillon de cinq mots. Le professeur relit tout d’un coup, garde le début correct et corrige le premier mot faux.</p>
<p><strong>Algorithme pour un token.</strong> Le petit modèle propose y ~ q. On l’accepte avec probabilité min(1, p(y)/q(y)), où p est le grand modèle. Sinon, on tire selon la loi proportionnelle à max(p − q, 0).</p>
<p><strong>Théorème.</strong> Le token obtenu suit exactement la loi p.</p>
<p><em>Preuve.</em> La probabilité de sortir y en l’acceptant est q(y)·min(1, p(y)/q(y)) = min(p(y), q(y)). La probabilité de refus est R = 1 − Σmin(p, q) = Σmax(p − q, 0). La sortie totale est donc :</p>
<p><span class="tex">\min(p(y),q(y)) + R \cdot \frac{\max(p(y) - q(y),0)}{R} = p(y)\text{\quad\quad}\blacksquare</span></p>
<p>Le taux d’acceptation est 1 − TV(p, q). On gagne du temps sans perdre en qualité.</p>
<h3 id="s14-17">14.17 Mémoire et quantification</h3>
<p><strong>Mémoire du cache.</strong> Pour D couches de largeur d, n tokens et 2 octets par nombre, il faut 2·D·d·n·2 octets. Avec D = 32, d = 4 096 et n = 8 192 : environ 4,3 milliards d’octets pour une seule conversation.</p>
<p>Partager les clés et valeurs entre g têtes (attention à requêtes groupées) divise cette mémoire d’autant.</p>
<p><strong>Quantifier.</strong> Un modèle de 7 milliards de paramètres pèse 14 Go en 16 bits et 3,5 Go en 4 bits.</p>
<p><strong>D’où vient Δ²/12 ?</strong> Si l’erreur d’arrondi est uniforme sur [−Δ/2, Δ/2] :</p>
<p><span class="tex">{\mathbb{E}}\lbrack e^{2}\rbrack = \frac{1}{\Delta}\int_{- \Delta/2}^{\Delta/2}e^{2}\text{ }de = \frac{\Delta^{2}}{12}</span></p>
<p>Chaque bit de plus divise Δ par 2, donc l’erreur quadratique par 4. Un seul poids géant oblige à prendre un grand Δ et abîme tous les autres : on traite donc ces valeurs extrêmes à part.</p>
<h3 id="s14-18">14.18 Mélange d’experts</h3>
<p><strong>L’image.</strong> À l’hôpital, on ne voit pas tous les médecins. L’accueil envoie vers un ou deux spécialistes.</p>
<p><span class="tex">y = \sum_{k \in \text{top-}m}^{}g_{k}(x)\text{ }E_{k}(x),\text{\quad\quad}g(x) = \operatorname{softmax}(W_{g}x)\text{~}\text{limité aux }m\text{ meilleurs}</span></p>
<p><strong>Le piège.</strong> Un expert un peu meilleur reçoit plus d’exemples, donc progresse plus, donc reçoit encore plus. Les autres dorment. On ajoute une pénalité d’équilibre. Si f<sub>k</sub> est la part des tokens envoyée à l’expert k et p̄<sub>k</sub> sa probabilité moyenne, avec K experts :</p>
<p><span class="tex">L_{\text{équilibre}} = K\sum_{k = 1}^{K}f_{k}\text{ }{\bar{p}}_{k}</span></p>
<p>Elle vaut 1 quand tout est uniforme.</p>
<h3 id="s14-19">14.19 Évaluer un LLM</h3>
<ul>
<li><p><strong>Perplexité</strong> : bonne pour comparer deux modèles ayant le même vocabulaire. Sinon, on ramène au nombre de bits par caractère.</p></li>
<li><p><strong>Tests à réponses connues</strong> : attention à la contamination, quand les questions étaient dans les données d’entraînement.</p></li>
<li><p><strong>Duels</strong> : des humains choisissent la meilleure de deux réponses. On ajuste le modèle de Bradley-Terry (14.5), qui donne un classement de type Elo.</p></li>
<li><p><strong>Barres d’erreur</strong> : un écart de 1 point sur 500 questions n’est en général pas significatif (3.12).</p></li>
</ul>
<h3 id="s14-20">14.20 Un Transformer, ligne par ligne</h3>
<p>Voici la passe avant complète d’un petit modèle de langage. T est la longueur, d la largeur.</p>
<pre>entrée : tokens w_1 ... w_T
X = E[w]                               # T x d, plongements
pour chaque bloc :
    U = LN(X)
    pour chaque tête j :
        Q, K, V = U W_Q, U W_K, U W_V  # T x d_k
        appliquer RoPE à Q et K
        S = Q K^T / racine(d_k)        # T x T
        S[i, j] = -inf si j &gt; i        # masque causal
        tête_j = softmax(S) V
    X = X + [têtes recollées] W_O
    X = X + MLP(LN(X))
scores = LN(X) E^T                     # T x vocabulaire
perte = moyenne de -log softmax(scores_t)[w_{t+1}]</pre>
<p>Chaque ligne a été expliquée dans ce cours : plongements (14.10), attention (9.3), RoPE (9.4), raccourcis (8.4), entropie croisée (4.3).</p>
<h3 id="s14-21">14.21 Exercices du chapitre</h3>
<ol type="1">
<li><p>Scores (2, 1, 0). Calcule les probabilités pour τ = 0,5.</p></li>
<li><p>Combien de Go pour les poids d’un modèle de 70 milliards de paramètres en 8 bits ?</p></li>
<li><p>Pourquoi la perplexité d’un modèle uniforme sur V mots vaut-elle V ?</p></li>
<li><p>Dans LoRA, que se passe-t-il si A et B sont toutes deux nulles au départ ?</p></li>
</ol>
<p><strong>Corrigés.</strong></p>
<ol type="1">
<li><p>On divise : (4, 2, 0). Les exponentielles sont 54,6, 7,39 et 1. On obtient (0,867 ; 0,117 ; 0,016). C’est plus tranché qu’avec τ = 1.</p></li>
<li><p>70 Go.</p></li>
<li><p>exp(−log(1/V)) = V.</p></li>
<li><p>Le gradient en B est proportionnel à A et celui en A à B : tous deux sont nuls, et rien ne bouge. C’est pourquoi une seule des deux est mise à zéro.</p></li>
</ol>
<p><strong>À retenir.</strong> Un LLM est l’assemblage des chapitres 1 à 13 : matrices, gradient, entropie croisée, attention, renforcement.</p>
`;

// Programme de travail et livres
// Texte du cours en HTML. Les formules sont en TeX dans <span class="tex">.
window.COURS = window.COURS || {};
window.COURS[17] = String.raw`
<p>Compte environ 12 semaines à raison de 12 à 15 heures par semaine. C’est un ordre de grandeur, à adapter à ton niveau.</p>
<div class="defile"><table>

<thead>
<tr class="header">
<th>Semaines</th>
<th>Chapitres</th>
<th>Tu sais que c’est acquis quand…</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td>1 à 2</td>
<td>1 et 2</td>
<td>tu refais la preuve de la rétropropagation sans regarder</td>
</tr>
<tr class="even">
<td>3 à 4</td>
<td>3 et 4</td>
<td>tu relies chaque perte à une hypothèse de bruit</td>
</tr>
<tr class="odd">
<td>5</td>
<td>5</td>
<td>tu démontres la convergence en 1/T</td>
</tr>
<tr class="even">
<td>6</td>
<td>6</td>
<td>tu expliques Rademacher avec pile ou face</td>
</tr>
<tr class="odd">
<td>7</td>
<td>7</td>
<td>tu retrouves le dual du SVM</td>
</tr>
<tr class="even">
<td>8 à 9</td>
<td>8 et 9</td>
<td>tu codes un petit Transformer</td>
</tr>
<tr class="odd">
<td>10</td>
<td>10 et 11</td>
<td>tu dérives l’ELBO de deux façons</td>
</tr>
<tr class="even">
<td>11</td>
<td>12</td>
<td>tu codes une diffusion sur des points en 2D</td>
</tr>
<tr class="odd">
<td>12</td>
<td>13, 14 et 16</td>
<td>tu dérives DPO depuis RLHF</td>
</tr>
</tbody>
</table></div>
<p><strong>Pour aller plus loin :</strong></p>
<ul>
<li><p>Deisenroth, Faisal, Ong, <em>Mathematics for Machine Learning</em> : les bases (chapitres 1 à 4).</p></li>
<li><p>Boyd, Vandenberghe, <em>Convex Optimization</em> : chapitre 5.</p></li>
<li><p>Shalev-Shwartz, Ben-David, <em>Understanding Machine Learning</em> : chapitre 6.</p></li>
<li><p>Mohri, Rostamizadeh, Talwalkar, <em>Foundations of Machine Learning</em> : chapitres 6 et 7.</p></li>
<li><p>Bishop, <em>Pattern Recognition and Machine Learning</em> : chapitres 7, 10 et 11.</p></li>
<li><p>Goodfellow, Bengio, Courville, <em>Deep Learning</em> : chapitres 8 et 9.</p></li>
<li><p>Rasmussen, Williams, <em>Gaussian Processes for Machine Learning</em> : chapitre 11.</p></li>
<li><p>Sutton, Barto, <em>Reinforcement Learning: An Introduction</em> : chapitre 13.</p></li>
</ul>
<p><strong>Articles à lire dans le texte :</strong> Vaswani et al. 2017 (Transformer), Kingma et Welling 2013 (VAE), Goodfellow et al. 2014 (GAN), Ho et al. 2020 (diffusion), Jacot et al. 2018 (NTK), Hu et al. 2021 (LoRA), Hoffmann et al. 2022 (lois d’échelle), Rafailov et al. 2023 (DPO).</p>
<p><strong>Ce que ce cours ne traite pas en détail :</strong> les séries temporelles, le calcul stochastique rigoureux, la vision et la robotique appliquées, l’architecture des puces et le droit de l’IA. Le chapitre 16 n’est qu’une introduction à chacun de ses sujets.</p>
`;

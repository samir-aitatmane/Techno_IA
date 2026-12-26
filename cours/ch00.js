// Mode d’emploi
// Texte du cours en HTML. Les formules sont en TeX dans <span class="tex">.
window.COURS = window.COURS || {};
window.COURS[0] = String.raw`
<p>Chaque notion se lit en deux étages. <strong>L’image</strong> l’explique avec une situation concrète. <strong>Les maths</strong> donnent la définition exacte, puis la preuve ou le calcul. Si un calcul te bloque, garde l’image, continue, et reviens-y plus tard.</p>
<p>Le cours suppose une licence de maths ou d’informatique pour les preuves. Les images, elles, ne supposent rien.</p>
<div class="defile"><table>

<thead>
<tr class="header">
<th>Symbole</th>
<th>Se lit</th>
<th>Veut dire</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td>x ∈ ℝᵈ</td>
<td>x est un vecteur de taille d</td>
<td>une liste de d nombres</td>
</tr>
<tr class="even">
<td>‖x‖</td>
<td>norme de x</td>
<td>la longueur de la flèche x</td>
</tr>
<tr class="odd">
<td>⟨x, y⟩ ou xᵀy</td>
<td>produit scalaire</td>
<td>à quel point deux flèches vont dans le même sens</td>
</tr>
<tr class="even">
<td>θ</td>
<td>thêta</td>
<td>tous les boutons (paramètres) du modèle</td>
</tr>
<tr class="odd">
<td>f<sub>θ</sub>(x)</td>
<td>f thêta de x</td>
<td>la réponse du modèle à la question x</td>
</tr>
<tr class="even">
<td>L(θ)</td>
<td>perte</td>
<td>la note d’erreur : plus elle est petite, mieux c’est</td>
</tr>
<tr class="odd">
<td>∇L(θ)</td>
<td>gradient</td>
<td>la direction où l’erreur monte le plus vite</td>
</tr>
<tr class="even">
<td>𝔼[X]</td>
<td>espérance</td>
<td>la moyenne si l’on rejouait à l’infini</td>
</tr>
<tr class="odd">
<td>X ~ p</td>
<td>X suit la loi p</td>
<td>X est tiré au hasard selon p</td>
</tr>
<tr class="even">
<td>n, d</td>
<td></td>
<td>nombre d’exemples, nombre de caractéristiques</td>
</tr>
</tbody>
</table></div>
<p><img src="img/carte.png" alt="Schéma" loading="lazy"></p>
<p>Carte du cours · 4 étages, 14 chapitres</p>
<p>Lis de haut en bas. Si une formule te semble venir de nulle part, sa source est presque toujours un étage plus haut.</p>
`;

// Labos des chapitres 6 à 10.

LABOS[6] = {
  titre: 'Apprendre ou réciter ?',
  mission: 'Choisis la souplesse du modèle qui réussit le mieux l’examen (points bleus), pas seulement les exercices (points jaunes).',
  creer(zone, reussi) {
    let g = 3, train, test, erreurs, touche = false;
    const vrai = x => Math.sin(1.5 * Math.PI * x), base = (x, d) => { const T = [1, x]; for (let k = 2; k <= d; k++) T.push(2 * x * T[k - 1] - T[k - 2]); return T.slice(0, d + 1); };
    const ajuste = d => { const B = train.map(p => base(p[0], d)), n = d + 1, A = [...Array(n)].map((_, i) => [...Array(n)].map((_, j) => B.reduce((s, b) => s + b[i] * b[j], 0) + (i === j ? 1e-7 : 0))); return resoudre(A, [...Array(n)].map((_, i) => B.reduce((s, b, k) => s + b[i] * train[k][1], 0))); };
    const val = (w, x) => base(x, w.length - 1).reduce((s, t, i) => s + t * w[i], 0), err = (w, pts) => pts.reduce((s, [x, y]) => s + (val(w, x) - y) ** 2, 0) / pts.length;
    const tirage = gr => { const r = hasard(gr); train = [...Array(13)].map((_, i) => { const x = borne(-1 + 2 * (i + .5) / 13 + .06 * r.normale(), -1, 1); return [x, vrai(x) + .28 * r.normale()]; }); test = [...Array(60)].map(() => { const x = 1.94 * r() - .97; return [x, vrai(x) + .28 * r.normale()]; }); erreurs = [...Array(12)].map((_, d) => { const w = ajuste(d); return { w, a: err(w, train), b: err(w, test) }; }); };
    const t = U.toile(zone, { ratio: .55, titre: 'Points et courbe apprise' }, (c, w, h) => {
      const R = U.repere(w, h, -1.05, 1.05, -2, 2);
      test.slice(0, 40).forEach(([x, y]) => U.point(c, R.X(x), R.Y(y), 3, 'rgba(143,208,255,.65)'));
      const cb = []; for (let i = 0; i <= 240; i++) { const x = -1 + i / 120; cb.push([R.X(x), R.Y(borne(val(erreurs[g].w, x), -9, 9))]); }
      U.trait(c, cb, CRAIE.blanc, 3); train.forEach(([x, y]) => U.point(c, R.X(x), R.Y(y), 6, CRAIE.jaune));
    });
    const t2 = U.toile(zone, { ratio: .3, maxi: 170, titre: 'Erreurs selon la souplesse' }, (c, w, h) => {
      const R = U.repere(w, h, -.4, 11.4, -2.4, 1.3, 20), l = x => Math.log10(borne(x, .005, 20)) , l0 = l(.005);
      const Y = x => h - 24 - (l(x) - l0) / (l(20) - l0) * (h - 44);
      U.trait(c, [[R.X(g), 6], [R.X(g), h - 22]], CRAIE.gris, 1.5, [4, 5]);
      for (const [k, col] of [['a', CRAIE.jaune], ['b', CRAIE.bleu]]) { U.trait(c, erreurs.map((e, i) => [R.X(i), Y(e[k])]), col, 2.5); erreurs.forEach((e, i) => U.point(c, R.X(i), Y(e[k]), i === g ? 6 : 3, col)); }
      U.texte(c, 'rigide', 12, h - 5, CRAIE.gris, 'left', 13); U.texte(c, 'souple', w - 12, h - 5, CRAIE.gris, 'right', 13);
    });
    const bilan = U.bilan(zone);
    const maj = () => {
      const e = erreurs[g], mi = Math.min(...erreurs.map(x => x.b)), best = erreurs.findIndex(x => x.b === mi);
      bilan(`Erreur aux exercices : <b class="j">${fr(e.a, 3)}</b>. Erreur à l’examen : <b class="b">${e.b > 50 ? 'énorme' : fr(e.b, 3)}</b>. ${g < best ? 'La courbe est trop raide : elle rate la forme.' : g > best + 2 ? 'La courbe se tord pour passer par chaque point : elle récite.' : g === best ? 'C’est le meilleur compromis.' : 'Tu n’es pas loin du meilleur réglage.'}`);
      t.maj(); t2.maj(); if (touche && g === best) reussi();
    };
    const reg = el('div', { class: 'reglages' }), bts = el('div', { class: 'boutons' });
    U.curseur(reg, { nom: 'Souplesse (degré du polynôme)', min: 0, max: 11, pas: 1, val: 1, format: v => fr(v, 0), change: v => { g = v; touche = true; maj(); } }); g = 1;
    let gr = 4; tirage(gr); U.bouton(bts, 'Nouveaux points', () => { tirage(++gr); touche = false; maj(); });
    zone.append(reg, bts); maj(); return () => { t.fermer(); t2.fermer(); };
  }
};

LABOS[7] = {
  titre: 'La règle et les punaises',
  mission: 'Règle la droite pour que la surface totale des carrés roses soit la plus petite possible (à 5 % près). Tu peux aussi déplacer les punaises.',
  creer(zone, reussi) {
    let P = [[1, 2], [2, 3], [3, 5], [4, 4.4], [5, 6.5]], a = .2, b = 4, prise = -1, aide = false, R;
    const opt = () => { const n = P.length, mx = P.reduce((s, p) => s + p[0], 0) / n, my = P.reduce((s, p) => s + p[1], 0) / n, A = P.reduce((s, p) => s + (p[0] - mx) * (p[1] - my), 0) / Math.max(1e-9, P.reduce((s, p) => s + (p[0] - mx) ** 2, 0)); return [A, my - A * mx]; };
    const S = (a, b) => P.reduce((s, [x, y]) => s + (a * x + b - y) ** 2, 0);
    const t = U.toile(zone, { ratio: .68, titre: 'Droite, punaises et carrés des erreurs' }, (c, w, h) => {
      const e = Math.min(w / 9.4, h / 8), ox = (w - 6 * e) / 2 - e * .3, X = x => ox + x * e, Y = y => h - 14 - y * e; R = { X, Y, xi: p => (p - ox) / e, yi: p => (h - 14 - p) / e };
      for (let i = 0; i <= 7; i++) U.trait(c, [[0, Y(i)], [w, Y(i)]], CRAIE.fin, 1);
      P.forEach(([x, y]) => { const r = a * x + b - y, d = r * e; c.fillStyle = 'rgba(255,157,176,.3)'; c.strokeStyle = CRAIE.rose; c.lineWidth = 1.5; c.beginPath(); c.rect(X(x), Y(y), Math.abs(d), -d); c.fill(); c.stroke(); });
      U.trait(c, [[X(-3), Y(a * -3 + b)], [X(12), Y(a * 12 + b)]], CRAIE.blanc, 3);
      P.forEach(([x, y]) => U.point(c, X(x), Y(y), 7, CRAIE.jaune));
    });
    const bilan = U.bilan(zone);
    const maj = () => { const s = S(a, b), [A, B] = opt(), m = S(A, B); bilan(`Droite : y = ${fr(a)}·x ${b < 0 ? '−' : '+'} ${fr(Math.abs(b))}. Surface totale des carrés : <b class="r">${fr(s)}</b>. La plus petite possible est ${fr(m)}.`); t.maj(); if (!aide && s <= m * 1.05 + 1e-6) reussi(); };
    const reg = el('div', { class: 'reglages' }), bts = el('div', { class: 'boutons' });
    const ca = U.curseur(reg, { nom: 'Pente', min: -2, max: 3, pas: .01, val: a, change: v => { a = v; aide = false; maj(); } }), cb = U.curseur(reg, { nom: 'Hauteur au départ', min: -3, max: 7, pas: .01, val: b, change: v => { b = v; aide = false; maj(); } });
    U.bouton(bts, 'Montrer la meilleure droite', () => { [a, b] = opt(); aide = true; ca.mettre(a); cb.mettre(b); maj(); });
    U.bouton(bts, 'Recommencer', () => { P = [[1, 2], [2, 3], [3, 5], [4, 4.4], [5, 6.5]]; a = .2; b = 4; aide = false; ca.mettre(a); cb.mettre(b); maj(); });
    t.cv.addEventListener('pointerdown', e => { const [x, y] = t.pos(e); prise = P.findIndex(p => Math.hypot(R.X(p[0]) - x, R.Y(p[1]) - y) < 24); if (prise >= 0) { t.cv.setPointerCapture(e.pointerId); e.preventDefault(); } });
    t.cv.addEventListener('touchstart', e => { const q = e.touches[0], [x, y] = t.pos(q); if (P.some(p => Math.hypot(R.X(p[0]) - x, R.Y(p[1]) - y) < 24)) e.preventDefault(); }, { passive: false });
    t.cv.addEventListener('pointermove', e => { if (prise < 0) return; const [x, y] = t.pos(e); P[prise] = [borne(R.xi(x), 0, 6.5), borne(R.yi(y), 0, 7.4)]; aide = true; maj(); aide = false; });
    for (const ev of ['pointerup', 'pointercancel']) t.cv.addEventListener(ev, () => { prise = -1; });
    zone.append(reg, bts); maj(); return t.fermer;
  }
};

LABOS[8] = {
  titre: 'Regarde un réseau apprendre',
  mission: 'Choisis les spirales et trouve une taille de réseau qui classe au moins 97 % des points.',
  creer(zone, reussi) {
    let jeu = 0, L = 1, N = 4, X, Y, W, B, M, it, hist, acc = 0; const r = hasard(7);
    const donnees = () => {
      X = []; Y = []; const q = hasard(3 + jeu);
      for (let i = 0; i < 160; i++) {
        const k = i % 2; let p;
        if (jeu === 0) { const a = 2 * Math.PI * q(), d = k ? .75 + .12 * q.normale() : .28 * Math.sqrt(q()) + .05; p = [d * Math.cos(a), d * Math.sin(a)]; }
        else if (jeu === 1) { const a = q() < .5 ? 1 : -1, b = k ? -a : a; p = [a * (.12 + .78 * q()), b * (.12 + .78 * q())]; }
        else { const u = .06 + .92 * (i >> 1) / 80, a = 3.1 * Math.PI * u + k * Math.PI; p = [.95 * u * Math.cos(a) + .012 * q.normale(), .95 * u * Math.sin(a) + .012 * q.normale()]; }
        X.push(p); Y.push(k);
      }
    };
    const init = () => { const T = [2, ...Array(L).fill(N), 1]; W = []; B = []; M = []; for (let l = 0; l + 1 < T.length; l++) { const a = T[l], b = T[l + 1]; W.push([...Array(a)].map(() => [...Array(b)].map(() => r.normale() * Math.sqrt(1.6 / a)))); B.push(Array(b).fill(0)); M.push({ w: W[l].map(x => x.map(() => [0, 0])), b: B[l].map(() => [0, 0]) }); } it = 0; hist = []; acc = 0; };
    const E = 1.8, av = p => { const A = [[p[0] * E, p[1] * E]]; W.forEach((w, l) => { const a = A[l], z = B[l].slice(); for (let i = 0; i < a.length; i++) for (let j = 0; j < z.length; j++) z[j] += a[i] * w[i][j]; A.push(l < W.length - 1 ? z.map(Math.tanh) : z); }); return A; };
    const sig = z => 1 / (1 + Math.exp(-z));
    const epoque = () => {
      const gW = W.map(w => w.map(x => x.map(() => 0))), gB = B.map(b => b.map(() => 0)); let perte = 0, ok = 0;
      X.forEach((p, n) => { const A = av(p), o = sig(A[W.length][0]); perte -= Math.log(Math.max(1e-9, Y[n] ? o : 1 - o)); ok += (o > .5) == Y[n]; let d = [(o - Y[n]) / X.length];
        for (let l = W.length - 1; l >= 0; l--) { const a = A[l]; for (let i = 0; i < a.length; i++) for (let j = 0; j < d.length; j++) gW[l][i][j] += a[i] * d[j]; d.forEach((x, j) => gB[l][j] += x); if (l) d = a.map((ai, i) => d.reduce((s, dj, j) => s + dj * W[l][i][j], 0) * (1 - ai * ai)); } });
      it++; const c1 = 1 - .9 ** it, c2 = 1 - .999 ** it, u = (m, g) => { m[0] = .9 * m[0] + .1 * g; m[1] = .999 * m[1] + .001 * g * g; return .02 * (m[0] / c1) / (Math.sqrt(m[1] / c2) + 1e-8); };
      W.forEach((w, l) => { w.forEach((x, i) => x.forEach((_, j) => x[j] -= u(M[l].w[i][j], gW[l][i][j]))); B[l].forEach((_, j) => B[l][j] -= u(M[l].b[j], gB[l][j])); });
      hist.push(perte / X.length); acc = ok / X.length;
    };
    const t = U.toile(zone, { ratio: 1, maxi: 420, titre: 'Zones de décision du réseau et points à classer' }, (c, w, h) => {
      const cote = Math.min(w, h), x0 = (w - cote) / 2, n = 44, e = cote / n;
      for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const o = sig(av([-1.05 + 2.1 * (i + .5) / n, 1.05 - 2.1 * (j + .5) / n])[W.length][0]), k = Math.abs(o - .5) * 2; c.fillStyle = o > .5 ? `rgba(255,217,90,${.06 + .4 * k})` : `rgba(143,208,255,${.06 + .4 * k})`; c.fillRect(x0 + i * e, j * e, e + .6, e + .6); }
      X.forEach(([x, y], i) => U.point(c, x0 + (x + 1.05) / 2.1 * cote, (1.05 - y) / 2.1 * cote, 4.5, Y[i] ? CRAIE.jaune : CRAIE.bleu, '#17382f'));
    });
    const bilan = U.bilan(zone);
    const dire = () => { const nb = W.reduce((s, w, l) => s + w.length * w[0].length + B[l].length, 0); bilan(`${nb} boutons (paramètres). Passage n° ${it}. Erreur : <b>${hist.length ? fr(hist[hist.length - 1], 3) : '—'}</b>. Points bien classés : <b>${it ? pct(acc) : '—'}</b>.`); };
    const an = U.boucle(() => { const fin = performance.now() + 11; let k = 0; do epoque(); while (++k < 12 && performance.now() < fin); t.maj(); dire(); if (jeu === 2 && acc >= .97) reussi(); if (it > 6000) { bt.textContent = 'Apprendre'; return false; } });
    const reg = el('div', { class: 'reglages' }), bts = el('div', { class: 'boutons' });
    const raz = () => { init(); t.maj(); dire(); };
    donnees(); init();
    zone.append(el('p', { class: 'note' }, 'Choisis les données :'));
    U.choix(zone, ['Cercles', 'Damier (XOR)', 'Spirales'], 0, i => { jeu = i; donnees(); raz(); });
    U.curseur(reg, { nom: 'Couches cachées', min: 0, max: 3, pas: 1, val: L, format: v => fr(v, 0), change: v => { L = v; raz(); } });
    U.curseur(reg, { nom: 'Neurones par couche', min: 1, max: 16, pas: 1, val: N, format: v => fr(v, 0), change: v => { N = v; raz(); } });
    const bt = U.bouton(bts, 'Apprendre', () => { if (an.active) { an.stop(); bt.textContent = 'Apprendre'; } else { an.lancer(); bt.textContent = 'Pause'; } }, true);
    U.bouton(bts, 'Repartir de zéro', raz);
    zone.append(reg, bts); dire(); return () => { an.stop(); t.fermer(); };
  }
};

LABOS[9] = {
  titre: 'Qui écoute qui ?',
  mission: 'Touche le mot « il ». Trouve le mot qu’il écoute le plus, puis règle la netteté pour que ce mot reçoive plus de 70 % de l’attention.',
  creer(zone, reussi) {
    const mots = ['Le', 'chat', 'dort', 'car', 'il', 'est', 'fatigué'];
    // Vecteurs inventés à la main pour l'exemple : [être vivant, action, lien, état]
    const Q = [[1.2, 0, 0, 0], [.4, .9, 0, .5], [1.3, 0, 0, .2], [0, .9, .2, .7], [1.7, 0, 0, .3], [.2, 0, 0, 1.4], [1.2, .3, 0, 0]];
    const K = [[.1, 0, .5, 0], [1.6, .1, 0, .1], [.1, 1.4, 0, .4], [0, 0, 1.2, 0], [.8, 0, .2, 0], [0, .4, .4, .2], [.1, .3, 0, 1.5]];
    let sel = 2, net = 1, masque = false, vu = false;
    const poids = i => { const s = K.map((k, j) => masque && j > i ? -Infinity : net * k.reduce((a, x, d) => a + x * Q[i][d], 0)), m = Math.max(...s), e = s.map(x => Math.exp(x - m)), t = e.reduce((a, b) => a + b); return e.map(x => x / t); };
    const phrase = el('div', { class: 'phrase', role: 'group', 'aria-label': 'Mots de la phrase' });
    const bs = mots.map((m, i) => { const b = el('button', { type: 'button', onclick: () => { sel = i; if (i === 4) vu = true; maj(); } }); phrase.append(b); return b; });
    const t0 = U.toile(zone, { ratio: .26, maxi: 150, titre: 'Arcs d’attention entre le mot choisi et les autres' }, (c, w, h) => {
      const r = phrase.getBoundingClientRect(), cx = bs.map(b => { const q = b.getBoundingClientRect(); return q.left - r.left + q.width / 2; }), p = poids(sel);
      p.forEach((x, j) => { if (j === sel || x < .005) return; c.beginPath(); c.moveTo(cx[sel], h - 2); const m = (cx[sel] + cx[j]) / 2, H = h - 10 - Math.min(h * 1.25, 30 + Math.abs(cx[sel] - cx[j]) * .55); c.quadraticCurveTo(m, H, cx[j], h - 2); c.strokeStyle = CRAIE.jaune; c.globalAlpha = .25 + .75 * x; c.lineWidth = 1 + 14 * x; c.stroke(); c.globalAlpha = 1; });
    });
    zone.append(phrase);
    const mat = el('div', { class: 'matrice', role: 'img', 'aria-label': 'Tableau des poids d’attention' }); zone.append(mat);
    const bilan = U.bilan(zone);
    const maj = () => {
      const p = poids(sel), j = p.indexOf(Math.max(...p));
      bs.forEach((b, i) => { b.innerHTML = `${mots[i]}<small>${pct(p[i])}</small>`; b.setAttribute('aria-pressed', String(i === sel)); b.style.setProperty('--p', p[i]); });
      mat.innerHTML = '<i></i>' + mots.map(m => `<i>${m}</i>`).join('') + mots.map((m, i) => `<i${i === sel ? ' class="on"' : ''}>${m}</i>` + poids(i).map(x => `<b style="--p:${x.toFixed(3)}"></b>`).join('')).join('');
      bilan(`« ${mots[sel]} » écoute surtout « <b class="j">${mots[j]}</b> » (${pct(p[j])}). Chaque ligne du tableau totalise 100 %.${masque ? ' Avec le masque, un mot ne voit pas la suite de la phrase.' : ''}`);
      t0.maj(); if (vu && sel === 4 && j === 1 && p[1] > .7) reussi();
    };
    const reg = el('div', { class: 'reglages' }), bts = el('div', { class: 'boutons' });
    U.curseur(reg, { nom: 'Netteté (inverse de la température)', min: 0, max: 4, pas: .05, val: net, change: v => { net = v; maj(); } });
    const bm = U.bouton(bts, 'Cacher le futur', () => { masque = !masque; bm.setAttribute('aria-pressed', String(masque)); maj(); }); bm.setAttribute('aria-pressed', 'false');
    zone.append(reg, bts, el('p', { class: 'note' }, 'Les vecteurs de cet exemple sont écrits à la main. Dans un vrai modèle, ils sont appris.')); maj();
    const ro = new ResizeObserver(() => t0.maj()); ro.observe(phrase); return () => { ro.disconnect(); t0.fermer(); };
  }
};

LABOS[10] = {
  titre: 'Les maîtresses dans la cour',
  mission: 'Avance étape par étape jusqu’à ce que plus personne ne bouge. Touche le tableau pour ajouter des élèves.',
  creer(zone, reussi) {
    const cols = [CRAIE.jaune, CRAIE.bleu, CRAIE.rose, CRAIE.orange, CRAIE.blanc]; let k = 3, P = [], C = [], aff = [], phase = 0, tour = 0, fini = false, gr = 5, J = NaN;
    const pts = () => { const r = hasard(gr); P = []; [[.24, .3], [.74, .26], [.52, .76]].forEach(([x, y]) => { for (let i = 0; i < 22; i++) P.push([borne(x + .085 * r.normale(), .03, .97), borne(y + .085 * r.normale(), .04, .96)]); }); };
    const cen = () => { const r = hasard(++gr * 31); C = [...Array(k)].map(() => [.1 + .8 * r(), .1 + .8 * r()]); aff = P.map(() => -1); phase = 0; tour = 0; fini = false; J = NaN; maj(); };
    const d2 = (a, b) => (a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2, cout = () => P.reduce((s, p, i) => s + (aff[i] < 0 ? 0 : d2(p, C[aff[i]])), 0);
    const t = U.toile(zone, { ratio: .66, titre: 'Élèves et maîtresses dans la cour' }, (c, w, h) => {
      P.forEach((p, i) => { if (aff[i] >= 0) U.trait(c, [[p[0] * w, p[1] * h], [C[aff[i]][0] * w, C[aff[i]][1] * h]], CRAIE.fin, 1); });
      P.forEach((p, i) => U.point(c, p[0] * w, p[1] * h, 5, aff[i] < 0 ? CRAIE.gris : cols[aff[i]]));
      C.forEach((q, i) => { const x = q[0] * w, y = q[1] * h; U.point(c, x, y, 13, '#17382f', cols[i]); U.trait(c, [[x - 6, y], [x + 6, y]], cols[i], 3); U.trait(c, [[x, y - 6], [x, y + 6]], cols[i], 3); });
    });
    const bilan = U.bilan(zone);
    const maj = () => { bilan(fini ? `Plus rien ne bouge après ${tour} tours. Coût final J = <b>${fr(J, 3)}</b>. Change les places de départ : trouves-tu toujours le même résultat ?` : `${phase === 0 ? 'Prochaine étape : chaque élève rejoint la maîtresse la plus proche.' : 'Prochaine étape : chaque maîtresse va au milieu de son groupe.'} Coût J = <b>${Number.isNaN(J) ? '—' : fr(J, 3)}</b>.`); t.maj(); };
    const etape = () => {
      if (fini) return;
      if (phase === 0) { const n = P.map(p => C.reduce((b, q, i) => d2(p, q) < d2(p, C[b]) ? i : b, 0)); if (n.every((x, i) => x === aff[i])) { fini = true; maj(); reussi(); return; } aff = n; phase = 1; tour++; }
      else { C = C.map((q, i) => { const g = P.filter((_, j) => aff[j] === i); return g.length ? [0, 1].map(d => g.reduce((s, p) => s + p[d], 0) / g.length) : q; }); phase = 0; }
      J = cout(); maj();
    };
    t.cv.addEventListener('click', e => { const [x, y] = t.pos(e); P.push([x / t.w, y / t.h]); aff.push(-1); fini = false; phase = 0; maj(); });
    const reg = el('div', { class: 'reglages' }), bts = el('div', { class: 'boutons' });
    U.curseur(reg, { nom: 'Nombre de maîtresses k', min: 1, max: 5, pas: 1, val: k, format: v => fr(v, 0), change: v => { k = v; cen(); } });
    U.bouton(bts, 'Étape suivante', etape, true); U.bouton(bts, 'Autres places de départ', cen); U.bouton(bts, 'Effacer les élèves ajoutés', () => { gr = 5; pts(); cen(); });
    zone.append(reg, bts); pts(); cen(); return t.fermer;
  }
};

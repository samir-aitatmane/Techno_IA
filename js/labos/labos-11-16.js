// Labos des chapitres 11 à 14 et 16.

LABOS[11] = {
  titre: 'La courbe qui avoue ses doutes',
  mission: 'La bande montre où la courbe peut passer. Ramène l’incertitude maximale sous 0,35 avec 6 mesures au plus. Touche le tableau pour mesurer.',
  creer(zone, reussi) {
    let O = [[2, .6], [6.5, -.4]], l = 1, s = .1, R, res;
    const k = (a, b) => Math.exp(-((a - b) ** 2) / (2 * l * l));
    const calc = () => {
      const K = O.map((a, i) => O.map((b, j) => k(a[0], b[0]) + (i === j ? s * s + 1e-6 : 0))), al = O.length ? resoudre(K, O.map(o => o[1])) : [];
      res = []; for (let i = 0; i <= 100; i++) { const x = i / 10, v = O.map(o => k(o[0], x)), z = O.length ? resoudre(K, v) : [], m = v.reduce((a, q, j) => a + q * al[j], 0), va = 1 - v.reduce((a, q, j) => a + q * z[j], 0); res.push([x, m, Math.sqrt(Math.max(0, va))]); }
    };
    const t = U.toile(zone, { ratio: .6, titre: 'Prédiction et bande d’incertitude d’un processus gaussien' }, (c, w, h) => {
      R = U.repere(w, h, 0, 10, -2.6, 2.6, 8); c.beginPath(); res.forEach(([x, m, e], i) => i ? c.lineTo(R.X(x), R.Y(m + 2 * e)) : c.moveTo(R.X(x), R.Y(m + 2 * e))); [...res].reverse().forEach(([x, m, e]) => c.lineTo(R.X(x), R.Y(m - 2 * e))); c.closePath(); c.fillStyle = 'rgba(143,208,255,.28)'; c.fill();
      U.trait(c, [[R.X(0), R.Y(0)], [R.X(10), R.Y(0)]], CRAIE.fin, 1); U.trait(c, res.map(([x, m]) => [R.X(x), R.Y(m)]), CRAIE.blanc, 3); O.forEach(([x, y]) => U.point(c, R.X(x), R.Y(y), 7, CRAIE.jaune));
    });
    const bilan = U.bilan(zone);
    const maj = () => { calc(); const q = res.reduce((a, b) => b[2] > a[2] ? b : a); bilan(`${O.length} mesure${O.length > 1 ? 's' : ''}. Doute maximal : <b class="b">${fr(q[2])}</b>, vers x = ${fr(q[0], 1)}. C’est là qu’une nouvelle mesure apprend le plus.`); t.maj(); if (O.length >= 3 && O.length <= 6 && q[2] < .35) reussi(); };
    t.cv.addEventListener('click', e => { if (O.length >= 25) return; const [x, y] = t.pos(e); O.push([borne(R.xi(x), 0, 10), borne(R.yi(y), -2.5, 2.5)]); maj(); });
    const reg = el('div', { class: 'reglages' }), bts = el('div', { class: 'boutons' });
    U.curseur(reg, { nom: 'Douceur de la courbe ℓ', min: .3, max: 2.5, pas: .1, val: l, format: v => fr(v, 1), change: v => { l = v; maj(); } });
    U.curseur(reg, { nom: 'Bruit des mesures σ', min: .02, max: .8, pas: .02, val: s, change: v => { s = v; maj(); } });
    U.bouton(bts, 'Retirer la dernière mesure', () => { O.pop(); maj(); }); U.bouton(bts, 'Tout effacer', () => { O = []; maj(); });
    zone.append(reg, bts); maj(); return t.fermer;
  }
};

LABOS[12] = {
  titre: 'Du brouillard au dessin',
  mission: 'Brouille le dessin jusqu’au bout, puis passe le film à l’envers et regarde le bruit redevenir une forme.',
  creer(zone, reussi) {
    const T = 200, be = [...Array(T)].map((_, i) => 1e-4 + (.05 - 1e-4) * i / (T - 1)), al = be.map(b => 1 - b), A = []; al.reduce((p, a, i) => A[i] = p * a, 1);
    const r = hasard(11), n = 620, s0 = .045; let forme = 0, C, x0, bruit, P, t0 = 0, sens = 0, dernier = 0;
    const formes = [
      () => [...Array(56)].map((_, i) => { const a = 2 * Math.PI * i / 56; return [16 * Math.sin(a) ** 3 / 11, (13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a) + 2.5) / 11]; }),
      () => [...[...Array(38)].map((_, i) => { const a = 2 * Math.PI * i / 38; return [1.45 * Math.cos(a), 1.45 * Math.sin(a)]; }), ...[...Array(13)].map((_, i) => { const a = Math.PI * (1.18 + .64 * i / 12); return [.85 * Math.cos(a), .1 + .85 * Math.sin(a)]; }), [-.5, .5], [-.5, .36], [.5, .5], [.5, .36]],
      () => { const S = [...Array(10)].map((_, i) => { const a = Math.PI / 2 + i * Math.PI / 5, d = i % 2 ? .68 : 1.65; return [d * Math.cos(a), d * Math.sin(a)]; }), o = []; S.forEach((p, i) => { const q = S[(i + 1) % 10]; for (let j = 0; j < 6; j++) o.push([p[0] + (q[0] - p[0]) * j / 6, p[1] + (q[1] - p[1]) * j / 6]); }); return o; }];
    const prep = () => { C = formes[forme](); x0 = [...Array(n)].map(() => { const c = C[Math.floor(r() * C.length)]; return [c[0] + s0 * r.normale(), c[1] + s0 * r.normale()]; }); bruit = x0.map(() => [r.normale(), r.normale()]); aller(0); };
    const aller = k => { t0 = k; const a = k ? A[k - 1] : 1; P = x0.map((p, i) => [Math.sqrt(a) * p[0] + Math.sqrt(1 - a) * bruit[i][0], Math.sqrt(a) * p[1] + Math.sqrt(1 - a) * bruit[i][1]]); };
    // Un pas de débruitage avec le bruit idéal d'un mélange de gaussiennes.
    const arriere = () => {
      const k = t0 - 1, a = A[k], v = a * s0 * s0 + 1 - a, ra = Math.sqrt(a), rb = Math.sqrt(1 - a), c1 = be[k] / rb, c2 = Math.sqrt(al[k]), sb = k ? Math.sqrt(be[k]) : 0;
      for (const p of P) { let mx = 0, my = 0, S = 0, mi = Infinity; for (const c of C) { const d = (p[0] - ra * c[0]) ** 2 + (p[1] - ra * c[1]) ** 2; if (d < mi) mi = d; } for (const c of C) { const d = (p[0] - ra * c[0]) ** 2 + (p[1] - ra * c[1]) ** 2, w = Math.exp((mi - d) / (2 * v)); S += w; mx += w * c[0]; my += w * c[1]; }
        const ex = -rb * (ra * mx / S - p[0]) / v, ey = -rb * (ra * my / S - p[1]) / v; p[0] = (p[0] - c1 * ex) / c2 + sb * r.normale(); p[1] = (p[1] - c1 * ey) / c2 + sb * r.normale(); }
      t0--;
    };
    const t = U.toile(zone, { ratio: .75, maxi: 430, titre: 'Nuage de points entre bruit et dessin' }, (c, w, h) => { const e = Math.min(w, h) / 4.4; c.fillStyle = CRAIE.jaune; for (const p of P) { c.beginPath(); c.arc(w / 2 + p[0] * e, h / 2 - p[1] * e, 2.4, 0, 6.3); c.fill(); } });
    const bilan = U.bilan(zone), reg = el('div', { class: 'reglages' }), bts = el('div', { class: 'boutons' });
    prep();
    const cur = U.curseur(reg, { nom: 'Niveau de bruit t', min: 0, max: T, pas: 1, val: 0, format: v => fr(v, 0) + ' / 200', change: v => { an.stop(); aller(v); dire(); } });
    const dire = () => { const a = t0 ? A[t0 - 1] : 1; bilan(`Il reste <b>${pct(Math.sqrt(a))}</b> du dessin et <b class="r">${pct(Math.sqrt(1 - a))}</b> de bruit (coefficients √A et √(1−A)). ${sens < 0 && t0 === 0 ? 'Le bruit est devenu un dessin tout neuf : aucun point n’est revenu à sa place d’origine.' : ''}`); t.maj(); };
    const an = U.boucle(() => { if (sens > 0) { if (t0 >= T) return false; aller(Math.min(T, t0 + 2)); } else { if (t0 <= 0) { reussi(); return false; } arriere(); if (t0 > 0) arriere(); } cur.mettre(t0); dire(); if (sens < 0 && t0 === 0) { reussi(); return false; } });
    U.choix(zone, ['Cœur', 'Sourire', 'Étoile'], 0, i => { an.stop(); forme = i; sens = 0; prep(); cur.mettre(0); dire(); });
    U.bouton(bts, 'Brouiller', () => { an.stop(); if (sens < 0) { prep(); } sens = 1; an.lancer(); }, true);
    U.bouton(bts, 'Passer le film à l’envers', () => { an.stop(); if (t0 < T) { P = P.map(() => [r.normale(), r.normale()]); t0 = T; } sens = -1; an.lancer(); });
    zone.append(reg, bts, el('p', { class: 'note' }, 'Ici, le bruit à enlever est calculé exactement. Dans une vraie IA, un réseau apprend à le deviner.')); dire();
    return () => { an.stop(); t.fermer(); };
  }
};

LABOS[13] = {
  titre: 'Le chiot et le trésor',
  mission: 'Fais remonter la valeur du trésor jusqu’à la case du chiot, puis continue jusqu’à ce que plus rien ne change. Touche une case pour poser ou enlever un mur.',
  creer(zone, reussi) {
    const L = 5, H = 5, dep = 20, but = 4, piege = 9; let murs = new Set([6, 7, 12, 17]), V, g = .9, gl = 0, tour = 0, fini = false;
    const g0 = el('div', { class: 'grille' }); zone.append(g0);
    const cs = [...Array(L * H)].map((_, i) => { const b = el('button', { type: 'button', onclick: () => { if ([dep, but, piege].includes(i)) return; murs.has(i) ? murs.delete(i) : murs.add(i); raz(); } }); g0.append(b); return b; });
    const D = [[0, -1, '↑'], [1, 0, '→'], [0, 1, '↓'], [-1, 0, '←']];
    const va = (i, d) => { const x = i % L + D[d][0], y = Math.floor(i / L) + D[d][1], j = y * L + x; return x < 0 || y < 0 || x >= L || y >= H || murs.has(j) ? i : j; };
    const gain = j => j === but ? 1 : j === piege ? -1 : g * V[j];
    const q = (i, d) => (1 - gl) * gain(va(i, d)) + gl / 2 * (gain(va(i, (d + 1) % 4)) + gain(va(i, (d + 3) % 4)));
    const libre = i => !murs.has(i) && i !== but && i !== piege;
    const bilan = U.bilan(zone);
    const maj = () => {
      cs.forEach((b, i) => {
        const v = V[i]; b.className = murs.has(i) ? 'mur' : i === but ? 'but' : i === piege ? 'piege' : ''; b.style.setProperty('--v', libre(i) ? borne(v, 0, 1).toFixed(3) : 0);
        const ds = D.map((_, d) => q(i, d)), m = Math.max(...ds), f = libre(i) && Math.abs(m) > 1e-9 ? D[ds.findIndex(x => x > m - 1e-9)][2] : '';
        b.innerHTML = murs.has(i) ? '' : i === but ? '<b>Trésor</b><small>+1</small>' : i === piege ? '<b>Piège</b><small>−1</small>' : `<b>${i === dep ? 'chiot ' : ''}${f || '·'}</b><small>${fr(v)}</small>`;
        b.setAttribute('aria-label', `Ligne ${Math.floor(i / L) + 1}, colonne ${i % L + 1} : ${murs.has(i) ? 'mur' : i === but ? 'trésor' : i === piege ? 'piège' : (i === dep ? 'chiot, ' : '') + 'valeur ' + fr(v)}`);
      });
      bilan(fini ? `Convergence après ${tour} tours. Le chiot attend <b>${fr(V[dep], 3)}</b> biscuit. ${V[dep] <= 1e-9 ? 'Aucun chemin sûr : ouvre un passage.' : 'Les flèches donnent le meilleur chemin.'}` : `Tour ${tour}. ${V[dep] > 0 ? 'La nouvelle du trésor est arrivée au chiot.' : 'Le chiot ne sait encore rien : la valeur avance d’une case par tour.'}`);
    };
    const raz = () => { V = Array(L * H).fill(0); tour = 0; fini = false; maj(); };
    const pas = () => { if (fini) return; const n = V.map((v, i) => libre(i) ? Math.max(...D.map((_, d) => q(i, d))) : 0), e = Math.max(...n.map((x, i) => Math.abs(x - V[i]))); if (e < 1e-4) { fini = true; if (V[dep] > 0) reussi(); } else { V = n; tour++; } };
    const reg = el('div', { class: 'reglages' }), bts = el('div', { class: 'boutons' });
    U.curseur(reg, { nom: 'Patience γ', min: .5, max: .99, pas: .01, val: g, change: v => { g = v; raz(); } });
    U.curseur(reg, { nom: 'Sol glissant', min: 0, max: .6, pas: .05, val: 0, format: v => pct(v), change: v => { gl = v; raz(); } });
    U.bouton(bts, 'Un tour', () => { pas(); maj(); }, true); U.bouton(bts, 'Jusqu’au bout', () => { for (let i = 0; i < 2000 && !fini; i++) pas(); maj(); }); U.bouton(bts, 'Oublier tout', raz);
    zone.append(reg, bts); raz();
  }
};

LABOS[14] = {
  titre: 'Devine le mot suivant',
  mission: 'Fais écrire au modèle une phrase d’au moins 8 mots. Compare une température basse et une température haute.',
  creer(zone, reussi) {
    const corpus = 'le chat dort sur le tapis . le chat mange la souris . le chien dort dans le jardin . le chien court après le chat . la souris mange le fromage . la souris court dans la cuisine . le petit chat boit du lait . le petit garçon mange une pomme . la petite fille lit un livre . la petite fille joue avec le chien . le garçon joue dans le jardin . le soleil brille dans le ciel . la lune brille dans la nuit . le dragon dort dans la montagne . le dragon mange le fromage du petit garçon . la fille lit un livre sur les dragons . un oiseau chante dans le jardin . un oiseau vole dans le ciel . le robot apprend à lire un livre . le robot apprend à jouer avec le chat . le robot compte les étoiles dans la nuit . la fille compte les pommes du jardin . le lait est dans la cuisine . le livre est sur la table . le chat est sur la table de la cuisine'.split(' ');
    const n1 = {}, n2 = {}, aj = (o, k, m) => { (o[k] ??= {})[m] = (o[k][m] || 0) + 1; };
    corpus.forEach((m, i) => { const a = corpus[i - 1] ?? '.', b = corpus[i - 2] ?? '.'; aj(n1, a, m); aj(n2, b + ' ' + a, m); });
    let mots = ['le'], T = 1, topp = 1; const r = hasard(Date.now() & 0xffffff);
    const lois = () => {
      const a = mots[mots.length - 1] ?? '.', b = mots[mots.length - 2] ?? '.', x = n1[a] || n1['.'], y = n2[b + ' ' + a] || {}, sx = Object.values(x).reduce((s, v) => s + v, 0), sy = Object.values(y).reduce((s, v) => s + v, 0);
      const l = Object.keys(x).map(m => [m, sy ? .35 * x[m] / sx + .65 * (y[m] || 0) / sy : x[m] / sx]), z = l.map(([m, p]) => [m, p ** (1 / T)]), s = z.reduce((q, e) => q + e[1], 0);
      const o = z.map(([m, p]) => [m, p / s]).sort((p, q) => q[1] - p[1]); let c = 0; const g = o.filter(e => { const garde = c < topp - 1e-9; c += e[1]; return garde; }), sg = g.reduce((q, e) => q + e[1], 0);
      return { tous: o, garde: new Map(g.map(([m, p]) => [m, p / sg])) };
    };
    const ph = el('p', { class: 'ecrit', 'aria-live': 'polite' }), ba = el('div', { class: 'barres' }); zone.append(ph, ba);
    const bilan = U.bilan(zone);
    const maj = () => {
      ph.textContent = mots.join(' ').replace(/ \./g, '.').replace(/(^|\. )([a-zà-ÿ])/g, (_, a, b) => a + b.toUpperCase());
      const { tous, garde } = lois(); ba.replaceChildren(...tous.slice(0, 7).map(([m]) => { const p = garde.get(m) || 0, b = el('button', { type: 'button', style: `--p:${p.toFixed(4)}`, onclick: () => ecrire(m) }, el('span', {}, m === '.' ? '(point final)' : m), el('b', {}, p ? pct(p, p < .1 ? 1 : 0) : 'écarté')); return b; }));
      const Hh = -[...garde.values()].reduce((s, p) => s + p * Math.log2(p), 0); bilan(`Hésitation du modèle : <b>${fr(Math.max(0, Hh))} bit</b>, comme s’il choisissait entre ${fr(2 ** Hh, 1)} mots équiprobables.`);
    };
    const ecrire = m => { mots.push(m); if (mots.length > 60) mots = mots.slice(-60); let k = 0, mx = 0; for (const x of mots) { k = x === '.' ? 0 : k + 1; mx = Math.max(mx, k); } if (mx >= 8) reussi(); maj(); };
    const tirer = () => { let u = r(); for (const [m, p] of lois().garde) { u -= p; if (u <= 0) return m; } return lois().tous[0][0]; };
    const reg = el('div', { class: 'reglages' }), bts = el('div', { class: 'boutons' });
    U.curseur(reg, { nom: 'Température τ', min: .1, max: 3, pas: .05, val: 1, change: v => { T = v; maj(); } });
    U.curseur(reg, { nom: 'Top-p', min: .1, max: 1, pas: .05, val: 1, change: v => { topp = v; maj(); } });
    U.bouton(bts, 'Tirer un mot', () => ecrire(tirer()), true); U.bouton(bts, 'Tirer 10 mots', () => { for (let i = 0; i < 10; i++) ecrire(tirer()); }); U.bouton(bts, 'Page blanche', () => { mots = ['le']; maj(); });
    zone.append(reg, bts, el('p', { class: 'note' }, 'Ce mini-modèle a lu 25 phrases et ne regarde que les deux derniers mots. Un vrai LLM lit tout le contexte.')); maj();
  }
};

LABOS[16] = {
  titre: 'Le sondage qui garde les secrets',
  mission: 'Chacun répond la vérité ou lance une pièce. Trouve un réglage où ε reste sous 1,2 et où l’erreur typique passe sous 3 points.',
  creer(zone, reussi) {
    let n = 200, v = .3, p = .5, est = [], rep = [], touche = false; const r = hasard(21);
    const sonde = () => { let o = 0; const l = []; for (let i = 0; i < n; i++) { const vrai = i < Math.round(v * n), dit = r() < p ? vrai : r() < .5; o += dit; if (l.length < 200) l.push([vrai, dit]); } rep = l; return (o / n - (1 - p) / 2) / p; };
    const eps = () => Math.log((1 + p) / (1 - p)), sig = () => { const q = p * v + (1 - p) / 2; return Math.sqrt(q * (1 - q) / n) / p; };
    const t = U.toile(zone, { ratio: .5, titre: 'Résultats estimés par des sondages répétés' }, (c, w, h) => {
      const R = U.repere(w, h, -.2, 1.2, 0, 1, 16), B = 70, H = Array(B).fill(0); est.forEach(e => { const b = Math.floor((e + .2) / 1.4 * B); if (b >= 0 && b < B) H[b]++; }); const m = Math.max(...H, 1), l = (w - 32) / B;
      H.forEach((k, i) => { c.fillStyle = CRAIE.bleu; c.fillRect(16 + i * l, h - 30 - k / m * (h - 66), l - 1, k / m * (h - 66)); });
      U.trait(c, [[16, h - 30], [w - 16, h - 30]], CRAIE.gris, 1); for (const k of [0, .25, .5, .75, 1]) U.texte(c, pct(k), R.X(k), h - 10, CRAIE.gris, 'center', 13);
      U.trait(c, [[R.X(v), 24], [R.X(v), h - 30]], CRAIE.jaune, 3); U.texte(c, 'vraie proportion', R.X(v) + (v > .6 ? -8 : 8), 20, CRAIE.jaune, v > .6 ? 'right' : 'left', 13);
    });
    const bilan = U.bilan(zone);
    const maj = () => { est = [...Array(300)].map(sonde); const s = sig(); bilan(`Chacun dit la vérité avec probabilité ${pct(p)}, sinon il répond au hasard : <b class="r">ε = ${fr(eps())}</b>. Plus ε est petit, mieux le secret est gardé.<br>Erreur typique du sondage : <b class="b">${fr(100 * s, 1)} points</b>. Dernier sondage : ${pct(est[299], 1)} pour une vraie valeur de ${pct(v)}.`); t.maj(); if (touche && eps() < 1.2 && s < .03) reussi(); };
    const reg = el('div', { class: 'reglages' }), ch = f => x => { f(x); touche = true; maj(); };
    U.curseur(reg, { nom: 'Personnes interrogées', min: 20, max: 5000, pas: 20, val: n, format: x => fr(x, 0), change: ch(x => { n = x; }) });
    U.curseur(reg, { nom: 'Part de réponses sincères', min: .05, max: .95, pas: .01, val: p, format: x => pct(x), change: ch(x => { p = x; }) });
    U.curseur(reg, { nom: 'Vraie proportion de oui', min: 0, max: 1, pas: .01, val: v, format: x => pct(x), change: ch(x => { v = x; }) });
    zone.append(reg, el('p', { class: 'note' }, 'Le graphique répète le même sondage 300 fois.')); maj(); return t.fermer;
  }
};

// Labo d'accueil : la bille qui descend.
LABOS.accueil = {
  creer(zone, reussi) {
    const f = x => .045 * x ** 4 - .55 * x * x + .32 * x + 2.35, d = x => .18 * x ** 3 - 1.1 * x + .32; let x = 3.55, eta = .12, ch = [x], prise = false, R;
    const t = U.toile(zone, { ratio: .56, maxi: 380, titre: 'Une bille sur un relief, qui descend vers le creux' }, (c, w, h) => {
      R = U.repere(w, h, -4.3, 4.3, -.35, 4.9, 6); const p = []; for (let i = 0; i <= 200; i++) { const u = -4.3 + 8.6 * i / 200; p.push([R.X(u), R.Y(f(u))]); }
      c.beginPath(); p.forEach(([a, b], i) => i ? c.lineTo(a, b) : c.moveTo(a, b)); c.lineTo(w, h); c.lineTo(0, h); c.closePath(); c.fillStyle = 'rgba(246,243,232,.08)'; c.fill(); U.trait(c, p, CRAIE.blanc, 4);
      ch.slice(0, -1).forEach(u => U.point(c, R.X(u), R.Y(f(u)), 4, CRAIE.jaune));
      const s = d(x), n = Math.hypot(1, s), k = 46; U.trait(c, [[R.X(x) - k / n * 1, R.Y(f(x)) + k * s / n * .62], [R.X(x) + k / n * 1, R.Y(f(x)) - k * s / n * .62]], CRAIE.bleu, 3);
      U.point(c, R.X(x), R.Y(f(x)), 13, CRAIE.rose, CRAIE.blanc); U.texte(c, 'hauteur = erreur', w / 2, 22, CRAIE.gris, 'center'); U.texte(c, 'position du bouton', w - 12, h - 10, CRAIE.gris, 'right');
    });
    const bilan = U.bilan(zone);
    const maj = () => { bilan(`Erreur : <b>${fr(f(x))}</b>. Pente : <b class="b">${fr(d(x))}</b>. ${Math.abs(d(x)) < .03 ? (x > 0 ? 'Tu es dans un creux… mais est-ce le plus profond ?' : 'Bravo, c’est le creux le plus profond.') : d(x) > 0 ? 'La pente monte à droite : on va à gauche.' : 'La pente monte à gauche : on va à droite.'}`); t.maj(); };
    const pas = () => { x = borne(x - eta * d(x), -4.2, 4.2); ch.push(x); if (ch.length > 60) ch.shift(); maj(); };
    const poser = e => { x = borne(R.xi(t.pos(e)[0]), -4.2, 4.2); ch = [x]; maj(); };
    t.cv.style.touchAction = 'pan-y'; t.cv.addEventListener('pointerdown', e => { prise = true; t.cv.setPointerCapture(e.pointerId); poser(e); }); t.cv.addEventListener('pointermove', e => prise && poser(e)); for (const v of ['pointerup', 'pointercancel']) t.cv.addEventListener(v, () => { prise = false; });
    const reg = el('div', { class: 'reglages' }), bts = el('div', { class: 'boutons' });
    U.curseur(reg, { nom: 'Taille du pas', min: .02, max: 1.4, pas: .02, val: eta, change: v => { eta = v; } });
    U.bouton(bts, 'Faire un pas', pas, true); U.bouton(bts, 'Dix pas', () => { for (let i = 0; i < 10; i++) pas(); }); zone.append(bts, reg); for (let i = 0; i < 3; i++) { x -= eta * d(x); ch.push(x); } maj(); return t.fermer;
  }
};

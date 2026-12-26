// Labos des chapitres 1 à 5.
// Contrat d'un labo : { titre, mission, creer(zone, reussi) } ; creer peut renvoyer une fonction de nettoyage.

LABOS[1] = {
  titre: 'La machine qui déforme l’espace',
  mission: 'Règle les quatre nombres pour écraser le carré jaune en un simple trait. Regarde ce que devient le déterminant.',
  creer(zone, reussi) {
    const m = { a: 2, b: 1, c: 1, d: 2 };
    let touche = false;
    const t = U.toile(zone, { ratio: .72, titre: 'Grille transformée par une matrice deux par deux' }, (c, w, h) => {
      const e = Math.min(w, h) / 9, X = x => w / 2 + x * e, Y = y => h / 2 - y * e;
      const T = (x, y) => [X(m.a * x + m.b * y), Y(m.c * x + m.d * y)];
      for (let i = -5; i <= 5; i++) {
        U.trait(c, [[X(i), 0], [X(i), h]], CRAIE.fin, 1); U.trait(c, [[0, Y(i)], [w, Y(i)]], CRAIE.fin, 1);
        U.trait(c, [T(i, -5), T(i, 5)], 'rgba(143,208,255,.45)', 1.2); U.trait(c, [T(-5, i), T(5, i)], 'rgba(143,208,255,.45)', 1.2);
      }
      c.beginPath(); [[0, 0], [1, 0], [1, 1], [0, 1]].forEach(([x, y], i) => i ? c.lineTo(...T(x, y)) : c.moveTo(...T(x, y))); c.closePath();
      c.fillStyle = 'rgba(255,217,90,.35)'; c.fill(); c.strokeStyle = CRAIE.jaune; c.lineWidth = 2.5; c.stroke();
      const tr = m.a + m.d, det = m.a * m.d - m.b * m.c, D = tr * tr - 4 * det;
      if (D >= 0) for (const s of D < 1e-9 ? [1] : [1, -1]) {
        const l = (tr + s * Math.sqrt(D)) / 2;
        let v = Math.abs(m.b) > 1e-9 ? [m.b, l - m.a] : Math.abs(m.c) > 1e-9 ? [l - m.d, m.c] : s > 0 === m.a >= m.d ? [1, 0] : [0, 1];
        const n = Math.hypot(...v); v = v.map(x => x / n);
        U.trait(c, [[X(-9 * v[0]), Y(-9 * v[1])], [X(9 * v[0]), Y(9 * v[1])]], CRAIE.gris, 1.2, [4, 6]);
        U.fleche(c, X(0), Y(0), X(l * v[0]), Y(l * v[1]), CRAIE.rose);
      }
      U.fleche(c, X(0), Y(0), ...T(1, 0), CRAIE.blanc); U.fleche(c, X(0), Y(0), ...T(0, 1), CRAIE.blanc);
    });
    const bilan = U.bilan(zone);
    const reg = el('div', { class: 'reglages' }), bts = el('div', { class: 'boutons' });
    const maj = () => {
      const det = m.a * m.d - m.b * m.c, tr = m.a + m.d, D = tr * tr - 4 * det;
      const vp = D >= -1e-9 ? `${fr((tr + Math.sqrt(Math.max(D, 0))) / 2)} et ${fr((tr - Math.sqrt(Math.max(D, 0))) / 2)}` : 'aucune réelle : la machine fait tourner toutes les flèches';
      bilan(`Déterminant : <b>${fr(det)}</b>. La surface du carré est multipliée par ${fr(Math.abs(det))}${det < -1e-9 ? ', et la figure est retournée' : ''}.<br>Valeurs propres : <b>${vp}</b>${D >= -1e-9 ? ' (flèches roses : elles ne tournent pas)' : ''}.`);
      t.maj();
      if (touche && Math.abs(det) < .05 && Math.hypot(m.a, m.b, m.c, m.d) > .5) reussi();
    };
    const cs = {};
    for (const [k, n] of [['a', 'En haut à gauche'], ['b', 'En haut à droite'], ['c', 'En bas à gauche'], ['d', 'En bas à droite']])
      cs[k] = U.curseur(reg, { nom: n, min: -3, max: 3, pas: .1, val: m[k], format: v => fr(v, 1), change: v => { m[k] = v; touche = true; maj(); } });
    const mettre = (a, b, c, d) => { Object.assign(m, { a, b, c, d }); for (const k in cs) cs[k].mettre(m[k]); touche = false; maj(); };
    U.bouton(bts, 'Étirer', () => mettre(2, 0, 0, .5)); U.bouton(bts, 'Tourner', () => mettre(.8, -.6, .6, .8));
    U.bouton(bts, 'Pencher', () => mettre(1, 1, 0, 1)); U.bouton(bts, 'Miroir', () => mettre(-1, 0, 0, 1)); U.bouton(bts, 'Ne rien faire', () => mettre(1, 0, 0, 1));
    zone.append(reg, bts); maj();
    return t.fermer;
  }
};

LABOS[2] = {
  titre: 'La faute remonte la chaîne',
  mission: 'Le réseau devrait répondre 1. Fais des pas de descente jusqu’à ce que l’erreur passe sous 0,01.',
  creer(zone, reussi) {
    const s = { x: 1, w1: 2, w2: -1, y: 1, eta: .1 }; let hist = [], pas = 0;
    const chaine = el('div', { class: 'chaine' }); zone.append(chaine);
    const t = U.toile(zone, { ratio: .32, maxi: 170, titre: 'Courbe de l’erreur au fil des pas' }, (c, w, h) => {
      const mx = Math.max(...hist, .1), R = U.repere(w, h, 0, Math.max(20, hist.length - 1), 0, mx, 24);
      U.trait(c, [[R.X(0), R.Y(0)], [w - 12, R.Y(0)]], CRAIE.gris, 1);
      U.trait(c, hist.map((v, i) => [R.X(i), R.Y(v)]), CRAIE.jaune, 3);
      hist.forEach((v, i) => U.point(c, R.X(i), R.Y(v), 3, CRAIE.jaune));
      U.texte(c, 'erreur L', 26, 16, CRAIE.jaune); U.texte(c, 'nombre de pas', w - 14, h - 6, CRAIE.gris, 'right');
    });
    const bilan = U.bilan(zone);
    const calc = () => {
      const z = s.w1 * s.x, a = Math.max(0, z), yh = s.w2 * a, L = .5 * (yh - s.y) ** 2, d = yh - s.y, da = d * s.w2, dz = z > 0 ? da : 0;
      return { z, a, yh, L, d, da, dz, g1: dz * s.x, g2: d * a };
    };
    const maj = () => {
      const r = calc();
      const cases = [['entrée x', fr(s.x), ''], ['z = w₁·x', fr(r.z), fr(r.dz)], ['a = ReLU(z)', fr(r.a), fr(r.da)], ['ŷ = w₂·a', fr(r.yh), fr(r.d)], ['L = ½(ŷ−y)²', fr(r.L, 3), '1']];
      chaine.innerHTML = cases.map(([n, v, g]) => `<div><small>${n}</small><b>${v}</b><i>${g === '' ? '' : 'faute ' + g}</i></div>`).join('');
      bilan(`∂L/∂w₁ = <b>${fr(r.g1)}</b> et ∂L/∂w₂ = <b>${fr(r.g2)}</b>. ${r.z <= 0 ? 'Le neurone est éteint (z ≤ 0) : plus aucun gradient ne passe. Augmente w₁·x pour le réveiller.' : r.L < .01 ? 'La réponse est presque parfaite.' : `Pour réduire l’erreur, il faut ${r.g1 > 0 ? 'baisser' : 'monter'} w₁ et ${r.g2 > 0 ? 'baisser' : 'monter'} w₂.`}`);
      t.maj();
    };
    const reg = el('div', { class: 'reglages' }), bts = el('div', { class: 'boutons' });
    const raz = () => { hist = [calc().L]; pas = 0; maj(); };
    const cs = {
      w1: U.curseur(reg, { nom: 'Poids w₁', min: -3, max: 3, pas: .01, val: s.w1, change: v => { s.w1 = v; raz(); } }),
      w2: U.curseur(reg, { nom: 'Poids w₂', min: -3, max: 3, pas: .01, val: s.w2, change: v => { s.w2 = v; raz(); } }),
      x: U.curseur(reg, { nom: 'Entrée x', min: -2, max: 2, pas: .1, val: s.x, change: v => { s.x = v; raz(); } }),
      e: U.curseur(reg, { nom: 'Taille du pas η', min: .01, max: .6, pas: .01, val: s.eta, change: v => { s.eta = v; } })
    };
    const avancer = () => {
      const r = calc(); s.w1 = borne(s.w1 - s.eta * r.g1, -50, 50); s.w2 = borne(s.w2 - s.eta * r.g2, -50, 50); pas++;
      cs.w1.mettre(s.w1); cs.w2.mettre(s.w2); const L = calc().L; hist.push(L); if (hist.length > 120) hist.shift(); maj();
      if (L < .01 && pas > 0) reussi();
    };
    U.bouton(bts, 'Un pas de descente', avancer, true); U.bouton(bts, 'Dix pas', () => { for (let i = 0; i < 10; i++) avancer(); });
    U.bouton(bts, 'Recommencer', () => { Object.assign(s, { w1: 2, w2: -1, x: 1 }); cs.w1.mettre(2); cs.w2.mettre(-1); cs.x.mettre(1); raz(); });
    zone.append(reg, bts); raz();
    return t.fermer;
  }
};

LABOS[3] = {
  titre: 'L’alarme et les 1 000 nuits',
  mission: 'Chaque point est une nuit. Trouve des réglages où une alarme qui sonne a plus de 80 % de chances d’être vraie.',
  creer(zone, reussi) {
    const s = { r: .01, d: .9, f: .09 }; let touche = false;
    const n = () => { const v = Math.round(1000 * s.r), vp = Math.round(v * s.d), fp = Math.round((1000 - v) * s.f); return { v, vp, fp }; };
    const t = U.toile(zone, { ratio: .66, titre: 'Mille nuits, dont celles où l’alarme sonne' }, (c, w, h) => {
      const col = w < 520 ? 40 : 50, lig = 1000 / col, e = Math.min((w - 8) / col, (h - 8) / lig), x0 = (w - e * col) / 2, y0 = (h - e * lig) / 2, { v, vp, fp } = n();
      for (let i = 0; i < 1000; i++) {
        const x = x0 + (i % col + .5) * e, y = y0 + (Math.floor(i / col) + .5) * e;
        if (i < vp) U.point(c, x, y, e * .42, CRAIE.jaune); else if (i < v) U.point(c, x, y, e * .34, null, CRAIE.jaune);
        else if (i < v + fp) U.point(c, x, y, e * .42, CRAIE.rose); else U.point(c, x, y, e * .16, CRAIE.gris);
      }
    });
    const bilan = U.bilan(zone), reg = el('div', { class: 'reglages' });
    const maj = () => {
      const { v, vp, fp } = n(), p = s.r * s.d / (s.r * s.d + (1 - s.r) * s.f);
      bilan(`L’alarme sonne ${vp + fp} nuits : <b class="j">${vp} vraies</b> et <b class="r">${fp} fausses</b>${v - vp ? `, et elle rate ${v - vp} cambriolage${v - vp > 1 ? 's' : ''} (cercles vides)` : ''}.<br>Quand elle sonne, la probabilité d’un vrai cambriolage est <b>${Number.isFinite(p) ? pct(p, 1) : 'indéfinie'}</b>.`);
      t.maj(); if (touche && p > .8) reussi();
    };
    const ch = k => v => { s[k] = v; touche = true; maj(); };
    U.curseur(reg, { nom: 'Fréquence des cambriolages', min: .005, max: .5, pas: .005, val: s.r, format: v => pct(v, 1), change: ch('r') });
    U.curseur(reg, { nom: 'Vrais cambriolages détectés', min: .3, max: 1, pas: .01, val: s.d, format: v => pct(v), change: ch('d') });
    U.curseur(reg, { nom: 'Nuits calmes où elle sonne', min: 0, max: .3, pas: .005, val: s.f, format: v => pct(v, 1), change: ch('f') });
    zone.append(reg); maj(); return t.fermer;
  }
};

LABOS[4] = {
  titre: 'Mesurer la surprise',
  mission: 'En jaune, la réalité. En bleu, ce que tu crois. Tire les barres bleues jusqu’à ce que la surprise en trop (KL) passe sous 0,02 bit.',
  creer(zone, reussi) {
    const noms = ['chat', 'chien', 'lapin', 'dragon']; let p = [.5, .25, .2, .05], q = [.1, .2, .3, .4], prise = null, touche = false;
    const norm = a => { const s = a.reduce((x, y) => x + y, 0); return a.map(x => x / s); }, lg = Math.log2;
    let geo;
    const t = U.toile(zone, { ratio: .62, titre: 'Barres de probabilité réelles et supposées, déplaçables' }, (c, w, h) => {
      const l = (w - 20) / 4, b = Math.min(l * .34, 60), bas = h - 34, haut = 26; geo = { l, b, bas, haut };
      noms.forEach((n, i) => {
        const x = 10 + l * (i + .5);
        [[p, CRAIE.jaune, -1], [q, CRAIE.bleu, 1]].forEach(([d, col, k]) => {
          const y = bas - d[i] * (bas - haut), x0 = k < 0 ? x - b - 3 : x + 3;
          c.fillStyle = col; c.globalAlpha = .85; c.fillRect(x0, y, b, bas - y); c.globalAlpha = 1;
          U.trait(c, [[x0, y], [x0 + b, y]], CRAIE.blanc, 3); U.texte(c, fr(100 * d[i], 0), x0 + b / 2, y - 7, col, 'center', 13);
        });
        U.texte(c, n, x, h - 11, CRAIE.blanc, 'center');
      });
      U.trait(c, [[8, bas], [w - 8, bas]], CRAIE.gris, 1);
    });
    const bilan = U.bilan(zone);
    const maj = () => {
      const H = -p.reduce((s, x) => s + (x > 0 ? x * lg(x) : 0), 0), CE = -p.reduce((s, x, i) => s + (x > 0 ? x * lg(q[i]) : 0), 0), KL = CE - H;
      bilan(`Surprise inévitable H(p) : <b class="j">${fr(H)} bit</b>. Surprise que tu subis H(p, q) : <b>${fr(CE)} bit</b>.<br>Surprise en trop KL : <b class="r">${fr(Math.max(0, KL), 3)} bit</b>.`);
      t.maj(); if (touche && KL < .02) reussi();
    };
    const bouger = e => {
      const [x, y] = t.pos(e), v = borne((geo.bas - y) / (geo.bas - geo.haut), .01, .97), d = prise.d === 'p' ? p : q, i = prise.i;
      const reste = 1 - d[i], nv = d.map((a, j) => j === i ? v : reste > 1e-6 ? a * (1 - v) / reste : (1 - v) / 3).map(a => Math.max(a, .004));
      if (prise.d === 'p') p = norm(nv); else q = norm(nv); touche = true; maj();
    };
    t.cv.style.touchAction = 'none';
    t.cv.addEventListener('pointerdown', e => { const [x] = t.pos(e), i = borne(Math.floor((x - 10) / geo.l), 0, 3); prise = { i, d: x < 10 + geo.l * (i + .5) ? 'p' : 'q' }; t.cv.setPointerCapture(e.pointerId); bouger(e); });
    t.cv.addEventListener('pointermove', e => prise && bouger(e));
    for (const ev of ['pointerup', 'pointercancel']) t.cv.addEventListener(ev, () => { prise = null; });
    const bts = el('div', { class: 'boutons' });
    U.bouton(bts, 'Réalité équilibrée', () => { p = [.25, .25, .25, .25]; maj(); }); U.bouton(bts, 'Réalité presque certaine', () => { p = [.94, .02, .02, .02]; maj(); });
    U.bouton(bts, 'Croire que tout se vaut', () => { q = [.25, .25, .25, .25]; maj(); }); U.bouton(bts, 'Recommencer', () => { p = [.5, .25, .2, .05]; q = [.1, .2, .3, .4]; maj(); });
    zone.append(bts); maj(); return t.fermer;
  }
};

LABOS[5] = {
  titre: 'La bille dans la vallée',
  mission: 'Atteins le fond (erreur sous 0,001) en 40 pas au plus, avec une vallée au moins 10 fois plus raide dans un sens. Touche le tableau pour choisir le départ.',
  creer(zone, reussi) {
    const s = { eta: .1, k: 10, b: 0 }; let dep = [-4.2, 1.6], ch, v;
    const f = ([x, y]) => .5 * (x * x + s.k * y * y);
    let R;
    const t = U.toile(zone, { ratio: .58, titre: 'Lignes de niveau et trajet de la descente' }, (c, w, h) => {
      const e = w / 11; R = { X: x => w / 2 + x * e, Y: y => h / 2 - y * e, e };
      for (const n of [.05, .3, 1, 2.5, 5, 9, 14, 21, 30]) { c.beginPath(); c.ellipse(w / 2, h / 2, Math.sqrt(2 * n) * e, Math.sqrt(2 * n / s.k) * e, 0, 0, 2 * Math.PI); c.strokeStyle = CRAIE.fin; c.lineWidth = 1.6; c.stroke(); }
      U.trait(c, ch.map(([x, y]) => [R.X(borne(x, -50, 50)), R.Y(borne(y, -50, 50))]), CRAIE.jaune, 2);
      ch.forEach(([x, y], i) => U.point(c, R.X(x), R.Y(y), i === ch.length - 1 ? 8 : 3, i === ch.length - 1 ? CRAIE.rose : CRAIE.jaune));
      U.texte(c, 'fond', w / 2 + 8, h / 2 + 5, CRAIE.gris, 'left', 13);
    });
    const bilan = U.bilan(zone);
    const maj = () => {
      const p = ch[ch.length - 1], L = f(p), n = ch.length - 1;
      bilan(`${n} pas. Erreur : <b>${L > 1e6 ? 'explosion !' : fr(L, L < .1 ? 5 : 3)}</b>. ${s.b === 0 ? `Limite de stabilité ici : η = ${fr(2 / s.k)}${s.eta > 2 / s.k + 1e-9 ? '. <b class="r">Ton pas est trop grand.</b>' : '.'}` : 'Avec l’inertie, la bille prend de l’élan.'}`);
      t.maj(); if (n > 0 && n <= 40 && L < .001 && s.k >= 10 && f(dep) > 3) reussi();
    };
    const raz = () => { ch = [[...dep]]; v = [0, 0]; maj(); };
    const pas = () => { const p = ch[ch.length - 1]; if (f(p) > 1e9) return; v = [s.b * v[0] + p[0], s.b * v[1] + s.k * p[1]]; ch.push([p[0] - s.eta * v[0], p[1] - s.eta * v[1]]); };
    t.cv.addEventListener('click', e => { const [x, y] = t.pos(e); dep = [(x - t.w / 2) / R.e, (t.h / 2 - y) / R.e]; raz(); });
    const reg = el('div', { class: 'reglages' }), bts = el('div', { class: 'boutons' });
    U.curseur(reg, { nom: 'Taille du pas η', min: .01, max: .4, pas: .01, val: s.eta, change: x => { s.eta = x; raz(); } });
    U.curseur(reg, { nom: 'Raideur de la vallée κ', min: 1, max: 20, pas: 1, val: s.k, format: x => fr(x, 0), change: x => { s.k = x; raz(); } });
    U.curseur(reg, { nom: 'Inertie β', min: 0, max: .95, pas: .05, val: 0, change: x => { s.b = x; raz(); } });
    U.bouton(bts, 'Un pas', () => { pas(); maj(); }, true); U.bouton(bts, 'Dix pas', () => { for (let i = 0; i < 10; i++) pas(); maj(); }); U.bouton(bts, 'Revenir au départ', raz);
    zone.append(reg, bts); raz(); return t.fermer;
  }
};

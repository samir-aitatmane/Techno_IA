// Petite boîte à outils partagée par tous les labos.
// Aucun framework : chaque labo reçoit un élément vide et le remplit.

const CRAIE = { blanc: '#f6f3e8', jaune: '#ffd95a', rose: '#ff9db0', bleu: '#8fd0ff', orange: '#ffb16b', gris: 'rgba(246,243,232,.45)', fin: 'rgba(246,243,232,.16)' };
const POLICE = '"Atkinson Hyperlegible", system-ui, sans-serif';

const fr = (x, n = 2) => Number.isFinite(x) ? x.toLocaleString('fr-FR', { minimumFractionDigits: n, maximumFractionDigits: n }).replace('-', '−') : '∞';
const pct = (x, n = 0) => fr(100 * x, n) + ' %';
const borne = (x, a, b) => Math.max(a, Math.min(b, x));
const el = (balise, attrs = {}, ...enfants) => {
  const e = document.createElement(balise);
  for (const [k, v] of Object.entries(attrs)) {
    if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
    else if (k === 'html') e.innerHTML = v;
    else if (v !== false && v != null) e.setAttribute(k, v);
  }
  e.append(...enfants.filter(x => x != null));
  return e;
};

// Générateur pseudo-aléatoire à graine : les mêmes données à chaque visite.
function hasard(graine = 1) {
  let s = graine >>> 0;
  const u = () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  u.normale = () => Math.sqrt(-2 * Math.log(1 - u())) * Math.cos(2 * Math.PI * u());
  return u;
}

// Résout Ax = b par élimination de Gauss avec pivot (petites matrices).
function resoudre(A, b) {
  const n = b.length, M = A.map((l, i) => [...l, b[i]]);
  for (let i = 0; i < n; i++) {
    let p = i;
    for (let j = i + 1; j < n; j++) if (Math.abs(M[j][i]) > Math.abs(M[p][i])) p = j;
    [M[i], M[p]] = [M[p], M[i]];
    for (let j = i + 1; j < n; j++) {
      const f = M[j][i] / M[i][i];
      for (let k = i; k <= n; k++) M[j][k] -= f * M[i][k];
    }
  }
  const x = Array(n).fill(0);
  for (let i = n - 1; i >= 0; i--) {
    let s = M[i][n];
    for (let k = i + 1; k < n; k++) s -= M[i][k] * x[k];
    x[i] = s / M[i][i];
  }
  return x;
}

const U = {
  // Curseur avec son étiquette et sa valeur affichée.
  curseur(parent, { nom, min, max, pas, val, format = v => fr(v), change }) {
    const id = 'c-' + nom.toLowerCase().normalize('NFD').replace(/[^a-z0-9]+/g, '-') + '-' + parent.childElementCount;
    const sortie = el('output', { for: id }, format(val));
    const entree = el('input', { type: 'range', id, min, max, step: pas, value: val });
    entree.addEventListener('input', () => { sortie.textContent = format(+entree.value); change(+entree.value); });
    parent.append(el('div', { class: 'curseur' }, el('label', { for: id }, nom), sortie, entree));
    return { mettre(v) { entree.value = v; sortie.textContent = format(v); }, get valeur() { return +entree.value; } };
  },
  bouton(parent, texte, action, principal = false) {
    const b = el('button', { type: 'button', class: principal ? 'principal' : '', onclick: action }, texte);
    parent.append(b);
    return b;
  },
  // Groupe de boutons où un seul est actif.
  choix(parent, noms, actif, action) {
    const g = el('div', { class: 'choix', role: 'group' });
    const bs = noms.map((n, i) => {
      const b = el('button', { type: 'button', 'aria-pressed': String(i === actif) }, n);
      b.addEventListener('click', () => { bs.forEach((c, j) => c.setAttribute('aria-pressed', String(i === j))); action(i); });
      return b;
    });
    g.append(...bs); parent.append(g);
    return g;
  },
  // Canvas net sur tous les écrans, redessiné quand la largeur change.
  toile(parent, { ratio = .6, maxi = 460, titre }, dessin) {
    const cv = el('canvas', { role: 'img', 'aria-label': titre });
    parent.append(cv);
    const c = cv.getContext('2d');
    let w = 0, h = 0;
    const maj = () => {
      if (!w) return;
      const d = Math.min(devicePixelRatio || 1, 2);
      c.setTransform(d, 0, 0, d, 0, 0);
      c.clearRect(0, 0, w, h);
      c.font = '14px ' + POLICE; c.lineCap = 'round'; c.lineJoin = 'round'; c.textAlign = 'left'; c.textBaseline = 'alphabetic';
      dessin(c, w, h);
    };
    const ro = new ResizeObserver(() => {
      const l = cv.clientWidth; if (!l || l === w) return;
      w = l; h = Math.round(Math.min(maxi, w * ratio));
      const d = Math.min(devicePixelRatio || 1, 2);
      cv.style.height = h + 'px'; cv.width = w * d; cv.height = h * d;
      maj();
    });
    ro.observe(cv);
    return { cv, maj, fermer: () => ro.disconnect(), pos: e => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; }, get w() { return w; }, get h() { return h; } };
  },
  // Repère : renvoie les fonctions de passage données -> pixels et l'inverse.
  repere(w, h, x0, x1, y0, y1, m = 14) {
    const X = x => m + (x - x0) / (x1 - x0) * (w - 2 * m), Y = y => h - m - (y - y0) / (y1 - y0) * (h - 2 * m);
    return { X, Y, xi: p => x0 + (p - m) / (w - 2 * m) * (x1 - x0), yi: p => y0 + (h - m - p) / (h - 2 * m) * (y1 - y0) };
  },
  point(c, x, y, r, col, contour) { c.beginPath(); c.arc(x, y, r, 0, 2 * Math.PI); if (col) { c.fillStyle = col; c.fill(); } if (contour) { c.strokeStyle = contour; c.lineWidth = 2; c.stroke(); } },
  trait(c, pts, col, ep = 2, tirets = []) { c.beginPath(); pts.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.strokeStyle = col; c.lineWidth = ep; c.setLineDash(tirets); c.stroke(); c.setLineDash([]); },
  fleche(c, x0, y0, x1, y1, col, ep = 3) {
    const a = Math.atan2(y1 - y0, x1 - x0), t = 9;
    if (Math.hypot(x1 - x0, y1 - y0) < 3) return;
    U.trait(c, [[x0, y0], [x1, y1]], col, ep);
    U.trait(c, [[x1 - t * Math.cos(a - .5), y1 - t * Math.sin(a - .5)], [x1, y1], [x1 - t * Math.cos(a + .5), y1 - t * Math.sin(a + .5)]], col, ep);
  },
  texte(c, s, x, y, col = CRAIE.blanc, al = 'left', taille = 14) { c.font = taille + 'px ' + POLICE; c.fillStyle = col; c.textAlign = al; c.fillText(s, x, y); },
  // Zone de résultats lue par les lecteurs d'écran.
  bilan(parent) { const p = el('p', { class: 'bilan', 'aria-live': 'polite' }); parent.append(p); return html => { p.innerHTML = html; }; },
  // Boucle d'animation qui s'arrête proprement.
  boucle(pas) { let id = 0, on = false; const f = () => { if (!on) return; if (pas() === false) { on = false; return; } id = requestAnimationFrame(f); }; return { lancer() { if (!on) { on = true; id = requestAnimationFrame(f); } }, stop() { on = false; cancelAnimationFrame(id); }, get active() { return on; } }; }
};

window.LABOS = {};

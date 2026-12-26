// Navigation, progression, démonstrations guidées et quiz.
{
  const page = document.getElementById('page'), CLE = 'maths-ia-v1';
  const VUES = [['image', 'Comprendre'], ['labo', 'Manipuler'], ['demo', 'Démontrer'], ['quiz', 'Se tester'], ['cours', 'Cours complet']];
  const A_FAIRE = ['image', 'labo', 'demo', 'quiz'];
  let acquis = {}, nettoyer = null;
  try { acquis = JSON.parse(localStorage.getItem(CLE)) || {}; } catch { acquis = {}; }

  const taches = n => CHAPITRES[n].lecture ? ['cours'] : A_FAIRE;
  const fait = (n, v) => !!acquis[n]?.[v];
  const total = Object.keys(CHAPITRES).reduce((s, n) => s + taches(n).length, 0);
  const nbFaits = () => Object.keys(CHAPITRES).reduce((s, n) => s + taches(n).filter(v => fait(n, v)).length, 0);
  const sauver = () => { try { localStorage.setItem(CLE, JSON.stringify(acquis)); } catch { /* navigation privée : la progression ne sera pas gardée */ } };
  const compteur = () => { const n = nbFaits(); document.getElementById('compte').textContent = `${n} / ${total}`; document.getElementById('jauge').style.width = 100 * n / total + '%'; };

  // Transforme $...$ et $$...$$ en formules.
  const tex = (s, bloc) => katex.renderToString(s, { displayMode: bloc, throwOnError: false, strict: false });
  const tx = s => s.replace(/\$\$([\s\S]+?)\$\$|\$([^$]+?)\$/g, (_, b, l) => b ? tex(b, true) : tex(l, false));
  const melange = t => { const a = [...t]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  function reussir(n, v) {
    if (fait(n, v)) return;
    (acquis[n] ??= {})[v] = 1; sauver(); compteur();
    document.querySelectorAll('.onglets a').forEach(a => { if (a.dataset.v === v) a.classList.add('fait'); });
  }
  const suite = (n, v) => {
    const i = VUES.findIndex(x => x[0] === v), nx = VUES[i + 1];
    const lien = nx && !CHAPITRES[n].lecture ? [`#ch${n}-${nx[0]}`, `Suite : ${nx[1].toLowerCase()}`] : CHAPITRES[+n + 1] ? [`#ch${+n + 1}`, `Chapitre ${+n + 1} : ${CHAPITRES[+n + 1].nom}`] : ['#parcours', 'Retour au parcours'];
    return el('p', { class: 'suite' }, el('a', { href: lien[0], class: 'bouton' }, lien[1]));
  };

  function accueil() {
    const prochain = Object.keys(CHAPITRES).find(n => taches(n).some(v => !fait(n, v))) ?? 1;
    page.innerHTML = `
      <section class="tableau accueil"><div class="large">
        <div class="mots"><h1>Les maths de l’IA, pas à pas</h1>
          <p>Une IA est une fonction à millions de boutons. Apprendre, c’est tourner les boutons pour que l’erreur descende.</p>
          <p>Pose la bille où tu veux et fais-la descendre.</p>
          <p><a class="bouton craie" href="#ch${prochain}">${nbFaits() ? `Reprendre au chapitre ${prochain}` : 'Commencer le chapitre 1'}</a></p></div>
        <div class="labo" id="labo-accueil"></div></div></section>
      <section class="cahier"><div class="large">
        <h2 id="titre-methode">Quatre étapes par chapitre</h2>
        <ol class="gestes"><li><b>Comprendre</b> l’idée grâce à une image concrète.</li><li><b>Manipuler</b> un labo interactif, avec un objectif à atteindre.</li><li><b>Démontrer</b> le résultat, une étape à la fois.</li><li><b>Se tester</b> avec quatre questions.</li></ol>
        <p>Le dernier onglet donne accès au cours complet : définitions, démonstrations, exemples calculés et exercices.</p>
        <h2 id="parcours">Le parcours</h2>
        ${ETAGES.map(e => `<div class="etage"><h3>${e.nom}</h3><p>${e.phrase}</p><ul>${e.ch.map(n => { const c = CHAPITRES[n], t = taches(n), k = t.filter(v => fait(n, v)).length; return `<li><a href="#ch${n}"><span class="num">${n}</span><span class="nom">${c.nom}<small>${c.sous}</small></span><span class="pas" aria-label="${k} sur ${t.length} faits">${t.map(v => `<i class="${fait(n, v) ? 'fait' : ''}"></i>`).join('')}</span></a></li>`; }).join('')}</ul></div>`).join('')}
        <h2>Ressources complémentaires</h2>
        <p>Le <a href="#cours0">mode d’emploi et les notations</a>, puis le <a href="#cours17">programme sur 12 semaines et les livres</a>.</p>
        <p class="discret">Ta progression reste dans ce navigateur. <button type="button" class="lien" id="effacer">Tout effacer</button></p>
      </div></section>`;
    nettoyer = LABOS.accueil.creer(document.getElementById('labo-accueil'), () => {});
    const b = document.getElementById('effacer'); let sur = false;
    b.onclick = () => { if (!sur) { sur = true; b.textContent = 'Confirmer : effacer ma progression'; return; } acquis = {}; sauver(); compteur(); accueil(); };
  }

  function entete(n, v) {
    const c = CHAPITRES[n];
    page.innerHTML = `<header class="tableau titre"><div class="etroit"><p><a href="#parcours">Parcours</a></p><h1>${n}. ${c.nom}</h1><p class="sous">${c.sous}</p></div></header>
      ${c.lecture ? '' : `<nav class="onglets" aria-label="Étapes du chapitre"><div>${VUES.map(([k, t]) => `<a href="#ch${n}-${k}" data-v="${k}" class="${fait(n, k) ? 'fait' : ''}"${k === v ? ' aria-current="page"' : ''}>${t}</a>`).join('')}</div></nav>`}
      <section class="cahier"><div class="etroit" id="corps"></div></section>`;
    page.querySelector('.onglets [aria-current]')?.scrollIntoView({ inline: 'center', block: 'nearest' });
    return document.getElementById('corps');
  }

  const vues = {
    image(n, z) {
      const c = CHAPITRES[n];
      z.innerHTML = `<h2>L’image</h2>${c.image.map(p => `<p class="histoire">${p}</p>`).join('')}
        <h2>La formule à retenir</h2><div class="formule">${tex(c.idee[0], true)}</div><p>${c.idee[1]}</p>
        <h2>Trois mots nouveaux</h2><dl>${c.mots.map(([m, d]) => `<div><dt>${m}</dt><dd>${d}</dd></div>`).join('')}</dl>`;
      const b = el('button', { type: 'button', class: 'principal' }, fait(n, 'image') ? 'Déjà compris' : 'J’ai compris');
      b.onclick = () => { reussir(n, 'image'); location.hash = `ch${n}-labo`; };
      z.append(el('p', { class: 'suite' }, b));
    },
    labo(n, z) {
      const l = LABOS[n];
      z.innerHTML = `<h2>${l.titre}</h2><p class="mission"><b>Ta mission.</b> ${l.mission}</p><p class="gagne" role="status" ${fait(n, 'labo') ? '' : 'hidden'}>Mission réussie. Continue à jouer avec les réglages, ou passe à la suite.</p>`;
      const d = el('div', { class: 'labo ardoise' }); z.append(d);
      const f = l.creer(d, () => { z.querySelector('.gagne').hidden = false; reussir(n, 'labo'); });
      z.append(suite(n, 'labo')); return f;
    },
    demo(n, z) {
      const d = CHAPITRES[n].demo; let i = 0, erreurs = 0;
      z.innerHTML = `<h2>${d.titre}</h2><div class="enonce">${tx(d.enonce)}</div><div class="ardoise preuve" aria-live="polite"><p class="note">Ta démonstration s’écrira ici.</p></div><div id="question"></div>`;
      const pr = z.querySelector('.preuve'), qz = z.querySelector('#question');
      const montrer = () => {
        if (i === d.etapes.length) {
          reussir(n, 'demo');
          qz.innerHTML = `<p class="gagne">Démonstration terminée${erreurs ? ` avec ${erreurs} hésitation${erreurs > 1 ? 's' : ''}` : ' sans aucune erreur'}. Essaie maintenant de la réécrire sur une feuille, sans regarder.</p>`;
          const b = el('button', { type: 'button' }, 'La refaire'); b.onclick = () => vues.demo(n, z); qz.append(b, suite(n, 'demo')); return;
        }
        const e = d.etapes[i];
        qz.innerHTML = `<p class="etape">Étape ${i + 1} sur ${d.etapes.length}</p><p class="q">${tx(e.q)}</p>`;
        const g = el('div', { class: 'reponses' }), av = el('p', { class: 'avis', role: 'status' });
        melange([[e.bon, 1], ...e.faux.map(f => [f, 0])]).forEach(([t, ok]) => {
          const b = el('button', { type: 'button', html: tx(t) });
          b.onclick = () => {
            if (!ok) { erreurs++; b.disabled = true; b.classList.add('non'); av.textContent = 'Pas cette fois. Relis la dernière ligne du tableau et essaie une autre piste.'; return; }
            if (i === 0) pr.innerHTML = '';
            pr.append(el('div', { class: 'ligne', html: `${tx(e.ligne)}<p>${tx(e.dit)}</p>` })); i++; montrer();
            const l = pr.lastElementChild; l.scrollIntoView({ block: 'nearest' });
          };
          g.append(b);
        });
        qz.append(g, av);
      };
      montrer();
    },
    quiz(n, z) {
      const Q = CHAPITRES[n].quiz; let ok = 0, vu = 0;
      z.innerHTML = '<h2>Quatre questions</h2><p>Il faut au moins trois bonnes réponses pour valider le chapitre.</p>';
      const fin = el('div', { role: 'status' });
      Q.forEach(([q, bon, faux, dit], k) => {
        const f = el('fieldset', {}, el('legend', { html: `${k + 1}. ${tx(q)}` })), g = el('div', { class: 'reponses' }), av = el('p', { class: 'avis', role: 'status' });
        const bs = melange([bon, ...faux]).map(t => {
          const b = el('button', { type: 'button', html: tx(t) });
          b.onclick = () => {
            const j = t === bon; vu++; if (j) ok++; bs.forEach(x => { x.b.disabled = true; if (x.t === bon) x.b.classList.add('oui'); }); if (!j) b.classList.add('non');
            av.innerHTML = `<b>${j ? 'Exact.' : 'Non.'}</b> ${tx(dit)}`;
            if (vu === Q.length) { const r = ok >= 3; if (r) reussir(n, 'quiz'); fin.innerHTML = `<p class="${r ? 'gagne' : 'avis'}">${ok} sur ${Q.length}. ${r ? 'Chapitre validé.' : 'Relis le labo et la démonstration, puis recommence.'}</p>`; const re = el('button', { type: 'button' }, 'Recommencer le quiz'); re.onclick = () => { vues.quiz(n, z); scrollTo(0, 0); }; fin.append(re, suite(n, 'quiz')); }
          };
          return { b, t };
        });
        g.append(...bs.map(x => x.b)); f.append(g, av); z.append(f);
      });
      z.append(fin);
    },
    async cours(n, z) {
      z.innerHTML = '<p>Ouverture du cours…</p>';
      try { await charger(n); } catch { z.innerHTML = '<p>Le cours n’a pas pu être chargé. Vérifie ta connexion, puis recharge la page.</p>'; return; }
      if (!z.isConnected) return;
      z.innerHTML = window.COURS[n]; z.classList.add('long');
      z.querySelectorAll('.tex').forEach(s => { s.innerHTML = tex(s.textContent, true); s.classList.add('defile'); });
      z.querySelectorAll('pre').forEach(p => { const b = el('button', { type: 'button', class: 'copier' }, 'Copier'), t = p.textContent; b.onclick = () => navigator.clipboard.writeText(t).then(() => { b.textContent = 'Copié'; }, () => { b.textContent = 'Copie refusée'; }); p.before(b); });
      const hs = [...z.querySelectorAll('h3')];
      if (hs.length > 3) { const s = el('select', { id: 'aller', 'aria-label': 'Aller à une section' }, el('option', { value: '' }, 'Aller à une section…'), ...hs.map((h, i) => el('option', { value: i }, h.textContent))); s.onchange = () => { if (s.value !== '') hs[s.value].scrollIntoView(); }; z.prepend(el('p', { class: 'aller' }, s)); }
      if (CHAPITRES[n]) { if (CHAPITRES[n].lecture) { const b = el('button', { type: 'button', class: 'principal' }, 'J’ai fait les exercices'); b.onclick = () => { reussir(n, 'cours'); b.textContent = 'C’est noté'; }; z.append(el('p', { class: 'suite' }, b)); } z.append(suite(n, 'cours')); }
    }
  };

  // Les cours sont chargés à la demande, par une balise script (fonctionne aussi sans serveur).
  function charger(n) {
    if (window.COURS?.[n]) return Promise.resolve();
    return new Promise((ok, non) => { const s = el('script', { src: `cours/ch${String(n).padStart(2, '0')}.js` }); s.onload = ok; s.onerror = non; document.head.append(s); });
  }

  function route() {
    if (typeof nettoyer === 'function') nettoyer(); nettoyer = null;
    const h = location.hash.slice(1), m = h.match(/^ch(\d+)(?:-(\w+))?$/), libre = h.match(/^cours(0|17)$/);
    if (m && CHAPITRES[m[1]]) {
      const n = m[1], v = CHAPITRES[n].lecture ? 'cours' : vues[m[2]] ? m[2] : 'image';
      document.title = `${CHAPITRES[n].nom}, les maths de l’IA`;
      const z = entete(n, v); const f = vues[v](n, z); if (typeof f === 'function') nettoyer = f; scrollTo(0, 0);
    } else if (libre) {
      page.innerHTML = `<header class="tableau titre"><div class="etroit"><p><a href="#parcours">Parcours</a></p><h1>${libre[1] === '0' ? 'Mode d’emploi' : 'Programme et livres'}</h1></div></header><section class="cahier"><div class="etroit" id="corps"></div></section>`;
      vues.cours(+libre[1], document.getElementById('corps')); scrollTo(0, 0);
    } else { document.title = 'Les maths de l’IA'; accueil(); if (h === 'parcours') document.getElementById('parcours').scrollIntoView(); else scrollTo(0, 0); }
  }
  addEventListener('hashchange', route); compteur(); route();
}

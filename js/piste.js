// Piste qui défile, comparaison des gestes, bulles et confettis.
// Tous les fichiers de js/ partagent la même portée et sont chargés dans l'ordre indiqué dans index.html.
'use strict';
/* ---------- Piste qui défile ---------- */
const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;
const tok = n => getComputedStyle(document.documentElement).getPropertyValue(n).trim();
const COL = {}; const loadCol = () => { for (const k of ['a', 'b', 'fg', 'muted', 'line', 'panel', 'panel-2', 'ok', 'mid', 'bad', 'xp', 'bg', 'ink', 'on-fg',
  'ecran', 'ecran-couloir', 'ecran-grille', 'ecran-grille-fort', 'ecran-joue', 'ecran-pastille', 'a-clair', 'b-clair']) COL[k] = tok('--' + k); COL.font = tok('--sans'); COL.disp = tok('--display'); };
// Couleur nommée (#rrggbb) rendue transparente, pour les dégradés du canvas
const hexA = (hex, a) => { const m = /^#([0-9a-f]{6})$/i.exec(hex); return m ? `rgba(${parseInt(m[1].slice(0, 2), 16)},${parseInt(m[1].slice(2, 4), 16)},${parseInt(m[1].slice(4, 6), 16)},${a})` : hex; };
function rr(g, x, y, w, h, r){ g.beginPath(); if (g.roundRect) g.roundRect(x, y, w, h, r); else g.rect(x, y, w, h); }
// Repère d'un geste sur la piste. Sans repères (à l'oreille, Mode Expert) : rien devant la ligne, même pour un geste déjà
// fait (son repère montrerait où tombe la phrase) ; il réapparaît, avec sa note, une fois que la ligne l'a dépassé.
const markShown = (hide, v, b, st) => !hide || (!!st && v <= b);

/* ---------- Lot 94 : la piste, écran d'un logiciel DJ ----------
   À la place des barres pleines (« Corps », « Outro »…), la forme d'onde de chaque morceau, lue dans son propre son : le pic
   (couche pâle), le niveau moyen (couche à la couleur de la platine) et les basses (le cœur clair). Les parties du morceau
   gardent leur rôle : pleine dans la partie à fond, plus pâle ailleurs, leur nom dans une pastille. Tant que le son n'est pas
   chargé (avant la partie), la forme est dessinée d'après la partie (grosse caisse sur chaque temps, plus haute à fond, sans
   grosse caisse dans le break). Ce qui est déjà joué s'assombrit. Le chapitre 3 a les mêmes formes que les autres (lot 70 :
   « les mêmes que partout ailleurs »). Géométrie : PISTE (les couloirs de A et de B, la marge des lettres). */
const PISTE = { yA: 46, yB: 124, H: 58, G0: 46 };
const ONDE_PAS = .005;   // une case de la forme d'onde toutes les 5 ms de morceau
const ondeCache = new WeakMap();
// La forme d'onde d'un son (AudioBuffer), calculée une fois : { pic, moy, bas, n }, chaque valeur entre 0 et 1
function ondeDe(buf){
  if (!buf || typeof buf.getChannelData !== 'function' || !(buf.duration > 0)) return null;
  let o = ondeCache.get(buf); if (o) return o;
  const sr = buf.sampleRate, per = Math.max(1, Math.round(sr * ONDE_PAS)), L = buf.getChannelData(0), R = buf.numberOfChannels > 1 ? buf.getChannelData(1) : L;
  const n = Math.max(1, Math.ceil(L.length / per)), pic = new Float32Array(n), moy = new Float32Array(n), bas = new Float32Array(n);
  const kb = 1 - Math.exp(-2 * Math.PI * 150 / sr); let lp = 0;   // les basses : un filtre passe-bas à 150 Hz
  for (let i = 0, j = 0; i < n; i++){
    let p = 0, q = 0, qb = 0, c = 0; const fin = Math.min(L.length, j + per);
    for (; j < fin; j++, c++){ const x = (L[j] + R[j]) * .5, ax = x < 0 ? -x : x; if (ax > p) p = ax; q += x * x; lp += kb * (x - lp); qb += lp * lp; }
    pic[i] = p; moy[i] = c ? Math.sqrt(q / c) : 0; bas[i] = c ? Math.sqrt(qb / c) : 0;
  }
  // chaque mesure ramenée à son 98e centile (un son plus fort qu'un autre ne déborde pas du couloir)
  for (const a of [pic, moy, bas]){ const t = Float32Array.from(a).sort(), ref = t[Math.floor((t.length - 1) * .98)] || 1; for (let i = 0; i < n; i++) a[i] = Math.min(1, a[i] / ref); }
  o = { pic, moy, bas, n }; ondeCache.set(buf, o); return o;
}
// Le plus fort de la forme d'onde entre les secondes s0 et s1 du morceau (dans r : pic, moyen, basses)
function ondeLit(o, s0, s1, r){
  let i0 = Math.floor(Math.min(s0, s1) / ONDE_PAS), i1 = Math.floor(Math.max(s0, s1) / ONDE_PAS);
  r[0] = r[1] = r[2] = 0; if (i1 < 0 || i0 >= o.n) return r;
  i0 = Math.max(0, i0); i1 = Math.min(o.n - 1, i1);
  for (let i = i0; i <= i1; i++){ if (o.pic[i] > r[0]) r[0] = o.pic[i]; if (o.moy[i] > r[1]) r[1] = o.moy[i]; if (o.bas[i] > r[2]) r[2] = o.bas[i]; }
  return r;
}
// La seconde du morceau de la platine k à l'instant t de l'horloge audio (en avant comme en arrière) ; null si elle est arrêtée
function ondeSon(k, t){
  const d = deck[k]; if (d.ancP == null || !d.joue || !d.buf) return null;
  return t >= d.ancT ? plPos(k, t) : d.ancP - (d.ancT - t) * (d.rate || 1);
}
// Forme dessinée d'après la partie (le son n'est pas encore là) : le caractère de chaque partie, d'après son nom
const ONDE_GENRE = {
  'Corps': { n: 1, fond: .4, kick: 1, hat: .5 }, 'Drop': { n: 1, fond: .4, kick: 1, hat: .5 },
  'Outro': { n: .8, fond: .2, kick: 1, hat: .4 }, 'Outro (mélodie)': { n: .8, fond: .3, kick: 1, hat: .3 },
  'Intro': { n: .72, fond: .06, kick: 1, hat: .32 }, 'Intro courte': { n: .72, fond: .06, kick: 1, hat: .32 }, 'Intro (mélodie)': { n: .74, fond: .2, kick: 1, hat: .3 },
  'Intro (avec basse)': { n: .78, fond: .24, kick: 1, hat: .32 }, 'Intro avec basse': { n: .78, fond: .24, kick: 1, hat: .32 }, "Fin d'intro": { n: .76, fond: .14, kick: 1, hat: .4 },
  'Break': { n: .62, fond: .42, kick: 0, hat: .2 }
};
const ondeGenre = (lab, fort) => ONDE_GENRE[lab] || (fort ? ONDE_GENRE.Corps : ONDE_GENRE.Outro);
const ondeHash = i => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const ondeBruit = v => { const i = Math.floor(v), f = v - i, s = f * f * (3 - 2 * f); return ondeHash(i) * (1 - s) + ondeHash(i + 1) * s; };
function ondeImaginee(v, G, graine){
  const f = v - Math.floor(v), kick = G.kick ? Math.exp(-f * 6) : 0, hat = Math.exp(-Math.abs(f - .5) * 20) * G.hat;
  return Math.min(1, G.n * (G.fond + kick * .5 + hat * .28 + ondeBruit(v * 4 + graine) * .18 + ondeBruit(v * .5 + graine * 3) * .12));
}
/* Dessine un morceau entre les x a et z d'un couloir. o : { a, z, y, H, k ('A' ou 'B'), alpha, V (x → temps de piste),
   et soit son (temps de piste → seconde du morceau, ou null) avec buf (le son), soit genre + dep (forme imaginée, temps 0 en dep) } */
// Un point toutes les ONDE_PX px (gardien du lot 94 : sur un PC très lent, un point par pixel faisait tomber la partie à
// 32 images par seconde) ; les tableaux sont gardés d'un dessin à l'autre au lieu d'être recréés à chaque image.
const ONDE_PX = 2, ondeVals = [0, 0, 0];
let ondeP1 = new Float32Array(1024), ondeP2 = new Float32Array(1024), ondeP3 = new Float32Array(1024);
function pisteOnde(g, o){
  const w = g.canvas.clientWidth || g.canvas.width, a = Math.max(Math.floor(o.a), PISTE.G0), z = Math.min(Math.ceil(o.z), w); if (z - a < 2 || !(o.alpha > 0)) return;
  const n = Math.ceil((z - a) / ONDE_PX), X = i => Math.min(z, a + i * ONDE_PX);
  if (ondeP1.length < n + 1){ const t = 2 * (n + 1); ondeP1 = new Float32Array(t); ondeP2 = new Float32Array(t); ondeP3 = new Float32Array(t); }
  const P1 = ondeP1, P2 = ondeP2, P3 = ondeP3;
  const data = o.son && o.buf ? ondeDe(o.buf) : null, graine = o.k === 'A' ? 0 : 50;
  for (let i = 0; i <= n; i++){
    P1[i] = P2[i] = P3[i] = 0;
    const v = o.V(X(i));
    if (data){ const s0 = o.son(v); if (s0 == null) continue; let s1 = o.son(o.V(X(i) + ONDE_PX)); if (s1 == null || Math.abs(s1 - s0) > .25) s1 = s0 + .015 * ONDE_PX;
      ondeLit(data, s0, s1, ondeVals); P1[i] = ondeVals[0]; P2[i] = Math.min(ondeVals[0], ondeVals[1] * .82); P3[i] = ondeVals[2] * .5; }
    else if (o.genre){ const x = ondeImaginee(v - (o.dep || 0), o.genre, graine); P1[i] = x; P2[i] = x * .74; P3[i] = x * .3; }
  }
  const mid = o.y + o.H / 2, half = o.H / 2, col = o.k === 'A' ? COL.a : COL.b, clair = o.k === 'A' ? COL['a-clair'] : COL['b-clair'];
  const couche = (T, fill, al) => { g.globalAlpha = al * o.alpha; g.fillStyle = fill; g.beginPath(); g.moveTo(a, mid);
    for (let i = 0; i <= n; i++) g.lineTo(X(i), mid - T[i] * half);
    for (let i = n; i >= 0; i--) g.lineTo(X(i), mid + T[i] * half); g.closePath(); g.fill(); };
  couche(P1, col, .32); couche(P2, col, 1); couche(P3, clair, .95);
  g.globalAlpha = 1;
}
// Le nom d'une partie, dans une petite pastille en haut à gauche de la partie (rien s'il n'y a pas la place). Traduit avant
// d'être mis en capitales (langue.js traduit le texte écrit sur le canvas, mais pas une fois en capitales). Peu de place
// (téléphone de 360 px, lot 71 : « Drop » doit se lire) : les lettres se resserrent, et une partie coupée par le bord droit
// peut aller jusqu'au bord. Une pastille qui tomberait sur la ligne MAINTENANT passe juste après elle (gardien du lot 94 : sur
// téléphone, la ligne traversait « CORPS »).
let pisteNow = null;   // le x de la ligne MAINTENANT du dessin en cours (drawHighway)
function pistePastille(g, x0, y, t, col, xMax){
  const w = g.canvas.clientWidth || g.canvas.width, ls = 'letterSpacing' in g, fin = Math.min(xMax, w) - (xMax > w ? 1 : 4);
  g.font = '800 10px ' + COL.font; t = trCapitales(t);
  for (const [esp, marge] of [[1, 7], [0, 5]]){
    if (ls) g.letterSpacing = esp + 'px';
    const tw = g.measureText(t).width + marge * 2;
    const x = pisteNow != null && x0 < pisteNow && x0 + tw > pisteNow - 4 ? pisteNow + 8 : x0;
    if (x + tw <= fin){ g.fillStyle = COL['ecran-pastille']; rr(g, x, y, tw, 18, 5); g.fill(); g.fillStyle = col; g.textAlign = 'left'; g.fillText(t, x + marge, y + 13); break; }
  }
  if (ls) g.letterSpacing = '0px';
}
// Le fond d'un couloir entre les x a et z, redessiné quand une boucle efface ce qui était dessous (chapitre 6)
function pisteCouloir(g, a, z, y, H){ const x = Math.max(a, PISTE.G0); if (z - x < 1) return; g.clearRect(x, y - 3, z - x, H + 6); g.fillStyle = COL['ecran-couloir']; g.fillRect(x, y - 3, z - x, H + 6); }
// La seconde du morceau de B, s'il était lancé au temps de piste L depuis son repère (sa boucle de sécurité comprise)
function pisteSonB(l, L){ const [ls, le] = l.bLoop || [64, 128], c = l.bCue || 0;
  return v => { let sb = c + v - L; if (sb >= le && le > ls) sb = ls + (sb - ls) % (le - ls); return sb * P; }; }

function drawHighway(b){
  if (!COL.a) loadCol();
  const cv = $('hw'), g = cv.getContext('2d'), dpr = window.devicePixelRatio || 1, w = cv.clientWidth, h = cv.clientHeight;
  if (cv.width !== Math.round(w * dpr) || cv.height !== Math.round(h * dpr)){ cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr); }
  g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, w, h);
  const hitX = Math.max(90, w * .22), ppb = (w - hitX) / 22, X = v => hitX + (v - b) * ppb, V = x => b + (x - hitX) / ppb;
  pisteNow = hitX;
  const { yA, yB, H, G0 } = PISTE, ls = 'letterSpacing' in g;
  const l = LESSONS[li];
  // les deux couloirs
  for (const y of [yA, yB]){ g.fillStyle = COL['ecran-couloir']; rr(g, G0, y - 3, w - G0 - 4, H + 6, 8); g.fill(); }
  if (l.set) encDessine(g, w, h, hitX, (w - hitX) / 40, yA, yB, H);   // chapitre 7 : la piste du set (set.js), 40 temps devant pour voir la phrase suivante
  else {
  // la grille des temps, dans les couloirs (les mesures plus marquées)
  for (let v = Math.floor(V(G0)); v <= b + 24; v++){
    if (v < START - 4 || v > END + 4) continue; const x = Math.round(X(v)); if (x < G0) continue;
    const bar = v % 4 === 0, ph = v % 32 === 0;
    g.fillStyle = ph || bar ? COL['ecran-grille-fort'] : COL['ecran-grille']; g.globalAlpha = ph ? 1 : bar ? .55 : 1;
    for (const y of [yA, yB]) g.fillRect(x, y - 3, 1, H + 6);
    g.globalAlpha = 1;
  }
  const L = run && run.launch !== null ? run.launch : (l.autoLaunch ? l.launchBeat : null);
  // le son de chaque platine au temps de piste v : la vraie position de la platine qui joue
  const tPiste = v => run.t0 + (v - START) * P;
  const sonDe = k => run && deck[k].buf && deck[k].joue ? { buf: deck[k].buf, son: v => ondeSon(k, tPiste(v)) } : null;
  const sA = sonDe('A'), sB = sonDe('B');
  // une partie de morceau : sa forme d'onde, un trait à son début, son nom
  const partie = (from, to, y, k, fort, lab, o = {}) => { const a = X(from), z = X(to); if (z < G0 || a > w) return;
    const fantome = !!o.fantome, src = o.src || null;
    pisteOnde(g, { a: a + 1, z: z - 1, y, H, k, V, alpha: fantome ? (fort ? .3 : .2) : fort ? 1 : .55,
      buf: src && src.buf, son: src && src.son, genre: ondeGenre(lab, fort), dep: o.dep || 0 });
    if (a > G0 && !fantome){ g.fillStyle = COL.fg; g.globalAlpha = .3; g.fillRect(Math.round(a), y - 3, 1, H + 6); g.globalAlpha = 1; }
    if (!o.sansNom) pistePastille(g, Math.max(a + 6, G0 + 6), y + 4, lab, fort ? (k === 'A' ? COL.a : COL.b) : COL.muted, z);
  };
  let legende = null;   // le texte bleu « B partira ici » / « B si tu le lances maintenant » et sa place
  if (l.wave){
    // Chapitre 3 (lot 70) : les parties tirées de la structure des morceaux (l.A, l.B), comme partout ailleurs
    for (const [f, t, lab, s] of ch3BlocsA(l)) partie(f, t, yA, 'A', s, lab, { src: sA });
    const bl = ch3BlocsB(l);
    if (L !== null){ const src = sB || (run && run.bBuf ? { buf: run.bBuf, son: pisteSonB(l, L) } : null); for (const [f, t, lab, s] of bl) partie(L + f, L + t, yB, 'B', s, lab, { src, dep: L }); }
    else {   // pas encore lancé : B, pâle, là où il tomberait si on le lançait maintenant (sans trahir le bon moment)
      const src = run && run.bBuf ? { buf: run.bBuf, son: pisteSonB(l, b) } : null;
      for (const [f, t, lab, s] of bl) partie(b + f, b + t, yB, 'B', s, lab, { fantome: true, src, dep: b });
      // sous la piste de B à côté de MAINTENANT ; sur téléphone (piste de 190 px, pas de place dessous) : entre A et B (lot 71)
      const dessous = yB + H + 18 <= h - 4; legende = ['B si tu le lances maintenant', dessous ? hitX + 56 : hitX + 8, dessous ? yB + H + 17 : yB - 8]; }
  } else {
    for (const [f, t, s, lab] of (l.blocsA || [[16, 32, true, 'Corps'], [32, 128, false, 'Outro']])) partie(f, t, yA, 'A', s, lab, { src: sA });   // blocsA : chapitre 6
    if (L !== null){ const src = sB || (run && run.bBuf ? { buf: run.bBuf, son: pisteSonB(l, L) } : null), o = { src, dep: L };
      if (l.bCue >= 64) partie(L, L + 160, yB, 'B', true, 'Drop', o);
      else if (l.bCue){ partie(L, L + 64 - l.bCue, yB, 'B', false, 'Fin d\'intro', o); partie(L + 64 - l.bCue, L + 160, yB, 'B', true, 'Drop', o); }
      else { partie(L, L + 64, yB, 'B', false, l.bBass ? 'Intro (avec basse)' : 'Intro', o); partie(L + 64, L + 160, yB, 'B', true, 'Drop', o); } }
    else if (!(run ? run.expert : expertOn())){
      const src = run && run.bBuf ? { buf: run.bBuf, son: pisteSonB(l, l.launchBeat) } : null;
      partie(l.launchBeat, l.launchBeat + 64, yB, 'B', false, l.bBass ? 'Intro (avec basse)' : 'Intro', { fantome: true, src, dep: l.launchBeat, sansNom: true });   // « B partira ici » le dit
      const a = X(l.launchBeat); if (a < w - 60) legende = ['B partira ici', Math.max(a + 30, 8), null]; }
  }
  if (l.hc) hcDessine(g, X, b, yA, yB, H, w, hitX, V);   // chapitre 6 : boucles, fin de A, hot cue qui attend (sous les repères)
  // ce qui est déjà joué s'assombrit (comme dans rekordbox)
  g.fillStyle = COL['ecran-joue']; g.fillRect(G0, 0, hitX - G0, h - 30);
  if (legende){
    if (legende[2] == null) pistePastille(g, legende[1] - 6, yB + H / 2 - 9, legende[0], COL.b, w);
    else { g.fillStyle = COL.b; g.font = '700 12px ' + COL.font; g.textAlign = 'left'; g.fillText(legende[0], legende[1], legende[2]); } }
  // gestes à faire
  // Brouillard « à l'oreille » ; en Expert, pas de brouillard mais aucun repère ni « B partira ici »
  const fog = run && run.ear, hide = fog || (run ? !!run.expert : expertOn());
  if (fog){ g.save(); const gr = g.createLinearGradient(hitX + 6, 0, hitX + 90, 0); gr.addColorStop(0, hexA(COL.ecran, 0)); gr.addColorStop(1, hexA(COL.ecran, 1)); g.fillStyle = gr; g.fillRect(hitX + 6, 0, w, h);
    g.font = '700 13px ' + COL.font; const tx = 'Repères masqués : écoute', tw = g.measureText(tx).width + 24; g.fillStyle = COL.fg; rr(g, w - tw - 12, 12, tw, 26, 13); g.fill(); g.fillStyle = COL['on-fg']; g.textAlign = 'left'; g.fillText(tx, w - tw, 30); g.restore(); }
  // un trait à travers le couloir, la pastille du geste, son nom
  for (const [v, lab, lane] of l.targets){
    if (!markShown(hide, v, b, run && run.status[lab])) continue;
    if (l.wave && !(run && run.demo)) continue;
    const x = X(v); if (x < -80 || x > w + 80) continue;
    const st = run ? run.status[lab] : null, col = st === 'ok' ? COL.ok : st === 'mid' ? COL.mid : st === 'bad' || st === 'late' ? COL.bad : COL.fg;
    const y = lane === 'A' ? yA + H / 2 : lane === 'B' ? yB + H / 2 : (yA + yB + H) / 2;
    const t0 = lane === 'B' ? yB - 3 : yA - 3, t1 = lane === 'A' ? yA + H + 3 : yB + H + 3;
    g.fillStyle = col; g.globalAlpha = .85; g.fillRect(Math.round(x) - 1, t0, 2, t1 - t0); g.globalAlpha = 1;
    g.beginPath(); g.arc(x, y, 14, 0, Math.PI * 2); g.fill(); g.lineWidth = 4; g.strokeStyle = COL.ecran; g.stroke();
    g.fillStyle = COL.ink; g.font = '900 13px ' + COL.font; g.textAlign = 'center'; g.fillText(st === 'ok' ? '✓' : st ? '!' : '◆', x, y + 5);
    g.font = '800 12px ' + COL.disp; if (ls) g.letterSpacing = '1px';
    g.fillStyle = col; g.fillText(lab, x, lane === 'A' ? 30 : yB + H + 19); if (ls) g.letterSpacing = '0px';
  }
  }
  // couloirs nommés (sur une marge qui masque ce qui défile dessous)
  g.fillStyle = COL.ecran; g.fillRect(0, 0, G0 - 2, h);
  for (const [y, lab, col] of [[yA, 'A', COL.a], [yB, 'B', COL.b]]){ g.fillStyle = col; g.beginPath(); g.arc(23, y + H / 2, 12, 0, Math.PI * 2); g.fill();
    g.fillStyle = COL.ink; g.font = '800 14px ' + COL.disp; g.textAlign = 'center'; g.fillText(lab, 23, y + H / 2 + 5); }
  // la ligne MAINTENANT, avec ses deux pointes (après la marge : sur téléphone, son nom déborde dessus)
  g.fillStyle = COL.fg; g.fillRect(hitX - 1, 12, 2, h - 40);
  g.beginPath(); g.moveTo(hitX - 7, 8); g.lineTo(hitX + 7, 8); g.lineTo(hitX, 16); g.closePath(); g.fill();
  g.font = '800 11px ' + COL.font; if (ls) g.letterSpacing = '1px';
  const mw = g.measureText('MAINTENANT').width + 18; rr(g, hitX - mw / 2, h - 26, mw, 20, 6); g.fill();
  g.fillStyle = COL['on-fg']; g.textAlign = 'center'; g.fillText('MAINTENANT', hitX, h - 12); if (ls) g.letterSpacing = '0px';
}
const SHORT = { midA: 'MID A', faderA: 'Fader A', faderB: 'Fader B', lowA: 'LOW A', lowB: 'LOW B', cfxA: 'Filtre A', echo: 'Écho' };
const FK = { midA: 'ma', faderA: 'fa', faderB: 'fb', lowA: 'la', lowB: 'lb', cfxA: 'ca', echo: 'ec' };
let cmpLast = null;   // dernier schéma demandé, redessiné quand on ouvre « Voir mon geste »
function drawCompare(fr, i, launch){
  cmpLast = [fr, i, launch];
  if (!COL.a) loadCol();
  const lanes = LESSONS[i].user.slice().concat(LESSONS[i].btn), showLaunch = !LESSONS[i].autoLaunch, cv = $('cmp');
  const H = 10 + (showLaunch ? 46 : 0) + lanes.length * 58 + 18; cv.style.height = H + 'px';
  const dpr = window.devicePixelRatio || 1, w = cv.clientWidth; cv.width = Math.round(w * dpr); cv.height = Math.round(H * dpr);
  const g = cv.getContext('2d'); g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, w, H);
  const L0 = 66, X = v => L0 + (v - START) / (END - START) * (w - L0 - 10);
  // repères de temps dans la partie seulement (lot 47 : certains niveaux ne durent plus que 24 temps)
  const pas = END - START > 48 ? 32 : 16;
  for (let v = Math.ceil(START / pas) * pas; v <= END; v += pas){ g.strokeStyle = COL.line; g.lineWidth = 1; g.beginPath(); g.moveTo(X(v), 6); g.lineTo(X(v), H - 16); g.stroke();
    g.fillStyle = COL.muted; g.font = '500 11px ' + COL.font; g.textAlign = 'center'; g.fillText('temps ' + v, X(v), H - 3); }
  let y = 10;
  const label = (t, yy) => { g.fillStyle = COL.muted; g.font = '600 12px ' + COL.font; g.textAlign = 'left'; g.fillText(t, 6, yy); };
  if (showLaunch){
    label('Lancer B', y + 22);
    const yy = y + 18, dia = (x, fill, col) => { g.beginPath(); g.moveTo(x, yy - 10); g.lineTo(x + 10, yy); g.lineTo(x, yy + 10); g.lineTo(x - 10, yy); g.closePath(); if (fill){ g.fillStyle = col; g.fill(); } else { g.strokeStyle = col; g.lineWidth = 2; g.setLineDash([3, 3]); g.stroke(); g.setLineDash([]); } };
    dia(X(LESSONS[i].launchBeat), false, COL.fg);
    if (launch !== null){ dia(X(launch), true, COL.b); if (launch !== LESSONS[i].launchBeat){ g.fillStyle = COL.b; g.font = '600 12px ' + COL.font; g.textAlign = 'center'; const e = launch - LESSONS[i].launchBeat; g.fillText(Number.isInteger(launch) ? `toi : ${Math.abs(e)} temps trop ${e > 0 ? 'tard' : 'tôt'}` : `toi : ${Math.abs(msOf(e))} ms trop ${e > 0 ? 'tard' : 'tôt'}`, X(launch), yy + 26); } }
    else { g.fillStyle = COL.bad; g.font = '600 12px ' + COL.font; g.textAlign = 'left'; g.fillText('pas lancé', X(LESSONS[i].launchBeat) + 16, yy + 4); }
    y += 46;
  }
  for (const k of lanes){
    const top = y, bot = y + 44, Y = v => bot - v * 40;
    label(SHORT[k], top + 26);
    g.fillStyle = COL['panel-2']; g.globalAlpha = .5; g.fillRect(L0, top, w - L0 - 10, 44); g.globalAlpha = 1;
    g.strokeStyle = COL.fg; g.lineWidth = 2; g.setLineDash([5, 4]); g.beginPath();
    for (let b = START; b <= END; b += .5){ const yv = Y(ideal(k, b, i)); b === START ? g.moveTo(X(b), yv) : g.lineTo(X(b), yv); } g.stroke(); g.setLineDash([]);
    g.strokeStyle = k === 'echo' ? COL.xp : k.endsWith('A') ? COL.a : COL.b; g.lineWidth = 3; g.lineJoin = 'round'; g.beginPath();
    fr.forEach((f, j) => { const yv = Y(f[FK[k]]); j ? g.lineTo(X(f.b), yv) : g.moveTo(X(f.b), yv); }); g.stroke();
    y += 58;
  }
  $('cmpBox').hidden = false;
}
function say(t){ const el = $('tip'); if (el && t) el.textContent = t; const h = $('hint'); if (h && t && run && h.textContent !== tr(t)) h.textContent = t; }
function pop(text, kind){ lastPopAt = performance.now(); lastAct = ''; say(text); const d = document.createElement('div'); d.className = 'pop ' + kind; d.textContent = text;
  // deux gestes au même instant (lancer B et couper A) : le second message se met sous le premier au lieu de l'écrire par-dessus
  const n = $('pops').children.length; if (n) d.style.top = `calc(42% + ${n * 44}px)`;
  $('pops').appendChild(d); setTimeout(() => d.remove(), 1400); viniReagit(kind);
  if (!(run && run.demo)) son(kind === 'ok' ? 'reussi' : kind === 'bad' ? 'rate' : 'presque'); }
// Petit carillon (guide, réglage de la table…) ; juste après un message de partie, celui-ci a déjà sonné (js/sons.js)
function chime(good){ if (performance.now() - lastPopAt < 150) return; son(good ? 'reussi' : 'presque'); }
function confetti(n){
  if (REDUCED) return; if (!COL.a) loadCol();
  const cv = $('confetti'), g = cv.getContext('2d'), dpr = window.devicePixelRatio || 1; cv.width = innerWidth * dpr; cv.height = innerHeight * dpr; g.setTransform(dpr, 0, 0, dpr, 0, 0);
  const cols = [COL.a, COL.b, COL.xp, COL.mid, COL.ok];
  const ps = [...Array(n)].map(() => ({ x: innerWidth / 2 + (Math.random() - .5) * 200, y: innerHeight * .45, vx: (Math.random() - .5) * 14, vy: -Math.random() * 14 - 4, r: Math.random() * 6 + 4, c: cols[Math.floor(Math.random() * cols.length)], a: Math.random() * 6, va: (Math.random() - .5) * .4 }));
  let t = 0; const step = () => { t++; g.clearRect(0, 0, innerWidth, innerHeight);
    for (const p of ps){ p.vy += .35; p.vx *= .99; p.x += p.vx; p.y += p.vy; p.a += p.va; g.save(); g.translate(p.x, p.y); g.rotate(p.a); g.fillStyle = p.c; g.fillRect(-p.r / 2, -p.r / 4, p.r, p.r / 2); g.restore(); }
    if (t < 150) requestAnimationFrame(step); else g.clearRect(0, 0, innerWidth, innerHeight); };
  step();
}
$('cmpBox').addEventListener('toggle', () => { if ($('cmpBox').open && cmpLast) drawCompare(...cmpLast); });

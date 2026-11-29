/* ---------- La page d'accueil (lot 83, 22 nov. 2026 ; refaite au lot 95 « La vitrine refaite », 29 nov. 2026) ----------
   Demande de l'utilisateur : « une page d'onboarding classique comme sur tous les SaaS, pour voir si c'est mieux au niveau de
   la conversion ». Maquette validée le 22 nov. (« excellente idée la vidéo dans le site », puis « go ») : captures/maquette-accueil
   du dossier principal. Analyse : Documents/MARKETING/09-landing/09-page-accueil.md.
   Lot 95 : diagnostic du 29 nov. (https://claude.ai/artifact/MMZXGJxDZQhqMx7h68RhEq, captures/diag-accueil du dossier
   principal), « fais-moi le changement de tout ce que tu m'as dit » : la page montrait l'ancien jeu (vidéo filmée au téléphone,
   violette, floue) ; maintenant le vrai jeu filmé image par image (tests/video-vitrine.js) à côté du titre, « Ta table est
   reconnue ? » sous le bouton, « Écoute la différence » (une transition ratée puis réussie, mélangée ici avec deux extraits des
   morceaux du site), les trois étapes en vidéos qui s'enchaînent, un bouton sous les prix, Vini qui réagit.
   Un nouveau venu (celui à qui s'ouvriraient les Premiers pas : ppAOuvrir, sans réponses ni parcours) voit, au lieu du premier
   écran de Vini, cette page. « C'est parti » ouvre directement la première question des Premiers pas (pas de second « C'est
   parti ») ; « J'ai déjà un compte » ouvre la fenêtre du compte par-dessus.
   **Test moitié / moitié** : chaque nouveau navigateur est rangé une fois pour toutes dans un groupe, gardé dans
   coach-vitrine : 'page' (cette page) ou 'vini' (l'écran de Vini, comme avant). stats.js ajoute ce groupe (`accueil`) à tout
   ce qu'il envoie à Umami et à PostHog, pour comparer les deux groupes étape par étape (STATISTIQUES.md). Pas d'avant / après :
   Black Friday et Noël changent les visiteurs. VITRINE_PART règle la part du groupe 'page' (1 : tout le monde, 0 : personne).
   ?accueil=page ou ?accueil=vini dans l'adresse montre l'un ou l'autre sans ranger le navigateur ni rien compter (pour essayer).
   Les tests automatiques (navigator.webdriver) restent sur l'écran de Vini, sauf s'ils posent coach-vitrine. */
'use strict';
const VITRINE_KEY = 'coach-vitrine';
const VITRINE_PART = 0.5;
const VITRINE_GROUPES = ['page', 'vini'];
let vitrineObs = null;

// Le groupe de ce navigateur, tiré au sort la première fois (et compté une fois : « test-accueil »)
function vitrineGroupe(){
  let force = null; try { force = new URLSearchParams(location.search).get('accueil'); } catch (e) {}
  if (VITRINE_GROUPES.includes(force)) return force;
  let g = null; try { g = localStorage.getItem(VITRINE_KEY); } catch (e) {}
  if (VITRINE_GROUPES.includes(g)) return g;
  if (navigator.webdriver) return 'vini';
  g = Math.random() < VITRINE_PART ? 'page' : 'vini';
  try { localStorage.setItem(VITRINE_KEY, g); } catch (e) {}
  stat1('test-accueil', { groupe: g });
  return g;
}
// La page se montre à un vrai nouveau venu : pas de réponses (même pas celles d'un compte à finir), pas de parcours
const vitrineAMontrer = () => !accueil && !parcours && vitrineGroupe() === 'page';

// Les vidéos de la page (img/vitrine/, et img/vitrine/en/ en anglais : le jeu y est filmé en anglais)
const vtMedia = (nom, ext) => 'img/vitrine/' + (LANGUE === 'en' ? 'en/' : '') + nom + ext;
// Les instants de la vidéo du jeu où Vini saute de joie : le swap, puis la carte « Parfait » (img/vitrine/jeu.json, écrit par
// tests/video-vitrine.js ; à recopier ici si la vidéo est refaite autrement)
const VT_JOIES = [5.83, 9.7];

let vitrinePrete = false;
function vitrineHabille(){
  if (vitrinePrete) return;
  vitrinePrete = true;
  if (!document.getElementById('vtPolice')){
    const l = document.createElement('link');
    l.id = 'vtPolice'; l.rel = 'stylesheet'; l.href = 'https://fonts.googleapis.com/css2?family=Montserrat:wght@800;900&display=swap';
    document.head.appendChild(l);
  }
  // Vini : au bord de l'écran du jeu, il écoute au casque ; à côté d'« Écoute la différence », il attend (il décore : sans nom lu)
  if (typeof viniMettre === 'function'){
    viniMettre($('vtViniHeros'), 'danse'); viniPose($('vtViniHeros'), { bras: 'oreille', fx: 'notes' });
    viniMettre($('vtViniEcoute'), 'calme'); viniPose($('vtViniEcoute'), { bras: 'oreille', fx: '' });
    for (const id of ['vtViniHeros', 'vtViniEcoute']){ $(id).removeAttribute('role'); $(id).removeAttribute('aria-label'); $(id).setAttribute('aria-hidden', 'true'); }
  }
  vtTableRemplir();
}

/* ---------- « Ta table est reconnue ? » : la liste des Premiers pas (PP_LISTE, par marque) et la réponse en quelques mots ---------- */
let vtChoix = '';
function vtTableRemplir(){
  const sel = $('vtModele'); sel.textContent = '';
  const vide = document.createElement('option'); vide.value = ''; vide.textContent = 'Choisis ta table'; sel.appendChild(vide);
  let grp = null;
  PP_LISTE.forEach(x => { if (!grp || grp.label !== ppMarque(x.nom)){ grp = document.createElement('optgroup'); grp.label = ppMarque(x.nom); sel.appendChild(grp); }
    const o = document.createElement('option'); o.value = x.id; o.textContent = x.nom; grp.appendChild(o); });
  const autre = document.createElement('option'); autre.value = 'autre'; autre.textContent = 'Une autre table'; sel.appendChild(autre);
  // lot 97 : le bouton qui ouvre la fenêtre « Choisis ta table » (choix-table.js), à la place du menu déroulant ; son nom :
  // « Ta table est reconnue ? » puis ce qu'il montre (la table choisie et ce qui l'attend)
  if (!$('vtChoixTable')){ const b = ctBouton(sel, { id: 'vtChoixTable', cls: 'ct-choix-vt' }); b.setAttribute('aria-labelledby', 'vtTableT vtChoixTable'); sel.after(b); }
}
function vtTableDit(id){
  const box = $('vtStatut'), s = id ? ppStatutDe(id) : null;
  box.textContent = '';
  if (!s){ box.hidden = true; return; }
  box.className = 'vt-statut vt-st-' + s[0];
  const ic = document.createElement('span'), t = document.createElement('span');
  ic.className = 'vt-statut-ic'; ic.setAttribute('aria-hidden', 'true'); ic.innerHTML = PP_ST_IC[s[0]]; t.textContent = s[1];
  box.append(ic, t); box.hidden = false;
}
$('vtModele').addEventListener('change', () => {
  vtChoix = $('vtModele').value; vtTableDit(vtChoix);
  if (vtChoix) stat1('page-accueil-table', { table: vtChoix });
});

/* ---------- Écoute la différence ----------
   Deux extraits des morceaux du site (musique/vitrine-ecoute-a.mp3 : les 16 derniers temps de « Luxury Life » ;
   vitrine-ecoute-b.mp3 : les 16 premiers de « Fashion Diva House », avec ses basses ; 124 BPM, coupés pile sur un temps par
   `node tests/video-vitrine.js ecoute`), mélangés ici :
   - ratée : B part un tiers de temps en retard (les grosses caisses galopent), les deux basses ensemble, A coupé net ;
   - réussie : B part pile sur le temps 4, LOW de B coupé, les basses échangées au temps 12 (le swap), A sort au temps 16.
   La piste est dessinée comme celle du jeu (pisteOnde, js/piste.js) : A en haut, B en bas, la grille des temps, MAINTENANT. */
const VT_T = 60 / 124, VT_OFF = 1 / 3;
const vtEc = { a: null, b: null, charge: null, ac: null, sons: null, t0: 0, v: 'rate', jeu: false, raf: 0 };
function vtEcouteCharge(){
  if (vtEc.charge) return vtEc.charge;
  const un = f => fetch(f).then(r => { if (!r.ok) throw quiet('ecoute ' + r.status); return r.arrayBuffer(); }).then(vraiDecode);
  vtEc.charge = Promise.all([un('musique/vitrine-ecoute-a.mp3'), un('musique/vitrine-ecoute-b.mp3')])
    .then(([a, b]) => { vtEc.a = a; vtEc.b = b; vtEcouteDessine(); })
    .catch(e => { vtEc.charge = null; throw e; });
  vtEc.charge.catch(() => {});
  return vtEc.charge;
}
// Le temps de la transition (en temps de musique) : -1 au repos, puis de 0 à 20 pendant l'écoute
const vtEcouteTemps = () => vtEc.jeu && vtEc.ac ? (vtEc.ac.currentTime - vtEc.t0) / VT_T : -1;
function vtEcouteDessine(){
  const cv = $('vtOnde'); if (!cv || !cv.getContext) return;
  if (!COL.a) loadCol();
  const g = cv.getContext('2d'), dpr = window.devicePixelRatio || 1, w = cv.clientWidth, h = cv.clientHeight;
  if (!w || !h) return;
  if (cv.width !== Math.round(w * dpr) || cv.height !== Math.round(h * dpr)){ cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr); }
  g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, w, h);
  const G0 = PISTE.G0, H = Math.max(36, Math.min(58, (h - 94) / 2)), yA = 32, yB = yA + H + 18;
  const b = vtEcouteTemps(), ancre = REDUCED ? -1 : Math.max(-1, b);   // moins d'animations : la piste reste, seule la ligne avance
  const hitX = Math.max(90, w * .22), ppb = (w - hitX) / 22, X = v => hitX + (v - ancre) * ppb, V = x => ancre + (x - hitX) / ppb;
  const off = vtEc.v === 'rate' ? VT_OFF : 0;
  // la marge des lettres (A, B) et les deux couloirs
  g.fillStyle = COL['ecran-pastille']; g.fillRect(0, 0, G0 - 6, h);
  for (const y of [yA, yB]){ g.fillStyle = COL['ecran-couloir']; rr(g, G0, y - 3, w - G0 - 4, H + 6, 8); g.fill(); }
  g.font = '900 13px ' + COL.font; g.textAlign = 'center';
  for (const [y, k, c] of [[yA, 'A', COL.a], [yB, 'B', COL.b]]){ g.fillStyle = c; g.beginPath(); g.arc((G0 - 6) / 2, y + H / 2, 11, 0, Math.PI * 2); g.fill();
    g.fillStyle = COL.ink; g.fillText(k, (G0 - 6) / 2, y + H / 2 + 4.5); }
  // la grille des temps (les mesures plus marquées)
  for (let v = Math.max(-4, Math.floor(V(G0))); v <= Math.min(24, ancre + 24); v++){
    const x = Math.round(X(v)); if (x < G0 || x > w) continue;
    g.fillStyle = v % 4 === 0 ? COL['ecran-grille-fort'] : COL['ecran-grille']; g.globalAlpha = v % 4 === 0 ? .55 : 1;
    for (const y of [yA, yB]) g.fillRect(x, y - 3, 1, H + 6);
    g.globalAlpha = 1;
  }
  // les deux morceaux (B décalé d'un tiers de temps dans la version ratée : ses grosses caisses tombent entre les traits)
  if (vtEc.a && vtEc.b){
    pisteOnde(g, { a: X(0), z: X(16), y: yA, H, k: 'A', alpha: 1, V, buf: vtEc.a, son: v => v >= 0 && v <= 16 ? v * VT_T : null });
    pisteOnde(g, { a: X(4 + off), z: X(20 + off), y: yB, H, k: 'B', alpha: 1, V, buf: vtEc.b, son: v => { const s = (v - 4 - off) * VT_T; return s >= 0 && s <= 16 * VT_T ? s : null; } });
  }
  // ce qui est déjà joué s'assombrit
  if (b > 0){ const xb = Math.min(w, X(b)); g.fillStyle = COL['ecran-joue']; for (const y of [yA, yB]) g.fillRect(G0, y - 3, Math.max(0, xb - G0), H + 6); }
  pisteNow = null;
  // le swap (version réussie) : un trait à travers les deux couloirs, au temps 12
  if (vtEc.v === 'bien'){ const xs = Math.round(X(12)); if (xs > G0 && xs < w){ g.fillStyle = COL.fg; g.fillRect(xs - 1, yA - 6, 2, yB + H + 9 - (yA - 6)); pistePastille(g, xs + 6, 6, 'Swap', COL.fg, w); } }
  // B : calé ou décalé, en pastille en haut à gauche de son couloir (comme le nom d'une partie dans le jeu)
  const xB = X(4 + off); if (xB + 6 < w) pistePastille(g, Math.max(G0 + 4, xB + 6), yB + 2, vtEc.v === 'rate' ? 'Décalé' : 'Calé', vtEc.v === 'rate' ? COL.bad : COL.ok, w);
  // la ligne MAINTENANT, avec sa pointe et son nom en bas
  const xn = REDUCED && b > 0 ? Math.min(w - 2, X(b)) : hitX;
  g.fillStyle = COL.fg; g.fillRect(xn - 1, 4, 2, h - 30);
  g.beginPath(); g.moveTo(xn - 6, 4); g.lineTo(xn + 6, 4); g.lineTo(xn, 12); g.closePath(); g.fill();
  g.font = '800 10px ' + COL.font; g.textAlign = 'center';
  const mw = g.measureText('MAINTENANT').width + 18; rr(g, xn - mw / 2, h - 24, mw, 18, 5); g.fillStyle = COL.fg; g.fill();
  g.fillStyle = COL['on-fg'] || COL.ink; g.fillText('MAINTENANT', xn, h - 11);
  g.textAlign = 'left';
}
function vtEcouteBoucle(){
  vtEcouteDessine();
  if (!vtEc.jeu) return;
  if (vtEcouteTemps() > 20.6){ vtEcouteStop(true); return; }
  vtEc.raf = requestAnimationFrame(vtEcouteBoucle);
}
function vtEcouteBoutons(){
  for (const [id, v] of [['vtRate', 'rate'], ['vtBien', 'bien']]) $(id).setAttribute('aria-pressed', String(vtEc.jeu && vtEc.v === v));
}
// Vini écoute pendant la transition ; à la fin, il grimace (ratée) ou saute de joie (réussie), puis attend
function vtViniEcoute(etat){
  const el = $('vtViniEcoute'); if (!el || !el.firstChild) return;
  clearTimeout(el._vt);
  if (etat === 'joue'){ viniHumeur(el, 'danse'); viniPose(el, { bras: 'oreille', fx: 'notes', rythme: 'hoche' }); return; }
  if (etat === 'rate' || etat === 'bien'){ viniPose(el, {}); viniHumeur(el, etat === 'rate' ? 'rate' : 'parfait'); el._vt = setTimeout(() => vtViniEcoute('attend'), 2200); return; }
  viniHumeur(el, 'calme'); viniPose(el, { bras: 'oreille', fx: '' });
}
function vtEcouteStop(finie){
  cancelAnimationFrame(vtEc.raf);
  if (vtEc.sons){ for (const s of vtEc.sons.src){ try { s.stop(); } catch (e) {} } try { vtEc.sons.sortie.disconnect(); } catch (e) {} vtEc.sons = null; }
  const v = vtEc.v, jouait = vtEc.jeu;
  vtEc.jeu = false; vtEcouteBoutons(); vtEcouteDessine();
  if (jouait) vtViniEcoute(finie ? v : 'attend');
}
function vtEcouteJoue(v){
  if (vtEc.jeu && vtEc.v === v){ vtEcouteStop(false); return; }
  vtEcouteStop(false);
  vtEc.v = v; vtEcouteDessine();
  stat1('page-accueil-ecoute', { version: v });
  // le contexte audio naît sur le clic (les navigateurs refusent le son avant)
  try { if (!vtEc.ac) vtEc.ac = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return; }
  const ac = vtEc.ac; if (ac.state === 'suspended' && ac.resume) ac.resume().catch(() => {});
  vtEcouteCharge().then(() => {
    if (vtEc.v !== v || vtEc.sons) return;
    const sortie = ac.createGain(), comp = ac.createDynamicsCompressor();
    sortie.gain.value = .8; comp.threshold.value = -14; comp.ratio.value = 4;
    sortie.connect(comp); comp.connect(ac.destination);
    const voie = buf => { const s = ac.createBufferSource(), low = ac.createBiquadFilter(), g = ac.createGain();
      s.buffer = buf; low.type = 'lowshelf'; low.frequency.value = 200; low.gain.value = 0; s.connect(low); low.connect(g); g.connect(sortie); return { s, low, g }; };
    const A = voie(vtEc.a), B = voie(vtEc.b), t0 = ac.currentTime + .08, T = VT_T;
    if (v === 'bien'){
      B.low.gain.setValueAtTime(-40, t0);
      A.low.gain.setTargetAtTime(-40, t0 + 12 * T, .012); B.low.gain.setTargetAtTime(0, t0 + 12 * T, .012);   // le swap
      A.g.gain.setValueAtTime(1, t0 + 16 * T - .12); A.g.gain.linearRampToValueAtTime(0, t0 + 16 * T);         // A sort
      A.s.start(t0); B.s.start(t0 + 4 * T);
    } else { A.s.start(t0); B.s.start(t0 + (4 + VT_OFF) * T); }
    vtEc.sons = { src: [A.s, B.s], sortie }; vtEc.t0 = t0; vtEc.jeu = true;
    vtEcouteBoutons(); vtViniEcoute('joue'); vtEcouteBoucle();
  }).catch(() => {});
}
$('vtRate').addEventListener('click', () => vtEcouteJoue('rate'));
$('vtBien').addEventListener('click', () => vtEcouteJoue('bien'));
addEventListener('resize', () => { if (!$('vitrine').hidden && !vtEc.jeu) vtEcouteDessine(); });

/* ---------- Comment ça marche : trois vidéos qui s'enchaînent (un clic en choisit une) ---------- */
const VT_ETAPES = ['vtEt1', 'vtEt2', 'vtEt3'];
let vtEt = 0, vtEtVu = false;
function vtEtMontre(i, jouer, clic){
  vtEt = i;
  VT_ETAPES.forEach((id, k) => { $(id).setAttribute('aria-selected', String(k === i)); $(id).tabIndex = k === i ? 0 : -1; $(id).querySelector('.vt-avance').style.width = '0'; });
  const b = $(VT_ETAPES[i]), vid = $('vtEtVideo'), nom = b.dataset.media;
  if (vid.dataset.media !== nom){ vid.dataset.media = nom; vid.poster = vtMedia(nom, '.jpg'); vid.src = vtMedia(nom, '.mp4'); }
  vid.setAttribute('aria-label', b.querySelector('span').textContent);
  if (jouer && (!REDUCED || clic)){ try { vid.currentTime = 0; } catch (e) {} const p = vid.play(); if (p && p.catch) p.catch(() => {}); }
}
VT_ETAPES.forEach((id, k) => {
  $(id).addEventListener('click', () => vtEtMontre(k, true, true));   // moins d'animations : la vidéo ne part que sur ce clic
  $(id).addEventListener('keydown', e => { const d = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0;
    if (!d) return; e.preventDefault(); const n = (k + d + 3) % 3; vtEtMontre(n, true, true); $(VT_ETAPES[n]).focus(); });
});
$('vtEtVideo').addEventListener('timeupdate', () => { const v = $('vtEtVideo'); if (v.duration > 0) $(VT_ETAPES[vtEt]).querySelector('.vt-avance').style.width = Math.min(100, v.currentTime / v.duration * 100) + '%'; });
$('vtEtVideo').addEventListener('ended', () => vtEtMontre((vtEt + 1) % 3, true));

/* ---------- Ouvrir, fermer ---------- */
let vtVues = null, vtDernier = 0;
function vitrineOuvre(){
  const v = $('vitrine');
  v.hidden = false; v.scrollTop = 0; document.documentElement.classList.add('vitrine-open');
  vitrineHabille();
  // lot 82 : tout le chapitre 1 est offert (NIV_GRATUITS = les 7 niveaux du chapitre 1)
  const ch1 = typeof BASE_LESSONS !== 'undefined' && BASE_LESSONS.length ? BASE_LESSONS.length : 7;
  $('vtNiv').textContent = NIV_GRATUITS >= ch1 ? 'Tout le chapitre 1 avec ta table' : `Tes ${NIV_GRATUITS} premiers niveaux avec ta table`;
  $('vtDeja').hidden = !(typeof cptOn === 'function' && cptOn());   // sans comptes (Firebase pas réglé), pas de bouton qui ne fait rien
  // les vidéos ne sont chargées que pour ceux qui voient la page ; immobiles si l'on a demandé moins d'animations
  const vid = $('vtVideo');
  if (!vid.getAttribute('src')){ vid.poster = vtMedia('jeu', '.jpg'); vid.src = vtMedia('jeu', '.mp4'); }
  if (!$('vtEtVideo').dataset.media) vtEtMontre(0, false);
  if (REDUCED){ $('vtLecture').hidden = false; vitrineLecture(false); }
  else { vid.autoplay = true; const p = vid.play(); if (p && p.catch) p.catch(() => {}); }
  if ('IntersectionObserver' in window && !vitrineObs){
    // sur téléphone, le bouton reste en bas dès que celui du haut n'est plus visible
    vitrineObs = new IntersectionObserver(e => $('vtColle').classList.toggle('vt-vu', !e[0].isIntersecting), { root: v });
    vitrineObs.observe($('vtGo'));
    // « Écoute la différence » : les deux extraits se chargent un peu avant d'arriver ; les étapes jouent quand on les voit
    vtVues = new IntersectionObserver(es => { for (const e of es){
      if (e.target.classList.contains('vt-ecoute')){ if (e.isIntersecting) vtEcouteCharge(); continue; }
      const ev = $('vtEtVideo');
      if (e.isIntersecting && !REDUCED){ if (!vtEtVu){ vtEtVu = true; vtEtMontre(vtEt, true); } else { const p = ev.play(); if (p && p.catch) p.catch(() => {}); } }
      else if (!e.isIntersecting){ try { ev.pause(); } catch (x) {} }
    } }, { root: v, rootMargin: '200px 0px', threshold: .3 });
    vtVues.observe(document.querySelector('.vt-ecoute')); vtVues.observe(document.querySelector('.vt-comment'));
  }
  requestAnimationFrame(vtEcouteDessine);
}
// Vini saute de joie quand le swap tombe dans la vidéo du jeu, puis sur la carte « Parfait » (la vidéo tourne en boucle)
$('vtVideo').addEventListener('timeupdate', () => {
  const t = $('vtVideo').currentTime, el = $('vtViniHeros');
  if (el.firstChild && t >= vtDernier) for (const j of VT_JOIES) if (vtDernier < j && t >= j){
    clearTimeout(el._vt); viniPose(el, {}); viniHumeur(el, 'parfait');
    el._vt = setTimeout(() => { viniHumeur(el, 'danse'); viniPose(el, { bras: 'oreille', fx: 'notes' }); }, 1300);
  }
  vtDernier = t;
});
// Le bouton de la vidéo (moins d'animations seulement) : lance ou met en pause. Son texte suit l'état réel de la vidéo
// (événements play / pause), pour ne jamais dire « Mettre en pause » si le navigateur a refusé de la lancer.
function vitrineLecture(lire){
  const vid = $('vtVideo');
  if (lire){ const p = vid.play(); if (p && p.catch) p.catch(() => {}); } else { try { vid.pause(); } catch (e) {} }
  vitrineLectureTexte();
}
function vitrineLectureTexte(){ $('vtLecture').textContent = $('vtVideo').paused ? 'Voir la vidéo' : 'Mettre en pause'; }
$('vtLecture').addEventListener('click', () => vitrineLecture($('vtVideo').paused));
$('vtVideo').addEventListener('play', vitrineLectureTexte);
$('vtVideo').addEventListener('pause', vitrineLectureTexte);
function vitrineFerme(){
  const v = $('vitrine');
  if (v.hidden) return;
  v.hidden = true; document.documentElement.classList.remove('vitrine-open');
  for (const id of ['vtVideo', 'vtEtVideo']){ try { $(id).pause(); } catch (e) {} }
  vtEcouteStop(false);
  if (vtEc.ac && vtEc.ac.state === 'running' && vtEc.ac.suspend) vtEc.ac.suspend().catch(() => {});   // gardien : pas de lecteur de son en plus pendant le jeu
  if (vitrineObs){ vitrineObs.disconnect(); vitrineObs = null; }
  if (vtVues){ vtVues.disconnect(); vtVues = null; }
}
// « C'est parti » : la première question de Vini, tout de suite (le clic laisse partir sa musique). La table choisie sur la
// page est déjà cochée quand Vini en parle.
function vitrinePart(){
  stat1('page-accueil-go');
  vtHaut = $('vitrine').scrollTop;
  vitrineFerme();
  openPremiers('niveau');
  if (!pp.on) return;
  pp.vitrine = true;
  if (vtChoix && !pp.rep.table){ pp.rep.table = 'table'; pp.rep.modele = vtChoix; }
  vtEtapePose();
}
/* ---------- Revenir à la page (lot 96, 29 nov. 2026) ----------
   Demande de l'utilisateur : « quand j'appuie sur C'est parti et que je veux faire la flèche pour revenir en arrière, ça ne me
   remet pas sur la landing page » (la flèche du navigateur quittait le site, celle des questions ramenait au bonjour de Vini).
   « C'est parti » pose une seule étape dans l'historique du navigateur, à la même adresse : sa flèche de retour (ou le geste
   retour d'un téléphone) ramène à la page depuis n'importe quelle question, là où on l'avait laissée. La flèche du haut des
   questions recule d'une question, et depuis la première ramène aussi à la page (premiers.js).
   Gardien : jamais d'étape ajoutée pendant un retour. Chrome (et Android) sautent au « retour » suivant une étape où l'on n'a
   rien cliqué : reposer une étape pour rester dans les questions faisait quitter le site au deuxième retour. */
const VT_ETAT = 'djingoodQuestions';
let vtHaut = 0;   // où l'on en était dans la page au clic sur « C'est parti »
const vtEtatNotre = () => { try { return !!(history.state && history.state[VT_ETAT]); } catch (e) { return false; } };
// déjà sur notre étape (la page rechargée pendant les questions la garde) : on la reprend au lieu d'en empiler une deuxième
function vtEtapePose(){ try { if (vtEtatNotre()) history.replaceState({ [VT_ETAT]: 1 }, ''); else history.pushState({ [VT_ETAT]: 1 }, ''); } catch (e) {} }
// Les questions se ferment (rien n'était encore gardé), la page revient où on l'avait laissée
function vitrineRevient(){
  if (!pp.on || !pp.vitrine) return;
  ppClose(); vitrineOuvre();
  $('vitrine').scrollTop = vtHaut;
}
// La flèche du haut, sur la première question : on recule aussi dans l'historique, pour qu'il reste juste
function vitrineRetour(){ if (vtEtatNotre()) history.back(); else vitrineRevient(); }
// La flèche du navigateur : la page, de n'importe quelle question. Sauf pendant le saut vers le plan, la création du compte, ou
// une fois le lien envoyé (le compte existe déjà) : les questions restent, comme avec la flèche du haut
window.addEventListener('popstate', () => {
  if (!pp.on || !pp.vitrine || vtEtatNotre()) return;
  if (pp.sort || pp.envoi || pp.fini || PP_ETAPES[pp.i] === 'envoye') return;
  vitrineRevient();
});
['vtGo', 'vtGo2', 'vtGo3', 'vtGo4'].forEach(id => $(id).addEventListener('click', vitrinePart));
$('vtDeja').addEventListener('click', () => { openCompte(); cptVa('entrer'); });
// Connecté depuis la page (« J'ai déjà un compte ») : la page s'efface. Un compte qui a déjà un parcours est repris par
// compte.js (cptSync) ; un compte encore vide fait les questions de Vini, comme un nouveau venu.
function vitrineConnecte(){
  if ($('vitrine').hidden) return;
  vitrineFerme();
  if (ppAOuvrir() && !pp.on) openPremiers();
}

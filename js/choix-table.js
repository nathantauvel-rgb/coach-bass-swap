/* ---------- Lot 97 « Choisis ta table » ----------
   Demande de l'utilisateur (29 nov. 2026) : le menu déroulant de Windows qui s'ouvre sur « Choisis ta table » « ressemble à
   rien, ça donne pas envie ». Maquette captures/maquette-choix-table du dossier principal : la v1 (un dessin pour chaque table)
   refusée (« je veux pas que tu me fasses une table pour chaque choix »), la v2 validée (« Oui, lance le lot »).
   À la place du menu, un bouton qui ouvre une fenêtre : une recherche, les marques en filtres, une carte de texte par table,
   rangées par marque (les plus courantes d'abord), et « Une autre table » au bout. Une fois choisie, le bouton montre la table :
   sa photo quand on en a une (CT_PHOTOS), sa marque, son nom et ce qui l'attend (ppStatutDe). Le vrai <select> (#ppModele des
   Premiers pas, #vtModele de la page d'accueil) reste dans la page, caché : la fenêtre change sa valeur et déclenche son
   « change », donc tout le reste (Vini, les statistiques, ppMaj, les tests) marche comme avant.
   Chargé avant premiers.js : rien ne s'exécute au chargement, la liste (PP_LISTE) n'est lue qu'au premier bouton posé. */

// Les photos des tables, détourées (fond transparent). La FLX4 : celle de l'utilisateur, tirée de ses vidéos (29 nov. 2026).
// Les autres attendent une photo qu'on a le droit de montrer ; sans photo, le petit dessin d'une table, comme avant le choix.
const CT_PHOTOS = { flx4: 'img/tables/flx4.webp' };
// L'ordre : les marques les plus courantes d'abord, et dans chaque marque les tables de débutant d'abord (une marque ou une
// table qui n'est pas ici va au bout, dans l'ordre de PP_LISTE)
const CT_MARQUES = ['Pioneer', 'Hercules', 'Numark', 'Native Instruments', 'Roland', 'Reloop'];
const CT_ORDRE = ['flx4', 'ddj400', 'ddjflx2', 'ddj200', 'ddjflx6', 'ddjsb3', 'ddjflx10', 'ddjrev1', 'xdjrr', 'xdjaz', 'xdjrx3',
  'inpulse200mk2', 'inpulse300mk2', 'inpulse200', 'inpulse300', 'inpulse500', 'inpulset7', 'starlight',
  'mixtrackplatinumfx', 'mixtrackprofx', 'partymix', 'dj2go2touch', 'ns4fx', 'traktors2mk3', 'traktors3', 'traktors4mk3',
  'dj202', 'dj505', 'mixage'];
const ctRang = (l, x) => { const i = l.indexOf(x); return i < 0 ? l.length : i; };
// le nom sans la marque (« DDJ-FLX4 », « Inpulse 200 MK2 », « Traktor S2 MK3 ») ; la marque est écrite à côté
const ctCourt = nom => nom.replace(/^(Pioneer|Hercules|Numark|Roland|Reloop|Native Instruments)\s+/, '').replace(/^DJControl\s+/, '').replace(/^Traktor Kontrol\s+/, 'Traktor ');
// pour la recherche : sans majuscules, accents, espaces ni tirets (« ddj flx4 », « DDJ-FLX4 » et « flx4 » se trouvent)
const ctSimple = t => String(t || '').toLowerCase().normalize('NFD').replace(/[^a-z0-9]/g, '');
const ctSvg = (d, w) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const CT_IC = {
  loupe: ctSvg('<circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5 5"/>', 2.4),
  croix: ctSvg('<path d="M6 6l12 12M18 6 6 18"/>', 2.6),
  fleche: ctSvg('<path d="m9 5 7 7-7 7"/>', 2.6),
  coche: ctSvg('<path d="M5 12.5l4.5 4.5L19 7.5"/>', 3.4),
  plus: ctSvg('<path d="M12 5v14M5 12h14"/>', 2.6)
};
// La seule chose faite au chargement : une page rechargée pendant que la fenêtre était ouverte retrouve l'étape de la fenêtre
// dans l'historique, sans fenêtre : on la retire (le prochain retour ne doit pas « ne rien faire »)
try { if (history.state && history.state.ctFenetre){ const e = Object.assign({}, history.state); delete e.ctFenetre; history.replaceState(e, ''); } } catch (e) {}
let ctTables = null;   // PP_LISTE rangée, calculée une fois
function ctListe(){
  if (ctTables) return ctTables;
  ctTables = PP_LISTE.slice().sort((a, b) => ctRang(CT_MARQUES, ppMarque(a.nom)) - ctRang(CT_MARQUES, ppMarque(b.nom))
    || ppMarque(a.nom).localeCompare(ppMarque(b.nom)) || ctRang(CT_ORDRE, a.id) - ctRang(CT_ORDRE, b.id) || PP_LISTE.indexOf(a) - PP_LISTE.indexOf(b));
  // en anglais, les marques et les noms courts sont des noms : gardés tels quels (langue.js, enPareil de js/anglais.js)
  if (LANGUE === 'en' && typeof enPareil === 'function') enPareil(...new Set(ctTables.map(t => ppMarque(t.nom))), ...ctTables.map(t => ctCourt(t.nom)));
  return ctTables;
}
const ctMarques = () => [...new Set(ctListe().map(t => ppMarque(t.nom)))];

/* ---------- La fenêtre (une seule pour toute la page, faite à la première ouverture) ---------- */
let ctF = null;   // { fond, panneau, liste, cherche, marques } ; ctCible : le bouton qui l'a ouverte ; ctMarque : le filtre
let ctCible = null, ctMarque = '';
function ctFenetre(){
  if (ctF) return ctF;
  const fond = document.createElement('div'), pan = document.createElement('div'), tete = document.createElement('div'), h = document.createElement('h2');
  const ferme = document.createElement('button'), cherche = document.createElement('label'), loupe = document.createElement('span'), champ = document.createElement('input');
  const marques = document.createElement('div'), liste = document.createElement('div');
  // role="dialog" sur le fond, celui qui prend hidden : la barre des onglets du téléphone se cache tant qu'une fenêtre est
  // ouverte (lot 90, styles.css), et revient quand elle se ferme
  fond.className = 'ct-fond'; fond.id = 'ctFond'; fond.hidden = true;
  fond.setAttribute('role', 'dialog'); fond.setAttribute('aria-modal', 'true'); fond.setAttribute('aria-labelledby', 'ctTitre');
  pan.className = 'ct-panneau';
  tete.className = 'ct-tete'; h.id = 'ctTitre'; h.textContent = 'Choisis ta table';
  ferme.type = 'button'; ferme.className = 'ct-ferme'; ferme.id = 'ctFerme'; ferme.setAttribute('aria-label', 'Fermer'); ferme.innerHTML = CT_IC.croix;
  cherche.className = 'ct-cherche'; loupe.className = 'ct-loupe'; loupe.setAttribute('aria-hidden', 'true'); loupe.innerHTML = CT_IC.loupe;
  champ.type = 'search'; champ.id = 'ctCherche'; champ.autocomplete = 'off'; champ.spellcheck = false; champ.maxLength = 40;
  champ.setAttribute('placeholder', 'Cherche : FLX4, Inpulse, Mixtrack…'); champ.setAttribute('aria-label', 'Cherche ta table');
  marques.className = 'ct-marques'; marques.id = 'ctMarques'; marques.setAttribute('role', 'group'); marques.setAttribute('aria-label', 'Les marques');
  liste.className = 'ct-liste'; liste.id = 'ctListe';
  for (const m of [''].concat(ctMarques())){
    const b = document.createElement('button'); b.type = 'button'; b.className = 'ct-marque'; b.dataset.m = m; b.textContent = m || 'Toutes';
    b.addEventListener('click', () => { ctMarque = m; champ.value = ''; ctRemplir(); liste.scrollTop = 0; });
    marques.appendChild(b);
  }
  tete.append(h, ferme); cherche.append(loupe, champ); pan.append(tete, cherche, marques, liste); fond.appendChild(pan);
  document.body.appendChild(fond);
  ferme.addEventListener('click', () => ctFerme());
  fond.addEventListener('click', e => { if (e.target === fond) ctFerme(); });
  champ.addEventListener('input', ctRemplir);
  // Entrée : la première table trouvée
  champ.addEventListener('keydown', e => { if (e.key !== 'Enter') return; e.preventDefault(); const p = liste.querySelector('.ct-carte'); if (p && ctSimple(champ.value)) p.click(); });
  // Échap ferme la fenêtre (et rien d'autre derrière) ; Tab reste dans la fenêtre
  document.addEventListener('keydown', e => {
    if (fond.hidden) return;
    if (e.key === 'Escape'){ e.preventDefault(); e.stopPropagation(); ctFerme(); return; }
    if (e.key !== 'Tab') return;
    const f = [...pan.querySelectorAll('button,input')].filter(x => x.offsetParent !== null);
    if (!f.length) return;
    if (e.shiftKey && document.activeElement === f[0]){ e.preventDefault(); f[f.length - 1].focus(); }
    else if (!e.shiftKey && document.activeElement === f[f.length - 1]){ e.preventDefault(); f[0].focus(); }
  }, true);
  // la flèche du navigateur, ou le geste retour d'un téléphone, ferme la fenêtre et rien d'autre : l'ouverture pose une étape
  // dans l'historique (ctOuvre), que ce retour enlève
  window.addEventListener('popstate', () => { if (!fond.hidden) ctFerme(false, true); });
  ctF = { fond, pan, liste, cherche: champ, marques };
  return ctF;
}
function ctCarte(id, nom, petit, cls){
  const b = document.createElement('button'), tx = document.createElement('span'), nm = document.createElement('b'), ok = document.createElement('span');
  b.type = 'button'; b.className = 'ct-carte' + (cls ? ' ' + cls : ''); b.dataset.id = id;
  tx.className = 'ct-carte-txt'; nm.textContent = nom;
  if (petit){ const p = document.createElement('span'); p.textContent = petit; tx.appendChild(p); }
  tx.appendChild(nm); ok.className = 'ct-carte-ok'; ok.setAttribute('aria-hidden', 'true'); ok.innerHTML = id === 'autre' ? CT_IC.plus : CT_IC.coche;
  b.append(tx, ok); b.addEventListener('click', () => ctChoisit(id));
  return b;
}
function ctGroupe(titre, tables, avecMarque){
  const g = document.createElement('section'), gr = document.createElement('div');
  g.className = 'ct-groupe';
  if (titre){ const h = document.createElement('h3'); h.textContent = titre; g.appendChild(h); }
  gr.className = 'ct-grille';
  tables.forEach(t => gr.appendChild(ctCarte(t.id, ctCourt(t.nom), avecMarque ? ppMarque(t.nom) : '')));
  g.appendChild(gr); ctF.liste.appendChild(g);
  return gr;
}
function ctRemplir(){
  const { liste, cherche, marques } = ctF, q = ctSimple(cherche.value);
  marques.querySelectorAll('.ct-marque').forEach(b => b.setAttribute('aria-pressed', String(!q && b.dataset.m === ctMarque)));
  liste.textContent = '';
  let der;
  if (q){
    const vues = ctListe().filter(t => ctSimple(t.nom).includes(q) || ctSimple(ctCourt(t.nom)).includes(q));
    der = ctGroupe('', vues, true);
    if (!vues.length){ const p = document.createElement('p'); p.className = 'ct-rien'; p.textContent = 'Pas dans la liste ?'; der.before(p); }
  } else {
    for (const m of ctMarques()){ if (ctMarque && m !== ctMarque) continue; der = ctGroupe(m, ctListe().filter(t => ppMarque(t.nom) === m), false); }
  }
  if (!ctMarque || q) der.appendChild(ctCarte('autre', 'Une autre table', 'Pas dans la liste', 'ct-carte-autre'));
  const v = ctCible ? ctCible.sel.value : '';
  liste.querySelectorAll('.ct-carte').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.id === v)));
}
function ctOuvre(c){
  const f = ctFenetre();
  ctCible = c; ctMarque = ''; f.cherche.value = '';
  ctRemplir(); f.fond.hidden = false; document.documentElement.classList.add('ct-ouvert');
  // une étape dans l'historique (sur un clic : Chrome et Android la gardent, lot 96), avec ce qu'il y avait déjà (l'étape des
  // questions de la page d'accueil, vitrine.js)
  try { history.pushState(Object.assign({}, history.state, { ctFenetre: 1 }), ''); } catch (e) {}
  requestAnimationFrame(() => {
    f.fond.classList.add('ct-la');
    const choisie = f.liste.querySelector('.ct-carte[aria-pressed="true"]'); if (choisie) choisie.scrollIntoView({ block: 'nearest' });
    // sur un téléphone, pas de clavier qui surgit : on montre d'abord la liste
    if (matchMedia('(pointer:coarse)').matches) (choisie || f.pan.querySelector('.ct-ferme')).focus(); else f.cherche.focus();
  });
}
// rendre : redonner la main au bouton qui a ouvert la fenêtre (false : l'écran a changé, il n'y est peut-être plus) ;
// parRetour : fermée par la flèche du navigateur, qui a déjà enlevé l'étape de la fenêtre (sinon on l'enlève ici)
function ctFerme(rendre = true, parRetour = false){
  if (!ctF || ctF.fond.hidden) return;
  ctF.fond.classList.remove('ct-la'); ctF.fond.hidden = true; document.documentElement.classList.remove('ct-ouvert');
  if (!parRetour){ try { if (history.state && history.state.ctFenetre) history.back(); } catch (e) {} }
  const c = ctCible; ctCible = null;
  if (rendre && c && c.b.isConnected) c.b.focus();
}
function ctChoisit(id){
  const c = ctCible; if (!c) return;
  ctFerme(false);
  if (!c.b.isConnected) return;
  c.sel.value = id; c.sel.dispatchEvent(new Event('change'));
  c.peindre(true);
  if (id === 'autre' && c.apresAutre) c.apresAutre(); else c.b.focus();
}

/* ---------- Le bouton, à la place du menu déroulant ----------
   sel : le <select> qu'il remplace (caché, gardé : c'est lui qui garde la réponse) ; cache : ce qu'il faut cacher avec (le
   <label> qui l'entoure, aux Premiers pas) ; sous : la petite ligne sous « Choisis ta table » ; apresAutre : après « Une autre
   table » (aux Premiers pas : le champ de son nom) */
function ctBouton(sel, { id, cls = '', sous = '', cache = sel, apresAutre = null }){
  const b = document.createElement('button');
  b.type = 'button'; b.id = id; b.className = 'ct-choix' + (cls ? ' ' + cls : ''); b.setAttribute('aria-haspopup', 'dialog');
  cache.classList.add('ct-cache'); cache.setAttribute('aria-hidden', 'true'); sel.tabIndex = -1;
  const c = { sel, b, apresAutre, peindre: anime => ctPeint(c, sous, anime) };
  b.addEventListener('click', () => ctOuvre(c));
  sel.addEventListener('change', () => c.peindre(false));
  c.peindre(false);
  return b;
}
function ctPeint(c, sous, anime){
  const b = c.b, v = c.sel.value, t = ctListe().find(x => x.id === v), s = v ? ppStatutDe(v) : null, photo = v && CT_PHOTOS[v];
  b.textContent = ''; b.classList.toggle('ct-choisie', !!v); b.classList.toggle('ct-avec-photo', !!photo);
  const tx = document.createElement('span'), fin = document.createElement('span');
  tx.className = 'ct-choix-txt';
  if (photo){
    const f = document.createElement('span'), im = document.createElement('img');
    f.className = 'ct-photo' + (anime ? ' ct-arrive' : ''); im.src = photo; im.alt = ''; im.decoding = 'async'; f.appendChild(im); b.appendChild(f);
  } else {
    const ic = document.createElement('span'); ic.className = 'ct-ic'; ic.setAttribute('aria-hidden', 'true'); ic.innerHTML = PP_IC.table; b.appendChild(ic);
  }
  if (!v){
    const nm = document.createElement('b'); nm.textContent = 'Choisis ta table'; tx.appendChild(nm);
    if (sous){ const p = document.createElement('span'); p.className = 'ct-sous'; p.textContent = sous; tx.appendChild(p); }
    fin.className = 'ct-fleche'; fin.setAttribute('aria-hidden', 'true'); fin.innerHTML = CT_IC.fleche;
  } else {
    if (t){ const mk = document.createElement('span'); mk.className = 'ct-marque-nom'; mk.textContent = ppMarque(t.nom); tx.appendChild(mk); }
    const nm = document.createElement('b'); nm.className = 'ct-nom'; nm.textContent = t ? ctCourt(t.nom) : 'Une autre table'; tx.appendChild(nm);
    if (s){
      const p = document.createElement('span'), i = document.createElement('i'), tt = document.createElement('span');
      p.className = 'ct-pastille ct-st-' + s[0]; i.setAttribute('aria-hidden', 'true'); i.innerHTML = PP_ST_IC[s[0]]; tt.textContent = s[1];
      p.append(i, tt); tx.appendChild(p);
    }
    fin.className = 'ct-change'; fin.textContent = 'Changer';
  }
  b.append(tx, fin);
}

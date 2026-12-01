// Lot 95 « La vitrine refaite » : les vidéos de la page d'accueil (img/vitrine/), filmées dans le VRAI site, image par image.
// Rien n'est tourné à la caméra : un « joueur parfait » joue le niveau comme le site le ferait lui-même (ses courbes idéales
// `ideal()`), l'horloge est tenue (le temps du jeu suit la vidéo, les animations avancent d'une image à chaque image), le son
// est coupé. Méthode reprise de la fabrique des vidéos TikTok (marketing/video/fabrique/captures.js, hors Git).
// Usage : node tests/video-vitrine.js [jeu|table|tout|ecoute] [en] [--essai] [--reencode]
//   jeu   → jeu.mp4 (le premier écran : le swap des basses, la piste et la table, puis la carte « Parfait »), piste.mp4 (la piste
//           de près) et note.mp4 (la carte de résultat de près), chacune avec son image d'attente .jpg
//   table → table.mp4 (les Premiers pas : la DDJ-FLX4 branchée, on bouge le fader de gauche, le dessin suit)
//   en    → les mêmes, le site en anglais, dans img/vitrine/en/
//   --essai → quelques images entières dans captures/lot95/essai/, pour régler le cadrage
//   --reencode → refait seulement les mp4 à partir des images déjà filmées (captures/lot95/video[-en]/) ; avec « jeu », seulement
//               jeu.mp4 (lot 103 : recadré sans la barre du haut, voir recadreJeu)
//   ecoute → musique/vitrine-ecoute-a.mp3 (les 16 derniers temps de niv-luxury-a) et vitrine-ecoute-b.mp3 (les 16 premiers de
//            niv-diva-b1), pour « Écoute la différence » (124 BPM : les extraits de musique/ sont coupés pile sur un temps)
// Demande ffmpeg (installé avec winget). Le serveur de test est lancé tout seul sur un port libre.
const { chromium } = require('@playwright/test'), path = require('path'), fs = require('fs'), net = require('net');
const { spawn, execFileSync } = require('child_process');
const ARGS = process.argv.slice(2), EN = ARGS.includes('en'), ESSAI = ARGS.includes('--essai');
const QUOI = ARGS.find(a => ['jeu', 'table', 'tout', 'ecoute'].includes(a)) || 'tout', REENC = ARGS.includes('--reencode');
const RACINE = path.join(__dirname, '..'), OUT = path.join(RACINE, 'img', 'vitrine', EN ? 'en' : '');
const TRAV = path.join(RACINE, 'captures', 'lot95', 'video' + (EN ? '-en' : '')), ESSAIS = path.join(RACINE, 'captures', 'lot95', 'essai');
const FPS = 30, DSF = 2;
const S = o => JSON.stringify(o);
const libre = p => new Promise(ok => { const s = net.createServer(); s.once('error', () => ok(false)); s.listen(p, () => s.close(() => ok(true))); });
const vider = d => { fs.rmSync(d, { recursive: true, force: true }); fs.mkdirSync(d, { recursive: true }); };

// Le joueur : chapitres déjà vus, sans guide ni fiches, sans statistiques ni compte
const STOCK = { 'umami.disabled': '1', 'coach-guide-vu': '1', 'coach-fiches': S(['play', 'fader', 'low', 'cfx', 'echo', 'mid']), 'coach-ordre': '2',
  'coach-accueil': S({ passe: true, fini: '2026-10-16' }), 'coach-parcours': 'apprenti', 'coach-sons': '0', 'coach-chapitre': '1' };

// Encode des images numérotées en mp4 (H.264, lisible partout), à la largeur `w`, et garde une image d'attente.
// `recadre` (le jeu seulement, lot 103) : { video, poster }, les recadrages ffmpeg de la vidéo et de l'image d'attente.
function encoder(dos, nom, w, poster, recadre){
  const sortie = path.join(OUT, nom + '.mp4'), avant = recadre ? recadre.video + ',' : '', avantP = recadre ? recadre.poster(poster) + ',' : '';
  execFileSync('ffmpeg', ['-y', '-v', 'error', '-framerate', String(FPS), '-i', path.join(dos, '%04d.jpg'),
    '-vf', `${avant}scale=${w}:-2:flags=lanczos:out_range=tv,setsar=1,format=yuv420p`, '-color_range', 'tv', '-c:v', 'libx264', '-preset', 'slow', '-crf', '24', '-movflags', '+faststart', '-an', sortie]);
  execFileSync('ffmpeg', ['-y', '-v', 'error', '-i', path.join(dos, String(poster).padStart(4, '0') + '.jpg'), '-vf', `${avantP}scale=${w}:-2:flags=lanczos`, '-q:v', '4', path.join(OUT, nom + '.jpg')]);
  console.log(path.relative(RACINE, sortie), (fs.statSync(sortie).size / 1024).toFixed(0) + ' Ko');
}

// Lot 103 « La vitrine polie » : le jeu de la page d'accueil sans sa barre du haut (bulle et petit Vini, compte à rebours,
// « Regarde d'abord / Arrêter ») : le grand Vini est déjà posé sur le cadre, on ne le voyait plus en double. Le cadre suit le
// haut de la piste image par image (la piste remonte quand la bulle raccourcit, au swap : elle ne bouge plus à l'écran), puis
// passe tout en haut à l'arrivée de la carte « Parfait », pour la montrer en entier (Vini compris) : tout change d'un coup à cet
// instant (le jeu passe flou derrière la carte), un glissement montrait Vini coupé pendant quelques images.
// Le haut de la piste est lu dans les images : une colonne de pixels (à 45 % de la largeur, entre la bulle et le compte à
// rebours), le premier rang presque noir après le fond du jeu. La bulle s'arrête ~14 px au-dessus de la piste : pour laisser
// 22 px d'air sans en montrer le bas, la bande du haut est repeinte de la couleur du fond du jeu (lue dans l'image), sauf sur la carte.
function recadreJeu(dos, carteImg){
  const [W, H] = execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'stream=width,height', '-of', 'csv=p=0', path.join(dos, '0000.jpg')]).toString().trim().split(',').map(Number);
  const n = fs.readdirSync(dos).filter(f => /^\d{4}\.jpg$/.test(f)).length;
  const col = execFileSync('ffmpeg', ['-v', 'error', '-framerate', String(FPS), '-i', path.join(dos, '%04d.jpg'),
    '-vf', `crop=8:${H}:${Math.round(W * .45)}:0,scale=1:${H},format=gray`, '-f', 'rawvideo', '-'], { maxBuffer: 1 << 28 });
  const marge = Math.round(W * 22 / 1120), haut = [];   // 22 px au-dessus de la piste dans la vidéo finale (comme sur les côtés)
  for (let i = 0; i < n; i++){
    const c = col.subarray(i * H, (i + 1) * H);
    let y = -1;
    for (let k = Math.round(H * .03); k < H * .4 && y < 0; k++) if (c[k] < 15 && c[k + 1] < 15 && c[k + 2] < 15 && c[k + 3] < 15) y = k;
    haut.push(y < 0 ? null : Math.max(0, y - 2 - marge));
  }
  // la carte « Parfait » : y n'a plus de sens (fond flou) ; avant, une image sans piste lisible garde le cadre d'avant
  const fin = carteImg != null ? carteImg : n;
  for (let i = 0; i < fin; i++) if (haut[i] == null) haut[i] = i ? haut[i - 1] : 0;
  const lus = haut.slice(0, fin), yMax = Math.max(...lus), hc = H - yMax;   // la hauteur du cadre : la piste au plus bas
  // l'expression ffmpeg : des paliers (y change quand la bulle change de hauteur), puis 0 dès la carte
  const paliers = []; for (let i = 0; i < fin; i++) if (!paliers.length || paliers[paliers.length - 1][1] !== lus[i]) paliers.push([i, lus[i]]);
  let expr = carteImg != null ? '0' : `${lus[fin - 1] || 0}`;
  for (let k = paliers.length - 1; k >= 0; k--){ const fe = k + 1 < paliers.length ? paliers[k + 1][0] : fin; expr = `if(lt(n,${fe}),${paliers[k][1]},${expr})`; }
  const yDe = i => i < fin ? lus[i] : 0;
  // la bande repeinte : tout ce qui est à plus de 10 px au-dessus de la piste ; sa couleur, le fond juste au-dessus de la piste
  const peint = marge + 2 - Math.round(W * 10 / 1120);
  const fond = execFileSync('ffmpeg', ['-v', 'error', '-i', path.join(dos, '0000.jpg'), '-vf', `format=rgb24,crop=1:1:${Math.round(W * .45)}:${lus[0] + 2 + marge - 8}`, '-f', 'rawvideo', '-'])
    .toString('hex').slice(0, 6);
  const boite = `drawbox=x=0:y=0:w=iw:h=${peint}:color=0x${fond}@1:t=fill`;
  console.log(`recadrage du jeu : ${W}×${H} → ${W}×${hc}, paliers ${S(paliers)}, carte à l'image ${carteImg}, bande de ${peint} px en #${fond}`);
  // en RGB d'abord : la bande garde exactement la couleur lue (peinte en YUV, elle sortait plus claire)
  return { video: `format=rgb24,crop=${W}:${hc}:0:'${expr}',${boite}:enable='lt(n,${fin})'`, poster: i => `format=rgb24,crop=${W}:${hc}:0:${yDe(i)}` + (i < fin ? ',' + boite : ''), hauteur: hc, largeur: W };
}

// Tient l'horloge d'une page : `pas()` avance d'une image (le temps des animations CSS compris)
async function tenir(p){
  await p.clock.pauseAt(await p.evaluate(() => Date.now() + 50));
  await p.evaluate(() => { window.__nes = new WeakMap(); });
  let t = 0;
  return async () => {
    t += 1000 / FPS;
    await p.clock.runFor(Math.round(1000 / FPS));
    await p.evaluate(ms => { for (const an of document.getAnimations()){ if (!window.__nes.has(an)) window.__nes.set(an, ms); try { an.pause(); an.currentTime = Math.max(0, ms - window.__nes.get(an)); } catch (x) {} } }, t);
  };
}

async function nouvellePage(nav, base, stock, adresse, haut = 768){
  const ctx = await nav.newContext({ viewport: { width: 1366, height: haut }, deviceScaleFactor: DSF, locale: EN ? 'en-US' : 'fr-FR' });
  await ctx.route(/umami|posthog|googletagmanager|firebase|gstatic\.com\/firebasejs|stripe/i, r => r.abort());
  await ctx.addInitScript(d => { window.DJINGOOD_LIBRE = true; if (!sessionStorage.getItem('__pret')){ localStorage.clear(); for (const [k, v] of Object.entries(d)) localStorage.setItem(k, v); sessionStorage.setItem('__pret', '1'); } },
    Object.assign(EN ? { 'coach-langue': 'en' } : {}, stock));
  const p = await ctx.newPage(), erreurs = []; p.on('pageerror', e => erreurs.push(String(e)));
  await p.clock.install();
  await p.goto(base + adresse);
  await p.evaluate(() => document.fonts.ready);
  await p.waitForFunction(() => !document.documentElement.classList.contains('trad'), null, { timeout: 15000 });
  p.__erreurs = erreurs;
  return p;
}

/* ---------- Le jeu : « Le swap des basses » (chapitre 1, niveau 6), du temps 52 à la carte de résultat ---------- */
const JEU = { niveau: 5, debut: 52, fin: 72, apres: 3.6 };   // apres : secondes de carte « Parfait » à la fin
async function filmeJeu(nav, base){
  // un écran un peu plus haut que 768 px : la table tient en entier sous la piste
  const p = await nouvellePage(nav, base, STOCK, '/index.html?tout=1#apprendre', 820);
  await p.locator('.node').first().waitFor(); await p.waitForTimeout(800);
  await p.evaluate(i => { setChapter(1); selectLesson(i); }, JEU.niveau); await p.waitForTimeout(800);
  const titre = await p.evaluate(() => LESSONS[li].title);
  await p.evaluate(({ s, e }) => { const l = LESSONS[li]; l.start = s; l.end = e; START = s; END = e; }, { s: JEU.debut, e: JEU.fin });
  // la carte de résultat réduite à l'essentiel (Vini, les étoiles, « Parfait », les deux boutons) : ni badges, ni compte, ni détail
  await p.addStyleTag({ content: '#result .rclose,#result .rplus,#result .rmeta,#result .rcompte,#result .rtout,#result .clair{display:none!important} #lcredit{visibility:hidden}' });
  await p.locator('#startBtn').click();
  await p.waitForFunction(() => typeof run !== 'undefined' && run && !run.demo, null, { timeout: 60000 });
  let y0 = -1, stable = 0;
  for (let n = 0; n < 40 && stable < 4; n++){ await p.waitForTimeout(100); const y = await p.evaluate(() => scrollY); stable = y === y0 ? stable + 1 : 0; y0 = y; }
  const pas = await tenir(p);
  await p.evaluate(() => {
    const g = Object.getOwnPropertyDescriptor(BaseAudioContext.prototype, 'currentTime').get;
    window.__faux = null;
    Object.defineProperty(ac, 'currentTime', { configurable: true, get(){ return window.__faux == null ? g.call(this) : window.__faux; } });
    ac.getOutputTimestamp = () => ({ contextTime: ac.currentTime, performanceTime: performance.now() });
    try { master.gain.value = 0; } catch (e) {}
  });
  const P = await p.evaluate(() => P);
  const N = Math.round(((JEU.fin - JEU.debut) * P + JEU.apres) * FPS);
  const dos = path.join(TRAV, 'jeu'); vider(dos);
  // les cadres, lus une fois la partie en route : l'écran du jeu (de la bulle de Vini au bas de la table), la piste, la carte
  let cadre = null, cadrePiste = null, swapImg = null, carteImg = null, carte = null;
  // une demi-seconde d'élan avant la première image : la page a fini de se placer quand on mesure les cadres
  for (let i = -15; i < N; i++){
    const b = JEU.debut + i / FPS / P;
    await p.evaluate(b => {
      if (!run) return;
      window.__faux = run.t0 + (b - START) * P;
      const L = LESSONS[li]; if (b < START) return;
      let ch = false;
      for (const k of L.user || []){ const v = ideal(k, b); if (Math.abs(ctrl[k] - v) > 1e-4){ ctrl[k] = v; ch = true; } }
      if (ch) applyCtrl();
    }, b);
    await pas();
    if (i < 0) continue;
    if (!cadre){
      cadre = await p.evaluate(() => {
        const r = s => document.querySelector(s).getBoundingClientRect();
        const app = r('#stage'), haut = Math.min(r('#tip').top, r('#lvlVini').top) - 14, bas = Math.min(r('.deck').bottom + 14, r('#lcredit').top || 1e9);   // la ligne des morceaux, sous la table, reste hors de l'image
        const piste = r('#hw');
        return { jeu: { x: app.left, y: Math.max(0, haut), width: app.width, height: Math.min(innerHeight, bas) - Math.max(0, haut) }, piste };
      });
      // la piste de près : 16:9, de la bulle de Vini au haut de la table, centrée sur la ligne MAINTENANT
      const pz = cadre.piste, w = Math.round(pz.width * .66), h = Math.round(w * 9 / 16);
      const nowX = pz.left + Math.max(90, pz.width * .22);
      cadrePiste = { x: Math.max(cadre.jeu.x, Math.min(nowX - w * .32, cadre.jeu.x + cadre.jeu.width - w)), y: Math.max(0, pz.bottom - h + 10), width: w, height: h };
      console.log('cadres', S(cadre.jeu), S(cadrePiste));
    }
    if (swapImg == null && b >= 64) swapImg = i;
    const fini = await p.evaluate(() => !document.getElementById('result').hidden);
    if (fini && carteImg == null){ carteImg = i; }
    if (fini && !carte){
      carte = await p.evaluate(() => { const c = document.querySelector('#result .rcard').getBoundingClientRect(), n = document.getElementById('next').getBoundingClientRect();
        return { left: c.left, top: c.top, right: c.right, bottom: Math.max(n.bottom, c.bottom) }; });
    }
    if (ESSAI){ if (i % 45 === 0 || i === N - 1) await p.screenshot({ path: path.join(ESSAIS, `jeu-${String(i).padStart(4, '0')}.png`) }); continue; }
    await p.screenshot({ path: path.join(dos, String(i).padStart(4, '0') + '.jpg'), type: 'jpeg', quality: 92, clip: cadre.jeu });
    if (!fini) await p.screenshot({ path: path.join(dos, 'p' + String(i).padStart(4, '0') + '.jpg'), type: 'jpeg', quality: 92, clip: cadrePiste });   // la piste s'arrête à la carte
    if (fini){
      const w = Math.round((carte.right - carte.left) + 120), h = Math.round(w * 9 / 16), cx = (carte.left + carte.right) / 2, cy = (carte.top + carte.bottom) / 2;
      const hh = Math.max(h, carte.bottom - carte.top + 60), ww = Math.max(w, Math.round(hh * 16 / 9));
      await p.screenshot({ path: path.join(dos, 'c' + String(i - carteImg).padStart(4, '0') + '.jpg'), type: 'jpeg', quality: 92,
        clip: { x: Math.max(0, cx - ww / 2), y: Math.max(0, cy - hh / 2), width: ww, height: hh } });
    }
    if (i % 60 === 0) process.stdout.write(`  image ${i}/${N} · temps ${b.toFixed(2)}\n`);
  }
  console.log(`« ${titre} » : ${N} images, swap à l'image ${swapImg} (${(swapImg / FPS).toFixed(2)} s), carte à l'image ${carteImg} (${carteImg != null ? (carteImg / FPS).toFixed(2) : '?'} s) ; erreurs : ${p.__erreurs.length ? p.__erreurs.join(' | ') : 'aucune'}`);
  await p.context().close();
  if (ESSAI) return;
  // les images de la piste et de la carte, renumérotées pour ffmpeg
  const dp = path.join(TRAV, 'piste'), dc = path.join(TRAV, 'note'); vider(dp); vider(dc);
  for (const f of fs.readdirSync(dos)){
    if (f.startsWith('p')) fs.renameSync(path.join(dos, f), path.join(dp, f.slice(1)));
    else if (f.startsWith('c')) fs.renameSync(path.join(dos, f), path.join(dc, f.slice(1)));
  }
  encoder(dos, 'jeu', 1120, swapImg + Math.round(FPS * .4), recadreJeu(dos, carteImg));
  encoder(dp, 'piste', 960, Math.max(0, swapImg - Math.round(FPS * 1.5)));
  encoder(dc, 'note', 960, Math.min(fs.readdirSync(dc).length - 1, Math.round(FPS * 1.2)));
  fs.writeFileSync(path.join(OUT, 'jeu.json'), S({ swap: +(swapImg / FPS).toFixed(2), carte: +(carteImg / FPS).toFixed(2), duree: +(N / FPS).toFixed(2) }) + '\n');
}

/* ---------- La table : les Premiers pas, la DDJ-FLX4 branchée, le fader de gauche qui monte et redescend ---------- */
const fausseTable = () => { const inputs = new Map([['1', { id: '1', name: 'DDJ-FLX4', onmidimessage: null }]]); navigator.requestMIDIAccess = () => Promise.resolve({ inputs, outputs: new Map(), onstatechange: null });
  window.__midi = { envoyer: (...d) => { for (const i of inputs.values()) if (i.onmidimessage) i.onmidimessage({ data: d }); } }; };
async function filmeTable(nav, base){
  const p = await nouvellePage(nav, base, {}, '/index.html#accueil');
  await p.addInitScript(fausseTable);
  // la fausse table doit être là avant le chargement : on recharge avec elle
  await p.reload(); await p.evaluate(() => document.fonts.ready);
  await p.waitForFunction(() => !document.documentElement.classList.contains('trad'), null, { timeout: 15000 });
  await p.evaluate(() => { pp.rep.niveau = 'debut'; pp.entree = true; pp.i = PP_I('table'); ppRender(0); });
  await p.waitForSelector('#ppTest svg');
  const pas = await tenir(p);
  // l'écran a fini d'arriver et la bulle de Vini de s'écrire avant la première image
  for (let i = 0; i < FPS * 3; i++) await pas();
  const dos = path.join(TRAV, 'table'); vider(dos);
  const DUREE = 6.5, N = Math.round(DUREE * FPS);
  let cadre = null;
  // le fader de gauche : en bas, monte, redescend (comme on le demande), deux fois ; message MIDI du fader de la voie 1 de la FLX4
  const fader = await p.evaluate(() => { const m = (typeof DEFAULT_MAP !== 'undefined' && DEFAULT_MAP.faderA) || null; return m; });
  for (let i = 0; i < N; i++){
    // immobile 1,2 s (Vini attend), puis le fader monte et redescend, deux fois
    const t = i / FPS, u = t - 1.2, v = u < 0 ? 0 : Math.round(127 * Math.abs(Math.sin(Math.min(u, 4.4) / 2.2 * Math.PI)));
    if (fader) await p.evaluate(([f, v]) => { const st = 0xB0 + (f.ch != null ? f.ch : 0); window.__midi.envoyer(st, f.cc != null ? f.cc : f.n, v); }, [fader, v]);
    await pas();
    if (!cadre){
      cadre = await p.evaluate(() => { const a = document.getElementById('ppOpts').getBoundingClientRect(), z = document.querySelector('#ppTest svg').getBoundingClientRect(), b = document.querySelector('#pp .pp-bubble, .pp-bubble');
        const bb = b ? b.getBoundingClientRect() : a;
        const x = Math.min(a.left, z.left) - 24, r = Math.max(a.right, z.right) + 24, y = Math.min(bb.top, a.top) - 16, bas = z.bottom + 16;
        let w = r - x, h = bas - y; if (w / h > 16 / 9) h = w * 9 / 16; else w = h * 16 / 9;
        const cx = (x + r) / 2; return { x: Math.max(0, cx - w / 2), y: Math.max(0, y), width: Math.min(w, innerWidth), height: Math.min(h, innerHeight - Math.max(0, y)) }; });
      console.log('cadre table', S(cadre), 'fader', S(fader));
    }
    if (ESSAI){ if (i % 40 === 0) await p.screenshot({ path: path.join(ESSAIS, `table-${String(i).padStart(4, '0')}.png`) }); continue; }
    await p.screenshot({ path: path.join(dos, String(i).padStart(4, '0') + '.jpg'), type: 'jpeg', quality: 92, clip: cadre });
  }
  console.log(`table : ${N} images ; erreurs : ${p.__erreurs.length ? p.__erreurs.join(' | ') : 'aucune'}`);
  await p.context().close();
  if (!ESSAI) encoder(dos, 'table', 960, N - 6);   // l'image d'attente : « Ta table répond ! », la bulle écrite
}

// Les deux extraits d'« Écoute la différence » : 16 temps chacun, avec 4 ms de fondu aux bouts (pas de clic)
function ecoute(){
  const T = 60 / 124, D = (16 * T).toFixed(6), fin = (16 * T - .004).toFixed(6), M = path.join(RACINE, 'musique');
  for (const [src, debut, nom] of [['niv-luxury-a', 120 * T, 'vitrine-ecoute-a'], ['niv-diva-b1', 0, 'vitrine-ecoute-b']]){
    execFileSync('ffmpeg', ['-y', '-v', 'error', '-i', path.join(M, src + '.mp3'), '-af', `atrim=start=${debut.toFixed(6)}:duration=${D},asetpts=PTS-STARTPTS,afade=t=in:d=0.004,afade=t=out:st=${fin}:d=0.004`,
      '-c:a', 'libmp3lame', '-b:a', '128k', path.join(M, nom + '.mp3')]);
    console.log('musique/' + nom + '.mp3');
  }
}
// Refait les mp4 depuis les images déjà filmées (mêmes images d'attente que le film)
function reencode(){
  const j = JSON.parse(fs.readFileSync(path.join(OUT, 'jeu.json'), 'utf8')), swap = Math.round(j.swap * FPS);
  const n = d => fs.readdirSync(path.join(TRAV, d)).filter(f => f.endsWith('.jpg')).length;
  encoder(path.join(TRAV, 'jeu'), 'jeu', 1120, swap + Math.round(FPS * .4), recadreJeu(path.join(TRAV, 'jeu'), Math.round(j.carte * FPS)));
  if (QUOI === 'jeu') return;   // lot 103 : « jeu --reencode » ne refait que jeu.mp4
  encoder(path.join(TRAV, 'piste'), 'piste', 960, Math.max(0, swap - Math.round(FPS * 1.5)));
  encoder(path.join(TRAV, 'note'), 'note', 960, Math.min(n('note') - 1, Math.round(FPS * 1.2)));
  encoder(path.join(TRAV, 'table'), 'table', 960, n('table') - 6);
}

(async () => {
  if (QUOI === 'ecoute'){ ecoute(); return; }
  fs.mkdirSync(OUT, { recursive: true });
  if (REENC){ reencode(); return; }
  if (ESSAI) vider(ESSAIS);
  let port = 0; for (let q = 8960 + Math.floor(Math.random() * 30); q < 9060; q++) if (await libre(q)){ port = q; break; }
  const srv = spawn(process.execPath, [path.join(__dirname, 'serveur.js'), '--tests'], { stdio: 'ignore', env: Object.assign({}, process.env, { DJ_PORT: String(port) }) });
  await new Promise(r => setTimeout(r, 900));
  const nav = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] });
  try {
    const base = 'http://localhost:' + port;
    if (QUOI === 'jeu' || QUOI === 'tout') await filmeJeu(nav, base);
    if (QUOI === 'table' || QUOI === 'tout') await filmeTable(nav, base);
  } finally { await nav.close(); srv.kill(); }
})().catch(e => { console.error(e); process.exit(1); });

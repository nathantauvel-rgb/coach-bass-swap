// Lot 83 « La page d'accueil » : une page comme celles des SaaS, montrée à la moitié des nouveaux venus à la place du premier
// écran de Vini (js/vitrine.js), et le groupe du test envoyé avec chaque statistique (js/stats.js).
const { test, expect } = require('@playwright/test');
const { ouvrir, sansBandeau, menuAvis } = require('./outils');
const { FAUX } = require('./faux-firebase');

// Un nouveau venu : ni réponses aux questions de Vini, ni guide vu
const NOUVEAU = { 'coach-guide-vu': null, 'coach-fiches': null, 'coach-accueil': null };
const PAGE = Object.assign({ 'coach-vitrine': 'page' }, NOUVEAU);
const FAUX_UMAMI = `window.__stats = []; window.umami = { track(n, d){ window.__stats.push(d === undefined ? [n] : [n, d]); } };`;
// Un vrai navigateur (pas un robot de test) dont le tirage au sort tombe sur `r`
const VRAI = r => `Object.defineProperty(Navigator.prototype, 'webdriver', { get: () => false }); Math.random = () => ${r};`;

test.describe('Page d\'accueil (lot 83)', () => {
  test('groupe « page » : la page s\'ouvre à la place de Vini, tient dans un écran de 1366 × 768, sans erreur', async ({ page }) => {
    const erreurs = await ouvrir(page, { onglet: '', stockage: PAGE });
    await expect(page.locator('#vitrine')).toBeVisible();
    await expect(page.locator('#pp')).toBeHidden();
    await expect(page.locator('#vtTitre')).toHaveText(/^Apprends\s*à mixer\s*sur ta table,\s*en jouant$/);
    // la vidéo n'est chargée que pour ceux qui voient la page (lot 95 : le vrai jeu filmé image par image, tests/video-vitrine.js)
    await expect(page.locator('#vtVideo')).toHaveAttribute('src', 'img/vitrine/jeu.mp4');
    await expect(page.locator('#vtVideo')).toHaveAttribute('poster', 'img/vitrine/jeu.jpg');
    // lot 95 : le jeu à côté du titre, en entier dans le premier écran, et « C'est parti » s'y voit sans faire défiler
    const ecran = await page.locator('.vt-ecran video').boundingBox(), go = await page.locator('#vtGo').boundingBox(), titre = await page.locator('#vtTitre').boundingBox();
    expect(ecran.x).toBeGreaterThan(titre.x + titre.width - 1);
    expect(ecran.y + ecran.height).toBeLessThanOrEqual(768);
    expect(go.y + go.height).toBeLessThanOrEqual(768);
    await expect(page.locator('.vt-marques')).toHaveCount(0);   // plus de bande de marques
    // Vini au casque sur le bord de l'écran du jeu et à côté d'« Écoute la différence » (sans nom lu à voix haute : il décore)
    await expect(page.locator('#vtViniHeros svg')).toHaveCount(1);
    await expect(page.locator('#vtViniEcoute svg')).toHaveCount(1);
    await expect(page.locator('#vtViniHeros')).toHaveAttribute('aria-hidden', 'true');
    // lot 95 : plus d'onde décorative ni d'étiquettes en capitales espacées ; la piste d'« Écoute la différence », 3 étapes
    await expect(page.locator('.vt-cue, .vt-label, #vtViniOnde')).toHaveCount(0);
    await expect(page.locator('canvas#vtOnde')).toHaveCount(1);
    await expect(page.locator('.vt-etape')).toHaveCount(3);
    // les titres dans la police des vidéos (chargée seulement pour ceux qui voient la page)
    await expect(page.locator('link#vtPolice')).toHaveCount(1);
    // lot 82 : tout le chapitre 1 est offert (le texte suit NIV_GRATUITS)
    const ch1 = await page.evaluate(() => NIV_GRATUITS >= BASE_LESSONS.length);
    await expect(page.locator('#vtNiv')).toHaveText(ch1 ? 'Tout le chapitre 1 avec ta table' : `Tes ${await page.evaluate(() => NIV_GRATUITS)} premiers niveaux avec ta table`);
    await expect(page.locator('.vt-faq details')).toHaveCount(6);
    await expect(page.locator('.vt-tel')).toBeHidden();   // la phrase du téléphone ne s'affiche pas sur ordinateur
    await sansBandeau(page);
    expect(erreurs).toEqual([]);
  });

  test('« C\'est parti » ouvre directement la première question de Vini (pas de second « C\'est parti »)', async ({ page }) => {
    await ouvrir(page, { onglet: '', stockage: PAGE, avant: FAUX_UMAMI });
    await page.locator('#vtGo').click();
    await expect(page.locator('#vitrine')).toBeHidden();
    await expect(page.locator('#pp')).toBeVisible();
    expect(await page.evaluate(() => PP_ETAPES[pp.i])).toBe('niveau');
    await expect(page.locator('#ppAsk')).toContainText('Tu en es où avec le mix');
    // le clic compte une fois, avec le groupe du test
    const envois = await page.evaluate(() => window.__stats);
    expect(envois).toContainEqual(['page-accueil-go', { accueil: 'page' }]);
    // lot 96 : la flèche de la première question ramène à la page (avant : au bonjour de Vini, que la page remplace)
    await expect(page.locator('#ppBack')).toBeVisible();
    await page.locator('#ppBack').click();
    await expect(page.locator('#vitrine')).toBeVisible();
    await expect(page.locator('#pp')).toBeHidden();
    // et « C'est parti » refait la même chose, une seule fois compté
    await page.locator('#vtGo').click();
    await expect(page.locator('#pp')).toBeVisible();
    expect(await page.evaluate(() => PP_ETAPES[pp.i])).toBe('niveau');
  });

  test('la flèche du navigateur ramène des questions à la page, là où on l\'avait laissée (lot 96)', async ({ page }) => {
    const erreurs = await ouvrir(page, { onglet: '', stockage: PAGE });
    const avant = await page.evaluate(() => history.length);
    await page.locator('#vtGo4').scrollIntoViewIfNeeded();
    const haut = await page.evaluate(() => $('vitrine').scrollTop);
    expect(haut).toBeGreaterThan(300);
    await page.locator('#vtGo4').click();
    await expect(page.locator('#pp')).toBeVisible();
    expect(await page.evaluate(() => history.length)).toBe(avant + 1);
    // une question plus loin, la flèche du navigateur ramène tout droit à la page, au même endroit, sans changer d'adresse
    await page.locator('#ppOpts .pp-opt').first().click();
    await page.locator('#ppGo').click();
    await expect.poll(() => page.evaluate(() => PP_ETAPES[pp.i])).toBe('table');
    await page.evaluate(() => history.back());
    await expect(page.locator('#vitrine')).toBeVisible();
    await expect(page.locator('#pp')).toBeHidden();
    expect(Math.abs(await page.evaluate(() => $('vitrine').scrollTop) - haut)).toBeLessThan(5);
    expect(new URL(page.url()).hash).toBe('');
    expect(await page.evaluate(() => history.length)).toBe(avant + 1);
    // la flèche du haut recule d'une question, et depuis la première recule aussi dans l'historique : on revient au départ
    await page.locator('#vtGo').scrollIntoViewIfNeeded();
    await page.locator('#vtGo').click();
    await page.locator('#ppOpts .pp-opt').first().click();
    await page.locator('#ppGo').click();
    await expect.poll(() => page.evaluate(() => PP_ETAPES[pp.i])).toBe('table');
    await page.locator('#ppBack').click();
    expect(await page.evaluate(() => PP_ETAPES[pp.i])).toBe('niveau');
    await page.locator('#ppBack').click();
    await expect(page.locator('#vitrine')).toBeVisible();
    expect(await page.evaluate(() => history.state)).toBeNull();
    expect(await page.evaluate(() => history.length)).toBe(avant + 1);
    expect(erreurs).toEqual([]);
  });

  test('page rechargée pendant les questions : « C\'est parti » ne pose pas une deuxième étape, un seul retour suffit (gardien)', async ({ page }) => {
    await ouvrir(page, { onglet: '', stockage: PAGE });
    await page.locator('#vtGo').click();
    await expect(page.locator('#pp')).toBeVisible();
    const pose = await page.evaluate(() => history.length);
    await page.reload();
    await expect(page.locator('#vitrine')).toBeVisible();
    await page.locator('#vtGo').click();
    await expect(page.locator('#pp')).toBeVisible();
    expect(await page.evaluate(() => history.length)).toBe(pose);
    await page.evaluate(() => history.back());
    await expect(page.locator('#vitrine')).toBeVisible();
    await expect(page.locator('#pp')).toBeHidden();
  });

  test('le bouton du bas de la page fait la même chose', async ({ page }) => {
    await ouvrir(page, { onglet: '', stockage: PAGE });
    await page.locator('#vtGo2').scrollIntoViewIfNeeded();
    await page.locator('#vtGo2').click();
    await expect(page.locator('#pp')).toBeVisible();
    expect(await page.evaluate(() => PP_ETAPES[pp.i])).toBe('niveau');
  });

  test('groupe « vini » : l\'écran de Vini, comme avant', async ({ page }) => {
    await ouvrir(page, { onglet: '', stockage: Object.assign({ 'coach-vitrine': 'vini' }, NOUVEAU) });
    await expect(page.locator('#pp')).toBeVisible();
    await expect(page.locator('#vitrine')).toBeHidden();
    expect(await page.evaluate(() => PP_ETAPES[pp.i])).toBe('salut');
    // les vidéos ne sont pas téléchargées, ni la police des titres de la page
    expect(await page.locator('#vtVideo').getAttribute('src')).toBeNull();
    expect(await page.locator('#vtEtVideo').getAttribute('src')).toBeNull();
    await expect(page.locator('link#vtPolice')).toHaveCount(0);
  });

  test('un joueur déjà venu ne voit jamais la page, même rangé dans le groupe « page »', async ({ page }) => {
    await ouvrir(page, { onglet: '', stockage: { 'coach-vitrine': 'page', 'coach-parcours': 'debut' } });
    await expect(page.locator('#vitrine')).toBeHidden();
    await expect(page.locator('#pp')).toBeHidden();
  });

  test('quiz fait mais compte pas encore créé : on reprend sur le plan, sans la page', async ({ page }) => {
    await ouvrir(page, { onglet: '', avant: FAUX, stockage: Object.assign({}, PAGE, { 'coach-accueil': JSON.stringify({ niveau: 'debut', table: 'table', modele: 'flx4', min: 10, oreille: 6, mur: true, fini: '2026-11-20' }) }) });
    await expect(page.locator('#pp')).toBeVisible();
    await expect(page.locator('#vitrine')).toBeHidden();
    expect(await page.evaluate(() => PP_ETAPES[pp.i])).toBe('plan');
  });

  test('les tests automatiques restent sur l\'écran de Vini et ne sont rangés dans aucun groupe', async ({ page }) => {
    await ouvrir(page, { onglet: '', stockage: NOUVEAU, avant: FAUX_UMAMI });
    await expect(page.locator('#pp')).toBeVisible();
    await expect(page.locator('#vitrine')).toBeHidden();
    expect(await page.evaluate(() => localStorage.getItem('coach-vitrine'))).toBeNull();
    // et rien n'est ajouté aux statistiques
    expect(await page.evaluate(() => window.__stats.filter(e => e[1] && 'accueil' in e[1]))).toEqual([]);
  });

  test('un vrai nouveau venu est tiré au sort une fois : le groupe est gardé, compté, et suit chaque envoi', async ({ page }) => {
    await ouvrir(page, { onglet: '', stockage: NOUVEAU, avant: FAUX_UMAMI + VRAI(0.2) });
    await expect(page.locator('#vitrine')).toBeVisible();
    expect(await page.evaluate(() => localStorage.getItem('coach-vitrine'))).toBe('page');
    const envois = await page.evaluate(() => window.__stats);
    expect(envois).toContainEqual(['test-accueil', { groupe: 'page', accueil: 'page' }]);
    // un envoi qui n'avait pas de données part avec le groupe
    await page.evaluate(() => stat('essai-quelconque'));
    expect(await page.evaluate(() => window.__stats.at(-1))).toEqual(['essai-quelconque', { accueil: 'page' }]);
  });

  test('l\'autre moitié tombe sur Vini, et le reste au rechargement', async ({ page }) => {
    await ouvrir(page, { onglet: '', stockage: NOUVEAU, avant: VRAI(0.7) });
    await expect(page.locator('#pp')).toBeVisible();
    await expect(page.locator('#vitrine')).toBeHidden();
    expect(await page.evaluate(() => localStorage.getItem('coach-vitrine'))).toBe('vini');
    await page.reload();
    await expect(page.locator('#pp')).toBeVisible();
    await expect(page.locator('#vitrine')).toBeHidden();
  });

  test('?accueil=page montre la page sans ranger le navigateur ni rien compter', async ({ page }) => {
    await page.addInitScript(FAUX_UMAMI);
    await page.goto('/index.html?accueil=page');
    await expect(page.locator('#vitrine')).toBeVisible();
    expect(await page.evaluate(() => localStorage.getItem('coach-vitrine'))).toBeNull();
    expect(await page.evaluate(() => window.__stats.map(e => e[0]))).not.toContain('test-accueil');
  });

  test('« J\'ai déjà un compte » ouvre la fenêtre du compte par-dessus ; connecté, la page s\'efface', async ({ page }) => {
    await ouvrir(page, { onglet: '', stockage: PAGE, avant: FAUX });
    await page.locator('#vtDeja').click();
    await expect(page.locator('#compte')).toBeVisible();
    await expect(page.locator('#vitrine')).toBeVisible();
    // la fenêtre du compte est bien au-dessus de la page (c'est elle qu'on touche au milieu de l'écran)
    expect(await page.evaluate(() => { const b = document.querySelector('#compte .quiz-card, #compte > *').getBoundingClientRect();
      return !!document.elementFromPoint(b.left + b.width / 2, b.top + 20).closest('#compte'); })).toBe(true);
    // fermée sans se connecter : la page est toujours là
    await page.keyboard.press('Escape');
    await page.evaluate(() => closeCompte());
    await expect(page.locator('#vitrine')).toBeVisible();
    // une connexion depuis la page : elle s'efface, et un compte encore vide fait les questions de Vini
    await page.evaluate(() => vitrineConnecte());
    await expect(page.locator('#vitrine')).toBeHidden();
    await expect(page.locator('#pp')).toBeVisible();
  });

  test('en anglais : toute la page est traduite, avec les images anglaises', async ({ page }) => {
    await ouvrir(page, { onglet: '', stockage: Object.assign({ 'coach-langue': 'en' }, PAGE) });
    await page.waitForFunction(() => !document.documentElement.classList.contains('trad'));
    await expect(page.locator('#vtTitre')).toHaveText(/^Learn\s*to mix\s*on your controller,\s*by playing$/);
    await expect(page.locator('#vtGo')).toHaveText("Let's go");
    await expect(page.locator('#vtNiv')).toHaveText('All of chapter 1 with your controller');
    await expect(page.locator('.vt-ecoute h2')).toHaveText('Hear the difference');
    await expect(page.locator('#vtRate')).toHaveText('Botched transition');
    await expect(page.locator('#vtBien')).toHaveText('Clean transition');
    await expect(page.locator('label[for="vtChoixTable"]')).toHaveText('Is your controller recognized?');
    await expect(page.locator('#vtGo4')).toHaveText('Start for free');
    await expect(page.locator('.vt-etape span').first()).toHaveText('Plug in your controller');
    await expect(page.locator('.vt-etapes')).toHaveAttribute('aria-label', 'How it works');
    // lot 95 : les vidéos du jeu filmé en anglais
    await expect(page.locator('#vtVideo')).toHaveAttribute('src', 'img/vitrine/en/jeu.mp4');
    await expect(page.locator('#vtEtVideo')).toHaveAttribute('poster', 'img/vitrine/en/table.jpg');
    await page.selectOption('#vtModele', 'flx4');
    await expect(page.locator('#vtStatut')).toHaveText('Recognized on its own');
    const manque = await page.evaluate(() => [...window.__enManque].filter(t => document.getElementById('vitrine').textContent.includes(t)));
    expect(manque).toEqual([]);
  });

  test('le groupe reste sur l\'appareil : il ne part pas dans le compte en ligne (gardien)', async ({ page }) => {
    await ouvrir(page, { onglet: '', stockage: { 'coach-vitrine': 'page', 'coach-parcours': 'debut' } });
    expect(await page.evaluate(() => cptSuivie('coach-vitrine'))).toBe(false);
    expect(await page.evaluate(() => Object.keys(cptDonnees()))).not.toContain('coach-vitrine');
  });

  test('« Tout recommencer à zéro » garde le groupe : on ne change pas de groupe en cours de test (gardien)', async ({ page }) => {
    await ouvrir(page, { stockage: { 'coach-vitrine': 'vini', 'coach-parcours': 'debut', 'coach-lecons': JSON.stringify({ 0: 3 }) } });
    await menuAvis(page);
    await page.locator('.avreset summary').click();
    await page.locator('#avReset').click();
    await expect(page.locator('#pp')).toBeVisible();   // redevenu un nouveau venu : les questions de Vini, son groupe
    expect(await page.evaluate(() => localStorage.getItem('coach-vitrine'))).toBe('vini');
    await expect(page.locator('#vitrine')).toBeHidden();
  });

  test('la présentation mène directement chez Vini : pas une deuxième page d\'accueil, pas compté dans le test', async ({ page }) => {
    await page.goto('/presentation.html');
    const liens = await page.locator('a.cta, .pres-haut a.ghost').evaluateAll(l => l.map(a => a.getAttribute('href')));
    expect(liens.length).toBeGreaterThanOrEqual(3);
    for (const h of liens) expect(h).toBe('index.html?accueil=vini');
  });

  // Gardien de l'habillage « moins IA » : la scène de Vini du bas de la page avait le même masque (psDerriere) que le premier
  // écran des Premiers pas, et le navigateur prenait la copie cachée : les pieds de Vini passaient devant la table
  test('la scène du bas de la page a son propre masque : celui des Premiers pas reste le seul à son nom', async ({ page }) => {
    await ouvrir(page, { onglet: '', stockage: Object.assign({ 'coach-vitrine': 'vini' }, NOUVEAU) });
    await expect(page.locator('#pp')).toBeVisible();
    const r = await page.evaluate(() => ({ ps: [...document.querySelectorAll('[id="psDerriere"]')].map(e => !!e.closest('#pp')),
      vt: [...document.querySelectorAll('[id="vtDerriere"]')].map(e => !!e.closest('#vitrine')),
      clipFin: getComputedStyle(document.querySelector('.vt-fin .ps-vini-clip')).clipPath }));
    expect(r.ps).toEqual([true]);
    expect(r.vt).toEqual([true]);
    expect(r.clipFin).toContain('vtDerriere');
  });

  test('moins d\'animations : la vidéo reste immobile, un bouton la lance, et rien ne le recouvre', async ({ browser }) => {
    const ctx = await browser.newContext({ viewport: { width: 1366, height: 768 }, reducedMotion: 'reduce', locale: 'fr-FR' });
    const page = await ctx.newPage();
    // une fausse lecture (le Chromium des tests ne lit pas ce format) : la vidéo passe en lecture et le dit
    await ouvrir(page, { onglet: '', stockage: PAGE, avant: `window.__lu = 0; HTMLMediaElement.prototype.play = function(){ window.__lu++;
      Object.defineProperty(this, 'paused', { get: () => false, configurable: true }); this.dispatchEvent(new Event('play')); return Promise.resolve(); };` });
    await expect(page.locator('#vtLecture')).toBeVisible();
    await expect(page.locator('#vtLecture')).toHaveText('Voir la vidéo');
    expect(await page.evaluate(() => [$('vtVideo').autoplay, $('vtVideo').controls, window.__lu])).toEqual([false, false, 0]);
    // c'est bien le bouton qu'on touche en son milieu (pas le titre ni le voile posés sur la vidéo)
    expect(await page.evaluate(() => { const b = $('vtLecture').getBoundingClientRect(); return document.elementFromPoint(b.left + b.width / 2, b.top + b.height / 2) === $('vtLecture'); })).toBe(true);
    await page.locator('#vtLecture').click();
    expect(await page.evaluate(() => window.__lu)).toBe(1);
    await expect(page.locator('#vtLecture')).toHaveText('Mettre en pause');
    await ctx.close();
  });

  test('sans « moins d\'animations », pas de bouton : la vidéo tourne toute seule', async ({ page }) => {
    await ouvrir(page, { onglet: '', stockage: PAGE });
    await expect(page.locator('#vtLecture')).toBeHidden();
    expect(await page.evaluate(() => $('vtVideo').autoplay)).toBe(true);
  });

  test('sur téléphone : la phrase pour l\'ordinateur, et le bouton collé en bas quand on descend', async ({ browser }) => {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, locale: 'fr-FR' });
    const page = await ctx.newPage();
    await ouvrir(page, { onglet: '', stockage: PAGE });
    await expect(page.locator('.vt-tel')).toBeVisible();
    // lot 95 : le jeu au-dessus du titre, et Vini ne le cache plus (diagnostic du 29 nov.)
    await expect(page.locator('#vtViniHeros')).toBeHidden();
    const ecran = await page.locator('.vt-ecran video').boundingBox(), titre = await page.locator('#vtTitre').boundingBox();
    expect(ecran.y + ecran.height).toBeLessThanOrEqual(titre.y);
    const go = await page.locator('#vtGo').boundingBox();
    expect(go.y + go.height).toBeLessThanOrEqual(844);
    await expect(page.locator('#vtColle')).not.toHaveClass(/vt-vu/);
    await page.locator('#vitrine').evaluate(v => { v.scrollTop = 1500; });
    await expect(page.locator('#vtColle')).toHaveClass(/vt-vu/);
    // aucune ligne ne dépasse sur le côté (la liste des tables non plus)
    expect(await page.locator('#vitrine').evaluate(v => v.scrollWidth <= v.clientWidth)).toBe(true);
    const sel = await page.locator('#vtChoixTable').boundingBox();   // lot 97 : le bouton qui remplace le menu
    expect(sel.x + sel.width).toBeLessThanOrEqual(390 - 16);
    await page.locator('#vtGo3').click();
    await expect(page.locator('#pp')).toBeVisible();
    await ctx.close();
  });
});

// Lot 95 « La vitrine refaite » (diagnostic du 29 nov. 2026) : le jeu filmé, « Ta table est reconnue ? », « Écoute la
// différence », les trois étapes en vidéos, un bouton sous les prix, graphite + orange / bleu, Vini qui réagit
test.describe('Page d\'accueil refaite (lot 95)', () => {
  test('« Ta table est reconnue ? » : la liste des Premiers pas, la réponse en quelques mots, comptée une fois, et reprise par Vini', async ({ page }) => {
    await ouvrir(page, { onglet: '', stockage: PAGE, avant: FAUX_UMAMI });
    await expect(page.locator('#vtStatut')).toBeHidden();
    // les mêmes tables que les Premiers pas, rangées par marque, et « Une autre table » au bout
    const n = await page.evaluate(() => [document.querySelectorAll('#vtModele option').length, PP_LISTE.length, document.querySelectorAll('#vtModele optgroup').length]);
    expect(n[0]).toBe(n[1] + 2);
    expect(n[2]).toBeGreaterThan(3);
    await page.selectOption('#vtModele', 'flx4');
    await expect(page.locator('#vtStatut')).toBeVisible();
    await expect(page.locator('#vtStatut')).toHaveText('Reconnue toute seule');
    await expect(page.locator('#vtStatut svg')).toHaveCount(1);
    await page.selectOption('#vtModele', 'autre');
    await expect(page.locator('#vtStatut')).toHaveText('Je te guiderai pour la régler');
    await page.selectOption('#vtModele', 'flx4');
    const envois = await page.evaluate(() => window.__stats.filter(e => e[0] === 'page-accueil-table'));
    expect(envois).toEqual([['page-accueil-table', { table: 'flx4', accueil: 'page' }]]);   // une fois par navigateur
    await page.selectOption('#vtModele', '');
    await expect(page.locator('#vtStatut')).toBeHidden();
    // choisie puis « C'est parti » : Vini sait déjà quelle table il a
    await page.selectOption('#vtModele', 'flx4');
    await page.locator('#vtGo').click();
    await expect(page.locator('#pp')).toBeVisible();
    expect(await page.evaluate(() => [pp.rep.table, pp.rep.modele, PP_ETAPES[pp.i]])).toEqual(['table', 'flx4', 'niveau']);
  });

  test('le bouton sous les prix lance les questions de Vini, comme « C\'est parti »', async ({ page }) => {
    await ouvrir(page, { onglet: '', stockage: PAGE });
    await expect(page.locator('#vtGo4')).toHaveText('Commencer gratuitement');
    await page.locator('#vtGo4').scrollIntoViewIfNeeded();
    await page.locator('#vtGo4').click();
    await expect(page.locator('#vitrine')).toBeHidden();
    await expect(page.locator('#pp')).toBeVisible();
    expect(await page.evaluate(() => PP_ETAPES[pp.i])).toBe('niveau');
    // sans table choisie, rien n'est coché d'avance
    expect(await page.evaluate(() => pp.rep.table || '')).toBe('');
  });

  test('« Écoute la différence » : les deux extraits, une transition à la fois, Vini écoute puis réagit', async ({ page }) => {
    const erreurs = await ouvrir(page, { onglet: '', stockage: PAGE, avant: FAUX_UMAMI });
    await page.locator('.vt-ecoute').scrollIntoViewIfNeeded();
    await page.locator('#vtBien').click();
    await page.waitForFunction(() => vtEc.jeu === true, null, { timeout: 15000 });
    // 16 temps à 124 BPM chacun, coupés pile sur un temps
    expect(await page.evaluate(() => [vtEc.a.duration, vtEc.b.duration].map(d => Math.round(d * 100) / 100))).toEqual([7.74, 7.74]);
    await expect(page.locator('#vtBien')).toHaveAttribute('aria-pressed', 'true');
    await expect(page.locator('#vtRate')).toHaveAttribute('aria-pressed', 'false');
    await expect(page.locator('#vtViniEcoute')).toHaveClass(/vn-danse/);
    // l'autre bouton coupe la première et lance la sienne
    await page.locator('#vtRate').click();
    await page.waitForFunction(() => vtEc.jeu === true && vtEc.v === 'rate', null, { timeout: 15000 });
    await expect(page.locator('#vtBien')).toHaveAttribute('aria-pressed', 'false');
    await expect(page.locator('#vtRate')).toHaveAttribute('aria-pressed', 'true');
    // la transition va au bout : Vini grimace après la ratée
    await page.evaluate(() => vtEcouteStop(true));
    await expect(page.locator('#vtViniEcoute')).toHaveClass(/vn-rate/);
    await expect(page.locator('#vtRate')).toHaveAttribute('aria-pressed', 'false');
    // un second clic sur le bouton qui joue l'arrête
    await page.locator('#vtBien').click();
    await page.waitForFunction(() => vtEc.jeu === true && vtEc.v === 'bien', null, { timeout: 15000 });
    await page.locator('#vtBien').click();
    expect(await page.evaluate(() => vtEc.jeu)).toBe(false);
    // comptée une fois, avec la première version écoutée
    expect(await page.evaluate(() => window.__stats.filter(e => e[0] === 'page-accueil-ecoute'))).toEqual([['page-accueil-ecoute', { version: 'bien', accueil: 'page' }]]);
    // « C'est parti » coupe le son
    await page.locator('#vtRate').click();
    await page.waitForFunction(() => vtEc.jeu === true, null, { timeout: 15000 });
    await page.evaluate(() => vitrinePart());
    expect(await page.evaluate(() => [vtEc.jeu, vtEc.sons])).toEqual([false, null]);
    // gardien : le lecteur de son de la page est mis en pause pendant le jeu
    await page.waitForFunction(() => vtEc.ac.state === 'suspended');
    expect(erreurs).toEqual([]);
  });

  test('la piste d\'« Écoute la différence » est dessinée avant toute écoute', async ({ page }) => {
    await ouvrir(page, { onglet: '', stockage: PAGE });
    await page.locator('.vt-ecoute').scrollIntoViewIfNeeded();
    await page.waitForFunction(() => !!(vtEc.a && vtEc.b), null, { timeout: 15000 });
    // des pixels orange (A) et bleus (B) sur la piste
    const couleurs = await page.evaluate(() => { const cv = $('vtOnde'), g = cv.getContext('2d'), d = g.getImageData(0, 0, cv.width, cv.height).data; let o = 0, bl = 0;
      for (let i = 0; i < d.length; i += 4){ if (d[i] > 200 && d[i + 1] > 90 && d[i + 1] < 160 && d[i + 2] < 110) o++; if (d[i + 2] > 200 && d[i] < 110 && d[i + 1] > 130) bl++; } return [o, bl]; });
    expect(couleurs[0]).toBeGreaterThan(200);
    expect(couleurs[1]).toBeGreaterThan(200);
  });

  test('les trois étapes : une vidéo chacune, un clic en choisit une, elles s\'enchaînent à la fin de chaque vidéo', async ({ page }) => {
    await ouvrir(page, { onglet: '', stockage: PAGE });
    await expect(page.locator('#vtEt1')).toHaveAttribute('aria-selected', 'true');
    await expect(page.locator('#vtEtVideo')).toHaveAttribute('poster', 'img/vitrine/table.jpg');
    await page.locator('#vtEt3').click();
    await expect(page.locator('#vtEt3')).toHaveAttribute('aria-selected', 'true');
    await expect(page.locator('#vtEt1')).toHaveAttribute('aria-selected', 'false');
    await expect(page.locator('#vtEtVideo')).toHaveAttribute('src', 'img/vitrine/note.mp4');
    await expect(page.locator('#vtEtVideo')).toHaveAttribute('aria-label', 'Vini te note');
    // la vidéo finie : l'étape suivante (après la 3, la 1)
    await page.evaluate(() => $('vtEtVideo').dispatchEvent(new Event('ended')));
    await expect(page.locator('#vtEt1')).toHaveAttribute('aria-selected', 'true');
    await expect(page.locator('#vtEtVideo')).toHaveAttribute('src', 'img/vitrine/table.mp4');
    // au clavier : la flèche passe à l'étape suivante
    await page.locator('#vtEt1').focus();
    await page.keyboard.press('ArrowRight');
    await expect(page.locator('#vtEt2')).toHaveAttribute('aria-selected', 'true');
    await expect(page.locator('#vtEt2')).toBeFocused();
  });

  test('moins d\'animations : les étapes ne partent pas toutes seules, un clic lance la vidéo choisie (gardien)', async ({ browser }) => {
    const ctx = await browser.newContext({ viewport: { width: 1366, height: 768 }, reducedMotion: 'reduce', locale: 'fr-FR' });
    const page = await ctx.newPage();
    await ouvrir(page, { onglet: '', stockage: PAGE, avant: `window.__lus = []; HTMLMediaElement.prototype.play = function(){ window.__lus.push(this.id); return Promise.resolve(); };` });
    await page.locator('.vt-comment').scrollIntoViewIfNeeded();
    await page.waitForTimeout(400);
    expect(await page.evaluate(() => window.__lus)).toEqual([]);
    await page.locator('#vtEt2').click();
    expect(await page.evaluate(() => window.__lus)).toEqual(['vtEtVideo']);
    // la vidéo finie, l'étape suivante se montre sans partir
    await page.evaluate(() => $('vtEtVideo').dispatchEvent(new Event('ended')));
    await expect(page.locator('#vtEt3')).toHaveAttribute('aria-selected', 'true');
    expect(await page.evaluate(() => window.__lus)).toEqual(['vtEtVideo']);
    await ctx.close();
  });

  test('Vini saute de joie quand le swap tombe dans la vidéo du jeu', async ({ page }) => {
    await ouvrir(page, { onglet: '', stockage: PAGE });
    await expect(page.locator('#vtViniHeros')).not.toHaveClass(/vn-parfait/);
    await page.evaluate(() => { const v = $('vtVideo'); let t = 5.5; Object.defineProperty(v, 'currentTime', { get: () => t, set: x => { t = x; }, configurable: true });
      v.dispatchEvent(new Event('timeupdate')); t = 5.9; v.dispatchEvent(new Event('timeupdate')); });
    await expect(page.locator('#vtViniHeros')).toHaveClass(/vn-parfait/);
  });

  test('graphite et couleurs des platines : le violet pour le bouton seulement, coches simples, titres sans point final', async ({ page }) => {
    await ouvrir(page, { onglet: '', stockage: PAGE });
    const r = await page.evaluate(() => {
      const cs = s => getComputedStyle(document.querySelector(s));
      return { fond: cs('#vitrine').backgroundColor, coche: getComputedStyle(document.querySelector('.vt-carte li'), '::before').backgroundColor,
        pro: cs('.vt-carte.vt-pro').backgroundColor, badge: cs('.vt-badge').backgroundColor, go: cs('#vtGo').backgroundColor,
        titres: [...document.querySelectorAll('#vitrine h2')].map(h => h.textContent.trim()) };
    });
    expect(r.fond).toBe('rgb(13, 14, 17)');
    expect(r.coche).toBe('rgba(0, 0, 0, 0)');          // plus de rond de couleur derrière les coches
    expect(r.badge).toBe('rgba(0, 0, 0, 0)');          // « 7 jours gratuits » : un contour, plus une pastille violette
    expect(r.pro).not.toContain('124, 77, 255');        // la carte Pro n'est plus teintée de violet
    expect(r.go).toBe('rgb(124, 77, 255)');             // le bouton reste violet
    for (const t of r.titres) expect(t.endsWith('.')).toBe(false);
  });

  test('les vidéos, leurs images d\'attente et les deux extraits sont bien là (français et anglais)', async ({ page }) => {
    await page.goto('/index.html');
    const manque = await page.evaluate(async () => {
      const f = [];
      for (const d of ['img/vitrine/', 'img/vitrine/en/']) for (const n of ['jeu', 'table', 'piste', 'note']) f.push(d + n + '.mp4', d + n + '.jpg');
      f.push('musique/vitrine-ecoute-a.mp3', 'musique/vitrine-ecoute-b.mp3');
      const r = await Promise.all(f.map(u => fetch(u, { method: 'HEAD' }).then(x => x.ok ? null : u)));
      return r.filter(Boolean);
    });
    expect(manque).toEqual([]);
  });
});

// Lot 103 « La vitrine polie » : le titre et le bouton en casse normale, le bouton avec une lueur, la ligne dessous qui dit
// comment on joue, la vidéo du jeu sans sa barre du haut (plus de petit Vini sous le grand), le texte centré sur le jeu
test.describe('Page d\'accueil polie (lot 103)', () => {
  const style = page => page.evaluate(() => {
    const cs = s => getComputedStyle(document.querySelector(s)), b = s => document.querySelector(s).getBoundingClientRect();
    const h = cs('#vtTitre'), go = cs('#vtGo'), t = b('.vt-texte'), v = b('#vtVideo');
    return { casse: h.textTransform, taille: parseFloat(h.fontSize), espace: parseFloat(h.letterSpacing), interligne: parseFloat(h.lineHeight),
      hauteur: b('#vtTitre').height, casseGo: go.textTransform, ombreGo: go.boxShadow,
      sous: document.querySelector('.vt-heros .vt-apres').textContent, sousFin: document.querySelector('.vt-fin .vt-apres').textContent,
      centreTexte: t.top + t.height / 2, centreVideo: v.top + v.height / 2 };
  });

  for (const [nom, vue] of [['1366 × 768', { width: 1366, height: 768 }], ['1920 × 913', { width: 1920, height: 913 }]]){
    test(`titre et bouton en casse normale, le titre en 3 lignes, le texte centré sur le jeu (${nom})`, async ({ page }) => {
      await page.setViewportSize(vue);
      const erreurs = await ouvrir(page, { onglet: '', stockage: PAGE });
      await expect(page.locator('#vitrine')).toBeVisible();
      await page.evaluate(() => document.fonts.ready);
      const r = await style(page);
      expect(r.casse).toBe('none');
      expect(r.espace / r.taille).toBeCloseTo(-0.03, 3);
      expect(r.interligne / r.taille).toBeCloseTo(1.08, 2);
      expect(Math.round(r.hauteur / r.interligne)).toBe(3);    // « Apprends à mixer / sur ta table, / en jouant »
      expect(r.casseGo).toBe('none');
      await expect(page.locator('#vtGo')).toHaveText('C\'est parti');
      expect(r.ombreGo).toContain('inset');                     // le reflet fin en haut
      expect(r.ombreGo).toContain('rgba(139, 92, 246, 0.45)');   // la lueur violette
      expect(r.sous).toBe('Gratuit · Avec ta table USB ou à la souris');
      expect(r.sousFin).toBe('Gratuit · Avec ta table USB ou à la souris');
      expect(Math.abs(r.centreTexte - r.centreVideo)).toBeLessThan(4);
      expect(erreurs).toEqual([]);
    });
  }

  test('en anglais : le titre aussi en 3 lignes, la ligne sous le bouton traduite', async ({ page }) => {
    await page.setViewportSize({ width: 1366, height: 768 });
    await ouvrir(page, { onglet: '', stockage: Object.assign({ 'coach-langue': 'en' }, PAGE) });
    await expect(page.locator('#vtTitre')).toHaveText(/^Learn\s*to mix\s*on your controller,\s*by playing$/);
    await page.evaluate(() => document.fonts.ready);
    const r = await style(page);
    expect(Math.round(r.hauteur / r.interligne)).toBe(3);
    expect(r.sous).toBe('Free · With your USB controller or your mouse');
    await expect(page.locator('#vtGo')).toHaveText('Let\'s go');
  });

  test('la vidéo du jeu sans sa barre du haut : la page lui donne exactement sa forme (français et anglais)', async ({ page }) => {
    await ouvrir(page, { onglet: '', stockage: PAGE });
    for (const src of ['img/vitrine/jeu.mp4', 'img/vitrine/en/jeu.mp4']){
      const r = await page.evaluate(src => new Promise(ok => {
        const v = document.createElement('video'); v.muted = true; v.preload = 'metadata';
        v.onloadedmetadata = () => ok({ l: v.videoWidth, h: v.videoHeight }); v.onerror = () => ok(null); v.src = src;
      }), src);
      expect(r, src).not.toBeNull();
      expect(r.l).toBe(1120);
      // 890 px avec la barre du haut (bulle, petit Vini, compte à rebours, « Regarde d'abord / Arrêter ») ; ~760 sans
      expect(r.h).toBeGreaterThan(740); expect(r.h).toBeLessThan(780);
      const b = await page.locator('#vtVideo').boundingBox();
      expect(Math.abs(b.width / b.height - r.l / r.h)).toBeLessThan(0.01);
    }
  });

  test('« Choisis ta table » : un trait plus marqué au survol', async ({ page }) => {
    await page.setViewportSize({ width: 1366, height: 768 });
    await ouvrir(page, { onglet: '', stockage: PAGE });
    const bouton = page.locator('.vt-table .ct-choix');
    await expect(bouton).toBeVisible();
    const repos = await bouton.evaluate(e => getComputedStyle(e).borderTopColor);
    await bouton.hover();
    await expect.poll(() => bouton.evaluate(e => getComputedStyle(e).borderTopColor)).not.toBe(repos);
    const alpha = c => { const m = c.match(/rgba?\(([^)]+)\)/)[1].split(',').map(Number); return m.length > 3 ? m[3] : 1; };
    expect(alpha(await bouton.evaluate(e => getComputedStyle(e).borderTopColor))).toBeGreaterThan(alpha(repos));
  });
});

// Fonctionnement général du site. Reprend, avec de vraies vérifications, ce que couvraient les anciens
// scripts Python (tdz, robust, clar, play, play2, user), et ajoute les onglets, S'entraîner et Passer au vrai.
const { test, expect } = require('@playwright/test');
const { ouvrir, envoyer, sansBandeau, jouer } = require('./outils');
const niveau = (page, i) => page.locator('.node').nth(i).click();

test.describe('Fichiers du site', () => {
  test('la feuille de style et tous les fichiers js/ se chargent, dans l\'ordre prévu', async ({ page }) => {
    const rates = [];
    page.on('response', r => { if (r.url().startsWith('http://localhost') && r.status() >= 400) rates.push(r.url()); });
    const erreurs = await ouvrir(page);
    // Seulement les fichiers du site : Firebase (gstatic) est préchargé en douce par js/compte.js (lot 35)
    expect(await page.evaluate(() => [...document.scripts].map(s => s.getAttribute('src')).filter(u => u && u.startsWith('js/')))).toEqual(
      ['erreurs', 'langue', 'stats', 'pro-pret', 'morceaux', 'audio', 'platines', 'vrais', 'sons', 'controles', 'commandes', 'combos', 'calage', 'hotcues', 'set', 'niveaux', 'piste', 'expert', 'tables', 'midi', 'placement', 'entrainement', 'rekordbox', 'guide', 'objectif', 'quiz', 'parcours', 'vini', 'choix-table', 'premiers', 'quetes', 'comprendre', 'tutos', 'table', 'reglage', 'verif', 'avis', 'mails', 'compte', 'entete', 'pro', 'vitrine', 'demarrage'].map(n => `js/${n}.js`));
    expect(await page.evaluate(() => getComputedStyle(document.body).backgroundColor)).not.toBe('rgba(0, 0, 0, 0)');
    expect(rates).toEqual([]); expect(erreurs).toEqual([]); await sansBandeau(page);
  });

  // Lot 36 : Vini est la marque du site. Le SVG n'est pas deviné comme le JPEG : servi avec le mauvais type,
  // il ne s'affiche pas du tout — d'où la vérification du type, et pas seulement du code 200.
  test('Vini est le logo et l’icône des trois pages', async ({ page }) => {
    for (const [url, ancre] of [['/index.html#apprendre', '.node'], ['/presentation.html', '.pres-faq'], ['/testeurs.html', '.howlist'], ['/confidentialite.html', '.howlist']]){
      const rates = [];
      page.on('response', r => { if (r.url().startsWith('http://localhost') && r.status() >= 400) rates.push(r.url()); });
      await page.goto(url);
      await expect(page.locator(ancre).first()).toBeVisible();
      await expect(page.locator('link[rel="icon"][type="image/svg+xml"]')).toHaveAttribute('href', 'img/vini-icone.svg');
      // lot 50 : les mêmes icônes en PNG et en .ico, pour Google et les iPhone, sur chaque page
      await expect(page.locator('link[rel="icon"][href="favicon.ico"]')).toHaveCount(1);
      await expect(page.locator('link[rel="apple-touch-icon"]')).toHaveAttribute('href', 'img/icone-180.png');
      await expect(page.locator('.brand .blogo')).toHaveAttribute('src', 'img/vini-logo.svg');
      // l'image est vraiment chargée, pas seulement présente dans la page
      expect(await page.locator('.brand .blogo').evaluate(i => i.naturalWidth > 0)).toBe(true);
      expect(rates).toEqual([]);
    }
  });

  test('les deux dessins de Vini sont servis comme des images', async ({ page }) => {
    for (const f of ['img/vini-logo.svg', 'img/vini-icone.svg']){
      const r = await page.request.get('/' + f);
      expect(r.status()).toBe(200);
      expect(r.headers()['content-type']).toContain('image/svg+xml');
      expect(await r.text()).toContain('<svg');
    }
  });
});

test.describe('Chargement avec une progression enregistrée (ancien tdz.py)', () => {
  const ETATS = {
    'chapitre 2 mémorisé mais verrouillé': [{ 'coach-chapitre': '2' }, 7, /^Niveau 1 sur 7/],
    'chapitre 3 mémorisé mais verrouillé': [{ 'coach-chapitre': '3' }, 7, /^Niveau 1 sur 7/],
    'chapitre 2 ouvert': [{ 'coach-chapitre': '2', 'coach-ch2-ouvert': '1' }, 7, /^Chapitre 2/],
    'chapitre 3 ouvert': [{ 'coach-chapitre': '3', 'coach-ch2-ouvert': '1', 'coach-ch2': JSON.stringify({ 0: 3, 1: 3, 2: 3, 3: 3 }) }, 4, /^Chapitre 3/],
    'données abîmées': [{ 'coach-chapitre': 'abc', 'coach-lecons': '{oops', 'coach-ch2': '[1,2]', 'coach-style': 'zouk', 'coach-entrainement': '[1]', 'coach-collection': '{"t":5}', 'coach-missions': '"x"' }, 7, /^Niveau 1 sur 7/]
  };
  for (const [nom, [stockage, nb, titre]] of Object.entries(ETATS)) {
    test(nom, async ({ page }) => {
      const erreurs = await ouvrir(page, { stockage });
      await expect(page.locator('.node')).toHaveCount(nb);
      await expect(page.locator('#lnum')).toHaveText(titre);
      expect(erreurs).toEqual([]); await sansBandeau(page);
    });
  }
});

test.describe('Calcul des morceaux (ancien robust.py)', () => {
  const CAS = {
    'Worker normal': '',
    'Worker bloqué': "window.Worker = function(){ throw new DOMException('blocked', 'SecurityError'); };",
    'Worker qui plante': "window.Worker = function(){ const w = { postMessage(){ setTimeout(() => w.onerror && w.onerror({ message: 'boom', preventDefault(){} }), 50); } }; return w; };"
  };
  for (const [nom, avant] of Object.entries(CAS)) {
    test(`${nom} : la page reste jouable`, async ({ page }) => {
      const erreurs = await ouvrir(page, { avant });
      await niveau(page, 1);
      await expect(page.locator('#ltitle')).toHaveText('Le fader');
      await jouer(page);
      expect(erreurs).toEqual([]); await sansBandeau(page);
    });
  }
});

test.describe('Écran de niveau (ancien clar.py)', () => {
  test('pendant le niveau du filtre, le filtre est mis en évidence et la consigne s\'affiche', async ({ page }) => {
    const erreurs = await ouvrir(page);
    await niveau(page, 4);
    await jouer(page);
    await expect(page.locator('#gCfx')).toHaveClass(/focus/, { timeout: 30000 });
    await expect(page.locator('#tip')).not.toBeEmpty();
    expect(erreurs).toEqual([]);
  });
  test('la démonstration se lance et s\'affiche comme telle', async ({ page }) => {
    await ouvrir(page);
    await niveau(page, 2);
    await jouer(page, '#watchBtn');
    await expect(page.locator('#demoTag')).toBeVisible();
    await expect(page.locator('#stage')).toHaveClass(/demo/);
  });
});

test.describe('Première visite et parties (anciens play.py et play2.py)', () => {
  test('le guide s\'ouvre, donne du son, puis laisse jouer et rejouer', async ({ page }) => {
    const erreurs = await ouvrir(page, { stockage: { 'coach-guide-vu': null } });
    await expect(page.locator('#onb')).toBeVisible();
    await expect(page.locator('#onbTitle')).toHaveText('Bienvenue sur DJingood');
    await page.locator('#onbNext').click();
    await expect(page.locator('#onbTitle')).toHaveText('Compter en phrases', { timeout: 60000 });
    await page.locator('#onbSkip').click();
    await expect(page.locator('#onb')).toBeHidden();
    expect(await page.evaluate(() => localStorage.getItem('coach-guide-vu'))).toBe('1');
    await jouer(page);
    await expect(page.locator('#launchB')).toBeEnabled();
    await page.locator('#startBtn').click();
    await expect(page.locator('#startBtn')).toHaveText('Jouer');
    await jouer(page);
    expect(erreurs).toEqual([]); await sansBandeau(page);
  });
  test('une partie complète sans rien toucher donne un résultat et ne débloque rien', async ({ page }) => {
    test.setTimeout(150000);
    const erreurs = await ouvrir(page);
    await niveau(page, 5);
    await jouer(page);
    await expect(page.locator('#result')).toBeVisible({ timeout: 90000 });
    await expect(page.locator('#rStars span')).toHaveCount(3);
    await expect(page.locator('#rStars span.on')).toHaveCount(1);
    expect(JSON.parse(await page.evaluate(() => localStorage.getItem('coach-lecons')))).toEqual({ 5: 1 });
    await expect(page.locator('#xpTxt')).toHaveText('10 XP');
    expect(erreurs).toEqual([]);
  });
  test('la barre d\'espace lance B', async ({ page }) => {
    await ouvrir(page);
    await niveau(page, 0);
    await jouer(page);
    await page.keyboard.press('Space');
    await expect(page.locator('#launchB')).toBeDisabled();
  });
});

test.describe('Profils d\'utilisateur avec une table (ancien user.py)', () => {
  const PROFILS = {
    'déjà venu, style techno': { 'coach-lecons': JSON.stringify({ 0: 3, 1: 2 }), 'coach-style': 'techno' },
    'chapitre 3': { 'coach-chapitre': '3', 'coach-ch2-ouvert': '1', 'coach-ch2': JSON.stringify({ 0: 3, 1: 3, 2: 3, 3: 2 }), 'coach-lecons-oreille': JSON.stringify({ 0: 2 }) },
    'style surprise, chapitre 2': { 'coach-chapitre': '2', 'coach-ch2-ouvert': '1', 'coach-style': 'random' }
  };
  for (const [nom, stockage] of Object.entries(PROFILS)) {
    test(nom, async ({ page }) => {
      const erreurs = await ouvrir(page, { stockage, midi: { branchee: true } });
      await envoyer(page, 0xB0, 19, 127); await envoyer(page, 0xB1, 19, 0); await envoyer(page, 0xB0, 15, 64); await envoyer(page, 0xB1, 15, 0); await envoyer(page, 0xB0, 11, 64);
      await niveau(page, 1);
      await expect(page.locator('#ltitle')).not.toBeEmpty();
      expect(erreurs).toEqual([]); await sansBandeau(page);
    });
  }
  test('nouveau venu avec une table : le guide s\'ouvre', async ({ page }) => {
    const erreurs = await ouvrir(page, { stockage: { 'coach-guide-vu': null }, midi: { branchee: true } });
    await expect(page.locator('#onb')).toBeVisible();
    expect(erreurs).toEqual([]);
  });
});

test.describe('Progression et déblocages', () => {
  test('14 étoiles au chapitre 1 ouvrent le chapitre 2', async ({ page }) => {
    await ouvrir(page, { stockage: { 'coach-lecons': JSON.stringify({ 0: 3, 1: 3, 2: 3, 3: 3, 4: 2 }) } });
    await expect(page.locator('.chap').nth(1)).toBeEnabled();
    await expect(page.locator('.chap').nth(2)).toBeDisabled();
    await expect(page.locator('#xpTxt')).toHaveText('140 XP');
    await expect(page.locator('#starTot')).toHaveText('14');
  });
  test('13 étoiles ne suffisent pas', async ({ page }) => {
    await ouvrir(page, { stockage: { 'coach-lecons': JSON.stringify({ 0: 3, 1: 3, 2: 3, 3: 3, 4: 1 }) } });
    await expect(page.locator('.chap').nth(1)).toBeDisabled();
  });
});

test.describe('Onglets', () => {
  test('accueil par défaut, puis les trois onglets', async ({ page }) => {
    const erreurs = await ouvrir(page, { onglet: '' });
    await expect(page.locator('#vHome')).toBeVisible();
    for (const [lien, bloc] of [['apprendre', '#vLearn'], ['entrainer', '#vTrain'], ['vrai', '#vReal']]) {
      await page.locator(`#tabs a[data-view=${lien}]`).click();
      await expect(page.locator(bloc)).toBeVisible();
      await expect(page.locator(`#tabs a[data-view=${lien}]`)).toHaveAttribute('aria-current', 'page');
    }
    await page.locator('a.brand').click();
    await expect(page.locator('#vHome')).toBeVisible();
    expect(erreurs).toEqual([]);
  });
  test('quitter Apprendre arrête la partie en cours', async ({ page }) => {
    await ouvrir(page);
    await jouer(page);
    await page.locator('#tabs a[data-view=vrai]').click();
    await page.locator('#tabs a[data-view=apprendre]').click();
    await expect(page.locator('#startBtn')).toHaveText('Jouer');
  });
  test('l\'ancienne page du mode libre renvoie vers Ma musique', async ({ page }) => {
    await page.goto('/coach.html');
    await expect(page).toHaveURL(/index\.html#musique$/);
    await expect(page.locator('#vReal')).toBeVisible();
  });
});

test.describe('S\'entraîner', () => {
  test('sans niveau joué, les séances sont verrouillées', async ({ page }) => {
    await ouvrir(page, { onglet: 'entrainer' });
    for (const k of ['defi', 'var', 'ear', 'set']) await expect(page.locator(`[data-prac=${k}]`)).toBeDisabled();
  });
  test('une séance démarre sur la scène des leçons et se quitte proprement', async ({ page }) => {
    const erreurs = await ouvrir(page, { onglet: 'entrainer', stockage: { 'coach-lecons': JSON.stringify({ 0: 2, 1: 1, 2: 3 }) } });
    await page.locator('[data-prac=set]').click();
    await expect(page.locator('#prBanner')).toBeVisible();
    await expect(page.locator('#lnum')).toHaveText('Mini-set · transition 1 sur 3');
    await expect(page.locator('#chapters')).toBeHidden();
    await jouer(page);
    await page.locator('#prQuit').click();
    await expect(page.locator('#vTrain')).toBeVisible();
    await expect(page.locator('#startBtn')).toHaveText('Jouer');
    expect(JSON.parse(await page.evaluate(() => localStorage.getItem('coach-lecons')))).toEqual({ 0: 2, 1: 1, 2: 3 });
    expect(erreurs).toEqual([]);
  });
});

test.describe('Ma musique', () => {
  test('collection d\'exemple : un morceau, ce qui va avec, une transition préparée jusqu\'au bout', async ({ page }) => {
    const erreurs = await ouvrir(page, { onglet: 'vrai' });
    await page.locator('#rbDemo').click();
    await expect(page.locator('#rbSum')).toContainText('24 morceaux');
    await page.locator('#mmListe .mm-ouvre').first().click();
    await expect(page.locator('#mmFiche .mm-carte').first()).toBeVisible();
    await page.locator('#mmFiche .mm-carte [data-mm="paire"]').first().click();
    await expect(page.locator('#mmPaire .mm-m-tete b')).toHaveText('Mission 1 sur 6');
    for (let i = 0; i < 6; i++) await page.locator('#mmPaire [data-mm="mok"]').click();
    await expect(page.locator('#mmPaire .mm-bravo')).toContainText('les 6 missions sont faites');
    expect(erreurs).toEqual([]);
  });
  test('import d\'un fichier rekordbox, puis d\'un fichier qui n\'en est pas un', async ({ page }) => {
    const erreurs = await ouvrir(page, { onglet: 'vrai' });
    await page.locator('#rbFile').setInputFiles('tests/rekordbox-exemple.xml');
    await expect(page.locator('#rbSum')).toHaveText('9 morceaux · rekordbox-exemple · 7 avec tempo et tonalité');
    await expect(page.locator('#mmListe .mm-ligne')).toHaveCount(9);
    expect(await page.locator('#mmListe b b').count()).toBe(0);
    await page.locator('#rbFile').setInputFiles({ name: 'faux.xml', mimeType: 'text/xml', buffer: Buffer.from('<html>coucou</html>') });
    await expect(page.locator('#rbMsg')).toContainText('n’est pas une collection rekordbox');
    expect(erreurs).toEqual([]); await sansBandeau(page);
  });
});

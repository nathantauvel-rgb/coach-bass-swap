// Lot 98 « Prêt pour les États-Unis » (30 nov. 2026) : djingood.com, l'adresse anglaise. Elle s'ouvre en anglais, les prix y
// sont en dollars, ses statistiques sont comptées à part, et ce que voient Google et les liens partagés est en anglais
// (middleware.js). djingood.fr ne change pas.
// Le navigateur des tests croit que djingood.com est cette machine (--host-resolver-rules) : la page vient du serveur de
// test, mais son adresse est vraiment djingood.com, comme en ligne.
const fs = require('fs'), path = require('path');
const { test, expect } = require('@playwright/test');
const { ouvrir, sansBandeau } = require('./outils');

const PORT = process.env.DJ_PORT || 8766;
const RACINE = path.join(__dirname, '..');
const COM = `http://djingood.com:${PORT}`;
const UMAMI = () => { window.__stats = []; window.umami = { track: (n, d) => window.__stats.push([n, d]) }; };
// le middleware de Vercel est un module (export) : on le charge tel quel
// pour tout le fichier (Playwright le demande) : djingood.com mène à cette machine ; les autres adresses ne changent pas
test.use({ launchOptions: { args: ['--autoplay-policy=no-user-gesture-required', '--host-resolver-rules=MAP djingood.com 127.0.0.1, MAP www.djingood.com 127.0.0.1',
  `--unsafely-treat-insecure-origin-as-secure=${COM}`] } });
const middleware = () => import('data:text/javascript;base64,' + Buffer.from(fs.readFileSync(path.join(RACINE, 'middleware.js'), 'utf8')).toString('base64'));

test.describe('Ce que voient Google et les liens partagés sur djingood.com (middleware.js)', () => {
  const index = fs.readFileSync(path.join(RACINE, 'index.html'), 'utf8');

  test('chaque ligne à remplacer est bien dans index.html : changer le haut de la page sans middleware.js casse ce test', async () => {
    const { EN_TETE } = await middleware();
    for (const [fr] of EN_TETE) expect(index.includes(fr), fr).toBe(true);
  });
  test('le haut de la page anglaise : langue, titre, description, adresse, image, rien de français', async () => {
    const { enTete } = await middleware();
    const en = enTete(index);
    expect(en).not.toBeNull();
    const tete = en.slice(0, en.indexOf('</head>'));
    expect(tete).toContain('<html lang="en">');
    expect(tete).toContain('>DJingood · Learn to mix on your DJ controller, by playing</title>');
    expect(tete).toContain('<title data-fr="DJingood · Apprends à mixer sur ta table DJ, en jouant">');   // repris si on choisit FR
    expect(tete).toContain('<link rel="canonical" href="https://djingood.com/">');
    expect(tete).toContain('<meta property="og:url" content="https://djingood.com/">');
    expect(tete).toContain('<meta property="og:image" content="https://djingood.com/img/partage-en.jpg">');
    expect(tete).toContain('<meta property="og:locale" content="en_US">');
    expect(tete).toContain('"inLanguage":"en"');
    // les deux langues se signalent l'une l'autre, sur les deux adresses
    for (const t of [index, en]) for (const l of ['hreflang="fr" href="https://djingood.fr/"', 'hreflang="en" href="https://djingood.com/"']) expect(t).toContain(l);
    // plus une phrase française dans ce qui est lu par Google (hors commentaires et script de langue)
    const lu = tete.replace(/<!--[\s\S]*?-->/g, '').replace(/<script>try\{[\s\S]*?<\/script>/, '').replace(/ data-fr="[^"]*"/, '');
    expect(lu).not.toMatch(/Apprends|écoute|gestes|Tu as une table/);
    expect(lu).not.toContain('<meta property="og:locale" content="fr_FR">');
    expect(fs.existsSync(path.join(RACINE, 'img', 'partage-en.jpg'))).toBe(true);
    // le reste de la page est le même
    expect(en.slice(en.indexOf('</head>'))).toBe(index.slice(index.indexOf('</head>')));
    // une ligne qui manque : rien n'est changé (jamais une page à moitié anglaise)
    expect(enTete(index.replace('<html lang="fr">', '<html lang="fr" class="x">'))).toBeNull();
  });
  test('il ne touche à rien sur djingood.fr, ni avec ?lang=fr ; sur djingood.com, il renvoie la page anglaise', async () => {
    const m = (await middleware()).default;
    const vrai = global.fetch, appels = [];
    global.fetch = async (u) => { appels.push(String(u)); return new Response(index, { status: 200 }); };
    try {
      for (const u of ['https://djingood.fr/', 'https://www.djingood.fr/', 'https://coach-bass-swap.vercel.app/', 'https://djingood.com/?lang=fr', 'https://djingood.com.pirate.example/'])
        expect(await m(new Request(u)), u).toBeUndefined();
      expect(appels).toEqual([]);
      for (const u of ['https://djingood.com/', 'https://www.djingood.com/?accueil=page']){
        const r = await m(new Request(u));
        expect(r.status).toBe(200);
        expect(r.headers.get('content-type')).toBe('text/html; charset=utf-8');
        expect(await r.text()).toContain('<html lang="en">');
      }
      expect(appels).toEqual(['https://djingood.com/index.html', 'https://www.djingood.com/index.html']);
      // index.html qui ne répond pas : la page normale part
      global.fetch = async () => new Response('', { status: 500 });
      expect(await m(new Request('https://djingood.com/'))).toBeUndefined();
      global.fetch = async () => { throw new Error('réseau'); };
      expect(await m(new Request('https://djingood.com/'))).toBeUndefined();
    } finally { global.fetch = vrai; }
    expect((await middleware()).config).toEqual({ matcher: '/' });
  });
});

test.describe('djingood.com dans le navigateur', () => {
  test.use({ baseURL: COM });
  // gardien du lot 98 : djingood.com est une adresse du vrai site pour js/stats.js ; le vrai Umami et le vrai PostHog ne
  // doivent jamais recevoir les visites des tests (ces chiffres décident de la suite du plan américain)
  test.beforeEach(async ({ page }) => { await page.route(/cloud\.umami\.is|posthog\.com/, r => r.abort()); });

  test('s’ouvre en anglais sans ?lang=en ; FR la remet en français, et c’est gardé', async ({ page }) => {
    const erreurs = await ouvrir(page, { onglet: 'accueil' });
    expect(await page.evaluate(() => [location.hostname, LANGUE, document.documentElement.lang])).toEqual(['djingood.com', 'en', 'en']);
    expect(await page.locator('.langbtn button[aria-pressed="true"]').first().textContent()).toBe('EN');
    expect(await page.evaluate(() => [...window.__enManque])).toEqual([]);
    // le côté FR du bouton (il est dans le menu de l'en-tête : on appelle ce qu'il appelle)
    await Promise.all([page.waitForURL(/lang=fr/), page.evaluate(() => langueChange('fr'))]);
    expect(await page.evaluate(() => LANGUE)).toBe('fr');
    await page.goto('/index.html#accueil');
    expect(await page.evaluate(() => [LANGUE, localStorage.getItem('coach-langue')])).toEqual(['fr', 'fr']);
    expect(erreurs).toEqual([]); await sansBandeau(page);
  });
  test('servie par middleware.js, la page anglaise reprend sa langue et son titre français quand on choisit FR', async ({ page }) => {
    // la page que renverrait middleware.js, posée un instant à côté d'index.html : servie par le serveur de test, comme le reste
    // (une page fabriquée par page.route ne peut pas charger les scripts du serveur local : le navigateur la croit ailleurs)
    const { enTete } = await middleware();
    const fichier = path.join(RACINE, '__usa-test-' + process.pid + '.html');
    fs.writeFileSync(fichier, enTete(fs.readFileSync(path.join(RACINE, 'index.html'), 'utf8')));
    try {
      const erreurs = [];
      page.on('pageerror', e => erreurs.push(String(e)));
      await page.addInitScript(() => { try { if (!sessionStorage.getItem('__pret')){ localStorage.setItem('coach-accueil', '{"passe": true, "fini": "2026-11-30"}'); sessionStorage.setItem('__pret', '1'); } } catch (e) {} });
      await page.goto('/' + path.basename(fichier) + '#accueil');
      expect(await page.evaluate(() => [LANGUE, document.documentElement.lang, document.title])).toEqual(['en', 'en', 'DJingood · Learn to mix on your DJ controller, by playing']);
      await page.goto('/' + path.basename(fichier) + '?lang=fr#accueil');
      expect(await page.evaluate(() => [LANGUE, document.documentElement.lang, document.title])).toEqual(['fr', 'fr', 'DJingood · Apprends à mixer sur ta table DJ, en jouant']);
      expect(erreurs).toEqual([]); await sansBandeau(page);
    } finally { fs.rmSync(fichier, { force: true }); }
  });
  test('?lang=fr ouvre aussi le français', async ({ page }) => {
    await page.goto('/index.html?lang=fr#accueil');
    expect(await page.evaluate(() => LANGUE)).toBe('fr');
  });
  test('les prix en dollars, et chaque statistique porte langue = en', async ({ page }) => {
    await page.addInitScript(UMAMI);
    const erreurs = await ouvrir(page, { onglet: 'accueil', avant: 'window.DJINGOOD_PRO = true;' });
    await page.evaluate(() => proOuvre(''));
    await expect(page.locator('#pro')).toContainText('$49.99');
    await expect(page.locator('#pro')).not.toContainText('€');
    await page.evaluate(() => stat('essai-usa', { a: 1 }));
    expect(await page.evaluate(() => window.__stats.filter(x => x[0] === 'essai-usa'))).toEqual([['essai-usa', { a: 1, langue: 'en' }]]);
    // et le vrai Umami serait chargé sur cette adresse (la liste des adresses du site la connaît)
    expect(await page.evaluate(() => STATS_DOMAINES.includes('djingood.com') && STATS_DOMAINES.includes('www.djingood.com'))).toBe(true);
    expect(erreurs).toEqual([]); await sansBandeau(page);
  });
  test('la page de présentation s’ouvre aussi en anglais', async ({ page }) => {
    await page.goto('/presentation.html');
    expect(await page.evaluate(() => [LANGUE, document.documentElement.lang])).toEqual(['en', 'en']);
    await expect(page.locator('h1')).toHaveText('Your first real transition, in two weeks.');
  });
});

test.describe('djingood.fr ne change pas', () => {
  test('français d’abord, prix en euros, statistiques sans langue', async ({ page }) => {
    await page.addInitScript(UMAMI);
    const erreurs = await ouvrir(page, { onglet: 'accueil', avant: 'window.DJINGOOD_PRO = true;' });
    expect(await page.evaluate(() => LANGUE)).toBe('fr');
    await page.evaluate(() => proOuvre(''));
    await expect(page.locator('#pro')).toContainText('49,99 €');
    await page.evaluate(() => stat('essai-fr', { a: 1 }));
    expect(await page.evaluate(() => window.__stats.filter(x => x[0] === 'essai-fr'))).toEqual([['essai-fr', { a: 1 }]]);
    expect(erreurs).toEqual([]); await sansBandeau(page);
  });
  test('en anglais sur djingood.fr (?lang=en) : les dollars aussi, et « ouvre djingood.com » dans les phrases anglaises', async ({ page }) => {
    const erreurs = await ouvrir(page, { onglet: 'accueil', stockage: { 'coach-langue': 'en' }, avant: 'window.DJINGOOD_PRO = true;' });
    await page.evaluate(() => proOuvre(''));
    await expect(page.locator('#pro')).toContainText('$49.99');
    expect(await page.evaluate(() => tr('Les 7 gestes, avec ta table : ouvre djingood.fr sur ton ordinateur.'))).toBe('The 7 moves, with your controller: open djingood.com on your computer.');
    expect(await page.evaluate(() => tr('4,99 €'))).toBe('$4.99');
    expect(erreurs).toEqual([]); await sansBandeau(page);
  });
});

test.describe('Les mails et les conditions de vente', () => {
  test('le lien de connexion ramène sur djingood.com quand il y a été demandé', async () => {
    const { retourOk } = require('../api/lien.js');
    expect(retourOk('https://djingood.com/')).toBe('https://djingood.com/');
    expect(retourOk('https://www.djingood.com/index.html')).toBe('https://www.djingood.com/index.html');
    expect(retourOk('https://djingood.com.pirate.example/')).toBe('https://djingood.fr/');
  });
  test('le mail du lien en anglais renvoie à djingood.com, le français à djingood.fr', async () => {
    const { mailHtml, mailTexte } = require('../api/lien.js');
    const en = mailHtml('Lea', 'https://djingood.com/?x=1', 'en') + mailTexte('Lea', 'https://djingood.com/?x=1', 'en');
    expect(en).toContain('https://djingood.com');
    expect(en).not.toContain('djingood.fr');
    expect(mailTexte('Léa', 'https://djingood.fr/?x=1')).toContain('https://djingood.fr');
  });
  test('les conditions de vente anglaises sont en dollars, les françaises en euros', async () => {
    const terms = fs.readFileSync(path.join(RACINE, 'terms.html'), 'utf8'), cgv = fs.readFileSync(path.join(RACINE, 'cgv.html'), 'utf8');
    expect(terms).toContain('$4.99 a month');
    expect(terms).toContain('$49.99');
    expect(terms).not.toMatch(/€\d/);
    expect(terms).toContain('prices are in US dollars');
    expect(cgv).toContain('4,99 €');
  });
});

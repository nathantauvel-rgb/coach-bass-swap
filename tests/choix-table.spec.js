// Lot 97 « Choisis ta table » (js/choix-table.js) : à la place du menu déroulant de Windows, un bouton qui ouvre une fenêtre
// (recherche, marques, une carte par table) puis montre la table choisie, avec sa photo quand on en a une. Le menu reste caché
// dessous et garde la réponse : aux Premiers pas (#ppModele) et sur la page d'accueil (#vtModele).
const { test, expect } = require('@playwright/test');
const { ouvrir, sansBandeau } = require('./outils');

const NOUVEAU = { 'coach-guide-vu': null, 'coach-fiches': null, 'coach-accueil': null };
const PAGE = Object.assign({ 'coach-vitrine': 'page' }, NOUVEAU);
const FAUX_UMAMI = 'window.__stats = []; window.umami = { track(n, d){ window.__stats.push(d === undefined ? [n] : [n, d]); } };';
const choix = (page, i) => page.locator('#ppOpts .pp-opt').nth(i).click();
const suite = page => page.locator('#ppGo').click();
// Jusqu'à l'écran de la table (bonjour, Grand débutant, « Ton oreille » passée), puis « J'ai une table »
async function ecranTable(page){
  await suite(page); await choix(page, 0); await suite(page); await page.locator('#ppOrPasse').click();
  await expect(page.locator('#ppAsk')).not.toHaveText(/^Ton oreille/);
  await choix(page, 0);
}
const fenetre = page => page.locator('#ctFond');
const cartes = page => page.locator('#ctListe .ct-carte');

test.describe('Choisis ta table : la fenêtre (lot 97)', () => {
  test('Premiers pas : le bouton ouvre la fenêtre, rangée par marque, et la table choisie s\'affiche avec sa photo', async ({ page }) => {
    const erreurs = await ouvrir(page, { onglet: '', stockage: NOUVEAU, midi: { branchee: false } });
    await suite(page); await choix(page, 0); await suite(page); await page.locator('#ppOrPasse').click();
    // pas de bouton tant qu'on n'a pas dit « J'ai une table »
    await expect(page.locator('#ppChoixTable')).toBeHidden();
    await choix(page, 0);
    const bouton = page.locator('#ppChoixTable');
    await expect(bouton).toBeVisible();
    await expect(bouton).toContainText('Choisis ta table');
    await expect(bouton).toContainText('Si tu ne peux pas la brancher maintenant');
    await expect(page.locator('#ppOpts .pp-opt')).toHaveCount(2);   // ce n'est pas une carte de réponse
    // le vrai menu est caché (et hors du clavier), il garde la réponse
    await expect(page.locator('#ppListe')).toHaveAttribute('aria-hidden', 'true');
    expect(await page.locator('#ppModele').evaluate(s => s.tabIndex)).toBe(-1);
    await bouton.click();
    await expect(fenetre(page)).toBeVisible();
    await expect(page.locator('#ctTitre')).toHaveText('Choisis ta table');
    await expect(page.locator('#ctCherche')).toBeFocused();
    // les marques les plus courantes d'abord, et toutes les tables de la liste, plus « Une autre table »
    expect(await page.locator('#ctListe h3').allTextContents()).toEqual(['Pioneer', 'Hercules', 'Numark', 'Native Instruments', 'Roland', 'Reloop']);
    expect(await page.locator('#ctMarques .ct-marque').allTextContents()).toEqual(['Toutes', 'Pioneer', 'Hercules', 'Numark', 'Native Instruments', 'Roland', 'Reloop']);
    const n = await page.evaluate(() => PP_LISTE.length);
    await expect(cartes(page)).toHaveCount(n + 1);
    await expect(cartes(page).first()).toHaveText('DDJ-FLX4');   // dans chaque marque, les tables de débutant d'abord
    await expect(page.locator('#ctListe .ct-carte-autre')).toContainText('Une autre table');
    // la FLX4 : sa photo, sa marque, son nom, ce qui l'attend ; la fenêtre se ferme et la main revient au bouton
    await page.locator('#ctListe .ct-carte[data-id="flx4"]').click();
    await expect(fenetre(page)).toBeHidden();
    await expect(page.locator('#ppModele')).toHaveValue('flx4');
    await expect(bouton).toBeFocused();
    await expect(bouton.locator('.ct-marque-nom')).toHaveText('Pioneer');
    await expect(bouton.locator('.ct-nom')).toHaveText('DDJ-FLX4');
    await expect(bouton.locator('.ct-pastille')).toHaveText('Reconnue toute seule');
    await expect(bouton.locator('.ct-change')).toHaveText('Changer');
    await expect(bouton.locator('.ct-photo img')).toHaveAttribute('src', 'img/tables/flx4.webp');
    await expect.poll(() => bouton.locator('.ct-photo img').evaluate(i => i.complete && i.naturalWidth)).toBeGreaterThan(100);
    await expect(page.locator('#ppAsk')).toHaveText('Je connais la Pioneer DDJ-FLX4 : je la reconnaîtrai dès que tu la brancheras.');
    await expect(page.locator('#ppStatut')).toBeHidden();
    // une table sans photo : le petit dessin d'une table ; la carte choisie est cochée quand on rouvre
    await bouton.click();
    await expect(page.locator('#ctListe .ct-carte[data-id="flx4"]')).toHaveAttribute('aria-pressed', 'true');
    await page.locator('#ctListe .ct-carte[data-id="ddj400"]').click();
    await expect(page.locator('#ppModele')).toHaveValue('ddj400');
    await expect(bouton.locator('.ct-photo')).toHaveCount(0);
    await expect(bouton.locator('.ct-ic svg')).toHaveCount(1);
    await expect(bouton.locator('.ct-nom')).toHaveText('DDJ-400');
    // la réponse est gardée : « Continuer », puis retour, le bouton montre toujours la DDJ-400
    await suite(page);
    await page.locator('#ppBack').click();
    await expect(page.locator('#ppChoixTable .ct-nom')).toHaveText('DDJ-400');
    expect(erreurs).toEqual([]); await sansBandeau(page);
  });

  test('la recherche, les marques, Échap et « Une autre table »', async ({ page }) => {
    const erreurs = await ouvrir(page, { onglet: '', stockage: NOUVEAU, midi: { branchee: false } });
    await ecranTable(page);
    await page.locator('#ppChoixTable').click();
    // la recherche ne tient compte ni des majuscules, ni des tirets, ni des espaces
    await page.locator('#ctCherche').fill('ddj flx');
    await expect(cartes(page).filter({ hasNotText: 'Une autre table' })).toHaveText([/DDJ-FLX4/, /DDJ-FLX2/, /DDJ-FLX6/, /DDJ-FLX10/]);
    await expect(cartes(page).first().locator('.ct-carte-txt > span')).toHaveText('Pioneer');   // la marque, écrite sur chaque carte
    await expect(page.locator('#ctMarques .ct-marque[aria-pressed="true"]')).toHaveCount(0);
    // rien de trouvé : « Pas dans la liste ? » et « Une autre table »
    await page.locator('#ctCherche').fill('denon');
    await expect(page.locator('#ctListe .ct-rien')).toHaveText('Pas dans la liste ?');
    await expect(cartes(page)).toHaveCount(1);
    // Entrée choisit la première table trouvée
    await page.locator('#ctCherche').fill('inpulse');
    await page.locator('#ctCherche').press('Enter');
    await expect(fenetre(page)).toBeHidden();
    await expect(page.locator('#ppModele')).toHaveValue('inpulse200mk2');
    await expect(page.locator('#ppAsk')).toHaveText('Je connais la Hercules DJControl Inpulse 200 MK2 : je la reconnaîtrai dès que tu la brancheras.');
    // une marque : seulement ses tables, sans « Une autre table » ; « Toutes » les remet
    await page.locator('#ppChoixTable').click();
    await page.locator('#ctMarques .ct-marque', { hasText: 'Numark' }).click();
    await expect(page.locator('#ctListe h3')).toHaveText(['Numark']);
    await expect(page.locator('#ctListe .ct-carte-autre')).toHaveCount(0);
    await expect(page.locator('#ctMarques .ct-marque[aria-pressed="true"]')).toHaveText('Numark');
    await page.locator('#ctMarques .ct-marque', { hasText: 'Toutes' }).click();
    await expect(page.locator('#ctListe h3')).toHaveCount(6);
    // Échap ferme sans rien changer, un clic à côté aussi
    await page.keyboard.press('Escape');
    await expect(fenetre(page)).toBeHidden();
    await expect(page.locator('#pp')).toBeVisible();   // les questions de Vini restent là
    await expect(page.locator('#ppModele')).toHaveValue('inpulse200mk2');
    await page.locator('#ppChoixTable').click();
    await page.mouse.click(8, 8);
    await expect(fenetre(page)).toBeHidden();
    // Tab reste dans la fenêtre
    await page.locator('#ppChoixTable').click();
    await page.locator('#ctFerme').focus();
    await page.keyboard.press('Shift+Tab');
    expect(await page.evaluate(() => document.getElementById('ctFond').contains(document.activeElement))).toBe(true);
    // « Une autre table » : son nom est demandé tout de suite, et la carte dit quoi faire
    await page.locator('#ctListe .ct-carte-autre').click();
    await expect(page.locator('#ppModele')).toHaveValue('autre');
    await expect(page.locator('#ppAutreNom')).toBeFocused();
    await expect(page.locator('#ppChoixTable .ct-nom')).toHaveText('Une autre table');
    await expect(page.locator('#ppStatut')).toContainText('Dis-moi laquelle');
    // une table qui demande quelque chose (son mode MIDI) : la carte de statut reste
    await page.locator('#ppChoixTable').click();
    await page.locator('#ctListe .ct-carte[data-id="traktors2mk3"]').click();
    await expect(page.locator('#ppChoixTable .ct-pastille')).toHaveText('Son mode MIDI, puis 30 secondes de réglage');
    await expect(page.locator('#ppStatut')).toContainText('bouton FLX de gauche');
    expect(erreurs).toEqual([]); await sansBandeau(page);
  });

  test('à la taille d\'un portable (1366 × 768) : la fenêtre tient dans l\'écran, et « Continuer » reste visible avec la photo', async ({ browser }) => {
    const ctx = await browser.newContext({ viewport: { width: 1366, height: 768 } }), page = await ctx.newPage();
    const erreurs = await ouvrir(page, { onglet: '', stockage: NOUVEAU, midi: { branchee: false } });
    await ecranTable(page);
    await page.locator('#ppChoixTable').click();
    await expect(page.locator('#ctFond')).toHaveClass(/ct-la/);
    const pan = await page.locator('.ct-panneau').boundingBox();
    expect(pan.y).toBeGreaterThanOrEqual(0); expect(pan.y + pan.height).toBeLessThanOrEqual(768);
    expect(await page.locator('#ctListe .ct-grille').first().evaluate(g => getComputedStyle(g).gridTemplateColumns.split(' ').length)).toBe(4);
    await page.locator('#ctListe .ct-carte[data-id="flx4"]').click();
    const go = await page.locator('#ppGo').boundingBox();
    expect(go.y + go.height).toBeLessThanOrEqual(768);
    expect(erreurs).toEqual([]);
    await ctx.close();
  });

  test('sur un téléphone : la fenêtre monte du bas, deux colonnes, pas de clavier qui surgit', async ({ browser }) => {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true }), page = await ctx.newPage();
    const erreurs = await ouvrir(page, { onglet: '', stockage: NOUVEAU, midi: { branchee: false } });
    await ecranTable(page);
    await expect(page.locator('#ppChoixTable')).not.toContainText('Si tu ne peux pas la brancher');   // rien à brancher sur un téléphone
    await page.locator('#ppChoixTable').click();
    await expect(page.locator('#ctFond')).toHaveClass(/ct-la/);
    await expect(page.locator('#ctCherche')).not.toBeFocused();
    await expect.poll(async () => { const b = await page.locator('.ct-panneau').boundingBox(); return Math.round(b.y + b.height); }).toBe(844);
    expect(await page.locator('#ctListe .ct-grille').first().evaluate(g => getComputedStyle(g).gridTemplateColumns.split(' ').length)).toBe(2);
    expect(await page.locator('.ct-panneau').evaluate(p => p.scrollWidth <= p.clientWidth)).toBe(true);
    await page.locator('#ctListe .ct-carte[data-id="flx4"]').click();
    await expect(page.locator('#ppModele')).toHaveValue('flx4');
    const b = await page.locator('#ppChoixTable').boundingBox();
    expect(b.x + b.width).toBeLessThanOrEqual(390);
    expect(erreurs).toEqual([]);
    await ctx.close();
  });

  test('la page d\'accueil : « Ta table est reconnue ? » ouvre la même fenêtre, la réponse est comptée et reprise par Vini', async ({ page }) => {
    const erreurs = await ouvrir(page, { onglet: '', stockage: PAGE, avant: FAUX_UMAMI });
    const bouton = page.locator('#vtChoixTable');
    await expect(bouton).toBeVisible();
    await expect(page.locator('#vtModele')).toHaveAttribute('aria-hidden', 'true');
    // son nom : la question, puis ce qu'il montre
    expect(await bouton.evaluate(b => b.getAttribute('aria-labelledby'))).toBe('vtTableT vtChoixTable');
    await page.locator('label[for="vtChoixTable"]').click();
    await expect(fenetre(page)).toBeVisible();
    await page.locator('#ctListe .ct-carte[data-id="flx4"]').click();
    await expect(page.locator('#vtModele')).toHaveValue('flx4');
    await expect(bouton.locator('.ct-nom')).toHaveText('DDJ-FLX4');
    await expect(bouton.locator('.ct-photo img')).toHaveAttribute('src', 'img/tables/flx4.webp');
    await expect(page.locator('#vtStatut')).toHaveText('Reconnue toute seule');   // gardé pour les lecteurs d'écran
    expect(await page.evaluate(() => window.__stats.filter(e => e[0] === 'page-accueil-table'))).toEqual([['page-accueil-table', { table: 'flx4', accueil: 'page' }]]);
    await page.locator('#vtGo').click();
    await expect(page.locator('#pp')).toBeVisible();
    expect(await page.evaluate(() => [pp.rep.table, pp.rep.modele])).toEqual(['table', 'flx4']);
    expect(erreurs).toEqual([]); await sansBandeau(page);
  });

  test('en anglais : la fenêtre et la table choisie sont traduites, les noms des tables gardés', async ({ page }) => {
    const erreurs = await ouvrir(page, { onglet: '', stockage: { ...NOUVEAU, 'coach-langue': 'en' }, midi: { branchee: false } });
    await ecranTable(page);
    await expect(page.locator('#ppChoixTable')).toContainText('Pick your controller');
    await expect(page.locator('#ppChoixTable')).toContainText("If you can't plug it in right now");
    await page.locator('#ppChoixTable').click();
    await expect(page.locator('#ctTitre')).toHaveText('Pick your controller');
    await expect(page.locator('#ctCherche')).toHaveAttribute('placeholder', 'Search: FLX4, Inpulse, Mixtrack…');
    await expect(page.locator('#ctMarques .ct-marque').first()).toHaveText('All');
    await expect(page.locator('#ctListe .ct-carte-autre')).toContainText('Another controller');
    await expect(page.locator('#ctListe .ct-carte-autre')).toContainText('Not in the list');
    await page.locator('#ctListe .ct-carte[data-id="inpulse300mk2"]').click();
    await expect(page.locator('#ppChoixTable .ct-nom')).toHaveText('Inpulse 300 MK2');
    await expect(page.locator('#ppChoixTable .ct-pastille')).toHaveText('Recognized on its own');
    await expect(page.locator('#ppChoixTable .ct-change')).toHaveText('Change');
    await page.locator('#ppChoixTable').click();
    await page.locator('#ctCherche').fill('zzz');
    await expect(page.locator('#ctListe .ct-rien')).toHaveText('Not in the list?');
    expect(await page.evaluate(() => [...window.__enManque])).toEqual([]);
    expect(erreurs).toEqual([]); await sansBandeau(page);
  });

  test('sur un téléphone : la barre des onglets revient après la fenêtre, et une pastille longue passe à la ligne (gardien)', async ({ browser }) => {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true }), page = await ctx.newPage();
    const erreurs = await ouvrir(page, { onglet: '', stockage: NOUVEAU, midi: { branchee: false } });
    await ecranTable(page);
    await page.locator('#ppChoixTable').click();
    await expect(fenetre(page)).toBeVisible();
    await page.locator('#ctListe .ct-carte[data-id="traktors2mk3"]').click();
    await expect(fenetre(page)).toBeHidden();
    // « Son mode MIDI, puis 30 secondes de réglage » reste dans la carte, et la carte dans l'écran
    const carte = await page.locator('#ppChoixTable').boundingBox(), pastille = await page.locator('#ppChoixTable .ct-pastille').boundingBox();
    expect(pastille.x + pastille.width).toBeLessThanOrEqual(carte.x + carte.width);
    expect(carte.x + carte.width).toBeLessThanOrEqual(390);
    // la fenêtre fermée ne cache plus la barre des onglets (lot 90 : elle se cache tant qu'une fenêtre est ouverte)
    await page.evaluate(() => { ppClose(); location.hash = '#progres'; });
    await expect(page.locator('.app > .top .tabs')).toBeVisible();
    expect(await page.evaluate(() => document.querySelectorAll('[role="dialog"]:not([hidden])').length)).toBe(0);
    expect(erreurs).toEqual([]);
    await ctx.close();
  });

  test('la page d\'accueil sur un téléphone : une pastille longue reste dans le cadre', async ({ browser }) => {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true }), page = await ctx.newPage();
    const erreurs = await ouvrir(page, { onglet: '', stockage: PAGE });
    await page.locator('#vtChoixTable').click();
    await page.locator('#ctListe .ct-carte[data-id="traktors3"]').click();
    await expect(page.locator('#vtModele')).toHaveValue('traktors3');
    const carte = await page.locator('#vtChoixTable').boundingBox(), pastille = await page.locator('#vtChoixTable .ct-pastille').boundingBox();
    expect(pastille.x + pastille.width).toBeLessThanOrEqual(carte.x + carte.width);
    expect(await page.locator('#vitrine').evaluate(v => v.scrollWidth <= v.clientWidth)).toBe(true);
    expect(erreurs).toEqual([]);
    await ctx.close();
  });

  test('le retour du navigateur (ou du téléphone) ferme seulement la fenêtre', async ({ page }) => {
    const erreurs = await ouvrir(page, { onglet: '', stockage: PAGE });
    // sur la page d'accueil : la page reste
    await page.locator('#vtChoixTable').click();
    await expect(fenetre(page)).toBeVisible();
    await page.evaluate(() => history.back());
    await expect(fenetre(page)).toBeHidden();
    await expect(page.locator('#vitrine')).toBeVisible();
    // une table choisie : l'étape de la fenêtre est retirée, rien ne reste dans l'historique
    await page.locator('#vtChoixTable').click();
    await page.locator('#ctListe .ct-carte[data-id="flx4"]').click();
    await expect.poll(() => page.evaluate(() => !!(history.state && history.state.ctFenetre))).toBe(false);
    // « C'est parti », puis la fenêtre aux Premiers pas : le retour la ferme, les questions restent (lot 96 : avant, il ramenait
    // à la page d'accueil)
    await page.locator('#vtGo').click();
    await expect(page.locator('#pp')).toBeVisible();
    await choix(page, 0); await suite(page); await page.locator('#ppOrPasse').click();
    await expect(page.locator('#ppAsk')).not.toHaveText(/^Ton oreille/);
    expect(await page.evaluate(() => PP_ETAPES[pp.i])).toBe('table');
    await page.locator('#ppChoixTable').click();
    await expect(fenetre(page)).toBeVisible();
    await page.evaluate(() => history.back());
    await expect(fenetre(page)).toBeHidden();
    await expect(page.locator('#pp')).toBeVisible();
    expect(await page.evaluate(() => [PP_ETAPES[pp.i], pp.rep.modele])).toEqual(['table', 'flx4']);
    // et le retour suivant ramène bien à la page d'accueil (lot 96)
    await page.evaluate(() => history.back());
    await expect(page.locator('#vitrine')).toBeVisible();
    expect(erreurs).toEqual([]); await sansBandeau(page);
  });

  test('la table branchée pendant que la fenêtre est ouverte : la fenêtre se ferme, la table est reconnue', async ({ page }) => {
    const erreurs = await ouvrir(page, { onglet: '', stockage: NOUVEAU, midi: { branchee: false } });
    await ecranTable(page);
    await page.locator('#ppChoixTable').click();
    await expect(fenetre(page)).toBeVisible();
    await page.evaluate(() => window.__midi.brancher());
    await expect(fenetre(page)).toBeHidden();
    await expect(page.locator('#ppOpts .pp-big .ps-mini')).toBeVisible();
    await expect(page.locator('#ppChoixTable')).toHaveCount(0);
    expect(await page.evaluate(() => document.documentElement.classList.contains('ct-ouvert'))).toBe(false);
    expect(erreurs).toEqual([]); await sansBandeau(page);
  });
});

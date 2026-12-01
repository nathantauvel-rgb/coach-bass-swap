// Lot 102 « L'accueil plus net » : l'accueil d'un joueur tient dans un écran 1366 × 768 sans défiler, et sur téléphone le badge
// de l'objectif (avec une série) ne fait jamais déborder la page (gardien du 1er déc. : 474 px de large au lieu de 390).
const { test, expect } = require('@playwright/test');
const { ouvrir, sansBandeau } = require('./outils');

const S = o => JSON.stringify(o);
const tout = n => S(Object.fromEntries(Array.from({ length: n }, (_, i) => [i, 3])));
// les chapitres 1 à 4 faits : l'accueil propose un niveau du chapitre 7, le bouton le plus long (« Chapitre 7, niveau 1 : … »)
const VENU = { 'coach-parcours': 'confirme', 'coach-lecons': tout(7), 'coach-ch2': tout(7), 'coach-ch3': tout(6), 'coach-ch4': tout(5), 'coach-ch2-ouvert': '1' };
// une série de 12 jours jusqu'à hier : « Série de 12 jours · à garder aujourd'hui » sous le temps du jour
const jour = k => { const d = new Date(); d.setDate(d.getDate() - k); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
const SERIE = Object.assign({ 'coach-objectif': S({ min: 10, jours: {}, faits: Array.from({ length: 12 }, (_, i) => jour(i + 1)), best: 12 }) }, VENU);
const PRO = 'window.DJINGOOD_PRO = true;';   // Pro fermé : « Continuer avec Pro » et « Ou fais le défi du jour »
const mesure = page => page.evaluate(() => ({ haut: document.documentElement.scrollHeight, large: document.documentElement.scrollWidth, ecranH: innerHeight, ecranL: innerWidth }));
const boite = (page, sel) => page.locator(sel).first().evaluate(e => { const r = e.getBoundingClientRect(); return { x: r.left, y: r.top, d: r.right, b: r.bottom }; });

test.describe('1366 × 768 : tout l\'accueil sans défiler', () => {
  test.use({ viewport: { width: 1366, height: 768 } });
  for (const [nom, o] of [['tout est ouvert', {}], ['Pro fermé', { verrou: true, avant: PRO }], ['Pro fermé, avec une série', { verrou: true, avant: PRO, serie: true }]]){
    test(nom, async ({ page }) => {
      const erreurs = await ouvrir(page, { stockage: o.serie ? SERIE : VENU, onglet: 'accueil', verrou: o.verrou, avant: o.avant });
      await expect(page.locator('#homeQuetes')).toBeVisible(); await expect(page.locator('#homeCta')).toBeVisible();
      if (o.serie) await expect(page.locator('#goalSub')).toContainText('12');
      const m = await mesure(page);
      expect(m.haut, 'la page ne défile pas').toBeLessThanOrEqual(m.ecranH);
      expect(m.large).toBeLessThanOrEqual(m.ecranL);
      // le pied de page est dans l'écran ; le disque de Vini reste dans sa carte
      expect((await boite(page, '.accueil-pied')).b).toBeLessThanOrEqual(768);
      const carte = await boite(page, '#vHome > .hero'), vini = await boite(page, '#homeViniBtn');
      const rayon = await page.evaluate(() => parseFloat(getComputedStyle(document.querySelector('.hero .hbuddy .hvini'), '::before').width) / 2);
      const cx = (vini.x + vini.d) / 2;
      expect(cx + rayon, 'le disque de Vini ne sort pas de la carte').toBeLessThanOrEqual(carte.d);
      expect(erreurs).toEqual([]); await sansBandeau(page);
    });
  }
  test('le bouton de l\'étape : coins de 12 px et 46 px de haut ; liens du pied soulignés au survol seulement', async ({ page }) => {
    await ouvrir(page, { stockage: VENU, onglet: 'accueil' });
    const cta = page.locator('#homeCta');
    expect(await cta.evaluate(e => getComputedStyle(e).borderRadius)).toBe('12px');
    expect(Math.round((await cta.boundingBox()).height)).toBe(46);
    const lien = page.locator('.accueil-pied a').first();
    expect(await lien.evaluate(e => getComputedStyle(e).textDecorationLine)).toBe('none');
    await lien.hover();
    expect(await lien.evaluate(e => getComputedStyle(e).textDecorationLine)).toBe('underline');
  });
});

test.describe('Téléphone (390 × 844) avec une série : rien ne déborde de côté', () => {
  test.use({ viewport: { width: 390, height: 844 } });
  for (const [nom, stock, mot] of [['en français', SERIE, 'Série'], ['en anglais', Object.assign({ 'coach-langue': 'en' }, SERIE), 'streak']]){
    test(nom, async ({ page }) => {
      const erreurs = await ouvrir(page, { stockage: stock, onglet: 'accueil' });
      await expect(page.locator('#goalSub')).toContainText(mot);
      const m = await mesure(page);
      expect(m.large, 'la page n\'est pas plus large que l\'écran').toBeLessThanOrEqual(m.ecranL);
      const carte = await boite(page, '#vHome > .hero'), badge = await boite(page, '#homeGoal'), cta = await boite(page, '#homeCta');
      expect(badge.d, 'le badge reste dans la carte').toBeLessThanOrEqual(carte.d);
      expect(cta.d, 'le bouton reste dans la carte').toBeLessThanOrEqual(carte.d);
      expect(erreurs).toEqual([]); await sansBandeau(page);
    });
  }
});

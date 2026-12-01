// Lot 101 « Le niveau plus net » : le polish de l'écran d'un niveau (demande de l'utilisateur du 1er déc. 2026).
// Rien ne change dans le fonctionnement : ces tests ne regardent que la forme (tailles, arrondis, couleurs, place).
const { test, expect } = require('@playwright/test');
const { ouvrir, jouer } = require('./outils');

test.describe('Lot 101 : le niveau plus net (1366 × 768)', () => {
  test('« Jouer » et « Regarde d\'abord » : des boutons de logiciel (coins de 12 px, 48 et 44 px de haut), un reflet sur le violet', async ({ page }) => {
    await ouvrir(page);
    await page.locator('.node').nth(0).click();
    const [jouerB, regarde] = await page.evaluate(() => ['startBtn', 'watchBtn'].map(id => { const e = $(id), c = getComputedStyle(e);
      return { h: Math.round(e.getBoundingClientRect().height), r: c.borderTopLeftRadius, ombre: c.boxShadow }; }));
    expect(jouerB.h).toBe(48); expect(jouerB.r).toBe('12px'); expect(jouerB.ombre).toContain('inset');
    expect(regarde.h).toBe(44); expect(regarde.r).toBe('12px');
  });

  test('pendant la partie, toute la table tient dans l\'écran : du haut du châssis au crossfader et à LANCE B', async ({ page }) => {
    await ouvrir(page);
    await page.locator('.node').nth(0).click();
    await jouer(page);
    await page.waitForTimeout(800);
    const r = await page.evaluate(() => { const b = s => document.querySelector(s).getBoundingClientRect();
      return { haut: b('.table3').top, bas: b('.table3').bottom, xf: b('.mx-xf').bottom, lance: b('#launchB').bottom, arreter: b('#startBtn') }; });
    expect(r.haut).toBeGreaterThanOrEqual(0);
    expect(r.bas + 6).toBeLessThanOrEqual(768);   // + l'épaisseur du châssis dessous (5 px)
    expect(r.xf).toBeLessThanOrEqual(768); expect(r.lance).toBeLessThanOrEqual(768);
    expect(Math.round(r.arreter.height)).toBe(44);
  });

  test('les titres de la vraie musique ne sont plus sous la table', async ({ page }) => {
    await ouvrir(page, { stockage: { 'coach-style': 'vrai' } });
    await expect(page.locator('#lcredit')).toBeHidden();
    expect(await page.evaluate(() => $('lcredit').closest('details.howto') !== null)).toBe(true);
  });

  test('la table : les noms imprimés plus clairs, un liseré de lumière en haut du châssis', async ({ page }) => {
    await ouvrir(page);
    const [lab, cle, ombre] = await page.evaluate(() => {
      const t = document.createElement('i'); t.style.color = 'var(--t-serig-clair)'; document.body.append(t);
      const v = [getComputedStyle(document.querySelector('.table3 .mx-lab span')).color, getComputedStyle(t).color, getComputedStyle(document.querySelector('.table3')).boxShadow];
      t.remove(); return v; });
    expect(lab).toBe(cle);
    expect(ombre).toMatch(/^rgba\(255, 255, 255, 0\.2\) 0px 1px 0px 0px inset/);
  });

  test('l\'en-tête : l\'onglet affiché sur une pastille sombre, sans le trait dessous', async ({ page }) => {
    await ouvrir(page);
    const [fond, trait] = await page.evaluate(() => { const a = document.querySelector('.tabs a[aria-current="page"]');
      return [getComputedStyle(a).backgroundColor, getComputedStyle(a, '::after').display]; });
    expect(fond).toBe('rgba(255, 255, 255, 0.08)');
    expect(trait).toBe('none');
  });
});

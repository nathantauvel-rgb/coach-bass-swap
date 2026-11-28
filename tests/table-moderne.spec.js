// Lot 94 « La table moderne » (proposition 1 « Logiciel DJ », choisie par l'utilisateur le 28 nov. 2026) : la piste devient
// l'écran d'un logiciel DJ (formes d'onde lues dans le son, noms des parties en pastilles), la table passe au graphite avec des
// platines vinyle, et une commande éteinte reste nette.
const { test, expect } = require('@playwright/test');
const { ouvrir, jouer } = require('./outils');

const S = o => JSON.stringify(o);
// Ce que la piste écrit sur le canvas pendant un dessin
const ecritsPiste = page => page.evaluate(() => { const ecrits = [], f = CanvasRenderingContext2D.prototype.fillText;
  CanvasRenderingContext2D.prototype.fillText = function (t){ ecrits.push(tr(String(t))); return f.apply(this, arguments); };   // le texte affiché (langue.js traduit dans fillText)
  try { drawHighway(run ? beatNow() : START); } finally { CanvasRenderingContext2D.prototype.fillText = f; }
  return ecrits; });

test.describe('Lot 94 : la piste, écran d\'un logiciel DJ', () => {
  test('la forme d\'onde d\'un son : entre 0 et 1, plus haute là où le son est fort, rien dans le silence, calculée une fois', async ({ page }) => {
    await ouvrir(page);
    const r = await page.evaluate(() => {
      const ctx = new OfflineAudioContext(2, 44100, 44100), buf = ctx.createBuffer(2, 44100, 44100);
      // une demi-seconde de silence, puis un son fort (une basse à 60 Hz)
      for (const c of [0, 1]){ const d = buf.getChannelData(c); for (let i = 22050; i < 44100; i++) d[i] = .8 * Math.sin(2 * Math.PI * 60 * i / 44100); }
      const o = ondeDe(buf), r = [0, 0, 0], silence = ondeLit(o, .1, .3, r).slice(), fort = ondeLit(o, .7, .9, r).slice();
      const tout = [...o.pic, ...o.moy, ...o.bas];
      return { silence, fort, borne: tout.every(x => x >= 0 && x <= 1), memeObjet: ondeDe(buf) === o, rien: ondeDe(null) };
    });
    expect(r.silence).toEqual([0, 0, 0]);
    expect(r.fort[0]).toBeGreaterThan(.9); expect(r.fort[1]).toBeGreaterThan(.5); expect(r.fort[2]).toBeGreaterThan(.5);   // la basse est dans le cœur
    expect(r.borne).toBe(true); expect(r.memeObjet).toBe(true); expect(r.rien).toBe(null);
  });

  test('en partie : les formes d\'onde des deux morceaux sont prêtes avant que le son parte, et la piste les lit', async ({ page }) => {
    test.setTimeout(90000);
    const erreurs = await ouvrir(page);
    await page.locator('.node').first().click();
    await jouer(page);
    const prets = await page.evaluate(() => [ondeCache.has(deck.A.buf), ondeCache.has(run.bBuf)]);
    expect(prets).toEqual([true, true]);
    // une fois le son parti, la piste lit la platine A à la seconde de son morceau qui passe ; une seconde plus tard sur la
    // piste, une seconde plus loin dans le morceau ; et le temps 1 avant, une seconde plus tôt
    await page.waitForFunction(() => run && beatNow() >= START + 2);
    const r = await page.evaluate(() => { const t = ac.currentTime, p = plPos('A', t);
      return [Math.abs(ondeSon('A', t) - p), Math.abs(ondeSon('A', t + 1) - p - 1), Math.abs(ondeSon('A', t - 1) - p + 1)]; });
    for (const e of r) expect(e).toBeLessThan(.001);
    expect(erreurs).toEqual([]);
  });

  test('niveau 1 : les parties de A nommées en pastille, « B partira ici » sans nom de partie en plus, MAINTENANT', async ({ page }) => {
    test.setTimeout(90000);
    const erreurs = await ouvrir(page);
    await page.locator('.node').first().click();
    const avant = await ecritsPiste(page);
    expect(avant).toEqual(expect.arrayContaining(['CORPS', 'OUTRO', 'B PARTIRA ICI', 'MAINTENANT', 'A', 'B']));
    expect(avant).not.toContain('INTRO');
    await jouer(page);
    await page.waitForFunction(() => run && beatNow() >= START + 2);
    const pendant = await ecritsPiste(page);
    expect(pendant).toEqual(expect.arrayContaining(['B PARTIRA ICI', 'MAINTENANT']));
    expect(erreurs).toEqual([]);
  });

  test('en anglais, les pastilles sont traduites avant d\'être mises en capitales', async ({ page }) => {
    const erreurs = await ouvrir(page, { stockage: { 'coach-langue': 'en' } });
    await page.locator('.node').first().click();
    const e = await ecritsPiste(page);
    expect(e).toEqual(expect.arrayContaining(['MAIN PART', 'OUTRO', 'B WILL START HERE', 'NOW']));
    expect(e).not.toContain('CORPS');
    expect(erreurs).toEqual([]);
  });

  test('chaque chapitre dessine sa piste sans erreur, avant de jouer', async ({ page }) => {
    const erreurs = await ouvrir(page, { stockage: { 'coach-parcours': 'confirme' } });
    const r = await page.evaluate(() => { const out = [];
      for (const n of [1, 2, 3, 4, 5, 6, 7]){ const L = lessonsOf(n); for (let i = 0; i < L.length; i++){ niveauVisite(n, i);
        try { drawHighway(START); out.push(true); } catch (e) { out.push(n + '/' + i + ' ' + e.message); } } }
      return out; });
    expect(r.filter(x => x !== true)).toEqual([]);
    expect(erreurs).toEqual([]);
  });

  test('les couleurs de l\'écran viennent de :root', async ({ page }) => {
    await ouvrir(page);
    const r = await page.evaluate(() => { loadCol(); return ['ecran', 'ecran-couloir', 'ecran-joue', 'a-clair', 'b-clair'].map(k => !!COL[k] && COL[k] === tok('--' + k)); });
    expect(r).toEqual([true, true, true, true, true]);
  });
});

test.describe('Lot 94 : la table graphite et ses platines vinyle', () => {
  test('une commande éteinte reste nette ; les platines ont leur macaron de couleur ; plus de vis', async ({ page }) => {
    await ouvrir(page);
    await page.locator('.node').first().click();
    const r = await page.evaluate(() => {
      const st = (el, p) => getComputedStyle(el, p);
      const eteint = document.querySelector('.table3 [data-g].eteint');
      return { opacite: +st(eteint).opacity,
        macaronA: st(document.querySelector('#jogA .mk'), '::after').backgroundColor, macaronB: st(document.querySelector('#jogB .mk'), '::after').backgroundColor,
        a: st(document.documentElement).getPropertyValue('--a').trim(), vis: st(document.querySelector('.table3 .mx'), '::before').content };
    });
    expect(r.opacite).toBeCloseTo(.7, 2);
    expect(r.vis).toBe('none');
    const rgb = hex => 'rgb(' + [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16)).join(', ') + ')';
    expect(r.macaronA).toBe(rgb(r.a));
    expect(r.macaronB).not.toBe(r.macaronA);
  });

  test('le macaron tourne avec la musique (il est dans le repère qui tourne)', async ({ page }) => {
    test.setTimeout(90000);
    await ouvrir(page);
    await page.locator('.node').first().click();
    await jouer(page);
    const t1 = await page.locator('#jogA .mk').evaluate(e => e.style.transform);
    await page.waitForTimeout(400);
    const t2 = await page.locator('#jogA .mk').evaluate(e => e.style.transform);
    expect(t1).toMatch(/rotate/); expect(t2).not.toBe(t1);
  });

  test('la petite table dessinée suit le même style : plus de cadres autour des platines ni de vis, macarons de couleur', async ({ page }) => {
    await ouvrir(page);
    const r = await page.evaluate(() => { const s = $('onbSvg'); s.style.display = ''; const st = sel => getComputedStyle(s.querySelector(sel));
      return { zone: st('.rl-zone').display, vis: st('.rl-vis').display, macA: st('.rl-ecran.rl-ledA').fill, a: getComputedStyle(document.documentElement).getPropertyValue('--a').trim() }; });
    expect(r.zone).toBe('none'); expect(r.vis).toBe('none');
    expect(r.macA).toBe('rgb(' + [1, 3, 5].map(i => parseInt(r.a.slice(i, i + 2), 16)).join(', ') + ')');
  });
});

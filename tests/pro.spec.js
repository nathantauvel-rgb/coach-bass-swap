// Lot 59 : DJingood Pro, l'abonnement (js/pro.js, api/pro.js) ; depuis le lot 68 il ouvre tout le site (tests/decoupe.spec.js). Tant que PRO_PRET est faux, rien
// ne change pour les joueurs ; les tests posent window.DJINGOOD_PRO (et window.DJINGOOD_TUTOS pour voir l'onglet).
const crypto = require('crypto');
const { test, expect } = require('@playwright/test');
const { ouvrir } = require('./outils');
const { FAUX, dejaConnecte, ouvrirCompte } = require('./faux-firebase');

const S = o => JSON.stringify(o);
const TUTOS = 'window.DJINGOOD_TUTOS = true;', PRO = 'window.DJINGOOD_PRO = true;';
// Lot 68 : un joueur qui a déjà joué (sinon la fenêtre Pro propose d'abord d'essayer avec sa table)
const A_JOUE = { 'coach-lecons': S({ 0: 2 }) };
// La fausse fonction /api/pro : retient chaque appel et répond comme Stripe le dirait
async function fausseApi(page, { pro = false, panne = false, url = '/index.html?paye=1#tutos' } = {}){
  const etat = { pro, panne, appels: [] };
  await page.route('**/api/pro', async r => {
    const q = r.request(), d = JSON.parse(q.postData() || '{}');
    etat.appels.push(Object.assign({ jeton: q.headers().authorization }, d));
    if (etat.panne) return r.fulfill({ status: 503, contentType: 'application/json', body: S({ erreur: 'pas-configure' }) });
    const reponse = { pro: etat.pro, formule: etat.pro ? 'an' : null, jusqua: etat.pro ? 1826000000 : null, annule: false };
    if (d.action === 'payer') return r.fulfill({ status: 200, contentType: 'application/json', body: S({ url: 'http://localhost:' + (process.env.DJ_PORT || 8766) + url }) });
    if (d.action === 'gerer') return r.fulfill({ status: 200, contentType: 'application/json', body: S({ url: 'http://localhost:' + (process.env.DJ_PORT || 8766) + '/index.html?portail=1#tutos' }) });
    if (d.action === 'session'){ etat.pro = true; return r.fulfill({ status: 200, contentType: 'application/json', body: S(Object.assign(reponse, { pro: true, formule: 'an', jusqua: 1826000000 })) }); }
    return r.fulfill({ status: 200, contentType: 'application/json', body: S(reponse) });
  });
  return etat;
}

test.describe('Tant que Pro n’est pas allumé', () => {
  test('aucun cadenas, aucun bandeau, tous les tutos s’ouvrent, rien dans « Mon compte »', async ({ page }) => {
    const err = await ouvrir(page, { onglet: 'tutos', avant: dejaConnecte() + FAUX + TUTOS });
    await expect(page.locator('.tu-carte')).toHaveCount(11);
    await expect(page.locator('.tu-cadenas')).toHaveCount(0);
    await expect(page.locator('#proBandeau')).toBeHidden();
    expect(await page.evaluate(() => [PRO_PRET, proVerrou(), TUTOS.every(proLibre)])).toEqual([false, false, true]);
    await page.locator('[data-tu="swap"]').click();
    await expect(page.locator('#tuLecteur')).toBeVisible();
    await expect(page.locator('#pro')).toBeHidden();
    await page.locator('#tuRetour').click();
    await ouvrirCompte(page);
    await expect(page.locator('#cptPro')).toBeHidden();
    expect(err).toEqual([]);
  });
});

test.describe('Pro allumé, sans abonnement', () => {
  test('les tutos Pro ont un cadenas et ouvrent la fenêtre Pro ; les gratuits s’ouvrent', async ({ page }) => {
    const err = await ouvrir(page, { onglet: 'tutos', avant: TUTOS + PRO });
    await expect(page.locator('.tu-cadenas')).toHaveCount(10);
    await expect(page.locator('#proBandeau')).toBeVisible();
    await expect(page.locator('#proBandeauTitre')).toHaveText('« Le fondu au fader » est gratuit.');
    await expect(page.locator('#proBandeauTxt')).toContainText('Les 10 autres');
    await page.locator('[data-tu="fondu"]').click();
    await expect(page.locator('#tuLecteur')).toBeVisible();
    await page.locator('#tuRetour').click();
    await page.locator('[data-tu="swap"]').click();
    await expect(page.locator('#pro')).toBeVisible();
    await expect(page.locator('#tuLecteur')).toBeHidden();
    await expect(page.locator('#pro .pro-atouts')).toContainText('10 tutos');
    await expect(page.locator('#proContexteTxt')).toHaveText('Pour regarder « Le swap des basses »');
    expect(err).toEqual([]);
  });
  test('la fenêtre Pro : à l’année d’avance, la bascule change le prix, Échap et « Pas maintenant » ferment', async ({ page }) => {
    await ouvrir(page, { onglet: 'tutos', avant: TUTOS + PRO });
    await page.locator('#proBandeauBtn').click();
    await expect(page.locator('#proPrix')).toHaveText('49,99 €');
    await expect(page.locator('#proDetail')).toContainText('2 mois offerts');
    await page.locator('#pro .pro-bascule button[data-f="mois"]').click();
    await expect(page.locator('#proPrix')).toHaveText('4,99 €');
    await expect(page.locator('#proPar')).toHaveText('/ mois');
    await page.keyboard.press('Escape');
    await expect(page.locator('#pro')).toBeHidden();
    await page.locator('#proBandeauBtn').click();
    await expect(page.locator('#proPrix')).toHaveText('49,99 €');   // on repart toujours de l'année
    await page.locator('#proPlusTard').click();
    await expect(page.locator('#pro')).toBeHidden();
  });
  test('sans compte, « Passer à Pro » fait créer le compte, puis enchaîne sur le paiement', async ({ page }) => {
    const api = await fausseApi(page);
    await ouvrir(page, { onglet: 'tutos', avant: FAUX + TUTOS + PRO, stockage: A_JOUE });
    await page.locator('[data-tu="swap"]').click();
    await page.locator('#pro .pro-bascule button[data-f="mois"]').click();
    await page.locator('#proGo').click();
    await expect(page.locator('#pro')).toBeHidden();
    await expect(page.locator('#compte')).toBeVisible();
    await expect(page.locator('#cptGo')).toHaveText('Créer mon compte');
    await page.locator('#cptPrenom').fill('Léa');
    await page.locator('#cptMail').fill('lea@exemple.fr');
    await page.locator('#cptMdp').fill('secret123');
    await page.locator('#cptGo').click();
    await page.waitForURL(/paye=1/, { timeout: 15000 });
    const payer = api.appels.find(a => a.action === 'payer');
    expect(payer.formule).toBe('mois');
    expect(payer.jeton).toMatch(/^Bearer /);
  });
  test('connecté : « Passer à Pro » ouvre la page de paiement ; si elle n’est pas prête, le site le dit', async ({ page }) => {
    const api = await fausseApi(page, { panne: true });
    await ouvrir(page, { onglet: 'tutos', avant: dejaConnecte() + FAUX + TUTOS + PRO, stockage: A_JOUE });
    await page.locator('[data-tu="echo"]').waitFor();
    await page.locator('[data-tu="reverbe"]').click();
    await page.locator('#proGo').click();
    await expect(page.locator('#proMsg')).toContainText("pas encore ouvert");
    await expect(page.locator('#proGo')).toBeEnabled();
    api.panne = false;
    await page.locator('#proGo').click();
    await page.waitForURL(/paye=1/, { timeout: 15000 });
    expect(api.appels.filter(a => a.action === 'payer').map(a => a.formule)).toEqual(['an', 'an']);
  });
  test('« Mon compte » propose Pro', async ({ page }) => {
    await fausseApi(page);
    await ouvrir(page, { onglet: 'tutos', avant: dejaConnecte() + FAUX + TUTOS + PRO });
    await ouvrirCompte(page);
    await expect(page.locator('#cptPro')).toBeVisible();
    await expect(page.locator('#cptProBtn')).toHaveText('Découvrir Pro');
    await page.locator('#cptProBtn').click();
    await expect(page.locator('#compte')).toBeHidden();
    await expect(page.locator('#pro')).toBeVisible();
  });
});

test.describe('Pro allumé, abonné', () => {
  test('Stripe dit Pro : plus de cadenas ; « Mon compte » montre l’abonnement et ouvre « Gérer mon abonnement »', async ({ page }) => {
    const api = await fausseApi(page, { pro: true });
    const err = await ouvrir(page, { onglet: 'tutos', avant: dejaConnecte() + FAUX + TUTOS + PRO });
    await expect(page.locator('.tu-cadenas')).toHaveCount(0, { timeout: 15000 });
    await expect(page.locator('#proBandeau')).toBeHidden();
    await expect(page.locator('.tu-etiq')).toHaveText(['Gratuit']);   // lot 92 : pas d'étiquette « Pro » non plus pour un abonné
    expect(JSON.parse(await page.evaluate(() => localStorage.getItem('coach-pro')))).toMatchObject({ uid: 'u1', actif: true, formule: 'an' });
    await page.locator('[data-tu="swap"]').click();
    await expect(page.locator('#tuLecteur')).toBeVisible();
    await page.locator('#tuRetour').click();
    await ouvrirCompte(page);
    await expect(page.locator('#cptProTxt')).toContainText("À l'année · renouvelé le");
    await expect(page.locator('#cptProBtn')).toHaveText('Gérer mon abonnement');
    await page.locator('#cptProBtn').click();
    await page.waitForURL(/portail=1/, { timeout: 15000 });
    expect(api.appels.map(a => a.action)).toContain('gerer');
    expect(err).toEqual([]);
  });
  test('l’abonnement d’un autre compte ne sert pas ; un coach-pro abîmé ne bloque rien', async ({ page }) => {
    await fausseApi(page);
    await ouvrir(page, { onglet: 'tutos', avant: FAUX + TUTOS + PRO, stockage: { 'coach-pro': S({ uid: 'quelqu-un', actif: true, formule: 'an' }) } });
    await expect(page.locator('.tu-cadenas')).toHaveCount(10);
    for (const v of ['{casse', '[]', '"texte"', S({ uid: 5, actif: 'oui' })]){
      const err = await ouvrir(page, { onglet: 'tutos', avant: TUTOS + PRO, stockage: { 'coach-pro': v } });
      await expect(page.locator('.tu-cadenas')).toHaveCount(10);
      expect(err).toEqual([]);
    }
  });
  test('le retour de Stripe : la session confirme tout de suite, « Bienvenue dans Pro » propose le tuto voulu', async ({ page }) => {
    const api = await fausseApi(page);
    await ouvrir(page, { onglet: 'tutos', avant: dejaConnecte() + FAUX + TUTOS + PRO + `try { sessionStorage.setItem('djingood-pro-voulu', 'swap'); } catch (e) {}` });
    await page.goto('/index.html?pro=merci&session=cs_test_abc123#tutos');
    await expect(page.locator('#proMerci')).toBeVisible({ timeout: 15000 });
    await expect(page.locator('#proMerciGo')).toHaveText('Regarder « Le swap des basses »');
    expect(api.appels.find(a => a.action === 'session').id).toBe('cs_test_abc123');
    expect(await page.evaluate(() => location.search)).toBe('');   // l'adresse est nettoyée
    await page.locator('#proMerciGo').click();
    await expect(page.locator('#tuLecteur')).toBeVisible();
    await expect(page.locator('#tuTitre')).toHaveText('Le swap des basses');
  });
});

/* ---------- La fonction api/pro.js, sans réseau ----------
   Les clés de Google sont remplacées par une clé fabriquée ici, et Stripe par un faux `fetch`. */
test.describe('La fonction /api/pro', () => {
  const fn = require('../api/pro.js');
  const vraieCreation = fn.creation;   // gardée avant que beforeEach la remplace (lot 68)
  const { publicKey, privateKey } = crypto.generateKeyPairSync('rsa', { modulusLength: 2048 });
  const PUB = publicKey.export({ type: 'spki', format: 'pem' });
  const b64 = o => Buffer.from(typeof o === 'string' ? o : S(o)).toString('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  const maintenant = () => Math.floor(Date.now() / 1000);
  function jeton(c = {}){
    const h = b64({ alg: 'RS256', kid: 'k1', typ: 'JWT' });
    const p = b64(Object.assign({ aud: 'djingo-1e1f4', iss: 'https://securetoken.google.com/djingo-1e1f4', sub: 'u1', email: 'Lea@Exemple.fr', email_verified: true, iat: maintenant() - 10, exp: maintenant() + 3000 }, c));
    return h + '.' + p + '.' + crypto.createSign('RSA-SHA256').update(h + '.' + p).sign(privateKey).toString('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }
  const ABO = (o = {}) => Object.assign({ id: 'sub_1', status: 'active', customer: 'cus_1', created: 100, cancel_at_period_end: false, metadata: { uid: 'u1' },
    items: { data: [{ current_period_end: 1826000000, price: { id: 'price_an' } }] } }, o);
  const vraiFetch = global.fetch;
  let stripe;   // les appels à Stripe, et ses réponses selon le chemin
  test.beforeEach(() => {
    Object.assign(process.env, { STRIPE_CLE: 'sk_test_secret', STRIPE_PRIX_MOIS: 'price_mois', STRIPE_PRIX_AN: 'price_an' });
    fn.cles = async () => ({ k1: PUB });
    // lot 68 : la date de création du compte chez Firebase (null = Google ne connaît pas ce compte)
    fn.creation = async () => { if (stripe.creationPanne) throw new Error('google 500'); return stripe.creation; };
    // abonnements : ce que la RECHERCHE voit (avec une minute de retard chez le vrai Stripe) ;
    // clients : { adresse: [{ id, abos: [...] }] }, ce que les LISTES voient tout de suite
    // lot 81 : pages = les pages de paiement déjà ouvertes, par paquets de 100 (la liste de Stripe) ; coupon = la remise existe
    stripe = { appels: [], abonnements: [], clients: {}, session: null, statut: 200, creation: null, creationPanne: false, pages: [], coupon: false };
    global.fetch = async (url, o = {}) => {
      stripe.appels.push({ url, methode: o.method, cle: o.headers && o.headers.Authorization, corps: o.body || '' });
      const ok = stripe.statut === 200, rep = d => ({ ok, status: stripe.statut, json: async () => d });
      const q = new URL(url).searchParams;
      if (url.includes('/customers?')) return rep({ data: (stripe.clients[q.get('email')] || []).map(c => ({ id: c.id })) });
      if (url.includes('/subscriptions?')){
        const c = Object.values(stripe.clients).flat().find(x => x.id === q.get('customer'));
        return rep({ data: c ? c.abos : [] });
      }
      if (url.includes('/subscriptions/search')) return rep({ data: stripe.abonnements });
      if (url.includes('/checkout/sessions?')){
        const apres = q.get('starting_after'), i = apres ? stripe.pages.findIndex(pg => pg.some(s => s.id === apres)) + 1 : 0;
        return rep({ data: stripe.pages[i] || [], has_more: i < stripe.pages.length - 1 });
      }
      if (url.includes('/coupons/')) return stripe.coupon ? rep({ id: 'djingood-rattrapage-1' }) : { ok: false, status: 404, json: async () => ({}) };
      if (url.endsWith('/coupons')){ stripe.coupon = true; return rep({ id: 'djingood-rattrapage-1' }); }
      if (url.includes('/checkout/sessions/')) return rep(stripe.session);
      if (url.endsWith('/checkout/sessions')) return rep({ url: 'https://checkout.stripe.com/c/pay/cs_test_1' });
      if (url.endsWith('/billing_portal/sessions')) return rep({ url: 'https://billing.stripe.com/p/session/1' });
      return rep({});
    };
  });
  test.afterEach(() => { global.fetch = vraiFetch; for (const k of ['STRIPE_CLE', 'STRIPE_PRIX_MOIS', 'STRIPE_PRIX_AN']) delete process.env[k]; });
  // hote : l'adresse d'où vient le joueur (l'en-tête Host que Vercel transmet ; lot 98)
  async function appel(corps, { methode = 'POST', j = jeton(), hote = '' } = {}){
    const res = { statusCode: 0, entetes: {}, corps: null, setHeader(k, v){ this.entetes[k] = v; }, end(t){ this.corps = JSON.parse(t); } };
    await fn({ method: methode, headers: Object.assign(j ? { authorization: 'Bearer ' + j } : {}, hote ? { host: hote } : {}), body: corps }, res);
    return res;
  }
  const pageDePaiement = () => decodeURIComponent(stripe.appels.filter(a => a.url.endsWith('/checkout/sessions')).pop().corps);

  test.describe('lot 98 : le site anglais', () => {
    test('il paie en dollars et revient sur djingood.com ; le site français reste en euros, sur djingood.fr', async () => {
      let r = await appel({ action: 'payer', formule: 'an', langue: 'en' }, { hote: 'djingood.com' });
      expect(r.statusCode).toBe(200);
      let corps = pageDePaiement();
      for (const m of ['currency=usd', 'locale=en', 'success_url=https://djingood.com/?pro=merci&session={CHECKOUT_SESSION_ID}#apprendre',
        'cancel_url=https://djingood.com/?pro=retour#apprendre', '(https://djingood.com/terms.html)', 'subscription_data[metadata][langue]=en',
        'subscription_data[metadata][adresse]=https://djingood.com'])   // gardien : l'adresse où l'essai est pris, pour le mail de rappel
        expect(corps).toContain(m);
      r = await appel({ action: 'payer', formule: 'mois' }, { hote: 'djingood.fr' });
      corps = pageDePaiement();
      expect(corps).not.toContain('currency=');
      expect(corps).toContain('success_url=https://djingood.fr/?pro=merci');
      expect(corps).toContain('(https://djingood.fr/cgv.html)');
      // www, et le port qu'un en-tête peut porter
      await appel({ action: 'payer', formule: 'mois', langue: 'en' }, { hote: 'www.djingood.com:443' });
      expect(pageDePaiement()).toContain('success_url=https://www.djingood.com/?pro=merci');
    });
    test('une adresse inconnue ne décide jamais du retour : djingood.fr (ou SITE_URL)', async () => {
      await appel({ action: 'payer', formule: 'an', langue: 'en' }, { hote: 'djingood.com.pirate.example' });
      expect(pageDePaiement()).toContain('success_url=https://djingood.fr/?pro=merci');
      process.env.SITE_URL = 'https://coach-bass-swap.vercel.app/';
      try {
        await appel({ action: 'payer', formule: 'an' }, { hote: 'evil.example' });
        expect(pageDePaiement()).toContain('success_url=https://coach-bass-swap.vercel.app/?pro=merci');
      } finally { delete process.env.SITE_URL; }
    });
    test('un prix sans sa version en dollars : Stripe refuse, la même page s’ouvre en euros', async () => {
      const f = global.fetch;
      global.fetch = async (u, o = {}) => (u.endsWith('/checkout/sessions') && String(o.body).includes('currency=usd'))
        ? (stripe.appels.push({ url: u, corps: o.body }), { ok: false, status: 400, json: async () => ({ error: { message: 'currency usd not supported' } }) }) : f(u, o);
      const r = await appel({ action: 'payer', formule: 'an', langue: 'en' }, { hote: 'djingood.com' });
      expect(r.statusCode).toBe(200);
      expect(r.corps.url).toContain('checkout.stripe.com');
      const pages = stripe.appels.filter(a => a.url.endsWith('/checkout/sessions')).map(a => decodeURIComponent(a.corps));
      expect(pages.length).toBe(2);
      expect(pages[0]).toContain('currency=usd');
      expect(pages[1]).not.toContain('currency=');
      expect(pages[1]).toContain('success_url=https://djingood.com/');   // toujours le retour anglais
    });
    test('« Gérer mon abonnement » revient aussi sur djingood.com', async () => {
      stripe.abonnements = [ABO()];
      await appel({ action: 'gerer', langue: 'en' }, { hote: 'djingood.com' });
      const portail = decodeURIComponent(stripe.appels.find(a => a.url.endsWith('/billing_portal/sessions')).corps);
      expect(portail).toContain('return_url=https://djingood.com/#apprendre');
      expect(portail).toContain('locale=en');
    });
  });

  test('refuse ce qui n’est pas un POST, attend ses réglages, refuse un faux jeton', async () => {
    expect((await appel({ action: 'etat' }, { methode: 'GET' })).statusCode).toBe(405);
    delete process.env.STRIPE_PRIX_AN;
    expect((await appel({ action: 'etat' })).statusCode).toBe(503);
    process.env.STRIPE_PRIX_AN = 'price_an';
    for (const j of ['', 'nimporte.quoi.ici', jeton({ exp: maintenant() - 5 }), jeton({ aud: 'autre' })]) expect((await appel({ action: 'etat' }, { j })).statusCode).toBe(401);
    expect(stripe.appels).toEqual([]);
  });
  test('etat : cherche les abonnements de ce compte (l’identifiant vient du jeton), avec la clé secrète', async () => {
    let r = await appel({ action: 'etat', uid: 'quelqu-un-d-autre' });
    expect(r.corps).toEqual({ pro: false, formule: null, jusqua: null, annule: false, offert: false, essaiDispo: true });
    expect(decodeURIComponent(stripe.appels[0].url)).toContain('/customers?limit=10&email=lea@exemple.fr');
    expect(decodeURIComponent(stripe.appels[1].url)).toContain("metadata['uid']:'u1'");
    expect(stripe.appels[0].cle).toBe('Bearer sk_test_secret');
    stripe.abonnements = [ABO({ status: 'canceled', created: 300 }), ABO(), ABO({ metadata: { uid: 'u2' } })];
    r = await appel({ action: 'etat' });
    expect(r.corps).toEqual({ pro: true, formule: 'an', jusqua: 1826000000, annule: false, essai: false, semaine: false });
    stripe.abonnements = [ABO({ cancel_at_period_end: true, items: { data: [{ current_period_end: 1800000000, price: { id: 'price_mois' } }] } })];
    expect((await appel({ action: 'etat' })).corps).toEqual({ pro: true, formule: 'mois', jusqua: 1800000000, annule: true, essai: false, semaine: false });
  });
  test('payer : une page de paiement avec le bon prix, le compte, la case des conditions ; jamais deux abonnements', async () => {
    let r = await appel({ action: 'payer', formule: 'an' });
    expect(r.statusCode).toBe(200); expect(r.corps).toEqual({ url: 'https://checkout.stripe.com/c/pay/cs_test_1' });
    const corps = decodeURIComponent(stripe.appels.find(a => a.url.endsWith('/checkout/sessions')).corps);
    for (const morceau of ['mode=subscription', 'line_items[0][price]=price_an', 'client_reference_id=u1', 'customer_email=lea@exemple.fr',
      'subscription_data[metadata][uid]=u1', 'consent_collection[terms_of_service]=required', 'success_url=https://djingood.fr/?pro=merci&session={CHECKOUT_SESSION_ID}#apprendre'])
      expect(corps).toContain(morceau);
    expect(corps).toContain('je renonce à mon délai de rétractation');
    expect(corps).toContain('accès à DJingood Pro');
    expect(corps).not.toContain('trial');   // pas d'essai pour tout le monde (lot 68 : seulement le mois offert aux joueurs d'avant Pro)
    expect((await appel({ action: 'payer', formule: 'semaine' })).statusCode).toBe(400);
    stripe.abonnements = [ABO()];
    r = await appel({ action: 'payer', formule: 'mois' });
    expect(r.statusCode).toBe(409); expect(r.corps).toEqual({ erreur: 'deja-pro' });
  });
  // Lot 80 : le site en anglais envoie { langue: 'en' }
  test('payer en anglais : la page de Stripe en anglais, la case vers terms.html, l’abonnement retient la langue ; le portail aussi', async () => {
    let r = await appel({ action: 'payer', formule: 'mois', essai: 'semaine', langue: 'en' });
    expect(r.statusCode).toBe(200);
    let corps = decodeURIComponent(stripe.appels.find(a => a.url.endsWith('/checkout/sessions')).corps);
    for (const morceau of ['locale=en', 'subscription_data[metadata][langue]=en', 'subscription_data[metadata][essai]=semaine', 'https://djingood.fr/terms.html', 'I waive my 14-day right of withdrawal'])
      expect(corps).toContain(morceau);
    expect(corps).not.toContain('renonce');
    // sans langue (le site en français) : rien ne change
    stripe.appels = [];
    r = await appel({ action: 'payer', formule: 'mois' });
    corps = decodeURIComponent(stripe.appels.find(a => a.url.endsWith('/checkout/sessions')).corps);
    expect(corps).toContain('locale=fr'); expect(corps).not.toContain('[langue]'); expect(corps).toContain('/cgv.html');
    stripe.abonnements = [ABO()];
    await appel({ action: 'gerer', langue: 'en' });
    expect(decodeURIComponent(stripe.appels[stripe.appels.length - 1].corps)).toContain('locale=en');
  });
  test('session : seulement la sienne ; gerer : seulement pour un abonné ; Stripe en panne : 502', async () => {
    expect((await appel({ action: 'session', id: '../../v1/customers' })).statusCode).toBe(400);
    stripe.session = { client_reference_id: 'u2', subscription: ABO() };
    expect((await appel({ action: 'session', id: 'cs_test_123456' })).statusCode).toBe(403);
    stripe.session = { client_reference_id: 'u1', subscription: ABO() };
    expect((await appel({ action: 'session', id: 'cs_test_123456' })).corps).toMatchObject({ pro: true, formule: 'an' });
    expect((await appel({ action: 'gerer' })).statusCode).toBe(404);
    stripe.abonnements = [ABO()];
    const r = await appel({ action: 'gerer' });
    expect(r.corps).toEqual({ url: 'https://billing.stripe.com/p/session/1' });
    expect(decodeURIComponent(stripe.appels[stripe.appels.length - 1].corps)).toContain('customer=cus_1');
    stripe.statut = 500;
    expect((await appel({ action: 'etat' })).statusCode).toBe(502);
  });
  // Vu avec le vrai Stripe (mode test) le 9 nov. 2026 : 2 s après le paiement, la recherche ne voyait pas encore
  // l'abonnement, donc « Gérer mon abonnement » répondait 404 et un rechargement aurait remis les cadenas.
  test('juste après le paiement (la recherche de Stripe ne voit rien encore) : Pro, « Gérer » marche, pas de second abonnement', async () => {
    stripe.abonnements = [];
    stripe.clients = { 'lea@exemple.fr': [{ id: 'cus_9', abos: [ABO({ customer: 'cus_9' })] }] };
    expect((await appel({ action: 'etat' })).corps).toEqual({ pro: true, formule: 'an', jusqua: 1826000000, annule: false, essai: false, semaine: false });
    expect(stripe.appels.some(a => a.url.includes('/subscriptions/search'))).toBe(false);
    const g = await appel({ action: 'gerer' });
    expect(g.statusCode).toBe(200);
    expect(decodeURIComponent(stripe.appels[stripe.appels.length - 1].corps)).toContain('customer=cus_9');
    expect((await appel({ action: 'payer', formule: 'mois' })).statusCode).toBe(409);
  });
  test('la même adresse ne suffit pas : l’abonnement d’un autre compte ne rend pas Pro', async () => {
    stripe.clients = { 'lea@exemple.fr': [{ id: 'cus_8', abos: [ABO({ customer: 'cus_8', metadata: { uid: 'u2' } })] }] };
    expect((await appel({ action: 'etat' })).corps).toMatchObject({ pro: false });
    expect(stripe.appels.some(a => a.url.includes('/subscriptions/search'))).toBe(true);
    expect((await appel({ action: 'gerer' })).statusCode).toBe(404);
  });
  // Lot 68 : le mois offert aux joueurs d'avant Pro, 30 jours sans carte, une seule fois par compte
  test('payer avec essai : 30 jours, sans carte, arrêt tout seul sans carte ; refusé si ce compte a déjà eu un abonnement', async () => {
    stripe.creation = { uid: 'u1', cree: Date.parse('2026-10-20T10:00:00Z') };   // un compte d'avant la limite
    let r = await appel({ action: 'payer', formule: 'mois', essai: true });
    expect(r.statusCode).toBe(200);
    const corps = decodeURIComponent(stripe.appels.find(a => a.url.endsWith('/checkout/sessions')).corps);
    for (const morceau of ['subscription_data[trial_period_days]=30', 'subscription_data[trial_settings][end_behavior][missing_payment_method]=cancel',
      'payment_method_collection=if_required', 'line_items[0][price]=price_mois', 'subscription_data[metadata][uid]=u1']) expect(corps).toContain(morceau);
    // un ancien abonnement arrêté (la recherche voit tous les abonnements, quel que soit leur état) : plus de mois offert
    stripe.appels = []; stripe.abonnements = [ABO({ status: 'canceled' })];
    r = await appel({ action: 'payer', formule: 'mois', essai: true });
    expect(r.statusCode).toBe(409); expect(r.corps).toEqual({ erreur: 'essai-deja' });
    expect(stripe.appels.some(a => a.url.endsWith('/checkout/sessions'))).toBe(false);
    // le même, trouvé seulement par la liste des abonnements du client (la recherche a une minute de retard)
    stripe.abonnements = []; stripe.clients = { 'lea@exemple.fr': [{ id: 'cus_7', abos: [ABO({ customer: 'cus_7', status: 'canceled' })] }] };
    expect((await appel({ action: 'payer', formule: 'an', essai: true })).corps).toEqual({ erreur: 'essai-deja' });
    // sans essai, un ancien abonné peut toujours se réabonner
    expect((await appel({ action: 'payer', formule: 'an' })).statusCode).toBe(200);
  });
  test('etat pendant le mois offert : Pro, avec essai', async () => {
    stripe.abonnements = [ABO({ status: 'trialing', items: { data: [{ current_period_end: 1790000000, price: { id: 'price_mois' } }] } })];
    expect((await appel({ action: 'etat' })).corps).toEqual({ pro: true, formule: 'mois', jusqua: 1790000000, annule: false, essai: true, semaine: false });
  });
  // Lot 76 : 7 jours gratuits pour tout compte jamais abonné, carte demandée (le réglage par défaut de Stripe)
  test('payer avec l’essai de 7 jours : 7 jours, carte demandée, marqué « semaine » ; une seule fois par compte', async () => {
    let r = await appel({ action: 'payer', formule: 'an', essai: 'semaine' });
    expect(r.statusCode).toBe(200);
    const corps = decodeURIComponent(stripe.appels.find(a => a.url.endsWith('/checkout/sessions')).corps);
    for (const morceau of ['subscription_data[trial_period_days]=7', 'subscription_data[metadata][essai]=semaine', 'subscription_data[metadata][uid]=u1',
      'line_items[0][price]=price_an', 'consent_collection[terms_of_service]=required']) expect(corps).toContain(morceau);
    expect(corps).not.toContain('payment_method_collection');   // la carte est demandée
    expect(corps).not.toContain('missing_payment_method');
    // un compte déjà abonné une fois : plus d'essai
    stripe.appels = []; stripe.abonnements = [ABO({ status: 'canceled' })];
    r = await appel({ action: 'payer', formule: 'an', essai: 'semaine' });
    expect(r.statusCode).toBe(409); expect(r.corps).toEqual({ erreur: 'essai-deja' });
    expect(stripe.appels.some(a => a.url.endsWith('/checkout/sessions'))).toBe(false);
    // n'importe quoi d'autre dans `essai` : pas d'essai du tout
    stripe.abonnements = [];
    await appel({ action: 'payer', formule: 'mois', essai: 'mois' });
    expect(decodeURIComponent(stripe.appels.filter(a => a.url.endsWith('/checkout/sessions')).pop().corps)).not.toContain('trial');
  });
  test('etat : essaiDispo dit si les 7 jours gratuits sont possibles ; pendant l’essai, semaine', async () => {
    expect((await appel({ action: 'etat' })).corps).toMatchObject({ pro: false, essaiDispo: true });
    stripe.clients = { 'lea@exemple.fr': [{ id: 'cus_5', abos: [ABO({ customer: 'cus_5', status: 'canceled' })] }] };
    expect((await appel({ action: 'etat' })).corps).toMatchObject({ pro: false, essaiDispo: false });
    stripe.clients = {}; stripe.abonnements = [ABO({ status: 'trialing', metadata: { uid: 'u1', essai: 'semaine' } })];
    expect((await appel({ action: 'etat' })).corps).toEqual({ pro: true, formule: 'an', jusqua: 1826000000, annule: false, essai: true, semaine: true });
  });
  // Lot 68, règle de l'utilisateur (11 nov.) : le mois offert va aux comptes déjà créés, pas aux nouveaux
  test('le mois offert : seulement les comptes créés avant la limite, jamais abonnés ; la date vient de Firebase', async () => {
    const etat = async () => (await appel({ action: 'etat' })).corps;
    stripe.creation = { uid: 'u1', cree: Date.parse('2026-11-11T21:00:00Z') };   // le 11 nov. à 22 h, heure de Paris
    expect(await etat()).toMatchObject({ pro: false, offert: true });
    stripe.creation = { uid: 'u1', cree: Date.parse('2026-11-11T23:30:00Z') };   // le 12 nov. à 0 h 30 : trop tard
    expect(await etat()).toMatchObject({ pro: false, offert: false });
    let r = await appel({ action: 'payer', formule: 'mois', essai: true });
    expect(r.statusCode).toBe(403); expect(r.corps).toEqual({ erreur: 'essai-reserve' });
    expect((await appel({ action: 'payer', formule: 'mois' })).statusCode).toBe(200);   // il peut s'abonner normalement
    // la réponse de Google doit parler du même compte que le jeton
    stripe.creation = { uid: 'quelqu-un', cree: Date.parse('2026-10-01T00:00:00Z') };
    expect(await etat()).toMatchObject({ offert: false });
    // un compte d'avant la limite, déjà abonné une fois : plus d'offre
    stripe.creation = { uid: 'u1', cree: Date.parse('2026-10-01T00:00:00Z') };
    stripe.abonnements = [ABO({ status: 'canceled' })];
    expect(await etat()).toMatchObject({ pro: false, offert: false });
    // Google en panne : pas d'offre affichée, et le mois offert ne part pas (502)
    stripe.abonnements = []; stripe.creationPanne = true;
    expect(await etat()).toMatchObject({ pro: false, offert: false });
    expect((await appel({ action: 'payer', formule: 'mois', essai: true })).statusCode).toBe(502);
    // la limite se règle dans Vercel
    stripe.creationPanne = false; stripe.creation = { uid: 'u1', cree: Date.parse('2026-11-20T00:00:00Z') };
    process.env.PRO_FONDATEURS_AVANT = '2026-12-01';
    expect(await etat()).toMatchObject({ offert: true });
    delete process.env.PRO_FONDATEURS_AVANT;
  });
  // Lot 81 : le rattrapage, 34,99 € la première année pendant 48 heures après la première page de paiement ouverte
  test.describe('le rattrapage', () => {
    const T = Date.parse('2026-11-25T12:00:00Z'), s = Math.floor(T / 1000), H = 3600;
    const vraiMaintenant = fn.maintenant;
    test.beforeEach(() => { fn.maintenant = () => T; });
    test.afterEach(() => { fn.maintenant = vraiMaintenant; delete process.env.PRO_RATTRAPAGE_DEPUIS; });
    const page = (uid, il, id = 'cs_' + uid + il) => ({ id, client_reference_id: uid, created: s - il * H });

    test('etat : la fin de l’offre, 48 h après la PREMIÈRE page de paiement de ce compte ; jamais pour un autre compte', async () => {
      const etat = async () => (await appel({ action: 'etat' })).corps;
      expect(await etat()).not.toHaveProperty('rattrapage');   // jamais ouvert la page de paiement : pas d'offre
      stripe.pages = [[page('u2', 1)]];
      expect(await etat()).not.toHaveProperty('rattrapage');   // celle d'un autre compte ne compte pas
      stripe.pages = [[page('u1', 2), page('u2', 1)]];
      expect((await etat()).rattrapage).toBe(s - 2 * H + 48 * H);
      // la liste de Stripe passe par la date de mise en ligne du lot 81
      expect(decodeURIComponent(stripe.appels.filter(a => a.url.includes('/checkout/sessions?')).pop().url)).toContain('created[gte]=' + Math.floor(Date.parse('2026-11-21T00:00:00+01:00') / 1000));
      // une page plus ancienne, sur la page suivante de la liste : c'est elle qui compte, et ses 48 h sont passées
      stripe.pages = [[page('u1', 2)], [page('u1', 50)]];
      expect(await etat()).not.toHaveProperty('rattrapage');
      // déjà abonné une fois : plus d'offre
      stripe.pages = [[page('u1', 2)]]; stripe.abonnements = [ABO({ status: 'canceled' })];
      expect(await etat()).not.toHaveProperty('rattrapage');
      // plus de 500 pages de paiement depuis la mise en ligne : on ne sait plus laquelle était la première, pas d'offre
      stripe.abonnements = []; stripe.pages = Array.from({ length: 6 }, (_, k) => [page('u1', 1, 'cs_p' + k)]);
      expect(await etat()).not.toHaveProperty('rattrapage');
      // Stripe en panne pour cette liste seulement : pas d'offre, le reste de la réponse arrive
      stripe.pages = [[page('u1', 2)]];
      const f = global.fetch; global.fetch = async (u, o) => u.includes('/checkout/sessions?') ? { ok: false, status: 500, json: async () => ({}) } : f(u, o);
      expect(await etat()).toMatchObject({ pro: false, essaiDispo: true });
      expect(await etat()).not.toHaveProperty('rattrapage');
    });

    test('payer avec le rattrapage : l’année, la remise de 15 € (créée la première fois), l’essai gardé, pas de code promo en plus', async () => {
      stripe.pages = [[page('u1', 3)]];
      let r = await appel({ action: 'payer', formule: 'an', essai: 'semaine', rattrapage: true });
      expect(r.statusCode).toBe(200);
      const creation = stripe.appels.find(a => a.url.endsWith('/coupons'));
      expect(decodeURIComponent(creation.corps)).toBe('id=djingood-rattrapage-1&amount_off=1500&currency=eur&duration=repeating&duration_in_months=1&name=DJingood −15 €&currency_options[usd][amount_off]=1500');   // lot 98 : et −15 $
      let corps = decodeURIComponent(stripe.appels.find(a => a.url.endsWith('/checkout/sessions')).corps);
      for (const m of ['discounts[0][coupon]=djingood-rattrapage-1', 'subscription_data[metadata][rattrapage]=1', 'subscription_data[trial_period_days]=7', 'line_items[0][price]=price_an'])
        expect(corps).toContain(m);
      expect(corps).not.toContain('allow_promotion_codes');
      // la page avec la remise se ferme au plus tard 24 h après (limite de Stripe), et jamais après la fin de l'offre
      expect(corps).toContain('expires_at=' + (s + 86400 - 120));   // 2 min de marge sous les 24 h de Stripe
      // gardien : l'offre finit dans 12 min : la page se ferme 30 min après (le minimum de Stripe), plus 2 min de marge
      stripe.appels = []; stripe.pages = [[page('u1', 47.8)]];
      await appel({ action: 'payer', formule: 'an', rattrapage: true });
      expect(decodeURIComponent(stripe.appels.find(a => a.url.endsWith('/checkout/sessions')).corps)).toContain('expires_at=' + (s + 1800 + 120));
      stripe.appels = []; stripe.pages = [[page('u1', 30)]];   // il reste 18 h : la page se ferme à la fin de l'offre
      await appel({ action: 'payer', formule: 'an', rattrapage: true });
      expect(decodeURIComponent(stripe.appels.find(a => a.url.endsWith('/checkout/sessions')).corps)).toContain('expires_at=' + (s - 30 * H + 48 * H));
      stripe.pages = [[page('u1', 3)]];
      // la remise existe déjà : on ne la recrée pas
      stripe.appels = [];
      await appel({ action: 'payer', formule: 'an', rattrapage: true });
      expect(stripe.appels.some(a => a.url.endsWith('/coupons'))).toBe(false);
      // sans rattrapage : les codes promo, comme avant, et le retour sans payer le dit au site
      stripe.appels = [];
      await appel({ action: 'payer', formule: 'an' });
      corps = decodeURIComponent(stripe.appels.find(a => a.url.endsWith('/checkout/sessions')).corps);
      expect(corps).toContain('allow_promotion_codes=true'); expect(corps).not.toContain('discounts'); expect(corps).not.toContain('rattrapage'); expect(corps).not.toContain('expires_at');
      expect(corps).toContain('cancel_url=https://djingood.fr/?pro=retour#apprendre');
    });

    test('payer avec le rattrapage : refusé au mois, avec le mois offert, après les 48 h ou pour un ancien abonné', async () => {
      stripe.pages = [[page('u1', 3)]];
      expect((await appel({ action: 'payer', formule: 'mois', rattrapage: true })).corps).toEqual({ erreur: 'rattrapage' });
      expect((await appel({ action: 'payer', formule: 'an', essai: true, rattrapage: true })).statusCode).toBe(400);
      stripe.pages = [[page('u1', 49)]];
      let r = await appel({ action: 'payer', formule: 'an', rattrapage: true });
      expect(r.statusCode).toBe(410); expect(r.corps).toEqual({ erreur: 'rattrapage-fini' });
      stripe.pages = [[page('u1', 3)]]; stripe.clients = { 'lea@exemple.fr': [{ id: 'cus_4', abos: [ABO({ customer: 'cus_4', status: 'canceled' })] }] };
      r = await appel({ action: 'payer', formule: 'an', rattrapage: true });
      expect(r.statusCode).toBe(410);
      expect(stripe.appels.some(a => a.url.endsWith('/checkout/sessions'))).toBe(false);
    });

    test('lot 98 : en anglais, le coupon existant reçoit sa remise en dollars, une seule fois', async () => {
      stripe.pages = [[page('u1', 3)]]; stripe.coupon = true;   // le coupon existe déjà, en euros seulement
      let r = await appel({ action: 'payer', formule: 'an', rattrapage: true, langue: 'en' }, { hote: 'djingood.com' });
      expect(r.statusCode).toBe(200);
      const ajout = stripe.appels.find(a => a.url.endsWith('/coupons/djingood-rattrapage-1') && a.methode === 'POST');
      expect(decodeURIComponent(ajout.corps)).toBe('currency_options[usd][amount_off]=1500');
      expect(pageDePaiement()).toContain('currency=usd');
      expect(pageDePaiement()).toContain('discounts[0][coupon]=djingood-rattrapage-1');
      // le coupon a maintenant ses dollars : plus rien à lui ajouter ; en français, on ne lui ajoute jamais rien
      const f = global.fetch;
      global.fetch = async (u, o = {}) => u.includes('/coupons/') && (!o.method || o.method === 'GET')
        ? (stripe.appels.push({ url: u, methode: 'GET' }), { ok: true, status: 200, json: async () => ({ id: 'djingood-rattrapage-1', currency_options: { usd: { amount_off: 1500 } } }) }) : f(u, o);
      stripe.appels = [];
      r = await appel({ action: 'payer', formule: 'an', rattrapage: true, langue: 'en' }, { hote: 'djingood.com' });
      expect(r.statusCode).toBe(200);
      expect(stripe.appels.some(a => a.url.includes('/coupons/') && a.methode === 'POST')).toBe(false);
      global.fetch = f; stripe.appels = [];
      await appel({ action: 'payer', formule: 'an', rattrapage: true }, { hote: 'djingood.fr' });
      expect(stripe.appels.some(a => a.url.includes('/coupons/') && a.methode === 'POST')).toBe(false);
    });

    test('lot 98 : le mail de rappel anglais d’un abonnement en dollars dit « $ » et mène à djingood.com', async () => {
      const { montantEn, mailHtmlEn, mailTexteEn } = require('../api/rappel.js');
      const abo = (meta, iv = 'year', u = 4999) => ({ currency: 'usd', metadata: meta, items: { data: [{ price: { unit_amount: u, currency: 'eur', recurring: { interval: iv } } }] } });
      expect(montantEn(abo({ rattrapage: '1' }))).toBe('$34.99 for your first year');
      expect(montantEn(abo({}, 'month', 499))).toBe('$4.99 a month');
      // un prix qui porterait un autre montant en dollars : celui-là
      expect(montantEn({ currency: 'usd', metadata: {}, items: { data: [{ price: { unit_amount: 499, currency: 'eur', currency_options: { usd: { unit_amount: 599 } }, recurring: { interval: 'month' } } }] } })).toBe('$5.99 a month');
      const h = mailHtmlEn('Monday, December 7', '$4.99 a month'), t = mailTexteEn('Monday, December 7', '$4.99 a month');
      expect(h).toContain('href="https://djingood.com/"');
      expect(h).not.toContain('djingood.fr');
      expect(t).toContain('On djingood.com, open your account');
      expect(t).not.toContain('djingood.fr');
      // gardien : un essai pris sur djingood.fr en anglais renvoie à djingood.fr (on y est connecté), toujours en anglais ;
      // une adresse inconnue dans l'abonnement ne décide jamais du lien
      const { adresseEn } = require('../api/rappel.js');
      const fr = adresseEn({ metadata: { adresse: 'https://djingood.fr' } });
      expect(fr).toEqual({ lien: 'https://djingood.fr/?lang=en', nom: 'djingood.fr' });
      expect(mailTexteEn('Monday, December 7', '$4.99 a month', fr)).toContain('On djingood.fr, open your account');
      expect(mailHtmlEn('Monday, December 7', '$4.99 a month', fr)).toContain('href="https://djingood.fr/?lang=en"');
      expect(adresseEn({ metadata: { adresse: 'https://arnaque.example' } })).toEqual({ lien: 'https://djingood.com/', nom: 'djingood.com' });
      expect(adresseEn({})).toEqual({ lien: 'https://djingood.com/', nom: 'djingood.com' });
    });

    test('le mail de rappel du 5e jour annonce 34,99 € pour un abonnement pris avec le rattrapage', async () => {
      const { montant, montantEn } = require('../api/rappel.js');
      const abo = (meta, iv = 'year', u = 4999) => ({ metadata: meta, items: { data: [{ price: { unit_amount: u, currency: 'eur', recurring: { interval: iv } } }] } });
      expect(montant(abo({ rattrapage: '1' }))).toBe('34,99 € pour ta première année');
      expect(montantEn(abo({ rattrapage: '1' }))).toBe('€34.99 for your first year');
      expect(montant(abo({}))).toBe('49,99 € pour l’année');
      expect(montant(abo({ rattrapage: '1' }, 'month', 499))).toBe('4,99 € par mois');
    });
  });

  test('la vraie lecture de la date demande à Firebase avec le jeton du joueur et la clé publique du site', async () => {
    const vraie = vraieCreation, appels = [];
    global.fetch = async (url, o) => { appels.push({ url, corps: JSON.parse(o.body) }); return { ok: true, json: async () => ({ users: [{ localId: 'u1', createdAt: '1760000000000' }] }) }; };
    expect(await vraie('JETON')).toEqual({ uid: 'u1', cree: 1760000000000 });
    expect(appels[0].url).toMatch(/^https:\/\/identitytoolkit\.googleapis\.com\/v1\/accounts:lookup\?key=AIza/);
    expect(appels[0].corps).toEqual({ idToken: 'JETON' });
  });
});

// Statistiques de visite (lot 46) : combien de gens viennent, d'où, et jusqu'où ils vont dans le jeu.
// Ce fichier ne dépend d'aucun autre : index.html le charge tout de suite après erreurs.js (pour que tous les autres
// puissent appeler `stat`), et presentation.html et confidentialite.html le chargent seul.
'use strict';
/* ---------- Umami ----------
   Umami compte les visites sans cookie et sans rien qui permette de suivre quelqu'un d'un site à l'autre : pas de bandeau
   à accepter (mesure d'audience exemptée de consentement par la CNIL, à condition d'informer et de laisser refuser :
   c'est la page confidentialite.html). Il voit tout seul les pages vues, le pays, le type d'appareil, le navigateur et
   d'où l'on vient (TikTok, Google…, ou `?utm_source=` dans le lien).
   En plus, quelques **étapes du jeu** sont envoyées, chacune une seule fois par navigateur (gardées dans `coach-stats`),
   pour voir où les gens s'arrêtent : voir STATS_ETAPES.
   - Rien n'est chargé ailleurs que sur le vrai site (STATS_DOMAINES) : ni en local, ni pendant les tests. Les tests posent
     un faux `window.umami` avant le chargement, et tout le reste du chemin est le vrai.
   - Refuser : `umami.disabled` dans localStorage (le réglage prévu par Umami), posé par le bouton de confidentialite.html.
     Il n'est pas effacé par « Tout recommencer à zéro » (ce n'est pas une clé `coach-`).
   - STATS_ID vide : rien n'est chargé, `stat` ne fait rien. */
// Lot 65 (gardien) : le lien de connexion du mail porte un code à usage unique (`oobCode`). On le retire de l'adresse tout de
// suite, avant qu'Umami la voie (ce fichier est le premier à tourner) ; compte.js le relit dans LIEN_CONNEXION.
const LIEN_CONNEXION = (() => { try {
  if (/[?&]oobCode=/.test(location.search) && /[?&]mode=signIn/.test(location.search)){ const h = location.href; history.replaceState(null, '', location.pathname + location.hash); return h; }
} catch (e) {} return ''; })();
const STATS_ID ='e77050d6-198a-4d10-949f-74ec3df03ac2';
const STATS_SRC = 'https://cloud.umami.is/script.js';
const STATS_DOMAINES = ['djingood.fr', 'www.djingood.fr', 'coach-bass-swap.vercel.app', 'djingood.com', 'www.djingood.com'];   // lot 98 : djingood.com, l'adresse anglaise
const STATS_KEY = 'coach-stats', STATS_NON = 'umami.disabled';
// Les étapes comptées une fois par navigateur, dans l'ordre où un joueur les rencontre
const STATS_ETAPES = ['anglais', 'sans-midi', 'premiers-pas-fin', 'premiers-pas-passes', 'comprendre-1', 'comprendre-fin', 'table-branchee', 'table-choisie', 'table-test', 'table-muet', 'table-reglee', 'premiere-partie', 'premiere-reussite', 'reglage-avant-niveau',
  'chapitre-1', 'chapitre-2', 'chapitre-3', 'chapitre-4', 'chapitre-5', 'chapitre-6', 'chapitre-7', 'compte-propose', 'compte', 'quiz-oreille', 'plan-vu', 'mur-vu', 'mur-sans-compte', 'lien-ordi-envoye', 'ordi-depuis-lien', 'rekordbox', 'ma-musique-fiche', 'ma-musique-paire', 'revenu', 'jours-7', 'pro', 'essai-fini', 'fondateur-vu', 'essai-tot', 'rattrapage-vu', 'ch1-fini',
  'test-accueil', 'page-accueil-go', 'page-accueil-table', 'page-accueil-ecoute'];   // lot 83 : test-accueil (le groupe tiré au sort : page d'accueil ou écran de Vini), page-accueil-go (son « C'est parti »)   // lot 95 : page-accueil-table (« Ta table est reconnue ? » : une table choisie), page-accueil-ecoute (« Écoute la différence » : une transition écoutée)   // pro : abonné (lot 59) ; essai-fini : les 3 niveaux gratuits réussis, fondateur-vu : le mois offert proposé (lot 68)   // lot 81 : essai-tot (l'essai proposé dès la première réussite), rattrapage-vu (l'offre à 34,99 € montrée)   // lot 82 : ch1-fini (le niveau 7 réussi, la grande carte montrée ; essai-fini n'est plus envoyé)
let statsFaits = []; try { statsFaits = JSON.parse(localStorage.getItem(STATS_KEY) || '[]'); } catch (e) {}
if (!Array.isArray(statsFaits)) statsFaits = [];
statsFaits = statsFaits.filter(n => STATS_ETAPES.includes(n));
let statsFile = [];   // envoyés avant que le script d'Umami soit arrivé
const statsRefuse = () => { try { return !!localStorage.getItem(STATS_NON); } catch (e) { return false; } };
const statsPret = () => { try { return !!(window.umami && typeof window.umami.track === 'function'); } catch (e) { return false; } };
// Vrai si ce qui est envoyé arrivera quelque part : le vrai site avec un identifiant, ou le faux Umami des tests
const statsActif = () => !statsRefuse() && (statsPret() || (!!STATS_ID && STATS_DOMAINES.includes(location.hostname)));

/* ---------- PostHog (lot 77) ----------
   Reçoit exactement les mêmes envois qu'Umami (tout ce qui passe par `stat` et `stat1`), mais relie les étapes d'un même
   joueur entre elles : on voit, joueur par joueur, jusqu'où il va et en combien de jours (entonnoirs, rétention), ce
   qu'Umami ne sait pas faire. Mêmes règles qu'Umami :
   - sans cookie et sans rien écrire sur l'appareil (`persistence: 'memory'`) : sans compte, un visiteur redevient un
     inconnu à chaque chargement de la page ;
   - avec un compte, ses étapes sont reliées à l'identifiant du compte (`statQui`, appelé par compte.js), jamais à son
     prénom ni à son adresse ;
   - seulement sur le vrai site (STATS_DOMAINES), et le même bouton de confidentialite.html (`umami.disabled`) le coupe ;
   - serveurs en Europe (eu.i.posthog.com) ; ni enregistrement de l'écran, ni clics comptés tout seuls, ni sondages, ni
     cartes de clics, ni erreurs, ni mesures de vitesse (coupés ici, même si on les allume dans l'interface de PostHog).
   - PH_ID vide : rien n'est chargé, rien ne part. La clé « phc_… » est publique par nature (elle est lue par le navigateur
     de chaque visiteur) : elle peut être dans le dépôt, comme STATS_ID.
   Les tests posent un faux `window.posthog` (capture, identify, reset) avant le chargement, comme le faux Umami. */
const PH_ID = 'phc_yiqSs64RRKZtKUjV94N2juozMocLRCzTZEKBy9iLBgbZ';
const PH_HOTE = 'https://eu.i.posthog.com';
const PH_SRC = 'https://eu-assets.i.posthog.com/static/array.js';
let phOk = false, phFile = [], phQui = '';   // phFile : envoyés avant que PostHog soit arrivé ; phQui : le compte relié
const phActif = () => !statsRefuse() && (phOk || (!!PH_ID && STATS_DOMAINES.includes(location.hostname)));
function phEnvoie(m, a){   // m : 'capture', 'identify' ou 'reset'
  if (!phActif()) return;
  if (!phOk){ if (phFile.length < 50) phFile.push([m, a]); return; }
  try { window.posthog[m].apply(window.posthog, a); } catch (e) {}
}
function phCharge(){
  try { if (window.posthog && typeof window.posthog.capture === 'function'){ phOk = true; return; } } catch (e) {}   // le faux des tests
  if (!phActif()) return;
  const s = document.createElement('script'); s.async = true; s.crossOrigin = 'anonymous'; s.src = PH_SRC;
  s.onload = () => {
    try {
      window.posthog.init(PH_ID, { api_host: PH_HOTE, persistence: 'memory', person_profiles: 'always',
        autocapture: false, capture_pageview: true, capture_pageleave: true, disable_session_recording: true, disable_surveys: true,
        enable_heatmaps: false, capture_dead_clicks: false, capture_exceptions: false, capture_performance: false });
      phOk = true;
    } catch (e) { return; }
    const f = phFile; phFile = []; f.forEach(([m, a]) => phEnvoie(m, a));
  };
  document.head.appendChild(s);
}
// Le compte connecté (compte.js) : ses étapes sont reliées à son identifiant ; '' à la déconnexion (rien si personne ne l'était)
function statQui(uid){
  uid = typeof uid === 'string' ? uid : '';
  if (uid === phQui) return;
  const avant = phQui; phQui = uid;
  if (uid) phEnvoie('identify', [uid]); else if (avant) phEnvoie('reset', []);
}

// Lot 83 : le groupe du test de la page d'accueil (coach-vitrine, tiré au sort par vitrine.js pour les nouveaux venus) part avec
// chaque envoi, sous le nom `accueil` ('page' ou 'vini') : Umami et PostHog comparent alors les deux groupes, étape par étape
function statGroupe(){ try { const g = localStorage.getItem('coach-vitrine'); return g === 'page' || g === 'vini' ? g : ''; } catch (e) { return ''; } }
// Lot 98 « Prêt pour les États-Unis » : sur le site en anglais, chaque envoi porte `langue: 'en'` (rien en français, comme
// avant) : Umami et PostHog séparent les joueurs du site anglais des autres (combien essaient Pro, pour 100 tables
// branchées). LANGUE vient de js/langue.js, chargé avant ce fichier dans index.html et presentation.html.
function statLangue(){ try { return typeof LANGUE === 'string' ? LANGUE : ''; } catch (e) { return ''; } }
function stat(nom, d){
  const g = statGroupe(); if (g) d = Object.assign({}, d || {}, { accueil: g });
  if (statLangue() === 'en') d = Object.assign({}, d || {}, { langue: 'en' });
  phEnvoie('capture', [nom, d || {}]);
  statUmami(nom, d);
}
function statUmami(nom, d){
  if (!statsActif()) return;
  if (!statsPret()){ if (statsFile.length < 50) statsFile.push([nom, d]); return; }
  try { if (d) window.umami.track(nom, d); else window.umami.track(nom); } catch (e) {}
}
// Une étape du jeu : une seule fois par navigateur, et seulement si elle part vraiment (sinon elle resterait marquée pour rien)
function stat1(nom, d){
  if (!STATS_ETAPES.includes(nom) || statsFaits.includes(nom) || !(statsActif() || phActif())) return;
  statsFaits.push(nom); try { localStorage.setItem(STATS_KEY, JSON.stringify(statsFaits)); } catch (e) {}
  stat(nom, d);
}
function statsVide(){ const f = statsFile; statsFile = []; f.forEach(([n, d]) => statUmami(n, d)); }
function statsCharge(){
  if (!statsActif()) return;
  if (statsPret()){ statsVide(); return; }
  const s = document.createElement('script'); s.defer = true; s.src = STATS_SRC;
  s.dataset.websiteId = STATS_ID; s.dataset.domains = STATS_DOMAINES.join(',');
  s.dataset.excludeHash = 'true';   // les onglets du site (#apprendre…) sont une seule page : pas une page vue par onglet
  s.onload = statsVide;
  document.head.appendChild(s);
}
// Le bouton de confidentialite.html
function statsRefuser(non){ try { if (non) localStorage.setItem(STATS_NON, '1'); else localStorage.removeItem(STATS_NON); } catch (e) {} }
statsCharge();
phCharge();

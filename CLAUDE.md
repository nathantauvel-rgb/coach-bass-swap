# DJingood (anciennement Coach DJ) — mémoire du projet pour Claude

À lire en premier dans toute nouvelle session. L'utilisateur (Nathan, francophone, débutant en code)
parle en français : répondre en français, sans jargon technique inutile.

**Plan et avancement côté utilisateur :** page Notion « DJingood — Plan et suivi » (ancien titre : Coach DJ)
https://app.notion.com/p/3f7c35cc3054816ab64cf22e8dfd49c1
→ Après chaque étape terminée : cocher la case dans Notion, ajouter une ligne au « Journal »,
et mettre à jour la section « Où on en est » ci-dessous.

## Le projet
Site qui apprend aux débutants à mixer, de façon ludique, avec une Pioneer DDJ-FLX4 branchée en USB.
Promesse : « Tu as une table et tu n'y connais rien : en deux semaines, tu fais tes premières vraies
transitions propres avec ta musique. »

Parcours visé en 3 onglets :
1. **Apprendre** — les leçons (chapitres 1 à 3, existe déjà dans `index.html`)
2. **S'entraîner** — défi du jour, variations, à l'oreille, mini-sets (à faire)
3. **Passer au vrai** — remplace le « mode libre » (`coach.html`) : import rekordbox, paires
   recommandées, missions à faire dans rekordbox (à faire)

Hors du plan : refaire un logiciel de mix complet. rekordbox sert à mixer pour de vrai.

## Décisions produit du 13 oct. 2026 (remplacent ce qui les contredit plus bas)
- Objectif : faire de la V1 un MVP vendable, un « Duolingo du DJing », en améliorant l'existant sans réécriture.
- Deux publics, deux parcours : débutants complets ; débutants qui savent lancer deux morceaux et veulent
  de meilleures transitions.
- Direction visuelle : **sombre, premium, inspirée des logiciels DJ** (thème « Cabine », lot 4).
- La DDJ-FLX4 reste le contrôleur de référence. Comptes et paiement : pas prioritaires.
- Lots prévus : 0. sécuriser (tests) · 1. valider `coach-midi-map` · 2. découper `index.html` en modules ·
  3. deux parcours · 4. interface sombre · 5. schéma interactif de la FLX4.
- L'utilisateur valide chaque lot avant qu'il commence, et **rien ne part en ligne sans son accord explicite**.

## Pour reprendre (état au 28 oct. 2026)
- **Lot 102 « L'accueil plus net » : FAIT (1er déc. 2026), NON PUBLIÉ.** Sa demande (texte collé, écrit avec une autre IA) : un
  polish CSS de l'accueil d'un joueur (`#vHome`), sans toucher ni à la logique ni aux identifiants. Copie
  `Documents\coach-dj-lot102`, branche `lot-102-accueil-net` : commit `1bd6234` (depuis `3cbb2fd`), puis **fusion
  d'`origin/main` = `a316c3d` (lot 101 publié)**, puis de `0330b17` (lot 103 « La vitrine polie » publié, aucun conflit dans
  `styles.css`). Piège de cette fusion (gardien) : les deux blocs de fin de `styles.css`
  finissaient par les mêmes lignes (l'onglet) ; Git les laissait hors des marques de conflit et « garder les deux » enfermait
  un lot dans le `@media` de l'autre. Refait à la main : `styles.css` = version en ligne + le bloc « Lot 102 » entier, sans
  sa section de l'onglet (déjà dans le lot 101, à l'identique) ; `--reflet-haut` remplacé par `--reflet-bouton` du lot 101.
  Contenu : l'accueil tient dans 1366 × 768 sans défiler (abonné, Pro fermé, Pro fermé avec une série, nouveau joueur,
  choix du niveau ; avant : 1073 et 1190 px de haut) ; carte du haut 382 → 218 px ; l'objectif du jour en badge à droite de
  « Ta prochaine étape », la série en petit dessous (sur une ligne, elle faisait déborder un téléphone : feu rouge du
  gardien) ; « Ou fais le défi du jour » à côté du bouton ; Vini 112 px, disque 176 px, rentrés dans la carte ; bouton de
  l'étape à coins de 12 px, 46 px, reflet en haut, qui passe à la ligne s'il manque de place ; quêtes en grille
  (`display:contents` sur `.qt-mid` / `.qt-haut`), « 0 / 3 » centré à côté du coffre, dernière colonne de 76 px (56 sur
  téléphone) pour que les barres s'arrêtent au même endroit quand une quête est ouverte ; coffres sur fond violet, ceux à
  ouvrir sur fond doré (`--coffre-fond`, `--coffre-pret-fond`, `--coffre-pret-survol`) ; liens du pied soulignés au survol
  seulement ; moins de marge sous le pied (`:has`). Écart bulle / Vini : 44 px dès 1100 px, 14 px en dessous (comme avant).
  Tests : `tests/accueil-net.spec.js` (6, nouveau) ; `tests/grand-ecran.spec.js` : rayon du disque 115 → 88 sur ordinateur.
  **Suite complète sur la version fusionnée : 1103 sur 1103** (`DJ_PORT=9033`, journaux `captures/lot102/suite3-N.txt`).
  Gardien 1 : feu rouge (badge sur téléphone, fusion), tout corrigé. Captures : `node captures/lot102/captures.js
  [avant|apres|tout]` (avant = copie du lot 100, ports 9024 / 9025 ; états `serie`, `telserie`, `telserieen` avec une série),
  planche `captures/lot102/planche.png` (`planche.js`). Après la fusion du lot 103 (`ab50874`) : 147 tests ciblés verts.
  **Second passage du gardien : feu orange, aucun blocage** (48 tests sur `ab50874` ; orange seulement parce que la suite
  complète a tourné avant la fusion du 103, qui ne touche pas l'accueil). **Reste** : son accord pour publier.
- **Lot 103 « La vitrine polie » : PUBLIÉ le 1er déc. 2026** (« publie les lots pas encore publiés » ; `f351346` puis cette
  note = `origin/main` ; production vérifiée en 1366 × 768 sur djingood.fr/?accueil=page et djingood.com/?accueil=page, aucune
  erreur). Publié **seul** : un essai 102 + 103 réunis (branche locale `essai-fusion-102-103`, 1102 tests sur 1102) a reçu un
  feu rouge du gardien (badge de la série trop large sur téléphone ; une autre session corrigeait le 102 au même moment dans
  sa copie). Le lot 102 reste à publier par sa propre session ; le 99 attend les réglages Brevo. Ci-dessous, l'entrée d'avant :
- **Lot 103 « La vitrine polie » : FAIT (1er déc. 2026), NON PUBLIÉ.** Sa demande (texte collé) : un polish de la page
  d'accueil (`#vitrine`, `?accueil=page`), même structure en 2 colonnes, sans texte en plus. Copie `Documents\coach-dj-lot103`,
  branche `lot-103-vitrine-polie` depuis `3cbb2fd` (= `origin/main`) ; 101 (`lot-101-polish`, l'écran d'un niveau) et 102
  (`lot-102-accueil-net`, l'accueil `#vHome`) étaient déjà pris le même jour par deux autres sessions. Ce qui change :
  1. titre en casse normale, Montserrat 800 gardée (son choix du 23 nov.), `letter-spacing:-.03em`, `line-height:1.08`, 52 px :
  3 lignes en français et en anglais (« Apprends à mixer / sur ta table, / en jouant ») ; colonnes `.92fr / 1.08fr`, écart
  48 px (le texte gagne 12 px, la vidéo perd 8 px) ; 42 px entre 761 et 960 px de large ;
  2. les boutons `.vt-go` (« C'est parti » ×2, « Commencer gratuitement », celui collé en bas du téléphone) en casse normale,
  lueur violette `0 10px 28px -6px` + reflet `inset 0 1px 0` **à la place** du bord épais violet foncé ; la ligne sous les deux
  « C'est parti » : « Gratuit · Avec ta table USB ou à la souris » (anglais : « Free · With your USB controller or your
  mouse », l'ancienne traduction « rien à installer » retirée de `js/anglais.js`) ;
  3. **la vidéo du jeu sans sa barre du haut** (bulle + petit Vini, compte à rebours, « Regarde d'abord / Arrêter ») :
  `img/vitrine/jeu.mp4` et `en/jeu.mp4` (+ `.jpg`) refaits par `node tests/video-vitrine.js jeu [en] --reencode` à partir des
  images d'origine du lot 95 (copiées de `coach-dj-lot95\captures\lot95\video[-en]\jeu\` dans `captures/lot95/` de cette
  copie). Nouvelle fonction `recadreJeu` : le cadre suit le haut de la piste image par image (lu dans une colonne de pixels ;
  la piste ne saute plus au swap), 22 px d'air au-dessus de la piste (la bande repeinte de la couleur du fond, #141926, sinon on
  voyait le bas de la bulle), puis le cadre passe tout en haut d'un coup à l'arrivée de la carte « Parfait » (un recadrage
  fixe coupait la tête de Vini sur la carte). 1120 × 760 (anglais 762), `aspect-ratio:1120/760`, `setsar=1` ;
  4. le texte reste centré sur la hauteur du jeu (mesuré : 0,5 px d'écart en 1366 × 768 et 1920 × 913) ; « Choisis ta table »
  au survol : trait `rgba(255,255,255,.34)` au lieu de .16 (`--vt-trait-survol`, aussi quand une table est choisie).
  Couleurs nouvelles dans `:root` : `--vt-go-lueur`, `--vt-go-lueur-basse`, `--vt-go-reflet`, `--vt-trait-survol`.
  Tests : 5 neufs dans `tests/vitrine.spec.js` (« Page d'accueil polie (lot 103) »). Captures : `captures/lot103/`
  (`captures.js` avant = copie du lot 100 port 9034, après = cette copie port 9035 ; la vidéo y est chargée en entier pour
  pouvoir avancer, `tests/serveur.js` ne sert pas les morceaux de fichier) ; planche `captures/lot103/planche.png`.
  Suite complète sur `14d7bee` (`DJ_PORT=9037`, un quart à la fois) : **1097 sur 1097** (`captures/lot103/suite-N.txt`).
  **Gardien : feu orange, aucun blocage** (vitrine 35 / 35, anglais + choix-table + présentation 42 / 42 sur le port 9038) ;
  ses remarques de texte laissées à son choix : sur téléphone, « Gratuit · Avec ta table USB ou à la souris » suit
  « Commence ici, joue avec ta table sur l'ordi. » (presque la même chose, et « à la souris » sur un téléphone) ; « Avec » en
  majuscule après le point médian (écrit comme dans sa demande). Le lot 101 publié entre-temps (`a316c3d`) est fusionné
  (seul conflit : CLAUDE.md). **Attend : son avis sur la planche, puis son accord pour publier.** Le lot 102 (pas publié)
  ne touche que `#vHome` : celui qui part en second fusionne (seul conflit attendu : CLAUDE.md).
- **Lot 101 « Le niveau plus net » : PUBLIÉ le 1er déc. 2026** (« oui » ; `f6fa5f8` puis cette note = `origin/main`, aucune
  fusion à faire). **Production vérifiée** (`captures/lot101/prod.js`, stats bloquées) : djingood.fr, djingood.fr/?lang=en et
  djingood.com en 1366 × 768 : « Jouer » 48 px à coins de 12 px, titres des morceaux dans « Comment faire ? » (traduits en
  anglais), onglet en pastille ; pendant la partie, bas de la table à 751 px ; aucune erreur. **Reste, par lui** : un coup
  d'œil avec sa FLX4 (rien ne touche au MIDI ni au son). Ci-dessous, l'entrée d'avant la publication.
- **Lot 101 « Le niveau plus net » : FAIT (1er déc. 2026), NON PUBLIÉ.** Sa demande (texte collé, écrit avec une autre IA) : un
  polish CSS de l'écran d'un niveau (`#vLearn`), sans toucher au fonctionnement ni aux identifiants. Copie
  `Documents\coach-dj-lot101`, branche `lot-101-polish` depuis `3cbb2fd` (= `origin/main`) ; tests `DJ_PORT=9016` / `9017`.
  Ce qui change : 1. `#lcredit` (« Morceaux : … · Pixabay ») déplacé dans `details.howto` (« Comment faire ? », replié), plus
  sous la table (retour sur le choix du lot 89 ; seul changement d'`index.html`, même identifiant, `creditVrai` inchangé) ;
  2. « Jouer » 48 px et « Regarde d'abord » 44 px (« Arrêter » 44 px pendant la partie), coins de 12 px au lieu des pilules,
  reflet `--reflet-bouton` en haut du violet, bord dessous de 3 px, pulsation `readyPulse` refaite ; 3. carte du niveau
  serrée (~25 % de marges en moins : `.consigne`, `.plan`, `.howto`, barre d'action) et, pendant la partie (≥ 1040 px), scène
  resserrée (haut 14 px, compte à rebours 66 px, écarts 10 px, `.table3` 10 / 12 px) : **en 1366 × 768, toute la table tient
  pendant la partie** (bas de `.table3` 789 → 751 px) ; avant de jouer, la table remonte de 40 px mais reste sous le bas de
  l'écran (impossible sans déplacer la piste) ; 4. noms imprimés de la table plus clairs (`.table3{--t-serig:var(--t-serig-clair)}`,
  `#ADB2BC` au lieu de `#8D929C`) et liseré `--t-lisere` (blanc .2) en haut du châssis ; 5. en-tête (≥ 761 px) : l'onglet affiché
  sur une pastille `--onglet-actif` (blanc .08) au lieu du trait violet. Tout le CSS est le bloc « Lot 101 » à la fin de
  `styles.css` (jetons en fin du premier `:root`). Tests : `consigne.spec.js` et `niveau-dabord.spec.js` adaptés (titres dans
  « Comment faire ? »), `tests/niveau-net.spec.js` neuf (5 tests) ; **suite complète 1097 sur 1097** (`captures/lot101/suite-N.txt`). Captures et planche : `captures/lot101/` de la copie
  (`captures.js` avant = copie du lot 100, `planche.js`, `inspecte.js` qui mesure les boîtes). Laissé pour un autre lot : les
  ~7 traductions anglaises inutiles du lot 100 et le titre anglais de djingood.com (lot 98). **Gardien (port 9031) : feu
  orange, aucun blocage, 1097 sur 1097** ; sa remarque corrigée : sur téléphone, « Jouer » passait de 15 à 19 px et « Mets ta
  table en place » débordait de la barre (⚙ caché) → la taille du texte n'est changée qu'à partir de 1040 px (vérifié en 390 et
  360 px : identique à la version en ligne, `captures/lot101/tel-texte.js`) ; tests touchés 81 sur 81. Vu par le gardien,
  pendant la partie en 1366 × 768 : chapitres 5, 6, 7 tous mieux qu'avant, aucun pire (chapitre 5 : LANCE B encore coupé
  d'environ 20 px ; chapitre 6 niveau 3 : 2 px). **Attend : son avis sur la planche, puis son accord pour publier.**
- **Lot 100 « Plus d'exercice en rythme » : PUBLIÉ le 1er déc. 2026** (« Oui, publie » ; `02e1843` puis cette note =
  `origin/main`, aucune fusion à faire). Suite complète 1092 sur 1092 (deux fois : moi, puis le gardien sur le port 9021) ;
  **gardien : feu orange, aucun blocage** (remarque laissée : ~7 traductions anglaises qui ne servent plus, dans
  `js/anglais.js` : « Tape », « Pas sur le « 1 » », « Un peu tôt », « Écoute… », deux motifs « … temps sur 8 dans le
  rythme… » ; sans effet, à retirer au prochain lot). **Production vérifiée** (`captures/lot100/prod.js`, stats bloquées) :
  djingood.fr, djingood.fr/?lang=en et djingood.com passent du niveau à « Tu as une table DJ ? » / « Do you have a DJ
  controller? », plus de rond à taper, la flèche ramène au niveau, aucune erreur ; Comprendre sur téléphone : 32 cartes, 0
  carte `tape`. Ci-dessous, l'entrée d'avant la publication.
- **Lot 100 « Plus d'exercice en rythme » : FAIT (30 nov. 2026), NON PUBLIÉ.** Sa demande (capture de « Ton oreille » sur
  djingood.fr) : « enlève cet exercice et ce type d'exercice où on doit taper en même temps que le bruit, ça sert à rien…
  ça fait perdre du temps ». Copie `Documents\coach-dj-lot100`, branche `lot-100-sans-rythme` depuis `72a8a5f` (=
  `origin/main`, lot 98) ; tests `DJ_PORT=9001`. Ce qui change : **Premiers pas** : l'écran « Ton oreille » (4 « boum »,
  puis 8 temps à taper) est retiré, le niveau mène tout droit à la table (3 questions au lieu de 4) ; plus de score de
  l'oreille sur le plan ni dans le rapport des testeurs ; un ancien `oreille` gardé dans `coach-accueil` est ignoré ; la
  barre d'avancement (`PP_POS`) et la musique (`PP_COUPURE`) suivent les nouveaux écrans ; l'étape de stats `quiz-oreille`
  n'est plus envoyée (STATISTIQUES.md le dit). **Comprendre** : les 5 cartes `tape` (« Tape sur chaque boum », « Encore,
  sans aide », « Tape seulement sur le 1 », « Tape en rythme, plus vite », « Tape quand ça change ») et tout leur moteur
  sont retirés ; chaque leçon garde ses explications et ses questions (32 cartes en tout, la leçon 1 en a 3). Styles et
  traductions anglaises de ces exercices retirés (les mots partagés, « Bravo », « Trop tôt »…, gardés). Tests adaptés
  (arrivee, premiers, premiers-anime, comprendre, stats, choix-table, table-debut, aide-table, lien, anglais, vitrine) et
  3 tests neufs (plus d'écran « Ton oreille » ni de score, ancien score ignoré, plus aucune carte `tape`).
- **Lot 98 « Prêt pour les États-Unis » : PUBLIÉ le 30 nov. 2026** (« Oui, publie » ; `e3888ae` puis cette note =
  `origin/main`). Juste avant : dollars ajoutés aux deux prix de Stripe (`stripe-dollars.js --creer`, relu : 4,99 $ et
  49,99 $ sur les prix utilisés par le site). Déployé en ~20 s. **Production vérifiée** (`captures/lot98/prod.js`, stats
  bloquées, djingood.com forcé sur 216.198.79.1 car sa box Orange gardait l'ancienne adresse d'OVH) : djingood.com sert
  `<html lang="en">`, titre / og:url / og:image anglais, `Content-Language: en` (le middleware marche sur Vercel) ; nouveau
  venu → page d'accueil anglaise ; fenêtre Pro en dollars, aucun « € » ; www.djingood.com → djingood.com ; djingood.fr
  inchangé (français, 49,99 €) ; djingood.fr/?lang=en en anglais ; `/api/pro` répond ; aucune erreur. Petit défaut sans
  effet visible : sur djingood.com, `window.__enManque` note le titre anglais (déjà anglais, absent du dictionnaire) ; à
  régler au prochain lot en l'ajoutant tel quel (enPareil). **Reste, par lui** : ouvrir une page de paiement en anglais sur
  djingood.com sans payer (vérifier « $ ») ; Brevo (MAILS.md, « Les mails en anglais »), puis `ML_PRET_EN` à true ; Google
  Search Console : ajouter djingood.com ; le mail avant le renouvellement de l'année (réglage de Stripe). Ci-dessous, l'entrée
  d'avant la publication.
- **Lot 98 « Prêt pour les États-Unis » : FAIT (30 nov. 2026), NON PUBLIÉ.** Sa demande : « ouvrir le site djingood au marché
  américain » ; plan publié https://claude.ai/artifact/CXnzKneaXcyqFMYvioWhVs (étape CUE 1 de ce plan). **djingood.com acheté
  par lui le 30 nov.** ; prix décidés : « on change juste la devise en dollars » (4,99 $ / 49,99 $ / 34,99 $). « Oui, lance-le ».
  Copie `Documents\coach-dj-lot98`, branche `lot-98-usa` depuis `402ff6c` (= `origin/main`) ; serveur `coach-dj-lot98` (port
  8980), tests `DJ_PORT=8981`. Ce qui change :
  - **djingood.com en anglais d'office** : `LANGUE` (js/langue.js) finit par `langueDomaineEn()` quand rien n'est choisi
    (`coach-langue` 'fr' ou ?lang=fr gardent le français ; chaque adresse a son propre stockage) ; même règle dans le script
    en tête d'`index.html` et de `presentation.html`.
  - **Ce que lisent Google et les aperçus de liens** : nouveau `middleware.js` (Vercel Routing Middleware, `matcher: '/'`) :
    sur djingood.com / www.djingood.com, il lit `/index.html` et remplace les lignes de `EN_TETE` (lang, title, description,
    canonical, og:*, JSON-LD) ; une ligne absente = il ne fait rien. `img/partage-en.jpg` (fait par `tests/icones.js`).
    `hreflang` fr / en / x-default dans `index.html`. **Jamais vérifié sur Vercel** (ne tourne pas en local) : à contrôler en
    production (`curl -s https://djingood.com/ | head`). Si le déploiement échoue à cause de lui, la production reste sur
    l'ancienne version (Vercel ne publie pas un déploiement raté). `presentation.html` garde son haut en français.
  - **Dollars** : `tr()` écrit « $4.99 » ; les 42 prix anglais de `js/anglais.js` et `terms.html` en dollars. `api/pro.js` :
    `currency: 'usd'` pour `langue: 'en'`, et si Stripe refuse (prix sans version en dollars, 400) la page se rouvre en euros ;
    `couponRattrapage(cle, dollars)` ajoute `currency_options[usd]` au coupon existant. `api/rappel.js` : montant selon la devise
    de l'abonnement (`s.currency`), jour de New York pour un abonnement en dollars. Script hors Git
    `captures/stripe-dollars/stripe-dollars.js` (lu le 30 nov. : les deux prix n'ont pas encore de dollars ; `--creer` les
    ajoute, **avec son accord, juste avant la publication**). STRIPE.md section 6.
  - **Retours vers la bonne adresse** : `siteDe(req)` d'`api/pro.js` (en-tête Host, liste `HOTES`, sinon SITE_URL) pour
    success / cancel / conditions / portail ; `api/lien.js` accepte djingood.com ; mails anglais (lien, rappel) → djingood.com ;
    phrases anglaises « open djingood.com ».
  - **Stats** : `STATS_DOMAINES` + djingood.com (sans ça, rien n'était compté sur le .com) ; `langue: 'en'` sur chaque envoi
    du site anglais (rien en français, comme avant).
  - **Mails de Vini en anglais, prêts mais éteints** (`ML_PRET_EN = false`) : `api/mails.js` met un joueur anglais dans
    `BREVO_LISTE_EN` (503 sans elle, jamais dans la liste française), étape traduite (`NIVEAUX_EN`) ; `mails/en/` (3 mails) ;
    textes de la case traduits (bloc « Lot 98 » de `js/anglais.js`). À faire par lui dans Brevo : MAILS.md, « Les mails en
    anglais » ; puis ML_PRET_EN à true.
  - Tests : nouveau `tests/usa.spec.js` (12 : middleware, djingood.com dans un navigateur qui croit que djingood.com est la
    machine, `--host-resolver-rules`) ; ajoutés dans `pro.spec.js` (6) et `mails.spec.js` (3) ; mis aux dollars : `anglais`,
    `caisse`, `pro`. **Suite complète : 1095 sur 1095** (`captures/lot98/suite-N.txt`, `DJ_PORT=8981`). Planche
    `captures/lot98/planche.png` (envoyée). Prix : il a redemandé (« même valeur ou même chiffre ? ») : conseillé de garder
    les mêmes chiffres (dollar ≈ 12 % sous l'euro ; 4,99 $ / 49,99 $ = les prix attendus ; tester 59,99 $ l'an après les
    20-30 premiers essais américains). Commit `9c2706f`. **Gardien : feu orange, aucun blocage** (195 sur 195 relancés) ;
    ses remarques corrigées : les tests du .com bloquent le vrai Umami / PostHog ; l'abonnement anglais retient `adresse`
    (api/pro.js) et le mail de rappel anglais y renvoie (`adresseEn`, api/rappel.js ; djingood.fr garde ?lang=en) ; FR choisi
    sur djingood.com → `lang="fr"` et le titre français (`<title data-fr>` posé par middleware.js, repris par langue.js) ;
    tests 13 + 192 verts. Ses autres points : **djingood.com doit mener à Vercel AVANT la publication** (sinon les liens des
    mails anglais tombent sur la page d'attente d'OVH) ; lancer le script des dollars juste avant le push puis ouvrir une page
    de paiement anglaise sans payer ; après le push, `curl -s https://djingood.com/ | head` (lang="en") et djingood.fr
    (lang="fr") ; ne jamais ajouter `cleanUrls` à vercel.json (boucle du middleware) ; `terms.html` promet un mail 1 à 3 mois
    avant le renouvellement de l'année qui n'existe pas (réglage de Stripe à vérifier, loi californienne : 15 à 45 jours).
    **Réglages à faire par lui avant / à la publication** : Vercel → Domains : djingood.com (+ www qui redirige
    vers djingood.com) ; OVH → zone DNS de djingood.com : les enregistrements que donne Vercel ; Firebase → Authentication →
    Settings → Authorized domains : djingood.com ; (après) Google Search Console : ajouter djingood.com.
- **Lot 97 « Choisis ta table » : PUBLIÉ le 29 nov. 2026** (« Oui, publie » ; `60c9953` puis cette note = `origin/main`).
  **Production vérifiée** en 1366 × 768, français et `&lang=en` (djingood.fr/?accueil=page) : la fenêtre s'ouvre (30 cartes),
  la FLX4 choisie montre sa photo et « Reconnue toute seule », reprise par Vini aux questions, aucune erreur, aucune phrase
  restée en français. **Reste, par lui** : le geste retour sur un vrai téléphone, fenêtre ouverte (Android et iPhone) ; les
  photos des 28 autres tables. Ci-dessous, l'entrée d'avant la publication.
- **Lot 97 « Choisis ta table » : FAIT (29 nov. 2026).** Sa demande : le menu déroulant de Windows qui s'ouvre sur
  « Choisis ta table » (Premiers pas `#ppModele`, page d'accueil `#vtModele`) « ressemble à rien, ça donne pas envie ». Maquette
  `captures/maquette-choix-table/` du dossier principal : v1 (un dessin par table) refusée (« je veux pas que tu me fasses une
  table pour chaque choix »), v2 validée (« Oui, lance le lot »). Fait : nouveau fichier `js/choix-table.js`, chargé **avant**
  `premiers.js` (rien ne s'y exécute au chargement ; PP_LISTE lue au premier bouton posé). `ctBouton(sel, { id, cls, sous, cache,
  apresAutre })` pose un bouton à la place du menu ; le `<select>` reste dans la page, caché (`.ct-cache`, `aria-hidden`,
  `tabIndex = -1`) et garde la réponse : la fenêtre change sa valeur et déclenche son `change`, donc Vini, ppMaj, les stats et les
  tests marchent comme avant (`selectOption('#ppModele', …)` aussi). La fenêtre `#ctFond` (une seule, faite à la 1re ouverture) :
  recherche `#ctCherche` (sans majuscules / tirets / espaces, Entrée = la 1re trouvée), marques `#ctMarques` (« Toutes » + les
  marques, plus courantes d'abord : `CT_MARQUES`), une carte de texte par table (`CT_ORDRE` : tables de débutant d'abord), « Une
  autre table » en pointillé ; Échap, clic à côté, flèche du navigateur ferment ; Tab reste dedans ; sur téléphone elle monte du
  bas, 2 colonnes, sans clavier qui surgit. Table choisie : sa photo (`CT_PHOTOS`, **seulement la FLX4** : `img/tables/flx4.webp`,
  sa propre table tirée de `Desktop\Rushes TikTok\flx_tameimpala.mov`, détourée par `captures/maquette-choix-table/detoure.js` du
  dossier principal), sinon le petit dessin d'une table ; marque, nom court (`ctCourt`), pastille de ppStatutDe, « Changer ». La
  carte `#ppStatut` n'est plus montrée que si elle dit quoi faire (`ppStatutUtile` : mode MIDI, pas compatible, tout-en-un, une
  autre table). Page d'accueil : `#vtChoixTable`, nommé par `aria-labelledby="vtTableT vtChoixTable"` (le `<label>` pointe sur
  lui), `#vtStatut` gardé hors de la vue pour les lecteurs d'écran. Anglais : bloc « Lot 97 » de `js/anglais.js` ; marques et noms
  courts gardés tels quels par `ctListe` (enPareil). Tests : `tests/choix-table.spec.js` ; mis à jour : `table-debut.spec.js`
  (pastille au lieu de `#ppStatut` pour une table reconnue ou à régler), `vitrine.spec.js` (`label[for="vtChoixTable"]`, largeur du
  bouton sur téléphone). Copie `Documents\coach-dj-lot97`, branche `lot-97-choix-table` depuis `49cd3dc` (= `origin/main`, lot 96
  compris) ; serveur `coach-dj-lot97` (port 8970), tests `DJ_PORT=8971` ; captures `captures/lot97/` (`captures.js`, port 8972,
  `planche.js`). **Gardien 1 : feu rouge** (1071 sur 1071) : sur téléphone la barre des onglets disparaissait après la
  fenêtre (`role="dialog"` était sur le panneau, pas sur le fond qui prend `hidden` : règle du lot 90) et les pastilles longues
  (« Son mode MIDI, puis 30 secondes de réglage ») sortaient de la carte → corrigés ; en plus, le retour du navigateur / du
  téléphone ferme seulement la fenêtre (`ctOuvre` pose une étape `ctFenetre` dans l'historique, `ctFerme` la retire ; avant, il
  ramenait à la page d'accueil ou quittait le site). `origin/main` = `e5eeabc` (note du lot 96 publié) fusionné. Photo de la page d'accueil à 132 px (« Reconnue toute seule » sur une ligne). **Second gardien : feu
  orange, aucun blocage** (1074 sur 1074 sur `e8e1f8e` ; lot 96 essayé avec le vrai bouton retour de Chrome : un retour ferme la
  fenêtre, le suivant ramène à la page d'accueil). Détail accepté : page rechargée pendant que la fenêtre est ouverte aux
  questions → un retour « pour rien » de plus. **Reste** : les photos des 28 autres tables (d'où elles viennent, droits à vérifier : photos des marques,
  Wikimedia Commons, ou lui) ; il suffira de les poser dans `img/tables/` et de les ajouter à `CT_PHOTOS`.
- **Lot 96 « Le retour à la page » : PUBLIÉ le 29 nov. 2026** (« Oui, publie » ; `49cd3dc` puis cette note = `origin/main`).
  Second gardien avant : feu orange, aucun blocage, 1064 tests sur 1064. **Production vérifiée** en 1366 × 768, français et
  `&lang=en` (djingood.fr/?accueil=page) : « C'est parti » / « Let's go », puis la flèche du haut → la page ; « C'est parti »,
  une réponse, puis la flèche du navigateur → la page, adresse inchangée, aucune erreur. Journal Notion : pas d'accès dans
  cette session (Notion demande une autorisation par /mcp). **Reste, par lui** : essayer le geste retour sur un vrai téléphone
  (Android et iPhone). À savoir : avant le plan, revenir à la page efface les réponses déjà données (après le plan, elles
  restent). Ci-dessous, l'entrée d'avant la publication.
- **Lot 96 « Le retour à la page » : FAIT (29 nov. 2026).** Sa demande : « quand j'appuie sur C'est parti et que je
  veux faire la flèche pour revenir en arrière, ça ne me remet pas sur la landing page ». Reproduit sur djingood.fr : la flèche
  du navigateur quittait le site (« C'est parti » ne posait rien dans l'historique) et la flèche des questions ramenait au
  bonjour de Vini (`salut`), que la page remplace. Corrigé : `vitrinePart` pose **une seule** étape dans l'historique (même
  adresse, `history.state.djingoodQuestions` ; reprise par `replaceState` si la page a été rechargée dessus) et marque
  `pp.vitrine` ; `popstate` (vitrine.js) ramène à la page depuis n'importe quelle question, au même endroit (`vtHaut`), sauf
  pendant le saut vers le plan, la création du compte ou après « lien envoyé » ; la flèche du haut recule d'une question et, sur
  la première, ramène à la page par `history.back()` (`ppRecule` extrait dans premiers.js, `vitrineRetour`). Le groupe « vini »
  ne change pas. **Gardien 1 : feu rouge** : la première version reposait une étape pendant un retour pour rester dans les
  questions ; Chrome / Android sautent au retour suivant une étape sans clic → le 2e retour quittait le site (vu avec le vrai
  bouton retour, essai du gardien : extension `chrome.tabs.goBack` dans le scratchpad de la session) → d'où « la page tout
  droit ». Aussi corrigé : `tests/vrais.spec.js` cassé depuis le lot 95 (les deux extraits `vitrine-ecoute-*.mp3` de `musique/`).
  Copie `Documents\coach-dj-lot96`, branche `lot-96-retour` depuis `928b88a` ; serveur `coach-dj-lot96` (port 8960), tests
  `DJ_PORT=8961`. Petit défaut accepté : après les questions finies, un retour de plus « ne fait rien » (l'étape posée reste).
- **Lot 95 « La vitrine refaite » : PUBLIÉ le 29 nov. 2026** (« Oui, publie » ; `d05585c` puis cette note = `origin/main`).
  **Production vérifiée** en 1366 × 768, français et `&lang=en`, statistiques refusées (`captures/lot95/production.js`, captures
  `production-fr.png`, `production-en.png`, `-ecoute.png`) : nouveau premier écran, vidéos en `video/mp4`, « Reconnue toute seule »
  / « Recognized on its own », « Écoute la différence » qui charge ses extraits et joue, aucune erreur. Journal Notion : pas
  d'accès dans cette session. **Reste, par lui** : ouvrir djingood.fr/?accueil=page sur un vrai téléphone (la vidéo tourne, les
  deux boutons d'écoute font du son) ; suivre le test moitié / moitié en comptant à partir du 29 nov. pour la nouvelle page.
  Ci-dessous, l'entrée d'avant la publication.
- **Lot 95 « La vitrine refaite » : FAIT (29 nov. 2026)**. Sa demande : un diagnostic complet de la page d'accueil
  (« je veux pas que ce soit trop IA »), rendu dans la page https://claude.ai/artifact/MMZXGJxDZQhqMx7h68RhEq (source et captures
  de production : `captures/diag-accueil/` du dossier principal), puis « je trouve tout ce que tu dis très pertinent, fais-moi le
  changement de tout ce que tu m'as dit ». Les points 1 à 6 du diagnostic sont faits ; le 7 (une preuve) attend d'en avoir une
  vraie. Copie `Documents\coach-dj-lot95`, branche `lot-95-vitrine` depuis `origin/main` = `fb6400f` ; tests `DJ_PORT=8951`
  (fichier) et `8961` / `8962` (suite) ; captures `captures/lot95/` (hors Git : `captures.js [dossier] [en]`, `planche.js` →
  `planche.png`). Ce qui change (`index.html` bloc `#vitrine`, `js/vitrine.js`, bloc « Lot 83 » de `styles.css` réécrit,
  jetons `--vt-*` dans `:root`) :
  - **Le jeu d'aujourd'hui à la place de la vidéo filmée** : `img/vitrine/jeu.mp4` (13,3 s, 1120 × 890) = le vrai site joué image
    par image par `tests/video-vitrine.js` (méthode de la fabrique TikTok : horloge tenue, « joueur parfait » qui suit `ideal()`,
    son coupé) sur « Le swap des basses » (chapitre 1, niveau 6, temps 52 → 72) puis la carte « Parfait » réduite à l'essentiel ;
    aussi `piste.mp4` (la piste de près), `note.mp4` (la carte), `table.mp4` (les Premiers pas, la FLX4 branchée, le fader de
    gauche qui bouge, « Ta table répond ! »), chacune avec son `.jpg`, et les mêmes en anglais dans `img/vitrine/en/`.
    `node tests/video-vitrine.js [jeu|table|tout] [en] [--essai]` les refait (ffmpeg). `img/vitrine/partie.*`, `branche.jpg`,
    `etoiles.jpg` (et `en/`) et `tests/images-vitrine.js` sont retirés, `EN_IMAGES` (langue.js) aussi pour eux.
  - **Premier écran** : titre + « C'est parti » + « Ta table est reconnue ? » à gauche, le jeu net à droite (au-dessus du titre
    sur téléphone) ; plus de voile violet. Vini debout sur le bord de l'écran du jeu, il saute de joie quand le swap tombe dans
    la vidéo puis sur la carte (`VT_JOIES` = 5,83 et 9,7 s, lus dans `img/vitrine/jeu.json`) ; caché sur téléphone.
  - **« Ta table est reconnue ? »** : un menu (`#vtModele`) = `PP_LISTE` des Premiers pas rangée par marque + « Une autre
    table » ; la réponse en quelques mots (titre de `ppStatutDe` + icône `PP_ST_IC`) ; comptée une fois (`page-accueil-table`,
    avec `table`) ; « C'est parti » coche ensuite cette table dans les Premiers pas (`pp.rep.table` / `modele`).
  - **« Écoute la différence »** (à la place de l'onde décorative et des repères 1-2-3) : `musique/vitrine-ecoute-a.mp3` (les
    16 derniers temps de « Luxury Life ») et `vitrine-ecoute-b.mp3` (les 16 premiers de « Fashion Diva House » ; refaits par
    `node tests/video-vitrine.js ecoute`), mélangés par la page
    (Web Audio) : ratée = B un tiers de temps en retard, deux basses ; réussie = B calé au temps 4, LOW de B coupé, swap au
    temps 12, A sort au temps 16. Piste dessinée avec `pisteOnde` / `pistePastille` du jeu (pastille DÉCALÉ / CALÉ, SWAP,
    MAINTENANT) ; Vini écoute, puis grimace ou saute ; comptée une fois (`page-accueil-ecoute`, avec `version`).
  - **Comment ça marche** : 3 onglets (`.vt-etape`, flèches du clavier) + une vidéo qui change et s'enchaîne à la fin de chacune,
    barre d'avancement ; jouées seulement quand on les voit ; immobiles en « moins d'animations ».
  - **Prix** : coches simples, carte Pro et pastille « 7 jours gratuits » sans violet, « Commencer gratuitement » (`#vtGo4`)
    dessous ; « Gratuit pour commencer » sans point. **Questions** : titre normal à la place de l'étiquette « QUESTIONS ».
  - **Couleurs** : fond graphite `--vt-fond` #0D0E11, panneaux `--vt-panneau(-2)`, orange / bleu des platines, violet seulement
    pour le bouton et Vini ; la table de Vini de la fin en graphite (variables `--ps-*` redéfinies dans `.vt-fin`, platine B
    bleue au lieu de violette).
  - Anglais : bloc « Lot 83 » de `js/anglais.js` complété. `STATISTIQUES.md` : les deux nouvelles étapes.
  - Tests : `tests/vitrine.spec.js` mis à jour + bloc « Page d'accueil refaite (lot 95) » (9 tests). **Suite complète 1061 sur
    1061** (`DJ_PORT=8961`, un quart à la fois : deux suites en parallèle avaient été tuées faute de mémoire). **Gardien : feu
    orange, aucun blocage** ; ses remarques corrigées (`git log`) : extraits rangés dans `musique/` et refaits par
    `node tests/video-vitrine.js ecoute`, lecteur de son suspendu quand la page se ferme, couleurs « vidéo » des mp4
    (`--reencode`), en « moins d'animations » un clic sur une étape lance sa vidéo ; `tests/vitrine.spec.js` 28 sur 28, anglais
    29 sur 29. Laissé : la vidéo anglaise fait 1120 × 874 (rognée de quelques pixels) ; « Regarde d'abord » et « Arrêter » se
    voient dans la vidéo ; `table-choisie` montera un peu dans le groupe « page » (la table choisie sur la page est déjà cochée
    chez Vini) : à garder en tête en lisant le test moitié / moitié. Après la publication : vérifier la
    production en 1366 × 768 (`?accueil=page`, puis `&lang=en`) et sur un vrai téléphone (vidéo et son des deux boutons).
- **Lot 94 « La table moderne » : PUBLIÉ le 29 nov. 2026** (« Oui, publie » ; `origin/main` avait reçu entre-temps l'anglais de
  Ma table (`32ecec1`, autre session) : fusionné (`e6acce3`, conflit CLAUDE.md seulement, les deux entrées gardées), tests
  anglais / lot 94 / Ma table / chapitre 3 : 61 sur 61 ; `e6acce3` puis cette note = `origin/main`). **Production vérifiée** en
  1366 × 768, français et `?lang=en`, statistiques refusées (`captures/lot94/production.js`, captures `production.png` et
  `production-en.png`) : écran noir de la piste, formes d'onde de A et de B calculées avant le départ du son, pastilles
  (CORPS, OUTRO, B PARTIRA ICI / MAIN PART, OUTRO, B WILL START HERE), commande éteinte à .7, macaron orange, une partie du
  niveau 1 jouée, aucune erreur, aucune statistique envoyée. En anglais, seule la ligne des titres des morceaux (« Filter
  House » puis « House - July ») est notée comme non traduite : c'est la ligne des crédits, pas touchée par ce lot. Journal
  Notion : pas d'accès dans cette session (ligne donnée à l'utilisateur). **Reste, par lui** : ligne 47 de la checklist FLX4
  (et points 23, 27, 29, 30, 32, 37, 41). Ci-dessous, l'entrée d'avant la publication.
- **Lot 94 « La table moderne » : FAIT, NON PUBLIÉ (28-29 nov. 2026, « Oui, lance le lot »)**. Planche envoyée : « bcp
  mieux ». **Gardien (29 nov.) : feu rouge, 1052 tests sur 1052** : trois phrases parlaient encore de B « en pointillé »
  (chapitre 3 niveau 1 « Comment faire ? », bulle de Vini et conseil après une entrée ratée au chapitre 7) → « pâle », en
  français et en anglais. Ses remarques non bloquantes corrigées aussi : la forme d'onde dessinée un point tous les 2 px avec
  des tableaux gardés (un PC très lent tombait à 32 images/s), calculée au chargement d'un morceau du set (`encCharge`), une
  pastille ne passe plus sous la ligne MAINTENANT (téléphone : « CORPS »), ligne 47 de `tests/CHECKLIST-FLX4.md`. Laissées :
  au chapitre 5, B pas encore lancé est dessiné au tempo de A (l'écart se voit une fois lancé) ; « Morceau 1 sur 3 » en
  français en anglais (déjà en ligne) ; les images du site (`img/demo-apercu.jpg`, captures de la présentation, vidéo de
  l'accueil) montrent encore l'ancienne table, à refaire plus tard. **Attend : son accord pour publier.**
  Historique : EN COURS le 28 nov. Sa demande : « Je suis toujours pas
  convaincu par cette partie-là du site visuellement, je trouve que ça fait trop simple et cheap, j'aimerais un truc un peu
  plus moderne, agréable à regarder » (capture du chapitre 3 : la piste et la table). Trois maquettes (dossier principal,
  `captures/maquette-piste-table/`, hors Git) : 1 « Logiciel DJ », 2 « Appli épurée », 3 « Matériel argent » ; **il a choisi
  la 1**. Copie `Documents\coach-dj-lot94`, branche `lot-94-table-moderne` depuis `origin/main` = `9e90398` ; serveur
  `coach-dj-lot94` (port 8844, `.claude/launch.json` du dossier principal), tests `DJ_PORT=8845`, captures
  `captures/lot94/captures.js` (port 8846). Ce qui change :
  - **La piste** (`js/piste.js`) : l'écran d'un logiciel DJ. Fond noir (`--ecran`), deux couloirs, la grille des temps ; à la
    place des barres pleines, la **forme d'onde lue dans le son** de chaque morceau (`ondeDe(buf)` : pic, niveau moyen, basses
    par case de 5 ms, ramenés à leur 98e centile, gardés dans `ondeCache` ; calculée dans `startRun` avant que le son parte) ;
    la position vient de la vraie platine (`ondeSon(k, t)` = `plPos` en avant, en arrière à la vitesse actuelle), donc le tempo,
    la molette, les boucles et le calage se voient ; B pas encore lancé : sa forme pâle là où il partirait (`pisteSonB`, sa
    boucle de sécurité comprise). Avant la partie (son pas chargé) : forme imaginée d'après la partie (`ONDE_GENRE`). Les parties
    gardent leur rôle (pleine à fond, 55 % ailleurs) et leur nom en **pastille** (`pistePastille`, traduit puis mis en capitales ;
    se resserre sur un téléphone de 360 px). Ce qui est joué s'assombrit (`--ecran-joue`). MAINTENANT avec deux pointes, dessiné
    après la marge des lettres. « B partira ici » en pastille, sans nom de partie en plus. Géométrie : `PISTE` (yA 46, yB 124,
    H 58 : le bas de B reste à 182 comme avant). Les gestes : un trait à travers le couloir + la pastille ronde.
  - **Chapitre 6** (`hcDessine`, `js/hotcues.js`) : chaque tour de boucle montre le même passage du morceau ; « ↻ Boucle de N
    temps » et « Drop » en pastilles ; « B attend · hot cue 1… » 4 px plus bas (entre les couloirs). **Chapitre 7**
    (`encDessine`, `js/set.js`) : formes d'onde des morceaux du set (pâles s'ils ne sont pas lancés ou pas entendus).
  - **Le chapitre 3** a les mêmes formes que les autres (le lot 70 avait retiré ses formes d'onde parce qu'elles étaient
    différentes du reste ; maintenant tout est pareil partout). `tests/piste-ch3.spec.js` : « DROP » en capitales.
  - **La table** (`styles.css`, bloc « Lot 94 » à la fin, couleurs dans `:root`) : les `--t-*` passent du bleu-gris au graphite,
    jantes d'aluminium (`--t-jante-*`), plateaux de vinyle ; `.jog .mk::after` = le **macaron** orange / bleu qui tourne avec le
    repère ; l'anneau autour s'allume à la couleur de la platine quand le niveau se sert de la molette ; boutons de fader noirs à
    trait blanc (`--t-metal-*`, `--t-metal-trait`) ; plus de cadres autour des platines ni de vis ; potards un peu plus grands ;
    **une commande éteinte : opacité .7 au lieu de .42** ; pads à liseré de couleur quand le niveau s'en sert. La petite table
    dessinée (`#onbSvg` et ses copies) suit (cadres et vis cachés, macarons de couleur, trait blanc des faders).
  - **Anglais** : `trCapitales(s)` (`js/langue.js`) traduit puis met en capitales, et retient la version en capitales comme
    déjà traduite (le canvas retraduit tout ce qu'on y écrit : sans ça, « MAIN PART » était noté dans `__enManque`).
  - Tests neufs : `tests/table-moderne.spec.js` (10). **Suite complète** (`DJ_PORT=8845`, 4 morceaux,
    `captures/lot94/suite-N.txt`, hors Git) : 1043 réussis, 9 échecs, tous corrigés depuis (8 tests « en anglais » : les
    pastilles en capitales, d'où `trCapitales` ; 1 de mes tests mesurait avant que le son parte) ; les 10 fichiers concernés
    repassés : **181 sur 181**. Deux phrases du chapitre 7 avaient perdu leurs espaces insécables (« ») en réécrivant
    `encDessine` : remises à l'identique (vérifié : aucune autre perdue dans les fichiers touchés).
  - Captures : `captures/lot94/planche.png` (avant = copie du lot 93 sur le port 8848, après = cette copie), `apercu.mp4`
    (12 s du chapitre 3 en mouvement, `video.js`).
- **Lot 93, l'anglais de Ma table : PUBLIÉ le 29 nov. 2026** (« Publie » ; `3b85ae7` = `origin/main`, puis cette note).
  **Le lot 93 a été fait deux fois, sur deux PC** : la session du lot 93 de CE PC (copie `Documents\coach-dj-lot93`, git
  worktree du clone `Documents\GitHub\coach-bass-swap`) travaillait sur les deux points de la fin de l'entrée « Lot 92 »
  quand la session de l'autre PC a publié les quêtes (entrée suivante, `cd2cae9`), sans l'anglais, que cette note disait
  pourtant « fait » (`js/anglais.js` en ligne gardait le motif `{=r}`). Cette session a donc repris depuis `origin/main` =
  `9e90398` (branche `lot-93-anglais`) et n'a publié que l'anglais : le motif « Réglage : canal {#c}, numéro {#n}{=r}. »
  devient trois motifs précis (`js/anglais.js`, vers la ligne 623, à sa place : un motif ajouté plus bas ne passait pas
  avant l'ancien), « (d'origine) » → « (default) », « (appris) » → « (learned) », et sans rien derrière (un numéro à un
  chiffre sans fin, « numéro 5. », n'était traduit par aucun motif). Test : `tests/anglais.spec.js`, bloc « Lot 93 » (échoue
  sur l'ancien dictionnaire). **Suite complète : 1044 sur 1044** (`DJ_PORT=8931`, 27 min, `captures/lot93/suite2.txt` de la
  copie). Gardien (sous-agent avec les consignes de `.claude/agents/gardien.md`, sur la première version de la session, dont
  ce code anglais est identique) : feu orange, aucun blocage ; les trois motifs essayés contre tout le dictionnaire.
  **Production vérifiée** en 1366 × 768 et 390 × 844, statistiques refusées avant tout chargement : en français « Réglage :
  canal 1, numéro 15 (d'origine). » inchangé ; avec `?lang=en`, « … number 15 (default). », « … number 7 (default). »,
  « … number 60 (learned). » (PLAY B réappris), « Setting: channel 7, number 5. » ; rien d'oublié en anglais, aucune erreur,
  aucune statistique envoyée (`captures/lot93/production.js` de la copie, captures à côté). **Reste, par lui** : rien.
  Pour mémoire, pas publié : la première version de cette session (branche locale `lot-93-quetes`, `21d85af`) avait les
  mêmes règles de quêtes, plus le remplacement d'une quête du jour devenue impossible et pas commencée, et le quiz qui ne
  compte que les questions des niveaux déjà ouverts. **Petite suite possible** (remarque du gardien) : `qtQuizGratuites`
  (quetes.js) compte aussi les questions des niveaux du chapitre 1 pas encore ouverts par le parcours (lot 64) ; un Grand
  débutant bloqué au niveau 6, qui a trouvé tout le reste, peut tirer « Trouve 3 bonnes réponses au quiz », faisable mais pas
  facile (il faut réussir le niveau 6 puis le 7) ; correction d'une ligne : ajouter `niveauOuvert(i, 1)`.
- **Lot 93 « Des quêtes faisables » : PUBLIÉ le 26 nov. 2026** (« oui » ; `cd2cae9`, puis cette note = `origin/main` ;
  production vérifiée en 1366 × 768 et `?lang=en`, statistiques refusées : un Grand débutant sans Pro avec 3 niveaux réussis
  n'a plus « à l'oreille », Mode Expert ni combo dans les quêtes possibles, trois quêtes visibles, aucune erreur, aucune
  statistique envoyée ; script `captures/lot93/production.js` de la copie). **Reste, par lui** : rien. Notion : pas d'accès
  dans cette session (ligne du Journal donnée à l'utilisateur). Ci-dessous, l'entrée d'avant la publication. (« go », session ouverte sur le PC de Nathan, avec un
  autre compte Claude). Copie `Documents\coach-dj-lot93` (git worktree de `Documents\coach-dj`, `node_modules` relié par jonction), branche
  `lot-93-quetes` depuis `origin/main` = `b01b48d`, sans suivi ; numéro 91 sauté (peut-être pris sur l'autre PC). La suite du
  défaut signalé par le gardien du lot 92, plus un troisième cas trouvé en relisant : une quête du jour n'est tirée que si le
  joueur peut la faire (`QUETES`, quetes.js) : « Réussis un niveau à l'oreille » demande aussi `!proBloque()` (l'entraînement
  à l'oreille et le chapitre 2 sont dans Pro) ; « Joue 2 niveaux en Mode Expert » demande `optionsOuvertes()` (⚙ caché à un
  Grand débutant avant la fin du chapitre 1, lot 89) ; « Réussis un combo du chapitre 4 » demande `!chapitrePro(4)` (ouvert à
  14 étoiles ou d'office en Apprenti DJ, mais dans Pro) ; trouvé par le gardien : « Trouve 3 bonnes réponses au quiz », sans
  Pro, demande qu'il reste au moins 3 questions bonus pas encore trouvées (`qtQuizGratuites` : les 17 questions b0 à b6 et g ;
  le quiz éclair est dans Pro, la question bonus de fin de niveau ne pose que des questions pas trouvées). Un abonné dont la
  réponse de Stripe n'est pas encore arrivée au premier affichage de l'accueil n'a pas « à l'oreille » ni le combo ce
  jour-là (trois quêtes faisables quand même). Les quêtes déjà tirées aujourd'hui restent jusqu'à minuit. Pro
  éteint ou abonné : rien ne change. Aucun texte, aucune couleur, rien du MIDI ni de l'écran (les quêtes gardent leur
  place). Tests : `tests/quetes-faisables.spec.js` (8, dont un tirage sur 60 jours avec `page.clock.setFixedTime`) ; sur le
  code d'`origin/main`, les 3 premiers échouent (le défaut). **Suite complète : 1042 sur 1043** (`DJ_PORT=8932`, 4 morceaux,
  `captures/lot93/suite-N.txt`, hors Git) ; le seul échec, `comprendre.spec.js:261` (le rond qui compte 1, 2, 3, 4), est
  instable sur un PC chargé (le gardien faisait tourner ses tests en même temps) et repasse seul. Sur le code final (la quête
  du quiz ajoutée pendant la suite) : quêtes, quêtes faisables, lot 92 et quiz 45 sur 45 ; vini-sons, découpe, Mode Expert et
  ce test de Comprendre 46 sur 46. **Gardien : feu orange, aucun blocage** (sa remarque sur la quête du quiz corrigée, le
  prénom d'un tiers retiré de cette note).
- **Lot 92 « Trois choses en moins » : PUBLIÉ le 26 nov. 2026** (« Oui, publie » ; `9395078`, la fusion avec le lot 90
  `dcfd4bf`, puis cette note = `origin/main` ; suite complète après la fusion : **1035 sur 1035** (30 min,
  `captures/lot92/suite3.txt`) ; production vérifiée en 1366 × 768, 390 × 844 et `?lang=en`, statistiques refusées : Tutos
  avec 10 cadenas, la seule étiquette « Gratuit », le cadenas devant « Les 10 autres sont dans DJingood Pro » et « Pro » deux
  fois sur la page ; Ma table avec « Réglages avancés » replié et la note courte, puis, ouvert, le réglage et la note avec ses
  numéros ; accueil sans quêtes au premier jour, avec les quêtes après un niveau réussi ; aucune erreur, aucune statistique
  envoyée, rien d'oublié en anglais ; script `captures/lot92/production.js` de la copie). **Reste, par lui** : le point 46 de
  la checklist sur sa FLX4. **Fait au lot 93** (les quêtes le 26 nov., l'anglais le 29 nov. : voir les deux entrées « Lot 93 »
  plus haut) : les deux quêtes impossibles pour un Grand débutant à partir du
  2e jour (voir la fin de cette entrée) ; en anglais, « (d'origine) » et « (appris) » restent en français dans « Setting:
  channel N, number N (d'origine). » (le `{=r}` du motif « Réglage : canal… » de `js/anglais.js`, d'avant ce lot).
  Ci-dessous, l'entrée d'avant la publication.
  (26 nov. 2026 ; trois lignes de la liste « Ce que
  j'enlèverais ou cacherais » du diagnostic UX, qui ne sont dans aucun autre lot ou peuvent partir sans attendre la fin du
  test de l'accueil ; maquette validée : « Go, choix B »). Copie `Documents\coach-dj-lot92` (git worktree du clone de ce PC,
  comme aux lots 88 et 89), branche `lot-92-en-moins` depuis `origin/main` = `c761aa0`, sans suivi, puis fusion
  d'`origin/main` = `268d90d` (le lot 90, publié pendant ce lot : conflits seulement dans les blocs de fin de `styles.css` et
  de `js/anglais.js` et dans ce fichier, les deux côtés gardés). Ce qui change :
  - **Tutos : un seul signe par carte** (`renderTutos`, tutos.js) : un tuto de Pro n'a plus que le cadenas (`.tu-cadenas`) ;
    l'étiquette « Pro » n'est plus posée (10 cartes sur 11 portaient les deux). L'étiquette `.tu-etiq` ne reste que pour
    « Vu » et « Gratuit ». « Pro » n'est écrit qu'une fois, dans le bandeau du haut (`#proBandeau`) : le cadenas
    (`.tu-cadenas-legende`, `aria-hidden`, dans index.html) est posé devant `#proBandeauTxt` (« Les 10 autres sont dans
    DJingood Pro. »), qui est devenu un `span` dans le `small`. Un abonné ou Pro éteint : ni cadenas ni étiquette « Pro ».
  - **Ma table : « Réglages avancés », replié** (`renderTable`, table.js ; pas le dessin `tableSvg`) : pour une commande
    réglée, la ligne « Réglage : canal N, numéro N (d'origine) » (`.tmap`) et « Réapprendre cette commande » (`#tLearn`)
    sont dans `<details class="tavance" id="tAvance">`, replié ; `tableAvance` garde son état pendant la visite (le panneau
    est refait à chaque mouvement de la table, et quand on choisit une autre commande) ; **il est relu sur le repli lui-même
    (`tableAvanceLu`) juste avant de refaire le panneau ou d'écrire la note** : l'événement « toggle » arrive un instant
    après le clic, trop tard si la table parle tout de suite (défaut vu par la suite complète, corrigé). Une commande pas encore réglée (le
    filtre A d'une FLX4, sans réglage d'origine) garde « Pas encore réglée… » et « Apprendre cette commande » en vue, sans
    la ligne « Bouge-la sur ta table pour la voir réagir » (elle ne pouvait pas encore réagir). La note d'une commande que
    le site n'utilise pas (`tableInconnue`) : « Commande reçue, mais le site ne s'en sert pas encore. », avec le canal et
    le numéro seulement quand le repli est ouvert. Un apprentissage commencé avec `#tLearn` et réussi (le réglage est un
    objet neuf, même pour la même commande : `tableApprend` garde l'ancien) écrit « C'est appris : le site reconnaît
    maintenant cette commande. » (`TABLE_APPRIS`) dans `#tNote` ; le message reste tant que c'est cette commande qui bouge
    (`tableAppris` : un potard qu'on vient d'apprendre tourne encore, gardien), et part dès qu'une autre bouge ;
    `tableApprend` est oublié en changeant de commande, avec « Revenir aux réglages d'origine », « Régler ma table pas à
    pas » et « Vérifier ma table » (pas en quittant la page : si la commande est apprise ailleurs entre-temps, « C'est
    appris » s'affiche au retour, ce qui reste vrai). Rien ne change dans le MIDI (midi.js pas
    touché) ni dans `DEFAULT_MAP` ; le bouton « Revenir aux réglages d'origine » reste en bas de la page.
  - **Accueil : les quêtes du jour attendent le premier niveau réussi** (choix B de l'utilisateur ; le choix A était « à
    partir du 2e jour ») : `qtMontre()` (quetes.js) = un niveau à 2 étoiles ou plus dans n'importe quel chapitre (le Mode
    Expert range ses étoiles dans le même chapitre) ; `renderHome` cache `#homeQuetes` **mais tire les quêtes comme avant
    (`renderQuetes`, même cachées)** : le premier jour, à 0 étoile, aucune quête qu'un débutant ne pourrait pas faire
    (gardien : tirées seulement à la fin de la première partie, elles pouvaient donner « Réussis un niveau à l'oreille »,
    dans Pro, ou « Joue 2 niveaux en Mode Expert », caché avant la fin du chapitre 1) ; `homeVini` ne parle pas d'un coffre
    caché ; `questLigne` (carte de fin) se tait. Les compteurs du jour avancent quand même : à la
    première réussite, les quêtes arrivent peut-être déjà entamées, coffre compris (Vini le dit). Rectifié dans le
    diagnostic : la quête du quiz était déjà réservée, depuis le lot 30, à qui a au moins une étoile (`QT_JOUE`). C'est un
    point du lot F, avancé seul ; la page d'accueil du test (`#vitrine`) et le premier écran de Vini ne changent pas.
  - Anglais : bloc « Lot 92 » de `js/anglais.js` (« Réglages avancés », la note courte, « C'est appris »). Couleurs :
    seulement les jetons de `:root` (bloc « Lot 92 » à la fin de `styles.css`, tailles et arrondis déjà existants).
  - Tests : `tests/en-moins.spec.js` (12) ; mis à jour : tutos (étiquettes), pro (abonné : pas d'étiquette « Pro »), table
    (`avances(page)` ouvre le repli avant `#tLearn`, la note avec ses numéros, « C'est appris »), quetes (un débutant : quêtes
    cachées mais tirées dès l'accueil ; `coach-quetes` abîmé : avec un niveau réussi), vini-sons (coffre : avec un niveau réussi).
    Point 46 de `tests/CHECKLIST-FLX4.md`. Maquette, captures et scripts : `captures/lot92/` (hors Git ; `planche.png`,
    `captures.js`, `maquette.js`, `planche.js`, `test-accueil.js`).
  - Vérifié : tests des fichiers touchés, 142 puis 165 sur 165 ; première suite complète 1014 sur 1016 (`captures/lot92/suite.txt`) :
    le défaut du repli (corrigé, voir plus haut) et `vini-sons` « fin de partie » (dépend du moment de l'appui sur espace,
    machine chargée ; repassé ensuite) ; **suite complète finale : 1017 sur 1017** (`DJ_PORT=8851`, 27 min,
    `captures/lot92/suite2.txt` ; un premier essai, coupé au 405e test par un redémarrage de la session, n'avait aucun échec).
    Contraste (`tests/captures.js --vite`, sur `origin/main` puis sur la copie, l'un après l'autre) : seules les étoiles
    estompées, voulues ; écrans identiques image par image sauf Ma table (voulu), le niveau (les titres de la vraie musique,
    tirés au hasard) et les combos (la fenêtre Pro, identique à l'œil) ; l'arrêt du script sur « 12-avis » en téléphone (le
    bouton « Mon avis » n'est pas visible à 390 px) existait déjà au lot 89. Test moitié / moitié : `?accueil=vini` et
    `?accueil=page`, 1366 × 768 et 390 × 844, identiques à l'image près avant / après (`captures/lot92/test-accueil.js` ; au
    premier passage, 46 pixels du bord d'un faisceau de lumière différaient en téléphone, identiques au second). Gardien :
    un sous-agent avec les consignes de `.claude/agents/gardien.md` (l'agent n'est pas chargé dans une session ouverte hors du
    dépôt ; il n'a pas lancé la suite lui-même, une autre tournait sur ce PC) : feu rouge pour deux défauts réels, corrigés
    (le tirage des quêtes, « C'est appris » effacé par un potard qui tourne encore) ; contrôles propres : aucune couleur en
    dur, noms nouveaux uniques, aucune clé `coach-` nouvelle, `DEFAULT_MAP` et midi.js intacts, `tableSvg` identique,
    anglais complet, rien de `captures/` ni de MP3, aucun `test.fail`.
  - **Signalé par le gardien, corrigé au lot 93** (hors du lot, déjà en ligne) : à partir du 2e jour, le tirage des quêtes peut
    donner à un Grand débutant « Réussis un niveau à l'oreille » (l'entraînement à l'oreille est dans Pro) ou « Joue 2 niveaux
    en Mode Expert » (caché avant la fin du chapitre 1, lot 89) : leur `dispo` (quetes.js) ne regarde ni `proBloque()` ni
    `optionsOuvertes()`. Fait au lot 93 « Des quêtes faisables ».
- **Lot 90 « L'en-tête respire » : PUBLIÉ le 26 nov. 2026** (« Publie » ; `c5abc2f`, puis cette note = `origin/main` ;
  production vérifiée en 1366 × 768, 390 × 844 et `?lang=en`, statistiques refusées : 10 boutons dans l'en-tête sans compte (avec
  Tutos), « ⋯ » ouvre le menu (son, FR | EN, « Mon avis », et « Revoir le guide » sur Apprendre), barre des onglets fixe en bas
  sur téléphone, « Jouer » 11 px au-dessus, « Sign in » et le menu en anglais, aucune erreur, aucune statistique envoyée, rien
  d'oublié en anglais, aucun défilement de côté ; script `captures/lot90/production.js` de la copie). **Reste, par lui** :
  essayer sur son vrai téléphone (jamais vu sur un appareil : la barre des onglets en bas, au-dessus de la barre du navigateur,
  et le menu « ⋯ ») ; choisir la suite du diagnostic. Ci-dessous, l'entrée d'avant la publication.
  (26 nov. 2026 ; lot D du diagnostic UX, constat F4, demandé dans une session à part ; maquette
  posée sur le vrai site, validée : « Go ») : copie `Documents\coach-dj-lot90` (git worktree du clone de ce PC, comme aux lots 88
  et 89), branche `lot-90-entete` depuis `origin/main` = `273320c` ; **le lot 89, publié pendant ce temps, y est fusionné**
  (`origin/main` = `c761aa0` ; conflits seulement aux blocs de fin de `styles.css` et `js/anglais.js`, les deux gardés, 89 puis
  90). Ce qui change :
  - **L'en-tête sur ordinateur** : connecté, 9 éléments au lieu de 14 (le logo, les 5 onglets, la pastille série / étoiles,
    l'état de la table, le bouton du prénom) ; pas connecté, 10 au lieu de 13 (« ⋯ » et « Se connecter », qui reste violet plein :
    sa demande du lot 54) ; sans Firebase, 9. Le haut-parleur (`#sonsBtn`, `.volbox`), FR | EN, « Mon avis » et « ? » quittent
    l'en-tête pour **un menu** (`#menuPanneau`, `js/entete.js`, chargé juste après `compte.js`). Connecté, le bouton du prénom
    l'ouvre (petite flèche, `aria-expanded`, `aria-controls`), avec « Mon compte » en tête (`#menuCompte` : l'initiale, le prénom,
    « Mon compte » → `openCompte`) ; sinon « ⋯ » (`#menuBtn`). Une progression en attente d'un choix (`cptAttente`) : le bouton du
    prénom ouvre tout de suite la fenêtre du compte, « ⋯ » garde le menu (`cptMenu()`, compte.js). Dans le menu : la partie « Son »
    du lot 60 telle quelle (`#volPanneau` est cette partie : `#volMuet`, `#volCurseur`, `#volBips`), « Langue » et `#langBtn`
    (FR | EN ; « English » en toutes lettres pour un navigateur pas en français, comme aux Premiers pas : le menu a la place),
    « Mon avis » (`#avisBtn`), « Revoir le guide » (`#guideBtn`, sur Apprendre seulement et pas sur téléphone, comme avant).
    Mêmes identifiants, mêmes fonctions : seule l'entrée bouge (le clic sur FR ou EN gardé, `?lang=en` le temps de la visite).
    Le menu s'ouvre sous son bouton (`--menu-haut`, posé à l'ouverture : juste sous le bouton même quand les onglets passent sur
    leur seconde ligne, de 761 à 1269 px) et le premier choix prend la main ; Échap (écouteur en capture,
    `stopImmediatePropagation` : pas aussi la carte de fin), un clic ailleurs ou Tab qui en sort le ferment ; « Mon compte »,
    « Mon avis » et le guide le referment et rendent la main à son bouton avant d'ouvrir leur fenêtre (écouteur en capture sur le
    menu, avant `openAvis`), et la fenêtre fermée y revient. `z-index` 29 : sous toutes les fenêtres (30 et plus), au-dessus de la
    barre des onglets du téléphone (25). **Son coupé** (`volSite` = 0) : un petit haut-parleur barré (`.menumuet`) sur le bouton qui
    ouvre le menu, et « ⋯ » s'appelle « Son coupé, langue, mon avis » (le dessin n'est pas lu avec le prénom). `renderSons`
    (sons.js) ne rend plus que la partie « Son » et appelle `menuRend` ; `volPanneau()` est retirée.
  - **Téléphone (760 px et moins)** : les onglets passent dans une barre fixe en bas de l'écran (62-63 px ; icône au-dessus du
    nom, l'onglet en cours en lavande sur `--brand-soft`, marges `env(safe-area-inset-*)`). En haut : le logo, la pastille, « ⋯ »
    et le compte (« Se connecter » écrit en entier dès 360 px, en icône en dessous ; connecté, l'initiale). La page garde 80 px en
    bas ; la barre « Jouer » d'un niveau (`.actionbar`, collante) se pose 74 px au-dessus du bas, au-dessus des onglets, et reprend
    sa place pendant la partie. **La barre des onglets se cache** pendant une partie (`.stage.joue`), sur la carte de fin
    (`#result`), pendant la démo d'un chapitre (`#apercu`), dès qu'une fenêtre `role="dialog"` est ouverte (compte, guide, avis,
    quiz, Pro, série, Premiers pas, Comprendre…) et sur la page d'accueil du test (`#vitrine`) : `body:has(…)`, avec
    `html.pp-open` / `html.vitrine-open` pour les navigateurs sans `:has()`. Pastille un peu resserrée et boîte vide du nom du logo
    retirée : le compte reste sur la ligne du logo de 320 à 414 px, même avec une série de 120 jours et 150 étoiles.
  - Grand écran (lot 75) : rien ne change. La coupure à deux lignes reste sous 1270 px (`captures/lot90/mesure.js` : une ligne
    tiendrait dès 1180 px, mais trop juste quand la pastille a des nombres à trois chiffres). Plus d'air entre les onglets
    (14 px de côté au-dessus de 1100 px, 6 px entre eux au-dessus de 1300 px).
  - Retiré de `styles.css` : les règles devenues mortes du haut-parleur (`.sonsbtn`, `.volbox`, `.volpan`), de « Mon avis » et
    du guide dans l'en-tête (`.avbtn`, `.avtxt`, `.guidebtn`), et le bouton FR | EN resserré de l'en-tête (lot 84). Anglais :
    bloc « Lot 90 » de `js/anglais.js` (les anciennes traductions « Son : … » ne servent plus). Couleurs : seulement les jetons
    de `:root` (bloc « Lot 90 » à la fin de `styles.css`). Ni MIDI ni `DEFAULT_MAP` ; le premier écran de Vini et `#vitrine` pas
    touchés (un commentaire de `js/premiers.js` parle encore du « haut-parleur de l'en-tête » : laissé pour ne pas toucher au
    fichier du premier écran pendant le test).
  - Tests : `tests/entete.spec.js` (18) ; `tests/outils.js` : `ouvrirMenu(page)` et `menuAvis(page)` ; `tests/faux-firebase.js` :
    `ouvrirCompte` et `rouvrirCompte` passent par le menu une fois connecté (`compteDepuisEntete`) ; mis à jour : volume, avis,
    vini-sons, anglais (FR | EN dans le menu, « English » en entier), parcours, compte, stats, autre-table, vitrine, site (ordre
    des fichiers : `entete` après `compte`) ; `tests/captures.js` (« 12-avis » ouvre d'abord le menu). Points 20 et 36 de la
    checklist FLX4 réécrits (le son est dans le menu ; pas de point nouveau : rien du MIDI ni du son ne change).
  - Vérifié : **suite complète 1023 sur 1023** (`DJ_PORT=8906`, 22,9 min, `captures/lot90/suite.txt` ; les 1005 du lot 89 et
    les 18 nouveaux) ; contraste (`tests/captures.js --vite`) : seules les étoiles estompées, voulues, et le script va maintenant au
    bout (« 12-avis » passe par le menu, aussi sur téléphone, où il s'arrêtait) ; premier écran de Vini : identique au pixel près
    sur ordinateur, identique à l'œil sur téléphone (`captures/lot90/vini.js` : 44 pixels du bord du bouton FR | EN diffèrent
    d'1 à 3 niveaux sur 255 ; la feuille de style du lot posée sur la version en ligne ne change aucun pixel, et la nouvelle
    version donne elle-même deux empreintes différentes d'une fois à l'autre : un bruit de rendu) ;
    de 320 à 414 px (`captures/lot90/telephones.js`, connecté ou pas, français et anglais, avec Tutos et de grands nombres) : aucun défilement de côté, compte sur la ligne du logo, aucun nom d'onglet coupé ; captures avant /
    après en 1366 × 768, 1920 × 1080, 1180 × 760, 390 × 844, 360 et 320 px : `captures/lot90/` (hors Git ; `captures.js`, l'avant
    servi depuis un `git archive origin/main` du brouillon de la session ; `planche.js` → `planche.png` ; `maquette/` : la
    maquette validée). Contrôles du gardien faits par la session (l'agent n'était pas chargé : session ouverte hors du dépôt) :
    aucune couleur en dur ajoutée, les 6 noms nouveaux uniques (`menuOuvreur`, `menuOuvert`, `menuRend`, `menuOuvre`,
    `menuBascule`, `cptMenu`), rien n'est appelé au chargement avant d'exister (`typeof menuRend` dans `cptEtat` et
    `renderSons`), le prénom écrit avec `textContent`, aucune clé `coach-` nouvelle, `DEFAULT_MAP` intact, rien de `captures/` ni
    de MP3, aucun `test.fail`. Accord : « Publie » (après la planche avant / après).
- **Lot 89 « Le niveau en une consigne » : PUBLIÉ le 26 nov. 2026** (« Oui, publie » ; `3d4a74d`, puis cette note =
  `origin/main` ; production vérifiée en 1366 × 768, 390 × 844 et `?lang=en`, statistiques refusées : plus de phrase sous le
  titre, pastilles B bleue et A orange dans les étapes, « espace » sur l'étape « Lance B », « Comment faire ? » en une ligne,
  titres des morceaux sous la table, ⚙ caché pour un Grand débutant et ouvert en Apprenti DJ (« Morceaux », « Mode Expert »),
  barre du téléphone sur une ligne, aucune erreur, aucune statistique envoyée, rien d'oublié en anglais ; script
  `captures/lot89/production.js` de la copie). **Reste, par lui** : le point 45 de la checklist sur sa FLX4 ; s'il le veut,
  retirer les mots du DJ de « Comment faire ? » (gardés dessous, voir plus bas). Ci-dessous, l'entrée d'avant la publication.
  (26 nov. 2026 ; le lot C du diagnostic UX, demandé dans une session à part) : copie
  `Documents\coach-dj-lot89` (git worktree du clone de ce PC, comme au lot 88 : `core.autocrlf=false` par worktree,
  `node_modules` relié par jonction), branche `lot-89-niveau-consigne` depuis `origin/main` = `273320c`, sans suivi. Ce qui
  change sur l'écran d'un niveau :
  - **La carte** : la phrase sous le titre (`#lgoal`) n'est plus affichée là où « Pendant le niveau » donne les gestes
    (`$('lgoal').hidden = planSteps(l).length > 0 && !l.cal`, niveaux.js) : cachée aux chapitres 1 à 4 et 6, gardée au calage
    (chapitre 5 : pas d'étape, ou seulement le swap) et au set (chapitre 7, la feuille de route). `goal` reste dans les niveaux
    (son seul autre usage : `lexOf`, les mots du DJ ; ni l'accueil ni Mode Expert ne s'en servent). « Pendant le niveau » passe
    juste sous le titre ; chaque A ou B tout seul d'une étape devient une pastille orange (`--a`) ou bleue (`--b`), lettre en
    `--ink` (`etapePlatines`, midi.js : la phrase est traduite d'un bloc, puis découpée, les morceaux écrits avec `trBrut` pour
    ne pas repasser par le dictionnaire ; **pas de « regard en arrière » dans l'expression : un vieil iPhone refuserait tout le
    fichier**). `planEtapes(l)` rend `{ t, lab }`, `planSteps` garde les phrases ; le texte d'une étape est dans `.etp-t`.
  - **La touche du clavier** remplace la ligne « Clavier : espace = lancer B, E = écho. » : sans table (`planSansTable` : pas de
    table prête, ou « Je joue à la souris »), l'étape « Lance B » porte `espace` (si B ne part pas tout seul) et « Allume l'écho »
    porte `E` (`<kbd>` dans `.etp-touche`, « Clavier : » pour le lecteur d'écran) ; rien sur un écran tactile ou de moins de 761 px.
  - **« Comment faire ? »**, sous les étapes, tient en une ligne (`p.how-ligne`) : la phrase (`#lhow`, un `span`) puis « Revoir la
    fiche : le bouton PLAY · les faders » (un lien lavande par fiche, le nom seul, `aria-label` « Revoir la fiche : … »). Les mots
    du DJ (`#llex`) restent dessous quand le niveau en emploie (choix : protégés par les tests, voulus au lot 86 pour
    « Quantize »). Les titres de la vraie musique (`#lcredit`, `creditVrai`) sont une ligne discrète sous la table
    (`p.credit-ligne`, dernier enfant de `.stage`), là aussi pendant la partie, cachée si la vraie musique n'a pas pu se charger.
  - **Le bouton ⚙ « Options »** (`#optsBtn` ; expert.js : `optionsOuvertes`, `optionsRend`, `optsMenu`) : `.opts` devient
    `#optsPanel`, caché, avec « Morceaux » et « Mode Expert » comme avant. Ordinateur : « Jouer » sur toute la largeur, puis
    « Regarde d'abord » et ⚙ côte à côte, le menu s'ouvre dessous ; téléphone : la barre collée en bas tient sur une ligne,
    ⚙ à gauche, le menu s'ouvre au-dessus. Échap, un clic ailleurs ou une partie le referment ; caché pendant la partie et quand
    il n'a rien à montrer (chapitres 2, 3, 5 à 7, entraînement : `pracSelect` rappelle `optionsRend`). **Grand débutant, ou pas
    encore de parcours : caché tant que le chapitre 1 n'est pas fini** (`niveauEnCours(1) < 0`) ; Apprenti DJ et DJ confirmé
    l'ont tout de suite (`parcoursAvance`). `expertOn()` demande aussi `optionsOuvertes()` : un débutant qui l'avait allumé ne
    pourrait plus l'éteindre (il revient, visible, après le chapitre 1). Mode Expert allumé : `#modeTag` « Mode Expert » sous le
    titre. `finish` rappelle `optionsRend` (le chapitre 1 vient peut-être d'être fini).
  - Anglais : bloc « Lot 89 » de `js/anglais.js`. Couleurs : seulement les jetons de `:root` (bloc « Lot 89 » à la fin de
    `styles.css`). Ni MIDI ni `DEFAULT_MAP` ; le premier écran de Vini et `#vitrine` pas touchés.
  - Tests : `tests/consigne.spec.js` (17) ; `tests/outils.js` : `options(page)` (ouvre ⚙) et `APPRENTI` (les tests qui se
    servent de ⚙ ouvrent le site en Apprenti DJ : le parcours deviné des tests est Grand débutant) ; mis à jour : expert,
    rangement, vrais, fiches, niveau-dabord, decoupe. Captures avant / après en 1366 × 768 et 390 × 844 : `captures/lot89/`
    (hors Git ; `planche.png`, scripts `avant-apres.js` et `planche.js`, l'avant servi depuis un `git archive origin/main` pris
    dans le brouillon de la session ; `explore.js`, `explore2.js`, `inventaire.js` : les états essayés). Point 45 de la checklist
    FLX4.
  - Vérifié : suite de référence 988 sur 988 (lot 88) ; **suite complète du lot : 1005 sur 1005** (`DJ_PORT=8805`, 25,5 min,
    `captures/lot89/suite.txt`) ; un seul test à adapter (`clarte`, téléphone : la scène du niveau 1 tient maintenant dans
    l'écran, le test fait défiler celle du niveau 7). Contraste (`tests/captures.js --vite`) : seules les étoiles estompées,
    voulues ; premier écran de Vini identique à l'image près (empreintes de `01-accueil-nouveau`, ordinateur et téléphone, avant
    et après) ; `02-accueil-parcours` ne diffère que par l'heure (« Encore debout ? » avant 5 h). Contrôles du gardien faits par
    la session (l'agent n'était pas chargé : session ouverte hors du dépôt) : aucune couleur en dur ajoutée, les 7 noms nouveaux
    uniques, aucune clé `coach-` nouvelle, `DEFAULT_MAP` intact, rien de `captures/` ni de MP3, aucun `test.fail`.
  Accord : « Oui, publie » (après la planche avant / après).
- **Lot 88 « Couleurs et mots » : PUBLIÉ le 26 nov. 2026** (« publie quand les tests sont verts » ; `7dc2985`, puis cette
  note = `origin/main` ; production vérifiée en 1366 × 768, 390 × 844 et `?lang=en`, statistiques refusées : série et étoiles
  dans l'en-tête, plus de `#lvl`, « Jouer » et le bouton de l'accueil violets, « FILTRE » sur les dessins, « Voir tout mon
  parcours », aucune erreur, aucune statistique envoyée ; script `captures/lot88/production.js` de la copie). **Reste, par
  lui** : le point 44 de la checklist sur sa FLX4 ; après la fin du test de l'accueil, la platine B bleue du premier écran ;
  choisir les lots suivants du diagnostic (C à H). Ci-dessous, l'entrée d'avant la publication.
  (26 nov. 2026, nuit ; « Lance A et B ») : les lots A et B du diagnostic UX du 26 nov.
  (page privée https://claude.ai/artifact/LveAZbHNMmyjsEGKsqndhJ : 7 constats, 14 choses à enlever, lots A à H ; les autres
  lots attendent son choix ; **E « Jouer en moins d'une minute » = retirer le test du kick et le guide de 4 écrans, compte
  après la première réussite, à faire en test moitié / moitié APRÈS la fin du test de l'accueil**). Copie
  `Documents\coach-dj-lot88` : git worktree du clone `Documents\GitHub\coach-bass-swap` **de ce PC** (en retard de 277 commits,
  sa branche `renommage-djingood` pas touchée ; ni copies de lots ni `Documents\MARKETING` sur ce PC), `core.autocrlf=false`
  posé par worktree, `node_modules` relié par jonction ; branche `lot-88-couleurs-mots` depuis `origin/main` = `9a98356`, sans
  suivi. Ce qui change :
  - **A « Une couleur, un rôle »** (`styles.css`, remplacements sur place + bloc « Lot 88 » à la fin) : le bouton principal est
    violet partout (`.start` « Jouer », `.rbtn.go` / `.onb-nav .go` / `.cta`, `.rcard .rrow .rbtn.go`, Comprendre `.cp .pp-go`
    et `.cp-vgo`, `.pro-go` uni avec relief, `#startBtn.pro` / `.rpro-go` / `#homeCta.pro` unis, `.pro-essai`) ; l'orange et le
    bleu ne servent plus qu'aux platines : défi du jour (`.tr-defi`) violet, barres en dégradé violet → lavande (`.xpbar i`,
    `.pgbar i`, `.map .prog`, `.chapters .cbar i`, `.pp-frise::before`), `.pro-accent` et `.pro-ic-b` en lavande, centre du
    vinyle de Pro violet, une vignette sur deux (`.pro-vg`, `.tu-vg`) en bleu-gris `--hi` ; **un seul bouton violet plein par
    écran** : étiquettes « Pro » (`.pro-tag`, `.tu-pro`, `.card .soon.pro`, `.pro-badge`, `.etat-pro .etq`) en lavande sur
    `--brand-soft` (7,6 de contraste), pastilles réussies (`#map .etat-reussi .dot`, `.nivcarte.reussi .num`, `.home-pas .fait`)
    en lavande, puces de « Pendant le niveau » en contour lavande, « Préparer › » de Ma musique (`.mm-violet.mm-petit`) en
    contour, plein au survol ; « 122 → 122 » (`.mm-pourquoi em`) en `--muted` ; au plan et au compte des Premiers pas, les
    éclats du drop passent derrière la bulle de Vini (`#pp:has(.pp-fin) .pp-col{z-index:4}`). `--a-edge` et `--pro-teinte-b` ne
    servent plus (gardés dans `:root`). Texte blanc sur `--brand` : 4,8 de contraste.
  - **Laissé exprès** : « Se connecter » reste plein (sa demande du lot 54 : « pas assez visible ») ; **le premier écran de Vini
    et `#vitrine` ne sont pas touchés tant que le test moitié / moitié du lot 83 tourne** : après le test, passer en bleu la
    platine B de la scène des Premiers pas (`.ps-b`, `.ps-pad-b`, `.ps-vu-v` dans `styles.css`, aujourd'hui `--brand`) et la
    note orange `.ps-n2` ; les éclats (`ppFx.cols`) gardent l'orange (c'est la fête, pas un signal).
  - **B « Un mot pour une chose »** : la pastille de l'en-tête montre la série de jours (flamme, `#hudSerie` / `#serieTot`,
    classe `.hud-serie` : **jamais `.serie`, déjà prise par l'écran plein écran de la série, qui couvrait alors toute la page et
    bloquait les clics**) et les étoiles gagnées (`#starTot` = le nombre seul), plus « Niv. N » ni « N/150 » ;
    `hudChiffres()` (niveaux.js) rend XP, niveau de joueur, étoiles gagnées et possibles pour l'en-tête et pour « Mon compte »
    (`cptRendProgres` ne relit plus la pastille) ; `hudSerie()` est rappelée par `renderHud`, `renderGoal` et `goalAdd` ; textes
    cachés « Série : » / « Étoiles : » (`.sr`) pour les lecteurs d'écran. Le potard du filtre s'appelle « FILTRE » sur les dessins
    (fiches `ONB_KNOBS`, Ma table) et « le filtre de A » dans les phrases (consignes ch. 1 niv. 5 et ch. 4 niv. 1, bilan du
    niveau, `LEARN_TXT` / `CTRL_LABEL`, « Voir mon geste » `SHORT`, quiz `b2b` et `c2a`) ; « CFX » reste là où l'on parle du
    matériel : titre de la fiche « Le filtre CFX », Ma table « Le filtre (CFX sur la FLX4) », quiz `b4a` (« Sur la FLX4, quel
    potard sert de filtre ? »), Vérifier et Régler ma table. Plan des Premiers pas sans table sur ordinateur : « Aujourd'hui · à
    la souris » (icône souris, sans « avec ta table »). Accueil : « Voir tout mon parcours » sans « · étape N sur 9 ». Anglais :
    bloc « Lot 88 » à la fin de `js/anglais.js`.
  - Tests mis à jour : `#starTot` sans « /150 » (combos, comprendre, hotcues, site), total lu par `hudChiffres().tot` (set),
    `#pathSum` (clarte), « Tourne le filtre de A… » et « Filtre de A » (midi). Captures avant / après en 1366 × 768 et 390 × 844 :
    `captures/lot88/` (hors Git ; `planche.png`, scripts `avant-apres.js` et `planche.js`, l'avant servi depuis une copie
    d'`origin/main` prise dans le brouillon de la session). Point 44 de la checklist FLX4 (le lot touche des textes de
    `midi.js`, `niveaux.js` et `piste.js`, rien du MIDI ni du son). Suite de référence sur `origin/main` avant le lot : 988 sur
    988 ; **suite complète du lot : 988 sur 988** (`DJ_PORT=8804`, 29,6 min, `captures/lot88/suite.txt`) ; contraste
    (`tests/captures.js --vite`) : seules les étoiles estompées, voulues ; premier écran de Vini identique à l'image près.
    Contrôles du gardien faits par la session (l'agent `gardien` n'était pas chargé : session ouverte hors du dépôt) : aucune
    couleur en dur ajoutée, `hudChiffres` / `hudSerie` uniques, aucune clé `coach-` nouvelle, `DEFAULT_MAP` intact, rien de
    `captures/` ni de MP3. Accord : « publie quand les tests sont verts ».
- **Lot 87 « Les Inpulse d'aujourd'hui » : PUBLIÉ le 25 nov. 2026** (« Oui, publie » ; `18a4476`, puis cette note =
  `origin/main` ; production vérifiée en 1366 × 768, français et `?lang=en`, statistiques refusées : une fausse 300 MK2 est
  reconnue aux Premiers pas, une fausse 200 MK2 dans « Ma table », aucune erreur ; script `captures/lot87/production.js` de la
  copie). **Reste, par lui** : envoyer le mail à Hercules (`Documents\MARKETING\12-mail-hercules.md`) ; si une Inpulse MK2 ou
  MK3 arrive, « Vérifier ma table pas à pas ». Ci-dessous, l'entrée telle qu'elle était avant la publication.
  (25 nov. 2026, « Oui, lance le lot ») : copie `Documents\coach-dj-lot87`, branche
  `lot-87-inpulse` depuis `origin/main` = `61f6d83` ; serveur `coach-dj-lot87` (port 8822), tests `DJ_PORT=8823`. Né de la
  préparation d'un mail à Hercules (`Documents\MARKETING\12-mail-hercules.md`) : le site ne reconnaissait que les anciennes
  Inpulse, alors qu'Hercules vend l'Inpulse 200 MK3 (mars 2026) et la 300 MK2. Ce qui change :
  - `js/tables.js` : deux fiches, `inpulse200mk2` et `inpulse300mk2`, avec exactement les numéros de la 200 et de la 300
    (motifs `/Inpulse\s*200\s*MK\s*(?:2|II)(?!\w)/i` et le même pour 300 ; les fiches d'avant gardent `(?!\s*MK)`, donc une
    MK3 n'est toujours pas reconnue). Sources écrites, dans le commentaire de la fiche : DJ_Phatso, auteur des fiches Mixxx des
    Inpulse « for Hercules Technical Support » : fiche 200 MK2 = celle de la 200 avec LOOP et VINYL déplacés (forum Mixxx,
    1er sept. 2023, https://mixxx.discourse.group/t/hercules-djcontrol-inpulse-200mk2/27961) ; fiche de la 300 essayée sur la
    300 et la 300 MK2 (https://github.com/mixxxdj/mixxx/pull/14057, 5 févr. 2025). La 300 MK2 donne peut-être à son port le nom
    de la 300 (d'après une proposition openDJ non fusionnée) : elle serait alors reconnue comme une 300, mêmes numéros.
    La 200 MK3 a un MID que la 200 n'a pas (page DJUCED de la MK3) et aucune source ne donne ses numéros : réglage pas à pas.
  - La liste des Premiers pas les montre « reconnue toute seule » (elle se construit depuis `MODELES`, rien à toucher).
  - `presentation.html` (« Et si j'ai une autre table ? ») et sa clé dans `js/anglais.js` : « Hercules Inpulse 200, 300 et 500
    (et les 200 et 300 MK2) et Starlight » ; les deux noms et leurs noms de port ajoutés aux `enPareil` des tables.
  - `tests/tables.spec.js` : noms de port (MK2, MKII, « 2- », MK3 et MKIII refusées), 300 MK2 branchée (MID, PLAY, aucun
    bandeau), mêmes numéros que la première version, liste des Hercules des Premiers pas.
  - Captures avant / après en 1366 × 768 : `captures/lot87/planche.png` (script `captures/lot87/captures.js`, qui sert aussi une
    copie de la version en ligne prise dans le brouillon de la session).
  **Aucune Inpulse essayée en vrai** (comme toutes les fiches) : le mail à Hercules demande le prêt de la 200 MK3 et de la 300 MK2.
  Commit `5aacbf5` ; suite complète 988 sur 988 (`captures/lot87/suite-*.txt`). **Gardien : feu orange, aucun blocage** (988 sur
  988 chez lui ; il a téléchargé la fiche Mixxx de la 200 MK2 et l'a comparée à celle de la 200 : les 36 différences ne touchent
  que LOOP, VINYL, molettes, pads d'effets, SYNC et la liste, les 19 numéros du site sont ceux de Mixxx ; 33 noms voisins
  essayés). Ses remarques corrigées : le nom de port « DJControl Inpulse 200mk2 » (celui de la fiche Mixxx) ajouté aux tests,
  `README.md` cite les deux MK2. À savoir : après publication, les MK2 apparaissent sous leur nom dans Umami / PostHog au lieu
  de « autre table ». **Attend : son accord pour publier.**
- **Lot 83 « La page d'accueil » (22 nov. 2026, soir ; « go » après la maquette)** : copie `Documents\coach-dj-lot83`, branche
  `lot-83-page-accueil` depuis `origin/main` = `63b7f90` ; serveur local `DJ_PORT=8806 node tests/serveur.js`, tests
  `DJ_PORT=8807`. Demande : « une page d'onboarding classique comme sur tous les SaaS, pour voir si c'est mieux au niveau de la
  conversion » (les 3 : table et partie, essai Pro, téléphone → ordinateur). Analyse : `Documents\MARKETING\09-landing\09-page-accueil.md` (Umami 30 jours : 705 visiteurs, 246 `premiers-pas-fin`) ; maquette validée : `captures/maquette-accueil/`
  du dossier principal (« excellente idée la vidéo dans le site » ; questions refaites à sa demande).
  - **Ce qui change** : `#vitrine` dans `index.html` (par-dessus tout, comme `#pp`) et `js/vitrine.js` (chargé juste avant
    `demarrage.js`). Un nouveau venu (`ppAOuvrir` sans `accueil` ni `parcours`) du groupe `page` voit la page au lieu du bonjour
    de Vini : titre, vidéo de sa partie sur la FLX4 (`img/vitrine/partie.mp4`, 13 s, 1 Mo, tirée de
    `marketing/video/rushes-ba/IMG_4886.MOV`, HDR ramené en SDR ; chargée seulement pour ce groupe ; immobile avec contrôles si
    moins d'animations), « C'est parti » (3 boutons : haut, bas, collé en bas sur téléphone) → `openPremiers('niveau')` : la
    première question directement, musique lancée par ce clic ; « J'ai déjà un compte » → `openCompte()` + `cptVa('entrer')`
    par-dessus (`html.vitrine-open #compte{z-index:45}`), caché si Firebase n'est pas réglé ; connecté → `vitrineConnecte`
    (appelé par `cptChange`) efface la page et ouvre les questions si le compte est vide. Marques en texte (pas de logos),
    3 étapes (`img/vitrine/branche.jpg`, `img/apprendre.jpg`, `img/vitrine/etoiles.jpg`, et leurs versions `en/` dans
    `EN_IMAGES`, faites par `tests/images-vitrine.js [en]`), prix (`NIV_GRATUITS` dans `#vtNiv` ; **4,17 € / 49,99 € / 4,99 €
    écrits en dur : à changer avec les prix**), 6 questions, pied de page. Bloc « Lot 83 » à la fin de `styles.css` (tokens
    `--vt-voile`, `--vt-marque`, `--vt-ombre`) et de `js/anglais.js`.
  - **Test moitié / moitié** : `coach-vitrine` = `page` ou `vini`, tiré au sort une fois (`VITRINE_PART` = 0,5 ; stat1
    `test-accueil` avec `groupe`) ; `stat()` (stats.js) ajoute `accueil: <groupe>` à **tout** envoi Umami et PostHog d'un
    navigateur rangé ; `page-accueil-go` au clic. `?accueil=page|vini` force sans ranger ni compter. Les robots de test
    (`navigator.webdriver`) restent sur Vini sans rien écrire, sauf s'ils posent `coach-vitrine` : aucun ancien test touché.
    Lecture du test : section 6 de `STATISTIQUES.md` (~3 semaines pour 15 points d'écart, ~6 pour 10). `confidentialite.html`
    et `privacy.html` le disent. `presentation.html` n'est pas touchée (les pubs anglaises y mènent ; à décider après le test).
  - Tests : `tests/vitrine.spec.js` (16) ; `site.spec.js` (ordre des fichiers : `vitrine` avant `demarrage`). Suite complète :
    **949 sur 949** (`DJ_PORT=8807`, 4 morceaux, `captures/lot83/suite/`). Captures : `captures/lot83/voir.js` →
    `captures/lot83/images/`, planche `captures/lot83/planche.png` (`planche.py`).
  - **Gardien 1 : feu rouge** (`258d750`), corrigé : `coach-vitrine` partait dans le compte en ligne → ajoutée à `CPT_LOCAL`
    (compte.js, avec sa raison) et gardée par « Tout recommencer à zéro » (avis.js) ; un caractère nul dans ce fichier (chemin
    de l'analyse écrit par un heredoc de Git Bash) le faisait passer pour binaire → retiré. Ses remarques aussi : `proCompte`
    lisait `view` avant `demarrage.js` (défaut d'avant, rendu un peu plus probable : test `lien.spec.js:38` instable) →
    `typeof view` ; la traduction existante « Perfect, a pro transition! » n'est plus écrasée (image anglaise de l'étape 3
    refaite) ; les liens de `presentation.html` mènent à `index.html?accueil=vini` (pas deux pages d'accueil de suite, pas
    comptés) ; `STATISTIQUES.md` : `?accueil=page` dans une fenêtre privée ; `vitrine` dans l'ordre des fichiers, la liste des
    tests et celle des clés. Laissé exprès : pas de bouton FR / EN sur la page sous 420 px (les questions de Vini ont le leur).
  - **Habillage « moins IA » (23 nov. 2026)**. Son avis sur la page : « vraiment pas mal mais ça fait un petit peu trop IA
    classique » ; analyse et maquette v2 faites par la session du lot 84 (`captures/maquette-accueil-v2/` du dossier principal) ;
    « bien mieux comme ça vasy », puis « pour le prix je préfère la version d'avant ». **D'abord, `origin/main` = `37be1d6`
    (lots 84 « FR | EN » et 82 « chapitre 1 offert ») fusionné** (`6d2cf37` ; conflits stats / anglais / langue / présentation /
    styles / CLAUDE.md, les deux côtés gardés ; `#vtLang` devient un `span`, le lot 84 y pose deux boutons). Puis, dans
    `index.html` (`#vitrine` réécrit), `styles.css` (bloc « Lot 83 » réécrit, jetons `--vt-voile-g/-m/-0`, `--vt-pastille`,
    `--vt-trait`, `--vt-titre` ; `--vt-marque` et `--vt-ombre` retirés), `js/vitrine.js` (`vitrineHabille`) et `js/anglais.js` :
    1er écran = la vidéo d'un bord à l'autre (`100svh`, voile sombre pour lire le titre, seul dégradé), en-tête et titre posés
    dessus (« Apprends à mixer / sur ta table, / en jouant », Montserrat 900 en capitales, `.vt-ensemble` pour ne pas couper
    « à mixer ») ; Vini au casque en bas à droite (`#vtViniHeros`, `viniPose` bras `oreille`) ; plus de sous-titre ni de bande
    de marques ; « Comment ça marche » : une onde à deux platines dessinée par `vitrineHabille` (A orange en haut qui sort, B
    bleu en bas qui entre, tirage fixe), 3 repères de CUE blancs au-dessus des 3 captures, Vini qui danse sur l'onde
    (`#vtViniOnde`) ; **prix : les deux cartes d'avant, sans changement de dessin** (contenu : « Tout le chapitre 1 avec ta
    table » quand `NIV_GRATUITS` couvre le chapitre 1, « Les chapitres 2 à 7, jusqu'au vrai set ») ; questions en lignes
    séparées par un trait ; fin = la scène de Vini qui mixe de `presentation.html` (copiée, avec son `clipPath`) + « C'est
    parti », plus de slogan. Étiquettes de partie en petites capitales (`.vt-label`). Montserrat chargée seulement pour ceux qui
    voient la page (`link#vtPolice`). Les Vini décoratifs sont `aria-hidden`. Tests `vitrine.spec.js` adaptés (vidéo pleine
    largeur, plus de marques, Vini, onde, police, chapitre 1, anglais). Captures : `captures/lot83/v2.js` → `captures/lot83/v2/`
    (français, anglais, 1366 × 768, 1366 × 625, 375 × 812). Suite complète sur `72bab72` : **982 sur 982**.
  - **Gardien sur `72bab72` : feu rouge** (coupé une fois par la limite d'utilisation, repris). Corrigé ensuite : 1) la scène de
    Vini copiée en bas de la page avait le même masque `psDerriere` que le premier écran des Premiers pas (`js/premiers.js`) ;
    la page venant avant dans le document, le navigateur prenait sa copie cachée et les pieds de Vini passaient devant la
    table pour tous ceux qui voient l'écran de Vini → la copie s'appelle `vtDerriere` (règle `.vt-fin .pp-derriere
    .ps-vini-clip` dans le bloc « Lot 83 ») ; 2) moins d'animations demandées : les commandes de la vidéo étaient cachées sous
    le voile et le bloc du titre prenait les clics → plus de commandes du navigateur : la vidéo reste sur sa 1re image et un
    bouton « Voir la vidéo » / « Mettre en pause » (`#vtLecture`, `vitrineLecture`, texte qui suit les événements play /
    pause) la lance ; seuls les boutons de l'en-tête et du titre prennent les clics, Vini laisse passer. Aussi : `.vt-pill`
    peut passer sur deux lignes proprement (« I already have an account » à 360 px) ; `'Pioneer DJ'` retiré d'`enPareil`.
    3 tests ajoutés (masque unique, bouton de la vidéo, pas de bouton sans « moins d'animations ») ; `vitrine.spec.js` 19 sur
    19 ; captures `captures/lot83/gardien2.js` → `captures/lot83/v2/` (premier écran de Vini, moins d'animations, anglais 360).
    Suite complète sur `3b53c6f` : 985 sur 985. Entre-temps, **le lot 85 « Moins de texte » a été publié** (`origin/main` =
    `5b9f2c6`) : fusionné (`60cbfb4`, seul conflit CLAUDE.md, les deux entrées gardées ; la page d'accueil n'en hérite d'aucun
    texte). Suite complète sur `60cbfb4` : **986 sur 986** (`captures/lot83/suite-v4/`). **Second passage du gardien : feu
    orange, aucun blocage** (les deux corrections vérifiées à 9 tailles, vidéo lancée pour de vrai dans Chrome ; rien du lot 85
    perdu ; détail sans conséquence : sur une tablette en hauteur, 768 × 1024, le cadre de Vini touche la zone du titre sans
    cacher de lettre). Accord : « Oui, publie ». Entre-temps, le lot 86 avait été publié (`origin/main` = `7c9c7fc`) :
    fusionné (`7afa4bd`, seul conflit CLAUDE.md) ; suite complète **986 sur 986** (`captures/lot83/suite-v5/` ; le 4e morceau,
    coupé une nuit, relancé en entier). **PUBLIÉ le 24 nov. 2026** (`7afa4bd`, puis cette note = `origin/main` ; production
    vérifiée en 1366 × 768 : `?accueil=page` en français et en anglais sans phrase oubliée, onde, deux Vini, « Tout le
    chapitre 1 avec ta table », police chargée ; `?accueil=vini` : premier écran de Vini avec son seul masque `psDerriere`).
    **Reste, par lui** : suivre le test moitié / moitié (section 6 de `STATISTIQUES.md` : ~3 semaines pour 15 points d'écart).
- **Lot 86 « Comment faire, en court » : PUBLIÉ le 23 nov. 2026** (« Oui, publie » ; `fecac8c` = `origin/main`, puis cette
  note ; production vérifiée sur djingood.fr, français et anglais). Gardien : feu
  orange, aucun blocage, 967 sur 967, aucune consigne fausse ; ses deux phrases à compléter corrigées (ch. 5 niv. 5 : « règle
  son tempo » ; ch. 4 niv. 1 : le filtre « à fond au swap ») avec « une fois seul » au ch. 7 niv. 6 et « pull … down » au lieu
  de « drop » comme verbe en anglais (aussi dans deux phrases du ch. 1) ; tests liés 71 sur 71. Reste, par lui : points 27 à
  30, 32 et 34 de la checklist FLX4. Sa demande, après le lot 85 : « Oui,
  raccourcis-les » (les « Comment faire ? » des chapitres 2 à 7). Copie `Documents\coach-dj-lot86`, branche
  `lot-86-comment-faire` depuis `origin/main` = `5b9f2c6` (lot 85 publié) ; serveur `coach-dj-lot86` (port 8820), tests
  `DJ_PORT=8821`. Ce qui change : les 29 `how` des chapitres 3 à 7 en une phrase chacun (`js/niveaux.js` pour le chapitre 3,
  `js/combos.js`, `js/calage.js`, `js/hotcues.js`, `js/set.js` ; le chapitre 2 reprend ceux du chapitre 1, raccourcis au
  lot 85), en gardant ce qui sert à réussir (temps, pads, « Quantize éteint », 126 BPM au chapitre 7) ; la note de
  S'entraîner des abonnés plus courte (`js/entrainement.js`) ; anglais (bloc « Lot 86 » de `js/anglais.js`). Retiré exprès :
  « sans sortie casque, B est joué tout bas » (ch. 5 et 7), « réponds avec les trois boutons » (ch. 5), « Quantize est
  allumé » (le ch. 6 niv. 1 dit maintenant « rangé sur le temps par Quantize », pour que le lexique explique le mot).
- **Lot 85 « Moins de texte » : PUBLIÉ le 23 nov. 2026** (« ok publie le 85 quand c'est vert » ; second passage du gardien : feu
  orange, aucun blocage, 967 sur 967 ; l'orange ne tient qu'à la règle de l'essai FLX4, le lot ne changeant que des textes ;
  `245292a`, puis cette note = `origin/main` ; production vérifiée en 1366 × 768, français et anglais : 7 pastilles de l'accueil,
  cartes de S'entraîner en 3 mots, Tutos sans phrases, aucune phrase oubliée en anglais, aucune erreur). **Reste, par lui** : points 5, 7, 10 et 43 de la checklist FLX4 (au niveau 4 et sur la fiche de
  l'écho, le texte ne dit plus « le bouton ON de l'effet » : seul le dessin le montre). **Petites suites possibles** : la note de
  S'entraîner vue par les abonnés Pro (`js/entrainement.js`, vers la ligne 230) garde sa phrase longue ; sous 320 px de large,
  les pastilles passent sur 2 lignes ; une traduction de l'ancienne phrase de « Tout recommencer à zéro » ne sert plus.
  Avant : le lot 82 publié et fusionné ici (`origin/main` = `37be1d6`). Sa demande : « un tour de tout le site où il y a
  trop de texte … ça donne aux gens envie de partir », puis « Oui, lance le 85 ». Bilan : `captures/audit-texte/` du dossier
  principal (`audit.js` mesure chaque écran en 1366 × 768 : mots visibles sans défiler, pavés de 15 mots ou plus ;
  `planche.png` = le bilan, `planche-avant-apres.png` = le lot). **Part de la branche du lot 82** (`b6e3739`), pas
  d'`origin/main` : publier le 82 d'abord, puis fusionner `origin/main` ici si le 82 a encore changé. Copie
  `Documents\coach-dj-lot85`, branche `lot-85-moins-de-texte`, serveur `coach-dj-lot85` (port 8816), tests `DJ_PORT=8817`.
  Règle appliquée : une seule phrase par écran (celle de Vini), des cartes avec un titre et une image. Ce qui change :
  guide de la première visite (4 étapes en une phrase chacune) et les 6 fiches « Découvre ce bouton » (`js/guide.js`) ;
  l'accueil : une phrase courte par étape (`STAGES`, `js/parcours.js`, `js/comprendre.js`) et les 7 pastilles du chapitre 1
  (`#homePas`) ; plus de phrase sous l'objectif du jour sans série (`js/objectif.js`) ; S'entraîner, Ma musique, Ma table,
  Tutos : plus de paragraphe sous le titre, cartes en 3 mots ou sans phrase (`index.html`, `js/tutos.js`,
  `js/rekordbox.js`, `js/entrainement.js`, `js/table.js`) ; « Comment faire ? » du chapitre 1 en une phrase, ligne du
  clavier courte, bulle de Vini « À toi de jouer ! » (`js/niveaux.js`) ; carte d'un niveau réussi (« Garde tes étoiles. »),
  essai proposé (« Essaie tout DJingood 7 jours, gratuitement. »), Mon avis, case des mails ; tout en anglais (bloc « Lot
  85 » de `js/anglais.js`). Pas touché : « Comment faire ? » des chapitres 2 à 7, la présentation (titre décidé au lot 81),
  le menu « Tous les niveaux » (des noms de niveaux).
  Suite complète : 966 sur 966. **Gardien : feu rouge** (deux phrases nouvelles restées en français en anglais : « Série de N
  jours · à garder aujourd'hui », la fin passant par le motif du lot 80 `/^Série de (d+) jours?(.*)$/` qui traduit le reste à
  part, d'où l'entrée `'· à garder aujourd’hui'` ; la note de S'entraîner avant la première partie) ; corrigé, avec ses petites
  remarques (carte Mini-set réécrite par `js/entrainement.js`, pastilles plus petites sous 460 px, « Tout recommencer à zéro »
  dit « toute ta progression », « sur la ligne » au niveau 4) et un test anglais neuf.
- **Lot 82 « Le chapitre 1 offert » : PUBLIÉ le 23 nov. 2026** (« Oui, publie » ; `1f8e939`, puis cette note = `origin/main` ;
  production vérifiée en 1366 × 768, français et `?lang=en` : « Continuer » au niveau 7, fenêtre Pro avec l'image de la démo, la
  pastille et la frise ; images `img/demo-apercu.jpg` et `img/en/demo-apercu.jpg` servies ; `/api/pro` répond). **Reste, par lui** :
  les points 42 et 43 de la checklist sur sa FLX4 ; suivre chaque semaine les essais commencés pour 100 tables branchées
  (`STATISTIQUES.md`, règle de retour : remettre 3 niveaux gratuits si le chiffre baisse après 3-4 semaines). **État avant publication :
  fusionné avec `origin/main` = `e3cc902` (lot 84) dans `9a32298` ; suite complète après fusion : 966 sur 966 ; dernier passage du
  gardien : feu orange, aucun blocage** (rien de perdu à la fusion, « FR | EN » et l'image anglaise de la démo marchent ensemble).
  Le lot 85 « Moins de texte » (copie `coach-dj-lot85`) part de cette branche : le publier après celui-ci. Historique : Commits `6b41251`
  (le lot) et `3770068` (remarques du gardien) sur `lot-82-chapitre1-offert`, au-dessus d'`origin/main` = `63b7f90` (rien à
  fusionner au 22 nov. au soir ; les lots 83 et 84 existent dans d'autres copies, pas publiés : si l'un part avant, fusionner).
  Suite complète : 952 sur 952, puis 955 sur 955 après les remarques. **Gardien : feu orange, aucun blocage** ; corrigé : la
  barre de la démo restait si l'on changeait de chapitre pendant la préparation (et « Jouer » aurait pu lancer le niveau de
  Pro) → `proIci` ne libère que le niveau de la démo, `startRun` réel pendant l'aperçu = `apercuFin(true)`,
  `apercuFin(false, false)` si la préparation est abandonnée ; le « ! » du titre (espace insécable) ; l'étape « S'entraîner »
  de l'accueil sans abonnement ne cite que le défi du jour ; point 43 de la checklist FLX4. Laissé : la barre couvre le bas
  de la table dessinée (CUE, PLAY) pendant la démo, et « Arrêter » sur téléphone (« Fermer » fait la même chose) ; la phrase
  « Bravo, tu as fini le chapitre 1… » de l'accueil ne sert que si l'on revient à 3 niveaux gratuits ; la carte du niveau 7
  n'a plus d'offre du tout (voir « Continuer » plus bas).
  **Puis sa demande, avant de publier** (« il faudrait qu'à la fin du chapitre 1 il y ait un bouton … comme continuer … et
  qu'il se retrouve face à un paywall … sans qu'il ait besoin d'aller lui-même consciemment appuyer sur le truc payer ») :
  la carte du niveau 7 fête et n'a qu'un bouton, « Continuer » (`#next`, `dataset.go = 'pro'`, curseur dessus), qui ouvre la
  grande fenêtre Pro du chapitre 2 avec la démo ; l'offre qui était sur la carte (`#rPro`, `#rProGo`, `#rProTard`,
  `#rProDemo`, `finEssaiTexte`, `FIN_SUITE`) est retirée. **Puis** (« une interface qui donne plus envie de payer … enlève
  tout le texte en vert … il faut que ce soit visuel », `b6e3739`) : la fenêtre Pro a une pastille dorée « 7 jours gratuits »
  (`#proSemaine`, et « 1er mois offert · sans carte » pour `#proFond`, couleurs `--pro-cadeau` dans `:root`) en haut de la
  carte de prix, une frise en 3 points sous le prix (`#proFrise` : Aujourd'hui gratuit / Jour 5 rappel / Jour 7 le prix,
  `#proFrisePrix` suit la formule et le rattrapage dans `proPrix`), des atouts sans phrases, plus de `.pro-sous` ni de
  `#proDedansTxt` ; l'image de la démo aussi quand aucun chapitre n'est demandé (celle du chapitre 2), sauf pour un tuto et
  sur téléphone. Gardien sur `b6e3739` : feu orange, aucun blocage (955 sur 955) ; corrigé : après une carte du niveau 7
  fermée par × ou Échap, le défi du jour suivant n'écrit plus « Niveau suivant » sur son bouton ; point 43 de la checklist
  réécrit. Le lot 84 « FR | EN » a été publié entre-temps (`origin/main` = `e3cc902`) : fusionné ici. Planche :
  `captures/lot82/planche.png`. **Reste, par lui** : le point 43 de la checklist sur sa FLX4.
  Demande : « laisse le premier chapitre gratuit
  entièrement », et au clic sur le chapitre 2 « le meilleur taux de conversion au moment du paywall ». Analyse (chiffres,
  études, règle de retour) : `Documents\MARKETING\08-chapitre-1-offert.md`. Maquette v2 validée (« Oui, lance le lot ») :
  `captures/maquette-ch1-offert/` du dossier principal ; la v1 (carte du chapitre 2 sur la page) refusée : « beaucoup trop
  d'écriture, ça fait brouillon » → **sa règle pour tout le site : très peu d'écriture, très visuel**. Copie
  `Documents\coach-dj-lot82`, branche `lot-82-chapitre1-offert` depuis `origin/main` = `63b7f90` ; serveur `coach-dj-lot82`
  (port 8802), tests `DJ_PORT=8803` (`captures/lot82/suite.sh`). Ce qui change :
  - `NIV_GRATUITS = 7` (`js/niveaux.js`) : les 7 niveaux du chapitre 1 (et leur Mode Expert, le défi du jour) sont gratuits ;
    les chapitres 2 à 7 restent dans Pro. Revenir en arrière : remettre 3 et relire les textes de `finEssai` / `nivFinRend`.
  - La fin du chapitre 1 passe du niveau 3 au niveau 7 (`finEssai`) : la carte fête (« Ta première transition complète ! »,
    « Chapitre 1 terminé · N ★ ») et n'a qu'un bouton, « Continuer » (le bouton « Niveau suivant », `dataset.go = 'pro'`,
    `.rcard.fin-ch1` cache « Rejouer ») : il ouvre la grande fenêtre Pro du chapitre 2 (`proOuvre('', { fin: true })`,
    contexte « Pour ouvrir le chapitre 2 : « La maîtrise » », image de la démo). Étape comptée : `ch1-fini` (`essai-fini`
    n'est plus envoyé) ; la fenêtre compte `pro-ouvert` avec `depuis: 'fin'`.
  - La petite proposition d'essai (lot 81, `essaiTot`) reste aux niveaux 1 et 2 seulement (`ESSAI_TOT_NIV`).
  - Clic sur un chapitre de Pro : la grande fenêtre Pro comme avant, avec la démo en image (`#proDemo`,
    `img/demo-apercu.jpg`, anglais `img/en/demo-apercu.jpg` par `EN_IMAGES` ; faites par `captures/lot82/vignette.js`) à la
    place de la phrase sous le titre ; pas sur un téléphone. « Les chapitres 2 à 7 », plus « le swap des basses » ;
    « Ce que tu débloques » : « Les vrais morceaux » remplace « La fin du chapitre 1 ».
  - L'aperçu (`apercu`, `apercuDemarre`, `apercuFin` dans `js/niveaux.js`) : la démo d'un niveau de Pro joue sur la table du
    site (`proIci` faux pendant l'aperçu), barre `#apercu` en bas (« Démo · Chapitre N · … », le bouton de l'essai, « Fermer ») ;
    à la fin, « Arrêter » ou « Fermer » : retour où l'on était et la fenêtre Pro se rouvre (pas depuis la carte d'un niveau de
    Pro, qui a déjà l'offre) ; changer d'onglet (`setView`) arrête sans rien rouvrir. Rien n'est enregistré. Étape :
    `demo-pro` (`chap`, `depuis`). Aussi sur la carte d'un niveau de Pro (`#nivFinDemo`), que seul un ancien abonné revenu
    sur un chapitre payant voit maintenant.
  - Après le paiement depuis la grande carte : on ouvre le chapitre 2 (`proPour` `fin` → `chap:2`).
  - Apprenti DJ et DJ confirmé gardent leurs 3 niveaux en Mode Expert avant leur étape (`NIV_ESSAI`, `js/parcours.js`) ;
    plan du Grand débutant : « Les 7 gestes du chapitre 1 » (`PP_SEPT`, `js/premiers.js`) ; « Vérifier ma table » refait
    jouer le swap (`vfNivMusique`).
  - Textes : CGV et `terms.html`, présentation, 5 pages du guide, description de `index.html`, « comme les chapitres 2 à 7 »
    (Ma musique) ; tout en anglais (bloc « Lot 82 » de `js/anglais.js`, plus « précision serrée » qui manquait) ;
    `STATISTIQUES.md` (le chiffre à suivre et la règle de retour).
  - Tests : `tests/chapitre1-offert.spec.js` (15) ; `decoupe`, `niveau-dabord`, `caisse` adaptés (un niveau de Pro affiché :
    chapitre 2, `ch2`).
- **Lot 84 « FR | EN » : PUBLIÉ le 23 nov. 2026, dans la nuit** (« Oui, publie » ; `5f65342`, puis cette note = `origin/main` ;
  production vérifiée en 1366 × 768 : djingood.fr s'ouvre en français avec « FR | EN », `?lang=en` met tout en anglais sans
  rien garder, un nouvel onglet revient au français, un clic sur EN puis sur FR est gardé ; aucune phrase oubliée en anglais).
  **Reste, par lui** : si son navigateur s'ouvre encore en anglais, cliquer une fois sur FR (choix gardé avant ce lot).
  Détail du lot ci-dessous. Demande de l'utilisateur : « je veux pas que l'on mette le site
  en anglais d'office, je veux qu'il soit en fr mais qu'il y ait un bouton FR/EN pour basculer », puis « Oui, lance le
  lot ». Constat : le site s'ouvrait déjà en français, mais ouvrir une fois `?lang=en` (lien des pubs, mail de rappel en
  anglais) gardait l'anglais pour toujours dans `coach-langue` (reproduit sur djingood.fr). Copie `Documents\coach-dj-lot84`,
  branche `lot-84-fr-en` depuis `origin/main` = `63b7f90` ; serveur `coach-dj-lot84` (port 8812), tests `DJ_PORT=8813`.
  Ce qui change :
  1. **Bouton à deux côtés « FR | EN »** (`langueBoutons`, `js/langue.js`) dans l'en-tête, les Premiers pas et
     `presentation.html` : un groupe (`role="group"`) de deux boutons, la langue affichée en évidence (`aria-pressed`),
     l'autre se clique ; un clic sur la langue affichée ne fait rien. Les conteneurs gardent leurs identifiants (`#langBtn`,
     `#ppLang`) mais deviennent des `div` / `span` (`index.html`, `presentation.html`). Styles : bloc « Lot 84 » à la place
     des anciennes règles `.langbtn` / `.pp-lang` de `styles.css`. Règle du lot 80 gardée : sur la page en français, un
     navigateur pas en français voit « FR | English » (Premiers pas, présentation) ; l'en-tête garde « EN » (le mot entier
     poussait les onglets vers 1270-1310 px et le compte à la ligne sur téléphone). Sur téléphone, le bouton et l'écart des
     pastilles se resserrent : le compte reste sur la ligne du logo jusqu'à 360 px (testé).
  2. **Le lien `?lang=en` ne colle plus sur un navigateur en français** : l'anglais y dure le temps de la visite
     (`sessionStorage` `coach-langue-visite`, propre à l'onglet). Sur un navigateur pas en français, il est gardé comme
     avant (`coach-langue`). Un clic sur le bouton est toujours gardé (et efface l'anglais de la visite) ; `?lang=fr` aussi.
     Les scripts en tête d'`index.html` et `presentation.html` (page cachée pendant la traduction) suivent le même ordre.
  Tests : `tests/anglais.spec.js` (bouton, visite, navigateur anglais, clic gardé, place dans l'en-tête à 360, 375 et
  1270 px). Captures : `captures/lot84/planche.png` de la copie (avant = djingood.fr, après = la copie ; `captures.js`).
  Le lot 82 en cours touche aussi `js/langue.js` (une ligne d'`EN_IMAGES`) et `styles.css` : celui qui part en second fusionne.
  Commit `9dcdaba`, suite complète **941 sur 941** (`captures/lot84/suite/`). **Gardien (22 nov., nuit) : feu orange, aucun
  blocage.** Ses remarques corrigées ensuite : le bouton du compte dépassait le trait de l'en-tête de 9 à 15 px entre 1270 et
  1440 px (bouton FR | EN de l'en-tête resserré : 65 px au lieu de 85, mesuré par `captures/lot84/mesure.js`) ; « Ouvrir le
  site » passait sur deux lignes à 360 px sur la présentation (`white-space:nowrap`, côtés plus étroits) ; côtés du bouton à
  24 px au moins sur téléphone (taille minimale pour un doigt) ; un clic sur la langue affichée la garde sans recharger (arrivé
  par le lien des pubs sur un navigateur en français, un clic sur EN garde l'anglais). Tests ajoutés (1270 px avec un long
  prénom, présentation à 360 px en français et en anglais, clic sur EN déjà allumé). Remarque non corrigée, voulue : ceux qui
  ont déjà ouvert `?lang=en` depuis le lot 80 ont l'anglais gardé ; ils restent en anglais jusqu'à un clic sur FR.
  Commit `1f2df19`, suite complète **944 sur 944** (`captures/lot84/suite2/`). **Second passage du gardien : feu orange**, un
  défaut venu de la retouche : sur la présentation, un navigateur pas en français (« FR | English ») + « Ouvrir le site » qui
  ne passe plus à la ligne dépassaient de l'écran entre 360 et 389 px. Corrigé : sous 420 px, « English » redevient « EN » et
  l'écart se resserre ; sous 340 px, « Ouvrir le site » peut de nouveau passer à la ligne. Mesuré (`mesure.js`) : dans la
  marge de 16 px de 360 à 414 px dans les trois cas, aucun défilement de côté à 320 px. Tests de la présentation sur
  téléphone étendus (navigateur anglais à 360, 375, 390 px) : `anglais.spec.js` + `presentation.spec.js` 31 sur 31 ; la suite
  complète n'a pas été relancée pour cette dernière retouche (CSS de la présentation sous 420 px seulement).
- **Lot 81 « La caisse » : PUBLIÉ le 21 nov. 2026** (« Oui, publie » ; `c922a3f`, puis cette note = `origin/main` ; production vérifiée en 1366 × 768, en français et en anglais : année d'office, plan, essai dès le niveau 1, question après paiement, nouveau titre, CGV ; `/api/pro` répond). **Reste, par lui** : un essai sans payer avec son compte (page de paiement, flèche « ← » de Stripe, « 34,99 € » et la date, rouvrir Stripe : −15 € et 7 jours gratuits, repartir sans payer ; ce premier passage crée la remise chez Stripe) ; points 42, 38, 2 de la checklist FLX4. La fenêtre Pro qui se rouvre au retour de Stripe a été gardée (question posée, il a répondu « Oui, publie »). Né de l'analyse d'une vidéo YouTube sur les ventes d'un SaaS
  (`Documents\MARKETING\07-video-saas.md`). Décisions de l'utilisateur, mot pour mot : « Ok pour l'année d'office, rattrapage
  à 34,99 € pendant 48 h, Non pour le prix mensuel et annuel on n'y change rien en temps normal, Oui propose l'essai de 7 jours
  plus tôt, Dès la première réussite c'est très bien, On fait pas de offrir à du jingo pro pour le moment, Et on ne change pas
  l'option payante au moment de payer ». Copie `Documents\coach-dj-lot81`, branche `lot-81-caisse` depuis `388b216`, serveur
  `coach-dj-lot81` (port 8791), tests avec `DJ_PORT=8796`. Ce qui change :
  1. **L'année d'office** sur la carte de fin (`proOffre`, `offreFormule = 'an'`), en premier, affichée « 4,17 €/mois » avec
     « 49,99 € par an » dessous ; le mois à côté (« 4,99 €/mois », « payé chaque mois »). Même chose sur la carte de résultat
     du niveau 3 (`finEssaiTexte`). Remplace le mois d'office du 20 nov. Les prix ne changent pas.
  2. **Le rattrapage** : quelqu'un qui a ouvert la page de paiement sans payer voit, pendant 48 h et une seule fois, « Ta
     première année à 34,99 € » (au lieu de 49,99 €) avec la vraie date limite. C'est `api/pro.js` qui calcule la fenêtre
     (`rattrapageJusqua` : la PREMIÈRE page de paiement Stripe de ce compte depuis `RATTRAPAGE_DEPUIS`, 21 nov. 2026 ;
     réglable avec `PRO_RATTRAPAGE_DEPUIS` dans Vercel) ; `etat` renvoie `rattrapage` (secondes), `payer` avec
     `rattrapage: true` la revérifie (410 `rattrapage-fini`) et applique le coupon `djingood-rattrapage-1` (−15 €,
     « repeating » 1 mois pour passer la facture à 0 € de l'essai), **créé tout seul chez Stripe au premier usage** (rien à
     régler à la main). Avec le rattrapage, pas de champ « code promo » (Stripe refuse les deux). L'essai de 7 jours reste.
     Retour de Stripe sans payer : `cancel_url` = `/?pro=retour#apprendre` ; si la carte de fin n'est pas à l'écran, la fenêtre
     Pro se rouvre avec l'offre (`proRattrapageMontre`). Le mail du 5e jour (`api/rappel.js`) dit « 34,99 € pour ta première
     année » (metadata `rattrapage`). Badge « −30 % » dans la fenêtre Pro pendant l'offre.
  3. **L'essai dès la première réussite** (`essaiTot`, niveaux.js) : niveaux 1 et 2 réussis (2 ★ ou plus), une table branchée
     (`midiCount > 0`), l'essai encore possible : bloc « Ça marche avec ta table ! » à la place de « Garde ta progression » ;
     « Voir l'essai gratuit » ouvre la fenêtre Pro (après paiement : le niveau suivant). « Niveau suivant » reste le bouton
     principal. Le niveau 3 garde sa grande carte.
  4. **Le plan rappelé dans l'offre** (`proPlan`) : « Ton plan : Pioneer DDJ-FLX4 · 10 min par jour » + « Dans 2 semaines : ta
     première vraie transition. » (réponses des Premiers pas, `accueil`) ; pas pendant le rattrapage (place).
  5. **« Comment tu as connu DJingood ? »** sur « Bienvenue dans Pro » seulement (TikTok, Instagram, YouTube, Google, Un ami,
     Autre) → `stat('pro-source', { d })` (Umami et PostHog), une fois (`coach-source-pro`).
  6. **presentation.html** : titre « Ta première vraie transition, en deux semaines. » (le résultat), la phrase dessous dit
     comment. Statistiques nouvelles : `essai-tot`, `rattrapage-vu`, `pro-source`. **Pages légales** : `cgv.html` / `terms.html`
     ont un paragraphe « La première année à 34,99 € » et le renouvellement dit « au prix de ta formule (49,99 € par an après
     une première année à 34,99 €) » au lieu de « au même prix » ; `confidentialite.html` / `privacy.html` citent la question. Tout est traduit en anglais (bloc « Lot 81 »
     à la fin de `js/anglais.js`). Fusionné avec `origin/main` = `5af3dfa` (le lot 73, publié entre-temps ; `5d0da95`, conflits confidentialité / stats / anglais / checklist / CLAUDE.md, les deux gardés). Suite complète sur la version fusionnée : 936 sur 936. Second gardien : feu orange, aucun blocage ; sa marge de 2 min sur les limites de Stripe (`expires_at`) appliquée. Premier gardien : feu rouge (`coach-source-pro` partait dans le compte en ligne), corrigé (`CPT_LOCAL`), avec ses petites remarques (page Stripe du rattrapage fermée à la fin de l'offre, `expires_at` ; `rattrapage-vu` compté partout ; la proposition du compte pas consommée quand l'essai la remplace). Tests : `tests/caisse.spec.js` (15), 4 de plus dans `tests/pro.spec.js`, ceux du lot 76
     mis à l'année d'office ; point 42 de la checklist FLX4. Captures : `captures/lot81/apres/` (scripts `apres.js`,
     `mesure.js` : la carte de fin tient en 1366 × 768, bas à 741 px, 758 px pendant le rattrapage).
- **Lot 73 « Ta table, dès le début » (17 nov. 2026, nuit) : PUBLIÉ le 21 nov. 2026** (« publie », sans l'essai FLX4 ; `e5d07d8`, puis cette note ; suite complète 917 sur 917, gardien feu orange sans blocage ; **production vérifiée** en 1366 × 768, français et `?lang=en` : test du fader avec une fausse FLX4, dessin en relief, aucune erreur, rien resté en français). **Reste, par lui** : les points 39 et 40 de la checklist sur sa FLX4 (et une fiche « Découvre ce bouton » table branchée : les aiguilles des potards). Petites remarques du gardien laissées : règles `.onb-svg .body/.part/.jog` inutiles (styles.css), « le curseur vertical à droite du centre » de « Régler ma table » (il y a maintenant aussi les tempos dessinés). Copie
  `Documents\coach-dj-lot73`, branche `lot-73-table-debut` (partie d'`origin/main` = `97cc85c`).
  **21 nov. 2026 (« LOT 73 ») : remis à jour pour être publiable.** Commité (`3cd1705`), fusionné avec `origin/main` = `1a96992`
  (lots 74 à 78, `5745251`), 893 tests sur 893 (`DJ_PORT=8775`), captures refaites en 1366 × 768 (`captures/lot73/planche.png`,
  la n° 9 montre « Avant de jouer » sur le niveau 1 gratuit). Gardien : feu rouge, **parce que le lot 80 (le site en anglais)
  est parti en ligne pendant ce temps** : refusionné avec `origin/main` = `388b216` (`d8b0fbe` ; `STATS_ETAPES` = `anglais` + les
  étapes du lot 73), puis **traduit** : bloc « Lot 73 : début / fin » à la fin de `js/anglais.js` (noms des tables, statuts,
  phrases de Vini, test du fader, réglage des 3 boutons, « Avant de jouer », aide, présentation ; plus trois oublis d'avant :
  « reconnu » du bilan d'un réglage, « … Quelque chose cloche ? » après un bilan, « Recopie ce lien : … »), `privacy.html`
  (le nom de table tapé), le texte grisé du champ passé par `setAttribute` (une propriété `.placeholder` n'est pas traduite).
  Vérifié : relevé des tests (`captures/lot73/outils/releve.js` + `analyse.js`, outils du lot 80) et
  `captures/lot73/outils/vini-en.js` (les 132 phrases que Vini tape lettre par lettre) ; 4 tests anglais ajoutés à
  `tests/table-debut.spec.js` (bloc « en anglais »). **Même jour, soir : la petite table dessinée passe en relief** (« les
  planches sont très bien ; par contre t'as pas mis à jour le design des platines, sur le site elles ont changé ») :
  `#onbSvg` d'`index.html` redessiné comme la table des niveaux du lot 74 (façade et épaisseur, platines gravées, molettes
  à jante et anneau orange / bleu, tempo, CUE au-dessus de PLAY, pads, plaque de mixage vissée, potards à jupe crantée,
  faders de métal, ON en haut à droite comme sur la FLX4). Mêmes identifiants et mêmes positions des commandes (`sv-`,
  `rg-`, `pt-`) ; dégradés `sv-g…` dans le dessin, renommés avec lui dans ses copies (`premiers.js`, `reglage.js` :
  `(id="|url\(#)sv-`) ; potards dessinés par `drawOnbKnobs` (`guide.js`) ; l'anneau qui pulse entoure toute la commande
  (`onbHighlight` lit la boîte du groupe) ; couleurs : bloc « La petite table dessinée » à la fin du bloc Lot 73 de
  `styles.css` (les `--t-*` du lot 74). Ça change aussi les fiches « Découvre ce bouton » et « Régler ma table » (même
  dessin). Planche refaite (`captures/lot73/planche.png` ; l'ancienne : `planche-plat.png`), un test ajouté (chaque copie a ses
  dégradés). À la publication : retoucher le point 41 de la checklist (« les points
  39 et 40 sont ceux du lot 73, pas encore en ligne »). Ci-dessous, le détail du 17 nov. Demande de l'utilisateur après
  l'analyse Umami du 9-16 nov. (24 tables branchées, 7 « Ta première transition ! ») et des messages TikTok (XDJ-AZ, XDJ-RR,
  Traktor S2 MK3 « pas détectées ») ; maquette validée (« Ça me va », `captures/maquette-table-debut/` du dossier principal),
  « Oui, lance le lot ». Ce qui change :
  - **Premiers pas, écran de la table, sur ordinateur** (`js/premiers.js`, bloc « Lot 73 ») : table reconnue (FLX4 ou fiche,
    `tableOn()`) → **test de 5 secondes** « Bouge le fader de gauche » : le dessin des fiches (`#onbSvg` copié en `#ppTestSvg`,
    préfixe `pt-`) suit la table, « Continuer » attend que le fader fasse la moitié de sa course (`PP_TEST_COURSE`) ; pendant le
    test, la table ne pilote rien d'autre (`ppTestMidi`, appelé tout en haut d'`onMidi` après `learnKey`). « Le dessin ne bouge
    pas ? » (et Vini le propose quand un numéro inconnu va d'un bout à l'autre, `ppTestAutre`) → on règle **ce bouton seul**,
    en gardant les autres réglages. Table inconnue (`tableEtat() === 'nouvelle'`) → **ses 3 premiers boutons** (`REG_PREMIERS` :
    faders A et B, PLAY de B) réglés tout de suite, « Je n'ai pas ce bouton » ; rien de reconnu → on continue à la souris.
    `pp.rep` : `teste`, `testePasse`, `regle` ('fait' / 'rien'), remis à zéro quand la table branchée change (`ppMidi`).
  - **Le moteur de réglage** (`js/reglage.js`) sert maintenant à tout : `regDemarre({ cles, ou: 'fenetre' | 'pp', svg, pre,
    garde, quoi: '' | 'juste' | 'court', apres(n), apresTexte })`, `regPasse`, `regAnnulePp`, `regRendu` ; `openReg()` = le
    réglage complet d'avant (8 étapes). Mode garde : on ajoute à `map` au lieu de remplacer, et une commande déjà réglée est
    refusée (« Ça, c'est le potard LOW de gauche, déjà réglé »). **Juste avant un niveau** (`regAvantDeJouer`, appelé par
    « Jouer » dans `demarrage.js`) : une table réglée à la main (sans fiche) règle les boutons du niveau qu'elle n'a pas encore
    montrés (`regBesoins` : `user`, PLAY si `!autoLaunch`, l'effet si `btn` écho), titre « Avant de jouer », bouton « Jouer » ;
    jamais pour la FLX4, une fiche, la souris, l'entraînement. **`coach-table.ecran`** (nouveau) : les commandes passées exprès
    d'une table réglée à la main, à l'écran, jamais redemandées (validé à la lecture dans `midi.js`). Les joueurs réglés avant
    le lot 73 n'ont pas `ecran` : un bouton passé autrefois sera demandé une fois avant le premier niveau qui s'en sert.
  - **Arrivée sur l'ordinateur par le lien** (`compte.js`) : une table inconnue → « À régler : 30 secondes », et « C'est parti »
    ouvre le réglage des 3 premiers boutons dans la fenêtre (`quoi: 'court'`), puis la suite.
  - **La liste des tables** : `TABLES_SANS_FICHE` (`js/tables.js` : DDJ-FLX2, FLX6, FLX10, REV1, XDJ-AZ, XDJ-RX3, Inpulse T7,
    NS4FX, DJ-202 = 'regler' ; Traktor S2 MK3 et S3 = 'midi' ; Traktor S4 MK3 = 'non'), `TABLES_TOUT_EN_UN` ; `PP_LISTE` rangée par
    marque (« Native Instruments » à part) et par ordre naturel (FLX2 < FLX10). Sous la liste, `#ppStatut` dit ce qui attend la
    table (reconnue toute seule / 30 secondes de réglage / mode MIDI : tenir le bouton FLX de gauche en la branchant, d'après
    l'aide de Native Instruments / pas encore compatible), aussi sur téléphone ; « Une autre table » → `#ppAutreNom` (nettoyé par
    `ppNettoie`, 40 caractères, gardé dans `coach-accueil.autre`, dans le rapport des testeurs). **Correction de ce que disait le
    lot 38** : les Traktor S2 MK3 et S3 ont un mode MIDI (on les branche en tenant le bouton FLX de gauche) ; seule la S4 MK3 n'en
    a pas. Aucune n'a été essayée avec DJingood.
  - Aide « Ta table n'apparaît pas ? » : ouverte d'office aux Premiers pas, avec « Réessayer », l'XDJ-RR, la Traktor ; masquée
    pour une table « pas encore compatible ». Statistiques (`STATS_ETAPES`) : `table-choisie` (table et statut, ou « autre : nom
    tapé »), `table-test`, `table-muet`, `table-reglee`, `reglage-avant-niveau` ; `confidentialite.html` dit que le nom tapé est
    compté. Présentation, fiche des testeurs, README : « une autre table se règle en 30 secondes ».
  - Tests : `tests/table-debut.spec.js` (11) ; mis à jour : `premiers` (groupes de la liste, table branchée), `premiers-anime`
    (le test avant « Continuer »), `aide-table` (aide ouverte), `autre-table` (`ecran: ['midA']`). 11 + 219 tests des fichiers
    touchés verts. Captures : `captures/lot73/` (`node captures/lot73/captures.js`, serveur `coach-dj-lot73` du
    `.claude/launch.json` du dossier principal, port 8775 ; puis `node captures/lot73/planche.js` → `captures/lot73/planche.png`).
    **Jamais essayé avec une vraie table.**
  - **Gardien, 17 nov. : feu rouge** (830 tests sur 830, mais l'écran de la table ne tenait pas sur un portable : à 1366 × 768,
    la page n'a qu'environ 650 px, et « Continuer », collé en bas, cachait le texte d'état et le lien de secours ; les captures
    étaient en 1366 × 900). Corrigé : état et lien **au-dessus** du dessin (`.pp-test-etat`), dessin qui rétrécit avec la hauteur
    (`.pp-svg`, `clamp`), Vini, la carte de la table et les espaces serrés sous 860 px de haut (`.pp-body:has(#ppTest)`) ; test
    « écran bas (1366 × 650) ». Remarques corrigées, un test chacune : « Avant de jouer » oubliait la position de toutes les
    commandes et la partie ne partait pas (`regSave` n'oublie plus que celles des boutons réglés, et reprend les positions vues
    pendant le réglage, `reg.pos` ; le test du fader retient aussi `phys`) ; fausse alerte « Le dessin ne bouge pas ? » en
    tournant le filtre d'une FLX4 (seulement tant que le fader de gauche n'a rien envoyé, et Vini dit « Ce bouton-là, je ne le
    connais pas encore. Si c'est ton fader de gauche… ») ; table muette 12 s (`PP_TEST_MUET`) → « Ferme rekordbox… » ;
    « Je n'ai pas ce bouton » sur une table reconnue ne promet plus l'écran (« On verra ça dans les exercices », avec « Je joue
    à la souris cette fois ») ; la position de départ dit « tu le régleras en cliquant sur « Jouer » » au lieu de « ta table
    n'en a pas » (`aRegler`, `midi.js`) ; à l'arrivée sur l'ordinateur, rien de reconnu → « Continuer à la souris », et « C'est
    parti » ne rouvre plus le réglage (`ordiRegEssaye`) ; textes : « je la reconnais sans réglage, et on vérifie ensemble
    qu'elle répond » (plus « elle marchera tout de suite »), bandeau « règle-la pas à pas » (plus « en une minute »). Points 39
    et 40 de la checklist FLX4.
  - **Second passage du gardien (17 nov.) : feu orange, aucun blocage**, 836 tests sur 836 (1366 × 900, 768, 650 et
    téléphone vérifiés). Petites remarques corrigées ensuite : Vini ne parle de « signaux » que si la table a vraiment envoyé
    quelque chose (`ppT.recu`), l'alerte des 12 s commence par « Tu as bougé le fader ? » (elle tombe aussi chez quelqu'un qui
    lit encore). Laissés : la croix d'un réglage ne garde pas les positions vues (comme avant le lot) ; sur téléphone, le nom
    « Native Instruments Traktor Kontrol S2 MK3 » est coupé dans le menu déroulant.
    **Attend : l'accord de l'utilisateur pour publier, après (conseillé) les points 39 et 40 de la checklist sur sa FLX4.**
- **Lot 80 « Le site en anglais » : PUBLIÉ le 21 nov. 2026** (« ok publie quand c'est vert » ; `17b4ff1`, puis cette
  note ; suite complète verte : 895 + le test de la barre d'espace du chapitre 6, instable sous la charge, passé 3 fois sur
  3 seul ; **production vérifiée** sur djingood.fr en 1366 × 768 : `?lang=en` tout en anglais sans phrase oubliée, le
  français identique (« Jouer » à 336 px, dictionnaire pas téléchargé), un navigateur en anglais voit « English » puis
  l'anglais au clic, présentation et `terms.html` en anglais, aucune erreur). Liens pour les pubs :
  https://djingood.fr/?lang=en et https://djingood.fr/presentation.html?lang=en. **Choix de l'utilisateur** (21 nov.) : ne
  pas remplacer le français, seulement l'ajouter pour les anglophones ; pas de bascule automatique selon la langue du
  navigateur (un Français au téléphone réglé en anglais l'aurait subie, et Google aurait pu montrer l'anglais) ; à la
  place, **le bouton dit « English » en toutes lettres** aux navigateurs qui ne sont pas en français (`17b4ff1`).
  Demande de départ : « ouvrir mon site au marché
  international… pour commencer à faire de la pub en anglais », puis « Oui, lance-le ». Copie `Documents\coach-dj-lot80`,
  branche `lot-80-anglais` partie d'`origin/main` = `1a96992` (sans suivi d'`origin/main`) ; serveur `coach-dj-lot80`
  (port 8786, Pro allumé) dans le `.claude/launch.json` du dossier principal ; **tests avec `DJ_PORT=8787`** (pas 8786 :
  Playwright réutiliserait ce serveur sans `--tests`, Pro allumé, et des tests échoueraient pour rien).
  - **Base : le lot 53** (29 oct., compte « marketing », branche `lot-53-anglais`, jamais publié) fusionné dans `a1f71fa`.
    Méthode gardée : `js/langue.js` traduit chaque texte au moment où il s'affiche, avec le dictionnaire `js/anglais.js`
    (chargé seulement en anglais) ; en français rien ne change. Tout le détail technique du lot 53 (motifs `enMotif`,
    `{#n}` / `{x}` / `{=x}`, pièges, vocabulaire : table = controller, platine = deck, potard = knob, temps = beat,
    « la piste » = the track, LANCE B = START B) est dans le CLAUDE.md de la branche `lot-53-anglais` (entrée « Lot 53 »).
  - **Fait dans ce lot** : le dictionnaire couvre maintenant tout ce qui a été ajouté depuis octobre (Pro, essai de
    7 jours, Apprendre refait, Premiers pas, compte et lien, Ma musique, chapitres 4 à 7, Vérifier et Régler ma table,
    présentation). Les nouvelles lignes sont entre les repères « Lot 80 : début / fin » à la fin de `js/anglais.js`.
    Petits changements de code (inertes en français) : `LOCALE` dans `js/langue.js` (dates et nombres à l'anglaise dans
    `pro.js`, `compte.js`, `objectif.js`, `rekordbox.js`), prix « 4,99 € » → « €4.99 » dans `tr()`, bulle des niveaux
    (`niveaux.js`, `data-t`) passée par `tr()`, « Lvl 3 » relu dans `compte.js`.
  - **Outils (hors Git)** : `captures/lot80/outils/` — `liste.js` (phrases sans traduction, par fichier, dans
    `captures/lot80/manque/`), `fusionne.js` (range `captures/lot80/trad/*.txt` et `*.js` dans `js/anglais.js`, à relancer
    après chaque traduction), `modeles.js` et `bouts.js` (phrases avec `${…}` et morceaux de modèles HTML), `releve.js` +
    `analyse.js` (relève tout ce que le site écrit pendant toute la suite de tests, puis cherche ce qui n'a pas de
    traduction ; il faut remettre provisoirement dans `ouvrir()` de `tests/outils.js` la ligne
    `if (process.env.DJ_RELEVE) await require(process.env.DJ_RELEVE)(page);` et lancer la suite avec `DJ_RELEVE` = le chemin
    de `releve.js` ; **ne jamais commiter cette ligne**, déjà retirée), `photos.js` et `planche.js` (captures anglaises,
    `captures/lot80/planche.png`). **Pour traduire une phrase ajoutée plus tard** : l'ajouter à la main dans `js/anglais.js`
    (entre les repères « Lot 80 »), ou via `trad/` + `fusionne.js` ; `tests/anglais.spec.js` signale toute phrase oubliée
    sur les écrans qu'il visite (`window.__enManque`).
  - **Pièges trouvés au lot 80** : un texte coupé en lettres avant d'être écrit (la bulle des tutos, `tuPrepare`) doit
    passer par `tr()` avant la découpe ; `dataset.*` ne passe pas par `tr()` (la bulle des niveaux : `tr()` ajouté) ; un
    texte relu à l'écran (`compte.js` relisait « Niv. 3 ») ; les motifs génériques (`{x}, en {y}`) découpent des pages
    entières : toujours une expression précise ; une règle CSS anglaise doit vivre dans le même `@media` que la française.
  - **Fait aussi (21 nov., soir)** : les Tutos (visibles avec Pro, donc en ligne) traduits ; côté serveur, le site en
    anglais envoie `langue: 'en'` : `api/lien.js` (mail du lien en anglais, lien `&lang=en`), `api/pro.js` (page Stripe et
    portail en anglais, case des conditions vers `terms.html`, `metadata.langue = 'en'` sur l'abonnement), `api/rappel.js`
    (rappel des 7 jours en anglais si `metadata.langue = 'en'`) ; Firebase `languageCode` suit la langue ; **mails de Vini :
    ni case ni interrupteur en anglais** (`ML_PRET_EN = false` dans `js/mails.js` : ils n'existent qu'en français) ; pages
    légales anglaises `terms.html`, `privacy.html`, `legal-notice.html` (traductions, « la version française fait foi »),
    les liens du site y mènent en anglais (`EN_PAGES` / `trLiens` dans `js/langue.js`) ; liens du guide (français seulement)
    cachés en anglais (`.fr-seul`). En français, rien de tout ça ne change.
  - **Fait aussi** : relevé de toute la suite traduit ; tests anglais ajoutés (`tests/anglais.spec.js`, bloc « Lot 80 » :
    les 7 chapitres, la fenêtre Pro, les tutos, la case des mails, les pages légales ; et dans `lien.spec.js`,
    `rappel.spec.js`, `pro.spec.js` : les mails et Stripe en anglais) ; commits `a1f71fa` + `8aee9f1` ; planche
    `captures/lot80/planche.png` envoyée à l'utilisateur.
  - **21 nov. (session reprise, « REPREND »)** : suite complète 896 sur 896 ; **gardien : feu orange, aucun blocage**
    (français identique à la version en ligne sur 14 écrans, aucun secret, interrupteurs inchangés). Ses remarques
    corrigées (`8933626`) : **plus de carte « Switch to English »** (elle s'ouvrait toute seule et cachait le bouton des
    Premiers pas ; règle « composants standards » : le bouton FR / EN suffit, à remettre seulement s'il le demande), lien
    téléphone → ordinateur avec `?lang=en`, prénoms plus traduits (« Nathan » → « Alex », « Aurore » → « Dawn »),
    `tests/images-presentation.js` (texte attendu en argument), étape `anglais` dans `STATISTIQUES.md`. Suite complète
    relancée après ces corrections (`captures/lot80/suite2-shard*.log`).
  - **Reste, par lui** : avec sa FLX4, les points 2, 3, 4, 5, 32 et 41 de `tests/CHECKLIST-FLX4.md` (et le point 4 une
    fois avec `?lang=en`) ; plus tard, à décider avec lui : adresse anglaise, TVA, relecture. Puis, avec lui : l'adresse anglaise (djingood.com conseillée), la TVA à
    l'étranger (Royaume-Uni dès la 1re vente), prix en dollars ou non, relecture par un anglophone, mails de Vini en anglais
    (liste Brevo à part), les balises de partage (og:) restent en français.
- **Lot 78 « Une simple case » (20 nov. 2026, soir) : PUBLIÉ le 21 nov.** (« ok c'est mieux, publie quand c'est fini » ;
  875 tests sur 875, gardien feu vert, ses remarques corrigées ; `f1a43bd`, puis cette note ; **production vérifiée** sur
  djingood.fr en 1366 × 768 : plus de `#mlQ`, case décochée sous « Continuer avec Google », aucune erreur). **Reste, par
  lui** : un vrai essai (Google en cochant la case, puis le mail de Vini reçu). Demande : la fenêtre « Nathan, je peux
  t'écrire ? » (posée toute seule sur l'accueil aux comptes créés avant les mails, lot 54, allumée au lot 76) ne lui plaît
  pas du tout : il veut une simple case à cocher, comme sur tous les sites. Règle qui en découle : pour une fonction
  banale (accord, réglage), la forme standard des sites, jamais une fenêtre qui s'ouvre toute seule. Copie `Documents\coach-dj-lot78`, branche
  `lot-78-case-mails` depuis `origin/main` = `b5c0c33` ; serveur `coach-dj-lot78` (port 8784, mails allumés) ; tests avec
  `DJ_PORT=8783`. Ce qui change : la fenêtre `#mlQ` et tout son code sont retirés (`js/mails.js`, `index.html`,
  `styles.css`, `pro.js`, `compte.js`, l'étape `mails-question` de `stats.js`) ; la case de la fenêtre du compte devient une
  case normale (style `.pp-case` des Premiers pas, plus d'encadré violet), avec le même texte partout : « Recevoir les
  conseils de Vini par mail : 3 pour démarrer, puis un par semaine au plus. Désinscription en un clic. » ; une seconde
  case (`#cptAccord0`) sous « Continuer avec Google » sur le premier écran (cochée = oui ; pas cochée = rien, pour ne pas
  toucher à la réponse d'un compte qui revient) ; les deux cases restent d'accord. Les anciens comptes n'ont plus que
  l'interrupteur de « Mon compte ». Tests : `tests/mails.spec.js` refait (plus de question ; Google avec et sans la case ;
  anciens comptes : aucune fenêtre, l'interrupteur marche). Captures : `captures/lot78/` de la copie.
- **Lot 76 « Le niveau d'abord » (19-20 nov. 2026) : PUBLIÉ le 20 nov.** (« oui », après le second gardien ; `8c126e0`,
  avance rapide depuis `75526e7`, puis cette note). **Production vérifiée** sur djingood.fr (statistiques bloquées) en
  1366 × 768 et 1920 × 913 : barre `#nivHaut` à 92 px, « Jouer » à 336 px, plus de `#proNiv`, menu « Tous les niveaux » qui
  s'ouvre, aucune erreur ; `ML_PRET = true` et `PRO_ESSAI_JOURS` en ligne ; `/api/rappel` sans secret → 401 ; CGV datées du
  20 novembre 2026. Journal Notion **pas** mis à jour (pas d'accès à Notion dans cette session : ligne donnée à l'utilisateur).
  **Reste, par l'utilisateur** : Vercel → Settings → Cron Jobs (`/api/rappel`) ; un vrai essai de 7 jours puis l'annuler ; un
  mail de Vini reçu ; la FLX4 (points 2, 4, 38 et 41 de la checklist). Demande : « trop de bordel sur la page Apprendre ».
  Bilan annoté : `captures/audit-apprendre/` du dossier principal ; maquette validée (« beaucoup mieux rangé, beaucoup plus
  esthétique ») : `captures/maquette-apprendre/` du dossier principal (`planche-v4.png` = la version retenue). Puis, sur la
  conversion : « Go, laisse 7 jours gratuits avec la carte », et « oui, lance le lot 76 avec tout ce qui est compris
  dedans » ; il veut les mails de Vini allumés (case non cochée d'avance : la loi l'interdit, expliqué). Copie
  `Documents\coach-dj-lot76`, branche `lot-76-apprendre`, partie d'`origin/main` = `c0689e6` ; serveur `coach-dj-lot76`
  (port 8781, **sans** `--tests` : Pro et les mails allumés, comme en ligne) ; tests sur `DJ_PORT=8782`.
  Captures : `captures/lot76/` de la copie (script `captures76.js` dans le dossier temporaire de la session).
  **Ce qui change :**
  - **La barre** (`#nivHaut`, `index.html`) remplace Comprendre, la rangée des chapitres, la rangée des niveaux et le
    bandeau `#proNiv` (supprimé, avec son code) : `#chapBtn` (« Chapitre N · titre », ouvre le menu), `#map` (les `.node`
    deviennent des pastilles : numéro ou cadenas, nom au survol par `data-t`, `.t/.s/.etq` lus mais cachés), `#nivTous`.
    En 1366 × 768, « Jouer » passe de 770 px à 336 px du haut, la piste tient dans l'écran.
  - **Le menu « Tous les niveaux »** (`#nivMenu`, `nivMenu(o)`, `nivMenuRend`, `nivMenuDroite`, `nivVue`, `nivMenuCp` dans
    `js/niveaux.js`) : à gauche `#nivCp` (Comprendre) puis `#chapters` (une ligne par chapitre ; « Avec DJingood Pro » écrit une
    fois au-dessus des chapitres de Pro, plus d'étiquette sur chacun) ; à droite les cartes `.nivcarte` du chapitre choisi et
    une seule ligne `.nivmenu-pro`. Un chapitre ouvert devient le chapitre en cours (le menu reste ouvert) ; un chapitre de Pro
    montre ses niveaux sans changer de chapitre. Échap, la croix ou un clic ailleurs le ferment (`composedPath`).
  - **Comprendre** : sur ordinateur, seulement dans le menu (`#cpBloc` caché sauf `#vLearn.cp-tel`, posé par `renderHud`
    quand `cpMobile()`) ; « Comprendre » de Mes progrès ouvre le menu sur Comprendre (`parcours.js`).
  - **La scène** : `stageIntoView(force)` ne fait plus défiler quand « Jouer » est déjà à l'écran (sur ordinateur) ; une partie
    la fait toujours remonter (`setStartBtn`). Mode Expert (`#expertBtn`) est passé dans `.actionbar .opts`. La vraie musique
    range ses titres dans « Comment faire ? » (`#lcredit`, `creditVrai` dans `js/audio.js`, classe `.stage.credit-vrai`) ; une
    panne de la vraie musique reste affichée sous le titre.
  - **La carte de fin** (`#nivFin`, `nivFinIci`, `nivFinRend`) : un niveau de Pro sans abonnement (`proIci`) n'est plus affiché
    avec sa piste et sa table. « Ta première transition est faite. Bravo ! » après les 3 gratuits (sinon « … est dans
    DJingood Pro ») ; les niveaux qui suivent ; « Rejouer » ; Comprendre ; l'offre (`proOffre`, `js/pro.js`).
  - **7 jours gratuits, carte demandée** (`js/pro.js` : `PRO_ESSAI_JOURS`, `proSemaineDispo`, `proEssaiType`, `proOffre`,
    `proOffresRend`, `proDemarre`, `semaineUtilisee`) : la carte de fin, la carte de résultat du niveau 3 (`#rProGo`
    « Commencer mes 7 jours gratuits », `#rProEssai`, `#rProVoir`, carte resserrée pour que le bouton tienne en 1366 × 768)
    et la fenêtre Pro (`#proSemaine`) le proposent. Le bouton mène tout droit au paiement (compte d'abord s'il n'y en a pas),
    sans la grande fenêtre ; la règle du lot 68 reste (pas de paiement avant d'avoir joué). Les comptes d'avant Pro gardent
    leur mois offert. `api/pro.js` : `payer` avec `essai: 'semaine'` → `trial_period_days: 7`, carte demandée,
    `metadata.essai = 'semaine'` (le mois offert : `'mois-offert'`), 409 `essai-deja` pour un compte déjà abonné une fois ;
    `etat` renvoie `essaiDispo` et `semaine`. « Mon compte » : « Essai gratuit jusqu'au … ».
  - **Le mail de rappel** : `api/rappel.js`, lancé chaque jour à 8 h UTC par Vercel (`vercel.json`, « crons ») : les essais
    `semaine` pas arrêtés, pas encore prévenus, qui finissent dans 20 à 60 h → un mail par Brevo (date, montant, comment
    arrêter), puis `metadata.rappel` sur l'abonnement. C'est un mail de service (sans la case de Vini).
  - **Les mails de Vini allumés** (`ML_PRET = true`, `js/mails.js`) ; textes : « Oui, Vini peut m'écrire », « 3 mails pour bien
    démarrer, puis un par semaine au plus » (case, question, Mon compte, confidentialité). `tests/serveur.js --tests` les
    éteint comme Pro (`ML_PRET_RE`) ; `tests/mails.spec.js` les allume (`DJINGO_MAILS`).
  - `cgv.html` (« Les 7 jours gratuits », lead, accès, arrêter ; **date « 20 novembre 2026 » à remettre au jour de la mise en
    ligne**), `confidentialite.html` (le mail de rappel, les 3 mails de bienvenue), `tests/CHECKLIST-FLX4.md` (point 41).
  **20 nov. : il dit « Brevo c'est bon et Stripe aussi »** (puis : « oui j'ai mis BREVO_LISTE et CRON_SECRET dans vercel » : les réglages de Vercel sont faits). Demandé aussi : sur la carte de fin, ne pas montrer seulement 49,99 € à l'année (« ça peut refroidir ») → à faire après le gardien : deux choix, « Au mois · 4,99 € » coché d'office et « À l'année · 49,99 € », frise et carte de résultat au mois.
  **20 nov. : le lot 77 « PostHog » est publié AVANT ce lot** (`origin/main` = `75526e7`). Avant de publier le 76 :
  fusionner `origin/main` ; `confidentialite.html` se fusionne sans conflit, le seul conflit est CLAUDE.md (garder les deux
  entrées) ; relancer toute la suite (`tests/posthog.spec.js` utilise `jouer()` de `tests/outils.js`, que ce lot change).
  **À faire par l'utilisateur AVANT la mise en ligne** : dans Vercel, ajouter `CRON_SECRET` (une longue phrase au hasard) ;
  dans Brevo, la liste « Mails de Vini », son numéro dans `BREVO_LISTE` (Vercel), et le scénario automatique (MAILS.md,
  étapes 4, 6, 8 ; il dit avoir fait les 3 modèles) ; vérifier que Stripe propose Apple Pay / Google Pay. Après : un vrai essai
  (commencer les 7 jours avec sa carte, puis annuler dans « Gérer mon abonnement »), et un mail de Vini reçu avec son compte.
  **Tests** : `tests/niveau-dabord.spec.js` (19), `tests/rappel.spec.js` (5), 2 de plus dans `tests/pro.spec.js`, 1 dans
  `tests/mails.spec.js` ; mis à jour : apprendre, rangement, comprendre, decoupe, pro (champs `essaiDispo` / `semaine`) ;
  `menuNiveaux(page)` dans `tests/outils.js`. **Première suite complète : 867 sur 867.**
  **Gardien (20 nov.) : feu rouge**, un seul blocage : Mes progrès → « Comprendre » ouvrait puis refermait le menu dans le
  même clic (le clic remontait jusqu'à « un clic ailleurs ferme le menu »). **Corrigé** (`setTimeout(nivMenuCp, 0)` dans
  `parcours.js`, test ajouté), avec ses autres remarques : la carte bancaire est dite (« Ta carte est demandée, mais rien n'est
  prélevé ») sur l'offre, la carte de résultat et la fenêtre Pro ; plus de « un clic » (les CGV disent « deux clics ») : « sauf
  si tu arrêtes avant (dans « Mon compte ») » ; un paiement qui ne s'ouvre pas depuis la carte de résultat (refermée) ouvre la
  fenêtre Pro pour le dire (`proDitVu`) ; fenêtre de 861 à 1100 px : « Tous les niveaux » en icône seule, pastilles plus
  serrées, nom du chapitre coupé (testé à 861, 900, 1000, 1100 px au chapitre 6) ; la frise reliée d'un point à l'autre ; le
  rappel réessaie une fois de marquer l'abonnement ; STRIPE.md (section 5) et MAILS.md parlent de l'essai et de `CRON_SECRET`.
  **Et la demande de l'utilisateur** : l'offre montre deux choix côte à côte, `.offre-f` « Au mois · 4,99 € » coché d'office
  (`offreFormule = 'mois'`) et « À l'année · 49,99 € · 2 mois offerts » ; la carte de résultat dit « puis 4,99 € par mois »,
  avec « Plutôt à l'année ? » (`#rProBascule`). La grande fenêtre Pro garde l'année d'office (interrupteur visible).
  Captures refaites, planche `captures/lot76/planche-v2.png`. Fichiers concernés : 147 tests verts.
  **20 nov., après-midi (session reprise après une coupure de crédit)** : planche v2 **validée** (« c'est parfait »). Lot
  commité (`2b7ac29`), **`origin/main` fusionné** (lot 77, `0066d8d`, seul conflit ce CLAUDE.md : les deux entrées gardées).
  Suite complète sur la version fusionnée : **879 sur 879** (`tests/niveau-dabord.spec.js` a 22 tests). **Second gardien :
  feu orange, aucun blocage** (879 sur 879 de son côté, 10 scénarios de paiement justes, écrans 1366 / 1920 / 390 bons) ; ses
  remarques de texte corrigées : l'aperçu du mail de rappel ne dit plus « un clic suffit » (« c'est dans ton compte, en deux
  étapes »), les messages d'erreur de Pro ne disent plus « juste en dessous » (affichés aussi sous le bouton de la carte de
  fin). Laissé : un compte déjà abonné une fois va droit à Stripe au mois depuis la carte de résultat (Stripe montre le prix) ;
  `etat` interroge Stripe à chaque visite d'un compte non abonné ; `presentation.html` ne parle pas des 7 jours.
  **Après la mise en ligne** : Vercel → Settings → Cron Jobs (`/api/rappel` doit y être) ; vrai essai (7 jours avec sa carte,
  puis annuler) ; un mail de Vini reçu ; FLX4 : points 2, 4, 38 et 41 de la checklist. Si la publication glisse après le
  20 nov., changer la date de `cgv.html` et `confidentialite.html`.
- **Lot 77 « PostHog » (20 nov. 2026) : PUBLIÉ le 20 nov., AVANT le lot 76** (« ok publie PostHog avant le lot 76 » :
  mesurer quelques jours avant l'essai de 7 jours). `592668d` (avance rapide depuis `c0689e6`), puis cette note.
  **Production vérifiée** sur djingood.fr : `phOk`, bibliothèque 1.453.1 chargée, `persistence: 'memory'`, replays et
  heatmaps coupés, aucun cookie ni clé `ph_` dans le stockage, pas de bandeau d'erreur ; envois `eu.i.posthog.com/e/` et
  `/i/v0/e/` → 200, Umami toujours → 200. Un événement `verification-installation` envoyé à la main (à ignorer dans
  PostHog), et une visite de vérification comptée dans Umami et PostHog.
  Demande (session marketing, « vas-y pour brancher PostHog », conseillé par un ami) : suivre chaque joueur de bout en
  bout, surtout le passage téléphone → ordinateur.
  Copie `Documents\coach-dj-lot77`, branche `lot-77-posthog`, partie d'`origin/main` = `c0689e6` (sans le lot 76, pas
  commité) ; tests sur `DJ_PORT=8783` (le gardien : 8785).
  **Ce qui change :**
  - `js/stats.js` : bloc PostHog (`PH_ID`, `PH_HOTE` = eu.i.posthog.com, `PH_SRC` = eu-assets…/static/array.js, `phActif`,
    `phEnvoie`, `phCharge`, `statQui`). `stat` envoie à PostHog (`capture`, objet vide si pas de détail) puis à Umami
    (`statUmami`, l'ancien corps de `stat`) ; `statsVide` ne rejoue que vers Umami (sinon PostHog recevrait en double) ;
    `stat1` part si Umami **ou** PostHog est actif. Réglages : `persistence: 'memory'` (ni cookie ni stockage, vérifié dans
    Chrome avec la vraie bibliothèque 1.453.1 et un faux serveur local : `__loaded`, `identify`, envois vers `/e/`, aucun
    cookie, rien dans localStorage / sessionStorage), `person_profiles: 'always'`, `autocapture: false`, pas
    d'enregistrement de l'écran, pas de sondages ; cartes de clics, clics morts, erreurs et mesures de vitesse coupés dans
    le code (remarque du gardien : sinon l'interface de PostHog peut les allumer). Même interrupteur qu'Umami
    (`umami.disabled`), mêmes domaines. Avec `persistence: 'memory'`, chaque rechargement est un nouveau visiteur pour
    PostHog : compter les visiteurs dans Umami, PostHog sert aux entonnoirs des comptes connectés.
    `PH_ID` vide = éteint. **Clé reçue le 20 nov. et posée** (PostHog EU la reconnaît : `/array/<clé>/config` → 200,
    une fausse clé → 404). Suite complète 848 sur 848 (avant la clé), puis posthog + stats + site 56 sur 56 avec la clé.
  - `js/compte.js` (`cptChange`) : `statQui(cpt.uid)` avant `stat1('compte')`, `statQui('')` sur « personne » (ne délie
    que si un compte était relié : le « personne » de Firebase au chargement ne fait rien). Jamais le prénom ni l'adresse.
  - `confidentialite.html` : « Umami et PostHog », « sans aucun identifiant gardé sur ton appareil » (le site garde bien
    `coach-stats` et `umami.disabled`), un paragraphe sur PostHog (enchaînement des étapes, « un code » du compte si
    connecté, Europe, pas d'écran enregistré), état du bouton « (sans cookie) » au lieu de « sans savoir qui tu es », date
    « 20 novembre 2026 ». `presentation.html` (FAQ « Qu'est-ce que DJingood sait de moi ? ») : plus « sans savoir qui tu es ».
  - `STATISTIQUES.md` : section 5 (compte PostHog EU, clé, « Discard client IP data », entonnoir « Du téléphone à Pro »).
  - `tests/posthog.spec.js` (6 tests, faux `window.posthog` posé avant le chargement). Le gardien a vérifié à la main la file
    d'attente (scripts retardés, site servi sous le nom djingood.fr) : chaque envoi part une seule fois, dans l'ordre.
  **Gardien (20 nov.) : feu orange, aucun blocage**, 848 sur 848 ; ses remarques de texte et de réglages corrigées.
  **Pour le lot 76** : fusionner `origin/main` avant de le publier. `confidentialite.html` se fusionne sans conflit (lignes
  différentes, le 76 ne change pas la date) ; le seul conflit est ce CLAUDE.md (garder les deux entrées). Le 76 change
  `tests/outils.js`, dont `tests/posthog.spec.js` utilise `jouer()` : relancer toute la suite après la fusion.
  **À faire par l'utilisateur dans PostHog** : « Discard client IP data » (sinon PostHog garde l'IP, ce que la page ne dit
  pas), et laisser éteints replays, sondages et heatmaps dans l'interface.
- **Lot 75 « Le grand écran » (17 nov. 2026, nuit) : PUBLIÉ le 19 nov.** (« Oui, publie », après le second gardien ;
  `origin/main` = `99da6f5`, avance rapide depuis `4946b84`, puis cette note). Production vérifiée (Umami bloqué) : sur
  djingood.fr en 1920 × 913, page de 1600 px, accueil en deux colonnes, table des niveaux à ×1,2, bulle de Vini entière,
  aucune erreur ; en 1366 × 768, pages de 1012 px, table à ×1, comme avant. **Reste** : rien d'obligatoire ; à son
  prochain passage sur son écran 1920, lui demander si la table agrandie se manie bien à la souris et avec la FLX4.
  (« Oui, termine-le » le 18 nov. = finir tests et gardien.) **Le 18-19 nov.** : suite complète
  sur la version fusionnée, 838 tests sur 838 ; deux retouches de l'accueil : (a) point 9 du bloc, à toutes les tailles, la
  bulle de Vini ne passe plus sous son disque (défaut en ligne depuis le lot 62, « Prêt pou… » coupé, vu aussi en 1366 sur
  la version en ligne) : écart de 54 px dès 1100 px de large, 30 px sur téléphone, et entre les deux l'écart d'avant avec la
  bulle DEVANT le disque (`z-index`) ; (b) accueil en deux colonnes au-dessus de 1600 px : rapport 1,6 / 1 au lieu de
  1,3 / 1, pour que le bouton de l'étape tienne sur une ligne (le plus long : « Chapitre 7, niveau 1 : Premier
  enchaînement »). **Second passage du gardien (19 nov.) : feu orange, aucun blocage** (bloc du 74 intact, table agrandie
  vérifiée aux chapitres 1 à 7 en 1920 × 913) ; sa remarque sur la bulle (écart de 54 px qui serrait le texte et faisait
  défiler de 7 px entre 761 et ~1000 px) est corrigée par le seuil de 1100 px, 140 tests de l'accueil relancés, verts.
  `tests/grand-ecran.spec.js` a maintenant 23 tests. Captures finales : `captures/lot75/final/` et `captures/lot75/planche.png`
  (envoyée à l'utilisateur) ; script `captures75.js` dans le dossier temporaire de la session du 18 nov. Remarque laissée :
  en 1920 px, l'accueil sans quêtes (« Changer de parcours ») garde un grand vide entre le texte et Vini (voulu par un test).
  Ce qui suit est l'entrée d'avant, gardée telle quelle. Question de l'utilisateur
  (écran de 1920 px) : « pourquoi les pages ne prennent pas toute la largeur ? très dérangeant ». Maquette faite sur le vrai
  site (`captures/maquette-grand-ecran/` du dossier principal, hors Git : `grand-ecran.css`, `planche.png`), validée
  « Oui, ce sera le 75 ». Copie `Documents\coach-dj-lot75`, branche `lot-75-grand-ecran`, partie d'`origin/main` =
  `97cc85c`, puis **mise à jour le 18 nov. sur `origin/main` = `4946b84` (lot 74 publié)** : avance rapide, les
  changements du 75 remis par-dessus, conflits résolus en gardant les deux blocs (74 puis 75 à la fin de `styles.css` ;
  attention, la fusion avait perdu l'accolade qui ferme la dernière règle « téléphone » du 74, remise à la main).
  Serveur `coach-dj-lot75` (port 8779). **Ce qui
  change** : un bloc « Lot 75 » à la fin de `styles.css`, rien d'autre (aucun JavaScript). Au-dessus de 1600 px de large
  seulement : `.wrap.app` à 1648 px (1600 de contenu), en-tête et pages alignés ; accueil en deux colonnes (étape + quêtes,
  seulement quand les quêtes s'affichent) ; Comprendre sur 7 colonnes ; Ma table schéma + explication côte à côte ;
  Mes progrès (badges à droite) ; Ma musique (le morceau qui joue à gauche, collant) ; S'entraîner (défi et cartes à
  droite) ; et la table des niveaux agrandie en deux paliers : `zoom:1.2` dès 900 px de haut, `zoom:1.3` dès 1000 px
  (mesuré le 18 nov. avec la table du lot 74 pendant de vraies parties ; pire cas, chapitre 5 niveau 1 : en 913 px de haut,
  la hauteur d'une fenêtre Chrome normale sur un écran 1920 × 1080, les pads de B finissent à 881 px en ×1,2 ; en ×1,3 ils
  dépassaient ; en 880 px de haut, même ×1,2 dépasse). Tests neufs : `tests/grand-ecran.spec.js` (15 tests : largeurs,
  colonnes, fader et crossfader à la souris sous le zoom, LANCE B visible pendant une partie en 1920 × 1080 et en
  1920 × 913 (chapitres 1 et 5), rien ne change en 1366 et 1536 px, pas de zoom en 1600 × 880, colonne centrée en 2560 px).
  Captures : `captures/lot75/` de la copie (`f1920x1080-*`, `f1920x913-*` après la fusion). Avant la fusion : 832 tests sur
  832, **gardien du 18 nov. : feu orange, aucun blocage** (sa remarque principale, le seuil de 1000 px trop haut pour une
  fenêtre normale, est réglée par le palier à 900 px). **Reste** : toute la suite sur la version fusionnée, un second
  passage du gardien, puis l'accord de l'utilisateur. Scripts de contrôle du gardien : `verif75.js` et `verif75b.js` dans
  le dossier temporaire de la session du 17 nov.
- **Lot 74 « La table en relief » (17 nov. 2026, nuit) : PUBLIÉ le 18 nov.** (« Oui, publie », après le second passage du
  gardien, feu orange sans blocage ; `origin/main` = `37cbb22`, avance rapide depuis `97cc85c`, puis cette note). Production
  vérifiée (Umami bloqué) : la nouvelle table sur djingood.fr, 392 px de haut, aucune erreur ; Journal Notion à jour. Demande : « cette
  partie fait cheap » (la table dessinée des niveaux), puis « un peu plus réaliste avec les contours, 3D ». Maquette v2
  validée (« Oui cette maquette elle est superbe ») : `captures/maquette-table-visuel/index.html` du dossier principal (hors
  Git ; v1 gardée dans `v1-index.html`). Copie `Documents\coach-dj-lot74`, branche `lot-74-table-relief`, partie
  d'`origin/main` = `97cc85c` (le lot 73, jamais commité, n'y est pas : les deux ajoutent un bloc à la fin de `styles.css`,
  à fusionner à la main). Serveur `coach-dj-lot74` (port 8777) dans `.claude/launch.json`. Captures :
  `captures/lot74/` de la copie. **Ce qui change (apparence seulement, mêmes identifiants, même fonctionnement)** : bloc
  « Lot 74 » à la fin de `styles.css` (couleurs `--t-*` dans `:root`) ; potards en relief (`js/controles.js` : ombre, jupe
  crantée, tête bombée, aiguille de r = 4 à 17, `KNOB_R`) avec les dégradés `#kJupe` / `#kTete` (`svg.kdefs` dans
  `index.html`) ; PLAY de A en icône SVG, casque en icône SVG au lieu de l'émoji 🎧 ; LANCE B devient un PLAY rond
  (`class="rb launch"`, texte dans un `<span>`) : bleu tant que le niveau s'en sert, dôme allumé quand on peut appuyer ;
  vumètres en petites lampes (`<b>` autour du `<i>`) ; écran du BPM (`js/commandes.js` n'écrit plus que le nombre, « BPM »
  vient du CSS, « – – – » quand la platine ne joue pas). Disposition : lettre de la platine dans le coin, écran du BPM
  au-dessus du tempo, CUE au-dessus de PLAY et les pads à côté (en miroir sur B), au set CUE et PLAY côte à côte. Une
  commande éteinte perd sa lumière de couleur (opacité .42, plus de gris). **Hauteur** : 392 px au lieu de 460 ; en
  1366 × 768 pendant une partie, LANCE B, les pads et le crossfader se voient (avant, pads et crossfader étaient sous le bas
  de l'écran ; au set, LANCE B aussi). Sur un écran de moins de 820 px de haut, le nom « LANCE B » sous le bouton se cache
  pendant la partie (la bulle de Vini le dit), et le bouton garde son nom (`aria-label="LANCE B"`). **Gardien du
  17 nov. : feu rouge** (819 tests verts ; l'anneau blanc du geste à faire, une ombre de 3 px, était caché par la bague des
  boutons ronds autour de LANCE B ; plus l'onglet des pads au contour orange ou bleu, la molette tenue pas blanche, le nom de
  LANCE B perdu pour un lecteur d'écran). **Tout corrigé** : l'anneau du geste est un `outline` au-dessus de tout dans la
  table (`.table3 [data-g].focus`, décalé de 8 px autour des boutons ronds) ; 88 tests de la table verts ensuite. **Second passage du
  gardien : feu orange, aucun blocage** (819 tests sur 819 ; restent deux détails d'apparence : la pastille « B » sur le coin
  de l'anneau de la molette de B, et le CUE casque sans relief quand il porte l'anneau, déjà le cas avant). **Reste** : un essai avec la vraie FLX4 (points 4, 23, 32 et 37 de
  `tests/CHECKLIST-FLX4.md`), pas encore fait. **Suite** : le lot 75 « Le grand écran » (copie `Documents\coach-dj-lot75`), à
  fusionner par-dessus.
- **Question du 17 nov. (devenue le lot 75, copie `Documents\coach-dj-lot75`)** : « pourquoi les pages ne prennent pas toute la largeur ? » (écran de
  1920 px). Raison : `.wrap.app > :not(.top){max-width:1012px}` et l'en-tête à 1280 px (lot 61, pensé pour 1366 px). Piste
  proposée : une mise en page grand écran page par page (pas juste enlever la limite), avec une maquette en 1920 × 1080.
- **Lot 72 « Ma musique » (16 nov. 2026, soir) : PUBLIÉ le 16 nov.** (« Oui, publie », après le gardien orange sans
  blocage ; `origin/main` = `7f1f9b1`, avance rapide depuis `c1a794b`, puis cette note). Production vérifiée (Umami bloqué) :
  onglet « Ma musique » (`#musique`), offre gratuite annoncée, collection d'exemple, fiche, bouton retour, `#vrai`, CGV du
  16 nov., aucune erreur. **Pour reprendre, lire ce CLAUDE.md** (= copie `Documents\coach-dj-lot72`). Pas encore fait : un essai
  par l'utilisateur sur sa vraie collection (dans le site en ligne). Copie `Documents\coach-dj-lot72`, branche
  `lot-72-ma-musique` (partie d'`origin/main` = `c1a794b`). Demande de l'utilisateur : refaire « Passer au vrai » (nom qui ne
  dit rien, interface qui ne donne pas envie, pas de filtres, « Une autre paire » sans retour, pas de favoris) ; maquette
  validée (« Oui, lance le lot » ; `captures/maquette-ma-musique/` du dossier principal, hors Git). **L'onglet s'appelle
  « Ma musique »** (adresse `#musique`, nom interne `vrai` et vue `vReal` gardés, `#vrai` marche encore) ; renommé partout
  (onglet, accueil et parcours, fenêtre Pro, avis des testeurs, présentation, CGV, README, `api/mails.js`, `coach.html`).
  Tout est dans `js/rekordbox.js` (réécrit) : « Mes morceaux » (toute la collection, recherche, styles en un clic, filtres
  rangés derrière « Filtres » : tempo à deux curseurs, tonalité, playlist rekordbox, ajoutés depuis moins d'un mois, jamais
  joués, favoris ; pastilles des filtres choisis ; tri ; 100 morceaux puis « Afficher plus ») ; la fiche « Ce qui va avec »
  (`#musique/morceau/<clé>` : partenaires notés sur 100 avec `rbScore`, pourquoi, difficulté, **technique conseillée** :
  swap des basses, « caler, puis swap » (ch. 5 niv. 3), filtre qui ouvre (Camelot +2), écho out (tempos à plus de 3 %) ;
  ambiance garder / monter / calmer, même style, même tempo ; « Écouter » = recherche YouTube) ; « Préparer la transition »
  (`#musique/paire/<A>/<B>` : platines A orange et B bleue, technique, « M'entraîner sur le site » = `goLesson`, « Voir le
  tuto » si `tutosOn()`, missions dont la 5e suit la technique, « Précédente », liste à cocher) ; « Mes favoris »
  (morceaux et paires, avec où on en est) ; « Vus récemment » ; paire du jour en petit bouton. Le bouton retour du navigateur
  marche (une adresse par page, `mmRoute` appelé par `setView`). L'export rekordbox est maintenant lu avec la date d'ajout,
  le nombre de lectures et les playlists (`rbParse` → `{ morceaux, playlists }`) ; collection d'exemple refaite (24 morceaux
  inventés). Chaque morceau a une clé (empreinte FNV-1a de titre + artiste, `rbCles`), stable d'un import à l'autre.
  Données : `coach-collection` passe à `{ v: 2, n, t, p }` (l'ancien format est relu, avec « Réimporte ta collection… ») ;
  `coach-missions` passe à `{ v: 2, total, paires: { 'clé>clé': missions faites }, ok: [paires validées] }` (l'ancienne paire
  en cours est reprise ; `cptPoids` lit les deux) ; nouveau `coach-musique` (`{ fav, favP, vus, offerte }`, dans `CPT_LOCAL` :
  favoris et vus récents restent sur l'ordinateur, comme la collection, **écart voulu avec la maquette** qui les disait « sur
  ton compte »). Statistiques : `ma-musique-fiche`, `ma-musique-paire`. **Sans abonnement (`mmOfferte = true`, en haut de
  `js/rekordbox.js`) : l'import et la fiche d'UN morceau sont offerts, le reste ouvre la fenêtre Pro. CHOIX DE L'UTILISATEUR
  le 16 nov. 2026 (« Oui, on l'offre »)**, écrit dans le gratuit de `cgv.html` et de `presentation.html` (faux = toute la
  page dans Pro, comme avant). Tests : `tests/musique.spec.js` (39, remplace `vrai.spec.js`), et mis à jour : `site`,
  `vini-partout`, `quiz`, `decoupe`, `parcours`, `compte`, `captures.js`, `images-presentation.js` (`img/vrai.jpg` refaite :
  la fiche d'un morceau). Pour voir la page : configuration `coach-dj-lot72` de `.claude/launch.json` (port 8773, `--tests`).
  **Gardien, 1er passage : feu rouge (811 tests verts), CORRIGÉ** : HTML fabriqué par `mmH` (échappe tout par défaut) ;
  la collection d'exemple ne consomme plus la fiche offerte (`rbExemple`, `ex: true` dans `coach-collection`) ; bandeau
  juste quand la fiche offerte n'est plus dans la collection ; « M'entraîner sur le site » = `goLesson(…, true)` ;
  téléphone (avant l'import, paires sur deux lignes) ; lignes « Fiche » de Vus récemment ; « Même tempo » ≤ 0,5 % ;
  pluriels ; curseurs du tempo séparables ; dates impossibles refusées ; paire du jour sans `rbBuild` ; apostrophes et
  espaces insécables (`mmFr`) ; compteur des favoris ; étape « Ma musique » de l'accueil ouverte si `mmOfferte`.
  Tests des fichiers touchés : tous verts (musique 39, site, vini-partout, quiz, decoupe, parcours, compte). Essai avec le
  vrai export de l'utilisateur (`audio-essai/rekordbpx.xml`) : 1060 morceaux en 0,27 s, 21 playlists, dates et lectures lues,
  fiche en 0,15 s, aucune erreur. **Gardien, 2e passage : feu orange, aucun blocage, 818 tests sur 818.** Ses remarques,
  corrigées ensuite (209 tests des fichiers touchés verts) : « M'entraîner » vers un chapitre encore fermé (ch. 5) =
  `niveauVisite` ; `aria-pressed="false"` (et non vide : `mmVal` écrit les booléens) ; CGV « en vigueur au 16 novembre 2026 »
  (à changer si la publication se fait un autre jour) ; statistiques `ma-musique-*` sans la collection d'exemple ; champ `ex`
  noté dans les clés. **À dire à l'utilisateur avant de publier : la règle du gardien « textContent, jamais innerHTML »
  devient « HTML seulement par mmH et mmMet » (lui seul peut l'accepter) ; favoris et vus récemment sur l'ordinateur
  seulement.** Tout a été dit à l'utilisateur ; son « Oui, publie » vaut accord pour la nouvelle règle du gardien.
- **Lot 71 « Piste sur téléphone » (16 nov. 2026, nuit) : PUBLIÉ le 16 nov.** (« oui » ; gardien orange sans blocage,
  795 tests sur 795 ; `origin/main` = `1b491c9` puis cette note). Production vérifiée (Umami bloqué) : phrase à 126 px sur une
  piste de 190 px (téléphones de 390 et 360 px), 200 px sur 210 (ordinateur), « Drop » écrit partout, aucune erreur.
  Signalé par le gardien, pas fait : sur téléphone, en démo, le nom d'un repère de la piste B (« LANCE B »…) est écrit à
  200 px, sous le bas de la piste, dans tous les chapitres (défaut ancien), à proposer.
  Détail du lot : Suite du lot 70 (« tu peux régler le souci ? ») :
  sur téléphone (piste de 190 px), « B si tu le lances maintenant » était écrit à 200 px, sous le bas de la piste ; il passe
  entre les pistes A et B quand il n'y a pas de place dessous (`js/piste.js`, branche `l.wave`, `dessous`) ; sur ordinateur,
  rien ne change. « Drop » de B en pointillé s'affiche dès que le mot tient (au lieu de 46 px de place minimum), avec moins
  de marge quand le bloc est coupé par le bord : visible sur un écran de 360 px. Branche `lot-71-piste-telephone` (partie
  d'`origin/main` = `96f1f98`), copie `Documents\coach-dj-lot69`. Tests : 3 de plus dans `tests/piste-ch3.spec.js` (ils
  échouent sur l'ancienne version). Captures : `captures/lot71/` (hors Git). Les noms des blocs (niveaux 2 et 3 plus faciles)
  ne sont pas touchés.
- **Lot 70 « Piste du chapitre 3 » (15 nov. 2026, soir) : PUBLIÉ le 15 nov.** (« oui » = gardien puis publication sans
  blocage ; `origin/main` = `7cb1069`, avance rapide depuis `60ddb02`). Production vérifiée (Umami bloqué) : nouveaux
  `niveaux.js`, `piste.js`, `parcours.js`, `midi.js` servis, piste des 4 niveaux du chapitre 3 dessinée sans erreur.
  **Pour reprendre, lire ce CLAUDE.md** (= copie `Documents\coach-dj-lot69`, branche `lot-70-piste-ch3`). Demande de l'utilisateur (capture) : au
  chapitre 3, « les bandes des sons ne sont pas pareilles que sur tous les autres du site, fais en sorte qu'ils aient tous le
  truc de base ». La piste du chapitre 3 dessinait des formes d'onde (`waveTk.envA/envB`) ; elle dessine maintenant les mêmes
  blocs arrondis que les autres chapitres, tirés de la structure des morceaux : `ch3BlocsA(l)` / `ch3BlocsB(l)` (fin de
  `randomizeRead` dans `js/niveaux.js` ; « Corps » plein, « Break », « Outro », « Outro (mélodie) » pâles ; B : « Intro »,
  « Intro (mélodie) », « Intro (avec basse) », « Drop » plein et prolongé). Avant le lancement, B est en pointillé là où il
  tomberait (« B si tu le lances maintenant », à droite de MAINTENANT) : aucun repère du bon moment, comme avant. La piste ne
  dépend plus de `waveTk` (qui sert encore au son). Textes : « Lis la piste » (étiquette, bulle, aide), consignes des niveaux
  1, 2 et 4, notes de fin, sous-titre du chapitre « Intros, breaks, mélodies », quiz `c0b` « Dans rekordbox, sur la forme
  d'onde… » (identifiant inchangé). Le guide `phrase-musicale-32-temps.html` parle de la forme d'onde du logiciel DJ : gardé.
  Branche `lot-70-piste-ch3` (partie d'`origin/main` = `60ddb02`), même copie `Documents\coach-dj-lot69`. Tests :
  `tests/piste-ch3.spec.js` ; 80 tests liés verts. Captures avant / après : `captures/lot70/` (hors Git, `avant-apres.png`).
  **Gardien : feu orange, aucun blocage, 792 tests sur 792.** Repris : l'étape ch3 du parcours (`js/parcours.js`, « Lire la
  structure des morceaux… ») et « Pendant le niveau » (`js/midi.js`, « ou lis la piste ») parlaient encore de formes d'onde.
  Laissés : le badge « Lecteur d'ondes » ; sur téléphone (piste de 190 px), « B si tu le lances maintenant » ne se voit pas
  (déjà le cas avant) ; les noms des blocs rendent les niveaux 2 (« Break » écrit) et 3 (« Intro (mélodie) » commence au
  temps 48, le moment du geste) plus faciles qu'avec les formes d'onde : à dire à l'utilisateur.
- **Lot 69 « Calage plus court » (15 nov. 2026, soir) : PUBLIÉ le 15 nov.** (« 2 » = publier si le gardien ne bloque rien ;
  `origin/main` = `792cc5a`, avance rapide depuis `28732d8`, la note `1a3f6f9` est partie avec). Production vérifiée
  (Umami bloqué) : `CAL_ECOUTE` 4, `CAL_PAUSE` 2, fins 124/48/60/60/76/76/76, niveau 5 départ 32 / B au temps 36, aucune
  erreur. **Pour reprendre, lire ce CLAUDE.md** (= copie `Documents\coach-dj-lot69`). Notion : texte donné à l'utilisateur. Demande de l'utilisateur : « le chapitre 5, le
  premier exercice est beaucoup trop long, la musique est trop longue par rapport à ce qu'il faut faire ; vérifie que tout
  l'exercice ne soit pas trop long ». Copie `Documents\coach-dj-lot69`, branche `lot-69-calage-court` (partie de
  `lot-67-mail` = `origin/main` + la note locale `1a3f6f9`, qui partira avec), `node_modules` relié à la copie lot 65 ;
  tests : `DJ_PORT=8830 npx playwright test`. Niveau 1 (`js/calage.js`) : on répond après 4 temps d'écoute (`CAL_ECOUTE`,
  avant 8), l'écoute suivante part 2 temps après la réponse (`CAL_PAUSE`, avant 4), la démo laisse 6 temps par écoute
  (`CAL_ECOUTE_DEMO`) ; la barre de progression avance à chaque réponse (`js/niveaux.js`, branche `cal` de `frame` ; avant,
  elle était calée sur 108 temps et s'arrêtait à la moitié) ; `end: 124` reste comme filet. Un joueur qui répond tout de
  suite : 66 temps (32 s) → moins de 45 temps (~19 s). Niveaux 2 à 7 : fins 64/84/84/80/80/80 → 48/60/60/76/76/76, et au
  casque B part au temps 36 (départ 32) au lieu de 20 (départ 16), entrée toujours au temps 64 (début de l'outro de A).
  Démos mesurées : 31/23/33/33/31/31/31 s → 22/16/21/21/21/29/29 s. Seuils et temps laissés pour caler inchangés (la
  part du temps calé se mesure sur moins de temps : 20 à 24 temps au lieu de 36 à 48). Tests : `tests/plus-court.spec.js`
  (fins du chapitre 5, règle « ≤ 16 temps entre la fin du temps pour caler et le geste, ≤ 12 après », quiz joué par un
  robot en moins de 45 temps, barre 0/20/40/60/80 %). **Gardien : feu orange, aucun blocage, 789 tests sur 789** (robot
  parfait : 3 étoiles aux niveaux 2 à 7, démo du niveau 5 entrée au temps 64,03). Repris : à la fin de la démo du niveau 1,
  la barre redescendait (~43 %) → `frame` s'arrête si `calFrame` a fini la partie, barre à 100 % (test dans
  `calage.spec.js`). Choix de l'utilisateur (« 2 ») : publier sans essai sur la table. **À essayer par lui sur sa FLX4**
  (point 27 de la checklist : niveaux 2 à 4 notés sur 20 à 24 temps, moins de temps pour se rattraper).
- **13 nov. 2026, 2 h 05 : LE MAIL PAR BREVO MARCHE EN VRAI** (« C'est bon ça fonctionne » : mail « Salut … ! » reçu sur
  l'adresse `+essai1`, bouton cliqué). Deux blocages réglés chez Brevo pendant la nuit, à se rappeler : 1. Nathan avait
  créé des **clés SMTP** (`xsmtpsib-`) au lieu d'une **clé API** (`xkeysib-`, onglet « Clés API », copiée dans la fenêtre
  qui suit « Générer » : la liste n'en montre qu'un bout) → Brevo répondait 401 « Key not found » ; 2. **Sécurité → IPs
  autorisées → « Blocage d'adresses IP non autorisées » : désactivé pour les clés API** (laissé actif pour SMTP, qui ne
  sert pas) → sinon 401 « unrecognised IP address » (Vercel change d'IP). Changer `BREVO_CLE` dans Vercel demande un
  Redeploy. Publié en plus (`28732d8`, « oui ») : `api/lien.js` renvoie la raison de Brevo (`code`, `detail`, jamais la
  clé) et enlève les espaces autour de la clé ; diagnostic : `curl -X POST -d '{"mail":"<adresse avec compte>"}'
  https://djingood.fr/api/lien` (envoie un vrai mail, compte dans les 3 de l'heure ; une adresse sans compte → 404 sans
  envoi). Conseillé à Nathan : supprimer les clés SMTP inutiles, double authentification sur Brevo, « Nom public » du
  projet Firebase = DJingood, effacer le compte d'essai `+essai1`. À suivre dans Umami : `lien-envoye` (`par: brevo`) et
  `ordi-depuis-lien` comparé à `lien-ordi-envoye` (avant : 6 envoyés pour 1 ou 2 ouverts, du 8 au 12 nov.).
- **LOT 67 PUBLIÉ le 13 nov. 2026 vers 1 h 25** (« oui met ») : `origin/main` = `078ff22` (avance rapide depuis `6543764`).
  Production vérifiée : `POST /api/lien` sans adresse → 400 (les deux clés sont lues), page sans erreur sur ordinateur et
  téléphone (Umami bloqué), Pro toujours allumé. **Reste : le vrai essai de Nathan** (navigation privée, adresse `+essai1`,
  mail « Salut … ! » + bouton violet, bouton qui mène à `https://djingood.fr`), puis `lien-envoye` `par: brevo` dans Umami.
  Conseillé aussi : le « Nom public » du projet Firebase = DJingood (son essai d'avant publication montrait
  « project-613784014718 » partout dans le mail de Firebase, qui reste le secours). **Pour reprendre, lire ce CLAUDE.md**
  (= copie `Documents\coach-dj-lot67`, branche `lot-67-mail`) ; cette note est à envoyer avec la prochaine publication.
- **Lot 67 « Le mail qui arrive » repris le 13 nov. 2026** (« Oui, lance le lot 67 », choisi comme priorité : Umami du 8 au
  12 nov. = 6 liens pour l'ordinateur envoyés, 1 ou 2 ouverts). Version en ligne (lot 68, Pro ouvert, + la note `cd68984`)
  fusionnée dans `lot-67-mail` (copie `Documents\coach-dj-lot67`, commit `e8731b7`), **sans conflit** ; aucun nouvel
  endroit n'envoie de lien (seul `index.html` charge `js/compte.js`). **786 tests sur 786** (`DJ_PORT=8811`, quatre
  morceaux `--shard=N/4`). **Réglages Vercel faits par Nathan le 13 nov.** : `BREVO_CLE` (et `BREVO_LISTE`) déjà là
  (vérifié : `POST /api/mails` répond 401 et non 503), `FIREBASE_COMPTE` ajouté (compte de service `djingood-liens`, pas
  `firebase-adminsdk` ; fichier `.json` plus dans ses Téléchargements). Pas de Redeploy : la publication du lot 67 les
  prendra. **Après la mise en ligne** : vérifier `POST /api/lien` (sans adresse → 400, pas 503), puis son vrai essai
  (étape 5 de `MAILS.md`, adresse `+essai1`, bouton qui mène à `https://djingood.fr`, `lien-envoye` avec `par: brevo`).
  **Gardien du 13 nov. : feu orange, aucun blocage** (183 tests des fichiers touchés, fusion propre, rien du lot 68 perdu).
  Repris : un 429 qui ne vient pas de nous (protection de Vercel) passait pour « 3 liens déjà envoyés » → `cptLienBrevo`
  ne lève `CPT_LIEN_TROP` que si le corps dit `erreur: 'trop'`, sinon Firebase prend le relais (test qui échoue sur
  l'ancien code). **Si Umami ne montre que `par: firebase`** : regarder d'abord dans Brevo, Sécurité → « IP autorisées »
  (Brevo peut bloquer les IP inconnues, et celles de Vercel changent), puis l'envoi « transactionnel » et l'expéditeur
  `noreply@djingood.fr`. Laissés : un envoi compte dans les 3 de l'heure même si Brevo refuse (le lien part alors par
  Firebase, le message reste vrai) ; au-delà de 8 s, deux mails possibles ; conseiller la double authentification sur Brevo.
- **Lot 68 « La découpe » (10-11 nov. 2026) : 3 exercices gratuits, tout le reste dans Pro. FAIT. Pro ALLUMÉ le 11 nov. (`PRO_PRET = true`, CGV datées du 11 nov.), « mets tout en ligne ». **PUBLIÉ le 11 nov. vers 15 h** (`origin/main` = `6543764`, gardien orange sans blocage, 3 réglages Stripe réels dans Vercel). Production vérifiée (nouveau visiteur : 3 niveaux libres, cadenas Pro, prix sur la présentation). **Essayé par l’utilisateur avec son compte : « j’ai le mois offert, ça marche »** ; il a envoyé le mail d’information aux comptes d’avant (texte : `marketing/mail-mois-offert.md` du dossier principal).**
  Branche `lot-68-decoupe` (partie d'`origin/main` = `7a198a7`), copie `Documents\coach-dj-lot68` (git worktree,
  `node_modules` relié par jonction à la copie lot 65 ; tests : `DJ_PORT=8820 npx playwright test` ; essai et captures :
  `node captures/lot68/essai.js` avec le serveur de la copie sur 8820, hors Git). **Numéroté 68 parce qu'une autre session
  avait déjà pris 66 (`lot-66-pro-reel` : allumer Pro en vrai, infos légales de `cgv.html` / `mentions-legales.html`, non
  commité au 11 nov.) et 67 (`lot-67-mail` : le lien de connexion par Brevo).** Les deux toucheront aussi `cgv.html` et
  peut-être `js/pro.js` : fusionner avec soin.
  - **Décision de l'utilisateur (10 nov., remplace « rien de ce qui existe ne passe en Pro » du 6 nov.)** : 2 ou 3 exercices
    simples pour comprendre le concept, tout le reste payant. Maquette validée (« Oui, la maquette », puis « Oui, lance le
    66 ») : `captures/maquette-pro-decoupe/` (dossier principal, hors Git). Les 3 questions restées sans réponse ont été
    réglées comme conseillé : Comprendre entièrement gratuit, un mois de Pro offert aux joueurs d'avant Pro, défi du jour et
    un tuto gratuits.
  - **Gratuit** : chapitre 1 niveaux 1 à 3 (Le bon moment, Le fader, La coupure sèche), Mode Expert compris ; Comprendre ;
    le défi du jour (il ne tire que les niveaux gratuits) ; le tuto « Le fondu au fader ». **Pro** : les 40 autres exercices
    (chapitre 1 niveaux 4 à 7, chapitres 2 à 7), le Mode Expert ailleurs, variations / à l'oreille / mini-set / quiz éclair,
    Passer au vrai, 10 tutos.
  - **Un seul interrupteur, `js/pro-pret.js`** (nouveau, chargé juste après `stats.js`) : `PRO_PRET` y a été déplacé depuis
    `js/pro.js`, parce que `presentation.html` le lit aussi (le prix n'y est écrit que quand Pro est ouvert : classes
    `.si-pro` / `.sans-pro`, `.avec-pro` sur `<html>`). Avec Pro allumé, l'onglet Tutos se montre aussi (`tutosOn`, et
    `pro.js` le rend visible à la fin de son chargement). Pour essayer : `?pro=1`.
  - `js/niveaux.js` : `NIV_GRATUITS` (3), `proBloque()` (Pro allumé et pas abonné), `niveauGratuit`, `niveauPro(n, i)`,
    `chapitrePro(n)`, `proNbExercices()` (40) ; cartes `.etat-pro` (cadenas violet, pas grisé ; il
    passe avant le cadenas gris de la progression), chapitres `.chap.pro` (« Pro · 7 niveaux », ouvrent la fenêtre Pro),
    ligne `#proNiv` sous les niveaux, étiquette « Gratuit » sur Comprendre (`#cpBlocGratuit`) ; un niveau de Pro affiché
    (`proIci`) : « Continuer avec Pro » (`#startBtn.pro`), pas de démo, pas de Mode Expert, pas de position de départ
    (`updateSetup`, midi.js), `startRun` et le bouton ouvrent la fenêtre Pro avant toute fiche ; `setChapter` refuse un
    chapitre de Pro ; `finEssai` : la **première** réussite (2 ★) du niveau 3 → « Ta première transition ! », bloc `#rPro`
    (les 4 niveaux suivants, puis les chapitres), un seul bouton `#rProGo` « Continuer avec Pro », stat `essai-fini`.
    « Niveau suivant » vers un niveau de Pro ouvre la fenêtre Pro (demarrage.js).
  - `js/pro.js` : `proOuvre(id, q)` (q = `{ n, i }`, `{ chap }`, `{ vue: 'entrainer' | 'vrai' }`, `{ fin: true }`) →
    `proPour` écrit en haut d'où l'on vient (`#proContexte` : « Pour jouer « L'écho out » »…) et retient ce qu'on voulait
    (`djingood-pro-voulu`, que « Bienvenue dans Pro » propose ensuite : `proSuite`). Fenêtre réécrite (index.html) : les
    7 chapitres, les tutos, l'entraînement et Passer au vrai ; « Le reste reste gratuit » retiré ; « Ce que tu débloques »
    = les chapitres. **Règle : jamais pousser à payer avant d'avoir joué** (`proAJoue` : une étoile ou un record Expert) :
    sinon `#proEssai` « D'abord, essaie avec ta table » (ordinateur : « Jouer le niveau 1 (gratuit) » ; téléphone : le lien
    pour l'ordi) et « Passer à Pro quand même ». `proRafraichit` redessine tout à chaque réponse de Stripe.
  - **Mois offert aux comptes DÉJÀ CRÉÉS** (règle de l'utilisateur du 11 nov. : « les comptes déjà enregistrés ont un mois
    offert, chaque nouveau compte n'a accès qu'à quelques exercices ») : c'est `api/pro.js` qui décide. Il lit la date de
    création du compte chez Firebase (`accounts:lookup` avec le jeton du joueur et la clé publique du site, fonction
    `creation`, remplaçable par les tests), la compare à `FONDATEURS_AVANT` (réglage Vercel `PRO_FONDATEURS_AVANT`, date ISO ;
    sinon la fin du 11 nov. 2026, heure de Paris : **date confirmée par l'utilisateur le 11 nov. (« Oui, le 11 novembre »)**, plutôt que le jour du lancement ; **si on la change, changer aussi la phrase de `cgv.html`**), et répond
    `offert: true` dans `etat` pour un compte d'avant la limite jamais abonné. Sans compte, pas d'offre. Côté site,
    `proFondateur()` = Pro allumé, pas abonné, `proEtat.offert` (gardé dans `coach-pro`) pour ce compte ; message `#fond` une
    seule fois (`coach-fondateur` = '1', suit le compte ; pas par-dessus une autre fenêtre ni une partie), stat
    `fondateur-vu` ; ensuite la fenêtre Pro garde l'offre (`#proFond`, bouton « Prendre mon mois offert »). `api/pro.js` :
    `payer` avec `essai: true` → essai de 30 jours, `payment_method_collection: 'if_required'`,
    `trial_settings.end_behavior.missing_payment_method: 'cancel'` (sans carte, ça s'arrête tout seul, rien n'est prélevé) ;
    403 `essai-reserve` pour un compte créé après la limite, 409 `essai-deja` s'il a déjà eu un abonnement, quel qu'il soit
    (`dejaAbonne`) ; `etat` renvoie `essai`
    (« Mois offert jusqu'au … » dans Mon compte). Retour de Stripe sur `#apprendre` ; la case dit « l'accès à DJingood Pro ».
    **Ces réglages d'essai n'ont PAS été essayés sur le vrai Stripe** (voir le point suivant) : seulement avec le faux Stripe
    des tests.
  - ⚠️ **Le 11 nov., le fichier privé de la clé de TEST (hors de tout dépôt, voir les notes privées de la copie lot 59)
    contenait une clé réelle.** Signalé à l'utilisateur. Ne lancer aucun script Stripe d'essai avant de l'avoir vérifié
    (sans afficher la clé : elle doit commencer par la marque des clés de test).
    **Vérifié le 11 nov. à midi, en lecture seule** (après « j'ai activé le compte et mis la nouvelle clé dans le fichier ») :
    il n'y a plus de fichier de clé de test, et le fichier de la clé réelle n'a pas bougé depuis le 10 nov. au soir : c'est
    toujours la clé de son **ancien** compte Stripe (paiements réels activés, libellé DJINGOOD, site djingood.fr, nom public
    de l'autre projet, 0 produit), **pas celle du compte DJingood à part**. Aucune nouvelle clé trouvée sur le PC. Rien créé.
    Script de vérification (il n'affiche ni la clé ni les identifiants, seulement oui/non) : à refaire dès qu'il dit l'avoir collée.
    **Puis sa décision (11 nov.) : « Celui-ci, je le renomme »** : on garde cet ancien compte (déjà activé), il met lui-même
    « DJingood » comme nom public. Script prêt, hors Git : `node captures/stripe-reel/installe-reel.js` (regarde seulement)
    puis `--creer` (seulement avec son accord) : produit « DJingood Pro » (description = tout DJingood), prix 4,99 €/mois et
    49,99 €/an (lookup_key `djingood_pro_mois` / `djingood_pro_an`, identifiants dans le dossier privé de l'utilisateur,
    `stripe-live-prix.json`), portail client, moyens de paiement (carte + Apple Pay + Google Pay ; Klarna, Amazon Pay, Link,
    Bancontact… à éteindre), puis deux pages de paiement ouvertes et refermées (normale, et mois offert sans carte : ce sera
    le premier essai des réglages du mois offert sur le vrai Stripe). Il refuse de créer tant que le nom public n'est pas
    DJingood. Premier passage (regarder seulement) : nom public pas encore changé, aucun produit, **pas de portail client
    par défaut en réel** (Stripe ne le crée qu'au premier « Enregistrer » dans Paramètres → Facturation → Portail client).
    **FAIT le 11 nov. vers 13 h (« Oui, c'est fait, crée »)** : l'utilisateur a renommé le compte « DJingood » (nom public et
    nom du compte ; dans son organisation Stripe « Djingood », le compte activé est celui rangé SOUS l'organisation ; un
    autre compte « DJingood » à part, « Autres comptes », est l'essai du 9 nov. : inutile, ne pas le supprimer sans raison)
    et créé une nouvelle clé secrète réelle de ce compte (l'ancienne a expiré). Créés en RÉEL : produit « DJingood Pro »,
    prix 4,99 €/mois et 49,99 €/an ; moyens de paiement réduits à carte, Apple Pay et Google Pay ; deux pages de paiement
    ouvertes puis refermées sans erreur, **dont le mois offert sans carte** (`trial_period_days` 30, `missing_payment_method:
    cancel`, `payment_method_collection: if_required`, case des conditions) : Stripe accepte ces réglages en réel.
    **Portail client réglé le même jour** (l'utilisateur a cliqué « Enregistrer », puis `installe-reel.js --creer`), relu :
    arrêter en fin de période sans remboursement, changer de formule entre les deux prix (annuel → mensuel en fin d'année),
    changer de carte, factures, liens CGV et confidentialité. **Stripe réel : tout est prêt.** **Vercel pas touché** : les trois réglages réels (`STRIPE_CLE`, `STRIPE_PRIX_MOIS`,
    `STRIPE_PRIX_AN`) ne se mettent que le jour où Pro s'ouvre (avec `?pro=1`, n'importe qui pourrait sinon payer pour de
    vrai) ; les identifiants des prix sont dans le fichier privé `stripe-live-prix.json`, jamais dans un fichier suivi.
  - Ailleurs : `parcours.js` (étape `essai` en tête pour Apprenti DJ et DJ confirmé sans abonnement, en Mode Expert ;
    `stagePro` ; l'accueil montre le niveau de Pro `#homePro`, « Continuer avec Pro », et `#homeDefi` « Ou fais le défi du
    jour (gratuit) » ; Vini le dit ; `goLesson` ouvre la fenêtre Pro pour un chapitre ou un niveau de Pro, sauf `visite`) ;
    `entrainement.js` (`PRAC_PRO`, cartes `.tr-pro` avec l'étiquette « Pro », `pracPool` sans les niveaux de Pro) ; `quiz.js`
    (quiz éclair → Pro) ; `rekordbox.js` (`#rbPro` à la place de l'import) ; `tutos.js` (un seul `gratuit`, bandeau
    `#proBandeauTitre`) ; `expert.js` ; `premiers.js` (`PP_PLAN_PRO` : chaque étape marquée « Gratuit » ou « Pro ») ;
    `cgv.html` (ce que Pro ouvre, le mois offert) ; `presentation.html` (prix seulement avec Pro, et « et le resteront »
    retiré dès maintenant) ; `confidentialite.html` (Stripe) ; styles à la fin de `styles.css` (section « Lot 68 »).
  - Tests : `tests/decoupe.spec.js` (nouveau, 21 avec les corrections du gardien) ; `pro.spec.js` (10 tutos fermés, `A_JOUE`, `essai`, retour sur
    `#apprendre`, 2 tests du mois offert) ; `tutos.spec.js` (un seul « Gratuit ») ; `site.spec.js` (`pro-pret` dans l'ordre).
  - **Pour ouvrir Pro (préparé le 11 nov., « Oui, on prépare »)** : les infos légales du lot 66 (copie `coach-dj-lot66`, jamais
    commitées là-bas) sont reprises à l'identique dans `cgv.html` et `mentions-legales.html` (lu sans toucher à cette copie ;
    le lot 66 n'a plus rien d'autre à fusionner). Reste entre crochets (choix de l'utilisateur) : `[nom et adresse du médiateur]` ; la date
    d'ouverture est remplie (11 novembre 2026). « Gratuit pendant la phase de test » (description d'`index.html`, 5 pages du guide) devient
    « Premiers exercices gratuits », vrai avant comme après. **Les tests ne dépendent plus de l'interrupteur** :
    `tests/serveur.js --tests` (lancé par Playwright) sert toujours `PRO_PRET = false`, les tests allument Pro avec
    `window.DJINGOOD_PRO` (test « L'interrupteur de Pro » dans `decoupe.spec.js`). Essayé : avec `PRO_PRET = true`, les 68
    tests de Pro, découpe, présentation et tutos passent. Jour J : le médiateur et la date dans `cgv.html`,
    `PRO_PRET = true`, tests, gardien, les 3 réglages réels dans Vercel, publication sur son accord (`STRIPE.md`, section 4).
  - **Gardien, premier passage (11 nov.) : feu rouge**, 752 tests sur 753 (l'échec, `pro.spec.js:148` « Bienvenue dans Pro »,
    repasse seul et sous charge : instable quand le PC est très chargé). Code jugé sain (Pro éteint : rien ne change).
    Bloquants, corrigés : le chemin du fichier privé de la clé Stripe était écrit dans ce CLAUDE.md (dépôt public : retiré) ;
    `coach-fondateur` et le champ `essai` de `coach-pro` manquaient dans « Clés localStorage », `pro-pret` dans l'ordre des
    fichiers. Remarques corrigées (un test chacune dans `tests/decoupe.spec.js`, « Corrections du gardien ») : après le
    paiement, « Bienvenue dans Pro » proposait un chapitre encore fermé par les étoiles (14 ★ au chapitre 1) et laissait le
    client au niveau 4 sans rien dire → `proSuite` dit ce qui manque et propose un niveau vraiment ouvert (`proChapOuvert`,
    `proChapAttente`), et la fenêtre Pro l'annonce avant de payer (« … (après 14 ★ au chapitre 1) ») ; le message du mois
    offert attend la réponse de Stripe quand un compte est connu (`proReponse` : sinon un abonné sur un nouvel ordinateur le
    voyait) ; texte blanc sur dégradé violet → orange vif = 3,3 de contraste → dégradé vers `--a-edge` (4,5 au moins) pour
    `#startBtn.pro`, `#homeCta.pro`, `.rpro-go` ; « 11 tutos aujourd'hui » et « 10 tutos » dans la même fenêtre → « 10 de
    plus » partout ; `confidentialite.html` ne renvoie plus vers `cgv.html` (encore des passages entre crochets) et sa date
    est à jour ; « Vérifier ma table » faisait jouer le swap (Pro) → sans abonnement, « Le fader » (`vfNivMusique`, verif.js).
    Remarque « le serveur croit le site pour le mois offert » : réglée le 11 nov. par la règle de l'utilisateur (date de
    création du compte vérifiée chez Firebase par `api/pro.js`, voir « Mois offert aux comptes déjà créés » plus haut).
    **Suite complète après toutes ces corrections et le mois offert (11 nov. midi) : 760 tests sur 760, 22 min.** Puis
    second passage du gardien le 11 nov. au soir (Pro allumé) : FEU ORANGE, 761 tests sur 761, aucun blocage ; pas de fusion avec le lot 66 (rien à reprendre). Vérifié ensuite : la clé publique Firebase n'est pas limitée au site (Google répond depuis un serveur), donc la date de création des comptes se lit bien depuis Vercel. Corrigé : « Gérer mon abonnement » ramène sur `#apprendre` (api/pro.js). Non bloquant, laissé : deux liens du guide (premiere-transition, caler-sans-sync) mènent à un niveau de Pro ; les anciens joueurs SANS compte perdent ce qu'ils avaient au-delà du niveau 3.
    **À faire par l'utilisateur avant la mise en ligne** : la checklist FLX4 au moins sur les niveaux 1 à 3 (le lot touche
    `midi.js` et `niveaux.js`). 132 tests des fichiers touchés verts après les corrections ; suite complète relancée.
- **Abonnement « DJingood Pro » et lot 56 « Tutos » (6-7 nov. 2026).** Question de l'utilisateur : mettre en place un
  abonnement, quelle plus-value, quel business model. Tout le fil (propositions, comparaisons de prix, chiffres) est dans
  `marketing/abonnement.md` (hors Git, dossier principal). **Ses décisions** : il a déjà un statut pour encaisser ;
  **rien de ce qui existe ne passe en Pro** ; Pro = du contenu nouveau ; **4,99 €/mois et 49,99 €/an** ; pas de test
  d'intérêt, on lance Pro directement. Il a refusé des chapitres Pro faits d'exercices de gestes (« à chaque fois tu veux
  juste apprendre à appuyer sur des boutons, c'est nul ») : **Pro = des tutos où Vini explique les différentes façons de
  faire une transition** (réverbe, écho, monter le son…) **et les techniques de boucle** (IN, OUT, une boucle de 32 temps
  laissée en fond…). Maquette d'un tuto validée le 7 nov. (« C SUPER ») : `captures/maquette-tutos/` (hors Git, dossier
  principal). Plan accepté (« oui go ») : **lot 56** l'onglet « Tutos » et la famille Les boucles (4 tutos), **lot 58**
  deux familles de plus (Les effets ; Le volume et les basses), **lot 59** le mode Pro (paiement Stripe, premier tuto de
  chaque famille gratuit, conditions de vente, mentions légales), lancement visé début janvier (numéros décalés d'un cran
  le 8 nov. : le lot 57 est devenu le remplacement de Play House, voir l'entrée « Lot 57 »). Les tutos restent cachés
  sur le site en ligne jusqu'à son accord.
  **Lot 57 « Nouvelle musique » PUBLIÉ le 8 nov. 2026** (commit `74602b7` sur `main`, « go enchaîne » puis « go » de
  l'utilisateur ; gardien : feu orange sans blocage, 666 tests verts) : « Dj » de Play House remplacé partout par les
  morceaux Pixabay. Production vérifiée (Umami bloqué) : « « Deep House » puis « Ambient House » · Pixabay », les extraits
  servis, `dj-a.mp3` en 404, aucune erreur. Aperçus à écouter dans `audio-essai\apercus\` de la copie `coach-dj-lot56`.
  **Lot 59 « DJingood Pro » fait le 9 nov. 2026, PUBLIÉ le même jour, ÉTEINT** (commit `ea5836c` ; branche `lot-59-pro`, copie
  `Documents\coach-dj-lot59`) : l'abonnement (fonction `api/pro.js`, écran Pro, cadenas, « Mon compte », pages légales à
  compléter, `STRIPE.md`). Voir l'entrée « Lot 59 ».
  **Stripe branché en MODE TEST le 9 nov. 2026 (« go mettre strip »), rien en ligne, tout marche avec un robot.**
  **Le dépôt GitHub est public : jamais d'identifiant Stripe (`acct_`, `prod_`, `price_`, `bpc_`, `pmc_`), de nom d'un autre
  projet de l'utilisateur ni de chemin de la clé dans un fichier suivi par Git** (feu rouge du gardien le 9 nov.). Tout ça est
  dans `captures/stripe/notes.md` de la copie lot 59 (hors Git).
  - Clé de test (standard, `sk_test_`) rangée dans un fichier de l'ordinateur hors de tout dépôt (lu par les scripts de
    `captures/stripe/`), jamais dans le chat. Piège : « Créer une clé » mène à « Sélectionner des autorisations » de
    l'**organisation** ; une clé d'organisation demande l'en-tête `Stripe-Context` que `api/pro.js` n'envoie pas : prendre
    « Révéler la clé de test » (clés standard).
  - Premier essai sur un ancien compte Stripe de l'utilisateur, ouvert pour un autre projet : la page de paiement affichait
    le nom de cet autre projet. **Il a créé un compte distinct « DJingood » dans son organisation Stripe** (site djingood.fr) ;
    c'est sa clé de test qui sert. La case des conditions marche sur ce compte sans rien régler.
  - `node captures/stripe/portail.js` (hors Git) : règle le portail par défaut par l'API :
    annuler à la fin de la période sans remboursement (avec la raison), carte, factures, nom et adresse, **changer de
    formule** (mensuel → annuel tout de suite, `always_invoice` ; annuel → mensuel à la fin de l'année payée,
    `schedule_at_period_end`), liens vers `cgv.html` et `confidentialite.html`. À refaire sur le compte réel (clé live).
  - **Moyens de paiement : la carte seulement** (accord de l'utilisateur, « oui »), comme le dit `cgv.html` : Stripe
    proposait tout seul Klarna, Amazon Pay, Satispay, Link… **`payment_method_types` est refusé par Stripe** (« no longer
    supported when creating a Checkout Session ») : ne pas le remettre dans `api/pro.js`. Réglé dans le compte par
    `node captures/stripe/moyens.js` (configuration par défaut : card, apple_pay, google_pay allumés, le reste
    éteint). En vrai : Paramètres → Moyens de paiement, à refaire (noté dans `STRIPE.md`).
  - `node captures/stripe/installe.js` (hors Git, relançable sans doublon) : produit « DJingood Pro » et prix
    `djingood_pro_mois` (4,99 €/mois) et `djingood_pro_an` (49,99 €/an), identifiants écrits à côté de la clé.
    Sur un autre compte : nouvelle clé dans le fichier, relancer ce script.
  - `node captures/stripe/serveur.js` (hors Git) : site + `api/pro.js` sur http://localhost:8774 (clés de test seulement ;
    localhost est autorisé par Firebase : l'utilisateur peut s'y connecter avec Google et payer avec la carte 4242).
    `ROBOT=1` : accepte le faux Firebase des tests (jeton signé par le serveur). Attention, il garde `api/pro.js` en mémoire :
    le relancer après une modification (tuer le node dont la ligne de commande contient `captures/stripe/serveur.js`).
  - `node captures/stripe/robot.js` : paie la formule mensuelle avec la carte 4242 sur le vrai Stripe (mode test), captures
    dans `captures/stripe/robot/`. **Résultat** : cadenas, fenêtre Pro, page de Stripe (prix, case des conditions avec notre
    texte), retour « Bienvenue dans Pro », 0 cadenas, « Mon compte » (« Au mois · renouvelé le 9 décembre 2026 »), portail
    de Stripe ouvert (« Modifier l'abonnement », « Annuler l'abonnement », carte, factures).
  - **Défaut trouvé et corrigé** : `api/pro.js` retrouvait l'abonnement par la recherche de Stripe,
    qui met jusqu'à une minute à voir un nouvel abonnement → « Gérer mon abonnement » échouait juste après le paiement (et
    un rechargement aurait remis les cadenas). Maintenant : clients Stripe de l'adresse du jeton puis leurs abonnements
    (listes à jour tout de suite), sinon la recherche ; toujours filtré par `metadata.uid`. Deux tests de plus (15 verts).
  - **Essayé par l'utilisateur le 9 nov. 2026 sur localhost avec son vrai compte Google : « ça a bien fonctionné »** (le
    journal du serveur montre etat, payer, session réussis ; il n'a pas ouvert « Gérer », le robot l'a fait).
  - `STRIPE.md` réécrit (ce qui est fait, Vercel, image de marque et e-mails, passage en vrai).
  - Suite complète : **685 tests verts** (9 nov. 2026). Gardien : **feu rouge** pour les identifiants Stripe écrits ici
    (retirés, les commits du lot regroupés en un seul avant tout envoi), le code lui-même jugé propre (une adresse seule ne
    donne jamais accès à l'abonnement d'un autre, aucune clé dans le dépôt, pages légales introuvables pour un joueur).
  - Gardien, second passage : **feu vert** (un seul commit `ea5836c`, plus rien de privé, code identique).
  - **PUBLIÉ le 9 nov. 2026, éteint** (« go » ; avance rapide `662837f..ea5836c` sur `main`). Production vérifiée (Umami
    bloqué) : `PRO_PRET = false` servi, onglet Tutos caché pour un joueur, `?tutos=1` = 11 tutos sans cadenas, `?pro=1` =
    8 cadenas, aucune erreur ; `cgv.html` et `mentions-legales.html` servis, `STRIPE.md` et `CLAUDE.md` en 404,
    `/api/pro` répond 503 `pas-configure` (réglages Vercel pas encore mis).
  - **Réglages Vercel faits par l'utilisateur le 9 nov.** (`STRIPE_CLE` = sa clé de test du compte DJingood ; `STRIPE_PRIX_MOIS`
    et `STRIPE_PRIX_AN` = les prix de test notés dans `captures/stripe/notes.md` de la copie lot 59), Redeploy fait : `/api/pro`
    sans jeton répond 401 `jeton` au lieu de 503, il lit bien les réglages. En production, le site l'a reconnu comme abonné
    grâce à l'abonnement de test payé en local (même compte Google, même compte Stripe) : la vérification marche. Pour qu'il
    puisse racheter, tous les abonnements de test ont été annulés tout de suite par `node captures/stripe/abos.js --annule`
    (copie lot 59, hors Git ; sans `--annule`, il les liste). Il cherchait ensuite où était « Gérer mon abonnement » (bouton
    à son prénom → « Mon compte », avec `?pro=1` dans l'onglet). Son essai complet en production : pas encore confirmé.
  - Reste : logo et e-mails dans Stripe (dont le rappel avant le renouvellement annuel, que `cgv.html` promet).
  **Lot 60 « Volume et Mon compte » (9 nov. 2026)** : branche `lot-60-volume` (partie d'`origin/main` = lot 59 publié), copie
  `Documents\coach-dj-lot60` (git worktree, `node_modules` relié par jonction ; tests : `DJ_PORT=8776 npx playwright test`,
  port 8775 pour le serveur des captures). Deux demandes de l'utilisateur, « Lance le lot 60 » :
  - « baisser le son de tous les exercices », trop fort partout. **Un seul volume pour tout le site** (`volSite` dans
    `js/audio.js`, clé `coach-volume` de 0 à 1, sur l'appareil seulement : dans `CPT_LOCAL` et gardée par « Tout recommencer à
    zéro ») : `master.gain` = 0,75 × volume² (exercices, Comprendre, tutos, sons du jeu, musique des Premiers pas) et un bus
    `pflBus` pour le CUE casque des voies (qui n'allait pas par `master`). **50 % au départ = 4 fois moins fort qu'avant
    (−12 dB)** ; 100 % = le niveau d'avant. `volRegle(v)` applique et enregistre. Le haut-parleur de l'en-tête (`#sonsBtn`)
    ouvre maintenant un panneau `#volPanneau` (curseur `#volCurseur`, bouton couper/remettre `#volMuet`, interrupteur
    `#volBips` des petits sons du jeu = l'ancien `sonsOn`/`coach-sons`, qui coupe aussi la musique des Premiers pas) ;
    Échap ou un clic ailleurs le ferment. Tous les curseurs `.volcurseur` (en-tête, « Mon compte » `#cptVol`, lecteur des
    tutos `#tuVolume`) bougent ensemble (`volRend` dans `js/sons.js`). Tutos : plus de volume à part (`tuVol` et le `vol` de
    `coach-tutos` retirés), `TU_NIVEAU` = 0,49 garde l'équilibre d'avant avec les exercices ; le haut-parleur du lecteur
    coupe et remet le son du site (`volMuetBascule`), et les petits sons du jeu ne coupent plus les tutos.
  - « Mon compte » (capture envoyée) : « dégueulasse », « inspire toi d'autres sites pour faire un truc plus propre carré ».
    Connecté, la fenêtre devient plus large (560 px), alignée à gauche, en sections comme une page « compte » de grand site
    (`.cptcard.connecte`) : carte d'identité, l'état de la progression en texte gris (plus de pastille verte), « Ta
    progression » (`cptRendProgres` : niveau, XP, étoiles, série, bouton « Mes progrès » qui ferme la fenêtre), « Abonnement »
    (`#cptProSec`, montré par `proCompteRend` avec le bloc Pro ; le texte n'est plus coincé en colonne ; badge sans halo),
    « Réglages » (volume du site, mails de Vini), « Se déconnecter » en vrai bouton, puis la note de la table et le lien de
    confidentialité. Les écrans de connexion (pas connecté) ne changent pas. Identifiants des tests gardés.
  - Suite complète : 696 sur 697 (l'échec, un test de `comprendre.spec.js` qui dépend du temps, PC chargé ; repasse seul,
    3 fois sur 3). **Gardien : feu orange, aucun blocage.** Corrigé : panneau du son coupé entre 601 et 760 px (la ligne des
    pastilles y défile : `position:fixed` jusqu'à 760 px) ; Échap fermait aussi la carte de fin d'un niveau
    (`stopImmediatePropagation`) ; `--rempli` inutile retiré ; `coach-tutos` décrit `{ vus }` ; point 36 de la checklist
    FLX4 (volume, enceintes et casque). Remarques laissées : à 50 %, le limiteur n'agit presque plus (une bosse de volume
    A + B s'entend un peu plus ; à 100 %, identique) ; un joueur qui avait coupé les sons du jeu entend maintenant les tutos
    (voulu) ; à vérifier sur un téléphone que 50 % n'est pas trop faible pour Comprendre et les Premiers pas.
  - Tests : `tests/volume.spec.js` (nouveau) ; `vini-sons`, `premiers-anime`, `tutos` mis à jour. Captures :
    `captures/lot60/` (copie lot 60, hors Git, `node captures/lot60/captures.js` avec le serveur sur le port 8775).
  - L'utilisateur a aussi dit : « il y a beaucoup d'interfaces que je trouve très moches, très mal faites, faudrait qu'on
    revoie ça ».
  **Lot 61 « Le tour des écrans » (9 nov. 2026, « go 61 ») : AUDIT seulement, rien de codé.** 31 écrans pris en photo à
  1366 × 768 et sur téléphone (`node captures/lot61/tour.js` dans la copie lot 60, hors Git, serveur sur le port 8775 →
  `captures/lot61/ecrans/`). Page privée avec captures et propositions : https://claude.ai/artifact/HnpDtysYZGC8L46si8xBno
  (source dans le dossier temporaire de la session). 12 écrans à refaire, il doit répondre par lettres : **A** l'en-tête
  (deux lignes, « Se connecter » qui passe sous le logo dès que l'onglet Tutos est là, tout coupé sur téléphone ; proposé :
  une barre, onglets en bas sur téléphone, « Mon avis » dans le compte) · **B** les boutons (blanc, orange, violet se
  battent ; proposé : orange = action principale, contour, lien) · **C** la table dessinée des niveaux et de « Ma table »
  (traits fins, commandes fantômes ; proposé : une seule table partie de celle des tutos, gros, à essayer sur la FLX4) ·
  **D** la présentation (moitié vide, textes faux : « sans compte », « gratuit pendant la phase de test ») · **E**
  S'entraîner (cartes de texte toutes « Nouveau ») · **F** catalogue des tutos (pas de vignettes alors que Pro en a) ·
  **G** l'accueil (bouton blanc, anneau gris vide, coffres gris, Vini dans le vide) · **H** l'écran d'un niveau (le rond
  « — » du compte à rebours avant la partie, carte écrasée sur téléphone) · **I** le guide de bienvenue (pavé de texte) ·
  **J** Mon avis (plus haute que l'écran) · **K** Vérifier ma table (lignes en « … », 4 boutons égaux) · **L** Mes progrès
  (formes grises à zéro). Ordre conseillé : A+B+H, puis F, E, G, puis C seul, puis D, I, J, K, L. Jugés bons : Premiers
  pas, lecteur des tutos, fenêtre Pro, carte de fin, série, Comprendre, Mon compte et panneau du son (lot 60).
  **Réponse de l'utilisateur : « Fais des changements qui te semblent le mieux ».** Fait dans l'ordre conseillé, d'abord
  **A + B + H** : branche `lot-61-ecrans` (partie du lot 60, qui y est fusionné), copie `Documents\coach-dj-lot61`
  (tests : `DJ_PORT=8778 npx playwright test` ; serveur des captures sur 8777, `node captures/lot61/tour.js [préfixe]`,
  `node captures/lot61/mesure.js` mesure l'en-tête de 390 à 1920 px). Non publié.
  - **A, l'en-tête** (fin de `styles.css`, section « Lot 61 ») : `.wrap` passe à 1280 px pour l'en-tête seulement (les
    pages gardent 1012 px : `.wrap > :not(.top)`), un trait sous l'en-tête, le sous-titre du logo retiré. **Une seule
    ligne à partir de 1270 px** (logo, onglets, pastilles, compte : mesuré sans débordement de 1280 à 1920 px, avec Tutos,
    un prénom long et une table) ; en dessous, les onglets passent sur une seconde ligne ; sur téléphone (≤ 760 px), onglets
    répartis sur la largeur (icône au-dessus du nom), compte en icône ou initiale (nom gardé pour les lecteurs d'écran),
    table, « Mon avis » et guide hors de l'en-tête. Pastilles compactes : la table devient une icône + voyant (texte complet
    dans l'info-bulle, `pill.title` dans `renderPill`, et dans « Ma table » ; le texte reste dans le span pour les tests),
    « Mon avis » une icône (`aria-label`) + un lien « Donner mon avis » en bas de l'accueil (`#avisBas`), le guide une icône
    « ? », la barre d'XP et les XP retirés de la pastille du niveau (restent dans Mes progrès et Mon compte).
  - **B, les boutons** : `.rbtn.go`, `.onb-nav .go` et `.cta` passent du blanc à l'orange de « Jouer » (`--a`, texte `--ink`,
    relief `--a-edge`) ; le violet reste au compte (`#compte .cptmain`) et à Pro.
  - **H, l'écran d'un niveau** : `.stage:not(.joue):not(.estset) .ringwrap{display:none}` (le rond « — » n'apparaît plus
    avant la partie ; au chapitre 7 il garde le record) ; sur téléphone, la carte du niveau prend toute la largeur.
  - Ensuite, prévu : F (vignettes des tutos), E (S'entraîner), G (accueil), puis C (la table), D, I, J, K, L.
  **Lot 62 « Le tour des écrans, deuxième série » (9 nov. 2026)** : branche `lot-62-ecrans` (partie du lot 61), copie
  `Documents\coach-dj-lot62` (serveur des captures sur le port **8790** : 8779 est pris par un autre serveur ;
  `node captures/lot62/tour.js [préfixe]`). L'utilisateur a demandé de publier les lots 60 et 61 ensemble ; le 62 suivra.
  - **F, les tutos** : `TU_VIGNETTES` et `tuVignette` dans `js/tutos.js` (un mot et un dessin en traits par tuto, style des
    vignettes de la fenêtre Pro), en haut de chaque carte ; étiquette et cadenas posés sur la vignette.
  - **E, S'entraîner** : le défi du jour en grande carte (`.tr-defi`, icône orange), les quatre autres sur une ligne avec
    une icône (`.tr-ico`) ; « Nouveau » devient « À essayer » (`js/entrainement.js`, `js/quiz.js`, test du quiz) ;
    l'étiquette « Étape 2 » devient « Entraînement ».
  - **G, l'accueil** : un grand vinyle derrière Vini (`.hvini::before`, dégradés du vinyle des niveaux, pas de halo),
    anneau de l'objectif violet même à zéro (doré une fois atteint), coffres pas encore gagnés aux vraies couleurs en
    sourdine, parcours replié sur une ligne avec « Mes progrès et mes badges ».
  - **D, la présentation** : à droite du titre, le dessin des Premiers pas (Vini qui mixe derrière sa table, sans le halo),
    recopié en SVG fixe dans `presentation.html` (`.pres-scene pp-derriere pp-mixe` ; refait par `node captures/lot62/scene.js`,
    hors Git) ; phrases remises à jour (« Gratuit pour apprendre · rien à installer · compte facultatif » ; FAQ « C'est
    gratuit ? »). **À refaire avant la mise en ligne du lot 62 : les images de la présentation** (`node tests/images-presentation.js`).
  - **I, le guide** : Vini présente chaque étape à côté du titre (`#onbVini`, `.onb-tete` ; pas dans les fiches).
  - **J, Mon avis** : champs plus courts, note en étoiles (`aria-label` « N sur 5 »), rapport replié (`#avRapport`, tests mis à jour).
  - **K, Vérifier ma table** : pastille d'état dessinée par ligne (texte « Fait : » / « En attente : » pour les lecteurs
    d'écran, classe `.sr` ; test mis à jour), « Ça ne marche pas » et « Passer » en liens.
  - **L, Mes progrès** : barres au dégradé violet → orange sur un fond violet, la barre du niveau montre toujours son début.
  - Reste du tour : **C, la table dessinée** (gros, à essayer sur la FLX4).
  **Lot 63 « La table » (9 nov. 2026, « go fais la table »)** : branche `lot-63-table` (partie du lot 62), copie
  `Documents\coach-dj-lot63` (serveur des captures sur 8791, `node captures/lot63/tour.js 50|51|52`). Par les styles seuls,
  sans toucher au fonctionnement (mêmes éléments, mêmes identifiants) : la table des niveaux (`.table3`) prend la matière de
  celle des tutos — façade `--ps-face`, zones `--tu-zone`, molettes à sillons avec l'anneau de leur platine, potards pleins
  (`--off`), faders dans une rainure (`--tu-rail`) avec un bouton métal, pads et boutons en relief ; commandes éteintes à
  36 % (au lieu de fantômes) ; le cadre « Ta table » autour disparaît. « Ma table » et « Vérifier ma table » (`#tSvg`,
  `#vfSvg`) : même matière, et trois sillons dessinés dans les molettes (`circle.sl` dans `tableSvg`, `js/table.js`).
  104 tests verts sur les fichiers touchés (commandes, clarte, table, verif, avis, quiz, tutos). **Jamais vu sur la vraie
  FLX4** : vérifier que les commandes allumées se voient bien pendant une partie.
  **Lot 64 « Apprendre refait » (9 nov. 2026)** : demande de l'utilisateur (texte collé) : « trop lourd, trop de texte, en
  désordre, et les exercices ne sont pas verrouillés ». Branche `lot-64-apprendre` (partie du lot 63), copie
  `Documents\coach-dj-lot64` (serveur des captures sur 8794 ; tests isolés sur 8795).
  - **Parcours linéaire** (`niveauOuvert`, `niveauEnCours`, `niveauRefuse`, `NIV_LIBRE` dans `js/niveaux.js`) : dans chaque
    chapitre, le niveau N+1 s'ouvre quand tous les niveaux d'avant ont 2 étoiles ou plus (la règle de « réussi » du site) ;
    un niveau déjà joué reste ouvert ; toucher un niveau fermé : il ne s'ouvre pas, Vini dit lequel réussir d'abord, la
    carte tremble ; « Niveau suivant » caché quand le suivant est fermé. Pas concernés : l'entraînement, le test de
    placement, les liens du guide (`niveauVisite`). `?tout=1` ouvre tout. **Les tests ouvrent tout par défaut**
    (`window.DJINGOOD_LIBRE`, posé par `tests/outils.js` sauf `verrou: true`) ; `tests/apprendre.spec.js` vérifie le verrou.
    Piège : Playwright attend qu'une carte `aria-disabled` s'active : `click({ force: true })` dans les tests.
  - **Cartes de niveau** (`.map .node`, classes `etat-reussi` vert, `etat-encours` orange, `etat-verrou` grisé avec cadenas,
    étiquette `.etq`) à la place des disques vinyles ; plus de trait entre les niveaux.
  - **Chapitres** : une rangée toujours visible (plus de menu déroulant : `#chapBtn` caché, `chapMenu` ne cache plus
    rien), une petite carte par chapitre avec la barre et le pourcentage d'étoiles (`chapPct`), cadenas sur les fermés (la
    condition « Verrouillé : … » reste lue et dans l'info-bulle). Tests mis à jour (plus de clic sur `#chapBtn`).
  - **Carte du niveau** : « Jouer » en grand, au-dessus de « Regarde d'abord », « Morceaux » en dessous ; le paragraphe sous
    les gestes (`#planNote`) retiré.
  - **Gardien (62 + 63 + 64) : feu orange, aucun blocage, personne ne peut être bloqué.** Corrigé : message de Vini juste
    quand le niveau touché n'est pas le suivant ; `goLesson` ne saute plus un niveau fermé ; test du téléphone réparé.
    **Finitions faites le 9 nov. au soir** (reprise dans une nouvelle session) : un chapitre fermé écrit en clair ce qu'il
    manque (`.cv`, « Encore 8 ★ au chapitre 1 » ; la phrase « Verrouillé : … » reste dans `.cs` pour l'info-bulle et les
    lecteurs d'écran ; plus d'opacité sur toute la carte, bord en pointillé) ; `window.DJINGOOD_LIBRE` dans
    `tests/captures.js` ; étoiles non choisies de Mon avis en `--off-ink` ; sur téléphone, la rangée des chapitres
    s'arrête sur le chapitre en cours (fin de `renderChapters`), et les cartes de niveau gardent 128 px (une ancienne règle
    `.node{width:84px}` les serrait, « VERROUILLÉ » débordait) avec de la place pour l'anneau du niveau choisi ; checklist
    FLX4 : note sur `?tout=1` pour un profil neuf, points 37 (table du lot 63) et 38 (verrou du lot 64). Test ajouté dans
    `tests/apprendre.spec.js`. À dire à l'utilisateur : le verrou touche aussi Apprenti DJ (60/100 en Mode Expert pour
    ouvrir le niveau suivant) et DJ confirmé (il commence au chapitre 7 : 75/100) ; « gratuits, et le resteront » sur la
    présentation. **Accord de l'utilisateur pour publier les trois lots (« Oui, publie », 9 nov.).**
  - **Gardien avant publication (suite complète, 22 min) : feu rouge**, 708 tests sur 709. Le lien du guide « Essayer cette
    transition dans le jeu » (`?guide=transition`) ouvrait « Le bon moment » au lieu de « La transition complète » pour un
    visiteur neuf : `goLesson` remplaçait le niveau fermé par le niveau en cours. Corrigé : `goLesson(ch, idx, visite)`, le
    troisième argument ouvre le niveau demandé pour cette fois (comme `niveauVisite`), utilisé par ce lien et par « Aller
    jouer « Le swap des basses » » de Vérifier ma table (un testeur neuf ne pouvait pas faire cette étape). Test ajouté
    (`tests/apprendre.spec.js`) ; `guide`, `apprendre`, `verif`, `parcours` : 67 tests verts. Leçon : les 168 tests « des
    écrans touchés » n'avaient pas vu ce défaut, il faut la suite complète avant de demander l'accord.
  - **Second passage : feu orange, aucun blocage, 710 tests sur 710.** **Lots 62, 63 et 64 PUBLIÉS ensemble le 9 nov. 2026**
    (« Oui, publie » ; avance rapide `b5da726..28a4baa` sur `main`). Production vérifiée par `node captures/lot64/prod.js`
    (hors Git, Umami bloqué, PC 1366 × 768 et téléphone 390) : code du verrou servi, profil neuf avec 2 niveaux réussis →
    « réussi réussi encours verrou… », chapitres fermés « Encore 8 ★ au chapitre 1 », pas de défilement de côté, aucune
    erreur. Captures `captures/lot64/prod-*.png`. **À faire par Nathan** : points 37 et 38 de la checklist sur la FLX4.
  - **Ensuite : lot 65 « Arrivée et compte »**, maquette dans le dossier principal (`captures/maquette-onboarding/`, détail
    dans `marketing/onboarding.md`, hors Git) : quiz de 4 questions sans compte (niveau, « Ton oreille », table, temps par
    jour ; « Tu écoutes quoi ? » retirée par Nathan), « Ton plan est prêt », **compte obligatoire juste après le plan (choix
    B de Nathan)**, prénom + e-mail sans mot de passe, lien magique de Firebase vers l'ordinateur, accueil du téléphone en
    deux parties. Reste à régler avant sa mise en ligne : l'envoi des mails depuis djingood.fr.
  **Lot 65 « Arrivée et compte » (10 nov. 2026, « Oui, lance le 65 »)** : branche `lot-65-arrivee` (partie d'`origin/main`
  = lots 62 à 64 publiés), copie `Documents\coach-dj-lot65` (tests : `DJ_PORT=8801 npx playwright test` ; serveur local
  `coach-dj-lot65` sur le port 8798 ; essais `node captures/lot65/parcours.js tel|pc` et `node captures/lot65/lien-pc.js`,
  hors Git, avec le faux Firebase : **jamais de vrai compte créé pour essayer**). Non publié.
  - **Premiers pas** (`js/premiers.js`) : `PP_ETAPES` = salut, niveau, **oreille**, table, objectif, **plan**, **compte**,
    **envoye** ; `PP_POS` par écran ; plus de « Passer » (`#ppSkip` retiré, `ppPasser` supprimé ; les anciennes réponses
    `passe` restent valables). « Ton oreille » (`ppOreilleOpts`, `ppOrLance`, `ppOrFrappe(t)`, `ppOrFin`, `ppOrStop`) :
    `cpJoue({ n: 12, kick })` de Comprendre, 4 temps pour se caler puis 8 à taper (rond, barre d'espace), pile à 110 ms,
    presque à 200 ms, la musique des questions baissée (`ppMusiqueBaisse`) ; « Passer cette question » (`oreillePasse`).
    Table sur téléphone (`PP_TABLES_TEL`, sans l'aide de la table). « Voir mon plan » = le drop (`ppVersPlan` : réponses
    gardées avec `mur: true` tant que le compte manque, stat `premiers-pas-fin`, `plan-vu`). `PP_PLAN` (3 étapes par niveau,
    téléphone ou ordinateur), score de l'oreille. **Compte obligatoire** (`ppCompteManque()` : Firebase réglé, personne de
    connecté ni de retenu dans `coach-compte`) : `ppCompteOpts` (prénom, e-mail, case des mails si `mlActif()`, Google sauf
    `cptAppli()`, « J'ai déjà un compte » ouvre `#compte` par-dessus, `html.pp-open #compte{z-index:45}`), `ppCompteEnvoie`
    (vérifie, puis `cptCreerSansMdp`), adresse déjà prise → lien de connexion (`cptLienEnvoie`), Firebase injoignable →
    « Continuer sans compte pour l'instant » (`#ppSans`, stat `mur-sans-compte`, pour ne jamais rester bloqué).
    `ppCompteOk` (appelé aussi par `cptChange`, attend la fin d'une création) : sur téléphone, le lien part (`ppLienPart`,
    « Renvoyer » au plus toutes les 30 s) et l'écran « envoye » le dit (`ppMasque`) ; sur ordinateur, bandeau « Bienvenue »
    et `ppTermine` (l'ancien `ppFinSuite` : parcours, première étape). Un rechargement avant le compte rouvre sur le plan
    (`ppAOuvrir` : `accueil.mur`). `coach-accueil` gagne `oreille` (0 à 8 ou null) et `mur`.
  - **Compte sans mot de passe** (`js/compte.js`) : `cptCreerSansMdp(prenom, mail, accord)` (mot de passe tiré au hasard,
    jamais gardé), `cptLienEnvoie(mail)` (`sendSignInLinkToEmail`, `handleCodeInApp`, adresse gardée dans
    `__djingood-lien`, hors `coach-`), `cptLienDemande` (bouton `#cptLienBtn` « Recevoir un lien de connexion » à l'écran
    « entrer »), `cptLienVu` (l'adresse de la page porte `oobCode` et `mode=signIn`) → `cptLienFinir` → `cptLienEntre`
    (adresse retenue, sinon écran « lien » de `#compte`) → `signInWithEmailLink` → adresse nettoyée (`cptLienPropre`), stat
    `ordi-depuis-lien`, marque `__djingood-ordi` → carte **« Bienvenue sur ordinateur »** (`#ordi`, `ordiBienvenue`,
    `ordiMaj` : Comprendre, la table en direct par `ppMidi`, la prochaine étape ; elle revient après le rechargement de la
    reprise du compte). Lien déjà servi : `cptLienRate`. `cptEntrer(accord)` rend une promesse (l'erreur, ou rien).
    `demarrage.js` n'ouvre pas les questions pendant un lien de connexion ; les fermer sans se connecter les rouvre.
  - **Accueil du téléphone** : `#homeLien` devient une carte « Sur ton ordinateur » ; avec un compte, « M'envoyer le lien »
    envoie le lien de connexion par mail (`cpEnvoieLien`), sinon la feuille de partage comme avant.
  - Statistiques : `quiz-oreille`, `plan-vu`, `mur-vu`, `mur-sans-compte`, `lien-ordi-envoye`, `ordi-depuis-lien`.
    `confidentialite.html` (le compte demandé à l'arrivée, sans mot de passe) et `COMPTE-FIREBASE.md` (section « 2 bis »).
  - **À faire par Nathan avant la mise en ligne** : activer « Lien envoyé par e-mail (connexion sans mot de passe) » dans
    Firebase ; régler l'envoi des mails depuis djingood.fr (sinon le lien finit dans les indésirables). Le mail du lien est
    le texte standard de Firebase (en français), pas le mail « Vini » de la maquette (il faudrait Brevo).
  - Tests : `tests/arrivee.spec.js` (nouveau) ; `premiers.spec.js` et `premiers-anime.spec.js` mis à jour ; le faux Firebase
    (`tests/faux-firebase.js`) sait envoyer un lien (`window.__liensConnexion`) et l'ouvrir (`oobCode=vieux` = déjà servi).
  - **Gardien, premier passage : feu rouge** (728 tests sur 728). Bloquant : le lien ouvert sur l'ordinateur **avant toute
    leçon finie** envoyait le vide du PC par-dessus le compte (un compte sans rien de « gagné » prenait ce qu'il y avait
    ici) : le plan était perdu, Vini reposait les questions. Corrigé dans `cptSync` : un compte qui n'a que des réponses
    (`cptReponses` : `coach-parcours`, ou `coach-accueil` avec un niveau) est repris par un appareil qui n'en a pas **et**
    n'a rien de gagné (`cptVide`) ; des étoiles d'ici ne sont jamais remplacées (un test du lot 34 l'a rappelé). Remarques
    corrigées : le code du lien (`oobCode`) est retiré de l'adresse par `stats.js` dès le chargement, avant Umami
    (`LIEN_CONNEXION`, relu par compte.js) ; le parcours est choisi dès que le compte existe (`setParcours` dans
    `ppCompteOk` : une page rechargée sur « lien envoyé » ne repose plus les questions) ; « Tout recommencer à zéro » efface
    `__djingood-lien` ; « Continuer sans compte pour l'instant » garde `mur`, donc le plan et le compte reviennent à la
    visite suivante (`ppAOuvrir` : `mur` même avec un parcours). Un test par correction (« Corrections du gardien »).
  - **Gardien, second passage : feu orange, aucun blocage, 733 tests sur 733.** Remarques laissées (à dire à Nathan) : un PC
    qui avait déjà des étoiles gagnées sans compte garde ses étoiles, et le plan du téléphone disparaît du compte (rare) ;
    recharger pendant qu'on redemande l'adresse oblige à rouvrir le mail (le lien n'est plus dans l'adresse) ; pendant une
    panne de Firebase, le plan revient à chaque visite et il faut réessayer pour retrouver « Continuer sans compte ».
    **Le vrai Firebase n'a jamais servi** : après les deux réglages de Nathan, un vrai essai téléphone (TikTok si possible)
    → mail → PC. La checklist FLX4 n'est pas touchée par ce lot. Captures : `captures/lot65/` (hors Git).
  - **Lot 65 PUBLIÉ le 10 nov. 2026** (« C'est fait, publie » : Nathan a activé « Lien envoyé par e-mail » dans Firebase ;
    avance rapide `1d550dd..eab3be4` sur `main`). Production vérifiée par `node captures/lot65/prod.js` (hors Git, Umami
    bloqué, **sans valider l'écran du compte : aucun vrai compte créé**) : PC, téléphone et navigateur TikTok simulés,
    pas de « Passer », « Ton oreille », table « Oui, j'en ai une / Pas encore » sur téléphone, plan adapté (« Comprendre la
    musique » d'abord sur téléphone), « Garder mon plan », écran du compte (Google caché dans TikTok), `mur: true` gardé,
    pas de défilement de côté ; un faux lien de connexion quitte l'adresse tout de suite ; aucune erreur.
    **Reste à faire par Nathan** : le vrai essai (son téléphone, si possible depuis l'appli TikTok → le mail → son PC), et
    l'envoi des mails depuis djingood.fr (sinon indésirables). À surveiller dans Umami : `plan-vu` → `mur-vu` → `compte`.
    **Essayé par Nathan en production le 10 nov. 2026 : « c bon ca marche »** (le vrai Firebase, pour la première fois).
    **Les mails de Firebase partent déjà de `noreply@djingood.fr`** (dit par Nathan, 10 nov.) ; zone DNS lue sur `ns103.ovh.net` :
    une seule ligne `v=spf1 include:mx.ovh.com include:_spf.firebasemail.com -all`, `firebase1/2._domainkey` (CNAME vers
    firebasemail.com), `firebase=djingo-1e1f4`, DMARC `v=DMARC1; p=none; rua=mailto:rua@dmarc.brevo.com`, et `brevo-code:` (Brevo
    commencé). **Mais le mail du lien arrivait dans les spams de Nathan** (Gmail, 10 nov. : il l'a marqué « non spam », donc
    chez lui il arrive maintenant en boîte de réception ; un nouveau venu, lui, le trouvera dans ses spams). Le domaine est
    neuf, sans réputation, et le texte du mail est celui de Firebase (pas modifiable). Gmail désactive les liens d'un mail
    rangé en spam (vu au lot 35) : il faut le marquer « non spam » pour pouvoir cliquer. **Retouche du 10 nov. (« Oui,
    fais-le »)** : « Pas dans ta boîte de réception ? Regarde dans les spams, puis indique à ta messagerie que ce n'est pas un
    spam : sinon, le lien ne s'ouvre pas. » sur l'écran « lien envoyé » (`#ppSpam`, carte `.pp-spam`, cachée si le lien n'a
    pas pu partir), dans `cptLienDemande`, pour une adresse déjà prise et sur l'accueil du téléphone après « M'envoyer le
    lien » (`#homeLienTxt`) ; « Mot de passe oublié » dit aussi « spams » (un seul mot partout). Gardien : feu orange, 131 tests
    des fichiers touchés (98 après ses remarques). **Retouche PUBLIÉE le 10 nov. 2026** (« Oui, publie » ; avance rapide
    `d09a1f8..25eb86f` sur `main`, notes comprises ; production vérifiée sans créer de compte, Umami bloqué : nouveaux
    fichiers servis, aucune erreur sur PC, téléphone et appli TikTok). Laissé : la phrase de l'accueil disparaît si
    l'accueil se redessine. Piste plus solide, à proposer : envoyer le lien par Brevo (mail « Vini », domaine déjà en
    partie réglé pour Brevo), ce qui demande une fonction Vercel avec un compte de service Firebase.
  - **Lot 67 « Le mail qui arrive » (10 nov. 2026, « Oui, lance le 66 » : renuméroté 67 parce qu'une autre session
    travaillait déjà sur un « lot 66 » dans `Documents\coach-dj-lot66`, branche `lot-66-pro-reel`, CGV et mentions légales,
    fichiers pas commités : ne pas y toucher)** : branche `lot-67-mail` (partie d'`origin/main` = `7a198a7`), copie
    `Documents\coach-dj-lot67` (tests : `DJ_PORT=8811 npx playwright test`). Non publié. Le lien de connexion part par
    Brevo, avec notre texte (validé par Nathan : « Salut Sam ! », bouton violet « Me connecter », « Ouvre-le sur
    l'ordinateur où tu brancheras ta table », « Ce lien ne sert qu'une fois… », « Vini, de DJingood »), depuis
    « DJingood » <noreply@djingood.fr> (le même expéditeur que Firebase : les « pas un spam » déjà cliqués comptent).
    - `api/lien.js` (nouvelle fonction Vercel, sans dépendance) : POST `{ mail, retour }`. Jeton d'accès Google fabriqué à
      partir de la clé d'un compte de service (`FIREBASE_COMPTE`, JWT RS256 signé avec `crypto`, gardé jusqu'à 5 min avant
      sa fin) ; `accounts:lookup` (pas de compte, ou compte bloqué → 404) ; **limites comptées dans Firestore par un ajout
      atomique** (`documents:commit` avec `updateTransforms` `increment`, qui rend le nouveau total : deux demandes
      simultanées ne lisent jamais le même chiffre) : collection `limites`, fiche `a-<empreinte sha256 de l'adresse>-
      <AAAAMMJJHH UTC>` (au plus 3 par adresse et par heure pleine → 429) et fiche `jour-<AAAA-MM-JJ>` (au plus `PLAFOND` =
      200 par jour → 503, le site repasse par Firebase), champ `fin` pour une règle TTL facultative ; le compte de service a
      donc **deux rôles** (« Administrateur Firebase Authentication » et « Utilisateur Cloud Datastore ») ;
      `accounts:sendOobCode` avec `returnOobLink` (Firebase fabrique le lien sans l'envoyer) ; **lien direct sur la page de
      DJingood** (`…?apiKey=…&oobCode=…&mode=signIn&lang=fr`, même forme que celle où Firebase ramène : `LIEN_CONNEXION` le
      reconnaît) ; `retour` seulement `/` ou `/index.html` de `SITES` (djingood.fr, www, coach-bass-swap.vercel.app),
      sinon l'accueil de djingood.fr ;
      prénom lu sur le compte (`displayName`), lettres seulement ; Brevo `/v3/smtp/email` (HTML sans image + texte, tag
      `lien-connexion`). Sans `BREVO_CLE` ou `FIREBASE_COMPTE` : 503.
    - Site (`js/compte.js`) : `cptLienBrevo(mail)` appelle `/api/lien` (8 s au plus, `CPT_LIEN_ATTENTE`) ; `cptLienEnvoie`
      repasse par Firebase (`sendSignInLinkToEmail`) pour toute autre réponse (503, 404, 502, réseau, délai), **sauf 429**
      (code `CPT_LIEN_TROP` = `djingood/trop-de-liens`, pour ne pas contourner la limite) : « Je t'ai déjà envoyé 3 liens
      dans l'heure : regarde dans ta boîte de réception et dans tes spams » (`cptErreur`), état `trop` de l'écran « lien
      envoyé » (`ppEnvoyeMaj`), adresse déjà prise (`ppCompteEnvoie`), « Déjà envoyé : regarde tes mails » sur l'accueil du
      téléphone (`cpEnvoieLien`). Statistique `lien-envoye` avec `par` : `brevo` ou
      `firebase`. Les trois endroits passent par là (compte des Premiers pas, adresse déjà prise, « Recevoir un lien de
      connexion », plus « M'envoyer le lien » de l'accueil du téléphone).
    - `confidentialite.html` (le mail du lien part par Brevo) ; `MAILS.md` (nouvelle section en tête : la marche à suivre de
      Nathan, Brevo authentifié, `BREVO_CLE`, compte de service `djingood-liens` au rôle « Administrateur Firebase
      Authentication » + « Utilisateur Cloud Datastore », `FIREBASE_COMPTE`, Redeploy, essai avec `+essai1`). Tests :
      `tests/lien.spec.js` (24 : le site avec une fausse fonction, la fonction sans réseau avec un faux Firestore qui ajoute
      de façon atomique ; 20 demandes simultanées → 3 mails). Aperçu du mail : `node captures/lot67/apercu-mail.js`.
    - **Gardien, premier passage : feu rouge** (147 tests des fichiers touchés verts) : la première limite (lue dans les
      attributs du compte, puis réécrite) ne tenait pas face à des demandes simultanées (simulation : 4 vagues de 20 demandes
      = 60 mails à la même adresse), et « on n'écrit qu'à une adresse qui a un compte » ne protège pas un inconnu (n'importe
      qui peut créer un compte avec l'adresse d'un autre). Corrigé par les compteurs Firestore atomiques et le plafond du
      jour. Remarques reprises : le message du 429 (il disait « quelques minutes » ; il dit maintenant où chercher le mail),
      le retour limité à l'accueil. Laissées : 404 / 200 disent si une adresse a un compte (Firebase le disait déjà) ; la clé
      `FIREBASE_COMPTE` ouvre tous les comptes si elle fuit (consignes dans `MAILS.md`).
    - **Gardien, second passage : feu orange, aucun blocage** (118 tests relancés par lui ; sa simulation : 4 vagues de
      50 demandes simultanées = 3 mails). Repris : une demande refusée remplissait aussi le compteur du jour (200 demandes
      refusées coupaient Brevo pour tout le monde jusqu'à minuit UTC) → deux ajouts séparés (`fiches`, `ajout`, `compte1`) :
      l'adresse d'abord, le jour seulement si l'adresse a passé ; « un un peu plus tard » → « un plus tard ». Laissés : le
      compteur suit l'heure pleine (3 à 21 h 59 puis 3 à 22 h 00, au plus 72 par jour pour une adresse) ; les variantes
      Gmail (`+essai`, points) comptent à part, bornées par le plafond du jour ; sous une attaque, Firestore peut refuser des
      écritures sur la fiche du jour → 502 → repli Firebase, sans danger.
    - **Tests : lancer la suite en quatre morceaux** (`DJ_PORT=88xx npx playwright test --shard=N/4`) : en entier elle dépasse
      10 minutes. Piège vu : un serveur de test resté sur un port sert l'ancien code d'une autre copie (tests du site en
      échec sans raison) ; changer de port.
    - **Jamais essayé avec le vrai Google ni le vrai Brevo** (les clés sont à Nathan). Après ses réglages : un vrai essai,
      et vérifier que le bouton du mail mène bien à `https://djingood.fr` (Brevo peut réécrire les liens pour compter les
      clics). Plus tard : allumer les mails de Vini (`ML_PRET`, reste de `MAILS.md`) ; le numéro 68 a servi à la découpe
      gratuit / Pro.
  - Les lots 60 et 61 publiés sont fusionnés dans 62, 63 et 64 (conflits d'ajouts en fin de fichier, les deux gardés).
  - **Lots 60 et 61 PUBLIÉS ensemble le 9 nov. 2026** (« lot 61 et 60 ensemble » ; avance rapide `3071d01..9ebd71e` sur
    `main`). Production vérifiée (Umami bloqué) : en-tête sur une ligne à 1366 px, compte sur la ligne du logo, pas de
    défilement horizontal, « Son : 50 % » et son panneau, bouton de la prochaine étape orange, nom « DJingood » sur la
    présentation en téléphone, aucune erreur. Les lots 62, 63 et 64 attendent dans leurs copies (à fusionner avec ce `main`).
  - **Gardien (lots 60 + 61 ensemble) : feu orange, aucun blocage.** Corrigé avant l'envoi : les règles de l'en-tête ne
    visent plus que celui d'`index.html` (`.wrap.app`, `.app > .top`) — les pages annexes (présentation, guides, CGV…)
    gardaient le nom « DJingood » caché sur téléphone et un en-tête de 1280 px ; voyant de la table orange en cas de souci
    (`.status.souci`, posé par `renderPill`) puisque le texte de la pastille n'est plus affiché ; le bouton du compte est
    après les pastilles dans la page (ordre de la touche Tab) ; textes d'aide corrigés (`testeurs.html`,
    `guide/table-dj-non-detectee.html`). Laissé : sur téléphone, « Mon avis » n'est qu'en bas de l'accueil ; après une démo,
    « À toi de jouer » n'est plus écrit dans le rond (la bulle le dit). Checklist FLX4 concernée : 36, 12, 26, 28, 34, 20,
    35, et 1, 8, 13, 17 (le nom de la table est maintenant dans l'info-bulle de l'icône).
  **Lot 58 « Tutos : le volume et les effets » PUBLIÉ le 8 nov. 2026, onglet toujours caché** (« publie 58 » ; commit
  `ae938f6` ; production vérifiée : rien de neuf pour un joueur, 11 tutos avec `?tutos=1`, aucune erreur) (branche `lot-58-tutos-effets`, copie
  `Documents\coach-dj-lot58`) : 7 tutos de plus, moteur avec potards, filtre, écho et réverbe. Voir l'entrée « Lot 58 ».
  Gardien orange sans blocage, remarques corrigées (commit `061b5e4`). Son « Non » répondait à la question de la TVA (il n'a jamais
  facturé) ; puis « publie 58 ». Micro-entreprise ouverte sur le guichet unique de l'INPI, jamais utilisée : il vérifie
  son SIRET et son état à l'URSSAF (détail dans `marketing/abonnement.md`). Lot 59 (Pro) : maquette faite
  (`captures/maquette-pro/`, dossier principal), en attente de son avis et de ses informations légales. Le site du lot 58 tourne en local sur le port 8772.
  **Lot 56 PUBLIÉ le 8 nov. 2026, onglet « Tutos » toujours caché** (« ça sonne bien, tu peux la mettre en ligne » ;
  voir https://djingood.fr/?tutos=1#tutos) : branche `lot-56-tutos`, copie à part `Documents\coach-dj-lot56` (git
  worktree, `node_modules` relié par jonction ; tests : `DJ_PORT=8771 npx playwright test`). Voir l'entrée « Lot 56 » à la
  fin de « Où on en est ». Captures : `captures/lot56/` (dossier principal, `node captures/lot56/captures.js` avec le
  serveur de la copie lancé sur le port 8771).
- **Lot 55 « XDJ-RR » : PUBLIÉ le 2 nov. 2026** (commit `51532c2` sur `main`, avance rapide depuis la branche `claude/serene-hypatia-9rdmpy`
  de la session cloud, à la demande de l'utilisateur : « Met le sur le main », après « ça ne fonctionne toujours pas pour lui »,
  alors que le joueur essayait encore la version sans le lot 55). Les deux derniers ajouts (relevé, refus expliqué) sont partis
  sans repasser par le gardien. **Production pas vérifiable depuis la session cloud** (réseau fermé à djingood.fr) : le code est
  sur `main` dans GitHub, l'utilisateur recharge la page lui-même. Journal Notion à jour. Retour d'un
  joueur : « avec une XDJ-RR, elle est reconnue mais lors du mapping tout est inversé ; je tourne le HI et sur l'appli ça tourne
  le LOW, et c'est le seul qui marche », réglage pas à pas compris. L'XDJ-RR n'avait pas de fiche. Fait : sa fiche (table de
  mixage sur le canal 5), la fiche proposée à ceux qui l'avaient réglée à la main, et un réglage pas à pas qui ne prend plus
  un potard qui tremble tout seul. Détail dans l'entrée « Lot 55 » de « Où on en est ». **À publier avec l'accord de
  l'utilisateur**, puis demander au joueur de recharger la page, d'accepter le bandeau « Prendre ses réglages », et de faire
  « Vérifier ma table » (son rapport fera passer la fiche à « testée »). Le 2 nov., le joueur (Léo) a réessayé la version en
  ligne, **sans le lot 55** (« aucun bouton au bon endroit », « presque tous pas reconnus ») et parlait d'abandonner :
  ajoutés au lot, « Copier le relevé » à la fin de « Régler ma table » et un message quand « Apprendre » refuse une commande.
- **Lot 54 « Vini t'écrit » + fenêtre de compte refaite : PUBLIÉ le 29 oct. 2026** (commit `8dd1b63` sur `main`, « Oui, publie »),
  **mails ÉTEINTS (`ML_PRET = false`)**. Production vérifiée (Umami bloqué) : `js/mails.js` servi avec `ML_PRET=false`,
  « Se connecter » en haut à droite, Google en premier, prénom sans « Nathan », pas de case des mails (éteints),
  `/api/mails` déployée (POST → 503 « pas-configure » tant que Brevo n'est pas dans Vercel, GET → 405), `mails/` et
  `MAILS.md` pas publiés (404), `img/vini-mail.png` et `img/google.svg` servis, aucune erreur de la page. **Pas essayé par
  l'utilisateur, ni sur sa vraie FLX4** (une ligne de `js/niveaux.js`). Prochaine étape : `MAILS.md` côté utilisateur, puis
  `ML_PRET = true`, essai sur son propre compte, et nouvelle publication avec son accord.
  Branche `lot-54-vini-ecrit`, dans la copie à part `Documents\coach-dj-lot54` (git worktree, `node_modules` relié par
  jonction ; tests : `DJ_PORT=8770 npx playwright test`). Question de l'utilisateur : relancer par mail les gens qui ont un
  compte (rétention). Répondu : **pas avec les comptes déjà créés tels quels** (la page de confidentialité promettait que
  l'adresse servait « seulement à retrouver ta progression », et la CNIL demande un accord par case non cochée ; on ne peut
  pas non plus leur écrire pour demander l'accord). Maquette (hors Git, dossier principal : `captures/maquette-mails/`)
  validée : « Oui mais par contre enlève le truc nouveau en jaune » (l'étiquette « NOUVEAU » n'était qu'un repère de maquette).
  **Gardien, premier passage : feu rouge** (624 tests verts, mais une faille : Firebase laisse créer un compte avec
  l'adresse de n'importe qui, donc on pouvait faire envoyer nos mails à un inconnu, avec un prénom ou une « prochaine
  étape » choisis par l'attaquant). Corrigé : on n'écrit qu'à une adresse confirmée, rien de libre dans un mail, textes de
  l'accord alignés sur les vrais mails, « non » ne supprime plus le contact (voir l'entrée « Lot 54 »).
  Gardien, second passage : feu rouge pour un seul défaut (l'écouteur `focus` de `js/mails.js` lisait `cpt` avant que
  `compte.js` soit chargé : bandeau d'erreur), corrigé avec son test ; tout « non » part aussi chez Brevo ; « DJingood vient
  de t'envoyer un mail » (le lien vient de Firebase). **Troisième passage (mails + fenêtre refaite) : feu orange, aucun
  blocage** ; ses sept remarques corrigées, chacune avec son test quand c'est possible : prénom long (le nom est coupé à
  11 caractères, les onglets se resserrent au-dessus de 1100 px, et entre 981 et 1100 px les onglets passent sur leur
  propre ligne comme sous 980) ; « Connexion en cours… » effacé quand la question des deux progressions apparaît ; pas de
  bandeau si le joueur a déjà fermé la fenêtre (`cptFini`) ; bandeau en `pointer-events:none` ; initiale lue seule par
  les lecteurs d'écran (`content: attr(data-initiale) / ""`) ; espace insécable du titre de `#mlQ` ; un envoi refusé ne
  ferme plus la fenêtre sur « enregistrée » (`cptPousse` rend vrai ou faux). À dire à l'utilisateur : la carte de fin
  touche `js/niveaux.js` (une ligne) → checklist FLX4 ; sur téléphone, la rangée de pastilles est coupée à gauche
  (« v. 1 » : défaut déjà en ligne, sans lien avec ce lot).
  **Fenêtre de compte refaite, CODÉE dans ce lot** (maquette validée : « Oui, code-la » ; demande de l'utilisateur : « Nathan »
  grisé dans le prénom, fenêtre à fermer soi-même après la création, « Se connecter » et Google pas assez visibles,
  « tout est assez mal fait ») : `captures/maquette-compte/` du dossier principal (hors Git, 6 écrans). Proposé :
  « Se connecter » en haut à droite, violet plein (connecté : rond avec l'initiale + prénom) ; premier écran = Google en
  premier (bouton blanc avec son logo), « Créer un compte avec mon e-mail », « Déjà un compte ? Se connecter » ; cases
  vides (plus de « Nathan ») et « ← Retour » ; « Content de te revoir ! » avec Google en haut ; la fenêtre se ferme toute
  seule après la création ou la connexion, bandeau « Bienvenue Léa ! » 4 s (sauf s'il faut choisir entre deux
  progressions) ; « Mon compte » montre initiale, prénom, adresse, « Progression enregistrée à… », « Se déconnecter » en lien.
  Code : `#cptBtn` sort de `.hud` pour `header.top` (ordre 2 après les onglets, ordre 1 à droite du logo sous 980 px ;
  texte dans `#cptNom`, initiale dessinée par la feuille de style depuis `data-initiale`, pour que le texte du bouton reste
  le prénom) ; fenêtre : `#cptRetour`, `#cptSous`, `#cptIn` (bouton blanc, `img/google.svg`, couleurs `--google-*`) sur
  les écrans `accueil` et `entrer` seulement, `#cptMoi` (avatar, prénom, adresse de `currentUser.email`), `#cptEtatTxt.ok`
  (point vert), `#cptOut` en lien, plus de `placeholder` ni de `#cptKick`. Fermeture : `cptDemande` (vrai quand le joueur
  se connecte ou crée son compte dans la page), `cptFini(titre, txt)` appelée là où `cptSync` se termine sans question
  (compte neuf, rien n'a bougé, paquets identiques, « Garder celle de cet ordinateur ») ; reprise avec rechargement : le
  bandeau passe par `sessionStorage` (`CPT_BONJOUR`) ; bandeau `#cptToast` (`cptToast`, 4,5 s, couleurs `--ok-*`), qui
  ajoute « clique sur le lien » si la case des mails a été cochée avec une adresse à confirmer (`mlLienPart`). Avec Google,
  pas de case à la création : la question de Vini vient juste après, sur l'accueil. Tests : `seConnecter` clique Google sur
  le premier écran, `rouvrirCompte` attend la fermeture automatique (`tests/faux-firebase.js`) ; 7 tests « La fenêtre
  refaite » dans `compte.spec.js`. Captures : `captures/lot54/apres/` (`node captures/lot54/apres-compte.js`).
  Détail dans l'entrée « Lot 54 » de « Où on en est ». **À faire par l'utilisateur avant d'allumer** : tout `MAILS.md`
  (compte Brevo, domaine `djingood.fr` authentifié chez OVH avec un seul `v=spf1`, expéditeur « Vini de DJingood »
  `vini@djingood.fr` et redirection vers sa boîte, liste « Mails de Vini », attributs, clé d'API dans Vercel, les trois
  modèles de `mails/`, l'automatisation). Ensuite : `ML_PRET = true`, essai sur son propre compte, puis publication avec
  son accord. **Questions posées, sans réponse** : son prénom « Nathan » dans le mail du 7e jour ; l'adresse qui reçoit les
  réponses ; le rythme (un mail par semaine au plus).
- **Lot 52 « Premiers pas animés » : PUBLIÉ le 29 oct. 2026** (commit `1f6b4a5` sur `main`, « Oui : si le gardien est vert ou
  orange sans blocage, publie le lot 52 » ; branche `lot-52-vini-anime`, faite dans la copie à part `Documents\coach-dj-lot52`,
  tests : `DJ_PORT=8770 npx playwright test`). **Production vérifiée** en nouveau visiteur, Umami bloqué, sur ordinateur et
  sur téléphone : la table s'allume, Vini atterrit et salue, « C'est parti » mène à la première question avec la musique
  (filtre à 380 Hz), aucune erreur (le seul fichier non chargé était Umami, bloqué exprès). Captures `captures/lot52/prod-*`.
  Reste : que l'utilisateur l'essaie et l'écoute (sur téléphone, et avec la FLX4 : point 35 de la checklist).
  **Notion : un connecteur existe maintenant dans Claude Code (29 oct. 2026).** Le Journal de la page « Plan et suivi » est mis à
  jour directement, sans que l'utilisateur colle de texte : les lots 46 à 52 y ont été ajoutés le 29 oct., à sa demande (« Oui,
  ajoute-les »). Le même jour, à sa demande (« Oui, corrige-les ») : la page s'appelle « DJingood — Plan et suivi », et son lien
  « Site en ligne » mène à djingood.fr (les anciennes lignes du Journal gardent l'adresse de l'époque, qui marche toujours). Demande de l'utilisateur : les questions de Vini
  étaient « timides » à côté de Duolingo, alors que c'est la première image du site ; son idée : « Vini qui sort des platines
  et qui mixe ». Maquette (hors Git, `captures/maquette-vini/` du dossier principal, page privée
  https://claude.ai/artifact/LMrZfmBHGKzktq5a1UJZSb), réponse de l'utilisateur : **« Oui, toutes »** (les sept idées). Détail
  dans l'entrée « Lot 52 » de « Où on en est ». **Jamais écouté par un humain** (la musique étouffée et le drop sont
  nouveaux), jamais essayé sur iPhone ni avec le casque de la FLX4. Une page vide « Premiers pas animés »
  (https://claude.ai/artifact/BrgKMRRz9jryrN2UPrZgJx) a été créée par erreur pendant la maquette : à supprimer s'il le veut.
  **Gardien (29 oct. 2026, second lancement, le premier coupé par l'arrêt de la session) : feu orange, aucun blocage, 597 tests
  verts.** Accord de l'utilisateur : « si le gardien est vert ou orange sans blocage, publie le lot 52 ». Corrigé avant la
  mise en ligne (un test chacun, qui échoue sur l'ancien code) : « Passer » pendant le drop remplaçait les réponses (`ppPasser`
  ne fait plus rien quand `pp.fini`) ; la musique se télécharge au clic sur « C'est parti » et non plus à l'ouverture, et le
  morceau décodé (23 Mo) est rendu à la mémoire à la fermeture ; elle se tait quand l'onglet est caché ; plus de
  `navigator.audioSession` (elle respecte le mode silencieux de l'iPhone et ne coupe pas la musique d'une autre appli) ; l'onde
  autour de la table reconnue va jusqu'au bout. Laissé, à noter : le premier écran demande environ deux fois plus de travail
  au processeur d'un téléphone (mesuré : 41 % contre 18 %, processeur ralenti 4 fois), et chaque lettre de la bulle est un
  élément à part (un lecteur d'écran comme VoiceOver pourrait lire lettre par lettre ; pas vérifiable ici).
- **Photo de profil TikTok d'Halloween (29 oct. 2026, demande de l'utilisateur) :** Vini en sorcier (le chapeau de la vidéo
  « Minuit pile »), sourcils malins, il salue, devant une grande lune orange, chauves-souris, citrouilles.
  `marketing/profil/profil-halloween-lune.png` (conseillée) et `profil-halloween-orange.png` (fond orange de la photo
  actuelle), aperçu en rond `apercu-halloween.png`, fabriquées par `node marketing/profil/profil-halloween.js`.
  **Et sa version de Noël, pour le 1er novembre** (demandée le 29 oct. : « Oui, fais-la ») : même Vini, même cadrage, bonnet
  de Père Noël de la vidéo, sourire normal, la lune devient une couronne violette autour d'une lueur orange, neige, cadeaux à
  la place des citrouilles. `marketing/profil/profil-noel-couronne.png` (conseillée, va avec la « lune ») et
  `profil-noel-orange.png`, aperçu `apercu-noel.png` (31 oct. et 1er nov. côte à côte), par `node marketing/profil/profil-noel.js`.
  Conseil donné : changer de photo le 1er nov. à minuit, en même temps que la sortie de « Minuit pile » ; la garder
  jusqu'à Noël. (Entrée écrite par une autre session dans le CLAUDE.md non commité du dossier principal, reportée ici le 29 oct.)
- **Vidéo TikTok « Minuit pile » FAITE le 28 oct. 2026 (demandée par l'utilisateur : « fais-moi cette vidéo ») et VALIDÉE
  le 29 oct. (« elle est très bien »).** Idée du 28 oct. dans `marketing/idees.md` : « Le DJ, le 31 octobre », horloge 23:59:50 → 00:00:00, à minuit
  pile le swap des basses fait basculer d'Halloween à Noël (le mème du 1er novembre). **À poster le 1er nov.** (programmée à
  00:00 si TikTok Studio le permet, sinon le matin). Vidéos (hors Git) : `marketing/video/sortie/djingood-minuit-tiktok.mp4`
  (18 s, avec notre musique, à poster telle quelle), `-halloween-seul.mp4` (silence après 10,0 s, pour poser un autre son
  dans CapCut), `-sans-son.mp4`. Texte du post, hashtags, conseils : `marketing/video/minuit-post.md`. Fabrication :
  `marketing/video/djingood-minuit.html` (l'image, `node marketing/video/rendu.js djingood-minuit`, environ 10 min),
  `minuit-musique.js` + `minuit-son.js` (la musique, fabriquée hors ligne dans Chromium en 6 s → `son/minuit.wav` et,
  avec `--halloween`, `son/minuit-halloween-seul.wav` ; ensuite `rendu.js djingood-minuit --son-seul` refait le son).
  **La musique n'a jamais été écoutée par un humain** (vérifiée seulement par mesures : volume, spectre, silence à 9,75 s,
  drop à 10,0 s) : l'utilisateur doit l'écouter avant de poster. Après la mise en ligne : chiffres à 48 h et 7 jours dans
  `marketing/journal.md`. **Son choisi par défaut : notre propre musique, libre** (Toccata de Bach à l'orgue,
  domaine public, puis « Jingle Bells », domaine public, en house à 120 BPM ; ré mineur → fa majeur, l'accord de septième
  diminuée de la Toccata mène tout seul au fa) : aucun risque de vidéo muette, tout est calé au temps près. Mariah Carey
  (« All I Want for Christmas Is You ») est protégée : jamais dans nos fichiers ; si l'utilisateur la veut, version
  « halloween-seul » + il pose le son dans CapCut ou TikTok à 10,0 s. Le dessin de la FLX4 est celui du guide (sur
  `origin/main`, `guide/premiere-transition-ddj-flx4.html`), avec la platine A en entier. (Entrée reportée ici le 29 oct.,
  comme la précédente.)
- **Lot 51 « Guide du débutant » (27 oct. 2026, branche `lot-51-questions`) : PUBLIÉ** (dans `origin/main` ; djingood.fr/guide/
  répond, vérifié le 29 oct. 2026 ; la date exacte de la mise en ligne n'est pas notée), depuis la session
  « marketing » comme le lot 50, dans `Documents\coach-dj-seo`. Le GEO (être cité par les IA) : cinq pages de questions
  de débutant choisies par l'utilisateur (« go les 5 questions »), une page d'entrée, signées **« Nathan, créateur de
  DJingood »** (son choix : « signe de mon vrai prénom Nathan »). Modèle validé par l'utilisateur (« OUI TRES bien »).
  Détail dans l'entrée « Lot 51 » de « Où on en est ». **Bing Webmaster Tools : fait par l'utilisateur le 26 oct. 2026**
  (import depuis Search Console, `/` et `/presentation.html` envoyés ; un sitemap tapé avec un point en trop, à supprimer) ;
  son menu « AI Performance » montrera quand Copilot cite le site.
- **Lot 50 « SEO » : PUBLIÉ le 26 oct. 2026** (commit `5045bcf` sur `main`, « oui »), fait depuis la session « marketing » (l'autre compte
  Claude de l'utilisateur), dans la copie à part `Documents\coach-dj-seo` (tests : `DJ_PORT=8769 npx playwright test`).
  Demande de l'utilisateur : « quand j'écris djingood sur Google je ne le retrouve pas ». Google l'avait trouvé, mais
  l'affichait mal (titre « DJingood » seul, nom « Djingood », globe gris, extrait « Continuer 1 Continuer PLATINE A… »).
  Production vérifiée : nouveau titre et description servis, `robots.txt`, `sitemap.xml`, `favicon.ico`, icônes et
  `img/partage.jpg` en ligne, **`djingood.fr/CLAUDE.md`, `/tests/`, `/.claude/`, `firestore.rules` répondent 404**
  (Vercel respecte bien `.vercelignore` en publiant depuis GitHub), une démo jouée avec la vraie musique, aucune erreur.
  Détail dans l'entrée « Lot 50 » de « Où on en est ». **À faire par l'utilisateur, guidé** : Google Search Console
  (propriété « domaine », ligne TXT chez OVH, envoyer `sitemap.xml`), puis Bing Webmaster Tools (import depuis Google).
- **Lot 48 « Comprendre » : PUBLIÉ le 26 oct. 2026** (commit `8546c74` sur `main`, « Oui, publie le lot 48 »). **Essayé par
  l'utilisateur sur son téléphone le 26 oct. 2026 : « tout fonctionne très bien, aucun souci »** (sons compris). Reste : la
  checklist FLX4, et la mesure dans Umami (`comprendre-1`, puis `compte`). Historique : maquette validée par l'utilisateur
  (« OK vas-y, on part là-dessus ») avec les trois choix : les 7 leçons dans cet ordre ; sur un téléphone, après les questions
  de Vini, on va à Comprendre ; sur ordinateur rien n'est imposé, étoiles dans le total (129 → 150), 10 XP par étoile.
  Détail dans l'entrée « Lot 48 » de « Où on en est ». Maquette et captures d'avant (hors Git) : `captures/maquette-comprendre/`.
  **Gardien : feu rouge puis feu orange (second passage, aucun blocage)** ; lot 47 publié fusionné dedans (commit `b4c9379`) ;
  **543 tests verts** sur la version fusionnée (26 oct. 2026). Captures montrées à l'utilisateur, puis publié. **Jamais écouté par un humain** avant sa publication : les
  sons sont fabriqués par le site (boîte à rythmes de `js/comprendre.js`), à faire écouter à l'utilisateur sur son téléphone.
  Même jour, question de l'utilisateur « faut-il forcer la création d'un compte ? » : conseillé **non** (modèle Duolingo : on
  joue d'abord, le compte est proposé juste après une réussite, avec une vraie raison ; obligatoire seulement plus tard, au
  moment de payer). C'est ce que fait la fin de leçon sur téléphone. À mesurer avec l'étape `compte` d'Umami.
  Piège rencontré : les heredocs de Git Bash mangent les antislashs (`\1` devenu un caractère de contrôle) ; écrire les
  scripts avec l'outil d'écriture, et l'outil d'écriture transforme les `\u00a0` en vrais caractères (sans gêne en JS).
- **Lot 47 « Niveaux plus courts » : PUBLIÉ le 25 oct. 2026 au soir** (commit `4dff949` sur `main`, « Oui, publie le lot 47
  malgré le feu orange » ; fait dans la copie `Documents\coach-dj-lot47`, branche `lot-47-plus-court`, fusionnée avec le
  lot 46 avant l'envoi). Gardien : feu orange sans blocage, 520 tests sur 521 (l'échec : `vini-sons.spec.js` calcule « hier »
  en retirant 24 h, faux la nuit du passage à l'heure d'hiver ; il échoue aussi sur l'ancienne version, le site n'a pas ce
  défaut). Production vérifiée : nouveaux `js/niveaux.js` et `js/morceaux.js` servis, plus de voix, « Une seule mélodie à la
  fois », aucune erreur. Demandes de l'utilisateur : plus d'attente après le seul geste d'un niveau (une partie commence au
  plus 16 temps avant le premier geste, finit au plus 12 temps après le dernier), et la voix fabriquée de « Une seule voix à
  la fois » supprimée partout (« je veux plus jamais l'entendre ») : **ne jamais remettre de voix fabriquée par le site**.
  Détail dans l'entrée « Lot 47 » de « Où on en est » (sur `main`). **Pour la branche `lot-48-comprendre`** : fusionner
  `origin/main` avant de publier (le lot 47 touche aussi `js/parcours.js`, ligne de l'étape ch3, et CLAUDE.md).
- **Lot 49 « Set plus court » : PUBLIÉ le 26 oct. 2026** (commit `0f72ec4` sur `main`). **Essayé par l'utilisateur le 26 oct. 2026 :
  « OK c'est bon très bien ça fonctionne »** (sans dire s'il avait sa FLX4 : les points 32 et 33 de la checklist restent à
  cocher). Historique (25-26 oct. 2026) : branche `lot-49-set-plus-court`, dans la copie
  `Documents\coach-dj-lot47`** (lot 48 publié fusionné dedans). Demande de l'utilisateur : raccourcir l'attente entre deux
  transitions au chapitre 7. Le drop de chaque morceau du set dure 16 temps au lieu de 32 (≈ 7 s seul au lieu de 15) ; la note
  « phrase » vérifie que le drop du morceau qui entre tombe pile à la fin de celui qui sort ; la démo de « La montée » ramène
  enfin le tempo (défaut ancien). Gardien, premier passage : feu orange, mais les pièges du break et de l'intro courte ne
  coûtaient plus rien : corrigé (ils coûtent de nouveau 8 points, Vini prévient pendant un break). Détail dans l'entrée
  « Lot 49 » de « Où on en est ». L'utilisateur : « si c'est vert ou orange sans blocage, publie le lot 49 ».
- **Lot 46 « Stats et retours » : PUBLIÉ le 25 oct. 2026** (commit `462c377`, « Oui, publie le lot 46 », règles
  `firestore.rules` publiées par l'utilisateur juste avant). Production vérifiée : `js/stats.js` servi avec l'identifiant,
  `confidentialite.html` en ligne, `avisEnvoie` servi. **À faire par l'utilisateur** : voir sa visite dans « Realtime »
  d'Umami, puis « Ne plus compter mes visites » sur ses appareils ; envoyer un avis de test et le voir dans Firestore
  (`avis`) ; choisir une adresse de contact pour la page de confidentialité (le RGPD demande qui gère le site). Contexte donné par l'utilisateur : la
  première vidéo TikTok a fait 10 000 vues, 350 likes et beaucoup d'enregistrements ; 5 comptes créés (vus dans Firebase) ;
  des retours « le concept est cool » mais aucun retour détaillé. Pour lui, la priorité est d'être actif sur TikTok ; il
  voulait suivre les stats « avec Google Analytics ». **Choix de l'utilisateur : Umami** (GA demande un bandeau de cookies
  en France ; le compteur gratuit de Vercel ne compte pas les étapes du jeu). Détail dans l'entrée « Lot 46 » plus bas et
  dans `STATISTIQUES.md` (marche à suivre pour lui). Numéroté 45 au départ, **renommé 46** parce qu'une session cloud avait
  publié un autre « lot 45 » le 24 oct. ; fusionné avec `origin/main` le 25 oct. **`STATS_ID` est rempli** (commit
  `14e7423`, identifiant Umami de djingood.fr ; le script `cloud.umami.is/script.js` envoie à `gateway.umami.is`).
  **Lien en bio TikTok pas cliquable** (compte personnel, 44 abonnés, il en faut 1 000 ; passer en compte Entreprise :
  « trop compliqué pour le moment ») : pas de lien `?utm_source=tiktok`. Conseillé : l'adresse bien visible et dite dans
  chaque vidéo, un commentaire épinglé « 👉 djingood.fr », et lire les visites « Direct » d'Umami comme venant de TikTok.
  **Il m'enverra chaque semaine une capture de l'onglet Events d'Umami** : lui dire où les gens décrochent et quoi corriger.
  Erreur à ne pas refaire : le 25 oct., j'ai dit que sur iPhone Vini demandait quand même de brancher la table, en lisant un
  `main` local en retard de 4 commits (le lot 45 de la session cloud règle déjà ça). **Toujours `git fetch` et regarder
  `origin/main` avant d'affirmer ce qui est en ligne.**
- **Lot 45 « Ta table n'apparaît pas ? » : PUBLIÉ le 24 oct. 2026 (« Vas-y publie »), depuis la branche `claude/magical-bohr-9pn8gk` (session cloud).**
  490 tests verts, gardien : feu rouge puis feu orange sans blocage. **Pas vérifié sur la vraie FLX4** (points 1, 8 et 13 de la
  checklist touchés : autorisation de Chrome, pastille au débranchement, aide de « Ma table ») ; production pas vérifiable depuis la
  session cloud (réseau fermé à djingood.fr et vercel.app) : l'utilisateur recharge la page lui-même.
  Deux joueurs (commentaires TikTok) : le site « ne détecte pas » leur **DDJ-FLX2** et leur **XDJ-AZ**. Rien de propre à ces tables
  dans le code (le site écoute toutes les tables que Chrome lui montre, quel que soit leur nom) : il ne disait simplement pas
  pourquoi il ne voyait rien. Demande de l'utilisateur : « je veux qu'ils puissent utiliser leurs platines ». Voir l'entrée
  « Lot 45 » à la fin de « Où on en est ». **Pas encore fait : les fiches de la FLX2 et de l'XDJ-AZ** (listes officielles
  Pioneer trouvées, mais le réseau de la session cloud bloquait leurs sites) ; en attendant, ces tables se règlent pas à pas.
- **Marketing TikTok (25 oct. 2026) : l'utilisateur me demande d'être son « directeur marketing ».** Avant de proposer ou
  de fabriquer une vidéo, lire `marketing/strategie.md` (règles : pas de pub, Vini dans chaque vidéo, trois piliers,
  façon de travailler), `marketing/idees.md` (**toutes les idées déjà proposées : ne jamais en reproposer une**),
  `marketing/veille.md` (tendances datées, à refaire à chaque fois) et `marketing/journal.md` (vidéos postées et leurs
  chiffres à 48 h et 7 jours). Hors Git comme tout `marketing/`. Le compte s'appelle **@djingoood** (trois « o »), il est
  **personnel** (tous les sons à la mode sont permis). Le Spot est sa première vidéo : 10 400 vues, 346 j'aime,
  177 enregistrements à 48 h.
- **Lots 43 et 44 PUBLIÉS le 23 oct. 2026** (commit `09b2312` sur `main`, envoyé avec l'accord explicite de l'utilisateur,
  **sans attendre l'essai sur la vraie table**, à sa demande). Production vérifiée sur djingood.fr : `js/set.js` servi, sept
  chapitres dont « Le set », la démo du niveau 1 démarre (morceau 1 sur 3, note 100), aucune erreur dans la console.
  **Reste à faire** : la checklist FLX4 (points 32 à 34 et tous ceux jamais faits), régler les seuils du set après ses
  essais, mettre à jour Notion (texte donné à l'utilisateur le 23 oct.). Prochaines pistes déjà présentées : « Comprendre »
  (théorie pour les grands débutants) et « Entraînement sur mesure » (difficulté qui s'adapte toute seule).
- **Lot 44 « Le set » (chapitre 7) : fait le 23 oct. 2026 sur la branche `lot-44-le-set`, publié le même jour.** La branche part de
  `lot-43-domaine` (publié avec lui). L'utilisateur a validé la maquette v3 et dit
  oui aux quatre questions (7 niveaux, platines qui alternent, note en direct aux niveaux 1 à 6, house du site), et demandé
  de simplifier aussi la carte de fin des chapitres 1 à 6. Ce qui est fait :
  - `js/set.js` (nouveau, chargé entre `hotcues` et `niveaux`, préfixe `enc` car les noms `set…` sont pris) : `CH7_LESSONS`,
    `ENC_FORMES` (normal, basse, court, break), morceaux fabriqués par le site avec un nom (`encSpecs`, `encMorceau` : les
    deux premiers dès le choix du niveau, les suivants pendant le set, les morceaux joués oubliés pour la mémoire),
    `encDemarre` (appelé par `startRun`), `encFrame` (appelé par `frame`), la note (`encPerte`, `encListe` avec un plafond
    par critère, `encScore`, `encEval` appelé par `finish`), la démo et le « robot » des tests (`encAutomate`,
    `window.ENC_ROBOT`), la piste (`encDessine`, appelée par `drawHighway` : chaque platine défile à sa vraie vitesse, un
    morceau pas lancé est dessiné en pointillé « s'il part maintenant »). Records sur 100 dans `coach-set`
    (`{ best: { niveau: note } }`, suit le compte et compte dans `cptPoids`), étoiles dans `coach-ch7`, 30 XP par étoile.
  - Pendant le set : PLAY de A et de B sont des PLAY/pause ordinaires, la barre d'espace lance le morceau qui attend
    (`encLance`) ; l'écho existe maintenant sur les deux platines (`setEcho(on, k)`, `echoDeck`) et s'applique au
    morceau en cours ; avec une table branchée, la table dessinée est rangée (`.stage.rangee`, bouton « Afficher la table »).
  - **Carte de fin simplifiée pour tous les chapitres** (`resultatCarte(st, items, o)`, `resultatListe`, `resultatBoutons`
    dans `js/niveaux.js`) : plus de `#rStats` (les trois cartes de couleur), titre blanc, `#rGain` = une ligne (record,
    « +30 XP », chapitres débloqués), `#rTravail` « À travailler » = le geste le moins réussi (au set : `#rCout` et le
    conseil `#rAstuce`), `#rNote` (note sur 100, set seulement), boutons « Niveau suivant » / « Rejouer » (le bon en
    orange, `.go`), question bonus et ralenti en liens sous les boutons, `#rDetails` et le schéma repliés dans `#rTout`.
  - Parcours : `ch7` après `ch6` (Grand débutant), après `ch5` (Apprenti DJ), en premier (DJ confirmé). Mes progrès,
    rapport des testeurs, compte, total d'étoiles (« /129 ») à jour. Points 32 à 34 de la checklist FLX4.
  - Tests : `tests/set.spec.js` (structure, note, pendant le set, table rangée, trois sets entiers dont deux joués par le
    robot) ; `ca-bouge`, `rangement`, `combos`, `site`, `hotcues` mis à jour pour la nouvelle carte et le total d'étoiles.
  - Détails d'affichage : la piste du set montre 40 temps devant MAINTENANT (au lieu de 22) pour voir arriver la phrase
    suivante ; sans BPM (niveaux 4, 5, 7), le pourcentage du tempo est caché aussi ; pendant le set, la feuille de route
    est rangée (elle prenait une colonne de plus et écrasait la scène : vu sur capture, pas par les tests).
  - **470 tests verts** (23 oct. 2026). Piège des tests : la note de la carte de fin défile de 0 à sa valeur en 700 ms ;
    la lire trop tôt donnait 23 au lieu de 100 (`noteFinale` dans `tests/set.spec.js`). Captures : `captures/lot44/`
    (hors Git, `node captures/lot44/captures.js` avec le serveur de test lancé).
  - **Gardien, premier passage : feu rouge** (469 + 1 test instable ancien), corrigé : « C'était clair ? » du chapitre 7
    perdu au rechargement (`js/avis.js`, filtre `[1-7]`) ; MID de B sans nom dans la position de départ (`CTRL_LABEL`) ;
    « Jouer » sous l'écran avec une table (la position de départ du set ne demande plus que faders et LOW : `l.depart`,
    lu par `setupReady` et `updateSetup`) ; table rangée même après « Je joue à la souris » (`mouseMode`) ; carte de fin
    centrée sur toute la scène, boutons sous l'écran (`.result{align-items:start}` et la scène remonte à la fin) ;
    plus de bouton orange au mini-set quand « Rejouer » est caché (`resultatBoutons`) ; table du set trop haute à la
    souris (pads, TRIM et HI cachés à l'écran pendant le set, ils marchent sur la table) ; le test instable de « Tout
    recommencer à zéro » (l'accueil réécrivait les quêtes : `history.replaceState` au lieu de `location.hash`).
    Guillemets « » avec espaces insécables dans `js/set.js`.
  - **Gardien, second passage : feu orange, aucun blocage, 474 tests verts.** Choix à dire à l'utilisateur : au set, les
    pads ne servent à rien (ni à l'écran ni sur la table) ; à la souris, TRIM et HI ne sont pas dessinés pendant le set ;
    la position de départ ne vérifie plus MID ni le filtre. Commité fichier par fichier (jamais `.gitignore` ni
    `marketing/`), publié le 23 oct. 2026 (commit `09b2312`).
  **Jamais joué sur une vraie FLX4.** Seuils à régler après les essais de l'utilisateur (haut de `js/set.js`).
  Ce qui suit est l'historique de la proposition :
  Proposé le 23 oct. 2026. Sa demande :
  de vrais exercices durs pour ceux qui savent déjà (transitions enchaînées, tempos différents), sans les mélanger aux grands
  débutants. Trois pistes présentées : « Comprendre » (de la théorie en petites leçons, parcours Grand débutant seulement),
  « Le set », et un « Entraînement sur mesure » qui règle sa difficulté tout seul (2 réussites = un cran plus dur, 2 échecs =
  un cran plus facile). **Il a choisi de commencer par Le set.** Maquette (hors Git) : `captures/maquette-set/index.html`
  (s'ouvre directement en fichier, barre MAQUETTE, 5 écrans : chapitre, pendant le set, sans aides, fin du set, parcours),
  captures 1366 × 768 dans `captures/maquette-set/captures/` (`node captures/maquette-set/captures.js`). Proposé :
  7 niveaux (Premier enchaînement : 3 morceaux au même tempo · Les tempos bougent · Transitions imposées : swap, filtre,
  écho · Morceaux pièges : intro courte, break, intro avec basses, house → techno · Au casque · La montée : de 120 à
  128 BPM en douceur · Le grand set : 6 morceaux, environ 4 min, aucune aide, piste dans le brouillard) ; **les platines
  alternent** (morceau 1 sur A, 2 sur B, 3 sur A…), le site charge le suivant sur la platine libérée ; une « feuille de
  route » dit comment enchaîner, jamais quand ; **on part de 100** : Calage 35, Basses 25, Volume 20, Phrase 20, musique
  arrêtée −15 ; jauges et dernière erreur en direct aux niveaux 1 à 6 ; ★★★ à 90, ★★ à 75 ; carte de fin avec la frise
  du set et le détail transition par transition ; house du site, un nom par morceau (« Néon », « Minuit »…) ; parcours :
  Grand débutant après le ch. 6, Apprenti DJ après le ch. 5, DJ confirmé en première étape. Questions posées : ces
  7 niveaux, l'alternance des platines, les jauges en direct, la house du site plutôt que la vraie musique.
  **Retour de l'utilisateur sur la maquette : « l'écran est trop chargé, il faudrait que ce soit beaucoup plus espacé ».**
  Version 2 faite le même jour (la v1 reste dans `index-v1.html` et `captures-v1/`) : avant de jouer, seulement le titre,
  une phrase, la feuille de route en trois pastilles, « Jouer » ; la note et les explications rangées derrière « Comment
  c'est noté ? » et « Comment faire ? ». Pendant le set : Vini et sa bulle, la note sur 100, « Morceau 2 sur 4 » et
  la prochaine transition, la piste ; **plus de jauges en direct** (le détail attend la fin, Vini dit dans sa bulle
  quand on perd des points) ; **la table à l'écran est rangée quand une table est branchée** (bouton « Afficher la
  table »), visible à la souris. Carte de fin : note, XP, temps, frise avec 3 repères et une ligne par perte de points,
  un conseil de Vini ; le détail par critère est replié.
  **Second retour, sur la carte de fin : « trop de couleurs, trop d'informations, pas très clair ».** Version 3 (la v2 reste
  dans `index-v2.html`) : Vini, les étoiles (seul doré), « Beau set ! », « 82 / 100 », « C'est ton nouveau record · +50 XP »,
  puis un seul encadré « À travailler » écrit en phrases (« « Velours » est entré trop tard… Ça t'a coûté 13 points. »
  et le conseil de Vini), les deux boutons, et « Voir toutes mes erreurs (3) » replié. Plus de cartes de couleur ni de frise.
  **Règle générale de l'utilisateur, pour tout le site : le plus explicite possible, peu d'informations à la fois, peu de
  couleurs ; l'essentiel visible, le reste replié.** La carte de fin des chapitres 1 à 6 a encore les trois cartes de
  couleur (XP, précision, temps) du lot 29 : proposé de la simplifier pareil.
- **Nom définitif : « DJingood » (22 oct. 2026, décision de l'utilisateur, remplace « DJingo » du lot 21).** Renommé partout
  dans le texte affiché : pages, guide, Vini, fiches de table, rapports, README, présentation, fiche des testeurs, agents,
  maquettes et vidéos de `marketing/`. **Trois identifiants techniques gardent l'ancien nom et ne doivent jamais être
  renommés** : `djingo-1e1f4` (projet Firebase : le renommer couperait tous les comptes), `window.DJINGO_FIREBASE` et
  `__djingo-compte-repris`. Restent inchangés aussi, comme au lot 21 : les clés `coach-*`, le dépôt, l'adresse
  https://coach-bass-swap.vercel.app, et les noms de fichiers `marketing/video/djingo*.html`. **Le renommage est
  publié** (commit `6926ee5`, 22 oct. 2026, voir juste en dessous), avec le chapitre 6 masqué à ce moment-là.
   **Domaine `djingood.fr`
  acheté chez OVH le 22 oct. 2026** (dit par l'utilisateur ; c'est l'adresse écrite à la fin de la vidéo POV).
  **Le domaine marche, vérifié le 22 oct. 2026 au soir** : `djingood.fr` ET `www.djingood.fr` servent le site en
  HTTPS. Zone DNS finale, lue directement sur le serveur autoritaire d'OVH (`nslookup -type=A djingood.fr
  ns103.ovh.net`) : racine `A 76.76.21.21`, `www CNAME af685902ae9496e5.vercel-dns-017.com.`, et **plus aucun
  `AAAA`**. C'est l'`AAAA` d'OVH (`2001:41d0:301::29`) qui faisait tomber un visiteur sur « Site en construction »
  une fois sur deux, selon qu'il passait en IPv4 ou en IPv6 : **le supprimer était la correction**. Les pièges
  rencontrés en chemin, à se rappeler : OVH refuse un CNAME sur un nom qui a déjà un A, un AAAA ou un TXT
  (« CNAME and other data ») ; Vercel a DEUX pages « Domains », celle du compte et celle du projet, et seule
  celle du projet rattache vraiment le domaine (sinon Vercel répond 404 et ne fabrique pas de certificat) ;
  un cache DNS garde l'ancienne réponse plusieurs heures, donc **mesurer sur le serveur autoritaire**.
  Vérifier d'ici avec `nslookup` et `curl` plutôt que de croire l'interface. Procédure complète si c'est à
  refaire : il faut l'ajouter dans Vercel (projet `coach-bass-swap` → Settings → Domains), recopier
  dans la zone DNS d'OVH **les valeurs exactes affichées par Vercel** (elles changent avec le temps, ne jamais les
  donner de mémoire) en supprimant d'abord les enregistrements de parking d'OVH, puis — **piège qui casse tous les
  comptes** — ajouter `djingood.fr` et `www.djingood.fr` aux « Authorized domains » de Firebase
  (console → `djingo-1e1f4` → Authentication → Settings), sans quoi la connexion renvoie `auth/unauthorized-domain`.
  **Fait par l'utilisateur le 23 oct. 2026** (les deux adresses, l'ancienne gardée) : connexion Google essayée sur
  `djingood.fr`, elle marche. Aucun changement de code nécessaire (connexion par fenêtre `signInWithPopup`, `authDomain`
  reste `djingo-1e1f4.firebaseapp.com`).
  **Lot 43 « Domaine » (23 oct. 2026, branche `lot-43-domaine`)** : les trois endroits qui donnaient l'ancienne adresse
  passent à `djingood.fr` (`presentation.html` ligne 10 `og:image`, `COMPTE-FIREBASE.md` étape 3,
  `marketing/message-testeurs.md` hors Git, dont les notes « avant d'envoyer » sont remises à jour). Nouvelle section à
  la fin de `COMPTE-FIREBASE.md` : **envoyer les e-mails de Firebase depuis `djingood.fr`** (Templates → Customize
  domain), pour que « Mot de passe oublié » ne tombe plus dans les indésirables. **Piège relevé sur le serveur d'OVH** :
  la zone a déjà un SPF `v=spf1 include:mx.ovh.com -all` ; il faut y glisser l'`include:` de Firebase, jamais ajouter
  un second `v=spf1`. À faire par l'utilisateur (console et zone DNS) ; le message du site sur les indésirables
  (`js/compte.js`, `cptOubliMdp`) reste tant qu'un mail n'est pas arrivé en boîte de réception. Les images de `img/` sont
  des morceaux d'écran sans l'en-tête : aucun nom dedans (refaites quand même). **Pas encore fait** : vérifier les marques
  (INPI, EUIPO) avant d'acheter un domaine, et refaire les MP4 de `marketing/video/sortie/`, qui montrent l'ancien nom.
- **PUBLIÉ le 22 oct. 2026 (commit `6926ee5`), avec l'accord de l'utilisateur** : le nouveau nom **DJingood**,
  l'habillage (vinyles, barre d'onglets, « Jouer » orange) et le code du chapitre 6 **masqué**. 421 tests verts.
  **Gardien : feu rouge au premier passage**, et il avait raison : le chapitre 6 restait visible à trois endroits
  (deux dans « Mes progrès », un sur la carte de fin, qui promettait un chapitre introuvable). Corrigé, puis feu vert.
  Production vérifiée : titre « DJingood », `CH6_PRET = false` bien servi, le « DJ » violet en place, aucune erreur.
  **Pas commités, volontairement** : `.gitignore` (modifié en local) et `marketing/` (366 Mo, non ignoré par Git :
  **ne jamais faire `git add .`**, ajouter les fichiers un par un).
  **Reste à faire après cette mise en ligne** : la checklist `tests/CHECKLIST-FLX4.md` sur la vraie table (le lot
  touche `midi.js`, `audio.js`, `commandes.js`, `platines.js`, `niveaux.js`, `piste.js`), et refaire la vidéo POV
  si on veut qu'elle montre la nouvelle interface.
- **PUBLIÉS le 23 oct. 2026, avec l'accord de l'utilisateur, dans l'ordre qu'il a choisi** :
  1. **Lot 37 « Parcours adapté »** (commit `9efdcd4`) : trois parcours, test de placement supprimé, table reconnue
     toute seule. 432 tests verts, gardien orange au quatrième passage (trois feux rouges corrigés avant). Vérifié en
     production : un nouveau venu voit la question « Grand débutant / Apprenti DJ / DJ confirmé », aucune erreur.
  2. **Chapitre 6 « Hot cues et boucles »** (lot 41), fusionné par-dessus le lot 37 (branche `lot-41-sur-37`) :
     `CH6_PRET = true`, une douzaine de défauts corrigés, 29 tests dans `tests/hotcues.spec.js` (détail dans l'entrée
     « Lot 41 repris et fini » plus bas). 461 tests verts ; gardien orange sur le chapitre seul (remarques corrigées), puis
     orange sur la version fusionnée, sans blocage. Captures dans `captures/lot41/` (hors Git).
  **Jamais joués sur une vraie FLX4** : points 29 à 31 de la checklist (chapitre 6) et le nouvel écran « Ta table » des
  Premiers pas (lot 37). Les seuils du chapitre 6 (`HC_OK` 20 ms, `HC_ZERO` 150 ms) sont à régler après ses essais.
  Notion : l'utilisateur colle lui-même le texte fourni (pas de connecteur Notion dans Claude Code pour l'instant).
  Les copies `Documents\coach-dj-lot37` et `Documents\coach-dj-lot42` (git worktree) peuvent être supprimées un jour
  (`git worktree remove`), après avoir vérifié qu'il n'y reste rien de non commité (`lot-42-voix-ch3` a un essai de voix
  chantée non commité dans `js/morceaux.js`, jamais présenté à l'utilisateur).
- **Habillage « maquettes » (22 oct. 2026), d'après deux images envoyées par l'utilisateur** (`Parcours néon du DJing.png`
  et `Tableau de bord DJingo futuriste et musical.png`, dans ses Téléchargements). Il voulait « plus de vie, plus
  ludique », avec « l'orange et le violet qu'on voit un peu plus ». Fait, tout à la **fin de `styles.css`** (les
  couches héritées redéfinissent ces sélecteurs plus haut, il faut passer après) :
  **les niveaux sont des disques vinyles** (sillons, pastille centrale, arc de néon ; la couleur alterne orange /
  violet avec `--pastille` et `:nth-child`, le niveau en cours a un anneau complet qui tourne, coupé par
  `prefers-reduced-motion`) ; le disque **garde toujours son numéro** (avant, 3 étoiles affichaient un ★ à la place) ;
  **barre d'onglets** refaite façon maquette — **l'utilisateur a choisi de GARDER les quatre onglets** (Accueil ajouté,
  puis Apprendre, S'entraîner, Passer au vrai) avec une icône chacun et un soulignement violet, **et non les 3 onglets
  de la maquette**, qui auraient fait disparaître S'entraîner et Passer au vrai ; les numéros 1-2-3 des onglets sont
  devenus des icônes ; **« Jouer » passe à l'orange** (`--a`, relief `--a-edge`) et « Regarde d'abord » prend un contour
  violet ; « Pendant le niveau » numérote ses étapes dans des pastilles violettes ; barre d'XP et fil des niveaux en
  dégradé violet → orange ; `.lnum` en lavande. Nouveaux jetons dans `:root` : `--a-edge`, `--vinyle-*`.
  **Non repris de la maquette, à sa demande** : le fond d'écran et le logo au vinyle orange (Vini reste le logo).
  **Retours de l'utilisateur le soir même, tous appliqués** : la barre d'onglets est remontee **sur la ligne du logo**
  (le `<nav class="tabs">` est maintenant DANS `header.top`, les pastilles XP/table/Guide passent sur la ligne du
  dessous ; sous 980 px l'ordre s'inverse et les onglets defilent) ; le **D et le J de DJingood sont en violet**
  (`.brand-name .dj`, sur les trois pages) ; les **disques sont plus realistes** : six couches superposees
  (pastille, liseré de la pastille, brillance en diagonale, sillons fins, sillons profonds, corps du disque),
  liseré de lumiere sur le bord, halo colore sur l'arc de neon, **le disque du niveau en cours est plus gros**
  (x1,13) et **le fil passe derriere les disques**, centre sur eux (`top:41px` = padding 10 + la moitie de 66).
  Piege a retenir : si on change la taille des disques, **il faut rebouger ce `top`**, sinon le fil traverse les
  disques au lieu de relier leurs centres.
  **L'orange reste le langage de la platine A pendant une partie** (piste, potards, faders) : rien de cela n'a changé,
  l'orange des disques et du bouton « Jouer » est de la décoration, hors partie.
- **Vidéo TikTok « POV » en cours (22 oct. 2026), dans `marketing/video/` (hors Git).** Fichiers : `djingood-pov.html`
  (la vidéo, pilotée par `render(t)`), `texte-voix.md` (le texte que l'utilisateur doit lire), `voix.js` (mesure le
  volume de sa voix 30 fois par seconde → `son/voix.json` et `son/voix.js`). `rendu.js` sait maintenant mélanger une
  voix off (`window.VOIX_FICHIER`) avec la musique baissée dessous (sidechaincompress) ; sans voix, il se comporte
  comme avant. Rendu : `node marketing/video/rendu.js djingood-pov` → `sortie/djingood-pov-tiktok.mp4`.
  **Version 2 : 19,2 s**, 125 BPM, drop au temps 8 (3,84 s), musique « Dj » de Play House (CC0) à partir de 118,808 s.
  **Décisions de l'utilisateur, à ne pas défaire** : angle « POV : tu viens d'acheter une table » ; 100 % motion design
  (pas de capture du site) ; **deux couleurs seulement, l'ORANGE et le VIOLET** (il a refusé le vert et le bleu, en
  montrant une capture d'écran de référence) ; **Vini doit être présent, animé et PARLER** tout du long ; l'adresse
  affichée est **djingood.fr**. La v1 (27 s) a été refusée : accroche trop lente (4 s de carton qui s'ouvre), rythme
  trop lent, pas de voix. **Prochaine étape : l'utilisateur enregistre sa voix** (`son/voix.m4a`), puis
  `node marketing/video/voix.js` et on relance le rendu ; la bouche de Vini se cale sur le volume réel de sa voix.
  **Attention** : `marketing/` n'est jamais commité, donc ces fichiers n'existent que sur ce PC.
- **Vidéo « Spot » (23 oct. 2026), plan dans `marketing/video/plan-spot.md`, à valider avant de fabriquer.** Modèle donné
  par l'utilisateur : la pub Amazon de @rikibosso sur TikTok (motion design premium passé sur un écran et filmé au
  téléphone, texte « Claude ate with this one 🤯 » : le sujet est « regardez ce que j'ai fait », pas une pub). Décisions :
  **il filme lui-même son écran avec la FLX4 devant**, phrases en français, orange et violet, Vini. La pub se fabrique à
  l'horizontale (1920 × 1080, pour remplir l'écran), 19,2 s, musique « Dj » à partir de 114,968 s (drop à 7,68 s, sur la
  transition). Le plan des séries de vidéos éducatives (« Tu entends la différence ? », etc.) est **mis de côté** à sa demande.
  **Version 1 fabriquée le 23 oct. 2026** : `marketing/video/djingood-spot.html` → `node marketing/video/rendu.js djingood-spot`
  → `sortie/djingood-spot-ecran.mp4` (et `-sans-son`), **environ 14 min de rendu**. `rendu.js` sait faire de l'horizontal
  (`window.TAILLE`, sortie « -ecran ») ; nouveau `apercu.js` (images fixes à des instants donnés, dans `apercu/`).
  En attente : l'avis de l'utilisateur sur la v1, puis son tournage (il m'envoie le film, je remets le son propre dessus).
  **Version 2 avec voix off (23 oct. 2026)** : voix ElevenLabs « Eric - Dynamic and Energetic » générée par l'utilisateur
  (formule payante nécessaire pour un usage commercial). Les pauses demandées n'ont pas été respectées : `voix-spot.js`
  coupe aux silences et pose chaque phrase sur sa scène → `son/spot-voix-calee.wav` (détail dans `texte-voix-spot.md`).
  La vidéo passe à **21,12 s** (44 temps) pour finir la voix. `rendu.js` : `window.VOIX_REGLAGE` (baisse de la musique,
  ici seuil .06 / ratio 3, la musique reste ~15 dB sous la voix) et **`--son-seul`** (refait le son en 6 s sans refaire
  les images). Je n'ai pas écouté le résultat : l'ordre des phrases est déduit de leurs durées.
  **Profil TikTok** (même jour) : `marketing/profil/profil-sombre.png` et `profil-orange.png` (Vini, 1080 × 1080, orange
  conseillé), fabriqués par `marketing/profil/profil.js`. Bio et description du post proposées dans la conversation.
  **Décision de l'utilisateur : le compte TikTok @djingoood vise les gens qui s'intéressent au DJ** (débutants avec une
  table), **pas l'audience IA / Claude** : textes, descriptions et hashtags parlent aux DJ, sans #claude ni #ia.
  **Postée sur TikTok par l'utilisateur le 23 oct. 2026** (la version avec voix). Il aime beaucoup ce format (pub motion
  design premium + voix off) : à reprendre pour les prochaines vidéos, « on verra plus tard pour en refaire ».
- **Lot 40 « Le calage » (chapitre 5) publié le 21 oct. 2026** (voir l'entrée « Lot 40 »). **Ensuite : le chapitre 6 « Hot cues
  et boucles »**, plan validé par l'utilisateur le 21 oct. : 7 niveaux (poser un repère, lancer depuis le repère, B attend en
  boucle, prolonger l'outro, la montée 16 → 8 → 4, le double drop, sans filet), note en millisecondes, **Quantize allumé
  aux niveaux 1 à 4 et éteint aux niveaux 5 à 7**, ouverture avec le chapitre 2 (14 étoiles au chapitre 1), morceaux du
  site au même tempo (pas de calage). Il faut aussi dessiner sur la piste les hot cues posés et la zone de la boucle.
- **Lot 39 « La table complète » publié le 20 oct. 2026** (voir l'entrée « Lot 39 »). Gardien : feu rouge, corrigé.
  **Les 12 nouveaux numéros MIDI de la FLX4** (DEFAULT_MAP) et ceux des molettes et des pads, relevés dans Mixxx et relus
  un par un par le gardien, **sont publiés avec l'accord explicite de l'utilisateur**, avant la checklist (points 21 à 26). Corrigés : sur téléphone, seules les commandes du niveau
  s'affichent (LANCE B et « Arrêter » sortaient de l'écran) ; pads de la FLX4 en BEAT LOOP rangés comme à l'écran (pads
  1 à 3 = 4, 8, 16 temps, pad 4 = sortie ; note 77 = RELOOP/EXIT) ; filtres de B à courbe plate (au neutre, le son de B ne
  bouge plus) ; valeur d'un potard de la table de mixage au survol ou quand il bouge ; CUE et PLAY aux couleurs de leur
  platine ; points 21 à 26 de la checklist. **Ensuite : le chapitre 5 « Le calage »**, plan présenté (7 niveaux :
  entendre le décalage, pousser/freiner, la bonne vitesse, la vitesse à l'oreille, au casque, lancer et caler, sans filet ;
  note continue, ★★★ sous 15 ms 85 % du temps). **L'utilisateur a dit oui aux quatre questions** : les 7 niveaux dans cet
  ordre, ouverture en même temps que le chapitre 2 (14 étoiles au chapitre 1), casque simulé (B tout bas dans les
  enceintes) sans sortie casque, seuils 15 / 25 ms à ajuster après ses essais sur la FLX4.
- **Lot 36 « Identité et interface » publié le 20 oct. 2026** (accord de l'utilisateur ; 353 tests verts, gardien : feu
  orange sans blocage). Voir l'entrée « Lot 36 » plus bas pour les décisions à ne pas défaire (l'orange reste la
  platine A, le violet reste la couleur de DJingood, la maquette de Lou n'est qu'une inspiration). **Prochain travail :
  le lot A « la table complète »** (voir la décision du 20 oct. juste en dessous), en commençant par chercher la
  liste MIDI officielle Pioneer de la FLX4 et par une maquette à montrer avant le code. Reste à refilmer la vidéo
  « La transition ratée » avant de la diffuser (« Jouer » a changé de place).
- **Lot 38 « Toutes les tables » publié le 20 oct. 2026** (accord de l'utilisateur ; 370 tests verts, gardien : feu rouge
  puis feu orange ; voir l'entrée « Lot 38 » plus bas). **Ensuite, lot A « la table complète »** : maquette
  montrée le 20 oct. (`captures/maquette-table/`, hors Git : deux platines avec molette, tempo, CUE, PLAY, 4 pads en
  HOT CUE ou BOUCLE ; table de mixage TRIM / HI / MID / LOW / FILTRE, CUE casque, vumètres, crossfader ; vue « Sans
  aides »). Trois questions posées, sans réponse encore : consigne repliée et seules les commandes du niveau allumées
  pendant une partie ; 4 pads ou 8 ; ordre de travail (son, puis table à l'écran, puis branchement sur les tables).
- **Nouveau début pensé pour le PC (18 oct. 2026), validé sur maquette par l'utilisateur** (lot à faire après le 36).
  L'écran s'appelle **« Prépare ta table »** (étapes : Toi · Ta table · Niveau 1), choix de l'utilisateur : ni « cabine »
  (jargon), ni « platine » (dans le site, une platine est une moitié de la table, A ou B). Constat : le début copiait
  Duolingo (appli de téléphone) alors que 90 % des joueurs seront sur PC avec la table en USB ; une dizaine d'écrans
  (6 questions, 4 de guide, la fiche PLAY) avant de toucher la table, qui n'est jamais branchée pendant ce temps.
  Proposition : accueil en grand → une seule question (« Tu as déjà mixé ? ») → **« Prépare ta table »** (navigateur,
  table reconnue toute seule avec l'autorisation MIDI demandée à ce moment-là, un geste qui fait bouger le dessin, test du
  son) → niveau 1 directement ; objectif du jour et compte après la première partie ; « Pourquoi tu veux mixer ? » retiré tant
  que rien ne s'en sert. **Maquette** (hors Git) : `captures/maquette-debut/index.html` (via `node tests/serveur.js`, barre
  « MAQUETTE » pour changer d'écran ou simuler une table ; dans Chrome, elle écoute la vraie table, jamais essayé) et
  ses captures dans `captures/maquette-debut/captures/`. À faire avant le lot 37, qui dépend des questions posées.
- **Décision du 20 oct. 2026 : monter beaucoup le niveau, avec tous les boutons de la table.** L'utilisateur veut
  qu'un DJ qui mixe depuis un an trouve les exercices difficiles. Le site reste un **jeu pour s'entraîner** (on ne
  remplace pas rekordbox, pas de mode « mix libre »), mais les exercices notés doivent se servir de toutes les
  commandes. Ordre validé : **A. la table complète** (aigus/médiums/basses et TRIM sur A et B, crossfader, tempo,
  molette, CUE casque, 4 hot cues, boucles 4/8/16/32 + exit, à l'écran et sur la FLX4 ; numéros MIDI pris dans la
  liste officielle Pioneer puis confirmés par « Vérifier ma table », jamais inventés ; maquette à montrer avant le
  code) → **B. chapitre 5 « Le calage »** (tempos différents, B ne se cale plus tout seul, calage au casque, décalage
  mesuré tout du long) → **C. chapitre 6 « Hot cues et boucles »** → **D. chapitre 7 « Comme en club »** (note
  continue sur 100 : basses doublées, creux/bosses de volume, décalage ; aucune aide). Les chapitres 1 à 4 ne
  changent pas. Le **test de placement** (aujourd'hui tout ou rien, 3 épreuves, aucun niveau annoncé) sera refait
  après, quand il y aura ces niveaux à mesurer ; question laissée ouverte : un niveau validé par le test vaut-il
  2 étoiles ou est-il seulement sauté ? **SoundCloud « Free Download »** : expliqué à l'utilisateur que ce n'est
  pas une licence (accord écrit de l'artiste ou CC0 / CC BY nécessaire) ; il se renseignera plus tard.
- **Ensuite : l'étape 4 du plan Notion, tester avec 3 à 5 débutants.** Le compte est fini
  et **essayé par l'utilisateur sur la production** : Google, création par e-mail, reconnexion, progression retrouvée
  dans un autre navigateur. `README.md` et la question « Faut-il créer un compte ? » de `presentation.html` en parlent.
  Le **message à envoyer aux testeurs** attend toujours dans `marketing/message-testeurs.md` (hors Git) : il n'a été
  envoyé à personne, c'est à l'utilisateur de choisir ses testeurs. Quand les rapports arrivent, les lire ensemble et
  en tirer la liste des corrections. **Ne jamais se connecter à sa place, ni inventer de clés Firebase.**
  Ne jamais ajouter `.gitignore` (modifié localement pour `marketing/video/sortie/`) ni `marketing/` à un commit.
- **Tout est en ligne** : étapes 1 à 3 du plan Notion, puis lots 0 à 21, 23 à 26 et 28 à 35 (quiz et badges, outils pour les testeurs, clarté pour les débutants, objectif du jour,
  page de présentation, rangement des écrans, Passer au vrai étape par étape, niveaux plus courts, chapitre 4
  « Les combos », ralenti des combos, thème « Cabine pure », « Passer au vrai » visuel, clarté pour un vrai
  débutant et fiches « Découvre ce bouton », autres tables et schéma vivant, Mode Expert, nouveau nom DJingood, « Mes progrès » refait, vraie musique, nouvel ordre du chapitre 1, Premiers pas avec Vini, « Ça bouge », quêtes du jour, Vini sur l'accueil et sons, Vini partout, prêt pour les testeurs, compte Google, écran de compte ;
  le lot 22 a été abandonné, le lot 27 est une direction artistique sans code). `main` = `origin/main`, à une
  note de documentation près (ce fichier), à envoyer avec le prochain lot.
- **En attente côté utilisateur, rien n'a été fait** : la vérification de la vraie FLX4. Elle se fait maintenant
  **dans le site** : « Ma table » → « Vérifier ma table pas à pas » (20 étapes, 10 min, lot 33) ; `tests/CHECKLIST-FLX4.md`
  reste la version papier. Aucun lot n'a été vérifié sur la table. À relire en particulier : le schéma de
  « Ma table » et les consignes des missions de « Passer au vrai », écrits de mémoire ; un vrai export
  rekordbox (l'import n'a vu qu'un faux fichier) ; la lisibilité du thème sombre pendant une partie.
- **Le point 16 de la checklist** donne les numéros MIDI des commandes non branchées (HI, crossfader,
  jog, pads) : il les faut avant de proposer de nouveaux exercices. Ne pas inventer ces numéros.
- **Non publié, sur ce PC seulement** : branche `essai-vrais-morceaux` (bouton « Vrais morceaux », écrit
  contre l'ancien `index.html`, à reporter dans `js/audio.js` et `js/demarrage.js`) et dossier
  `audio-essai/` (Splashkabona 117 BPM, Deep House Sunset 122,5 BPM, plus deux morceaux trop lents ;
  licences non vérifiées, il faut le lien et l'auteur de chacun). Piste Suno abandonnée.
- **Vrais morceaux, recherche du 13 oct. 2026** : 10 MP3 de Free Music Archive dans `audio-essai/fma/` (hors Git),
  licence lue sur la page de chaque morceau, tempo mesuré par analyse (stable sur tout le morceau).
  Play House (Paris), **CC0** : Dj 125 BPM (sans voix), On My Mind 124, Like An Animal 124, The Power Of The
  Beat 124, I'm Lost 120, Mezoued 120, Deep House Soul 122 (les six derniers avec voix). Pages :
  `freemusicarchive.org/music/play-house/...`. Tommaso Croce, **CC BY 4.0** (crédit obligatoire) : Don't
  Snooze 123 ; CLADE Industries 144 et Rombo Di Tuono 136 sont trop rapides. Pages :
  `freemusicarchive.org/music/Dilating_Times/single/...`. Non fait : écoute par l'utilisateur, tonalités,
  repérage des intros et outros. Aucun morceau ne finit par une outro sans basses. Il manque de la techno
  vers 125-130 BPM. Deep House Sunset = Alex Morgan, CC BY 4.0, généré par IA. Splashkabona : aucune
  licence libre trouvée, ne pas publier.
- **Deuxième recherche (13 oct. 2026)**, licence lue sur chaque page, tempo mesuré en lisant le son sans
  l'enregistrer : techno **CC0** de Keith Jars (Atlantide 125, Aquatic Kiss 127, Aquatic Vision 129,
  Walkyra 120) ; house sans voix : Koi-discovery « Ultimate_Rainbow » 120 (CC0), HoliznaCC0 « Retro
  Synths » et « Back In The 80s » 120 (CC0), 1000 Handz « Mother Soil » 125 (CC BY), Jason Shaw « The Big
  House » 125 (CC BY), Tommaso Croce « Crawling Seeds » 124,5 (CC BY) ; Decktonic, album « Forgotten
  Machines », 7 morceaux à 128 (CC BY). Pas téléchargés, pas écoutés. À la demande de l'utilisateur,
  `croce-clade-industries.mp3` et `croce-dont-snooze.mp3` sont sortis de `audio-essai/fma/` (rangés dans
  `audio-essai/retires/`).
- **Sujets ouverts, aucun commencé** : vrais morceaux libres de droits (CC0 ou CC BY), nouveaux exercices
  (HI, crossfader, hot cues, loops, beatmatching), puis comptes et paiement. Les 25 questions du quiz
  (`js/quiz.js`) n'ont pas encore été relues par l'utilisateur.
- **Façon de travailler validée par l'utilisateur** : présenter un lot, attendre son accord, travailler
  sur une branche `lot-N-nom`, lancer `npm test`, montrer des captures si l'écran change, puis demander
  l'accord avant `git push`. Après un push : vérifier la production, mettre à jour Notion.

## Où on en est
- **Lot 0 (13 oct. 2026)** : Git installé, dossier de travail `Documents\coach-dj` (l'ancien
  `Documents\coach-bass-swap` et sa sauvegarde datée restent intacts). Branche `lot-0-tests` : Playwright
  pour Node, fausse table MIDI, 63 tests. Branche `essai-vrais-morceaux` : essai local du bouton
  « Vrais morceaux » (fichiers de `audio-essai/`, ignorés par Git, droits non vérifiés). Rien de publié.
- **Lots 0 et 1 publiés le 13 oct. 2026** (accord de l'utilisateur), `main` = commit `38a3e27`.
- **Lot 1 (13 oct. 2026)** : `cleanMap` valide `coach-midi-map` à la
  lecture (entrée invalide, manquante ou en double → réglage d'origine), l'apprentissage refuse un contrôle
  déjà attribué, les valeurs reçues sont bornées, les positions sont oubliées quand la table est débranchée.
  65 tests verts. Pas encore vérifié sur la vraie FLX4.
- **Lot 2 (13 oct. 2026)** : branche `lot-2-modules`, non publiée. `index.html` découpé en `styles.css`
  et 12 fichiers `js/`, code identique ligne pour ligne (vérifié par comparaison automatique). 66 tests verts.
  La branche `essai-vrais-morceaux` modifie l'ancien `index.html` : il faudra reporter son changement
  dans `js/audio.js` et `js/demarrage.js` si on la reprend.
- **Lot 2 publié le 13 oct. 2026.**
- **Lot 3 (13 oct. 2026)** : branche `lot-3-parcours`, non publiée. Deux parcours sur l'accueil
  (`js/parcours.js`) : « Je débute » (guide → bases → entraînement → ch. 2 → ch. 3 → Passer au vrai) et
  « Je sais déjà lancer deux morceaux » (test de placement → bases → ch. 2 → ch. 3 → entraînement →
  Passer au vrai). Mêmes niveaux et mêmes règles de déblocage pour les deux (décision de l'utilisateur).
  L'accueil affiche la prochaine étape et la liste des étapes. Un test de placement raté renvoie au
  premier geste raté. 79 tests verts. Pas vérifié sur la vraie FLX4.
- **Lot 3 publié le 13 oct. 2026.**
- **Lot 4 (13 oct. 2026)** : branche `lot-4-sombre`, non publiée. Étape 1 : couleurs en dur remplacées
  par des couleurs nommées, 10 captures identiques au pixel près. Étape 2 : thème sombre « Cabine »,
  police Inter, mascotte retirée, thème clair supprimé. 79 tests verts, contraste des textes contrôlé.
- **Lot 4 publié le 13 oct. 2026.**
- **Lot 5 (publié le 13 oct. 2026, à la demande de l'utilisateur, avant la checklist FLX4)** : Page « Ma table » (`#table`, ouverte par
  la pastille de la table en haut à droite) : schéma simplifié de la FLX4, explication de chaque commande,
  réaction en direct des 10 commandes qui ont un réglage MIDI, réapprentissage, retour aux réglages
  d'origine. 95 tests verts. **Le dessin et les noms des commandes sont faits de mémoire : l'utilisateur
  doit les relire avec sa table sous les yeux.** HI, TRIM, crossfader, CUE, pads, jog, tempo, BEAT SYNC et
  CFX B sont dessinés et expliqués mais sans réglage MIDI (numéros non vérifiés, à ne pas inventer).
- **Lot 6 (13 oct. 2026)** : branche `lot-6-quiz-badges`, non publiée. Quiz (`js/quiz.js`) : 25 questions,
  « Question bonus » sur la carte de résultat d'un niveau réussi, carte « Quiz éclair » (5 questions) dans
  S'entraîner, 5 XP par question trouvée (une seule fois). 13 badges calculés depuis la progression,
  section « Mes badges » sur l'accueil, annonce sur la carte de résultat. Ne touche ni au MIDI ni à
  l'audio. 111 tests verts. **Les questions sont à relire par l'utilisateur.**
- **Lot 6 publié le 13 oct. 2026.**
- **Lot 7 (14 oct. 2026)** : branche `lot-7-testeurs`, non publiée. Préparation de l'étape 4 (tests avec des
  débutants), dans `js/avis.js` : bouton « Mon avis » en haut (3 questions, gardées avec l'écran où on
  était), « C'était clair ? » sur la carte de résultat, journal local `coach-journal` (temps passé,
  jours, parties, réponses, avis, 5 dernières erreurs), « Copier mon rapport » (texte à coller dans un
  message), « Tout recommencer à zéro » (efface tout `coach-*` sauf `coach-midi-map`). Page
  `testeurs.html` : la fiche à envoyer aux testeurs. Bouton e-mail prêt mais masqué tant que `AVIS_MAIL`
  est vide (adresse à demander à l'utilisateur, ne pas la deviner). Sur téléphone, « Mon avis » est au
  bout de la barre du haut, qui défile. 124 tests verts.
- **Lot 7 publié le 14 oct. 2026**, sans bouton e-mail (décision de l'utilisateur : `AVIS_MAIL` reste vide).
- **Lot 8 (14 oct. 2026)** : branche `lot-8-clarte`, non publiée. Issu d'un audit du parcours débutant sans
  table. Étape « Les parties d'un morceau » dans le guide (`ONB`, `parts`) ; `LEX` + `lexOf` dans
  `js/niveaux.js` : mots du DJ expliqués dans « Comment faire ? » (`#llex`) ; échec de lancement donné en
  écart (« 8 temps trop tôt »), même chiffre sur le schéma ; `stageIntoView()` amène la scène en haut
  de l'écran au choix d'un niveau (la barre collée en bas recouvrait la piste) ; « Test de placement »
  masqué des chapitres dans le parcours `debut` ; accueil : badges gagnés + 3 suivants, bouton
  « Voir tous les badges » ; « L'écho out » avec accent. Non fait, à voir avec les testeurs : 23 s
  d'attente avant le premier geste du niveau 2. 132 tests verts.
- **Lot 8 publié le 14 oct. 2026.**
- **Lot 9 (14 oct. 2026)** : branche `lot-9-objectif`, non publiée. `js/objectif.js` (chargé entre `guide` et
  `quiz`) : objectif du jour de 5, 10 ou 15 min (10 par défaut), rempli par le temps des parties (démos
  comprises, `run.gT` → `goalAdd` dans `stopRun`) et du quiz (300 s au plus par ouverture). Clé
  `coach-objectif` : `min`, `jours` (secondes par jour, 60 derniers), `faits` (jours atteints), `best`
  (meilleure série). Encart avec anneau sur l'accueil (`#homeGoal`, remplace la bulle quand un parcours
  est choisi) ; ligne `#rGoal` sur la carte de résultat (`goalNote`). Badges « Régulier » et « Accro »
  : série d'objectifs (ou ancienne série de défis). La série du défi du jour s'affiche « d'affilée ».
  142 tests verts.
- **Lot 10 (14 oct. 2026)** : branche `lot-10-presentation` (partie de `lot-9-objectif`), non publiée.
  `presentation.html` : page pour les inconnus (promesse, « Comment ça marche » en 3 étapes avec images,
  deux parcours, matériel, questions fréquentes, bouton « Essayer gratuitement » vers `index.html`).
  Images dans `img/`, fabriquées depuis le vrai site par `node tests/images-presentation.js` (à relancer
  quand ces écrans changent). Styles préfixés `.pres` dans `styles.css`. La page d'accueil du site reste
  `index.html` : faire de la présentation la page d'arrivée est une décision à prendre avec l'utilisateur.
  « Gratuit pendant la phase de test » est écrit sur la page. 145 tests verts.
- **Lots 9 et 10 publiés le 14 oct. 2026**, avec les agents `.claude/agents/` (accord de l'utilisateur, avant la
  checklist FLX4). Restent à décider : garder « Gratuit pendant la phase de test », et faire ou non de
  `presentation.html` la page d'arrivée.
- **Lot 11 (14 oct. 2026)** : branche `lot-11-rangement`, non publiée. Demande de l'utilisateur : « beaucoup
  trop d'informations sur une page ». Principe : un écran = une chose à faire. Accueil : prochaine étape +
  anneau de l'objectif ; le parcours est replié (`#pathDetails`, résumé `#pathSum`). Nouvelle page
  **« Mes progrès »** (`#progres`, `vProgres`, `renderProgres` dans `js/parcours.js`) ouverte par la
  pastille du niveau (`a.lvlchip`, qui contient aussi les étoiles) : tuiles, réglage de l'objectif
  (`#progGoalSet`), tous les badges (`#homeBadges`, bouton « voir tous » supprimé). Niveau : chapitres
  repliés derrière `#chapBtn` (`chapMenu`), chapitres « Bientôt » retirés, style replié derrière
  `#styleBtn` (`#styleOpts`), paragraphe `.after` supprimé (clavier dans « Comment faire ? »). Carte de
  résultat : étoiles, titre, conseils, boutons, puis une ligne `.rmeta` (XP, badge, objectif), le schéma
  dans `<details id="cmpBox">` (redessiné à l'ouverture, `cmpLast`), « C'était clair ? » en bas.
  149 tests verts.
- **Lot 11 publié le 14 oct. 2026** (accord de l'utilisateur, avant la checklist FLX4).
- **Lot 12 (14 oct. 2026)** : branche `lot-12-vrai`, non publiée. « Passer au vrai », une étape à la fois
  (`js/rekordbox.js`) : 3 paires par page (`RB_PER`), la liste se replie sur la paire choisie (`#rbPairSum`,
  « Changer de paire », `rbChoosing`), une seule mission affichée avec « C'est fait » (`.rbok`, `rbCheck`)
  et 6 pastilles (`#rbDots`), « Voir toutes les missions » (`rbShowAll`), « Choisir une autre paire »
  (`#rbAgain`) quand la paire est validée. Calcul des paires et textes des missions inchangés. Image
  `img/accueil.jpg`, `img/apprendre.jpg` et `img/vrai.jpg` refaites. 153 tests verts.
- **Lot 12 publié le 14 oct. 2026.**
- **Lot 13 (14 oct. 2026)** : branche `lot-13-rythme`, non publiée. Demande de l'utilisateur : niveaux trop longs
  quand il y a peu à faire. Chaque niveau du chapitre 1 (donc aussi du chapitre 2) a son début et sa fin
  (`[début, fin]` juste après `BASE_LESSONS`) : la partie s'arrête peu après le dernier geste noté
  (« Le bon moment » : 48 s → 12 s). Niveau 2 : premier repère « MONTE B » au temps 32 (avant, « Dans 47
  temps »). Légendes de démo ramenées avant la fin. Notation inchangée. 156 tests verts.
- **Lot 14 (14 oct. 2026)** : branche `lot-14-combos` (partie de `lot-13-rythme`), non publiée. Chapitre 4
  « Les combos » dans `js/combos.js` (chargé **avant** `niveaux.js`) : `CH4_LESSONS` (Filtre et swap, La
  transition éclair, Écho et drop sans filet, Le grand mix), décrits par un objet `c` (cutLowB, bFull,
  swap, filt, aOut, cut, echo) qui sert à la démo (`ideal4`), aux contrôles automatiques, aux réactions
  (`judge4`) et à la note (`eval4`, `evalSwap4`). Précision au demi-temps (`TOL` .5) et 3 étoiles
  seulement si tous les gestes sont justes. S'ouvre avec le chapitre 2 (`ch4Unlocked`). Clé `coach-ch4`.
  `lessonsOf(n)` donne les niveaux d'un chapitre. Pas d'étape dans les parcours, pas de question de quiz
  propre (question générale). `noCount` : niveau sans compte à rebours. Un test « robot » joue chaque
  combo parfaitement et vérifie les 3 étoiles. Chapitre 5 « La soirée » reste caché (`soon`). `cleanBank` ne garde
  que des notes de 1 à 3 dans toutes les clés d'étoiles (une note abîmée faisait planter la carte). 168 tests verts.
- **Lots 13 et 14 publiés le 14 oct. 2026** (accord de l'utilisateur, avant la checklist FLX4 : le chapitre 4 n'a
  été joué que par le test « robot », pas encore à la main sur la vraie table).
- **Lot 15 (14 oct. 2026)** : branche `lot-15-ralenti`, non publiée. Ralenti, **seulement au chapitre 4** et
  **seulement après deux échecs de suite** sur un même combo (consigne de l'utilisateur : garder les niveaux
  dynamiques). `speed` (1, 0,9 ou 0,8, remis à 1 à chaque changement de niveau), `slowFails`, `slowOffer(st)`
  appelé par `finish`, bouton `#slowBtn` sur la carte de résultat (« Réessayer au ralenti (90 %) », puis
  80 %, puis « Rejouer à 100 % » après une réussite). Le morceau est refabriqué au tempo réduit
  (`getSong`/`songSafe` prennent une vitesse) ; au ralenti, 2 étoiles au plus. Changer de niveau remet
  `slowFails` à zéro. 174 tests verts.
- **Lot 15 publié le 14 oct. 2026** (accord de l'utilisateur, avant la checklist FLX4).
- **Lot 16 (14 oct. 2026)** : branche `lot-16-cabine-pure`, non publiée. Demande de l'utilisateur : « trop de
  couleurs ». Thème « Cabine pure » choisi par l'utilisateur sur captures comparées : le violet, le vert de
  « Jouer », le surlignage brun et les taches décoratives deviennent neutres (blanc et gris) ; nouvelle couleur
  `--accent` (blanc) pour tout ce qui n'est pas une platine. **L'orange (`--a`) et le bleu (`--b`) sont
  réservés à ce qui touche aux platines A et B** (piste, potards, faders, LANCE B, schéma de la table, logo).
  Petits titres `.lnum` en gris, badges gagnés d'une seule couleur. Vert et rouge : messages réussi / raté ;
  jaune : étoiles. Images de la présentation refaites. Contraste contrôlé, 174 tests verts.
- **Lot 16 publié le 15 oct. 2026.** Bande « Les parties d'un morceau » du guide laissée orange (couleurs du
  morceau A) : à changer si l'utilisateur le demande.
- **Lot 17 (15 oct. 2026)** : branche `lot-17-vrai-visuel`, non publiée. Demande de l'utilisateur : « Passer au vrai »
  mal organisé, pas visuel, a l'air compliqué. Avant l'import : « Mixe ta propre musique », 3 étapes
  (`.rbsteps`), un gros bouton, l'exemple en petit lien. Après : **une seule paire en grand** (`#rbHero`,
  « Ta paire du jour », tirée de la date parmi les 10 meilleures, `rbSug`), deux platines dessinées A/B,
  trois pastilles Tempo / Tonalité / Style (`rbChips`), boutons « C'est parti » (`rbPickPair`) et « Une autre
  paire » (`rbNextSug`) ; la liste complète et la recherche sont derrière « Choisir une paire moi-même »
  (`#rbPairPick`, `rbChoosing`). Missions inchangées (une à la fois). Calcul des paires et textes des
  missions inchangés. Prévu ensuite : bouton « Jouer cette paire ici » avec les fichiers de l'utilisateur
  (essai « Ta musique » : import MP3 + grille rekordbox). « Une autre paire » parcourt `rbAll` (titre « Une
  paire pour toi », `rbMoved`), caché s'il n'y a qu'une paire. 182 tests verts.
- **Lot 17 publié le 15 oct. 2026.** Prochaine idée proposée : l'essai « Ta musique » (jouer les exercices avec
  les MP3 de l'utilisateur et la grille de son export rekordbox) ; il faut son export XML et 2 ou 3 morceaux.
- **Lot 18 (15 oct. 2026)** : branche `lot-18-clarte-debutant`, non publiée. Demande de l'utilisateur : pas clair pour
  un débutant ; au swap, l'encadré disait « LOW de B tout à gauche » et la bulle « LOW de B au milieu » en même
  temps. **Vocabulaire unique** : potard « normal » (à midi) / « coupé » (tout à gauche), filtre « neutre » /
  « tout à droite », fader « en haut » / « en bas » (`targetText`, `ACT`, consignes, messages). Avant de jouer :
  encadré **« Pendant le niveau »** sous le titre (`#plan`, `planSteps`, `renderPlan` dans `js/midi.js`), gestes
  dans l'ordre écrits départ → arrivée ; « Position de départ » (ancien « Mise en place », table branchée) avec
  un petit dessin par commande (`pictoOf`) ; la bulle ne donne plus le geste avant la partie. Niveau 4 : repère
  « B À FOND » au temps 56. **Guide** réduit à la musique (Bienvenue, phrases, parties d'un morceau, Tu es
  prêt). **Fiches « Découvre ce bouton »** (`FICHES`, `fichesOf`, `withFiches` dans `js/guide.js`, même
  fenêtre que le guide : `openOnb(étapes, { fiche, keys, after })`) : avant la première partie qui se sert d'une
  commande (PLAY, faders, LOW, filtre, écho, MID), avec le schéma allumé et un essai à l'écoute ; « Je connais,
  passer » ; jamais dans le parcours « deja », l'entraînement ou le test de placement ; « Revoir la fiche »
  dans « Comment faire ? ». Clé `coach-fiches`. Le bouton ON de l'effet compte dans la fiche de l'écho.
  Si la table n'est plus en place après une fiche, la bulle le dit et l'encadré « Position de départ »
  s'affiche. 195 tests verts (tests/outils.js marque les fiches comme vues par défaut).
- **Lot 18 publié le 15 oct. 2026** (accord de l'utilisateur, avant la checklist FLX4). À vérifier sur la table : la
  place du bouton ON dessiné dans les fiches, et ON de l'effet pendant la fiche de l'écho.
- **Lot 19 (15 oct. 2026)** : branche `lot-19-autre-table`, non publiée. Demande de l'utilisateur : rendre le site
  utilisable avec d'autres tables que la FLX4. **« Régler ma table »** pas à pas (`js/reglage.js`, chargé après `table`) :
  fenêtre `#reg`, 8 étapes `REG_STEPS` (faders A et B, LOW A et B, MID A, filtre A, PLAY B, bouton d'effet), schéma des
  fiches recopié avec le préfixe `rg-`. Un potard ou un fader est reconnu après 3 valeurs différentes ; le second
  message d'un potard « fin » (numéro + 32) est ignoré ; un bouton = une note, ou un message de potard 127 puis 0
  (marqué `cc` dans le réglage) ; une commande déjà reconnue est refusée (« Ça, c'est … ») ; « Je n'ai pas cette
  commande » ; Retour ; Échap annule sans rien enregistrer. Bandeau `#tableBar` sous l'en-tête quand une table qui
  n'est pas une FLX4 est branchée sans réglage (`tableEtat()` dans `js/midi.js` : `aucune`, `ok`, `nouvelle`, `flx4`).
  **Tant qu'elle n'est pas réglée, elle ne pilote rien** (`tableOn()`) : pas de position de départ, pastille
  « · à régler », curseurs à l'écran dans les fiches. Clé `coach-table` (`{ nom }`) ; avec elle, `cleanMap(s, true)` ne
  reprend aucun réglage de la FLX4 : une commande absente se fait à l'écran et ne bloque pas « Jouer » (`onScreen`).
  Une FLX4 branchée après une autre table : le bandeau propose de reprendre ses réglages (`flx4Map` dans
  `js/table.js`, aussi derrière « Revenir aux réglages de la DDJ-FLX4 »). Bouton « Régler ma table pas à pas » dans
  « Ma table ». Textes neutres (« ta table ») dans le guide, les fiches, les niveaux, une question du quiz (`b4a`,
  identifiant inchangé), l'accueil, Ma table, la présentation (matériel, question « Et si j'ai une autre table ? »)
  et la fiche des testeurs. « Tout recommencer à zéro » garde `coach-table` ; le rapport des testeurs donne le nom de
  la table. Une table dont Windows préfixe le nom (« 2- ») reste reconnue (`baseName`). Dans « Ma table », pas
  d'apprentissage commande par commande tant que la table n'est pas réglée. **Schéma vivant** (demande de l'utilisateur) :
  dans les fiches, « Régler ma table » et « Ma table », le fader dessiné monte et descend, l'aiguille du potard tourne et le
  bouton s'allume avec la vraie table (`onbSchemaSet`, `onbSchemaPress`, `onbSchemaSync` dans `js/guide.js`, aiguilles `.ndl` ;
  `tableSchemaSet` dans `js/table.js`) ; dans les fiches, aussi avec le curseur. 218 tests verts. **Aucune autre table essayée en vrai** : les numéros MIDI des tests sont inventés.
  Le casque à 4 canaux dépend de la carte son de la table, pas de son nom : à vérifier sur une autre table.
  **Risque à vérifier sur la vraie FLX4** : elle est reconnue au mot « FLX4 » dans son nom (`isFlx4`). Si elle
  s'annonce autrement, elle passe pour une autre table (bandeau « Nouvelle table », elle ne pilote rien avant réglage).
- **Lot 19 publié le 15 oct. 2026** (accord de l'utilisateur, avant la checklist FLX4). À vérifier sur la FLX4 : pastille
  sans « · à régler », pas de bandeau « Nouvelle table », fader et potards dessinés qui bougent dans le bon sens.
- **Lot 20 (15 oct. 2026)** : branche `lot-20-expert`, non publiée. Demande de l'utilisateur : niveaux « beaucoup trop faciles »,
  il faut que quelqu'un d'un peu expérimenté progresse. Constat : B était toujours calé sur le temps le plus proche
  (`launchB` arrondit), tolérance de 1 temps au chapitre 1, compte à rebours et repères. **Mode Expert** (`js/expert.js`,
  chargé après `piste`) sur les 7 niveaux du chapitre 1 seulement, hors entraînement et test de placement (`expertOn()`) :
  bouton `#expertBtn` dans les étiquettes du niveau (« Mode Expert · record N/100 »), préférence et records dans
  `coach-expert` (`{ on, best: { numéro de niveau: score } }`, validé à la lecture). En Expert : `TOL` = 0,25 ; pas de compte
  à rebours, de repère ni de « B partira ici » (même avant de jouer) ; départ 0, 4 ou 8 temps plus tôt au hasard ; B part
  à l'instant de l'appui (`launchExpert`), sans calage. Tout est mesuré **au temps entendu** (`heardTime` : sortie de la
  carte son, `getOutputTimestamp`, sinon `outputLatency`) et chaque geste de la table ou de la souris est noté à l'instant où
  il arrive (`gestureMark` → `snapFrame`). Notes continues en millisecondes (`evalLaunchX`, et `xv` / `dur` dans les
  évaluations du swap, de l'écho et de la coupure quand `xRun`), score sur 100 = moyenne des gestes, étoiles : 90 → 3,
  60 → 2 ; `expertResult` garde le record. Le mode normal ne change pas. Le test de placement met le Mode Expert de côté ;
  `quitPlacement` le rétablit (`tolOf`). 229 tests verts.
- **Lot 21 (15 oct. 2026)** : branche `lot-21-djingo` (partie de `lot-20-expert`), non publiée. **Nouveau nom : « DJingo »**
  (décision de l'utilisateur ; devenu « DJingood » le 22 oct. 2026, voir le lot 42) dans les pages, le guide, le rapport des
  testeurs, la présentation, la fiche des testeurs, le README, les agents. Les noms internes ne changent pas : clés `coach-*`,
  dépôt, adresse https://coach-bass-swap.vercel.app (changer d'adresse ou de nom de projet Vercel est une décision à part).
  Avant d'acheter un domaine ou un logo, vérifier les marques (INPI, EUIPO) et la proximité avec « Duolingo ».
  Images de la présentation refaites.
- **Vidéo DJingood (15 oct. 2026)**, dans `marketing/` (hors Git) : `marketing/video/djingo.html`, animation sans capture du site
  (accroche, silence avant le drop, logo sur le drop, jeu de rythme, table qui bouge, Mode Expert, progression, appel),
  musique « Dj » de Play House (CC0) à partir de 1 min 54,968 s, drop au temps 16 de la vidéo. `node marketing/video/rendu.js
  djingo` → `marketing/video/sortie/djingo-tiktok.mp4` et `-sans-son.mp4` (27 s). « Gratuit pendant la bêta » écrit à la fin.
- **Lots 20 et 21 publiés le 15 oct. 2026** (accord de l'utilisateur, avant la checklist FLX4 ; points 17 et 18 ajoutés à
  la checklist : FLX4 reconnue sans « à régler », et score du Mode Expert avec le casque de la table).
- **Vrai export rekordbox essayé le 16 oct. 2026** : `audio-essai/rekordbpx.xml` (hors Git), 1061 morceaux (rekordbox 6.8.6),
  1009 avec tempo et tonalité, importé en 0,2 s sans erreur ; paire du jour correcte. Les fichiers audio qu'il cite ne sont
  **pas sur ce PC** (autre ordinateur de l'utilisateur) : pour l'essai « Ta musique », il doit copier 2 ou 3 MP3 dans
  `audio-essai/`. Sa collection : surtout afro house, deep house, tech house, 118-130 BPM.
- **Lot 22 abandonné (16 oct. 2026)** : branche `lot-22-trouver` gardée, **jamais publiée**. Liens « Trouver des morceaux qui
  vont avec » vers DigDeeper et Beatport ; l'utilisateur ne voulait pas de redirection mais la même chose sur le site
  (comme digdeeper.fm). Bloqué par les droits : Deezer réserve son API à un usage non commercial, Spotify ne donne plus
  recommandations, tempo ni tonalité aux nouvelles applis (nov. 2024). Possible plus tard : même outil limité à la
  collection de l'utilisateur, ou partenariat (DigDeeper, Beatport). L'utilisateur a dit « tant pis, on passe à autre chose ».
- **Lot 23 (16 oct. 2026)** : branche `lot-23-progres`, non publiée. Demande de l'utilisateur : « Mes progrès » ne ressemble
  à rien, trop d'informations, badges pas beaux. Page refaite en cartes (`renderProgres` dans `js/parcours.js`, `#vProgres`
  dans `index.html`) : niveau en grand avec barre et « Encore N XP pour le niveau N+1 » (`xpTotal` dans `js/niveaux.js`,
  aussi utilisé par `renderHud`) ; « Aujourd'hui » (anneau `#pgRing`, choix 5/10/15 min replié derrière « Changer mon
  objectif », `#pgGoalBox`) et la série (`#pgStreak`, record `#pgBest`) ; **ton prochain badge** (`badgeNext` : celui dont la
  barre est la plus remplie, `BADGE_PROG` dans `js/quiz.js` donne [actuel, but, unité, où aller], bouton « Y aller ») ;
  **médailles** (`renderBadges` : `BADGE_ICON`, dessins en traits, dorées `--mid` sur `--medal-bg` quand gagnées, grises
  avec cadenas sinon, gagnées d'abord ; toucher une médaille l'explique dans `#pgMedalInfo`) ; « Mes chapitres » (barre
  d'étoiles par chapitre ouvert, clic pour l'ouvrir ; chapitres fermés : ce qu'il manque). Les anciennes cases `.ptile` et
  le nombre de réponses au quiz ont disparu. **Défaut ancien corrigé** (déjà en ligne) : depuis les niveaux 5 à 7 du
  chapitre 1, ouvrir le chapitre 4 (4 niveaux) faisait planter la page ; `selectLesson` remet `li` à 0 s'il n'existe pas.
  234 tests verts.
- **Lot 23 publié le 16 oct. 2026** (accord de l'utilisateur). Médailles et flamme dorées (`--mid`) : l'utilisateur n'a pas
  dit si c'était trop coloré ; à reprendre s'il le demande.
- **Lot 24 (16 oct. 2026)** : branche `lot-24-oreille`, non publiée. Défaut signalé par l'utilisateur (capture) : à l'oreille
  (chapitre 2), un geste déjà fait affichait son repère validé (✓) **devant** la ligne, à l'endroit du bon moment, ce
  qui trahissait la phrase ; même trou en Mode Expert. `markShown` (`js/piste.js`) : sans repères, rien devant la ligne,
  le repère et sa note réapparaissent une fois la ligne passée. Brouillard rendu tout à fait opaque au-delà de la ligne.
  235 tests verts.
- **Lot 24 publié le 16 oct. 2026** (accord de l'utilisateur).
- **Vidéo « le rêve » (16 oct. 2026)**, dans `marketing/` (hors Git) : `marketing/video/djingo-reve.html` (chambre, plongée dans
  le vinyle, « …c'était TOI », drop avec foule, lasers et mur de LED, trois rêves, le site en trois mots, « Deviens DJ »),
  même musique et même drop que `djingo.html`. `node marketing/video/rendu.js djingo-reve` → `sortie/djingo-reve-tiktok.mp4`.
- **Lot 25 (16 oct. 2026)** : branche `lot-25-vrais-morceaux`, non publiée. Choix **« Vraie musique »** dans « Morceaux » (style
  `vrai`, nom choisi parce que « Les vrais morceaux » est déjà le titre du chapitre 3) : chapitres 1 et 4 joués sur de vrais
  morceaux de Play House (**CC0**). `js/vrais.js` (chargé après `audio`) : `VRAIS` (2 paires : A « Dj » ou « Like An Animal »,
  B0 l'autre, B1 « The Power Of The Beat », dont l'intro a des basses), `vraiSong` (charge `musique/*.mp3`, décode dans un
  contexte hors ligne, ralenti du chapitre 4 par `vraiSlow` = comme un disque, plus grave), repli sur la house du site si le
  fichier ne se charge pas (étiquette « la vraie musique n'a pas pu se charger »). `getSong` passe la main à `vraiSong` pour
  `vrai`. Étiquette du niveau : « « Dj » puis « Like An Animal » · Play House ». Les extraits (`musique/`, 5 fichiers de
  65,8 s, 1,05 Mo chacun, publiés) sont faits par `node tests/vrais-morceaux.js` depuis `audio-essai/fma/` (hors Git) : coupés
  pile sur un temps, ramenés à 124 BPM (« Dj » est à 125), même volume. Grille mesurée : grosse caisse moyenne sur les temps
  de la grille, écart entre les extraits sous 10 ms ; Chrome décode les MP3 sans décalage (vérifié). « On My Mind » écarté
  (grille instable). L'entraînement, le chapitre 2 et le chapitre 3 gardent les morceaux du site. 241 tests verts. Écouté par
  l'utilisateur sur ce PC : « ça rend bien » (pas encore avec le casque de la FLX4). À sa
  demande, **« Vraie musique » est le choix par défaut** et en tête de la liste (un style choisi soi-même reste enregistré dans
  `coach-style` ; une valeur abîmée revient à `vrai`). Les tests jouent la house sauf indication contraire (`tests/outils.js`
  met `coach-style` à `house`). 243 tests verts.
- **Lot 26 (16 oct. 2026)** : branche `lot-26-ordre` (partie de `lot-25-vrais-morceaux`), non publiée. Demande de l'utilisateur :
  l'ordre du chapitre 1 venait de l'ordre d'ajout des niveaux. **Nouvel ordre**, chaque niveau ajoute une chose : 1. Le bon
  moment · 2. Le fader · 3. La coupure sèche · 4. L'écho out · 5. Le filtre · 6. Le swap des basses · 7. La transition complète
  (« Le final : tout toi-même, comme en soirée »). Le chapitre 2 suit le même ordre. Dans `js/niveaux.js` : `kind` écrit dans
  chaque niveau, `[début, fin]`, `TARGETS` et `DEMO_CAPS` renumérotés. **Progression déplacée une seule fois**
  (`ORDRE_1` = ancien numéro → nouveau, `ordreMigre`, clé `coach-ordre` = `2`) : `coach-lecons`, `coach-lecons-oreille`,
  `coach-ch2`, records de `coach-expert`, `coach-test` (`ko:N`), parties et « C'était clair ? » du journal (chapitres 1 et 2).
  Quiz : niveaux `b0`-`b6` renumérotés, **identifiants inchangés** (`b6a` est une question du niveau `b2`). Badges « Swap
  propre » et « Comme en soirée » : niveaux 5 et 6 (`bdBest`, `BADGE_PROG`). Test de placement : `P_STEPS = [0, 5, 6]`.
  Textes : étape « Les bases », README. Images de la présentation refaites (`tests/images-presentation.js` : swap = niveau 6).
  Tests : numéros de niveau mis à jour, `tests/outils.js` met `coach-ordre` à `2`, nouveau `tests/ordre.spec.js`.
  Après le gardien (feu rouge seulement à cause des 5 MP3, qui demandent l'accord de l'utilisateur) : la vraie musique n'est
  téléchargée que sur l'écran des leçons (`warmSongs`), extraits sans informations d'origine, présentation et checklist
  (point 19) à jour. 249 tests verts.
- **Lot 27 « Direction artistique » (16 oct. 2026)**, pas de code du site. Décision de l'utilisateur : retour d'une mascotte et
  d'**un peu** de couleur, façon Duolingo (il trouvait l'ancien site trop coloré). Page privée claude.ai (canvas) :
  https://claude.ai/artifact/MhEyunmwTB6inYCCAecyCd : trois mascottes animées sur le tempo (Vini le vinyle au casque, Axo
  l'axolotl aux branchies-égaliseur, Boomy l'enceinte), humeurs danse / parfait / raté ; une seule couleur ajoutée (violet UV
  `#8C5CFF` recommandé, rose néon et citron en comparaison) ; police Nunito ; boutons en relief, cartes de choix, bulle ;
  4 écrans d'accueil cliquables (niveau, objectif, bravo, série). Atelier de dessin : `captures/mascottes.html` (hors Git).
  **Choix de l'utilisateur : Vini, en violet.** Il garde le corps (vinyle, bras, jambes, casque) mais trouve le visage trop
  « kawaii » : planche « Vini · six visages » ajoutée (Cool, Lunettes, Rétro, Grands yeux, Minimal, LED ; atelier
  `captures/visages.html`, planche fabriquée par un script à partir de l'atelier). **Visage choisi : « Rétro »** (yeux noirs de dessin animé des années 30 avec
  une encoche, grand sourire, ni joues roses ni nez), appliqué à toutes les planches. Police Nunito validée. Suite prévue : lot 28 « Premiers pas » (accueil façon
  Duolingo), lot 29 « Ça bouge » (mascotte dans les niveaux, écran de fin, série).
- **Lot 28 « Premiers pas » (16 oct. 2026)** : branche `lot-28-premiers-pas` (partie de `lot-26-ordre`), non publiée. **Vini sur le
  site** : `js/vini.js` (`VINI_SVG`, `viniMettre(el, humeur)`, `viniHumeur`, `viniJoie` ; humeurs `danse`, `parfait`, `rate`), couleurs
  et mouvements dans `styles.css` (section « Vini », classes `vn-…`, tokens `--vini-…`, danse au tempo `--vini-beat`). **Premiers pas**
  (`js/premiers.js`, fenêtre `#pp` plein écran) : à la toute première visite (`ppAOuvrir` : ni parcours choisi ou déduit, ni
  `coach-accueil`), 6 écrans façon Duolingo, une question par écran, barre de progression, Retour, « Passer », bouton du bas grisé
  tant qu'on n'a rien choisi : bonjour de Vini → « Tu as déjà mixé ? » (4 niveaux ; 0 = parcours `debut`, sinon `deja`) → « Tu as
  quelle table ? » (FLX4, autre, souris ; Vini répond) → « Pourquoi tu veux mixer ? » (plusieurs choix) → objectif 5/10/15 min
  (`goalSet`, avec le délai annoncé) → « Par où tu commences ? » (bases ou test de placement, « Recommandé » selon le niveau). La fin
  choisit le parcours et mène au niveau 1 (le guide s'ouvre pour `debut`) ou lance le test de placement. « Passer » n'impose rien :
  l'accueil propose les deux parcours comme avant. Clé `coach-accueil` (`{ niveau, table, pourquoi, min, depart, fini }` ou
  `{ passe, fini }`), résumée dans le rapport des testeurs (`ppResume`). Le guide ne s'ouvre pas tant que les questions sont à
  l'écran. **Police Nunito partout** (site, présentation, fiche des testeurs). **Couleur de marque** violet (`--brand…`) : Vini et le
  bouton principal des Premiers pas seulement, pour l'instant. Tests : `tests/outils.js` marque les Premiers pas comme passés
  (`coach-accueil`), nouveau `tests/premiers.spec.js`. Images de la présentation refaites. 265 tests verts.
- **Lots 25, 26 et 28 publiés le 16 oct. 2026** (accord de l'utilisateur, MP3 compris, avant la checklist FLX4 ; gardien : feu orange).
  Production vérifiée : Premiers pas pour un nouveau venu puis guide, rien pour un habitué, Nunito chargée, nouvel ordre, partie sur
  la vraie musique (morceau A de 65,8 s), aucune erreur. Notion à jour. Prochain lot proposé : 29 « Ça bouge » (Vini dans les
  niveaux, écran de fin avec cartes XP / précision / temps, écran de série « 1 jour ! »).
- **Lot 29 « Ça bouge » (16 oct. 2026)** : branche `lot-29-ca-bouge`, non publiée. **Vini dans les niveaux** (`#lvlVini`, à gauche
  de la bulle de conseil, caché sur téléphone comme la bulle) : humeur `calme` (il cligne des yeux) hors partie ; pendant une partie,
  il danse **calé sur les temps du morceau** (`viniCale` dans `js/vini.js` : `--vini-beat` = `P`, `--vini-delay` selon `beatNow()`),
  saute de joie sur un message « ok » et baisse les bras sur un « bad » (`viniReagit`, appelé par `pop`), puis se recale.
  **Carte de résultat** (`resultatCarte`, `resultatVini`, `compte` dans `js/niveaux.js`) : Vini (joie si 2 étoiles ou plus,
  déception sinon), titre doré (`h2.win`), trois cartes qui se remplissent : XP gagnés (doré), précision = moyenne des gestes notés
  (vert), temps de la partie (violet) ; pas de carte d'XP en entraînement ni au test de placement ; `#rGain` ne garde que le record,
  le score Expert et les chapitres débloqués. **Écran de la série** (`openSerie` / `closeSerie` dans `js/objectif.js`, fenêtre
  `#serie`) : quand l'objectif du jour vient d'être atteint (fin de partie ou fermeture du quiz), Vini danse à côté d'une flamme,
  nombre de jours d'affilée en grand, semaine du lundi au dimanche avec les jours réussis cochés, « Continuer » (ou Échap) mène à la
  carte de résultat. Nouvelle humeur `calme` et classe `vn-fn` (notes de musique seulement quand il danse). Nouveau
  `tests/ca-bouge.spec.js`. 273 tests verts. Images de la présentation refaites.
- **Lot 29 publié le 16 oct. 2026** (accord de l'utilisateur ; gardien : feu orange, défaut d'Échap sur l'écran de la série corrigé
  avant : l'écouteur passe en premier et arrête la touche). Production vérifiée (Vini calme puis danse puis joie, écran de série,
  carte de fin +30 / 100 % / 0:12, aucune erreur). Notion à jour. À demander à l'utilisateur : le doré et les trois cartes de couleur
  font-ils trop ? Pistes suivantes possibles : Vini sur l'accueil et « Mes progrès », sons de réussite, quêtes du jour façon Duolingo.
- **Lot 30 « Quêtes du jour » (16 oct. 2026)** : branche `lot-30-quetes`, non publiée. Demande de l'utilisateur. `js/quetes.js` (chargé
  après `premiers`) : `QUETES` (12 quêtes : identifiant, difficulté 0/1/2, texte, but, compteur, `dispo()`), chaque jour trois quêtes
  (une par difficulté, compteurs différents) tirées de la date parmi celles qui ont un sens pour le joueur (`qtJour` : pas de quiz,
  défi, oreille ni Expert pour un débutant, pas de combo sans chapitre 4), gardées toute la journée. Compteurs du jour (`parties`,
  `demos`, `reussies` = 2 étoiles ou plus, `trois`, `expert`, `oreille`, `combos`, `quiz`) mis à jour par `questNote` (fin de partie,
  démos comprises, après `pracStep`) et `questQuiz` (chaque bonne réponse) ; le défi du jour se lit dans l'entraînement. **Coffre** par
  quête terminée (10, 15 ou 20 XP selon la difficulté, `questOuvrir`), une seule fois ; le total `xp` s'ajoute à `xpTotal`. Section
  `#homeQuetes` sur l'accueil (entre la prochaine étape et le parcours, cachée tant qu'aucun parcours n'est choisi), en-tête violet
  avec Vini, « N sur 3 · nouvelles quêtes dans N h ». Ligne `#rQuete` sur la carte de fin quand une partie termine une quête. Clé
  `coach-quetes` (`{ jour, ids, cpt, ouverts, xp }`, validée à la lecture ; un nouveau jour remet compteurs et coffres à zéro, garde
  `xp`). Nouveau `tests/quetes.spec.js`. 282 tests verts.
- **Lot 30 publié le 16 oct. 2026** (accord de l'utilisateur ; gardien : feu orange, compteur « 1 / 2 » sorti de la barre violette
  pour la lisibilité avant la mise en ligne). Production vérifiée (quêtes affichées, ligne de la carte de fin, coffre +10 XP, aucune
  erreur). Notion à jour. Toujours sans réponse : le violet et le doré font-ils trop ? Le violet sert désormais à Vini, au bouton des
  Premiers pas et aux quêtes (commentaire de `:root` mis à jour).
- **Lot 31 « Vini sur l'accueil et sons » (16 oct. 2026)** : branche `lot-31-vini-sons`, non publiée. Demande de l'utilisateur.
  **Vini sur l'accueil** (`#homeViniBtn` / `#homeVini`, à droite de « Ta prochaine étape », sous le texte sur téléphone) : `homeVini()`
  dans `js/parcours.js` choisit sa phrase (`#homeTip`) : coffre à ouvrir (`questCoffres` dans `js/quetes.js`), objectif atteint, série à
  garder, ou bonjour selon l'heure ; il danse s'il y a quelque chose à fêter, sinon il attend ; le toucher le fait sauter. C'est
  le seul Vini de l'accueil (celui de l'en-tête des quêtes a été retiré) : il saute quand on ouvre un coffre. **Sons** (`js/sons.js`,
  chargé après `vrais`) : notes fabriquées dans le navigateur (`sonNote`, `SONS`, `son(nom)`), aucun fichier, par la sortie
  générale ; `pop()` sonne selon le message (réussi, presque, raté ; jamais pendant une démo), `chime()` ne double pas un message qui
  vient de sonner ; fin de partie : une note par étoile puis un accord, ou deux notes qui descendent (rien si l'écran de série passe
  devant, qui a son propre son) ; coffre, série, quiz, choix des Premiers pas, fin du test de placement et du mini-set. Bouton
  haut-parleur `#sonsBtn` dans l'en-tête (clé `coach-sons`, `0` = coupés). Images de la présentation refaites (sur `img/accueil.jpg`, Vini annonce
  un coffre, message valable à toute heure). Point 20 ajouté à la checklist FLX4 (les sons au casque de la table). Nouveau `tests/vini-sons.spec.js`. 291 tests verts.
- **Lot 31 publié le 16 oct. 2026** (accord de l'utilisateur ; gardien : feu orange). Production vérifiée (Vini annonce le coffre et
  danse, un seul Vini, le coffre joue ses 5 notes, contexte audio lancé, bouton des sons qui coupe et garde `coach-sons` à `0`, aucune
  erreur). Notion à jour. Prochaine étape du plan : tester avec 3 à 5 débutants (fiche `testeurs.html`), et la checklist FLX4 (20 points).
- **Couleurs validées par l'utilisateur (16 oct. 2026)** : le violet (Vini, Premiers pas, quêtes) et le doré (titres réussis, série,
  étoiles, XP) lui conviennent. Ne pas les retirer.
- **Lot 32 « Vini partout » (16 oct. 2026)** : branche `lot-32-vini-partout`, non publiée. Choix de l'utilisateur parmi 4 pistes.
  **Coin Vini** commun (`viniDit(nom, texte, humeur)` et `viniSaute(nom)` dans `js/vini.js`) : éléments `${nom}Vini`, `${nom}ViniBtn`,
  `${nom}Tip` (bloc `.vcoin` en haut de la page) ; le toucher le fait sauter, puis il reprend l'humeur de la page. L'accueil passe
  aussi par lui (`homeVini`). **Mes progrès** (`viniProgres` dans `js/parcours.js`, appelé par `renderProgres`) : objectif atteint
  (danse), badge à moitié gagné ou plus (« Tu y es presque : 2 sur 3 pour le badge « Swap propre » ! »), sinon les XP pour le niveau
  suivant. **S'entraîner** (`viniEntrainement` dans `js/entrainement.js`, appelé par `renderTrain`) : jouer d'abord un niveau, le défi
  du jour qui attend, défi pas encore réussi, ou défi réussi (danse) avec le mini-set et son record. **Passer au vrai** (`viniVrai`
  dans `js/rekordbox.js`, appelé par `renderReal` et `renderMissions`) : demander la collection, « Voilà ta paire du jour ! »,
  « Mission N sur 6 : … », paire validée (danse) ; chaque mission faite le fait sauter avec un son (`reussi`, `fin` pour la dernière).
  Après le gardien : sur Mes progrès, la dernière phrase donne la prochaine étape (les XP étaient déjà écrits dessous) ; dans Passer
  au vrai, Vini ne promet pas de paire s'il n'y en a aucune, et dit « une autre paire » après « Une autre paire ».
  Nouveau `tests/vini-partout.spec.js`. 297 tests verts.
- **Lot 32 publié le 16 oct. 2026** (accord de l'utilisateur ; gardien : feu orange). Production vérifiée (phrases de Vini sur les
  quatre pages, mission cochée = Vini qui saute, aucune erreur). Notion à jour. La suite de tests prend maintenant 7 à 11 minutes :
  la lancer en arrière-plan. Prochaines étapes possibles : prêt pour les testeurs (fiche, message, vérification guidée de la FLX4),
  plus de vraie musique, nouveaux exercices (il faut les numéros MIDI du point 16).
- **Lot 33 « Prêt pour les testeurs » (17 oct. 2026)** : branche `lot-33-testeurs`, non publiée. **Vérifier ma table** (`js/verif.js`,
  chargé après `reglage`) : la checklist FLX4 guidée pas à pas, ouverte depuis une carte en haut de « Ma table » (`.tverif`, `#tVerif`,
  visible seulement avec une table prête à jouer ou une vérification commencée). Fenêtre `#verif`, 20 étapes `VF_STEPS` : `auto`
  (table reconnue, faders, LOW, MID et filtre, boutons : cochés tout seuls quand la commande va d'un bout à l'autre ou est pressée ;
  le filtre et ON de l'effet, sans réglage d'origine, sont appris au passage par `vfApprend` : le premier message inconnu du bon
  type), `capture` (crossfader, HI A et B, TRIM A, tempo A, molette A, CUE, pad 1, BEAT SYNC : **le site relève leur numéro MIDI**
  dans `vf.midi` sans s'en servir ; potard = 3 valeurs, second message « fin » ignoré, molette = 6 messages, bouton = deux fois le
  même ; « Je n'ai pas cette commande »), `branche` (débrancher puis rebrancher, `verifBranche` appelé par `initMidi`), `manuel`
  (dessin de la table avec `tableSvg`, son au casque avec « Écouter » = 4 s de vraie musique, scores du Mode Expert au casque,
  vraie musique calée, sons du jeu ; « Aller jouer » ouvre le niveau et garde l'étape), puis bilan. Pendant la fenêtre, `onMidi`
  passe la main à `verifMidi` (les positions `phys` restent retenues). Clé `coach-verif` (`i`, `res`, `res2`, `note`, `midi`,
  `fini`, `nom`), validée à la lecture, **gardée par « Tout recommencer à zéro »**. « Copier le rapport » et le rapport des testeurs
  (`verifResume`) donnent chaque étape, les numéros relevés et les réglages utilisés. Fiche `testeurs.html` à jour (questions de
  Vini, rekordbox fermé, casque et son, section « Tu as une DDJ-FLX4 ? 10 minutes de plus »). Nouveau `tests/verif.spec.js` ; écrans
  `18-verifier-liste` et `19-verifier-questions` dans `tests/captures.js`. Le bilan compte « à regarder » une réponse autre que
  la première (la bonne) ou « ne marche pas » ; une commande absente ou une étape passée n'en est pas. Une autre table réglée pas à
  pas passe l'étape 1 (« Elle est réglée et prête à jouer ») ; le nom de la table est gardé (`vf.nom`) et écrit dans le rapport.
  **À vérifier sur la vraie FLX4** (c'est justement à ça que sert la vérification) : que le filtre (CFX) et ON de l'effet
  s'apprennent bien au passage, et les numéros relevés pour crossfader, HI, TRIM, tempo, molette, CUE, pad, BEAT SYNC
  (le point 16 de la checklist se fait maintenant par cette vérification). `tests/CHECKLIST-FLX4.md` renvoie vers la
  vérification guidée pour son point 16 au lieu de demander de noter les numéros à la main.
- **Lot 33 publié le 17 oct. 2026** (accord de l'utilisateur ; 305 tests verts, gardien : feu orange, rien de bloquant).
  Production vérifiée : `js/verif.js` servi, aucune erreur dans la console, 20 étapes plus l'écran de bilan (`VF_N` = 20,
  `VF_STEPS` en a 21), carte « Tester ta table » bien cachée sans table branchée, fiche des testeurs à jour. Notion à jour.
  **Message aux testeurs** prêt dans `marketing/message-testeurs.md` (hors Git), pas encore envoyé.
  **Cinq détails signalés par le gardien, laissés tels quels, à reprendre si un testeur s'y cogne** : 1. l'étape « Aller jouer
  Le swap des basses » n'impose pas le style « Vraie musique » (c'est le défaut, mais un testeur passé à « House » jouerait
  sans le savoir) ; 2. l'étape Mode Expert le laisse allumé après la vérification ; 3. le dessin recopié dans la fenêtre réagit
  au survol mais pas au clic (les clics sont branchés sur `#tSvg` seulement) ; 4. appuyer plusieurs fois sur « Écouter »
  superpose les extraits ; 5. `vfApprend` prend le **premier** message inconnu : une autre commande bougée au mauvais moment
  peut être prise pour le filtre (rattrapable par « Revenir aux réglages de la DDJ-FLX4 »).
- **Lot 34 « Compte DJingood » (17 oct. 2026)** : branche `lot-34-compte`, non publiée. Demande de l'utilisateur : créer un compte et
  se connecter avec Google, et que la progression (XP, niveaux, étoiles, badges, quêtes) suive le compte au lieu de rester
  dans le navigateur. `js/compte.js` (chargé **après `avis`**, avant `demarrage`) :
  - **Firebase chargé à la demande** (3 scripts `*-compat.js` depuis gstatic, version `CPT_SDK`), seulement quand on se
    connecte ou qu'on était déjà connecté : la page reste aussi rapide qu'avant pour tous les autres. `cptSdk()` ne charge
    rien si `window.firebase` existe déjà — c'est le point d'accroche des tests.
  - **Un seul point d'enregistrement** : `localStorage.setItem` et `removeItem` sont enveloppés ici (`cptBrut` garde les
    vraies fonctions, et l'enveloppe est dans un `try` : un navigateur qui refuse le stockage ne doit rien casser).
    Les 55 endroits qui enregistrent la progression dans les 18 autres fichiers ne changent pas. Toute écriture d'une
    clé suivie marque `cptSale` et déclenche un envoi 2,5 s plus tard (`cptBientot`), plus un envoi immédiat quand
    l'onglet passe en arrière-plan ou se ferme.
  - **On ne renvoie rien avant d'avoir comparé** (`cptBloque`, vrai à chaque chargement). `cptSync()` relit d'abord le
    document du compte, puis décide : compte neuf **ou compte sans rien de gagné** → on envoie ce qu'il y a ici ;
    `maj` identique à `cptMaj` → personne n'a avancé ailleurs, on débloque ; rien de gagné ici (`cptVide`) → on reprend
    celle du compte ; on était à jour et le compte a bougé (`cptMaj` connu, rien de sale) → on reprend celle du compte ;
    les deux ont vraiment gagné quelque chose → **on demande** (`cptAttente`, la pastille affiche « Prénom · »).
    **C'est le point le plus important du lot** : sans lui, un deuxième appareil renvoyait sa vieille progression
    par-dessus celle du compte au bout de quelques secondes, sans que le joueur touche à rien (défaut trouvé par le
    gardien, reproduit puis couvert par `tests/compte.spec.js` → « Un deuxième appareil »).
  - `coach-compte` garde `{ uid, prenom, maj, sale }` : `maj` = l'horodatage du dernier document écrit ou repris par
    cet appareil, `sale` = des changements locaux pas encore enregistrés. C'est ce couple qui permet de distinguer
    « le compte a avancé ailleurs » de « j'ai avancé hors ligne ».
  - **Au retour de la progression du compte, la page est rechargée** (`cptEcrit` puis `location.reload()`) : chaque fichier
    de `js/` lit sa progression au chargement, c'est la seule façon sûre de la faire prendre partout.
  - **La connexion manuelle et la reprise de session suivent le même chemin** : tout passe par `onAuthStateChanged`
    (`cptChange`) puis `cptSync()`. Il n'y a pas de fonction séparée pour le premier cas.
  - **Ce qui ne suit pas le compte** (`CPT_LOCAL`) : `coach-midi-map`, `coach-table`, `coach-verif`, `coach-collection`,
    `coach-bibliotheque`, `coach-sons`, `coach-compte`, `coach-journal` et **`coach-ordre`**. `coach-journal` compte le
    temps toutes les 15 s : le suivre ferait un envoi toutes les 15 s par onglet, pour rien (le rapport des testeurs se
    copie depuis l'appareil de toute façon). `coach-ordre` n'est pas de la progression mais le **format** des données du
    navigateur (lot 26) : s'il voyageait et revenait absent d'un paquet, `ordreMigre` déplacerait les étoiles une deuxième
    fois et les fausserait. Deux défauts trouvés par les tests et par le gardien, corrigés avant d'aller plus loin.
  - Données **dans le document de progression** : identifiant, prénom, progression. Pas l'adresse e-mail : elle reste
    du côté de l'authentification Firebase (voir le lot 35, qui ajoute les comptes par e-mail). Un document par joueur dans la
    collection `joueurs`. Règles de sécurité dans `firestore.rules` : chacun seulement sur son document, tout le reste
    fermé. **Pas de limite de taille dans les règles** : `request.resource.size()` n'existe pas côté Firestore (c'est
    une notion de Firebase Storage) et la console refuse de publier ; le garde-fou est `CPT_MAX` côté site.
  - « Tout recommencer à zéro » efface aussi le document du compte (`cptOublie`, appelé par `avisReset`) et déconnecte,
    sinon la progression reviendrait au rechargement. **Hors ligne, Firestore ne répond jamais** : au bout de `CPT_FIN`
    (3 s) on efface et on recharge quand même, pour que le bouton ne reste jamais sans effet. De la même façon, un envoi
    qui traîne plus de `CPT_LENT` (5 s) affiche « ta progression sera enregistrée dès que tu seras en ligne ».
  - Bouton `#cptBtn` dans l'en-tête (violet quand on est connecté, avec le prénom), fenêtre `#compte`, écran `20-compte`
    dans `tests/captures.js`, nouveau `tests/compte.spec.js` (faux Firebase posé avant le chargement : le vrai chemin du
    code est parcouru, connexion, lecture, écriture et rechargement compris).
  - **Configuration Firebase remplie le 18 oct. 2026** par l'utilisateur : projet `djingo-1e1f4`, palier Spark (gratuit),
    `CPT_CFG` en haut de `js/compte.js`. Ces valeurs ne sont pas des secrets : la sécurité vient de `firestore.rules`.
    Vérifié dans le navigateur : les trois scripts Firebase se chargent depuis gstatic, le SDK s'initialise, aucune
    erreur. **La connexion Google elle-même n'a pas été essayée** (c'est le compte de l'utilisateur, à lui de le faire).
    `window.DJINGO_FIREBASE` permet toujours d'essayer un autre projet sans modifier le fichier, et c'est ce que font
    les tests. **À confirmer avec l'utilisateur avant toute mise en ligne** : les règles de `firestore.rules` publiées
    (étape 5 de `COMPTE-FIREBASE.md`) et `coach-bass-swap.vercel.app` ajouté aux « Authorized domains » (étape 3) —
    sans ce dernier, la connexion marche en local mais échoue en production.
  - **Garde-fou contre le rechargement en boucle** (`cptReprend`, défaut trouvé par le gardien : 321 rechargements en
    8 secondes, sans aucune donnée abîmée). Reprendre la progression du compte se termine par `location.reload()` ;
    si le navigateur n'arrive pas à retenir où on en est (stockage plein ou refusé) ou si on a déjà repris dans cet
    onglet (marque `CPT_TOUR` dans `sessionStorage`), le chargement suivant reprendrait la même décision et la page
    se rechargerait sans fin. Dans ce cas on garde ce qui vient d'être écrit, on ne recharge pas, et la fenêtre dit
    de recharger soi-même. `cptSync` traite aussi un document de compte sans rien de gagné (`cptPoids(d) === 0`)
    comme un compte neuf, pour la même raison.
  - **Hors ligne** : `cptSync` échoue → on reste bloqué (rien ne doit partir avant d'avoir comparé), la fenêtre dit
    pourquoi (`cptSouci`) et un écouteur `online` refait la comparaison dès que la connexion revient. « Tout
    recommencer à zéro » **renonce et n'efface rien** si le document du compte n'a pas pu être supprimé (`cptOublie`
    renvoie `false`, `cptResetKo` l'explique) : mieux vaut ne rien faire que promettre un effacement qui n'a pas eu
    lieu. Se déconnecter marche quand même (course avec `CPT_FIN`).
  - **Limites connues, à dire à l'utilisateur** : la comparaison n'a lieu qu'**au chargement de la page**, donc deux
    appareils joués en même temps ne fusionnent pas — le dernier qui enregistre gagne, et l'autre perd sa séance au
    rechargement suivant. Et si le navigateur refuse d'écrire `coach-compte`, le compte ne se reprend pas tout seul
    au chargement : il faut recliquer sur « Se connecter ».
  - **`cptPoids(d)` : ce qui est vraiment gagné** (étoiles des 5 clés, badges, questions trouvées, records Expert,
    coffres ouverts et compteurs du jour, jours d'objectif atteints, missions faites, test de placement). Il a remplacé
    un test « est-ce que ces clés existent ? » (ancien `CPT_RIEN` / `cptPlein`), qui était faux : **un appareil tout neuf
    écrit déjà `coach-parcours`, `coach-quetes` et `coach-objectif` avant même la connexion**, à la fin des Premiers pas
    et au premier affichage de l'accueil. Le site croyait donc qu'il avait « une progression » et proposait de remplacer
    celle du compte par du vide — un clic sur « Garder celle de cet ordinateur » et les étoiles étaient perdues
    (troisième feu rouge du gardien). Avec un poids, **la question n'est posée que si les deux côtés ont vraiment gagné
    quelque chose** : aucun des deux choix ne peut remplacer une vraie progression par du vide.
  - `testeurs.html` dit maintenant que la progression part sur le compte si on se connecte.
  334 tests verts (29 pour le compte).
  **Gardien : feu rouge aux trois premiers passages**, et il avait raison les trois fois. 1. Le deuxième appareil qui
  écrasait le compte, `request.resource.size()` qui n'existe pas dans les règles Firestore, « Tout recommencer à zéro »
  sans effet hors ligne. 2. Le rechargement en boucle (321 rechargements en 8 secondes), l'effacement hors ligne qui
  promettait à vide, la fenêtre bloquée sur « Vérification… » sans réseau. 3. L'appareil neuf à qui on proposait
  d'écraser le compte avec du vide. Tout est corrigé et couvert par des tests ; **chaque défaut a son test**, pour
  qu'aucun ne puisse revenir.
- **Lot 34 publié le 18 oct. 2026** (accord de l'utilisateur ; 334 tests verts, gardien : feu orange au quatrième
  passage, après trois feux rouges corrigés). L'utilisateur a confirmé avoir publié les règles de `firestore.rules`
  et ajouté `coach-bass-swap.vercel.app` aux « Authorized domains ». Production vérifiée : `js/compte.js` servi, la
  configuration `djingo-1e1f4` en place, le bouton « Se connecter » affiché, les trois scripts Firebase chargés depuis
  gstatic, le SDK initialisé, aucune erreur dans la console. **La connexion Google n'a pas été essayée** (compte de
  l'utilisateur). Captures dans `captures/lot34/` (hors Git) : pas connecté, connecté, et la question des deux
  progressions. Restent à écrire quand l'utilisateur aura confirmé que ça marche : une phrase dans `README.md` et une
  sur `presentation.html` (« ta progression te suit d'un appareil à l'autre »).
- **Lot 35 « Écran de compte » (18 oct. 2026)** : branche `lot-35-ecran-compte`, non publiée. Deux demandes de
  l'utilisateur après avoir essayé le lot 34 : « une interface normale de création de compte », avec « créer » et
  « se connecter » séparés, et « pas mal de lenteur » à la connexion.
  - **Pourquoi c'était un vrai sujet** : avec Google seul, « Créer un compte » et « Se connecter » sont la **même
    action** (Google crée le compte tout seul la première fois). L'utilisateur a choisi, parmi trois options,
    d'ajouter **l'e-mail et le mot de passe** : c'est ce qui donne deux vrais chemins.
  - **La fenêtre `#compte` est devenue un petit parcours** : `cptPas` vaut `accueil` (ce que le compte apporte +
    « Créer mon compte » / « J'ai déjà un compte »), `creer` (prénom, e-mail, mot de passe), `entrer` (e-mail, mot de
    passe, « Mot de passe oublié ? ») ou `oubli` (e-mail seul). `cptVa(pas)` change d'écran, `cptRend()` adapte titre,
    champs, bouton et bascule. Google reste proposé en raccourci sous un trait « ou ». Échap revient d'abord à
    l'accueil de la fenêtre avant de la fermer, pour ne pas perdre ce qu'on tapait.
  - **E-mail et mot de passe** : `cptCreer` (avec `updateProfile` pour garder le prénom, qui sert à Vini et à la
    pastille), `cptEntrerMail`, `cptOubliMdp` (lien de réinitialisation envoyé par Firebase). `cptEnvoyer` vérifie
    **avant** d'appeler Firebase (adresse, mot de passe d'au moins `CPT_MDP_MIN` = 6, prénom) : les messages sont plus
    clairs et rien ne part pour rien. Bouton « Voir » pour afficher le mot de passe ; le champ est vidé à la fermeture.
    `cptErreur` traduit en plus les codes `email-already-in-use`, `invalid-email`, `weak-password`, `user-not-found`,
    `wrong-password`, `too-many-requests` et `operation-not-allowed`.
    **Il faut activer « E-mail/Mot de passe »** dans la console Firebase (Authentication → Sign-in method), sinon
    Firebase répond `auth/operation-not-allowed` — et le site le dit en clair.
  - **Vitesse** : Firebase est coupé en deux, `cptSdkAuth()` (app + auth, **49 Ko**) et `cptSdkDb()` (firestore,
    100 Ko). La fenêtre Google n'a besoin que de la première, la base ne sert qu'une fois connecté : **66 % de moins
    à attendre au clic**. En plus, la connexion est préparée à l'avance (`requestIdleCallback`, repli `setTimeout`)
    dès que la page est tranquille, donc le clic est immédiat.
  - **Deux défauts trouvés par les tests et corrigés** : après une déconnexion, la fenêtre restait sur le formulaire
    au lieu de revenir à l'accueil ; et se reconnecter au même compte sur le même appareil reposait la question
    « laquelle tu gardes ? » alors que rien n'avait changé — `cptSauve` était figé au chargement de la page, il est
    maintenant tenu à jour par `cptNote()`, et `cptSync` ne demande plus rien quand les deux paquets sont identiques.
  - **Gardien : feu orange, aucun blocage.** Il a créé un vrai compte avec un mot de passe repérable et vérifié
    qu'il n'est nulle part (ni stockage, ni document en ligne, ni rapport des testeurs, ni adresse de page), et a
    passé en revue les 16 combinaisons d'écrans. **Deux vrais défauts trouvés et corrigés** : sur « Mot de passe
    oublié », le bouton « Revenir à la connexion » menait à la création ; et `cptPas` était remis à `accueil` à
    chaque fois que Firebase annonçait « personne », donc le formulaire disparaissait tout seul pendant qu'on le
    remplissait dans les premières secondes de la page (c'est maintenant dans le `if (avait)`). Quatre petits points
    aussi : les liens restent désactivés pendant une opération, la comparaison des deux paquets trie les clés
    (Firestore ne les rend pas dans le même ordre, elle ne servait donc à rien), le préchargement attend qu'aucune
    partie ne tourne, et les textes sur l'e-mail ont été remis d'accord.
  - Écrans `21-compte-creer` dans `tests/captures.js`, et les six écrans dans `captures/lot35/` (hors Git). 344 tests verts, 39 pour le compte (le faux Firebase sait créer un compte
    par e-mail, se connecter et envoyer un lien de réinitialisation).
- **Lot 35 publié le 18 oct. 2026** (accord de l'utilisateur ; 348 tests verts, gardien : feu orange sans blocage).
  L'utilisateur a activé « E-mail/Mot de passe » dans la console Firebase avant la mise en ligne. Production vérifiée :
  seuls `firebase-app-compat.js` et `firebase-auth-compat.js` sont préchargés (49 Ko), **Firestore n'est pas chargé**
  tant qu'on ne se connecte pas, les quatre écrans s'enchaînent et « Revenir à la connexion » mène bien à la connexion,
  aucune erreur dans la console. **Essayé par l'utilisateur le 18 oct. 2026 sur la production** : création d'un compte
  par e-mail, reconnexion et progression retrouvée — tout marche. Seul « Mot de passe oublié » posait problème
  (voir la correction juste après).
- **Correction du 18 oct. 2026, après l'essai de l'utilisateur** (branche `correction-mail-francais`). Il a tout essayé :
  création de compte par e-mail, reconnexion et progression retrouvée **marchent**. Trois soucis sur l'e-mail de
  « mot de passe oublié », tous les trois sur le même mail :
  - **Il arrivait en anglais** : Firebase envoie dans la langue qu'on lui donne, et on ne lui donnait rien.
    `cptFb.auth.languageCode = 'fr'` dans `cptSdkAuth`. Un test le vérifie.
  - **Le lien n'était pas cliquable** : ce n'est pas un défaut du site, Gmail désactive les liens des messages mis en
    indésirables. Le message du site l'explique maintenant et dit de marquer le mail comme « non indésirable ».
  - **Il arrive dans les indésirables** : l'expéditeur est `noreply@djingo-1e1f4.firebaseapp.com`, un domaine qui
    n'appartient pas au projet et n'a aucune réputation. **Ne se corrige pas dans le code.** La vraie solution est de
    brancher un domaine à soi comme expéditeur (Authentication → Modèles → « Personnaliser le domaine »), ce qui
    suppose d'acheter le domaine DJingood — et donc de **vérifier d'abord les marques INPI et EUIPO** (proximité avec
    « Duolingo », déjà notée au lot 21). Décision laissée à l'utilisateur ; en attendant, le site prévient.
- **Lot 36 « Identité et interface » (18 oct. 2026)** : branche `lot-36-vini-identite`, **non publiée**. L'utilisateur a
  envoyé un **brief de direction artistique** (3 parties : projet, direction générale, palette) puis un complément sur
  l'interface. Le brief lui-même est arrivé **tronqué** (il s'arrête au milieu de la liste « Éviter », sur « * Un ») :
  s'il existe une partie 4 ou 5 (typographie, composants, animations), elle n'a jamais été reçue — à redemander.
  - **Ses décisions, prises en répondant à mes questions** : la maquette que son amie Lou lui a envoyée (bleue, avec
    une autre structure : « Les gestes », « Ta formation » en 3 cartes, « 66 gestes ») est **une simple inspiration**,
    pas une direction à suivre — la structure du site ne change pas. Le **violet** reste la couleur de DJingood (pas le
    bleu de la maquette, qui veut dire « platine B »). **Vini devient le représentant général du site.** Le logo qu'il
    a envoyé est une inspiration, il n'a pas tranché.
  - **Palette alignée sur le brief** : `--bg` `#0B0E16`, `--brand` `#7C4DFF`, `--brand-light` `#B89BFF`,
    `--vini-cream` `#FFF7E6`, `--line` `#3A3F56` (« ardoise »), et les gris passés au même bleu-noir.
    **`--on-brand` est passé au blanc** : le violet du brief est plus sombre que l'ancien, et le texte foncé tombait à
    4,0 de contraste au lieu des 4,5 exigés (en blanc : 4,8). Vérifié par calcul, pas à l'œil.
  - **L'orange du brief n'a PAS été appliqué aux boutons**, et l'utilisateur l'a confirmé explicitement : l'orange veut
    dire **platine A** et le bleu **platine B** dans les leçons. C'est un langage appris, pas une décoration. Les
    récompenses gardent le doré. **Ne pas appliquer cette partie du brief à la lettre.**
  - **Vini est la marque** : nouveaux `img/vini-logo.svg` (avec le casque, pour l'en-tête) et `img/vini-icone.svg`
    (plus gras, sans casque : à 16 px le casque mange la largeur et le visage disparaît). L'en-tête affichait jusque-là
    un **carré orange** (reste de l'ancien thème, qui contredisait la règle ci-dessus) et le site **n'avait aucune
    icône d'onglet**. Les deux sont corrigés sur `index.html`, `presentation.html` et `testeurs.html`. La classe
    `.disc` a disparu, remplacée par `.blogo`.
  - **`tests/serveur.js` ne connaissait ni le SVG ni les images** : une image SVG servie en `application/octet-stream`
    ne s'affiche pas du tout (contrairement au JPEG, que le navigateur devine). L'icône n'aurait marché qu'en ligne.
  - **L'écran d'un niveau, rangé en cartes** (4 demandes de l'utilisateur, toutes acceptées) : la cause du désordre
    était que **`.actionbar` était collée en bas (`position:sticky`) même sur ordinateur**, donc elle flottait
    par-dessus les contrôles. Nouveau découpage dans `index.html` : `.consigne` (carte), `.bottom` qui contient
    `.deck` (carte « Ta table » : LANCE B, potards, faders) et `.bside` (`.start-row` + `.actionbar`). « Jouer »
    (`.start`) devient violet et large, « Regarde d'abord » (`.watch`) un contour discret. Les règles sont à la
    **fin** de `styles.css` : les couches héritées redéfinissent `.start` et `.watch` deux fois, il faut passer après.
  - **Où est « Jouer » (corrigé après le gardien du 19 oct. 2026)** : au-dessus de 1040 px, `.stage` est une **grille**
    et `.stage-head`, `.bottom` et `.bside` sont en `display:contents` (leurs enfants se rangent dans la grille) :
    consigne à gauche ; à droite Vini, le compte à rebours, la « Position de départ » et la barre d'action ; puis la
    piste et « Ta table » sur toute la largeur. Quand on choisit un niveau, `stageIntoView` monte la scène en haut de
    l'écran : « Jouer » est dedans, même en 1366 × 768 avec la position de départ. En dessous de 1040 px, `.bottom` et
    `.bside` restent en `display:contents` pour que `.actionbar` soit un enfant direct de la scène : **une barre collée
    (`sticky`) ne sort jamais de la boîte qui la contient**, et rangée dans une colonne, elle ne collait plus en bas.
  - **Priorité à l'ordinateur** (dit par l'utilisateur le 18 oct. 2026) : **90 % des joueurs seront sur PC**, parce
    qu'il faut y brancher la table en USB. Le téléphone doit rester utilisable, mais **ce n'est jamais lui qui décide
    d'un choix de mise en page**. À garder en tête pour tout travail d'interface.
  - **Gardien, 19 oct. 2026 : feu rouge** (350 tests verts, mais un recul mesuré à la taille réelle de l'écran) :
    « Jouer » était sous le bas de l'écran d'un PC 1366 × 768 (85 px au niveau 1, 630 px avec la « Position de
    départ »), et la barre ne collait plus en bas sur téléphone. **Les captures pleine page ne le montraient pas** :
    pour juger un écran de niveau, toujours regarder une capture à la taille de l'écran. Corrigé (voir « Où est
    « Jouer » » ci-dessus), deux tests dans `tests/clarte.spec.js` qui échouent sur l'ancienne mise en page. Corrigés
    aussi : l'étiquette « Temps » de la carte de fin (texte `--ink` sur le nouveau violet : 4,0 de contraste, passée en
    `--on-brand`), la pulsation de « Jouer » prêt (ancien gris et blanc → violet), « Regarde d'abord » grisé qui
    changeait de couleur au survol, `--disc-in` qui ne servait plus. Images de la présentation refaites.
    Captures : `captures/lot36-final/` (pleine page) et `captures/lot36-jouer/` (taille réelle, avec et sans table).
- **Correction ajoutée au lot 36 (20 oct. 2026), signalée par l'utilisateur avec sa table** : à « La transition
  complète » (chapitres 1 et 2), la position de départ demandait le LOW de B **à midi**, puis la première consigne
  disait de le couper. Il est maintenant **coupé dès la position de départ** (`init.lowB` = 0), comme au swap ; même
  chose pour les combos « La transition éclair » et « Le grand mix » (`ideal4` ne remonte plus le LOW de B avant de
  le recouper). La note « Basses de B coupées avant de le lancer » reste (elle vérifie qu'on ne l'a pas rouvert).
  Test ajouté dans `tests/fiches.spec.js`.
- **Vidéo « La transition ratée » (18 oct. 2026)**, dans `marketing/video/` (hors Git), mode d'emploi dans
  `video-transition.md`. Suit la **partie 8 du brief** (direction artistique des vidéos, reçue ce jour-là ; les parties
  4 à 7 n'ont jamais été reçues) : vrai problème de débutant → vrai site → ce qu'on apprend → Vini, logo, appel. 25 s,
  vertical. **Les images du site sont de vraies parties**, filmées par `tournage.js` avec une **horloge virtuelle**
  (`performance.now`, `requestAnimationFrame`, minuteries, `ac.currentTime` et animations CSS remplacés : 1/60 s par pas,
  quelle que soit la durée d'une capture) et la fausse DDJ-FLX4 des tests ; `bande-son.js` rejoue le moteur audio du
  site hors ligne avec les mêmes gestes ; `transition-montage.js` donne le minutage aux deux. **Filmée sur la branche
  `lot-36-vini-identite`** : à publier avant de diffuser la vidéo, sinon le site en ligne n'aura pas le même écran.
  **Validée telle quelle par l'utilisateur le 18 oct. 2026** (`sortie/djingo-transition-tiktok.mp4`). Pas encore postée.
  **Attention** : filmée avant que « Jouer » monte à côté de la consigne (correction du 19 oct.) ; si on la voit dans
  la vidéo, elle ne correspond plus au site. `tournage.js` peut la refilmer à l'identique sur le nouvel écran.
- **Lot 38 « Toutes les tables » (20 oct. 2026)** : branche `lot-38-toutes-les-tables`, non publiée. Demande de l'utilisateur :
  ne pas se fermer à la FLX4, avant la table complète (lot A). **Fiches de table** dans `js/tables.js` (chargé juste avant
  `midi`) : `MODELES` (13 tables : Pioneer DDJ-400, DDJ-SB3, DDJ-200 ; Hercules Inpulse 200, 300, 500, Starlight ; Numark
  Mixtrack Platinum FX, Mixtrack Pro FX, Party Mix, DJ2GO2 Touch ; Roland DJ-505 ; Reloop Mixage), chacune avec `re` (nom du
  port MIDI ; les « MK2 / MKII » exclues, leurs numéros peuvent changer), `cmd` (commandes que le site utilise) et `plus`
  (aigus, TRIM, crossfader, tempo, CUE, CUE casque, **pour le lot A, rien ne les lit encore**). `modeleDe(nom)`, `modeleId`,
  `modeleMap`. **Numéros relevés dans les correspondances du logiciel libre Mixxx** (`res/controllers/*.midi.xml`, GPL :
  seuls les numéros, des faits, sont repris, pas de code), recoupés par marque (Pioneer = plan de la FLX4 ; Numark et
  Roland = même plan). **Aucune n'a été essayée en vrai** (`teste` = false partout). La FLX4 n'a pas de fiche :
  `DEFAULT_MAP` ne change pas (son filtre et ON de l'effet restent appris au passage, même si Mixxx donne les numéros :
  canal 7 n° 23, et canal 5 n° 71). Branchement (`modeleAuto`, appelé à chaque changement de table dans `initMidi`) :
  une table qui a sa fiche prend ses réglages toute seule (`modeleApply` : `coach-table` = `{ nom, modele }`, puis
  `cleanMap(…, true)` comme une table réglée pas à pas, donc une commande absente se fait à l'écran) ; des réglages venus
  d'une fiche sont remplacés sans demander (autre table connue, ou retour automatique à la FLX4 par `flx4Map`) ; ceux d'une
  table **réglée à la main** jamais : nouvel état `'connue'` de `tableEtat()`, bandeau « DJingood connaît ses réglages. On les
  prend ? » (`modeleReprend` dans `js/reglage.js`). « Ma table » : texte « reconnue toute seule », réglage « (d'origine) »
  d'après la fiche, bouton du bas « Revenir aux réglages d'origine de la … » (`tableResetTxt`, `tableResetModele`). Le
  rapport des testeurs dit « (reconnue d'après sa fiche) ». Textes mis à jour : accueil, présentation (titre « sur ta table
  DJ », matériel, question « Et si j'ai une autre table ? »), fiche des testeurs, README. Tests : `tests/tables.spec.js`
  (nouveau) ; dans `tests/autre-table.spec.js`, la table « inconnue » s'appelle maintenant `Controleur Mystere X1`
  (l'Inpulse 200 est devenue connue). Pas de fiche (Mixxx n'a rien) : DDJ-FLX2, DDJ-FLX6, DDJ-REV1, Inpulse T7, DJ-202,
  et les MK2 : réglage pas à pas. Les Traktor de Native Instruments ne parlent pas MIDI au navigateur : hors de portée.
  **Pour qu'une fiche passe à « testée »** : le rapport de « Vérifier ma table » d'un joueur qui a cette table.
  **Gardien : feu rouge au premier passage**, corrigé : passer par une table connue effaçait ce que la FLX4 avait appris
  (filtre, ON de l'effet). Maintenant chaque table connue garde ses réglages dans `coach-tables` (`tableGarde` avant
  chaque changement automatique, `flx4Reprend` pour revenir à la FLX4 avec ce qu'elle avait appris, `modeleApply(nom,
  true)` pour reprendre ceux d'une table connue). Les boutons « Revenir aux réglages d'origine » remettent, eux, les
  réglages d'origine. Aussi : `msgFin(d1)` remplace les tests « numéro entre 32 et 63 = second message d'un potard fin »
  (`midi.js`, `table.js`, `verif.js`), parce que les vrais numéros de la Reloop Mixage tombent là (`sansFin` dans sa
  fiche) ; une table connue dont `coach-midi-map` est abîmée reprend sa fiche au chargement ; le bandeau ne parle de
  « réglages remplacés » que s'il y en a. Un test par défaut dans `tests/tables.spec.js`.
  Second passage : feu orange. Corrigé avant la mise en ligne : une table connue **réglée à la main** (sa fiche était
  peut-être fausse) garde son `modele` (`regSave`), donc ce réglage est gardé dans `coach-tables` et revient après un
  passage par la FLX4.
- **Lot 38 publié le 20 oct. 2026.**
- **Lot 39 « La table complète » (= lot A, commencé le 20 oct. 2026)** : branche `lot-39-table-complete`, non publiée.
  Réponses de l'utilisateur sur la maquette (`captures/maquette-table/`) : pendant une partie, la consigne se replie et
  seules les commandes du niveau sont allumées ; **4 pads** par platine ; ordre : le son, puis la table à l'écran, puis le
  branchement sur la FLX4 et les autres tables. **Étape 1, le son (faite)** :
  - `js/audio.js` : chaque voie est maintenant TRIM → LOW → MID → HI → filtre (coupe-bas / coupe-haut, sur A **et** B) →
    écoute au casque → fader → crossfader → salle. Nouvelles valeurs de `ctrl` : `hiA/B`, `trimA/B`, `cfxB`, `xfader`,
    `tempoA/B`, toutes à .5 dans `CTRL_NEUTRE` ; au neutre, le son est identique à avant. **Chaque niveau repart du
    neutre** : `Object.assign(ctrl, CTRL_NEUTRE, l.init)` partout où on appliquait `l.init`, et `selectLesson` coupe
    le casque des deux voies. `trimDb` (coupé à gauche, 0 dB à midi, +9 dB à droite), `xfGain` (les deux voies à fond au
    milieu, sans creux), `cfxFreq`. Casque : `hpBus` (sorties 3-4 d'une table à 4 sorties) reçoit la salle (`hpSalle`)
    tant qu'aucune voie n'a son CUE casque, sinon seulement les voies au casque, avant leur fader (`deck[k].pfl`).
    Vumètre : `deck[k].an` (AnalyserNode après le fader, rien ne le lit encore).
  - `js/platines.js` (nouveau, chargé juste après `audio`) : chaque platine retient une ancre (`ancT`, `ancP`, `rate`),
    `plPos(k)` donne sa position exacte, boucles comprises (`boucle` du joueur, sinon `secu`, la boucle de sécurité posée
    par `play`). `play()` et `stop()` passent par là (`plDemarre`), sans rien changer pour les niveaux. Tempo :
    `plTempoPct` (curseur en haut = plus lent, ±8 % : `PL_TEMPO`), `plVitesse` ; molette `plJog(k, crans)` (en lecture,
    pousse ou freine selon sa vitesse, `PL_JOG` ; à l'arrêt, déplace) ; `plLecture` (PLAY/pause) ; `plCue(k, appuyé)`
    comme une table DJ ; `plHotCue(k, n)` (vide : se pose sur le temps le plus proche ; posé : y saute),
    `plHotCueEfface` ; `plBoucle(k, temps)` et `plSortie(k)` (la boucle de sécurité revient) ; `plCasqueBascule(k)` ;
    `plDecalage()` = décalage A/B en millisecondes (positif : B en avance), pour le chapitre 5. **Les réglages de la
    molette (`PL_JOG`) sont à ajuster sur la vraie table.**
  - Tests : `tests/platines.spec.js` (12 tests ; morceau muet de 60 s posé directement sur une platine).
  **Étape 2, la table à l'écran (faite)** : la carte « Ta table » (`index.html`, `.deck` → `.table3`) montre toute la
  table : platine A (`.plA` : molette `#jogA`, tempo `data-k="tempoA"` + `#tpctA`, CUE `#cueA`, PLAY `#playA`, pads
  `#padsA` avec onglets HOT CUE / BOUCLE), table de mixage (`.mx` : ECHO en haut `#gEcho`, puis TRIM / HI / MID / LOW /
  FILTRE des deux voies, CUE casque `#casqueA/B`, faders avec vumètres `#vuA/B`, crossfader `data-k="xfader"`, couché),
  platine B (`.plB`, LANCE B `#launchB` à la place de PLAY). **Tous les anciens identifiants sont gardés** (`#gPlay`,
  `#gLow`, `#gFad`, `#gCfx`, `#gEcho`, `#gMid`, `#wLowA`…). Chaque commande porte `data-g` (son groupe) :
  `tableAllume(l.show)` (dans `js/commandes.js`, appelé par `selectLesson` à la place de l'ancien `hidden`) éteint et rend
  inerte (`inert`, classe `.eteint`) tout ce que le niveau n'utilise pas ; `setFocus` allume `.focus` sur tous les
  `[data-g]` du groupe. Nouveaux groupes : `gMidB`, `gCfxB`, `gHi`, `gTrim`, `gTempo`, `gJog`, `gCue`, `gPads`,
  `gCasque`, `gXf`. `isAuto` ne tient jamais les commandes de `CTRL_NEUTRE`. `js/commandes.js` (nouveau, chargé après
  `controles`) : `tableAllume`, `renderPads`, `padPresse` (clic droit sur un hot cue posé = l'effacer), molette à la souris
  (`jogSouris` : un degré tourné = un cran ; flèches au clavier), `tableAnime` (repère des molettes à 33 tours ⅓, vumètres,
  BPM), `buildCommandes` (appelé par `demarrage`), `tableDepart` (au changement de niveau). `controles.js` : le
  crossfader se lit de gauche à droite (`.xf`), textes en dB du TRIM, % du tempo. **Pendant une partie** (`.stage.joue`,
  posée par `setStartBtn`) : consigne, choix des morceaux et « Ta table » repliés, Vini + compte à rebours + « Arrêter »
  sur une ligne, puis la piste et la table ; `stageIntoView` au départ. Sur 1366 × 768, LANCE B, LOW, faders et ECHO se
  voient (test), le crossfader est un peu coupé (aucun niveau ne s'en sert encore). Tests : `tests/commandes.spec.js`.
  Captures : `captures/lot39/` (hors Git).
  **Étape 3, le branchement sur la table (faite)** : `MIDI_CC` gagne `hiA/B`, `trimA/B`, `cfxB`, `xfader`, `tempoA/B` ;
  `MIDI_NOTE` gagne `cueA/B` et `pflA/B` (CUE casque). **`DEFAULT_MAP` de la FLX4 reçoit ces numéros** (relevés dans Mixxx,
  recoupés avec la DDJ-400, pas encore vérifiés en vrai ; les anciens numéros ne changent pas, le filtre de A et ON de
  l'effet restent appris au passage). Les fiches de `js/tables.js` donnent les leurs par `plus` (`modeleMap` les reprend).
  `CMD_GROUPE` + `cmdLibre(k)` : une commande de la table complète **éteinte dans le niveau ne fait rien** (sa position est
  quand même retenue dans `phys`). `pressKey(k, relache)` : CUE se tient (note relâchée = `relache`), PLAY de A,
  CUE casque. **Molettes et pads seulement sur la FLX4** (`flx4Plus` dans `midi.js`) : molette = potard relatif (64 =
  immobile, 720 crans par tour, n° 33 à 35, `plJog(k, (valeur − 64) / 2)` en degrés), pads canaux 8 (A) et 10 (B) : HOT CUE
  notes 0 à 3, SHIFT (canaux 9 et 11) = effacer, BEAT LOOP notes 100 à 103 (4, 8, 16, 32 temps), 4 BEAT/EXIT note 77.
  Tempo : Mixxx donne « valeur 0 = le plus rapide », comme notre `plTempoPct`. « Ma table » : `TKEY` connaît HI, TRIM,
  filtre de B, crossfader (`cross`), tempo, CUE, CUE casque (`casqueA` → `pflA`) ; `tableSchemaSet` dessine tempo et
  crossfader. « Vérifier ma table » : à une étape de relevé, le numéro **déjà connu de la commande vérifiée** est
  accepté (il confirme celui de Mixxx). Tests : `tests/commandes.spec.js` (« Avec la table ») ; `PAR_DEFAUT` mis à jour dans
  `tests/midi.spec.js` et `tests/autre-table.spec.js`. **À vérifier sur la vraie FLX4** : sens du tempo, réglage de la
  molette (`PL_JOG`), pads en mode HOT CUE et BEAT LOOP, CUE tenu.
  **Suite** : le chapitre 5 « Le calage » (premiers exercices qui allument ces commandes).
- **Lot 40 « Le calage » (chapitre 5, 20 oct. 2026)** : branche `lot-40-calage`, non publiée. Plan validé par
  l'utilisateur (7 niveaux, ouverture avec le chapitre 2, casque simulé, seuils 15 / 25 ms). `js/calage.js` (nouveau, chargé
  après `combos`, avant `niveaux`) : `CH5_LESSONS` (chaque niveau a `cal` : `quiz`, `decale`, `bpmB`, `compteur`, `bpm`,
  `grace`, `entre`, `libre`, `swap` — voir l'en-tête du fichier), `CAL_OK` = 15, `CAL_MID` = 25, `CAL_BPM_A` = 124.
  1. Entendre le décalage (5 écoutes : calés, B en avance, B en retard ; boutons `#calQuiz`, `calTours`, `calTour`,
  `calRepond`) · 2. Pousser, freiner (même tempo, B décalé de 40 à 90 ms, molette de B) · 3. La bonne vitesse (B à 126,
  tempo + molette, BPM affiché) · 4. La vitesse à l'oreille (B à 121, 122, 126 ou 127, BPM caché : `.stage.sansbpm`) ·
  5. Au casque (B fader en bas, CUE casque de B, entrer au temps 64) · 6. Lancer et caler (B lancé par le joueur à
  l'instant exact, `calLanceLibre`, 4 BPM d'écart, swap au temps 64) · 7. Sans filet (pareil, sans BPM, sans compteur,
  piste dans le brouillard : `noCount`).
  Déroulé : `startRun` tire le tempo de B (`calChoisitBpm`) et fabrique B à ce tempo (`songSafe(…, bpmB / 124)`), puis
  `calDepart` à la place de `launchAt` ; `calLance(k, ms)` lance B au temps k de A décalé de ms, `calGrille` lui donne sa
  propre grille (`deck.B.per`) ; `frame` passe la main à `calFrame` (mesure `plDecalage` à chaque image dans
  `run.cal.mes`, compteur `#calBar` / `calCompteur`, consignes) ; démo : `calDemo` (tempo exact puis molette) et
  `calDemoGestes` (entrée de B, swap). Note : `calEval` (part du temps calé après la grâce, temps pour caler, BPM final de
  B, entrée de B, swap via `evalSwap`), étoiles `calEtoiles` (★★★ : 85 % sous 15 ms, ★★ : 60 % sous 25 ms ; une autre
  consigne ratée empêche ★★★). Au chapitre 5, la musique est toujours fabriquée par le site (house, si « vraie musique »
  ou « surprise » était choisi : `chooseSongs`). Casque simulé : sans sortie casque (`outChannels` < 4), une voie au
  CUE casque joue à 30 % dans les enceintes (`deck[k].simu`, `plCasque`).
  Ailleurs : `CHAPTERS` (5 = « Le calage », 6 = « La soirée », toujours caché), `ch5Stars` (clé `coach-ch5`), `bankOf`,
  `lessonsOf`, `BANK_KEY`, `XP_PER` (25 par étoile), `ch5Unlocked`, `xpTotal`, total d'étoiles ; parcours : étape `ch5`
  (« Je débute » : après le chapitre 3 ; « J'améliore » : après le chapitre 2) ; « Mes progrès » ; rapport des testeurs ;
  compte (`cptPoids`, `cptResume`). Groupes de la table **séparés par platine** : `gTempoA/B`, `gJogA/B`, `gCueA/B`,
  `gPadsA/B`, `gCasqueA/B` (CMD_GROUPE et `flx4Plus` suivent). Tests : `tests/calage.spec.js` (dont un « robot » qui cale
  le niveau 3 en vrai). **À essayer par l'utilisateur sur sa FLX4** : la sensibilité de la molette (`PL_JOG`) décide de la
  difficulté réelle des niveaux 2 à 7, et les seuils 15 / 25 ms.
  **Gardien : feu rouge** (21 oct. 2026), corrigé : avec « Techno » (130 BPM) ou « Afro house » (120) choisi, A ne jouait
  pas à 124 et B dérivait tout seul → **le chapitre 5 joue toujours la house** (`chooseSongs`). Aussi : le journal des
  testeurs garde le chapitre 5 (`js/avis.js`) ; question bonus générale au chapitre 5 (`quizBonus`) ; **tempo de la table en
  haute résolution** (`tempoFin`, `tempoGros` dans `js/midi.js` : le message fin n + 32 suit le gros, 16 384 positions au lieu
  de 128, sinon impossible de tomber sur 124 BPM) ; le compteur garde sa place avant que B parte (`calCompteur(ms, garde)`,
  classe `.attend`) ; la démo du niveau 1 répond elle-même ; au niveau 7, la bulle ne donne plus aucune aide. Points 27 et
  28 de la checklist. Chaque correction a son test dans `tests/calage.spec.js` (« Corrections du gardien »).
  Second passage : feu orange. Corrigé avant la mise en ligne : sur téléphone, la barre « Arrêter » reste collée en bas
  pendant une partie (`.stage.joue .actionbar` sticky sous 1040 px, place gardée sous la table) — elle sortait de l'écran
  aux niveaux 5 et 6 ; le texte du compteur tient sur une ligne. Laissé tel quel (à demander à l'utilisateur) : au niveau 7,
  après LANCE B, la bulle dit de combien de temps B est parti tôt ou tard (un retour après coup, pas une aide).
- **Lot 40 publié le 21 oct. 2026** (accord de l'utilisateur ; 421 tests verts).
- **Lot 41 « Hot cues et boucles » (chapitre 6, commencé le 21 oct. 2026) : COMMENCÉ, NON FINI, et MASQUÉ.**
  (État du 22 oct. au matin. **Fini le soir même et `CH6_PRET` passé à `true`**, avec ses tests : voir l'entrée
  « Lot 41 repris et fini » juste après. Le paragraphe ci-dessous reste utile pour le principe de l'interrupteur.)
  `js/hotcues.js` (195 lignes, chargé entre `calage` et `niveaux`) : `CH6_LESSONS`, les hot cues et les boucles
  pendant une partie (`hcPad`), le dessin des repères et de la zone de boucle sur la piste, la note en
  millisecondes. Étoiles dans `coach-ch6`, 25 XP par étoile.
  **TOUT LE CHAPITRE EST DERRIÈRE UN SEUL INTERRUPTEUR** : `const CH6_PRET = false;` en haut de `js/hotcues.js`
  (choix de l'utilisateur le 22 oct., au moment de publier le nouveau nom : ne pas montrer un chapitre en chantier).
  À `false`, le chapitre n'existe pas pour le joueur : absent de la liste des chapitres (`soon: !CH6_PRET`),
  `ch6Unlocked()` faux, hors du total d'étoiles, hors des deux parcours, hors du rapport des testeurs,
  hors de « Mes chapitres » dans Mes progrès, et la carte de fin annonce « Chapitres 2, 4 et 5 débloqués »
  au lieu de « 2, 4, 5 et 6 ». Le code reste chargé mais inerte (tous les points d'entrée testent `LESSONS[li].hc`).
  **Le gardien a mis un feu rouge** le 22 oct. parce que trois de ces endroits avaient été oubliés (les deux de
  « Mes progrès » et la carte de fin) : si on remet un chapitre derrière ce genre de drapeau, **penser à ces
  cinq endroits**, pas seulement à la liste des chapitres.
  **Pour reprendre le lot 41** : passer `CH6_PRET` à `true`, finir les 7 niveaux, et **écrire
  `tests/hotcues.spec.js`** — il n'y a aujourd'hui aucun test du chapitre 6, il partirait sans filet.
- **Lot 41 repris et fini le 22 oct. 2026, publié le 23 oct. après le lot 37** (branche `lot-41-sur-37` ; demande de l'utilisateur :
  « on enchaîne sur le site »). `CH6_PRET = true`. Un « robot » a joué les 7 niveaux (démo, geste parfait, rien du tout) :
  tous allaient au bout sans erreur, mais une dizaine de défauts, tous corrigés et couverts par `tests/hotcues.spec.js` :
  - **Mesure** : la coupure du fader n'était notée qu'à l'image suivante (jusqu'à 30 ms d'erreur sur un geste parfait) ;
    `gestureMark` (expert.js) note maintenant aussi au chapitre 6. Les pads de l'écran partaient **au relâchement du clic**
    (toujours en retard) : ils partent à l'appui (`pointerdown` dans `buildCommandes`, le clavier garde le clic).
  - **Le son sort après son calcul** (environ 50 ms dans le navigateur de test) : sans Quantize, la boucle se posait plus
    loin que ce que le joueur entendait. `plHotCue(k, n, ici)` et `plBoucle(k, temps, ici)` prennent maintenant l'endroit
    entendu (`hcPad` le lit avec `heardTime()` avant que `plBoucle` repose l'ancre) ; sans `ici`, rien ne change ailleurs.
  - **Triche** : la barre d'espace et PLAY de B lançaient B par l'ancien chemin, sans hot cue ; `launchB` refuse au chapitre 6.
  - **Consignes** : le rond compte de nouveau les temps (`hcConsigne`) ; « Coupe A » est jugé pendant la partie (`hcCoupe`) ;
    au niveau 3, un repère **EXIT** au temps 60 et la consigne visent la dernière mesure (temps 60 à 64), pas le drop, et la
    sortie est juste si **le drop tombe sur la phrase** (calculé à l'appui), pas selon l'instant exact ; A est coupé par le
    site au temps 64 (sinon deux basses après le drop). « Pendant le niveau » : chaque niveau a son `plan` (il disait
    « PLAY de droite »), et la démo ses légendes (`caps`).
  - **Fin de A (niveaux 4 et 7)** : une boucle qui dépasse la fin emmène A au bout quand même (silence), avec une marge de
    `HC_ZERO` ms (un retard de quelques ms sans Quantize ne doit pas couper A) ; la note dit « Ta boucle dépassait la fin ».
    Au niveau 7, toute boucle posée au début d'une mesure fait l'affaire, notée en ms par rapport à cette mesure.
  - **Double drop** : les deux morceaux n'avaient pas la même suite d'accords et frottaient. `hcVarB` : B prend la version
    `vr + VARIANTS` (graine + 404, même suite d'accords sur les 4 de `PROGS`, autre motif) ; `warmSongs` la prépare.
  - **Piste** : la boucle est une **zone** (le tour en cours en vif, les suivants pâles, depuis l'endroit où elle a été posée :
    `run.hc.depuis`), les hot cues posés ont un **fanion numéroté**, et au niveau 3 la piste d'attente montre la boucle puis
    le drop au temps 64. Les pads sont dans le bon mode dès le choix du niveau (`hcModes`).
  - Niveaux plus courts ou plus propres : niveau 1 de 32 à 62 (B lancé au temps 36), niveau 3 de 44 à 76 ; niveaux 3, 4 et
    5 avec B sans basse dans l'intro (`bBass: false`), pour ne pas avoir deux basses sous la boucle.
  - Deux messages au même instant (lancer B et couper A) ne s'écrivent plus l'un sur l'autre (`pop`, piste.js, tous chapitres).
  - Points 29 à 31 de la checklist FLX4. Seuils `HC_OK` = 20 ms et `HC_ZERO` = 150 ms **à ajuster après les essais de
    l'utilisateur sur sa table**, comme ceux du chapitre 5. Les tests « 14/87 » du total d'étoiles passent à « 14/108 ».
  - **Gardien : feu orange** (447 tests verts), trois remarques corrigées, un test chacune : au double drop, un swap 265 ms
    en retard affichait « SWAP PARFAIT ! » en vert (`tolOf` vaut maintenant 0,25 au chapitre 6, comme en Expert, et la
    couleur des lignes du swap suit leur note en ms) ; aux niveaux 4 et 7, une boucle posée une mesure plus tôt affichait
    « 1933 ms trop tôt » alors que la note l'accepte (`hcStatut` mesure à la mesure la plus proche) ; au niveau 1, un
    second appui ne disait pas comment effacer le repère (la bulle le dit). Le lexique de « Comment faire ? » explique
    maintenant hot cue, boucle et Quantize (`LEX`).
- **Lot 37 « Parcours adapté aux réponses » (fait le 22 oct. 2026)** : demande de l'utilisateur du 17 oct. 2026. Les Premiers
  pas posent déjà cinq questions et gardent tout dans `coach-accueil` (`{ niveau, table, pourquoi, min, depart }`), mais
  seuls `niveau` (choix du parcours), `min` (objectif du jour) et `depart` servent. **`table` et `pourquoi` ne servent à
  rien aujourd'hui.** Il faut un algorithme qui adapte ce qui est proposé derrière : les exercices, l'ordre des étapes, les
  quêtes du jour et les missions de « Passer au vrai » devraient suivre les réponses (par exemple : sans table, ne pas
  proposer les missions qui demandent la table ; « mixer en soirée » plutôt que « pour moi » fait remonter le mini-set et
  Passer au vrai ; un joueur qui se dit à l'aise saute les fiches « Découvre ce bouton »). À cadrer avec l'utilisateur
  avant de commencer : quelles réponses changent quoi, exactement. (C'était le « lot 35 », puis le « lot 36 », avant
  que l'utilisateur demande l'écran de compte puis le travail d'identité ; renuméroté en 37.)
  **Décisions de l'utilisateur du 22 oct. 2026 (remplacent ce qui les contredit)** : 1. **la DDJ-FLX4 n'est plus présentée
  comme « la table de base »** : on demande au joueur quelle table il a, toutes les tables sur un pied d'égalité (proposé :
  la table branchée est reconnue toute seule, sinon liste par marque, ou « pas encore de table »). 2. **Les chapitres ne
  sont pas de plus en plus durs**, ce sont des gestes différents : le test de placement « tu commences au chapitre N »
  n'a pas de sens. Le chapitre 1 (apprendre chaque bouton) reste pour ceux qui n'ont jamais touché une table ; ceux qui
  ont déjà touché doivent avoir des **exercices vraiment plus difficiles** (aujourd'hui : Mode Expert, combos, calage ;
  plus tard chapitres 6 et 7). **Validé par l'utilisateur le 22 oct.** : table reconnue toute seule au branchement, liste
  par marque en secours, « Je n'ai pas encore de table » ; une seule question de niveau à trois réponses (débutant complet
  → parcours actuel ; un peu d'expérience → tout ouvert en Mode Expert, puis combos, calage ; mixe déjà → le plus dur
  d'emblée), **test de placement supprimé**. Il n'aime pas la formule « touché une table » ; **réponses choisies :
  « Grand débutant » · « Apprenti DJ » · « DJ confirmé »**. **Lot 37 avant le chapitre 6** (choix de l'utilisateur).
  **FAIT le 22 oct. 2026, NON PUBLIÉ** : branche `lot-37-parcours-adapte` (commit `68a321b`), travaillée dans une **copie
  à part `Documents\coach-dj-lot37`** (git worktree, `node_modules` relié par jonction) pour ne pas toucher au dossier
  principal, où le chapitre 6 était en cours (`CH6_PRET = true` non commité) et où un autre serveur occupait le port 8766.
  **Tests : `DJ_PORT=8767 npx playwright test`** (port réglable ajouté dans `playwright.config.js`, `tests/serveur.js`,
  `tests/captures.js`, `tests/images-presentation.js` ; sinon Playwright réutilise le serveur d'une autre copie et teste
  le mauvais code). 430 tests verts. **Gardien : feu rouge au premier passage**, corrigé : ouvrir les chapitres par
  le parcours mettait `ch2Open` à vrai, ce qui donnait le badge « Les bases » sans jouer (le compte croyait alors à une
  progression, le défaut du lot 34) et cochait l'étape « La maîtrise ». Maintenant un drapeau à part, `parcoursOuvert`
  (niveaux.js), lu par `ch2Unlocked` / `ch3Unlocked` seulement ; les étapes ch1 et ch2 se jugent sur les étoiles.
  Second passage : feu rouge pour un défaut déjà là au premier commit : niveaux.js vérifie le chapitre enregistré **au
  chargement, avant parcours.js**, donc un Apprenti DJ revenait au chapitre 1 à chaque rechargement. `parcoursOuvert` est
  maintenant lu dans `coach-parcours` dès niveaux.js (piège : tout ce que niveaux.js vérifie au chargement ne connaît pas
  encore le parcours). Test « après un rechargement, on reste au chapitre N ». Captures : `captures/lot37/` (dossier principal).
  Troisième passage (22 oct. au soir, 430 tests verts) : feu rouge pour le même défaut dans un cas plus étroit, un ancien
  joueur **sans parcours enregistré** qui avait réussi l'ancien test de placement est deviné Apprenti DJ par parcours.js,
  trop tard pour niveaux.js, et revenait au chapitre 1 (chapitre 3 seulement). La règle qui devine est maintenant une seule
  fonction, `parcoursDevineApprenti` (niveaux.js), lue au chargement et par parcours.js. Test « parcours deviné : après un
  rechargement, on reste au chapitre 3 » (il échoue sur l'ancien code, vérifié).
  Quatrième passage : **feu orange**, 431 tests verts, aucun blocage. Corrigé quand même : la règle devinait « chapitre 2
  ouvert **et moins de 14 étoiles** », recalculée à chaque chargement, donc le joueur redevenait Grand débutant à sa 14e
  étoile. Elle ne lit plus que `coach-ch2-ouvert` (écrit seulement par l'ancien test réussi) : un ancien joueur qui a réussi
  le test et n'a jamais choisi de parcours est Apprenti DJ, quel que soit son nombre d'étoiles (avant le lot 37, avec 14
  étoiles ou plus, il était rangé Grand débutant). Test « il reste Apprenti DJ après sa 14e étoile ». Laissé pour un
  nettoyage : `coach-parcours` valant « constructor », « __proto__ » ou « toString » fait planter l'accueil (défaut ancien,
  depuis le lot 3, seulement si on modifie la valeur exprès).
  Contenu : `PP_ETAPES` = salut, niveau, table, objectif ; `PP_NIVEAUX` = `debut` / `apprenti` / `confirme` (= parcours) ;
  écran de table : `ppBranchee()` reconnaît la table branchée (appelé par `initMidi` via `ppMidi`), sinon « J'ai une table »
  + liste par marque `#ppModele` (`PP_LISTE`), ou « Pas encore de table » ; `coach-accueil` = `{ niveau, table, modele, min,
  fini }` (anciennes valeurs relues). Parcours : `apprenti` = expert, ch4, ch5, ch2, ch3, ch6, train, vrai ; `confirme` = ch5,
  ch4, expert, ch6, ch3, train, vrai ; nouvelles étapes `expert` (niveau compté à 60/100 dans `xBest`) et `ch4` ;
  `parcoursAvance()`, `parcoursOuvre()` (ouvre ch2 et ch3 sans rien enregistrer) ; ancien `deja` → `apprenti`. Fiches et
  guide jamais imposés aux deux parcours avancés. Test de placement : plus aucun point d'entrée (`js/placement.js` reste
  chargé mais inerte ; à supprimer dans un nettoyage à part). Textes : accueil, présentation (« Trois parcours »), testeurs,
  README. **Publié le 22 oct. 2026** avec l'accord de l'utilisateur (captures validées, « publie le lot 37 si les tests
  passent ») : 432 tests verts, gardien orange au quatrième passage. Le chapitre 6 est publié juste après, fusionné dessus.
- **Lot 43 « Domaine » (23 oct. 2026)** : branche `lot-43-domaine`, non publiée. Après la connexion Google réparée sur
  `djingood.fr` (domaines autorisés ajoutés par l'utilisateur dans Firebase) : `og:image` de `presentation.html` sur
  djingood.fr, `COMPTE-FIREBASE.md` (étape 3, et section « Envoyer les e-mails depuis djingood.fr » avec le piège du SPF
  d'OVH, le nom de l'expéditeur et le nom public du projet), `marketing/message-testeurs.md` (hors Git). Aucun fichier du
  jeu ne change. 461 tests verts, gardien : feu orange (seulement cette ligne manquante). Le domaine des e-mails est en
  cours côté utilisateur : il en était à la page du modèle « Réinitialisation du mot de passe », avant « Personnaliser
  le domaine ». Une fois les lignes DNS de Firebase recopiées chez OVH, vérifier sur `ns103.ovh.net` qu'il n'y a qu'un `v=spf1`.
- **Lot 45 « Ta table n'apparaît pas ? » (24 oct. 2026)** : branche `claude/magical-bohr-9pn8gk`, **publié le 24 oct. 2026** (gardien :
  feu rouge puis feu orange, 490 tests verts ; pas vérifié sur la vraie FLX4). Après deux messages
  de joueurs (DDJ-FLX2, XDJ-AZ « pas détectées »).
  - `midiEtat` (midi.js) : `attente` ; `question` (le navigateur n'a pas répondu au bout de 1,5 s : la question « Autoriser »
    de Chrome attend, souvent cachée derrière les Premiers pas) ; `absent` (pas de Web MIDI : Safari, iPhone, iPad) ; `refuse` ;
    `pret`. « Réessayer » (`midiReessaie`, `midiEssais`) redemande l'accès : si la question avait seulement été fermée, Chrome la
    repose. **`initMidi` est appelé par demarrage.js AVANT `let view`** : rien de synchrone dans `initMidi` ne doit lire `view`.
  - Pastille (`renderPill`, `MIDI_SOURIS`, **190 px au plus**, mesurés) : « Souris (aucune table vue) » (avant : « aucune table
    branchée », faux quand elle est branchée), « Table non autorisée », « Prends Chrome ou Edge », « Souris (table sur ordinateur) »
    (iPhone, iPad), « Autorise l'accès à ta table ».
  - Aide `midiAide()` / `midiAideRemplir(box)` : selon `midiEtat`, une phrase et au plus quatre points (fermer rekordbox, Serato,
    djay et VirtualDJ ; câble livré, sans hub ; tout-en-un en mode ordinateur, XDJ-AZ : SOURCE → SOFTWARE CONTROL ; pilote sur
    Windows, XDJ-AZ). Dans « Ma table » : `#tAide` sous l'état, ouverte sans table, repliée en « Ta table ne réagit pas ? » avec une
    table. Premiers pas, écran de la table : `#ppAide` (`ppAideVue` : « J'ai une table » sans table vue, ou accès refusé ; jamais à
    la souris) et Vini qui dit ce qui se passe (`ppTableDit`). « Aucune table vue pour l'instant » dans Ma table et Vérifier ma table.
  - **Safari** (demandé par l'utilisateur après « il est sur Mac ») : Apple n'a jamais mis Web MIDI dans Safari (demande WebKit
    ouverte depuis 2013), ni dans aucun navigateur d'iPhone ou d'iPad : **impossible à régler de notre côté**. Pistes écartées :
    l'extension « Web MIDI for Safari » (tierce, non vérifiée), une application Mac (compte Apple à 99 €/an, signature, mises à
    jour). Fait : l'aide de l'état `absent` donne trois étapes, un bouton « Copier le lien » (`midiCopieLien`, `midiLien` = adresse
    sans le `#` ; sans presse-papiers, le lien s'écrit en toutes lettres, `.taide-lien`) et « Télécharger Chrome »
    (https://www.google.com/chrome/, pas sur iPhone ni iPad). Aux Premiers pas, l'aide est ouverte sur Safari (« Ouvrir DJingood
    dans Chrome »). Firefox sait parler aux tables sur Mac (petite autorisation à installer) : jamais essayé avec DJingood.
  - **Gardien, premier passage : feu rouge**, corrigé (un test chacun, qui échoue sur l'ancien code) : 1. une erreur levée tout de
    suite par `requestMIDIAccess` (extension, rustine) passait par le `catch` AVANT `let view` → bandeau rouge « view is not
    defined » : `midiAideMaj` y est maintenant appelé par `setTimeout` ; 2. « Réessayer » cliqué deux fois demandait l'accès deux
    fois → table écoutée deux fois (chaque bouton compté double) : `midiReessaie` ne fait rien pendant une demande et redessine
    l'aide tout de suite, et `initMidi` ignore une seconde réponse. Remarques reprises : un accès déjà accordé sur un ordinateur
    lent ne fait plus dire « Autorise l'accès » (`midiQuestion` demande d'abord `navigator.permissions.query({ name: 'midi' })`,
    et l'état `attente` dit « Un instant : le navigateur cherche ta table ») ; le lien écrit en toutes lettres reste quand « Ma
    table » se redessine (`midiLienEcrit`, `midiLienMontre`). Suite complète : 486 réussis, 1 échoué, **le test de la molette
    (`tests/platines.spec.js`, « molette : en lecture… ») est instable quand l'ordinateur est chargé** (il mesure à 100 ms près ;
    trois séries de tests tournaient en même temps) ; il passait dans la première suite complète.
  - Test instable ancien corrigé (il échouait aussi sur `main`) : « Tout recommencer à zéro » lisait le stockage avant la fin du
    rechargement ; il attend maintenant (`expect.poll`).
  - Rapport des testeurs : la raison après « sans table (souris) » (`MIDI_RAPPORT`, avis.js). `testeurs.html` : tout-en-un, pilote,
    et « Ma table » qui dit quoi vérifier.
  - Tests : `tests/aide-table.spec.js` ; `fausseTable` expose `window.__midiCfg` (changer la réponse en cours de test). **Le
    Chromium de test refuse l'accès MIDI** quand on ne lui donne pas de fausse table (`midi: null` → état `refuse`) : les tests
    qui lisent les phrases de Vini à l'écran de la table passent `midi: { branchee: false }`.
  - Session cloud : Playwright 1.64 attend Chromium 1248, le conteneur a 1243 → configuration copiée hors du dépôt avec
    `executablePath: '/opt/pw-browsers/chromium'` (ne pas modifier `playwright.config.js` pour ça).
  - **Pas fait, à reprendre** : fiches `ddjflx2` et `xdjaz` dans `js/tables.js`. Mixxx n'a aucune des deux. Listes officielles :
    `https://assets.pioneerdjhub.com/DDJ-FLX2_MIDI_Message_List_E1.pdf` et
    `https://www.pioneerdj.com/-/media/pioneerdj/software-info/system/xdj-az/xdj-az_midi_message_list_e1.pdf` (pages d'aide
    AlphaTheta « DDJ-FLX2 / XDJ-AZ MIDI-compatible software »). Bloquées par le réseau de la session : il faut que l'utilisateur
    autorise ces sites dans les réglages de l'environnement. L'XDJ-AZ a sa propre table de mixage : ce que devient le son du
    site s'il sort par sa carte son n'a jamais été essayé. Sur Windows, elle demande son pilote.
- **Lot 46 « Stats et retours » (25 oct. 2026)** : branche `lot-46-stats`, **publié le 25 oct. 2026** (commit `462c377` ; gardien :
  feu orange, 509 tests verts, remarques corrigées : page de confidentialité exacte, « autre table », avis en double). Numéroté 45 au départ. Deux trous bouchés : le site ne comptait
  aucune visite, et « Mon avis » / « C'était clair ? » restaient dans le navigateur du joueur (jamais lus par l'équipe).
  - `js/stats.js` (nouveau, **chargé juste après `erreurs`**, ne dépend d'aucun autre fichier ; aussi chargé seul par
    `presentation.html` et `confidentialite.html`) : Umami Cloud (`STATS_SRC` = `https://cloud.umami.is/script.js`,
    `STATS_ID` = l'identifiant Umami de djingood.fr, rempli le 25 oct. ; vide → rien n'est chargé). Chargé seulement sur `STATS_DOMAINES`
    (djingood.fr, www, coach-bass-swap.vercel.app), jamais en local ni dans les tests ; `data-domains` en plus ;
    `data-exclude-hash` (les onglets `#…` ne font pas une page vue chacun). `stat(nom, données)` envoie (file d'attente avant
    l'arrivée du script) ; `stat1(nom)` = une étape **une seule fois par navigateur**, liste `STATS_ETAPES`, gardée dans
    `coach-stats`, et marquée seulement si elle part vraiment (`statsActif`). Refus : `umami.disabled` dans localStorage
    (réglage prévu par Umami), bouton de `confidentialite.html` (`statsRefuser`). Les tests posent un faux `window.umami`.
  - Étapes appelées depuis : `midi.js` (`sans-midi`, `table-branchee` avec le modèle, « autre table » pour une table inconnue : jamais le nom brut d'un appareil), `premiers.js` (`premiers-pas-fin` avec
    parcours et table oui/non, `premiers-pas-passes`), `niveaux.js` (`premiere-partie` dans `startRun` hors démo ;
    `premiere-reussite` (entraînement compris) et `chapitre-N` (hors entraînement et test) dans `finish`, à 2 étoiles ou plus), `compte.js` (`compte`),
    `rekordbox.js` (`rekordbox`), `avis.js` (`revenu` à 2 jours différents, `jours-7`). À chaque fois : `clair` (niveau +
    réponse, quand la réponse change) et `avis` (la note). `coach-stats` est dans `CPT_LOCAL` et **gardée par « Tout
    recommencer à zéro »** (un testeur qui recommence ne doit pas compter deux fois).
  - **Avis envoyés** (`js/avis.js`) : « Enregistrer mon avis » devient « Envoyer mon avis ». Sur le vrai site
    (`avisEnLigne` : config Firebase + domaine du site, ou `window.DJINGO_FIREBASE` des tests), l'avis part dans la collection
    Firestore **`avis`** (`avisDoc` : v, quand = heure du serveur, jour, écran, note, bloqué, plu, parcours, table, navigateur,
    et `uid` si connecté ; **jamais l'e-mail ni le prénom**), en chargeant Firebase à ce moment-là (`cptSdkDb`). 8 s sans
    réponse (`AVIS_LENT`, hors ligne) = pas parti : gardé avec `p: 0` et renvoyé tout seul 10 s après le chargement suivant
    (`avisEnCours` évite un double envoi). `p: 1` = parti. **Les avis écrits avant ce lot n'ont pas de `p` et ne partent
    jamais** (on avait promis « rien n'est envoyé sans toi »). En local, comportement d'avant. Le rapport des testeurs ne change pas.
  - `firestore.rules` : nouvelle collection `avis`, **création seulement** (`avisOk` : champs autorisés, longueurs, `uid` =
    celui du compte connecté), jamais relue depuis le site. **À publier par l'utilisateur avant la mise en ligne** (sinon
    l'avis reste en attente et repart plus tard, rien ne casse). Un test compare la liste `hasOnly` aux champs envoyés.
    Risque connu : n'importe qui peut déposer des avis (spam), limité par les règles et le quota gratuit de Firebase.
  - `confidentialite.html` (nouveau) : « Ce que DJingood garde sur toi » (ordinateur, compte, statistiques avec le bouton de
    refus, avis, contact par « Mon avis » faute d'adresse choisie). Liens depuis « Mon avis », la fenêtre du compte, la
    présentation (question « Qu'est-ce que DJingood sait de moi ? » + pied de page) et la fiche des testeurs (dont le texte
    « Rien n'est envoyé tout seul » est corrigé). Classes `.avlien`, `.pres-pied` à la fin de `styles.css`.
  - `STATISTIQUES.md` : la marche à suivre de l'utilisateur (compte Umami, règles, exclure ses visites, lien TikTok, où lire quoi).
  - Tests : `tests/stats.spec.js` (21 tests). Captures : `captures/lot45/` (hors Git, `node captures/lot45/captures.js`).
  **Pas fait, à décider avec l'utilisateur** : une vraie adresse de contact (aujourd'hui « écris-nous avec Mon avis ») ;
  mentions légales.
- **Lot 47 « Niveaux plus courts » (25 oct. 2026)** : branche `lot-47-plus-court`, partie de `origin/main` (pas du lot 46),
  travaillée dans la copie à part `Documents\coach-dj-lot47` (git worktree, `node_modules` relié par jonction) ; tests depuis
  cette copie : `DJ_PORT=8768 npx playwright test`. Deux demandes de l'utilisateur après avoir joué au chapitre 3, niveau 3 :
  « tous les exercices où il n'y a qu'un geste, puis on attend 30 secondes que ça se termine » doivent être écourtés, et la
  voix de « Une seule voix à la fois » : « super désagréable, tu me la retires de partout, je veux plus jamais l'entendre ».
  - **Règle** : une partie commence au plus 16 temps avant le premier geste et s'arrête au plus 12 temps après le dernier
    (chapitres 1, 3, 4 et 6, vérifié par `tests/plus-court.spec.js` ; seule exception, « Le piège du break », où le break
    passe avant le bon moment). Comme le lot 13 l'avait fait pour la fin des niveaux du chapitre 1.
  - Chapitre 1 (donc 2) : coupure et écho [48, 72], filtre [48, 100], swap [48, 72] (ils commençaient au temps 24 ou 40).
    B, lancé tout seul au temps 32, est alors déjà en route au départ : `launchAt` le démarre plus loin dans son morceau
    (`avance`), calé (test). Légendes de démo du filtre et du swap déplacées au temps 48.
  - Chapitre 3 : **on n'attend plus le drop de B**, la note tombe dès le geste. Intro courte [16, 44] (était [0, 72]).
    Piège du break resserré : A = break 16-32, 16 temps à fond, outro 48-80 ; B lancé au temps 48 ; partie [8, 60] (était
    [0, 108]) ; « piégé » = lancé entre le temps 16 et 8 temps avant le bon moment (avant : toute avance, même de 2 temps).
    Lecture express : 16 temps avant le bon moment, 12 après (avant : jusqu'à 52 temps d'attente).
  - **« Une seule voix à la fois » devient « Une seule mélodie à la fois »** [32, 56] (était [16, 108]). La voix fabriquée
    (`voice` dans `makeSong`, instrument `'v'`, option `voice`) est **supprimée du code** ; à la place, le « lead » des
    morceaux du site sur A, puis sur B à partir du temps 48. Repère `MÉLODIE` (au lieu de `VOIX`), consignes, notes, quiz
    `c2b` (identifiant inchangé), sous-titre du chapitre, étape du parcours. Couper le MID fait reculer la mélodie de plus de
    10 dB (test). **Ne jamais remettre de voix fabriquée par le site** (l'essai de voix chantée resté dans `coach-dj-lot42`,
    jamais présenté, ne doit pas être repris).
  - Chapitre 4 : Filtre et swap [32, 72], Transition éclair [36, 72], Écho et drop [48, 72]. Chapitre 6 : Poser un repère
    [36, 60], Lancer depuis le repère, B attend en boucle et Double drop [48, 72], Sans filet [72, 112].
  - Chapitre 5 (geste continu, pas de règle stricte) : fins 64 (Pousser, freiner : même tempo, rien à faire une fois calé),
    84 (les deux niveaux de vitesse), 80 (casque, lancer et caler, sans filet ; 16 temps après l'entrée ou le swap). Seuils
    inchangés, mais la part du temps calé se mesure sur moins de temps : un peu plus dur, à regarder aux essais sur la FLX4.
  - Pas touché : le quiz du chapitre 5 (il finit tout seul après 5 réponses) et le chapitre 7 (au set, entre deux
    transitions, on écoute le drop du morceau, environ 15 s, comme en soirée : à proposer à l'utilisateur s'il trouve ça long).
  - Schéma de fin (`drawCompare`) : repères de temps seulement dans la partie (tous les 16 temps si elle est courte).
  - Tests : `tests/plus-court.spec.js` (nouveau : règle des durées, B déjà en route, voix disparue, MID efficace, chaque
    niveau du chapitre 3 joué par un robot, piège du break) ; `rythme.spec.js` et `midi.spec.js` mis à jour.
  - Fusionné avec `origin/main` (lot 46 déjà en ligne, commit `462c377`) le 25 oct. au soir : seul CLAUDE.md en conflit.
  - **Gardien : feu orange, aucun blocage** (520 tests verts sur 521). L'échec est dans `tests/vini-sons.spec.js` (« objectif
    atteint, série en cours… ») : la nuit du 25 au 26 oct. 2026 dure 25 h (heure d'hiver) et le test calcule « hier » en
    retirant 24 h ; il échoue aussi sur `origin/main`, le site (`goalStreak`) n'a pas ce défaut. À corriger un jour dans le
    test. Remarques corrigées : au filtre et au swap, B est à fond dès la position de départ (`init.faderB` = 1) et les
    commandes tenues par le site prennent leur place avant que le son parte (`automate(START)` dans `startRun`) ; textes
    « B arrive tout seul » devenus « B joue déjà » ; fiche du MID « les voix et les mélodies ». Laissé, à faire essayer à
    l'utilisateur : au chapitre 2 et en Expert, il ne reste que 16 temps (8 à 16 en Expert) pour sentir la phrase au filtre
    et au swap ; au chapitre 3, on n'entend plus le drop de B tomber.
- **Lot 48 « Comprendre » (25 oct. 2026)** : branche `lot-48-comprendre`, **publié le 26 oct. 2026** (commit `8546c74`). Sept petites leçons de théorie sans table,
  au doigt sur un téléphone (souris ou Espace sur ordinateur), pour les visiteurs de TikTok. `js/comprendre.js` (chargé après
  `quetes`, avant `table`) :
  - `CP_LECONS` : 1. Le temps · 2. Compter jusqu'à 4 · 3. La vitesse · 4. La phrase · 5. Les parties d'un morceau · 6. Grave,
    médium, aigu · 7. La transition ; chaque leçon = cartes `explique` (bulle de Vini + « Écouter », ronds ou cases qui
    s'allument), `tape` (modes `temps` : 8 temps, réussi à 6 ; `un` : le « 1 » de 4 mesures, réussi à 3 et au plus une frappe
    ailleurs ; `change` : le début de la phrase suivante, de −0,25 s à +0,4 s ; « pile » à 0,11 s, « presque » à 0,2 s ; 4 temps
    pour se caler ; un « Réessayer » puis « Passer »), `choix` (texte, ou un son par option : deux options sonores côte à
    côte), `ordre`. Constructeurs `cpE`, `cpT`, `cpC`, `cpO`, motifs `cpM`. Fin : `retenir`, étoiles (tout juste du premier
    coup = 3, 60 % = 2, sinon 1), `+N XP`, « Leçon suivante » / « Rejouer », et sur téléphone sans compte « crée ton compte »
    (ouvre la fenêtre du compte sur « Créer »).
  - Sons : boîte à rythmes `cpJoue(motif ou liste)` dans l'AudioContext du site (`master`) : grosse caisse, charleston, clap,
    basse, `basse2` (une basse qui ne va pas avec), `basseB`, accords, nappe, cymbale (`cymbale1` sur chaque « 1 », `cymbale: k`),
    `irregulier`, `coupe: [k, 'basses' | 'aigus']` (lowshelf / highshelf à −40 dB). Instant entendu `cpEntendu()` ; les tests
    appellent `cpFrappe(t)` avec l'instant voulu.
  - Fenêtre `#cp` (index.html) dans le cadre des Premiers pas (classes `pp-…`, bouton du bas orange), bandeau de correction
    `#cpVerdict` en bas (vert / rouge). Échap ferme ; Espace tape (et ne lance plus de partie derrière).
  - Branchements : `cpMobile()` = pas de Web MIDI (`midiEtat === 'absent'`) ou écran tactile de moins de 900 px ; `cpEtape()`
    = `cpMobile()`. `parcoursEtapes(p)` (parcours.js) met `comprendre` en tête sur un téléphone (sans toucher à `PARCOURS`) ;
    `STAGES.comprendre` est posé par comprendre.js. Premiers pas (`ppFin`) : sur téléphone, `STAGES[nextStage()].go()` ouvre la
    leçon. Le guide ne s'ouvre pas tout seul sur téléphone (demarrage.js). Accueil : `#homeLien` « M'envoyer le lien »
    (`navigator.share`, sinon le lien copié) sur téléphone. « Apprendre » : `#cpBloc` en haut (replié sur ordinateur, ouvert
    sur téléphone, décidé à la première ouverture de l'onglet), `cpRendChemin` appelé par `renderHud`. Leçon N ouverte quand
    la N−1 est finie (toutes pour Apprenti DJ et DJ confirmé, ou `?tout=1`).
  - Étoiles `coach-comprendre` (`cpStars`, validées par `cleanBank`), 10 XP par étoile (`cpXp` dans `xpTotal`), total « /150 »
    (`renderHud`), « Mes progrès » (ligne Comprendre en tête), rapport des testeurs, `cptPoids` et `cptResume` (sinon une
    progression faite seulement dans Comprendre sur un téléphone serait vue comme vide par le compte, et perdue).
    `goalAdd` (objectif du jour). Statistiques : `comprendre-1`, `comprendre-fin`.
  - Tests : `tests/comprendre.spec.js` (22) ; « Mes progrès » a une ligne de plus (`rangement.spec.js`) ; « /129 » → « /150 » dans `combos`, `hotcues`, `set`, `site` ; ordre des fichiers
    dans `site.spec.js` ; ligne du rapport dans `avis.spec.js`. Essai et captures : `captures/lot48/` (hors Git).
  - **Gardien, premier passage : feu rouge** (525 tests verts), corrigé, un test chacun (« Corrections du gardien ») :
    1. « Remets les parties dans l'ordre » refusait « intro, drop, break, outro », l'ordre que la leçon venait de présenter :
       `cpO(…, aussi)` accepte les deux ordres du milieu (l'intro au début, l'outro à la fin) ; 2. l'écran de la série ne
       s'affichait pas quand l'objectif du jour était atteint pendant une leçon (`goalFresh` → `openSerie`, comme le quiz) ;
       l'écouteur du clavier de la leçon est sur `window` pour passer avant celui de la série (Échap ne ferme qu'elle).
    Remarques reprises : un Mac avec Safari n'est pas un téléphone (`cpMobile` = pas de Web MIDI **et** `midiIos()`, ou écran
    tactile) ; le rond compte 1, 2, 3, 4 ; textes de la leçon 1 (« le rond », « Encore, sans aide ») et 7 (« B entre », sans
    « sur une phrase » : dans le son il entre au bout de 8 temps) ; « Tu n'entends rien ? » sur la première carte et
    `navigator.audioSession.type = 'playback'` (iPhone en mode silencieux, Safari 17 et plus, jamais essayé) ; taper sans arrêt
    ne réussit plus (une deuxième frappe sur un temps compte « ailleurs », au plus 2) ; frappes toutes en retard du même écart :
    conseil des écouteurs sans fil (les AirPods ajoutent un retard que l'iPhone ne donne sans doute pas : à essayer) ; Espace
    tenu enfoncé n'envoie plus de rafale ; le lien d'envoi se cache quand on rouvre le choix du parcours.
    **À dire à l'utilisateur** : si son ordinateur a déjà sa propre progression avant la connexion, le site demande laquelle
    garder (limite du lot 34) ; garder celle de l'ordinateur ferait perdre les étoiles de Comprendre gagnées sur le téléphone.
  - **Test fragile repéré (pas lié au lot)** : `vini-sons.spec.js` « objectif atteint, série en cours… » échoue le soir du
    passage à l'heure d'hiver (25 oct. 2026, dernière heure) : il prend « hier » = maintenant − 24 h, alors que ce jour-là dure
    25 h. Échoue aussi sur `main` (vérifié dans une copie à part). Repasse tout seul le lendemain ; à corriger un jour (calculer hier
    avec `setDate(getDate() - 1)`).
- **Lot 49 « Set plus court » (25 oct. 2026)** : **publié le 26 oct. 2026** (commit `0f72ec4`). Branche `lot-49-set-plus-court`, partie de `origin/main` après le lot 47,
  dans la copie `Documents\coach-dj-lot47` (tests : `DJ_PORT=8768 npx playwright test`). Demande de l'utilisateur : « raccourcis
  aussi l'attente entre deux transitions au chapitre 7 ».
  - `js/set.js` : **le drop de chaque forme dure 16 temps** (`ENC_FORMES` : normal et basse = intro 0-32, drop 32-48, outro
    48-80 ; court = 0-16, 16-32, 32-64 ; break : voir plus bas, drop 32-40, break 40-48, drop 48-64, outro 64-96). Entre deux
    transitions, le morceau joue seul environ 14 temps (7 s) au lieu de 30 (15 s). Le set commence toujours au drop du premier
    morceau (16 temps avant de lancer le suivant, au lieu de 32) et finit `ENC_SOLO` = 16 temps après le drop du dernier.
  - **Gardien, premier passage : feu orange, mais un vrai recul**, corrigé avant de publier : avec des phrases de 16 temps
    (première version), les deux pièges ne coûtaient plus rien (lancer pendant le break au niveau 4, lancer une intro courte
    comme une intro normale au niveau 7) et Vini disait de lancer « sur une ligne PHRASE » en plein break. Maintenant :
    1. **la note « phrase » vérifie que le drop du morceau qui entre tombe pile à la fin de celui qui sort** (`tombe`, dans
    `encFrame` ; 8 points au plus, comme avant) ; 2. **les lignes PHRASE (32 temps, `ENC_PHRASE`) se comptent depuis la fin du
    morceau qui joue** (`encPhrase`) : une au début de son outro (le moment de lancer une intro de 32 temps), une à sa fin ;
    3. le break est resserré : drop 32-40, break 40-48, drop 48-64, outro 64-96 (seul ~30 temps au lieu de ~46 avec la
    première version), et sa musique se vide hors d'une ligne PHRASE, comme avant le lot ; 4. Vini, pendant un break : « ce
    n'est pas la fin, il va repartir » ; ses conseils et la carte de fin disent « pour que son drop tombe pile à la fin ».
    Le swap reste mesuré sur des phrases de 16 temps. Le lexique (`LEX`) est revenu à « 32 temps ».
  - **Gardien, second passage : feu orange, aucun blocage, 548 tests verts** (un faux joueur : fader monté tard, tempos
    différents, piège évité, niveau 7 tiré au hasard à 100/100). Corrigé avant de publier : lancé pile sur la ligne PHRASE de
    la fin, c'était −8 ou 0 à quelques millisecondes près ; maintenant un drop qui tombe une phrase (32 temps) après la fin
    est juste aussi (`e0 - 32`), et la carte dit « N temps trop tôt / trop tard ». Test « lancé pile sur la ligne PHRASE de
    la fin ». Laissé : avec 4 BPM d'écart non réglés et le fader monté très tard, 1 point « phrase » peut s'ajouter au calage.
  - Durées d'un set joué proprement : niveau 1 et 2 de 77 à 54 s, niveau 3 de 108 à 77 s, niveau 4 de 123 à 85 s, niveau 5
    de 109 à 78 s, niveau 6 de 139 à 100 s. L'étiquette dit « environ 50 s » sous la minute (`encMinutes`, avant « 0 min 50 »).
  - **Défaut ancien corrigé** : à « La montée » (niveau 6), la démo (et le robot des tests) ne ramenait jamais le tempo du
    morceau à son vrai tempo une fois seul : le pas par image était plus petit que le seuil de `met`, le tempo ne bougeait pas
    et la soirée finissait à 120 BPM (−5). Le tempo est maintenant changé directement, un peu plus vite (`.01` par temps).
  - Tests : dans `tests/set.spec.js`, « entre deux transitions, un morceau joue seul la moitié moins longtemps » (durées,
    lignes PHRASE), des sets entiers de « La montée » et de « Morceaux pièges » joués par le robot (note 90 ou plus), et les
    deux pièges (lancer pendant le break : des points perdus et Vini qui prévient ; intro courte lancée trop tôt : −8).
  - **À essayer par l'utilisateur** : avec 7 s seul, il reste moins de temps pour préparer le morceau suivant (tempo, LOW,
    casque) avant de le lancer ; on peut aussi le préparer une fois lancé, fader en bas.
- **Lot 50 « SEO » (26 oct. 2026)** : branche `lot-50-seo`, partie de `origin/main` (lot 48 publié), puis `origin/main` fusionnée dedans (lot 49 publié par l'autre session le 26 oct. au matin ; seul CLAUDE.md était en conflit), **publiée le 26 oct. 2026** (559 tests verts sur la version fusionnée). Ce que
  Google, les IA et les liens partagés voient du site. **Aucun changement dans le jeu**, sauf une ligne en bas de l'accueil.
  - `index.html` : titre « DJingood · Apprends à mixer sur ta table DJ, en jouant », `meta description`, `canonical`
    (https://djingood.fr/ : www.djingood.fr et coach-bass-swap.vercel.app servent la même page sans redirection),
    Open Graph (aperçu des liens partagés, `img/partage.jpg` 1200 × 630, aussi pour « M'envoyer le lien » du lot 48 et pour la présentation),
    description qui finit par « Gratuit pendant la phase de test » (même mot que la présentation),
    données structurées `WebSite` (nom « DJingood » : Google écrivait « Djingood ») et `Organization` (logo).
    Icônes : `favicon.ico` (16, 32, 48), `img/icone-192.png` (celle des résultats de Google, multiple de 48),
    `img/icone-180.png` (écran d'accueil d'un iPhone, fond plein), le SVG en plus. Toutes fabriquées par
    `node tests/icones.js` (à relancer si Vini ou le titre changent).
  - **`data-nosnippet` sur les 9 fenêtres** (`#pp`, `#cp`, `#serie`, `#onb`, `#quiz`, `#avis`, `#verif`, `#compte`, `#reg`) :
    elles sont écrites avant l'accueil et Google en citait les boutons. Une nouvelle fenêtre `role="dialog"` doit l'avoir
    aussi (un test le vérifie).
  - Bas de l'accueil (`.accueil-pied`, toujours visible) : « Comment marche DJingood ? » et « Confidentialité ». Avant,
    **aucune page ne menait à `presentation.html`**, que Google ne pouvait donc pas trouver.
  - `presentation.html` : titre « Apprendre à mixer quand on débute · Comment marche DJingood » (pour ne pas doubler celui de
    l'accueil), `canonical`, `og:url`. `confidentialite.html` : description, `canonical`. `testeurs.html` et `coach.html` :
    `noindex`. Icônes sur les quatre pages. Vercel ne sert pas `/presentation` sans `.html` : les adresses gardent `.html`.
  - `robots.txt` et `sitemap.xml` (accueil, présentation, confidentialité) à la racine.
  - **`.vercelignore`** : avant, Vercel publiait tout le dépôt (`djingood.fr/CLAUDE.md`, `/tests/`, `/.claude/` répondaient
    200). Retirés : `tests`, `.claude`, `*.md`, `playwright.config.js`, `firestore.rules` (et `captures`, `audio-essai`, `marketing`, jamais dans le dépôt, au cas où quelqu'un publierait un jour avec l'outil Vercel depuis ce PC). Un test vérifie qu'aucun fichier
    chargé par les pages n'est retiré ; **ne jamais y ajouter `js/`, `img/`, `musique/` ni les pages**. Le dépôt GitHub est
    public : ces fichiers restent lisibles là-bas (sujet à part, à décider avec l'utilisateur). Après la mise en ligne,
    vérifier avec `curl` que `djingood.fr/CLAUDE.md` répond 404 et que le site marche.
  - Gardien : feu orange, aucun blocage, 553 tests verts ; remarques reprises (le mot « gratuit », l'aperçu de la présentation, les dossiers de travail).
  - `tests/serveur.js` sert les `.txt`. Tests : `tests/seo.spec.js` (nouveau, 10 tests).
  - Pas fait, proposé ensuite : rediriger www.djingood.fr vers djingood.fr dans Vercel (réglage de l'utilisateur) ; le GEO
    (pages de questions-réponses, faire parler de DJingood ailleurs).
- **Lot 51 « Guide du débutant » (27 oct. 2026)** : branche `lot-51-questions`, partie de `lot-50-seo` (avec le commit de notes
  « lot 50 publié », resté local). Des pages qui répondent aux questions des débutants, pour que Google et les IA (ChatGPT,
  Copilot, Perplexity) citent DJingood. **Aucun changement dans le jeu**, sauf un lien en bas de l'accueil.
  - `guide/` : `index.html` (page d'entrée, une carte par question, adresse officielle `https://djingood.fr/guide/`),
    `apprendre-a-mixer.html`, `phrase-musicale-32-temps.html`, `premiere-transition-ddj-flx4.html`, `caler-sans-sync.html`,
    `table-dj-non-detectee.html`. Chaque page : la question en titre, un encadré « En bref » (la réponse en 3 ou 4 phrases,
    ce que les IA recopient), des étapes, les erreurs du débutant, un encadré vers le jeu, 4 questions fréquentes repliées,
    les liens vers les autres questions. Signée « par Nathan, créateur de DJingood » avec la date (`<time>`).
  - Données pour Google (`ld+json`) : `Article` (auteur `Person` Nathan), `BreadcrumbList`, `FAQPage`. **Les réponses du
    `FAQPage` sont celles de la page, mot pour mot** (un test le vérifie) : changer l'une, c'est changer l'autre. La page
    d'entrée : `CollectionPage`. Les pages mettent une espace insécable devant « : ; ? ! » (sinon « : » tombait seul en
    début de ligne sur téléphone) ; les données pour Google, une espace simple.
  - Dessins sans image : la ligne du temps de la transition (SVG, `.g-frise` : A en orange, B en bleu, traits fins = les
    basses, gestes numérotés) et la grille de la phrase (`.g-grille`, 8 mesures de 4 temps, 4 par ligne sur téléphone).
  - Textes vérifiés contre le jeu : les gestes de « La transition complète » (chapitre 1, niveau 7), les titres du chapitre 5,
    les leçons « Comprendre », l'aide « Ta table n'apparaît pas ? » (`midiAide`, lot 45 : **garder les deux d'accord**).
    Noms des commandes de la FLX4 vérifiés (TRIM, HI/MID/LOW, CFX, CUE casque, BEAT SYNC). La page sur la FLX4 conseille
    BEAT SYNC pour une première transition (le jeu, lui, cale B tout seul au chapitre 1).
  - Styles `.g-…` à la fin de `styles.css` (couleurs par les jetons de `:root` seulement). Pied de l'accueil : « Guide du
    débutant » ; pied de la présentation : « Guide du DJ débutant ». `sitemap.xml` : les 6 pages.
  - `presentation.html` : « Sur téléphone ? » ne dit plus « Pas pour l'instant » (les leçons « Comprendre » marchent sur
    téléphone depuis le lot 48).
  - `tests/serveur.js` : un dossier sert son `index.html`, comme Vercel (`/guide/`). **À vérifier en production après la
    mise en ligne** : `curl -I https://djingood.fr/guide/` doit répondre 200 (Vercel sert l'`index.html` d'un dossier).
  - Tests : `tests/guide.spec.js` (nouveau) ; `tests/seo.spec.js` (le guide dans la vérification des fichiers publiés).
    Captures : `captures/lot51/` (hors Git, `node captures/lot51/captures.js [pages]` avec le serveur de test lancé).
  - Après la mise en ligne : demander l'indexation des pages dans Search Console et les envoyer dans « URL Submission » de
    Bing. Ensuite, le second volet du GEO : faire parler de DJingood ailleurs (Reddit, forums, YouTube), que les IA lisent.
  - **Gardien (28 oct. 2026) : feu orange, 569 tests verts.** Corrigé : la pastille de la table est « en haut de la page »
    (pas « à droite ») ; les cartes de la page d'entrée ont des liens absolus (`/guide/…`), pour marcher aussi depuis
    `djingood.fr/guide` sans barre finale.
  - **Le guide en scènes, avec Vini (28 oct. 2026)**, demande de l'utilisateur : « beaucoup trop de texte, pas très beau,
    ça ne donne pas envie de lire ». Maquette de la page « phrase » validée (`captures/maquette-guide/`, hors Git), puis les
    six pages refaites : **« c'est nickel comme ça j'adore »**. Règle : peu de texte visible à la fois, Vini guide chaque
    scène (une bulle d'une ou deux phrases), une animation, un son ou un petit jeu par scène ; **tout le texte reste dans
    la page** (un test le vérifie sans JavaScript) : c'est lui que lisent Google et les IA.
    - `guide/guide.js` (remplace `ecoute.js`) : scènes qui apparaissent au défilement (`.vr-sc` → `vue`), barre de lecture,
      Vini (`[data-vini]`, dessiné par `js/vini.js`, dont la dernière ligne ne dessine plus `#lvlVini` s'il n'existe pas),
      sons (`button[data-son]`, une balise `<audio>` : sur iPhone elle joue même en mode silencieux ; `data-humeur`),
      grille de la phrase (`[data-grille]`, `[data-statut]` avec `data-tN`, `[data-bulle-apres]`), pas à pas (`[data-pas]`,
      `data-depart`, `data-fete`, `data-oui`, `data-suiv` ; la scène reçoit `data-etape` et le dessin de la FLX4 suit),
      cartes à retourner (`.vr-piege`), petit jeu « touche le 1 » (`[data-jeu]`), A et B sur la ligne du temps (`[data-pistes]`).
    - Styles `.vr-…` et états du dessin (`[data-etape] .g-fdr-…`, `.g-low-…`, `.g-jog-b`) à la fin de `styles.css`.
    - Sons d'exemple `guide/sons/*.mp3` (phrase, calé, décalé, deux basses, swap), fabriqués par `node tests/sons-guide.js`
      depuis `musique/` (Play House, CC0) ; la basse arrive au temps 64 de `dj-b` (mesuré, pas écouté). Même volume pour
      les deux sons d'une comparaison.
    - Dessin de la FLX4 (table de mixage + platine de droite) relevé sur le plan du manuel de Mixxx ; **comparé par
      l'utilisateur à sa vraie table le 28 oct. 2026 : « tout est bien fait par rapport à la vraie »**. Photos de sa FLX4 : « plus tard ».
    - Gardien, second passage (28 oct. 2026) : 585 tests verts, feu rouge pour la seule règle des MP3 (les 5 sons de
      `guide/sons/` demandent l'accord explicite de l'utilisateur, comme au lot 26) ; remarques corrigées (commit `5f1f211`).
    - Tests : `tests/guide.spec.js` (19 tests, dont 7 pour les scènes).
  - **Du guide au jeu (28 oct. 2026)** : le bouton de la dernière scène de chaque page mène à `index.html?guide=<clé>`, lu à la
    fin de `js/demarrage.js` (`GUIDE_VERS`) puis retiré de l'adresse : `apprendre` → leçon « Comprendre » 1 ; `phrase` → leçon 4
    (`cpGuide` l'ouvre même si la 3 n'est pas faite) ; `transition` → chapitre 1, niveau 7 (sur téléphone, `cpMobile()` : leçon 7) ;
    `caler` → chapitre 5, niveau 1, **ouvert pour la visite seulement** (`niveauVisite` dans `js/niveaux.js` n'écrit pas
    `coach-chapitre`) (sur téléphone : leçon 3 « La vitesse ») ; `table` → « Ma table ». **Choix de l'utilisateur : ce visiteur
    ne voit pas les questions de Vini** (elles viendront à sa visite suivante), et le chapitre 5 est ouvert pour la visite.
    Statistique `guide-vers-jeu` (avec la page), et `guide-ecoute` pour les sons (`STATISTIQUES.md`). Tests « Du guide au jeu ».
  - **Publié** : dans `origin/main`, et djingood.fr/guide/ répond (vérifié le 29 oct. 2026).
- **Lot 52 « Premiers pas animés » (28 oct. 2026)** : branche `lot-52-vini-anime`, partie de `origin/main` (lots 50 et 51 dedans),
  dans la copie à part `Documents\coach-dj-lot52` (tests : `DJ_PORT=8770 npx playwright test`), **publiée le 29 oct. 2026**
  (commit `1f6b4a5`, production vérifiée). Demande de
  l'utilisateur : « ça manque d'animation, c'est un petit peu vide comparé à Duolingo », alors que c'est la première image du
  site ; son idée : « Vini qui sort des platines et qui mixe ». Maquette `captures/maquette-vini/` (dossier principal, hors Git),
  réponse : « Oui, toutes ». Tout se passe dans `js/premiers.js` (fenêtre `#pp`) ; « Comprendre » (`#cp`) ne change pas.
  - **Les poses de Vini** (`viniPose(el, pose)`, `viniParle(el, oui)` dans `js/vini.js`) : par-dessus l'humeur, `data-bras`
    (bas, haut, pouce, oreille, souris, salut, ou aucun), `data-yeux` (ouverts, clin, fermes), `data-bouche` (sourire, ouverte)
    et `data-fx` (notes, etoiles, ondes, ou '' pour aucun) remplacent la partie de l'humeur ; `vn-lunettes`, `vn-sueur` et
    `vn-sourcils` ajoutent un accessoire ; `vn-r-lent`, `vn-r-rapide` et `vn-r-hoche` changent sa danse ; `vn-parle` fait
    bouger sa bouche. Les parties sont dans `VINI_SVG` (classes `vn-pb-…`, `vn-py-…`, `vn-pm-…`, `vn-px-…`, `vn-pa-…`), cachées
    tant qu'aucune pose ne les demande : **sans pose, Vini n'a pas changé** (accueil, niveaux, guide du lot 51, icônes).
    Styles juste après la section « Vini » de `styles.css`.
  - **Premier écran** (`ppSceneSvg`, `ppHero` ; styles `ps-…` à la fin de `styles.css`) : une table dessinée (platines aux
    anneaux orange et violet, table de mixage, pads, « DJINGOOD » sur la tranche) avec son propre Vini (`#ppScene .vini`) ;
    `#ppVini` (celui du coin) est caché sur cet écran. La première fois (`pp-intro` sur `#ppBody`), la table monte et s'allume,
    Vini tourne sur la platine de gauche comme un disque, saute dehors en tournant (`ps-saut`), atterrit derrière la table
    (`pp-derriere` : un `clipPath` cache le bas de son corps), dit bonjour pendant que sa bulle s'écrit (`pp-salue` : la main
    gauche scratche, la droite salue), puis mixe (`pp-mixe` : main sur le casque, puis au crossfader, sur 16 temps). En
    revenant au premier écran, l'entrée ne se rejoue pas (`pp.entree`).
  - **« C'est parti »** (`ppQuitteHero`) : la musique démarre, la table s'en va (`pp-sort`), Vini saute en arc jusqu'au coin
    (`ppVol` : animation du navigateur sur `#ppVini`, partie de sa place sur la table, `ppPlaceVh` ; au bout d'une seconde il
    parle quand même si l'onglet retient l'animation), et sa bulle apparaît quand il a atterri (`pp.attente`).
  - **La bulle s'écrit** (`ppBulle`, `ppTaper`, `ppTapeFin`) : la phrase entière est posée d'un coup, lettre par lettre en
    `<span class="pp-c">` transparents (la bulle a sa taille, `#ppAsk` contient la phrase exacte pour les tests et les lecteurs
    d'écran), puis les lettres apparaissent (26 ms, petites pauses après la ponctuation) pendant que Vini parle ; toucher la
    bulle affiche tout.
  - **Les réactions** (`PP_POSES`, `ppPose`, `ppSautille`) : Grand débutant = clin d'œil et pouce levé ; Apprenti DJ = main
    sur le casque, yeux fermés, il hoche la tête ; DJ confirmé = des lunettes de soleil tombent ; « J'ai une table » pas encore
    vue (ou « Autoriser » attendu) = il tend l'oreille, des ondes au-dessus de la tête ; pas de table = une souris en main ;
    modèle choisi dans la liste = pouce ; table branchée = saut de joie, son « reussi » et des éclats autour de sa carte (une
    petite table dessinée qui s'allume, `ppMiniTable`) ; 5 min = il se balance les yeux fermés ; 15 min = bras en l'air, sueur,
    sourcils, il danse deux fois plus vite. Un petit saut à chaque choix ; les réponses arrivent l'une après l'autre
    (`pp-entre`) ; leurs dessins bougent quand on les choisit (barres, platines, molette, disque de l'objectif `ppVinyle`).
  - **La musique** (`ppSon`, `ppMusiqueLance`, `ppMusiqueEtape`, `ppMusiqueVitesse`, `ppMusiqueDrop`, `ppMusiqueArret`) :
    « Dj » (`musique/dj-a.mp3`, CC0, téléchargé au clic sur « C'est parti », rendu à la mémoire à la fermeture) joue en boucle par
    `master`, derrière un filtre passe-bas qui s'ouvre d'une question à l'autre (`PP_COUPURE` : 380, 820, puis 1 900 Hz) ;
    l'objectif change sa vitesse comme le tempo d'une platine (`PP_VITESSE` : 0,94, 1 ou 1,07 ; Vini reste calé, `ppCale`) ;
    « Commencer » ouvre le filtre en grand jusqu'au temps suivant : c'est le drop ; la musique s'éteint en 1,2 s quand la
    première étape s'ouvre, et tout de suite avec « Passer ». Elle suit `coach-sons` ; bouton haut-parleur `#ppSon` à côté de
    « Passer », à partir de la première question (même réglage que l'en-tête, dessin `sonsIcone` de `js/sons.js`).
  - **Le drop** (`ppFin`, `ppDrop`, `ppEclats`) : les réponses sont gardées dès le clic (`coach-accueil`, statistique, objectif),
    Vini se ramasse, et sur le temps suivant il saute, un éclair et une onde partent de lui, des notes, des étoiles et de petits
    vinyles volent (canvas `#ppEclats`, dans `#pp`) ; 1,1 s plus tard, la première étape du parcours (`ppFinSuite`).
  - **Ambiance** : deux faisceaux (violet, orange) qui balaient le fond (`.pp-lumieres`) ; la barre d'avancement est une forme
    d'onde (`ppOndeSvg`, `#ppBar.pp-onde`) dont la tête de lecture avance (`PP_POS` : 5, 30, 52, 74 %, puis 100 % au drop) ;
    un reflet passe sur le bouton du bas.
  - Animations réduites (`REDUCED`) : ni entrée ni saut, la phrase entière tout de suite, « Commencer » mène aussitôt à la
    première étape ; la musique reste (ce n'est pas un mouvement).
  - Tests : `tests/premiers-anime.spec.js` (11) ; dans `premiers.spec.js`, au premier écran Vini est dans la scène. Captures :
    `captures/lot52/` du dossier principal (hors Git).
  - **Jamais écouté par un humain** (le filtre et le drop sont nouveaux), jamais essayé sur iPhone (Safari) ni avec le casque
    de la FLX4.
  - **Gardien (29 oct. 2026) : feu orange, aucun blocage**, 597 tests verts ; « Comprendre » et le guide du lot 51 identiques
    au pixel près, cas limites sans erreur (« C'est parti » pendant l'entrée, « Retour » pendant le saut, double clic sur
    « Commencer », table branchée pendant le drop, écrans de 320 px). Corrigé ensuite, un test chacun dans « Corrections du
    gardien » de `tests/premiers-anime.spec.js` : `ppPasser` ignoré pendant le drop ; musique téléchargée au clic sur « C'est
    parti » (plus à l'ouverture) et `ppSon.pret` vidé à la fermeture ; musique muette quand l'onglet est caché
    (`visibilitychange`) ; plus de `navigator.audioSession` (mode silencieux de l'iPhone respecté) ; l'onde de la carte de la
    table reconnue n'est plus coupée (`pp-entre` retiré à la fin de `pp-branche`).
- **Lot 54 « Vini t'écrit » (29 oct. 2026)** : branche `lot-54-vini-ecrit`, partie de `origin/main`, non publiée.
  - **On n'écrit qu'à ceux qui ont dit oui.** Trois façons (`js/mails.js`, chargé **juste avant** `compte`, qui appelle
    `mlRend`, `mlPret`, `mlChoix` et `mlEtat`) : la case « Vini peut m'écrire » de « Créer mon compte »
    (`#cptAccord`, jamais cochée d'avance, vaut aussi pour « Continuer avec Google » depuis cet écran, `ou: creation`) ;
    pour les comptes sans réponse, la question « Prénom, je peux t'écrire ? » (`#mlQ`), une seule fois, **sur l'accueil
    seulement**, quand aucune fenêtre n'est ouverte et qu'aucune partie ne tourne (`question` ; fermer, Échap ou clic à
    côté = non ; si le « oui » n'a pas pu partir, fermer ne vaut pas non) ; l'interrupteur « Les mails de Vini » de « Mon
    compte » (`#cptMailsInter`, `compte`). Ouvrir « Mon compte » relit l'état chez Brevo (`mlEtat`) : un joueur désinscrit
    depuis un mail voit l'interrupteur éteint.
  - `coach-mails` = `{ uid, rep: 'oui' | 'non' | 'attente', le, ou }` : **suit le compte** (on ne repose pas la question sur un autre
    appareil), `uid` pour qu'une réponse d'un autre compte sur le même navigateur ne compte pas, **gardée par « Tout
    recommencer à zéro »** (sinon l'interrupteur contredirait Brevo). `mlPret` n'agit qu'une fois la progression comparée
    (`cptBloque` et `cptAttente` faux), une fois par compte et par page.
  - **On n'écrit qu'à une adresse confirmée** (feu rouge du gardien) : compte Google = confirmé ; compte par e-mail = le
    site fait envoyer par Firebase le lien de confirmation (`mlVeut` → `sendEmailVerification`, retour sur le site),
    `rep: 'attente'`, l'interrupteur allumé avec « Presque fini : clique sur le lien… » ; quand le joueur revient
    (chargement, ouverture de « Mon compte », retour sur l'onglet), `mlConfirme` relit le compte (`reload`), et si
    l'adresse est confirmée, rafraîchit le jeton (`getIdToken(true)`) et dit oui à Brevo. L'écouteur `focus` de `js/mails.js`
    commence par `typeof cpt === 'undefined'` : il existe avant que `compte.js` soit chargé (bandeau d'erreur trouvé au
    second passage du gardien, même piège que `view` au lot 45). Les messages disent « DJingood vient de t'envoyer un
    mail » (c'est Firebase qui l'envoie) ; lien pas reçu : couper puis rallumer l'interrupteur. Ce lien part de
    `noreply@djingo-1e1f4.firebaseapp.com` tant que la section « Envoyer les e-mails depuis djingood.fr » de
    `COMPTE-FIREBASE.md` n'est pas faite (étape 0 de `MAILS.md`).
  - Textes de l'accord (case, question, interrupteur, confidentialité) : « des astuces pour progresser et les nouveautés »,
    ce que disent vraiment les trois mails (plus de « rappel de série », qui n'existe pas encore). La carte de fin ne promet
    plus de mails (« Garde ta progression. Crée ton compte : tes étoiles et ta série te suivent sur tous tes appareils. »).
  - **Le site ne parle jamais à Brevo** : `api/mails.js`, fonction Vercel (première du projet, sans dépendance), vérifie le
    jeton Firebase (signature RS256 avec les clés publiques de Google, `aud`/`iss` = `djingo-1e1f4`, expiration) et **prend
    l'adresse dans le jeton**. Actions : `oui` (contact créé ou mis à jour, liste `BREVO_LISTE`, attributs `PRENOM`,
    `NIVEAU` = prochaine étape (`mlNiveau`), `ACCORD_LE`, `ACCORD_OU`, `emailBlacklisted: false`), `non` (« ne plus
    écrire », voir juste après), `etat`. Tout « non » du site part chez Brevo (case décochée, « Non merci », interrupteur). `oui` refuse une adresse pas confirmée (`email_verified`, 403) ; le prénom ne garde que des lettres (au plus un
    espace, tiret ou apostrophe) et `NIVEAU` doit être dans la liste `NIVEAUX` (titres du site ; un test vérifie qu'il
    n'en manque aucun) : rien de libre n'arrive dans un mail. `non` ne supprime pas le contact : il le marque « ne plus
    écrire » et le sort de la liste (supprimé puis recréé, il recevrait de nouveau la bienvenue) ; dans Brevo, le scénario
    ne laisse entrer un contact qu'une fois. Réglages Vercel : `BREVO_CLE`, `BREVO_LISTE` ; sans eux, 503. **Jamais essayée contre le vrai Brevo** (seulement
    contre un faux `fetch`) : les noms d'attributs doivent exister dans Brevo (`MAILS.md`, étape 4).
  - **La carte de fin propose le compte** (`#rCompte`, `mlPropose` appelé par `finish`) : partie réussie (2 étoiles ou
    plus), sur ordinateur (`!cpMobile()`), sans compte, au plus une fois par jour (`coach-compte-propose`, reste sur
    l'ordinateur). Marche même mails éteints, avec un texte sans mail (« Garde ta progression. »).
  - **`ML_PRET = false`** (haut de `js/mails.js`) : ni case, ni question, ni interrupteur tant que Brevo n'est pas réglé.
    Les tests allument avec `window.DJINGO_MAILS = true`.
  - Mails : `mails/1-bienvenue.html` (le jour même, prochaine étape), `2-astuce-32.html` (2 jours après), `3-une-question.html`
    (7 jours après, « réponds à ce mail », signé « Vini (et Nathan) »), variables Brevo `{{ contact.PRENOM }}`,
    `{{ contact.NIVEAU }}`, `{{ unsubscribe }}` ; image `img/vini-mail.png` (le SVG ne s'affiche pas dans Gmail). `mails/` est
    dans `.vercelignore`. Le rappel de série est pour plus tard (il faudrait dire chaque jour à Brevo qui a joué).
  - Aussi : `confidentialite.html` (section « Les mails de Vini », Brevo nommé), note de la fenêtre de création, étapes
    Umami `compte-propose` et `mails-question` (+ événements `compte-propose-clic`, `mails-oui`, `mails-non`).
  - Tests : `tests/mails.spec.js` (29, dont 9 sur la fonction, côté Node, avec une clé RSA fabriquée) ; le faux Firebase est
    sorti de `compte.spec.js` dans `tests/faux-firebase.js` (avec `currentUser` : `getIdToken`, `emailVerified`,
    `sendEmailVerification`, `reload` ; `lienClique(page, mail)` = le joueur a cliqué le lien de confirmation). Captures : `captures/lot54/`
    du dossier principal (hors Git, `node captures/lot54/captures.js`).
- **Lot 55 « XDJ-RR » (1er nov. 2026)** : branche `claude/serene-hypatia-9rdmpy` (session cloud), **publiée le 2 nov. 2026** (commit `51532c2`). Retour d'un joueur
  (message transmis par l'utilisateur) : avec une Pioneer XDJ-RR, le mapping est « inversé » : tourner le LOW ne fait rien,
  tourner les aigus (HI) fait bouger le LOW de l'écran, « et c'est le seul qui fonctionne », réglage pas à pas compris.
  - **Cause** : l'XDJ-RR n'avait pas de fiche (`tableEtat` = `nouvelle`, réglage pas à pas obligatoire), et elle n'a pas du
    tout le plan de la FLX4 : toute sa table de mixage est sur le **canal 5** (`0xB4`). Le réglage pas à pas reconnaissait un
    potard dès 3 valeurs différentes, même voisines : un potard usé qui tremble tout seul (61, 62, 63) était pris pour la
    commande demandée, et toutes les suivantes se décalaient (reproduit par un test : le LOW qui tremble devenait le
    fader A). C'est l'explication la plus probable de ce qu'a vu le joueur ; on n'a pas ses messages MIDI pour le prouver.
  - **Fiche `xdjrr`** (`js/tables.js`, motif `/XDJ-?RR/i`) : canal 5 : HI / MID / LOW / COLOR de A = 2, 3, 4, 5 ; de B = 7, 8, 9,
    10 ; crossfader 11 ; faders 17 et 18 ; PLAY = note 0 et CUE = note 1 sur les canaux 1 (A) et 2 (B). **Mixxx n'a pas cette
    table** : numéros relevés dans deux projets libres indépendants qui concordent, Diyokee (`controllers/Pioneer DJ XDJ-RR.json`,
    profil appris sur une vraie XDJ-RR ; ses `EventType` sont ceux de BASS : 10 = CC 0, 12 = CC 7, 13 = CC 10, 14 = CC 11,
    20 = CC 5, 64 = autre CC) et Silverdaw (`backend/resources/midi-mappings/pioneer-xdj-modern.json`), plus la correspondance
    de rekordbox (projet DJ-MIDI-Studio) pour PLAY et CUE. **Pas repris, une seule source** : TRIM, tempo (CC 0 des canaux 1
    et 2 d'après Diyokee), CUE casque (CC 70 et 71 du canal 5, des boutons en messages de potard), bouton de l'effet (CC 64) :
    à l'écran, ou à apprendre dans « Ma table ». Molettes et pads : seulement sur la FLX4 (`flx4Plus`), comme les autres
    fiches. Silverdaw donne le même plan pour XDJ-RX2, XDJ-RX3, XDJ-XZ et OMNIS-DUO : une seule source, pas de fiche.
  - **Table réglée à la main avant sa fiche** (le cas du joueur : `coach-table` = `{ nom: 'XDJ-RR' }` sans `modele`) :
    `ficheNouvelle()` (midi.js). Son réglage reste et pilote toujours (pas de remplacement sans demander, règle du lot 38),
    mais le bandeau dit « DJingood connaît maintenant les réglages de la Pioneer XDJ-RR. On les prend à la place de ceux que tu
    as réglés à la main ? » (« Prendre ses réglages » → `modeleReprend`), et le bouton du bas de « Ma table » propose la fiche.
    « Plus tard » ne cache le bandeau que jusqu'au rechargement.
  - **Réglage pas à pas** (`js/reglage.js`) : un potard ou un fader doit avoir envoyé 3 valeurs différentes **éloignées d'au
    moins `REG_ECART` = 12 crans** (sur 127). Pas fait : la même règle pour « Vérifier ma table » (relevés « capture ») et pour
    « Apprendre » dans « Ma table » (premier message reçu).
  - Textes : `presentation.html` (« Et si j'ai une autre table ? ») et `README.md` nomment l'XDJ-RR.
  - Tests : `tests/tables.spec.js` (« Pioneer XDJ-RR », 4 tests, noms de port) ; `tests/autre-table.spec.js` (« un potard qui
    tremble tout seul… », et le LOW du test du réglage tourné pour de bon, de 40 à 80). Les 4 nouveaux tests de comportement
    échouent sur l'ancien code (vérifié).
  - **Gardien : feu orange, aucun blocage** (646 tests verts sur la suite complète, puis 158 relancés par lui). Corrigé
    ensuite, avec son test : avec une autre table connue branchée avant l'XDJ-RR (une DDJ-400), « Prendre ses réglages »
    prenait la fiche de la DDJ-400 alors que le bandeau annonçait l'XDJ-RR (`modeleReprend` prend maintenant `tableCfg.nom`
    quand `ficheNouvelle()` ; `brancher(nom, id)` de `tests/outils.js` branche une seconde table). Signalé, laissé : un ancien
    joueur qui avait réglé à la main, avant le lot 38, une table qui a maintenant sa fiche (une DDJ-400) verra aussi le
    bandeau à chaque chargement, tant qu'il ne prend pas la fiche ou ne refait pas « Régler ma table » ; « Ma table » ne parle
    de la fiche que dans son bouton du bas ; sans bouton d'effet dans la fiche, « Vérifier ma table » l'apprend au passage
    (risque connu du lot 33).
  - **Second retour du joueur (Léo, 1er nov. 2026 au soir, capture Instagram envoyée par l'utilisateur le 2 nov.)** : « y'a
    marqué xdj rr mais y'a aucun bouton qui est au bon endroit encore ; quand je veux les mapper manuellement presque tous
    sont même pas reconnus par le site, et c'est encore tout décalé ». **Il essayait la version en ligne, sans le lot 55**
    (`origin/main` était encore au lot 54). « Pas reconnus » s'explique : après un réglage décalé, presque chaque commande
    de sa table est déjà prise par une autre, et « Apprendre » dans « Ma table » refusait sans rien dire. Ajouté au lot :
    `tableDejaPris` (table.js) dit « Ça, c'est déjà le réglage de « … » » et propose de refaire « Régler ma table » ; et
    **« Copier le relevé »** à la fin de « Régler ma table » (`reg.releve`, `regNote`, `regReleveTxt`, `regCopier`, bouton
    `#regCopie`, repli `#regOut`) : pour chaque étape, ce que la table a envoyé (type, canal, numéro, nombre de messages,
    valeurs). Si la fiche ne suffit pas, le joueur fait le réglage jusqu'au bout et colle ce relevé dans un message : on
    voit enfin ses vrais numéros. Tests dans `tests/table.spec.js` et `tests/autre-table.spec.js`.
  - **Jamais essayée en vrai** (`teste` = false). À demander au joueur : recharger, accepter le bandeau, « Vérifier ma table ».
    Jamais essayé non plus : le son du site quand il sort par l'XDJ-RR elle-même (sa table de mixage agit peut-être aussi sur
    ce son, comme pour l'XDJ-AZ du lot 45), et le mode dans lequel elle doit être pour envoyer ses messages à l'ordinateur.
- **Lot 56 « Tutos » (7 nov. 2026)** : branche `lot-56-tutos`, non publiée. Première partie de « DJingood Pro » (voir
  « Pour reprendre »). Un nouvel onglet **« Tutos »** (5e, après Passer au vrai, `#tutos`, vue `vTutos`, lien `#tabTutos`),
  **caché tant que `TUTOS_PRET` est faux** (en haut de `js/tutos.js`) : `#tutos` mène alors à l'accueil. Pour les essayer :
  `?tutos=1` dans l'adresse (retenu pour l'onglet du navigateur, `sessionStorage` `djingood-tutos`) ; les tests posent
  `window.DJINGOOD_TUTOS`. `js/tutos.js` (chargé après `comprendre`, préfixe `tu`) :
  - **Catalogue** (`#tuCatalogue`, `renderTutos`) : Vini (`viniDit('tutos', …)`) conseille le prochain tuto, une famille
    « Les boucles » (`TU_FAMILLES`), 4 cartes (`.tu-carte`, étiquette Gratuit / Pro / Vu). Pas encore de paiement : tout se
    joue (lot 58). Tutos vus jusqu'au bout dans `coach-tutos` (`{ vus }` ; l'ancien `vol` n'est plus écrit depuis le lot 60 ; suit le compte, hors de `cptPoids`).
  - **Lecteur** (`#tuLecteur`, `tuOuvre`, `tuFerme`) : la maquette `captures/maquette-tutos` portée dans le site. Plans
    (`plans` d'un tuto : `ch`, `dit`, `seg` [de, à, version], `etape`, `badge`, `focus`, `note`, `cibles`, `pose`,
    `revele`, `fin`), 5 chapitres (`TU_CHAPITRES` : Écoute · Quand l'utiliser · Pas à pas · Les erreurs · À retenir),
    Vini parle (lettre par lettre, `viniParle`) puis se tait pendant la musique (il danse, main sur le casque), lecteur en
    bas (précédent, pause, suivant, chapitres, « Réécouter »), Espace / flèches. La clé de voûte est une **horloge à soi**
    (`tu.horloge`, arrêtée par la pause) et `ac.suspend()` pour la musique. Changer d'onglet ou cacher l'onglet du navigateur
    arrête ou met en pause (`setView` appelle `tuFerme`).
  - **Ce que jouent les platines** : chaque version d'un tuto = deux scripts de platine (`tuA`, `tuB` : morceau, départ,
    fin du morceau, événements IN / OUT / EXIT / ½X en temps de A, fader `niv`, `casque`). `tuJoue(script, xa, xb)` en tire
    les morceaux de son (un nouveau départ à chaque saut de boucle, fondus de 3 ms) et l'état à un instant ; la même chose
    sert au son (`tuSonJoue`, sortie `master` du site), à la piste (`tuVoie` : coupée aux parties du morceau, aux boucles,
    au fader ; pointillés = au casque) et à la table dessinée (`tuTableSvg`, `tuMajTable` ; commandes repérées par `data-c`,
    celles que le tuto n'utilise pas sont éteintes). Une platine « au casque » s'entend tout bas (`TU_CASQUE` = 0,26).
    **Piège corrigé dans la maquette** : un EXIT pile à la fin d'un tour ne doit pas renvoyer au début de la boucle.
  - Les 4 tutos (`TUTOS`), d'abord sur « Dj » (A) et « Like An Animal » (B), **remplacés le 7 nov. par 4 morceaux Pixabay**
    (voir plus bas) : **La boucle qui
    attend** (B boucle 32 temps sur son intro, EXIT quand A finit ; erreurs : IN 2 temps trop tard, OUT un quart de temps
    trop tard sans Quantize), **La boucle qui prolonge l'outro** (A boucle ses 16 derniers temps sous l'intro de B ; on
    écoute d'abord sans boucle ; erreur : EXIT trop tôt), **La montée en boucle** (8, 4, 2, 1, ½ avec ½X, deux tours à
    chaque fois, le drop pile au bout d'une phrase ; erreur : trop vite), **La boucle de secours** (B parti 8 temps en
    retard, A répète sa dernière mesure deux fois ; erreur : la boucle déborde dans le silence).
  - Tests : `tests/tutos.spec.js` (18 aujourd'hui ; au départ 15 : onglet caché, `?tutos=1`, catalogue, ce que jouent les platines pour chaque
    version, plans complets, lecteur, pause, pas à pas, erreurs, à retenir, changer d'onglet, les quatre jusqu'au bout,
    le lecteur tient sur un écran de 1366 × 768). `tests/site.spec.js` : ordre des fichiers.
  - **Jamais écouté par un humain** : les sons sont vérifiés par le calcul (morceaux joués, temps des sauts) et la mesure
    du drop de B. À faire écouter à l'utilisateur. « Essaie-la sur ta table » n'existe pas encore (les boutons IN, OUT,
    EXIT et ½X de la FLX4 ne sont pas branchés dans le site).
  - **Écouté par l'utilisateur le 7 nov. : « ça sonne horriblement mal »**, puis : « il y a un vrai son et un son IA avec
    des bruits ; il faudrait que je trouve plus de vrais sons libres de droit, ça améliorerait nettement la qualité du
    site ». Mesuré avant sa précision : pas de saturation (extraits à −6 dB crête, sortie sous −2 dB), limiteur peu sollicité.
    Le problème est donc la musique elle-même (un des deux extraits Play House, CC0, sonne « IA » pour lui) : **les tutos
    ne partent pas en ligne avec ces morceaux**. Ajouté à sa demande : **volume du lecteur** (glissière `#tuVolume` et
    haut-parleur `#tuMuet`, `vol` dans `coach-tutos`, au carré) et **le haut-parleur de l'en-tête coupe aussi les tutos**
    (`sonsOn` ; remonter le volume du lecteur le rallume). 16 tests dans `tests/tutos.spec.js`.
  - **Décision de l'utilisateur (7 nov.) : « le A est nul, je veux plus de ce genre de musique/sons sur mon site »** (A =
    « Dj » de Play House, `dj-a` / `dj-b`, qui sert aussi à « Vraie musique » et à des vidéos de `marketing/`). Il a
    demandé de lancer la recherche de vrais morceaux : agent `chercheur-morceaux` lancé (house, deep house, tech house,
    afro house, 120 à 128 BPM, CC0 ou CC BY, pas NC ni ND, pas d'IA, structure pratique pour un DJ). Suite prévue : il
    écoute la liste et choisit, puis on remplace les extraits (tutos d'abord, puis « Vraie musique »).
    **Résultat (7 nov.) : `marketing/morceaux-libres.md`** (hors Git, dossier principal). Pas d'afro house libre ;
    le meilleur, ce sont les netlabels d'Internet Archive de 2009 à 2018 (Mehta chez Yarn Audio en CC BY 4.0, Sick Monkey
    Records en CC0, Tranzmitter en CC BY 4.0) ; tempo jamais écrit, à mesurer. Liste envoyée à l'utilisateur, en attente
    de son choix à l'oreille.
  - **L'utilisateur a choisi lui-même 8 morceaux sur Pixabay** (copiés dans `audio-essai/pixabay/`, hors Git ; mesures
    dans `marketing/morceaux-libres.md`) et accepté la licence Pixabay avec ses précautions (« oui et oui », 7 nov.) :
    usage commercial sans crédit, mais pas de redistribution telle quelle ; ici, extraits coupés et au tempo changé, et
    **il doit faire une capture datée de la page de chaque morceau** (et si possible écrire aux artistes). Deux paires de
    tonalités compatibles : tutos 1 et 2 sur « Deep House » (alexrockbeat, 128 BPM, fa majeur) et « Deep House
    Instrumental » (arnaud136, 125, ré mineur, 64 temps d'intro sans basse) ; tutos 3 et 4 sur « Luxury Life » (122) et
    « Fashion Diva House » (120, 32 temps d'intro : B part 32 temps plus tard), kulakovka, la mineur.
    **`tests/tutos-morceaux.js`** fabrique `musique/tuto-deep-a.mp3`, `tuto-instru-b.mp3`, `tuto-luxury-a.mp3`,
    `tuto-diva-b.mp3` : 124 BPM **sans changer la hauteur** (ffmpeg, filtre `rubberband` ; le vieux `asetrate` de « Vraie
    musique » change la hauteur et deux morceaux de même tonalité sonneraient faux), retard du filtre mesuré sur des clics
    (moins de 2 ms), volume commun (−18,7 dB efficaces) plafonné à −2 dB en crête. **Calage** : la mesure temps par temps
    de la grosse caisse est trop bruitée sur ces morceaux chargés (basses, charleys, petits coups avant le temps) ; on
    empile les graves de tous les temps et on cale le pic (convention : 12 ms après le temps). Trois extraits à 0,3 ms
    près ; « Fashion Diva » moins net (± 35 ms), sans conséquence (pas de grosse caisse dans son intro, A coupé à son drop).
    Crédit affiché sous le titre du tuto (`TU_MUSIQUE`, `#tuMusique`). 18 tests. **À faire écouter à l'utilisateur.**
    **Correction de l'utilisateur (7 nov.) : « le drop du son deep house arnaud est à 1:32 »** (mesure 48 à 125 BPM ; la
    première entrée des basses, à 0:31, n'est pas le drop). L'extrait de B part donc du break (mesure 32) : 64 temps sans
    basse (break puis montée), puis le vrai drop ; partie « montée de B », textes de Vini ajustés (« juste avant son drop »).
    Leçon : **le drop d'un morceau ne se déduit pas de l'arrivée des basses** ; demander à l'utilisateur où il l'entend.
    Confirmé par l'utilisateur : le drop de « Fashion Diva House » est bien à 0:16 (là où l'extrait le met).
  - **Écouté par l'utilisateur le 8 nov. 2026 sur la nouvelle musique : « ça sonne bien », « tu peux la mettre en ligne ».**
  - **Gardien (8 nov.) : feu rouge**, 665 tests réussis sur 666 (suite complète : 20,8 min). L'échec : `tests/vrais.spec.js`
    (« aucun fichier en trop ») refusait les 4 extraits des tutos dans `musique/` ; il compte maintenant aussi `TU_PARTIES`
    (commit `42168af`). Second point bloquant : les 4 MP3, accordés par l'utilisateur après son écoute. Onglet bien invisible
    sans `?tutos=1` (vérifié par le gardien dans un navigateur), aucun MP3 des tutos chargé pour un joueur, 10 valeurs abîmées
    de `coach-tutos` sans blocage. Remarques laissées : la classe `tu-lb` sert à la lettre « B » du dessin et aux boutons du
    lecteur (main au survol du B) ; `vus` peut garder des doublons ; n'importe qui peut taper `?tutos=1` (comme `?tout=1`).
    **Les extraits sont téléchargeables sur djingood.fr/musique/ même onglet caché**, et l'ancienne version de
    `tuto-instru-b.mp3` (commit `1fe7d94`) est dans l'historique GitHub.
  - **PUBLIÉ le 8 nov. 2026, onglet caché** (`TUTOS_PRET = false`, avance rapide de `main` jusqu'à `lot-56-tutos`). Pour voir
    les tutos sur le vrai site : https://djingood.fr/?tutos=1#tutos. **Captures datées des pages Pixabay (8 nov.)** : 3 sur 4,
    rangées dans `marketing/licences/` (dossier principal, hors Git). Celle de « Luxury Life » est la **mauvaise page**
    (n° 620531, 2:44) : notre fichier est le n° 618587 (2:25) ; à refaire.
  - Suite : le remplacement de Play House est devenu le lot 57 (entrée suivante) ; les familles de tutos Les effets et Le
    volume et les basses deviennent le **lot 58**, le mode Pro (paiement) le **lot 59**. Montrer l'onglet
    (`TUTOS_PRET = true`) seulement avec l'accord de l'utilisateur.
  - **Défaut connu, laissé (8 nov.)** : `tuto-diva-b.mp3` (tutos 3 et 4) part environ 90 ms trop tôt par rapport à sa grille
    (même cause que celle corrigée au lot 57 : grosse caisse longue). Sans conséquence entendue : l'intro de « Fashion Diva »
    n'a pas de grosse caisse et A est coupé à son drop ; l'utilisateur a trouvé que les tutos « sonnent bien ».
    `node tests/musique-pixabay.js tuto-diva` le refait avec la bonne mesure (à réécouter ensuite, et à republier).
- **Lot 57 « Nouvelle musique » (8 nov. 2026)** : branche `lot-57-musique` (partie d'`origin/main` après le lot 56), dans la
  copie `Documents\coach-dj-lot56` (commit `9bb7361`), **non publiée**. Demande de l'utilisateur : « la priorité c'est qu'on
  retire le son DJ » (« Dj » de Play House, qu'il trouve « nul, son IA »), et exploiter tous les morceaux Pixabay qu'il a
  téléchargés. « Dj » servait à **trois endroits**, tous remplacés :
  - **Niveaux, « Vraie musique »** (`js/vrais.js`, chapitres 1 et 4) : deux mélanges dans des tonalités qui vont ensemble.
    Mélange 1 : A « Deep House » (alexrockbeat, fa majeur) · B0 « Ambient House » (Kulakovka, fa majeur, 64 temps de nappes
    puis le drop à 0:32) · B1 « Deep House Instrumental » (arnaud136, ré mineur, son drop de 1:32 joué deux fois). Mélange 2 :
    A « Luxury Life » (Kulakovka, la mineur) · B0 `tuto-instru-b` (le même fichier que les tutos : break puis drop de 1:32)
    · B1 « Fashion Diva House » (Kulakovka, la mineur, depuis son drop). Mélange 3 (ajouté le soir même, commit `6933d69`) :
    A « Filter House » (Aurec, la mineur, 123,14 BPM) · B0 « House - July » (Easy_Eva, la mineur, 127,06 BPM, la version de
    65 s : intro de 64 temps, drop, puis le drop rejoué) · B1 « Fashion Diva House ». `VARIANTS` vaut 4 : le mélange 1 sort
    deux fois plus souvent que les autres. Étiquette : « « Deep House » puis « Ambient House » · Pixabay ». Extraits
    `musique/niv-*.mp3` (7 × 1,05 Mo) ; les 5 extraits Play House (`dj-a`, `dj-b`, `animal-a`,
    `animal-b`, `power-b`) et `tests/vrais-morceaux.js` sont supprimés.
  - **Premiers pas** (`js/premiers.js`, `PP_MUSIQUE`) : la musique derrière les questions de Vini devient `niv-deep-a`.
  - **Sons d'exemple du guide** (`guide/sons/`, `tests/sons-guide.js`) : phrase et calage sur l'intro de « Deep House
    Instrumental » (la seule intro avec une grosse caisse nette sans basse ; basse au temps 64, vérifiée dans le son
    « phrase » : pile au temps 32), deux basses et swap sur `niv-deep-a` + `niv-instru-b1`. Crédit des deux pages de guide,
    `presentation.html` (question « Avec quelle musique ? ») et `README.md` à jour.
  - « House - July » et « Filter House » sont marqués « AI generated » sur leur page Pixabay. Je les avais d'abord écartés ;
    **l'utilisateur l'a refusé** : « je m'en fiche que ce soit de l'IA, c'est juste que tu me fais des sons beaucoup trop
    simples et moches ; si d'autres me plaisent en IA, c'est pas très grave ». Ce qu'il refuse, c'est le son pauvre (celui
    que fabrique le site, « Dj »), pas l'IA. « Filter House » a aussi « Content ID Registered » : **ne pas le mettre dans
    une vidéo TikTok** (elle pourrait être bloquée), sans souci sur le site. Écartés pour des raisons techniques : « House
    Music » (Aurec, 100 BPM, trop lent) et « House » (PrettyJohn1, tonalité pas mesurable sûrement) ; à reprendre s'il les veut.
  - **Un seul programme** fabrique toute la musique : `tests/musique-pixabay.js` (ancien `tests/tutos-morceaux.js`, renommé ;
    `node tests/musique-pixabay.js niv-` ne refait que les niveaux, `guide-` l'intro du guide, rangée dans
    `audio-essai/extraits/`, jamais publiée). Un extrait peut être fait de plusieurs morceaux de grille raccordés au début
    d'une phrase (pour sauter un break). **Calage refait** : le pic de l'énergie des graves ne suffit pas, « Fashion Diva » et
    « Ambient House » ont une grosse caisse longue (plus de 100 ms) et partaient 90 et 45 ms trop tôt ; on cale maintenant le
    **début** du coup (`debutCoup` : on recule depuis le pic jusqu'à plancher + 25 % ; convention `DEBUT` = −8 ms, mesurée
    sur « Deep House »). Les 5 extraits des niveaux tombent entre −9 et −1 ms. Deux pièges vus en mesurant : la dernière
    partie de « Deep House Instrumental » et son intro ont une grosse caisse qui commence 20 à 24 ms avant celle du drop
    (d'où le drop joué deux fois pour B1, et un calage à part pour l'intro, `instruIntro`). Mesures par phrase et repères
    des basses en tête du programme.
  - Tests : `tests/vrais.spec.js` (titres, B1 différent de B0 dans chaque mélange, fichiers du dossier `musique/` sans
    doublon avec les tutos), `tests/premiers-anime.spec.js` (nom du fichier). 69 tests verts sur les fichiers touchés
    (vrais, premiers-anime, tutos, guide). Suite complète et gardien : pas encore.
  - Aperçus fabriqués pour l'utilisateur (hors Git) : `Documents\coach-dj-lot56\audio-essai\apercus\` (une transition et un
    swap par mélange, la musique des Premiers pas), par un script de la session (pas dans le dépôt). **Écoutés par
    l'utilisateur le 8 nov. (mélanges 1 et 2) : « j'aime beaucoup, toutes les paires sont très bien ».** Le mélange 3
    (aperçus 6 et 7) n'est pas encore écouté.
  - Captures datées (`marketing/licences/`, dossier principal) : les 7 morceaux utilisés sauf « House - July », dont il a
    capturé la page n° 605765 (2:35) alors que notre fichier est la version de 65 s, n° 605767. « Luxury Life » refaite au
    bon numéro (618587).
  - **Gardien (8 nov.) : feu orange, aucun blocage**, 666 tests verts (20,9 min) ; 18 parties jouées par un robot sur les
    3 mélanges (chapitres 1 et 4), toutes à 3 étoiles ; un fichier qui manque ne fait passer que ce morceau à la house du
    site. Remarques : le mélange 3 n'avait pas été écouté par l'utilisateur (il a dit « go » quand même) ; « Filter House »
    (Content ID) est le A du mélange 3 : **pour filmer le jeu, forcer la house ou les mélanges 1 et 2** ; le README disait
    que tous les morceaux servent aux tutos (corrigé : quatre) ; l'agent `chercheur-morceaux` ne cherche que du CC0 / CC BY
    (il écarterait Pixabay ; pas modifié). Les sons du guide n'ont été écoutés par personne.
  - **PUBLIÉ le 8 nov. 2026** (commit `74602b7`, avance rapide de `main`). **À faire par l'utilisateur** : écouter le
    mélange 3 (aperçus 6 et 7) et les sons du guide (pages « Caler sans sync » et « Première transition ») ; capture de la
    page de « House - July » 65 s (n° 605767) ; point 19 de la checklist FLX4 (la vraie musique au casque de la table).
    Suite : lot 58 (tutos Le volume et les basses, Les effets), lot 59 (Pro, paiement).
    Plus tard : remplacer Play House dans les vidéos de `marketing/` et les maquettes de `captures/`.
- **Lot 58 « Tutos : le volume et les effets » (8 nov. 2026)** : branche `lot-58-tutos-effets` (partie de `lot-57-musique`),
  copie à part `Documents\coach-dj-lot58` (git worktree, `node_modules` relié par jonction ; tests : `DJ_PORT=8772 npx playwright
  test`), **non publiée**, onglet toujours caché (`TUTOS_PRET = false`). Lancé sur « go enchaîne » de l'utilisateur, d'après le
  plan accepté le 7 nov. (deux familles de plus : Les effets ; Le volume et les basses).
  - **Moteur des tutos agrandi** (`js/tutos.js`) : une platine peut maintenant avoir `eq` ({ low, mid, hi } : [temps, valeur]…,
    1 = normal, 0 = coupé à -26 dB), `filtre` ([temps, valeur]…, 0 neutre, vers 1 passe-haut jusqu'à 8 kHz, vers -1 passe-bas
    jusqu'à 100 Hz), `fx` ([de, à, 'echo' | 'reverb']… : effet allumé de… à) et `marques` ([temps, texte]… : les gestes écrits
    sur la piste, comme IN et OUT). Son (`tuSonJoue`) : par platine fader → LOW (lowshelf 200 Hz) → MID (peaking 1 kHz) → HI
    (highshelf 3,2 kHz) → passe-haut → passe-bas → sortie, et envois après le fader vers l'écho (3/4 de temps, réinjecté à 58 %,
    comme les niveaux) et la réverbe (convolution, une salle de 3,2 s fabriquée par le site, `tuReverbe`). **Comme sur la
    table, éteindre l'effet coupe sa queue** (le BEAT FX) : c'est une erreur montrée dans « La sortie dans la réverbe ». Un
    graphe neuf à chaque passage (`tu.noeuds`, déconnectés par `tuSonStop`) : les queues d'avant s'arrêtent net. Une commande
    qui ne bouge pas pendant le passage ne reçoit qu'une valeur.
  - **Table dessinée refaite** (`viewBox` 960 × 320) : table de mixage plus large (328 au lieu de 248) ; HI, MID, LOW et
    FILTRE sur chaque voie (aiguilles qui tournent, `tuAiguille` ; le potard coupé ou filtré prend la couleur de sa platine,
    classes `coupe-a` / `coupe-b`), le BEAT FX (ÉCHO, RÉVERBE) à droite, comme sur la FLX4. Le curseur TEMPO des platines,
    jamais utilisé dans un tuto, n'est plus dessiné (sur la première version, les potards faisaient quelques pixels : vu sur
    capture). Deux repères proches sur la piste : « proche » dépend maintenant de la largeur de la piste (8,5 %). Les lettres A et B de la table de mixage ont la classe
    `tu-let-a` / `tu-let-b` (remarque du gardien du lot 56 : `tu-lb` servait aussi aux boutons du lecteur).
  - **Piste** : un morceau aux basses coupées est plus pâle et dit « · sans basses » (`maigre`), filtré il a un trait en
    pointillé en haut et dit « · filtré » ; après un effet, la queue (« écho… », « réverbe… ») est dessinée de la coupure du
    fader jusqu'à l'extinction de l'effet.
  - **7 nouveaux tutos** (même format que les boucles : Écoute · Quand l'utiliser · Pas à pas · Les erreurs · À retenir).
    *Le volume et les basses* (« Deep House » puis « Deep House Instrumental ») : **Le fondu au fader** (gratuit ; erreurs : B
    monté d'un coup, A baissé trop tôt), **Le swap des basses** (oubli du swap ; LOW de A coupé 2 temps trop tard), **Le mix aux
    3 bandes** (HI à 96, MID à 104, LOW à 112 ; erreur : B ouvert en entier d'un coup), **La coupure sèche** (A coupé 2 temps
    trop tôt : trou ; 2 temps trop tard : A mord sur le drop). *Les effets* (« Luxury Life » puis « House - July », l'extrait
    des niveaux `niv-july-b`, ajouté à `TU_PARTIES`) : **L'écho out** (gratuit ; écho sur la dernière mesure, laissé allumé
    après la coupure ; erreurs : sans écho, écho 4 mesures trop tôt), **La sortie dans la réverbe** (2 dernières mesures ;
    erreurs : réverbe éteinte avec le fader, 4 mesures trop tôt), **Le filtre qui ouvre** (B filtré qui s'ouvre sur toute la
    dernière phrase, A qui se referme ; erreur : B ouvert d'un coup).
  - **Catalogue dans l'ordre où on apprend** (`TU_FAMILLES`, `tuDansLOrdre`) : Le volume et les basses, Les effets, Les
    boucles ; le premier tuto de chaque famille est gratuit ; Vini conseille le premier tuto pas encore vu (« Le fondu au
    fader » pour un nouveau venu). Ordre choisi par moi : à confirmer avec l'utilisateur.
  - Tests (`tests/tutos.spec.js`) : catalogue à 11 cartes, les onze tutos jusqu'au bout, « jamais deux basses ensemble » à
    partir du drop de B dans chaque bonne version (et bien deux basses dans les versions ratées du swap et des 3 bandes),
    commandes allumées, table et piste qui suivent, son branché pour chaque nouveau tuto.
  - Captures : `captures/lot58/` (dossier principal, hors Git), par un script de la session.
  - **Gardien (8 nov.) : feu orange, aucun blocage**, 670 tests verts (20,6 min). Corrigé avant la mise en ligne : « Tuto
    suivant » affichait l'ordre du catalogue mais le clic suivait l'ancien ordre (fin du « Filtre qui ouvre » : bouton sans
    effet ; test ajouté) ; textes de Vini recalés sur le son (écho 3 mesures trop tôt et non 4 ; fondu : B monte en 24 temps,
    pas sur une phrase entière ; filtre ouvert « sans attendre la fin de la phrase ») ; coupure sèche : B n'est plus au
    casque pendant la dernière phrase (le trou d'une coupure trop tôt était adouci) ; écho out et réverbe : une étape « Lance
    B au casque » qu'on voit et qu'on entend (piste élargie) ; la réverbe n'est fabriquée que si la version s'en sert ;
    README (cinq morceaux servent aux tutos). **Laissé, à écouter ou à faire plus tard** : l'intro de « House - July » a des
    coups environ 22 ms avant la grille, sous la fin de « Luxury Life » (temps 96 à 128 des tutos d'effets, et sous
    « Filter House » au mélange 3 des niveaux) ; `tuto-diva-b.mp3` (tutos 3 et 4 des boucles) toujours 90 ms trop tôt ; sur
    téléphone, la barre du lecteur dépasse de 21 px sur « L'écho out » et la table dessinée est minuscule (noms des potards
    illisibles) ; le libellé « · filtré » est coupé sur « House - July ».
  - **Jamais écouté par un humain**, ni vu par l'utilisateur. À lui faire regarder et écouter avant toute publication. Pour
    essayer : dans la copie, `DJ_PORT=8772 node tests/serveur.js`, puis http://localhost:8772/index.html?tutos=1#tutos.
- **Lot 59 « DJingood Pro » (9 nov. 2026)** : branche `lot-59-pro` (partie d'`origin/main` après le lot 58), copie à part
  `Documents\coach-dj-lot59` (git worktree, `node_modules` relié par jonction ; tests : `DJ_PORT=8773 npx playwright test`),
  **non publiée**, **éteint** (`PRO_PRET = false` en haut de `js/pro.js`). Maquette validée par étapes (`captures/maquette-pro/`,
  hors Git, v1 à v5 ; la v5 sert de modèle : voir la mémoire « visuel et pro, sans tics IA ») ; l'utilisateur a dit « reprend »
  après la v5. Décisions : rien de ce qui existe ne passe en Pro ; Pro = les tutos sauf le premier de chaque famille ;
  4,99 €/mois ou 49,99 €/an ; pas d'essai gratuit.
  - **C'est Stripe qui dit qui est Pro**, sans base de données : `api/pro.js` (fonction Vercel, aucune dépendance, même
    vérification du jeton Firebase que `api/mails.js`, qu'elle réutilise par `require`). Actions : `etat` (recherche des
    abonnements de Stripe par `metadata.uid`), `payer` (page de paiement Stripe Checkout : abonnement, `client_reference_id`
    et `metadata.uid` = le compte, case obligatoire des conditions avec la renonciation au délai de rétractation, retour sur
    `/?pro=merci&session={CHECKOUT_SESSION_ID}#tutos` ; 409 si déjà abonné), `session` (juste après le paiement : la
    recherche de Stripe met jusqu'à une minute à voir un nouvel abonnement), `gerer` (portail client de Stripe : changer de
    formule, de carte, factures, arrêter). Réglages Vercel : `STRIPE_CLE`, `STRIPE_PRIX_MOIS`, `STRIPE_PRIX_AN` (et `SITE_URL`
    facultatif) ; sans eux : 503.
  - **Le site** (`js/pro.js`, chargé après `compte`) : `proVerrou()` (PRO_PRET, `?pro=1` retenu pour l'onglet, ou
    `window.DJINGOOD_PRO` des tests), `proLibre(t)` (tuto gratuit, ou abonné, ou Pro éteint), `proEtat` gardé dans
    `coach-pro` (`{ uid, actif, formule, jusqua, annule }`, sur l'ordinateur seulement : ajouté à `CPT_LOCAL`), fenêtre plein
    écran `#pro` (`proOuvre`, `proFerme`, bascule Mensuel / Annuel, « Passer à Pro » : sans compte, la fenêtre du compte
    s'ouvre sur « Créer » et le paiement s'enchaîne une fois connecté, `proApres`), « Bienvenue dans Pro » (`#proMerci`,
    propose le tuto qu'on voulait voir, `djingood-pro-voulu`), bloc `#cptPro` dans « Mon compte » (« Découvrir Pro » ou
    « Gérer mon abonnement » avec la formule et la date). `js/tutos.js` : cadenas `.tu-cadenas` et classe `tu-ferme` sur
    les tutos fermés, bandeau `#proBandeau`, `tuOuvre` envoie un tuto fermé vers la fenêtre Pro. `js/compte.js` appelle
    `proCompte(u)` à chaque connexion et `proCompteRend()` dans `cptRend` (avec `typeof` : une session reprise tout de suite
    arrive avant le chargement de `pro.js`, qui la rattrape lui-même à la fin du fichier). Étape `pro` dans `STATS_ETAPES`,
    statistiques `pro-ouvert`, `pro-payer`.
  - Styles `.pro-…` à la fin de `styles.css`, teintes `--pro-…` dans `:root` (pas de halo dans le fond, pas de reflet
    animé, pas de texte en dégradé ; le dégradé violet → orange reste sur le bouton « Passer à Pro » et les vignettes).
  - Pages `cgv.html` (conditions de vente : prix, renouvellement et rappel avant l'échéance annuelle, accès immédiat et
    renonciation, arrêt en deux clics, médiation) et `mentions-legales.html` (éditeur, hébergeurs Vercel, Firebase, Stripe,
    musique Pixabay), **avec des passages entre crochets à compléter** (nom, SIRET, adresse, e-mail, médiateur, date),
    `noindex`, pas dans `sitemap.xml`, liées seulement depuis la fenêtre Pro. `confidentialite.html` pas encore mise à jour.
  - `STRIPE.md` : la marche à suivre de l'utilisateur (compte Stripe en mode test, produit et deux prix, portail client,
    conditions et e-mails de Stripe, réglages Vercel, essai avec la carte 4242, passage en vrai).
  - Tests : `tests/pro.spec.js` (13 : Pro éteint, cadenas et fenêtre, bascule, sans compte puis paiement, panne, « Mon
    compte », abonné, autre compte et `coach-pro` abîmé, retour de Stripe ; et la fonction `api/pro.js` sans réseau, avec un
    faux Stripe) ; `tests/site.spec.js` (ordre des fichiers). 167 tests verts sur les fichiers touchés (pro, tutos, compte,
    mails, stats, site). Suite complète le 9 nov. : 685 tests verts.
  - Captures : `captures/lot59/` (dossier principal, hors Git).
  - **Essayé avec le vrai Stripe en mode test le 9 nov. 2026** (robot et utilisateur, en local) : voir le paragraphe
    « Stripe branché en MODE TEST » en haut de ce fichier. À la charge de l'utilisateur : sa micro-entreprise (SIRET, URSSAF, TVA), les passages entre crochets, un médiateur de la consommation.
- Plan en 5 étapes : 1. Restructurer (3 onglets, supprimer le mode libre, page d'accueil) ·
  2. Remplir S'entraîner · 3. Remplir Passer au vrai · 4. Tester avec 3 à 5 débutants · 5. Lancer.
- **1. Restructurer : fait le 12 oct. 2026.** Accueil + 3 onglets dans `index.html`, lien « Mode libre »
  retiré, `coach.html` renvoie vers `index.html#vrai`.
- **2. Remplir S'entraîner : fait le 12 oct. 2026.** Défi du jour (série de jours), variations,
  à l'oreille, mini-set de 3 transitions.
- **3. Remplir Passer au vrai : fait le 12 oct. 2026.** Import du XML rekordbox (ou collection d'exemple),
  paires recommandées avec recherche, 6 missions à cocher par paire. Pas encore essayé avec un vrai
  export rekordbox de l'utilisateur : seulement avec `tests/rekordbox-exemple.xml`.
- **Prochaine étape : 4. Tester avec 3 à 5 débutants.** Sujet ouvert en parallèle : l'utilisateur trouve
  les morceaux générés trop pauvres ; piste conseillée = de vrais morceaux en fichiers audio.

## Fichiers
- `index.html` — la structure de la page seulement (~215 lignes). Elle charge `styles.css` puis les
  fichiers de `js/`. Aucune dépendance, aucune étape de construction.
- `styles.css` — toute l'apparence (thème sombre « Cabine »).
- `js/` — le code, découpé le 13 oct. 2026 (lot 2) sans changer une ligne. **Tous les fichiers partagent
  la même portée** (scripts classiques, pas des modules) et **l'ordre de chargement compte** :
  `erreurs` (bandeau d'erreur) → `langue` (français ou anglais, `tr()`, lots 53 et 80) → `anglais` (le dictionnaire anglais, chargé seulement en anglais) → `stats` (statistiques Umami, lot 46) → `pro-pret` (l’interrupteur de Pro, `PRO_PRET`, lot 68 ; aussi lu par `presentation.html`) → `morceaux` (outils communs `$`, `SR`, moteur de production, Workers) →
  `audio` → `platines` (position, tempo, molette, CUE, hot cues, boucles, casque) → `vrais` (vraie musique) → `sons` (sons du jeu) → `controles` → `commandes` (table complète à l'écran) → `combos` (chapitre 4) → `calage` (chapitre 5) → `hotcues` (chapitre 6, lot 41) → `set` (chapitre 7 « Le set », lot 44) → `niveaux` (niveaux, progression, partie, notation) → `piste` → `expert` (Mode Expert) → `tables` (fiches des tables reconnues) → `midi` →
  `placement` → `entrainement` → `rekordbox` → `guide` → `objectif` (objectif du jour) → `quiz` (quiz et badges) → `parcours` (accueil, les trois parcours) → `vini` (la mascotte) → `choix-table` (la fenêtre « Choisis ta table », lot 97) → `premiers` (Premiers pas) → `quetes` (quêtes du jour) → `comprendre` (leçons sans table, lot 48) → `tutos` (l'onglet « Tutos », lot 56) →
  `table` (page « Ma table ») → `reglage` (régler une autre table pas à pas) → `verif` (vérifier ma table pas à pas) → `avis` (avis des testeurs, rapport) → `mails` (les mails de Vini, lot 54) → `compte` (se connecter avec Google) → `entete` (le menu de l’en-tête : son, langue, « Mon avis », guide, lot 90) → `pro` (DJingood Pro, lot 59) →
  `vitrine` (la page d'accueil du test moitié / moitié, lot 83) → `demarrage` (démarrage et onglets).
  Conséquences : un nom déclaré dans un fichier existe dans tous les autres (chercher avant de nommer) ;
  le code exécuté au chargement d'un fichier ne peut appeler que ce qui est défini dans ce fichier ou
  dans un fichier chargé avant ; `function stop` remplace `window.stop` (sans effet connu).
  Étape suivante possible, non commencée : de vrais modules avec import/export.
- `confidentialite.html` — « Ce que DJingood garde sur toi » (lot 46), avec le bouton qui refuse les statistiques.
- `cgv.html`, `mentions-legales.html` — conditions de vente de DJingood Pro et mentions légales (lot 59, à compléter).
- `terms.html`, `privacy.html`, `legal-notice.html` — leurs traductions anglaises (lot 80 ; la version française fait foi,
  chaque page le dit) : à tenir à jour en même temps que `cgv.html`, `confidentialite.html` et `mentions-legales.html`.
  En anglais, les liens du site y mènent (`EN_PAGES` dans `js/langue.js`). `img/en/` : les captures anglaises de la page
  de présentation (`node tests/images-presentation.js en`, avec un serveur `--tests`).
- `api/pro.js`, `STRIPE.md` — l'abonnement DJingood Pro chez Stripe, et la marche à suivre pour le régler (lot 59).
- `guide/` — le guide du débutant (lot 51) : une page d'entrée et cinq pages de questions, pour Google et les IA.
- `STATISTIQUES.md` — marche à suivre de l'utilisateur pour Umami et pour lire les avis (lot 46), et pour PostHog (section 5, lot 77 ; le code est en haut de `js/stats.js`).
- `MAILS.md` — marche à suivre de l'utilisateur pour Brevo (mails de Vini, lot 54). `mails/` — les trois modèles à coller dans Brevo. `api/mails.js` — la fonction Vercel qui parle à Brevo (clé dans les réglages de Vercel, jamais dans le site).
- `robots.txt`, `sitemap.xml`, `favicon.ico`, `.vercelignore` — pour Google et pour ce que Vercel publie (lot 50).
- `coach.html` — ancien mode libre (bibliothèque rekordbox, coach de swap), retiré du site : la page renvoie
  vers `index.html#musique` (lot 72). Son code a servi de base à « Ma musique » ; `coach.html?ancien=1` l'affiche encore.
- `tests/` — scripts Playwright (Python) : `tdz.py`, `robust.py`, `clar.py`, `play.py`, `play2.py`, `user.py`.
- `tests/rekordbox-exemple.xml` — fausse collection rekordbox pour essayer l'import à la main.
- `musique/` — extraits de vrais morceaux (Pixabay depuis le lot 57, Play House avant) pour « Vraie musique » (`niv-*`) et les tutos (`tuto-*`), refaits par `node tests/musique-pixabay.js`.
- `README.md` — description publique.

## Architecture du code (repères ; « fin du script » = `js/demarrage.js`)
- **Onglets** : des blocs `.view` (`vHome`, `vLearn`, `vTrain`, `vReal`, `vTable`, `vProgres`), un seul visible. `setView(v)`
  (fin du script) suit l'adresse : `#accueil` (défaut), `#apprendre`, `#entrainer`, `#musique` (« Ma musique », lot 72, suivi de sa page : `#musique/morceau/…`, `#musique/paire/…/…`, `#musique/favoris`, `#musique/recents` ; l'ancien `#vrai` marche encore), et aussi `#table` (« Ma table ») et `#progres` (« Mes progrès »). Quitter
  Apprendre arrête la partie en cours ; le guide de premier lancement s'ouvre à la première entrée dans
  Apprendre, plus au chargement. Les tests ouvrent `index.html#apprendre`.
- **En-tête** (lot 90, `js/entete.js`) : le logo, les onglets, la pastille série / étoiles, l'état de la table et le compte ;
  le son (`#volPanneau`, sons.js), FR | EN (`#langBtn`), « Mon avis » (`#avisBtn`) et « Revoir le guide » (`#guideBtn`) sont dans
  le menu `#menuPanneau`, qu'ouvre le bouton du prénom une fois connecté (`cptMenu()`, compte.js), sinon « ⋯ » (`#menuBtn`).
  `menuRend()` (appelé par `cptEtat` et `renderSons`) choisit le bouton qui l'ouvre ; `menuOuvre(ouvert, revenir)`. Sur
  téléphone, les onglets sont une barre fixe en bas de l'écran (bloc « Lot 90 » de `styles.css`), cachée pendant une partie et
  dès qu'un élément `role="dialog"` est affiché : **une nouvelle fenêtre plein écran prend `role="dialog"` et l'attribut
  `hidden` quand elle est fermée**, sinon la barre des onglets se voit à travers elle (ou par-dessus, si son `z-index` est sous 25).
- **Parcours** (`js/parcours.js`) : `PARCOURS` (ordre des étapes de chaque parcours), `STAGES` (pour
  chaque étape : `done()` calculé depuis la progression existante, `cta()`, `go()`), `nextStage()`,
  `renderHome()`. Seul le choix est enregistré (`coach-parcours` : `debut`, `apprenti` ou `confirme` depuis le lot 37 ;
  l'ancien `deja` est relu comme `apprenti`) ; `coach-test` (ancien test de placement, `ok` ou `ko:N`) n'est plus écrit
  mais reste relu. Sans choix enregistré, un utilisateur qui a déjà une progression est rangé d'office dans un parcours,
  sans question : Apprenti DJ s'il avait réussi l'ancien test (`parcoursDevineApprenti`, dans niveaux.js), sinon Grand
  débutant. Dans les parcours `apprenti` et `confirme`, le guide et les fiches ne s'ouvrent pas tout seuls.
- **Quiz et badges** (`js/quiz.js`) : `QUIZ` (une question = identifiant, niveau `b0`-`b6` / `c0`-`c3` / `g`,
  question, 3 réponses dont la première est la bonne, explication ; ne jamais changer un identifiant),
  `quizBonus()` (question du niveau affiché), `quizFlash()` (5 questions sur les niveaux joués),
  `openQuiz` / `closeQuiz` (fenêtre `#quiz`), `quizOffer(st)` appelé par `finish`. `BADGES` (identifiant,
  nom, condition lue dans la progression), `badgeSync()` (enregistre et renvoie les nouveaux),
  `badgeNote(id)` (annonce), `renderBadges()` appelé par `renderProgres`. L'XP du quiz s'ajoute dans `renderHud`.
- **Ma table** (`js/table.js`) : `TKINDS` (nom et explication par type de commande), `TKEY` (commande du
  schéma → réglage MIDI, quand il existe), `usedIn(key)` (niveaux qui s'en servent, lus dans
  `BASE_LESSONS` / `CH3_LESSONS`), `tableSvg()` (le dessin), `renderTable()`. Quand cette page est
  affichée, `onMidi` passe la main à `tableMidi` : la table n'y pilote ni les niveaux ni l'écho, mais
  les positions (`phys`) restent retenues. L'apprentissage (`learnKey`) accepte maintenant aussi PLAY A
  et PLAY B (boutons), et il est annulé quand on quitte la page.
- **S'entraîner** : une séance `prac` (`startPrac(kind)` avec `defi`, `var`, `ear`, `set`) rejoue les niveaux
  du chapitre 1 déjà joués (`pracPool`, tous avec `?tout=1`) sur la scène des leçons : `vLearn` reçoit la
  classe `.prac` (chapitres et carte masqués) et le bandeau `#prBanner`. Style et variante imposés via
  `chooseSongs`. `finish` n'enregistre pas d'étoiles de leçon pendant une séance et appelle `pracStep` ;
  le bouton « suivant » passe par `pracNext` ; `quitPrac` remet le chapitre et le niveau d'avant.
  Le défi du jour est tiré de la date (`dailyPick`). « À l'oreille » ici = sans compte à rebours mais
  précision normale (le chapitre 2 garde la précision ×2).
- **Ma musique** (lot 72, ancien « Passer au vrai » ; fonctions `rb…` et `mm…` de `js/rekordbox.js`) : `rbParse` lit le XML
  rekordbox et ne garde que [titre, artiste, genre, bpm, tonalité Camelot, date d'ajout, lectures, playlists] (`rbClean`
  valide chaque morceau, 6000 au plus ; `rbPl` = noms des playlists). `rbCles` / `rbParCle` : la clé de chaque morceau.
  `mmCompat(a, b)` note une transition (`rbScore`) et donne l'ambiance, la difficulté et la technique ; `mmPartenaires(i)`
  trie ceux qui vont avec un morceau. `mmPdj()` : la paire du jour (un morceau tiré de la date et son meilleur partenaire,
  quelques ms). `mmMissions(a, b, technique)` écrit les 6 missions.
  `mmRoute(parties de l'adresse)` choisit la page (appelé par `setView`), `renderReal` dessine tout.
  Les titres viennent d'un fichier : dans `js/rekordbox.js`, tout le HTML est fabriqué par le gabarit `mmH`…`` qui échappe
  TOUTE valeur insérée (sauf un morceau déjà fabriqué par `mmH` ou un dessin marqué `mmBrut`) et n'entre que par `mmMet` ;
  ailleurs, toujours `textContent`. Ne jamais construire de HTML avec une chaîne ordinaire dans ce fichier.
- **Gestionnaire d'erreurs** en tête du script → bandeau `#errBanner`. Les rejets marqués `.silent` sont ignorés.
- **État** : `let stars` est déclaré AVANT `earStars`, `ch2Stars`, `chapter`, etc. Puis validation de
  `styleChoice` (house/techno/afro/random) et `chapter` (1/2/3). Déblocage : `ch2Unlocked` (≥14 étoiles
  au ch.1), `ch3Unlocked` (≥10 au ch.2).
- **Audio** (Web Audio) : LOW = lowshelf, MID = peaking, CFX = passe-haut/passe-bas (deck A), écho après
  le fader, limiteur final, sortie 4 canaux pour le casque de la FLX4.
- **MIDI** (Web MIDI) : `DEFAULT_MAP` (réglages d'origine de la FLX4, ne pas les changer), `cleanMap`
  (validation de `coach-midi-map`), `MIDI_CC` / `MIDI_NOTE` (potards et faders / boutons : pas de doublon
  dans un même groupe), `onMidi`, apprentissage (`learnKey`), `phys` (positions réelles, vidées au
  débranchement), vérification de la mise en place avant chaque niveau (`updateSetup`).
  PLAY A et MID B ont un réglage mais aucun code ne s'en sert. Autre table (lot 19) : `tableCfg` (clé `coach-table`),
  `tableEtat()` / `tableOn()`, `cleanMap(s, perso)`, boutons `cc`, `pressKey` ; la préparation pas à pas est dans `js/reglage.js`
  (`onMidi` lui passe la main tant que `reg.active`).
- **Morceaux** : `makeSong(style, role, seed, secs, o)` (synthèse procédurale, `STYLE_DEFS`, `VARIANTS = 4`),
  calculés dans des Web Workers (`workerPool`, `renderSong`). Cache `getSong(sty, vr, part)` + `songSafe`
  (relance une fois). `chooseSongs()` précharge dès le choix du niveau. `startRun(demo)` lance la partie.
- **Niveaux** : `BASE_LESSONS` (kinds moment, fader, cut, echo, filter, swap, full, dans cet ordre depuis le lot 26 ; `targets`, `caps`)
  et `CH3_LESSONS`.
- **Lisibilité** : `ACT` (texte d'action par cible), `GROUP_OF`, `setFocus(ids)` (classe `.focus`),
  `showAction` (« Dans N temps : … » puis « Maintenant : … ! »), `<details class="howto">`.
- **Thème « Cabine pure »** (lot 16, 14 oct. 2026, après « Cabine » du lot 4) : sombre, noir neutre et blanc.
  Platine A en orange (`--a`) et platine B en bleu (`--b`) **seulement pour ce qui touche aux platines** ;
  partout ailleurs `--accent` (blanc). `--xp` et `--go` sont devenus neutres (gris clair, blanc). Ne pas
  réintroduire de couleur décorative : l'utilisateur trouvait le site trop coloré. **Depuis les lots 27-28 (décision de l'utilisateur) :
  une seule couleur de marque, le violet `--brand` (Vini et bouton principal), police Nunito partout, mascotte Vini (`js/vini.js`).** **Toutes les couleurs passent par la liste
  `:root` en tête de `styles.css`** (et par `COL` dans `js/piste.js` pour le canvas) : ne jamais écrire
  une couleur en dur ailleurs. Texte posé sur une couleur vive : `--ink` ; sur `--fg` : `--on-fg`.
  `styles.css` garde des couches héritées qui se surchargent (mise en page compacte, « habillage »,
  formes arrondies) : les fusionner serait un nettoyage à part.
- **Captures et contraste** : `node tests/captures.js captures/nom` enregistre chaque écran (dossier
  `captures/` ignoré par Git) et signale les textes au contraste trop faible. Avec `--vite`, seulement
  les écrans fixes, comparables image par image entre deux versions. Seul signalement restant, voulu :
  les étoiles non gagnées, volontairement estompées.

### Clés localStorage
`coach-lecons`, `coach-lecons-oreille`, `coach-ch2`, `coach-ch2-ouvert`, `coach-ch3`, `coach-ch4` (étoiles des combos), `coach-ch5` (étoiles du calage), `coach-ch6` (étoiles des hot cues, lot 41), `coach-ch7` (étoiles du set, lot 44), `coach-comprendre` (étoiles des leçons « Comprendre », lot 48), `coach-tutos` (`{ vus: [identifiants] }`, les tutos vus jusqu'au bout, lot 56 ; l'ancien `vol` n'est plus écrit depuis le lot 60), `coach-set` (records sur 100 du set, `{ best: { niveau: note } }`), `coach-chapitre`, `coach-source-pro` (lot 81 : la réponse à « Comment tu as connu DJingood ? », sur cet appareil seulement, `CPT_LOCAL`).
`coach-style` (`house`, `techno`, `afro`, `random` ou `vrai`), `coach-guide-vu`, `coach-fiches` (fiches « Découvre ce bouton » déjà vues), `coach-parcours`, `coach-test`, `coach-quiz` (identifiants des questions trouvées),
`coach-badges` (identifiants des badges gagnés), `coach-objectif` (objectif du jour, secondes par jour, série), `coach-journal` (temps, parties, « C'était clair ? », avis des testeurs), `coach-entrainement` (défi, série, compteurs, record du mini-set),
`coach-collection` (morceaux importés, `{ v: 2, n, t, p, ex }` depuis le lot 72, `ex: true` = la collection d'exemple, qui ne consomme pas la fiche offerte ; ne suit pas le compte), `coach-missions` (lot 72 : `{ v: 2, total, paires: { 'clé>clé': missions faites }, ok }` ; avant, une seule paire `{ pair, done, total }`), `coach-musique` (favoris, vus récemment, fiche offerte, lot 72 ; ne suit pas le compte), `coach-midi-map` (partagée avec `coach.html`), `coach-table` (`{ nom }` d'une autre table réglée pas à pas, ou `{ nom, modele }` d'une table reconnue par sa fiche, lot 38 ; `ecran` : les commandes passées exprès d'une table réglée à la main, à l'écran, lot 73 ; gardée par « Tout recommencer à zéro »), `coach-tables` (réglages gardés de chaque table connue, `{ flx4: {...}, ddj400: {...} }`, pour passer d'une table à l'autre sans perdre ce qui a été appris ; gardée aussi, ne suit pas le compte), `coach-verif` (« Vérifier ma table » : étape, réponses, numéros MIDI relevés ; gardée aussi), `coach-expert` (Mode Expert choisi, records sur 100), `coach-ordre` (`2` : progression passée au nouvel ordre du chapitre 1), `coach-accueil` (réponses des Premiers pas, ou `passe` ; `autre` : le nom tapé d'une table pas dans la liste, lot 73), `coach-quetes` (quêtes du jour, compteurs, coffres ouverts, XP des coffres), `coach-sons` (`0` : sons du jeu coupés), `coach-volume` (volume de tout le site, de 0 à 1, lot 60 ; sur l'appareil seulement, gardé par « Tout recommencer à zéro »), `coach-compte` (`{ uid, prenom, maj, sale }` du dernier compte connecté : `maj` = horodatage du dernier document écrit ou repris, `sale` = des changements pas encore enregistrés en ligne), `coach-bibliotheque` (`coach.html`), `coach-stats` (étapes déjà comptées par les statistiques, lot 46 ; gardée par « Tout recommencer à zéro », ne suit pas le compte), `coach-pro` (lot 59 : ce que Stripe a répondu pour le dernier compte, `{ uid, actif, formule, jusqua, annule }`, ne suit pas le compte), `coach-mails` (réponse « Vini peut m'écrire », `{ uid, rep, le, ou }`, lot 54 ; suit le compte, gardée par « Tout recommencer à zéro »), `coach-compte-propose` (dernier jour où la carte de fin a proposé le compte ; ne suit pas le compte). `coach-pro` (`{ uid, actif, formule, jusqua, annule, essai, offert, semaine, essaiDispo }` : ce que Stripe a dit de l’abonnement de ce compte ; `essai` = pendant le mois offert, `offert` = le mois offert l’attend, lot 68 ; `semaine` = pendant les 7 jours gratuits, `essaiDispo` faux = ce compte a déjà été abonné, plus d’essai, lot 76 ; sur l’ordinateur seulement, dans `CPT_LOCAL`), `coach-fondateur` (`1` : le message du mois offert aux comptes déjà créés a été montré, lot 68 ; suit le compte ; toute autre valeur = pas encore montré), `coach-langue` (`en` ou `fr` : la langue choisie, lots 53 et 80 ; posée par `?lang=` (lot 84 : `?lang=en` seulement sur un navigateur pas en français) ou par le bouton FR | EN ; ne suit pas le compte, gardée par « Tout recommencer à zéro »). Hors localStorage : `coach-langue-visite` (sessionStorage, lot 84 : `en` = l'anglais du lien `?lang=en` sur un navigateur en français, le temps de la visite). Hors `coach-` : `umami.disabled` (`1` = le joueur refuse les statistiques, réglage d'Umami), `coach-vitrine` (`page` ou `vini` : le groupe du test de la page d'accueil, tiré au sort une fois pour un nouveau venu, lot 83 ; dans `CPT_LOCAL`, ne suit pas le compte, gardée par « Tout recommencer à zéro »).
Toute valeur lue doit être validée : des données abîmées ne doivent jamais bloquer la page.

## Tester
```bash
npm install                          # une seule fois (Playwright ; le site lui-même n'a aucune dépendance)
npx playwright install chromium      # une seule fois
npm test                             # toute la suite, environ 1 min 30
npx playwright test tests/midi.spec.js   # seulement la liaison avec la table
```
- `tests/outils.js` : `ouvrir(page, { stockage, midi, onglet })` et la fausse table. Elle remplace
  `navigator.requestMIDIAccess` avant le chargement ; le site y branche lui-même `onMidi`, donc les
  messages simulés suivent le même chemin que ceux de la vraie FLX4.
- `tests/midi.spec.js` : détection, faders, LOW, MID, PLAY, apprentissage, rebranchement, messages
  inattendus, `coach-midi-map` abîmée. `tests/quiz.spec.js` : contenu du quiz, badges, quiz éclair, question bonus. `tests/objectif.spec.js` : objectif du jour, série. `tests/presentation.spec.js` : page de présentation. `tests/rangement.spec.js` : chapitres et style repliés, « Mes progrès », schéma replié. `tests/musique.spec.js` : « Ma musique » (lot 72 : liste, filtres, fiche, transition, favoris, vus récemment, adresses, sans abonnement, téléphone). `tests/rythme.spec.js` : durée des niveaux. `tests/combos.spec.js` : chapitre 4. `tests/ralenti.spec.js` : ralenti des combos. `tests/fiches.spec.js` : fiches, « Pendant le niveau », position de départ. `tests/autre-table.spec.js` : autre table, « Régler ma table », retour à la FLX4. `tests/tables.spec.js` : tables reconnues par leur fiche (lot 38). `tests/aide-table.spec.js` : « Ta table n'apparaît pas ? » (lot 45). `tests/table-debut.spec.js` : la table dès le début (test, réglage des 3 premiers boutons, liste, avant un niveau ; lot 73). `tests/platines.spec.js`, `tests/commandes.spec.js` : la table complète (lot 39). `tests/calage.spec.js` : chapitre 5 (lot 40). `tests/expert.spec.js` : Mode Expert. `tests/verif.spec.js` : « Vérifier ma table ». `tests/vrais.spec.js` : vraie musique. `tests/ordre.spec.js` : ordre du chapitre 1 et progression déplacée. `tests/premiers.spec.js` : Premiers pas et Vini. `tests/premiers-anime.spec.js` : Premiers pas animés, poses de Vini, musique et drop (lot 52). `tests/ca-bouge.spec.js` : Vini en partie, carte de résultat, écran de la série. `tests/quetes.spec.js` : quêtes du jour. `tests/quetes-faisables.spec.js` : aucune quête impossible tirée (Pro, ⚙, chapitre 4, quiz ; lot 93). `tests/vini-sons.spec.js` : Vini sur l'accueil, sons du jeu. `tests/vini-partout.spec.js` : Vini sur Mes progrès, S'entraîner, Ma musique. `tests/compte.spec.js` : le compte Google (faux Firebase posé avant le chargement). `tests/clarte.spec.js` : lexique, échecs en écart, piste visible, badges de l'accueil. `tests/plus-court.spec.js` : niveaux plus courts, chapitre 3 joué par un robot, voix retirée (lot 47). `tests/comprendre.spec.js` : leçons « Comprendre » (lot 48). `tests/stats.spec.js` : statistiques et avis envoyés (lot 46, faux Umami et faux Firebase). `tests/posthog.spec.js` : PostHog reçoit les mêmes envois, compte relié, refus (lot 77, faux PostHog). `tests/mails.spec.js` : les mails de Vini et la fonction `api/mails.js` (lot 54) ; `tests/faux-firebase.js` : le faux Firebase partagé. `tests/seo.spec.js` : titre, description, icônes, plan du site, fichiers retirés de la mise en ligne (lot 50). `tests/guide.spec.js` : le guide du débutant (lot 51). `tests/avis.spec.js` : « Mon avis »,
  « C'était clair ? », rapport, remise à zéro, fiche des testeurs.
  `tests/vitrine.spec.js` : la page d'accueil et son test moitié / moitié (lot 83).
  `tests/consigne.spec.js` : la carte du niveau (pastilles A et B, touche du clavier), « Comment faire ? » en une ligne, les
  titres de la vraie musique sous la table, le bouton ⚙ « Options » (lot 89).
  `tests/entete.spec.js` : l'en-tête et son menu (son, langue, « Mon avis », guide ; « ⋯ » ou le bouton du prénom), la barre des
  onglets du téléphone et quand elle se cache (lot 90).
  `tests/en-moins.spec.js` : un seul signe par carte dans les tutos, « Réglages avancés » replié dans Ma table, les quêtes du
  jour après le premier niveau réussi (lot 92).
  `tests/parcours.spec.js` : choix du parcours, prochaine étape à
  chaque stade, changement de parcours, test de placement raté. `tests/site.spec.js` : chargement, Workers, parties, progression,
  onglets, S'entraîner, Passer au vrai.
- Pour consigner un défaut connu sans le corriger tout de suite : l'écrire en `test.fail` (réussi tant que
  le défaut existe), puis retirer `.fail` au moment de la correction. Il n'y en a aucun aujourd'hui.
- Pour essayer une branche avec la vraie table avant de publier : `node tests/serveur.js`, puis ouvrir
  http://localhost:8766 dans Chrome (Web MIDI fonctionne sur localhost).
- Les anciens scripts Python (`tests/*.py`) sont gardés mais remplacés par `site.spec.js`.
- Git pour Windows convertit les fins de ligne par défaut : ce dépôt a `core.autocrlf=false` en local.
- Après chaque modification de `index.html` : `npm test`, puis `tests/CHECKLIST-FLX4.md` sur la vraie
  table avant toute mise en ligne qui touche au MIDI, à l'audio ou aux niveaux.

## Pièges connus
- **Liens Vercel figés** : chaque déploiement a un lien long qui ne bouge plus. Toujours donner
  https://coach-bass-swap.vercel.app (production, suit la branche `main`).
- **Ordre des déclarations** : une variable `let` lue avant sa ligne (TDZ) fige toute la page
  (bug « Cannot access 'stars' before initialization »). Déclarer l'état tout en haut.
- **Noms en double** dans le gros script unique (ex. `rr` → `rrIdx`, `l` → `lw`) : chercher avant de nommer.
- **Workers** : en cas d'échec, pas de calcul synchrone au chargement (la page gèlerait) ; repli via `songSafe`.
- **Onglet en arrière-plan** : la partie avance avec `requestAnimationFrame`, donc elle ne se termine pas
  si l'onglet n'est pas affiché. Pour tester une partie entière, garder l'onglet au premier plan.
- `?tout=1` dans l'URL débloque tous les niveaux (pratique pour tester).

## Règles de travail
- Dépôt : https://github.com/nathantauvel-rgb/coach-bass-swap, branche `main`, déployé automatiquement sur Vercel.
  Travailler sur une branche par lot ; demander l'accord de l'utilisateur avant chaque `git push`.
- Messages de commit en français, qui décrivent le changement pour l'utilisateur.
- L'utilisateur juge sur ce qu'il voit : toujours lui dire de recharger la page de production après un push.
- **Agents du projet** (`.claude/agents/`, créés le 14 oct. 2026) : `gardien` (tests et pièges connus,
  feu vert/orange/rouge, ne modifie rien) à lancer avant chaque demande de `git push` ; `chercheur-morceaux`
  (morceaux CC0 / CC BY entre 118 et 130 BPM, licence lue sur la page du morceau, ne télécharge rien).

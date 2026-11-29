# Vérification sur la vraie DDJ-FLX4

À refaire avant chaque mise en ligne qui touche au MIDI, à l'audio ou aux niveaux. Environ 5 minutes.
Les tests automatiques utilisent une fausse table : ils ne remplacent pas cette vérification.

Préparation : Chrome ou Edge, rekordbox fermé, table branchée en USB.

Depuis le lot 33, le site fait cette vérification avec toi : « Ma table » → **« Vérifier ma table pas à pas »**
(20 étapes, environ 10 minutes). Il coche tout seul les commandes qui répondent, relève les numéros des
commandes qu'il n'utilise pas encore (point 16) et garde le résultat dans « Copier le rapport ». La liste
ci-dessous reste la version papier, utile pour noter à part ou pour vérifier sans ouvrir la vérification.

Depuis le lot 64, les niveaux s'ouvrent un par un (il faut 2 étoiles au précédent). Pour faire cette liste avec
un profil neuf (fenêtre de navigation privée), ajouter **`?tout=1`** à l'adresse : tous les niveaux et chapitres
sont ouverts, par exemple http://localhost:8766/?tout=1#apprendre ou https://djingood.fr/?tout=1#apprendre.

| # | À faire | Résultat attendu | OK ? |
|---|---|---|---|
| 1 | Ouvrir le site et accepter l'autorisation MIDI | La pastille en haut affiche le nom de la table | |
| 2 | Apprendre, niveau 2 « Le fader » | « Mise en place » passe au vert avec le fader A en haut et le B en bas, puis Jouer se débloque | |
| 3 | Niveau 6 « Le swap des basses » | Pareil avec LOW A au milieu et LOW B à gauche | |
| 4 | Niveau 1 « Le bon moment », pendant la partie | PLAY de la platine droite lance B | |
| 5 | Niveau 7 « La transition complète », en entier | Les quatre contrôles répondent, l'écran de résultat s'affiche | |
| 6 | Niveau 5 « Le filtre » : « Apprendre ce contrôle », tourner le CFX | Le CFX est reconnu, le niveau se joue | |
| 7 | Niveau 4 « L'écho out » : apprendre le bouton ON de l'effet | Le bouton active l'écho pendant la partie | |
| 8 | Débrancher le câble | La pastille repasse en « Souris » | |
| 9 | Rebrancher sans recharger la page | La table est de nouveau reconnue et les contrôles répondent | |
| 10 | Sans table : un niveau à la souris | Barre d'espace pour lancer B, touche E pour l'écho | |
| 11 | S'entraîner : un défi du jour avec la table | La séance se joue comme une leçon | |
| 12 | Son | Le son sort bien (enceintes et casque de la table) | |
| 13 | Cliquer sur la pastille de la table, en haut à droite | La page « Ma table » s'ouvre et indique « Table branchée » | |
| 14 | Sur « Ma table », bouger les faders, les LOW, le MID, appuyer sur PLAY | La bonne commande s'allume sur le schéma et affiche sa position | |
| 15 | Comparer le schéma à la vraie table | Chaque commande est au bon endroit et porte le bon nom (sinon, noter laquelle) | |
| 16 | « Ma table » → « Vérifier ma table pas à pas », étapes « Le crossfader » à « BEAT SYNC » | Le site relève lui-même le canal et le numéro de HI, crossfader, TRIM, tempo, molette, CUE, pad et BEAT SYNC : ils sont dans « Copier le rapport » et serviront aux prochains exercices | |
| 17 | Lot 19 : brancher la FLX4 | La pastille affiche son nom **sans** « · à régler », pas de bandeau « Nouvelle table », les dessins de « Ma table » bougent dans le même sens que la table | |
| 18 | Lot 20 : niveau 1 en Mode Expert, avec le casque de la table, en appuyant sur PLAY bien en rythme (5 essais) | Les scores sont souvent au-dessus de 80 ; noter si l'écart est toujours « trop tard » ou toujours « trop tôt » (et de combien de ms) | |
| 19 | Lots 25 et 26 : niveau 6 « Le swap des basses » avec la vraie musique, au casque de la table | Les grosses caisses de A et B tombent ensemble (pas de « galop »), les deux morceaux ne sonnent pas faux ensemble, le volume est le même que pour la house du site | |
| 20 | Lot 31 : un niveau en entier au casque de la table, avec quelques gestes réussis et ratés, puis en Mode Expert | Les petits sons du jeu s'entendent sans couvrir la musique, la musique ne baisse pas d'un coup à chaque son, les sons ne gênent pas en Mode Expert (sinon : « Petits sons du jeu », dans le menu de l'en-tête depuis le lot 90, les coupe) | |
| 21 | Lot 39 : « Ma table », bouger HI, TRIM, le filtre de B, le crossfader et les deux TEMPO | La bonne commande s'allume sur le schéma et suit la table ; le crossfader va de A (gauche) à B (droite) | |
| 22 | Lot 39 : le sens du TEMPO (numéros relevés dans Mixxx) | Curseur vers soi (en bas) = « + » à l'écran ; vers le haut = « − » | |
| 23 | Lot 39 : la molette en lecture, puis à l'arrêt | En lecture, la tourner accélère ou freine un instant le morceau, sans à-coup ; à l'arrêt, elle le déplace. Noter si c'est trop ou pas assez sensible | |
| 24 | Lot 39 : pads en HOT CUE (1 à 4), puis SHIFT + pad | Un pad pose un repère, puis y saute ; SHIFT + pad l'efface | |
| 25 | Lot 39 : pads en BEAT LOOP (1, 2, 3, 4) et RELOOP/EXIT | Pads 1 à 3 : boucles de 4, 8, 16 temps ; pad 4 : sortie ; RELOOP/EXIT : boucle de 4 ou sortie | |
| 26 | Lot 39 : CUE de A tenu, puis relâché ; CUE casque de B | CUE tenu fait écouter depuis le repère et y revient au relâchement ; avec CUE casque, B s'entend au casque seulement | |
| 27 | Lot 40 : chapitre 5 « Le calage », niveaux 2 à 4, à la molette et au TEMPO de B | La molette ni trop ni pas assez sensible ; le TEMPO permet de tomber sur 124 BPM ; noter si 15 ms (★★★) est trop dur ou trop facile | |
| 28 | Lot 40 : niveau 5 « Au casque », avec un casque sur la table | Avec CUE casque de B, on entend B au casque et pas dans les enceintes ; en montant son fader, il entre dans les enceintes | |
| 29 | Lot 41 : chapitre 6, niveaux 1 et 2, pads de B en HOT CUE | Niveau 1 : le pad 1 de B pose le repère (un fanion « 1 » apparaît sur la piste) ; niveau 2 : le pad 1 de B lance B sur son drop. Noter l'écart annoncé en ms sur 5 essais : toujours « trop tard » ou toujours « trop tôt » ? | |
| 30 | Lot 41 : niveaux 3 à 5, pads en BEAT LOOP | Niveau 3 : le pad 4 (ou RELOOP/EXIT) fait sortir B de sa boucle ; niveaux 4 et 5 : les pads 1, 2, 3 de A font des boucles de 4, 8, 16 temps, et la boucle se raccourcit sans à-coup | |
| 31 | Lot 41 : les seuils du chapitre 6 | Un appui « bien en rythme » au casque de la table donne-t-il souvent ★★★ (moins de 20 ms) ? Si c'est impossible ou trop facile, le dire : les seuils HC_OK (20 ms) et HC_ZERO (150 ms) sont dans `js/hotcues.js` | |
| 32 | Lot 44 : chapitre 7 « Le set », niveau 1, avec la table | La table dessinée est rangée pendant le set (bouton « Afficher la table » pour la ressortir) ; PLAY de gauche lance A, PLAY de droite lance B ; le troisième morceau arrive bien sur A une fois le premier sorti ; ON de l'effet met l'écho sur le morceau en cours, même quand il est sur B | |
| 33 | Lot 44 : la note du set | Un set joué « proprement » à l'oreille donne-t-il 90 ou plus (★★★) ? Noter ce qui coûte des points sans raison (calage, basses, volume, phrase) : les seuils sont en haut de `js/set.js` (ENC_OK 15 ms, ★★★ à 90, ★★ à 75) | |
| 34 | Lot 44 : niveau 5 « Au casque », avec un casque sur la table | Avec CUE casque du morceau qui entre, on l'entend au casque et pas dans les enceintes, qu'il soit sur A ou sur B | |
| 35 | Lot 52 : les Premiers pas animés, en nouveau venu (fenêtre de navigation privée), la table branchée | Après « C'est parti », la musique s'entend étouffée, au casque comme dans les enceintes, et s'ouvre à chaque question ; à l'écran de la table, Vini saute de joie quand la table est reconnue ; « Commencer » fait le drop sur un temps, puis la musique s'éteint quand le niveau s'ouvre | |
| 36 | Lot 60 : le volume du site (dans le menu en haut à droite depuis le lot 90 : « ⋯ », ou ton prénom une fois connecté), à 20 % puis à 100 %, pendant un niveau | Les enceintes ET le casque de la table baissent puis montent ensemble ; avec CUE casque de B, B garde le même niveau par rapport au reste ; à 50 % (le réglage de départ), le son est-il assez fort avec les boutons de volume de la table montés ? | |
| 37 | Lot 63 : la table dessinée refaite, pendant un niveau (chapitre 1, niveau 7) puis dans « Ma table » | Les commandes du niveau se voient bien (les autres sont grisées, pas invisibles) ; faders, potards et molettes bougent dans le même sens que la table ; rien n'est trop petit pour être lu à 1366 × 768 | |
| 38 | Lot 64 : un profil neuf **sans** `?tout=1`, chapitre 1 | Seul le niveau 1 est ouvert ; après 2 étoiles avec la table, le niveau 2 s'ouvre ; toucher un niveau fermé ne l'ouvre pas et Vini dit lequel réussir d'abord ; les chapitres fermés disent « Encore N ★ au chapitre 1 » | |
| 39 | Lot 73 : les Premiers pas en nouveau venu (fenêtre de navigation privée), la FLX4 branchée, jusqu'à l'écran de la table | Tout tient au-dessus de « Continuer » sans faire défiler ; « Continuer » reste grisé tant que le fader de gauche n'a pas fait la moitié de sa course ; le fader dessiné (la table en relief) suit le vrai ; tourner le filtre (CFX) après le fader ne fait pas dire « Le dessin ne bouge pas ? » | |
| 40 | Lot 73 : même écran, rekordbox ouvert avec la table (sur Windows) | Au bout d'environ 12 secondes sans rien recevoir, Vini dit de fermer rekordbox ; une fois rekordbox fermé et la table rebranchée, le test reprend | |
| 41 | Lot 76 : la page « Apprendre », la table branchée, sur l'écran du PC | Sans descendre, on voit la barre du chapitre, le niveau et « Jouer » ; cliquer une pastille choisit le niveau sans faire défiler la page ; « Tous les niveaux » s'ouvre et se ferme (Échap, la croix) ; pendant une partie avec la table, la scène remonte comme avant et tout répond | |
| 42 | Lot 81 : un compte neuf (jamais abonné), la table branchée, chapitre 1 | Niveau 1 réussi (2 étoiles ou plus) : sous les boutons, « Ça marche avec ta table ! » propose l'essai de 7 jours ; « Voir l'essai gratuit » ouvre la fenêtre Pro, l'année choisie. Ouvrir la page de paiement, puis revenir avec la flèche « ← » en haut de la page Stripe, sans payer : la fenêtre Pro se rouvre avec « 34,99 € / 1re année » et la date limite (48 h après) | |
| 43 | Lot 82 : un compte neuf (jamais abonné), la table branchée, chapitre 1 | Les 7 niveaux s'ouvrent un par un, sans cadenas Pro ; l'essai n'est proposé qu'après les niveaux 1 et 2 ; niveau 7 réussi : la carte « Ta première transition complète ! » n'a qu'un bouton, « Continuer », qui ouvre la fenêtre Pro du chapitre 2 (pastille « 7 jours gratuits », frise en 3 points) ; un clic sur l'image de la démo : la démo joue, toucher la table ne casse rien, la barre du bas garde l'essai ; « Fermer » rouvre la fenêtre Pro ; un clic sur le chapitre 2 ouvre la même fenêtre |
| 44 | Lot 88 : chapitre 1, niveau 5 (« Le filtre »), la table branchée, sur l'écran du PC | « Jouer » est violet et se voit d'un coup d'œil ; la fiche du filtre écrit « FILTRE » sur le dessin et le potard CFX de gauche fait bouger son aiguille ; si le filtre n'est pas reconnu, le bouton dit « Tourne le filtre… » et le CFX de gauche est appris ; en haut à droite, la flamme et les étoiles (plus « Niv. N ») |
| 45 | Lot 89 : chapitre 1, niveau 3 (« La coupure sèche »), la table branchée, sur l'écran du PC | Sous le titre, plus de phrase : « Pendant le niveau » montre les 2 étapes avec une pastille B bleue et une pastille A orange, et aucune touche de clavier ; « Je joue à la souris cette fois » fait apparaître « espace » sur l'étape « Lance B » (et la barre d'espace lance bien B) ; table débranchée, « espace » est là aussi ; « Comment faire ? » ouvert : une phrase et « Revoir la fiche : le bouton PLAY · les faders » ; en Apprenti DJ (ou chapitre 1 fini), le bouton ⚙ à côté de « Regarde d'abord » ouvre « Morceaux » et « Mode Expert », et disparaît pendant la partie ; avec la vraie musique, les titres des morceaux se lisent sous la table | |
| 46 | Lot 92 : la page « Ma table » (pastille de la table en haut à droite), la FLX4 branchée | Toucher le LOW de gauche : l'explication, « Utilisée dans » et « Bouge-la sur ta table », puis « Réglages avancés » replié (pas de canal ni de numéro à l'écran) ; l'ouvrir : « Réglage : canal 1, numéro 15 (d'origine) » et « Réapprendre cette commande » ; il reste ouvert quand on bouge un autre fader. « Réapprendre » sur PLAY B, puis appuyer sur PLAY de droite : « C'est appris » s'affiche sous le schéma, et PLAY B lance toujours B dans un niveau. Le filtre (CFX) de gauche, s'il n'est pas encore reconnu : « Apprendre cette commande » est en vue, sans ouvrir le repli, et le tourner l'apprend ; « C'est appris » reste affiché tant qu'on le tourne. Un pad ou le jog : « Commande reçue, mais le site ne s'en sert pas encore », sans numéros (avec, si « Réglages avancés » est ouvert) | |
| 47 | Lot 94 : la nouvelle piste et la table graphite, la FLX4 branchée, sur l'écran du PC : chapitre 1 niveau 1, chapitre 5 niveau 2, chapitre 6 niveaux 2 et 4, chapitre 7 niveau 1 | La partie reste fluide (pas d'à-coups) ; la forme d'onde de A défile avec la musique et ses coups de grosse caisse tombent sur les traits des temps ; B pas encore lancé est pâle, puis plein une fois lancé ; au chapitre 5, la forme de B glisse par rapport à la grille tant qu'il n'est pas calé, puis s'aligne ; au chapitre 6, une boucle montre le même passage répété ; le centre orange (ou bleu) de chaque platine tourne quand elle joue et s'arrête quand elle s'arrête, et la molette de la table le fait tourner ; les commandes dont le niveau ne se sert pas sont nettes mais se distinguent encore bien de celles du niveau ; « Jouer » se voit sans faire défiler | |

Pour chaque ligne, noter : fonctionne, ne fonctionne pas, ou comportement bizarre (et lequel).

Dernière vérification complète : jamais faite depuis l'ajout des onglets (12 oct. 2026).

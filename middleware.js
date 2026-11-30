// Lot 98 « Prêt pour les États-Unis » : ce que Google et les liens partagés voient sur djingood.com, l'adresse anglaise.
/* Pourquoi ce fichier : le site se traduit dans le navigateur (js/langue.js), mais Google, Reddit, Discord, iMessage ou
   WhatsApp ne lancent pas le JavaScript : ils lisent seulement le haut de la page (titre, description, aperçu). Sans ce
   fichier, un lien vers djingood.com montrerait l'aperçu en français.
   C'est un « middleware » de Vercel : il passe avant la page, seulement pour l'adresse « / » (config.matcher). Sur
   djingood.com (et www.djingood.com), il lit index.html, remplace les lignes du haut par leur version anglaise (EN_TETE) et
   renvoie la page. Partout ailleurs (djingood.fr, www.djingood.fr, coach-bass-swap.vercel.app), il ne fait rien.
   Au moindre souci (une ligne de EN_TETE introuvable parce qu'index.html a changé, index.html qui ne répond pas), il ne fait
   rien non plus : la page part telle quelle, en français dans son haut, et le site se met quand même en anglais. Un test
   (tests/usa.spec.js) vérifie que chaque ligne de EN_TETE est bien dans index.html : changer le haut d'index.html sans
   changer ce fichier fait échouer les tests.
   Le site ne charge pas ce fichier : seul Vercel le lit. */

const HOTE_EN = /^(www\.)?djingood\.com$/i;

// [ce qui est dans index.html, ce qui le remplace sur djingood.com]
export const EN_TETE = [
  ['<html lang="fr">', '<html lang="en">'],
  ['<title>DJingood · Apprends à mixer sur ta table DJ, en jouant</title>',
   '<title data-fr="DJingood · Apprends à mixer sur ta table DJ, en jouant">DJingood · Learn to mix on your DJ controller, by playing</title>'],
  ['<meta name="description" content="Tu as une table DJ et tu n\'y connais rien ? DJingood t\'apprend à mixer en jouant : le site écoute ta table et note tes gestes. Tout le chapitre 1 est gratuit.">',
   '<meta name="description" content="Got a DJ controller and no idea where to start? DJingood teaches you to mix by playing: the site listens to your controller and scores your moves. All of chapter 1 is free.">'],
  ['<link rel="canonical" href="https://djingood.fr/">', '<link rel="canonical" href="https://djingood.com/">'],
  ['<meta property="og:title" content="DJingood · Apprends à mixer sur ta table DJ, en jouant">',
   '<meta property="og:title" content="DJingood · Learn to mix on your DJ controller, by playing">'],
  ['<meta property="og:description" content="Branche ta table : le site écoute tes gestes et te note au temps près. En deux semaines, tes premières vraies transitions propres.">',
   '<meta property="og:description" content="Plug in your controller: the site listens to your moves and scores them to the beat. In two weeks, your first real, clean transitions.">'],
  ['<meta property="og:url" content="https://djingood.fr/">', '<meta property="og:url" content="https://djingood.com/">'],
  ['<meta property="og:image" content="https://djingood.fr/img/partage.jpg">', '<meta property="og:image" content="https://djingood.com/img/partage-en.jpg">'],
  ['<meta property="og:image:alt" content="Vini, la mascotte de DJingood : Apprends à mixer sur ta table DJ, en jouant.">',
   '<meta property="og:image:alt" content="Vini, the DJingood mascot: Learn to mix on your DJ controller, by playing.">'],
  ['<meta property="og:locale" content="fr_FR">', '<meta property="og:locale" content="en_US">\n<meta property="og:locale:alternate" content="fr_FR">'],
  ['{"@type":"WebSite","name":"DJingood","alternateName":"DJingood.fr","url":"https://djingood.fr/","inLanguage":"fr"}',
   '{"@type":"WebSite","name":"DJingood","alternateName":"DJingood.com","url":"https://djingood.com/","inLanguage":"en"}'],
  ['{"@type":"Organization","name":"DJingood","url":"https://djingood.fr/","logo":"https://djingood.fr/img/icone-192.png"}',
   '{"@type":"Organization","name":"DJingood","url":"https://djingood.com/","logo":"https://djingood.com/img/icone-192.png"}']
];

// La page anglaise, ou null si une seule ligne manque (jamais une page à moitié changée)
export function enTete(html){
  if (typeof html !== 'string') return null;
  let s = html;
  for (const [fr, en] of EN_TETE){
    if (!s.includes(fr)) return null;
    s = s.replace(fr, () => en);
  }
  return s;
}

export const config = { matcher: '/' };

export default async function middleware(request){
  try {
    const url = new URL(request.url);
    if (!HOTE_EN.test(url.hostname) || url.searchParams.get('lang') === 'fr') return;
    // /index.html n'est pas « / » : ce fichier ne se rappelle pas lui-même
    const r = await fetch(new URL('/index.html', url), { headers: { accept: 'text/html' } });
    if (!r.ok) return;
    const page = enTete(await r.text());
    if (!page) return;
    return new Response(page, { status: 200, headers: {
      'content-type': 'text/html; charset=utf-8',
      'cache-control': 'public, max-age=0, must-revalidate',
      'content-language': 'en'
    } });
  } catch (e) { return; }
}

// ═══════════════════════════════════════════════
// BUILT-IN GAMES
// ═══════════════════════════════════════════════
const BUILTIN = [
  {id:'b-8',title:'Android Emulator',cat:'emulator',img:'https://fabrikbrands.com/wp-content/uploads/Android-Logo-History-1.png',url:'https://appetize.io/embed/dprul2v3lnp2p2okkylszo6tc4?appearance=light&centered=both&channel-name=production&device=pixel7&deviceColor=black&launchUrl=exp://u.expo.dev/933fd9c0-1666-11e7-afca-d980795c5824%253Fruntime-version%3Dexposdk%253A48.0.0&orientation=landscape&params=%7B&snack=fWdRX7Kw7&snack-channel=ZFbeKoK6f2'},
  {id:'b-7',title:'iOS Emulator',cat:'emulator',img:'https://static.daktilo.com/sites/1689/uploads/2025/04/23/ios-1721717446446-2x-1745411438.png',url:'https://appetize.io/embed/8bnmakzrptf1hv9dq7v7bnteem?autoplay=false&debug=true&device=iphone8+&deviceColor=black&embed=true&orientation=portrait&params=%7B'},
  {id:'b-6',title:'Kahoot Bots',cat:'apps',img:'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4d/Kahoot_Logo.svg/960px-Kahoot_Logo.svg.png',url:'https://kahootbot.net/'},
  {id:'b-5',title:'Gemini AI',cat:'ai',img:'https://stage.maaal.com/storage/uploads/photos/news/2026-01/1854102090075582.png',url:'https://gemini.google.com/app'},
  {id:'b-4',title:'Claude AI',cat:'ai',img:'https://sm.pcmag.com/pcmag_me/review/c/claude/claude_e17j.jpg',url:'https://claude.ai/new'},
  {id:'b-3',title:'Deep AI',cat:'ai',img:'https://www.fahimai.com/wp-content/uploads/2025/11/Fahim-AI-7-48.png',url:'https://deepai.org/'},
  {id:'b-2',title:'DeepSeek AI',cat:'ai',img:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQTv42AI3aFfhB6SOcRe9oTl5DxYo6JCb9Lfg&s',url:'https://chat.deepseek.com/'},
  {id:'b-1',title:'ChatGPT AI',cat:'ai',img:'https://threatconnect.com/wp-content/uploads/2025/02/ChatGpt-logo.png',url:'https://chatgpt.com/'},
  {id:'b0',title:'Perplexity AI',cat:'ai',img:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRuh2FuORXDUahd7RM2AioEcwxUAI4YvOHp5A&s',url:'https://www.perplexity.ai/'},
  {id:'b1',title:'Dashmetry',cat:'action',img:'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/322170/capsule_616x353.jpg',url:'https://1games.io/game/dashmetry/'},
  {id:'b2',title:'Chill Guy Clicker',cat:'idle',img:'https://1games.io/data/image/game/chill-guy-clicker/chill-guy-clicker.png',url:'https://game.azgame.io/chill-guy-clicker/'},
  {id:'b3',title:'Capybara Clicker',cat:'idle',img:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQDeO2f3JXsMB3bTj1pDdil6-JwGeKSAKmkQA&s',url:'https://capybaragame.io/game/capybara-clicker/'},
  {id:'b4',title:'Labubu Clicker',cat:'idle',img:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQPZf6amYv_hrmrzfnO14B2eROAWDJTWalWVA&s',url:'https://1games.io/game/labubu-clicker/'},
  {id:'b5',title:'Slope Xtreme',cat:'arcade',img:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT91j80gISLYLzB8LUhu7zoST3SNGpNB_nXJw&s',url:'https://1games.io/game/slope-xtreme/'},
  {id:'b6',title:'Slope 2',cat:'arcade',img:'https://dashmetry.com/cache/data/image/game/slope-2/slope-2-m546x307.webp',url:'https://1games.io/game/slope-2/'},
  {id:'b7',title:'Slope 3',cat:'arcade',img:'https://slope3.com/upload/imgs/options/slope-3-banner.png',url:'https://html5.101games.io/game/Slope3/index.html'},
  {id:'b8',title:'Slope Cyber',cat:'arcade',img:'https://i.ytimg.com/vi/T8fb6F1XwqM/hq720.jpg',url:'https://azgames.io/game/slope-cyber/'},
  {id:'b9',title:'Slope Legacy',cat:'arcade',img:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQu21VE-0aK8Dt8b5Lw_UrPIbCT1c50kGvQLA&s',url:'https://azgames.io/game/slope-legacy/'},
  {id:'b10',title:'67 Clicker',cat:'idle',img:'https://zapgames.io/data/image/game/67-clicker.jpg',url:'https://www.hoodamath.com/mobile/games/67-clicker/game.html?nocheckorient=1'},
  {id:'b11',title:'Slope+',cat:'arcade',img:'https://sloperun.org/data/image/posts/slope-image.jpg',url:'https://nebulaplay.site/storage/Slope.html'},
  {id:'b12',title:'Chicken Jockey',cat:'idle',img:'https://chickenjockeyclicker.io/data/image/game/chicken-jockey-clicker-banner.png',url:'https://game.azgame.io/chicken-jockey-clicker/'},
  {id:'b13',title:'Slippery Slope',cat:'racing',img:'https://static.playhop.com/images/2d413_1890793_92da2/4b0576df8/2a0000018748a544_116be46/b705ded35f3a1f67d103_609d64/orig',url:'https://g.vseigru.net/11/igra-skolzkij-cpusk/'},
  {id:'b14',title:'Tung Sahur',cat:'idle',img:'https://assets.nintendo.com/image/upload/q_auto/f_auto/store/software/switch/70010000098678/3078cbf5b901860b00db096136f51361daa3d873ccdb3f4b346bc4200adf3642',url:'https://game.azgame.io/tung-sahur-clicker/'},
  {id:'b15',title:'Chicken Combat',cat:'action',img:'https://i.ytimg.com/vi/Bw-K3kE_Vj4/hq720.jpg',url:'https://1games.io/game/chicken-jockey-combat/'},
  {id:'b16',title:'Stunt Bike',cat:'racing',img:'https://m.media-amazon.com/images/I/81iS4tDkIBL.jpg',url:'https://g.igroutka.ru/games/793/2xTdm6GrXEuN0Kwq/fe831138-3321-40ed-b8cd-f1c482091e04/index.html'},
  {id:'b17',title:'Deltarune',cat:'adventure',img:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTFbJ6zpawFpZAAUO1UHfgoLBb6liCKV12_mVb4MVio7wIVeQ1k9gSemC9Ar7PYsiFtdYzf_w&s=10',url:'https://ccgstatic.com/games/game_0589_030b0508b5a5e8/index.html'},
  {id:'b18',title:'Mini Shooters',cat:'action',img:'https://cdn.aptoide.com/imgs/c/9/0/c900b2baaf6cd8de5b159eef8a573687_fgraphic.png',url:'https://db.quackprep.org/html/mini_shooters/'},
  {id:'b19',title:'Grow Garden',cat:'strategy',img:'https://media.licdn.com/dms/image/v2/D5612AQFTQr4llME_qg/article-cover_image-shrink_720_1280/B56ZfGkC.3GoAI-/0/1751383030029',url:'https://db.quackprep.org/html/grow_a_garden/'},
  {id:'b20',title:'Deja Boom',cat:'action',img:'https://img.itch.zone/aW1hZ2UvMzc4MzYxOC8yMjU2OTk0MS5wbmc=/original/jnsqEP.png',url:'https://playminigames.net/content/gamebinary/html5/dejaboom/index.html'},
  {id:'b21',title:'Undertale',cat:'adventure',img:'https://s3.amazonaws.com/gameopedia_covers/covers/504052/afa774e7566c0e592f9a3d958a70d73e.png',url:'https://ccgstatic.com/games/game_f23f_aa7b2677e4e1c8/index.html'},
  {id:'b22',title:'Gulper.io',cat:'multiplayer',img:'https://tcf.admeen.org/game/17000/16968/400x246/gulper-io.jpg',url:'https://gulper.io/'},
  {id:'b23',title:'Masked Forces',cat:'action',img:'https://store-images.s-microsoft.com/image/apps.54835.13988955309536926.32d5d34f-ce4d-4226-8a67-b0c47ea3b177.05df84b9-3e53-4841-b500-da564b760f55?q=90&w=480&h=270',url:'https://db.quackprep.org/html/masked_special_forces/'},
  {id:'b24',title:'Suika Game',cat:'strategy',img:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQmg5ZmhAeBiadA9v5tE83opuZQezOhAUxmsA&s',url:'https://ccgstatic.com/games/game_a857_f1261a87ea8d/index.html'},
  {id:'b25',title:'Nighttime Visitor',cat:'horror',img:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTpc2po9VtgMuo6rLgCJ7VMbGVci5mqHO0ypQ&s',url:'https://ccgstatic.com/games/game_ebaf_c84839ff543da/index.html'},
  {id:'b26',title:'Bloxorz',cat:'puzzle',img:'https://www.coolmathgames.com/sites/default/files/Bloxorz_OG-logo.jpg',url:'https://ccgstatic.com/games/game_a87e_24923a4fc7de4/index.html'},
  {id:'b27',title:'Brookhaven',cat:'multiplayer',img:'https://tr.rbxcdn.com/180DAY-808370c4e617d8ce593b16f54eaf645d/768/432/Image/Webp/noFilter',url:'https://st.8games.net/9/8g/igra-brukkhejven/'},
];

// ═══════════════════════════════════════════════
// ZONES CDN
// jsDelivr serves .html files as text/plain — use githack for correct MIME type
// ═══════════════════════════════════════════════
const ZONES_URL = 'https://cdn.jsdelivr.net/gh/gn-math/assets@main/zones.json';
const COVER     = 'https://cdn.jsdelivr.net/gh/gn-math/covers@main';
const HTML      = 'https://rawcdn.githack.com/gn-math/html/main';

// Genre mapping by zone name keywords
function guessGenre(name, special) {
  const n = name.toLowerCase();
  if (/friday night funkin|fnf|funkin'|funkin/.test(n)) return 'fnf';
  if (special && special.includes('emulator')) return 'emulator';
  if (/emulator|ppsspp|dolphin|cemu|retroarch|gba|n64|nds|snes|gameboy|console/.test(n)) return 'emulator';
  if (special && special.includes('tools')) return 'apps';
  if (/fnaf|freddy|backroom|granny|baldi|horror|night|bendy|buckshot|winston|sister location|human expenditure|neighbour|neighbor/.test(n)) return 'horror';
  if (/moto x3m|drift|highway|race|racing|road|stunt|offroad|hill climb|snow rider|poly track|escape road|speed stars|tanuki|survival race/.test(n)) return 'racing';
  if (/minecraft/.test(n)) return 'minecraft';
  if (/magic tiles|sprunki|osu|music|dance of fire|rhythm|a dance|dont you lecture|soundboard/.test(n)) return 'music';
  if (/basket|basketball|football|soccer|baseball|bowling|archery|tennis|golf|8 ball|pool|billiard|retro bowl|carrom/.test(n)) return 'sports';
  if (/clicker|idle|cookie|adventure cap|tap|incremental/.test(n)) return 'idle';
  if (/puzzle|wordle|2048|color|sort|slide|amaze|cut the rope|bloons|tetris|chess|minesweeper|match|trivia|guess|find|maze|tile|room sort|block blast/.test(n)) return 'puzzle';
  if (/tower|strategy|state\.io|territorial|bloons|plants vs|world box|sort the court|dig deep/.test(n)) return 'strategy';
  if (/\.io|1v1|2v2|rooftop|basket bros|boxing|supreme duelist|snowbattle|brawl|shipo|war the|getaway|house of hazard|12 mini/.test(n)) return 'multiplayer';
  if (/vex|run \d|temple run|bitlife|bob the robber|undertale|hollow|deltarune|papers please|class of|rerun|side effects|sort the court|riddle|learn to fly|little runmo/.test(n)) return 'adventure';
  if (/slope|ovo|flappy|tube jumper|geometry dash|coreball|cubefield|cluster rush|tunnel rush|rolly|space waves|n-gon|death run|jelly mario|mario|fruit ninja|elastic|time shooter|doom|quake|half life|hotline|pizza tower|superhot|ultrakill|bacon|sandboxels|sandspiel/.test(n)) return 'arcade';
  if (/stickman|attack|gladihopper|bowmaster|bazooka|johnny trigger|bridge race|tall man|mob control|war|ninja|gunspion|gunspin|ragdoll|armed|masked|shooting|gun|pixel gun|blades|protektor|blumgi|block|blockpost|dreadhead|rooftop|re:run|re run|evil glitch|alien hominid|swords and souls|burrito bison|endoparasitic|raft wars|they are coming|bindign|binding of|anti|blood|smash|combat|battle|blade|fighter|fight/.test(n)) return 'action';
  return 'arcade';
}

let zones = [];

async function loadZones() {
  try {
    const r = await fetch(ZONES_URL + '?t=' + Date.now());
    const raw = await r.json();
    zones = raw
      .filter(z => z.id >= 0 && !/comment/i.test(z.name))
      .map(z => {
        let url = z.url
          .replace(/\{COVER_URL\}/g, COVER)
          .replace(/\{HTML_URL\}/g, HTML);
        url = url.replace(
          /https:\/\/cdn\.jsdelivr\.net\/gh\/gn-math\/html@main/g,
          HTML
        );
        let img = z.cover
          .replace(/\{COVER_URL\}/g, COVER)
          .replace(/\{HTML_URL\}/g, HTML);
        return {
          id: 'z' + z.id,
          title: z.name,
          img,
          url,
          cat: guessGenre(z.name, z.special || []),
          featured: !!z.featured,
          isZone: true
        };
      });
    render();
    updateStats();
    showToast('🎮 ' + zones.length + ' games loaded!');
  } catch(e) {
    document.getElementById('game-grid').innerHTML = '<div class="empty">⚠️ Could not load games. Check your connection.</div>';
    console.error('Zones load failed:', e);
  }
}

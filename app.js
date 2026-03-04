// ═══════════════════════════════════════════════
// STATE & STORAGE
// ═══════════════════════════════════════════════
const SK = 'adless_settings_v3';
const BK = 'adless_bg_v3';
const TK = 'adless_theme_v3';
const FK = 'adless_favs_v3';

let favs = JSON.parse(localStorage.getItem(FK) || '[]');
let currentCat = 'all';
let currentView = 'games-view';
let selectedShow = null;
let selectedSeason = null;

function loadS() { try { return JSON.parse(localStorage.getItem(SK))||{}; } catch(e) { return {}; } }
function saveS(s) { localStorage.setItem(SK, JSON.stringify(s)); }
function loadBg() { try { return JSON.parse(localStorage.getItem(BK))||{}; } catch(e) { return {}; } }
function saveBg(b) { localStorage.setItem(BK, JSON.stringify(b)); }
function loadTheme() { return localStorage.getItem(TK)||'#0a84ff'; }
function saveTheme(c) { localStorage.setItem(TK, c); }

// ═══════════════════════════════════════════════
// RENDER GAMES
// ═══════════════════════════════════════════════
function getAllGames() { return [...BUILTIN, ...zones]; }

function getList() {
  const q = (document.getElementById('search')?.value||'').toLowerCase();
  const all = getAllGames();
  let list = currentCat === 'all' ? all
    : currentCat === 'favs' ? all.filter(g => favs.includes(g.id))
    : currentCat === 'featured' ? all.filter(g => g.featured)
    : currentCat === 'flash' ? zones.filter(g => g.isFlash)
    : all.filter(g => g.cat === currentCat);
  if (q) list = list.filter(g => g.title.toLowerCase().includes(q));
  return list;
}

function render() {
  const grid = document.getElementById('game-grid');
  if (!grid) return;
  const list = getList();
  const zonesLoading = zones.length === 0;
  document.getElementById('counter').textContent = list.length + ' game' + (list.length!==1?'s':'') + (zonesLoading?' (loading more...)':'');
  if (!list.length && zonesLoading) {
    grid.innerHTML = '<div class="loading-pulse"><div class="spinner"></div> Loading online games...</div>';
    return;
  }
  if (!list.length) { grid.innerHTML = '<div class="empty">No games found 🎮</div>'; return; }
  grid.innerHTML = '';
  list.forEach(g => {
    const fav = favs.includes(g.id);
    const isBuiltin = !!g.id.toString().startsWith('b');
    const card = document.createElement('div');
    card.className = 'card';
    let tagClass = 'tag-zone';
    if (g.cat === 'ai') tagClass = 'tag-ai';
    else if (g.cat === 'apps') tagClass = 'tag-apps';
    else if (g.cat === 'emulator') tagClass = 'tag-emulator';
    else if (g.cat === 'fnf') tagClass = 'tag-fnf';
    else if (isBuiltin) tagClass = 'tag-builtin';
    card.innerHTML = `
      ${g.featured ? '<div class="featured-badge">⭐ Featured</div>' : ''}
      <div class="fav-star ${fav?'on':''}" onclick="event.stopPropagation();toggleFav('${g.id}')">★</div>
      <img src="${g.img}" loading="lazy" onerror="this.style.opacity='.15'">
      <div class="info">
        <div class="title">${g.title}</div>
        <div class="tag ${tagClass}">${g.cat}</div>
      </div>`;
    card.onclick = () => play(g.url, g.title);
    grid.appendChild(card);
  });
}

// ═══════════════════════════════════════════════
// RENDER MOVIES
// ═══════════════════════════════════════════════
function renderMovies() {
  const grid = document.getElementById('movie-grid');
  grid.innerHTML = '';
  MOVIES.forEach(m => {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `<img src="${m.img}" onerror="this.style.opacity='.15'"><div class="info"><div class="title">${m.title}</div><div class="tag tag-movie">Movie</div></div>`;
    card.onclick = () => play(m.url, m.title);
    grid.appendChild(card);
  });
}

// ═══════════════════════════════════════════════
// RENDER SHOWS
// ═══════════════════════════════════════════════
function renderShows() {
  const grid = document.getElementById('shows-grid');
  grid.innerHTML = '';
  SHOWS.forEach((s, i) => {
    const card = document.createElement('div');
    card.className = 'card';
    const totalEps = s.seasons.reduce((a,b)=>a+b.episodes.length,0);
    card.innerHTML = `<img src="${s.img}" onerror="this.style.opacity='.15'"><div class="info"><div class="title">${s.title}</div><div class="tag tag-show">${s.seasons.length} Season${s.seasons.length>1?'s':''} · ${totalEps} eps</div></div>`;
    card.onclick = () => openShow(i);
    grid.appendChild(card);
  });
}

function openShow(i) {
  selectedShow = SHOWS[i];
  document.getElementById('show-title-head').textContent = selectedShow.title;
  switchView('seasons-view');
  const grid = document.getElementById('seasons-grid'); grid.innerHTML = '';
  selectedShow.seasons.forEach((sea, si) => {
    const c = document.createElement('div'); c.className = 'card';
    c.innerHTML = `<img src="${sea.img||selectedShow.img}" onerror="this.style.opacity='.15'"><div class="info"><div class="title">${sea.name}</div><div class="tag tag-show">${sea.episodes.length} Episodes</div></div>`;
    c.onclick = () => openSeason(si);
    grid.appendChild(c);
  });
}
function backToShows() { selectedShow=null; switchView('shows-view'); }
function openSeason(i) {
  selectedSeason = selectedShow.seasons[i];
  document.getElementById('season-title-head').textContent = selectedShow.title + ' · ' + selectedSeason.name;
  switchView('episodes-view');
  const grid = document.getElementById('eps-grid'); grid.innerHTML = '';
  selectedSeason.episodes.forEach((ep, ei) => {
    const d = document.createElement('div'); d.className = 'ep-item';
    d.innerHTML = `<div><span class="ep-num">EP ${ei+1}</span><span style="font-size:13px">${ep.title}</span></div><div style="color:var(--blue);font-size:18px">▶</div>`;
    d.onclick = () => play(ep.url, ep.title);
    grid.appendChild(d);
  });
}
function backToSeasons() { selectedSeason=null; switchView('seasons-view'); }

// ═══════════════════════════════════════════════
// PLAYER
// ═══════════════════════════════════════════════
function play(url, title) {
  document.getElementById('player-title').textContent = title || 'Playing';
  document.getElementById('game-frame').src = url;
  document.getElementById('player').classList.add('on');
}
function closePlayer() { document.getElementById('player').classList.remove('on'); document.getElementById('game-frame').src=''; }
function fsGame() { const f=document.getElementById('game-frame'); if(f.requestFullscreen)f.requestFullscreen(); }
function playRandom() {
  const all = getAllGames().filter(g => g.url && !g.url.includes('appetize') && !g.url.includes('deepseek') && !g.url.includes('chatgpt') && !g.url.includes('gemini') && !g.url.includes('claude.ai') && !g.url.includes('perplexity') && !g.url.includes('deepai'));
  if (!all.length) return;
  const g = all[Math.floor(Math.random()*all.length)];
  play(g.url, g.title);
}

// ═══════════════════════════════════════════════
// NAV
// ═══════════════════════════════════════════════
function switchView(id) {
  document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  currentView = id;
  const gf = document.getElementById('game-filters');
  gf.style.display = id === 'games-view' ? 'block' : 'none';
}

document.querySelectorAll('.nav').forEach(btn => {
  btn.onclick = () => {
    if (btn.dataset.view) {
      document.querySelectorAll('aside .nav').forEach(n => n.classList.remove('active'));
      btn.classList.add('active');
      if (btn.dataset.view === 'games-view') {
        switchView('games-view'); render();
      } else if (btn.dataset.view === 'shows-view') {
        switchView('shows-view'); renderShows();
      } else if (btn.dataset.view === 'movies-view') {
        switchView('movies-view'); renderMovies();
      } else if (btn.dataset.view === 'chat-view') {
        switchView('chat-view');
      } else {
        switchView(btn.dataset.view);
        if (btn.dataset.view === 'settings-view') { buildColorGrid(); buildBgSwatches(); buildBgGradients(); updateStats(); }
      }
    } else if (btn.dataset.cat) {
      document.querySelectorAll('#game-filters .nav').forEach(n => n.classList.remove('active'));
      btn.classList.add('active');
      currentCat = btn.dataset.cat;
      switchView('games-view'); render();
    }
  };
});

// ═══════════════════════════════════════════════
// FAVORITES
// ═══════════════════════════════════════════════
function toggleFav(id) {
  favs = favs.includes(id) ? favs.filter(f=>f!==id) : [...favs,id];
  localStorage.setItem(FK, JSON.stringify(favs));
  render(); updateStats();
}
function clearFavs() { favs=[]; localStorage.setItem(FK,'[]'); render(); updateStats(); showToast('⭐ Favorites cleared'); }

// ═══════════════════════════════════════════════
// SETTINGS
// ═══════════════════════════════════════════════
function updateStats() {
  document.getElementById('stat-lib').textContent = getAllGames().length;
  document.getElementById('stat-favs').textContent = favs.length;
}

const COLORS = [
  {l:'Blue',c:'#0a84ff'},{l:'Purple',c:'#bf5af2'},{l:'Green',c:'#30d158'},
  {l:'Orange',c:'#ff9f0a'},{l:'Pink',c:'#ff375f'},{l:'Cyan',c:'#5ac8fa'},
  {l:'Yellow',c:'#ffd60a'},{l:'Red',c:'#ff3b30'},{l:'Mint',c:'#63e6be'},
  {l:'Indigo',c:'#5e5ce6'},{l:'Teal',c:'#40c8e0'},{l:'White',c:'#e0e0e0'},
];
const BG_SOLIDS = ['#0a0a0a','#1a1a2e','#0f2027','#1a0533','#0d1b2a','#1b1b1b','#2d1b33','#0a1628','#1a2a1a','#2a1a0a'];
const BG_GRADS  = [
  {l:'Midnight',v:'linear-gradient(135deg,#0f0c29,#302b63,#24243e)'},
  {l:'Ocean',v:'linear-gradient(135deg,#0f2027,#203a43,#2c5364)'},
  {l:'Nebula',v:'linear-gradient(135deg,#1a0533,#6a0572,#c71585)'},
  {l:'Forest',v:'linear-gradient(135deg,#0a2e0a,#1a4a1a,#2d6a2d)'},
  {l:'Lava',v:'linear-gradient(135deg,#200122,#6f0000,#c00)'},
  {l:'Aurora',v:'linear-gradient(135deg,#000428,#004e92,#00c6ff)'},
  {l:'Sunset',v:'linear-gradient(135deg,#1a0000,#6b2737,#ff7043)'},
  {l:'Galaxy',v:'linear-gradient(135deg,#020111,#191654,#43c6ac)'},
];

function buildColorGrid() {
  const cur = loadTheme();
  document.getElementById('color-grid').innerHTML = '';
  COLORS.forEach(t => {
    const b = document.createElement('button');
    b.className = 'color-dot'+(t.c===cur?' on':'');
    b.style.background = t.c; b.title = t.l;
    b.onclick = () => { document.documentElement.style.setProperty('--blue',t.c); saveTheme(t.c); buildColorGrid(); showToast('🎨 '+t.l); };
    document.getElementById('color-grid').appendChild(b);
  });
}
function buildBgSwatches() {
  const cur = loadBg(); document.getElementById('bg-swatches').innerHTML='';
  BG_SOLIDS.forEach(c => {
    const b=document.createElement('button'); b.className='bg-dot'+(cur.v===c?' on':''); b.style.background=c;
    b.onclick=()=>applyBgVal(c); document.getElementById('bg-swatches').appendChild(b);
  });
}
function buildBgGradients() {
  const cur = loadBg(); document.getElementById('bg-gradients').innerHTML='';
  BG_GRADS.forEach(g => {
    const b=document.createElement('button'); b.className='bg-grad'+(cur.v===g.v?' on':''); b.style.background=g.v; b.textContent=g.l;
    b.onclick=()=>applyBgVal(g.v); document.getElementById('bg-gradients').appendChild(b);
  });
}
function applyBgVal(v) {
  const l=document.getElementById('bgLayer'); l.style.background=v; l.classList.add('on');
  saveBg({v}); buildBgSwatches(); buildBgGradients(); showToast('🖼 Background updated');
}
function applyBgCustom(c) { applyBgVal(c); }
function resetBg() {
  const l=document.getElementById('bgLayer'); l.style.background=''; l.classList.remove('on');
  saveBg({}); buildBgSwatches(); buildBgGradients(); showToast('✕ Background cleared');
}
function applyAnim(on) { const s=loadS(); s.noAnim=on; saveS(s); document.body.classList.toggle('no-anim',on); if(on)stopBg(); else if(!loadS().noBg)startBg(); showToast(on?'⏸ Animations off':'▶ Animations on'); }
function applyCursor(on) { const s=loadS(); s.sysCursor=on; saveS(s); document.body.classList.toggle('sys-cursor',on); showToast(on?'🖱 System cursor':'✨ Custom cursor'); }
function applyBgAnim(on) { const s=loadS(); s.noBg=on; saveS(s); if(on)stopBg(); else if(!loadS().noAnim)startBg(); showToast(on?'🌑 Particles off':'✨ Particles on'); }
function applyInvert(on) { const s=loadS(); s.invert=on; saveS(s); document.body.classList.toggle('inverted',on); showToast(on?'🔄 Inverted':'🔄 Normal'); }
function resetAll() {
  saveS({}); saveTheme('#0a84ff'); saveBg({});
  document.documentElement.style.setProperty('--blue','#0a84ff');
  document.body.classList.remove('no-anim','sys-cursor','inverted');
  ['tog-anim','tog-cursor','tog-bg','tog-invert'].forEach(id=>{const el=document.getElementById(id);if(el)el.checked=false;});
  resetBg(); startBg(); buildColorGrid(); showToast('↩️ Reset done');
}
function applyStoredSettings() {
  const s=loadS(); const t=loadTheme(); const bg=loadBg();
  document.documentElement.style.setProperty('--blue',t);
  if(s.noAnim){document.getElementById('tog-anim').checked=true;document.body.classList.add('no-anim');stopBg();}
  if(s.sysCursor){document.getElementById('tog-cursor').checked=true;document.body.classList.add('sys-cursor');}
  if(s.noBg){document.getElementById('tog-bg').checked=true;stopBg();}
  if(s.invert){document.getElementById('tog-invert').checked=true;document.body.classList.add('inverted');}
  if(bg.v){const l=document.getElementById('bgLayer');l.style.background=bg.v;l.classList.add('on');}
}

// ═══════════════════════════════════════════════
// CONFIRM & TOAST
// ═══════════════════════════════════════════════
let _cb = null;
function askConfirm(title, msg, cb) {
  document.getElementById('conf-title').textContent=title;
  document.getElementById('conf-msg').textContent=msg;
  _cb=cb; document.getElementById('confirm').classList.add('on');
}
function closeConfirm() { document.getElementById('confirm').classList.remove('on'); _cb=null; }
document.getElementById('conf-ok').onclick = () => { if(_cb)_cb(); closeConfirm(); };
function showToast(msg) {
  const t=document.getElementById('toast'); t.textContent=msg; t.classList.add('on');
  clearTimeout(t._t); t._t=setTimeout(()=>t.classList.remove('on'),2200);
}

// ═══════════════════════════════════════════════
// BACKGROUND CANVAS
// ═══════════════════════════════════════════════
const canvas=document.getElementById('bgCanvas'),ctx=canvas.getContext('2d');
let pts=[],w,h,bgRun=true,bgFr=null;
function res(){w=canvas.width=innerWidth;h=canvas.height=innerHeight;}
res(); window.onresize=res;
class Pt{constructor(){this.x=Math.random()*w;this.y=Math.random()*h;this.vx=(Math.random()-.5)*.5;this.vy=(Math.random()-.5)*.5;this.r=1+Math.random()*1.5;}upd(){this.x+=this.vx;this.y+=this.vy;if(this.x<0||this.x>w)this.vx*=-1;if(this.y<0||this.y>h)this.vy*=-1;}drw(){ctx.fillStyle='rgba(255,255,255,0.25)';ctx.beginPath();ctx.arc(this.x,this.y,this.r,0,Math.PI*2);ctx.fill();}}
for(let i=0;i<80;i++)pts.push(new Pt());
function bgAnim(){if(!bgRun)return;ctx.clearRect(0,0,w,h);ctx.fillStyle='#000';ctx.fillRect(0,0,w,h);pts.forEach(p=>{p.upd();p.drw();pts.forEach(p2=>{const d=Math.hypot(p.x-p2.x,p.y-p2.y);if(d<100){ctx.strokeStyle=`rgba(255,255,255,${.13-d/550})`;ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(p2.x,p2.y);ctx.stroke();}});});bgFr=requestAnimationFrame(bgAnim);}
function stopBg(){bgRun=false;if(bgFr)cancelAnimationFrame(bgFr);ctx.fillStyle='#000';ctx.fillRect(0,0,w,h);}
function startBg(){if(bgRun)return;bgRun=true;bgAnim();}
bgAnim();

// ═══════════════════════════════════════════════
// CURSOR
// ═══════════════════════════════════════════════
const cur=document.getElementById('cur');
window.addEventListener('mousemove',e=>{cur.style.transform=`translate(${e.clientX}px,${e.clientY}px)`;});
document.addEventListener('mouseover',e=>{
  if(e.target.closest('.rand-btn,.pbtn.rand'))document.body.classList.add('r-hover');
  else if(e.target.closest('.card,.nav,button,input,.ep-item,.tog,.bg-dot,.bg-grad,.color-dot'))document.body.classList.add('g-hover');
});
document.addEventListener('mouseout',()=>document.body.classList.remove('g-hover','r-hover'));

document.getElementById('search').oninput = render;

// ═══════════════════════════════════════════════
// BOOT
// ═══════════════════════════════════════════════
applyStoredSettings();
render();
updateStats();
loadZones();

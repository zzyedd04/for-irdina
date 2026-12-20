/* =====================================================================
   ✏️ CONFIG
   ===================================================================== */
const CONFIG = {
  groomName: 'Ahza',                               // nama abang
  music: 'assets/music/background-music.mp3',      // optional
  musicVolume: 0.5
};
const PHOTOS = [{"src":"assets/images/photo-01.jpg","w":720,"h":1080},{"src":"assets/images/photo-02.jpg","w":720,"h":1080},{"src":"assets/images/photo-03.jpg","w":720,"h":1080},{"src":"assets/images/photo-04.jpg","w":853,"h":1280},{"src":"assets/images/photo-05.jpg","w":720,"h":1080},{"src":"assets/images/photo-06.jpg","w":853,"h":1280},{"src":"assets/images/photo-07.jpg","w":720,"h":1080},{"src":"assets/images/photo-08.jpg","w":720,"h":1080},{"src":"assets/images/photo-09.jpg","w":853,"h":1280},{"src":"assets/images/photo-10.jpg","w":720,"h":1080},{"src":"assets/images/photo-11.jpg","w":720,"h":1080},{"src":"assets/images/photo-12.jpg","w":720,"h":1080},{"src":"assets/images/photo-13.jpg","w":720,"h":1080},{"src":"assets/images/photo-14.jpg","w":960,"h":1280},{"src":"assets/images/photo-15.jpg","w":1280,"h":853}];

/* =====================================================================
   HELPERS
   ===================================================================== */
const $  = (s, r=document) => r.querySelector(s);
const $$ = (s, r=document) => [...r.querySelectorAll(s)];
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const wait = ms => new Promise(r => setTimeout(r, ms));
const rnd = (a,b) => a + Math.random()*(b-a);
const clamp = (v,a,b) => Math.max(a, Math.min(b, v));

$$('[data-groom]').forEach(e => e.textContent = CONFIG.groomName);
document.title = 'For Irdina — Congratulations on Your Engagement';

// stable viewport height on phones (address bar)
function setVH(){ document.documentElement.style.setProperty('--vh', innerHeight + 'px'); }
setVH(); addEventListener('resize', () => { if(Math.abs(innerHeight - (+document.documentElement.dataset.h||0)) > 80){ document.documentElement.dataset.h = innerHeight; setVH(); } });
document.documentElement.dataset.h = innerHeight;

// twinkling stars on the gate
(() => {
  const box = $('#gateStars');
  for(let i=0;i<26;i++){
    const s = document.createElement('i');
    s.style.left = rnd(0,100)+'%'; s.style.top = rnd(0,100)+'%';
    s.style.animationDelay = (-rnd(0,4))+'s'; s.style.animationDuration = rnd(2.6,5)+'s';
    box.appendChild(s);
  }
})();

// ribbon text
(() => {
  const unit = ['Congratulations Irdina','✦','Happy Engagement','✦','Two Hearts, One Promise','✦'];
  const html = unit.map(t => t==='✦' ? '<i>✦</i>' : `<span>${t}</span>`).join('');
  $('#ribbon').innerHTML = html.repeat(6);
})();

/* =====================================================================
   SCROLL LOCK (lightbox) — keeps scroll position
   ===================================================================== */
let lockY = 0, lockCount = 0;
function lockScroll(){
  if(lockCount++ > 0) return;
  lockY = scrollY;
  document.body.style.cssText += `;position:fixed;top:-${lockY}px;width:100%`;
}
function unlockScroll(){
  if(--lockCount > 0) return;
  lockCount = 0;
  const b = document.body.style; b.position = ''; b.top = ''; b.width = '';
  scrollTo({top:lockY, behavior:'instant'});
}

/* =====================================================================
   AMBIENT FX — petals, gold dust, confetti
   ===================================================================== */
const fx = (() => {
  const cv = $('#fx'), cx = cv.getContext('2d');
  let W=0,H=0,dpr=1,parts=[],running=false,last=0,rainUntil=0;
  const PETAL = ['#7B2639','#B77B83','#681C2D','#c98a92','#8f3045'];
  const CONF  = ['#D6B77A','#E9D2A0','#FFF9F2','#B77B83','#7B2639'];
  function resize(){ dpr = Math.min(devicePixelRatio||1, 2); W = innerWidth; H = innerHeight; cv.width = W*dpr; cv.height = H*dpr; cx.setTransform(dpr,0,0,dpr,0,0); }
  function petal(top){ return {k:'p',amb:1,x:rnd(0,W),y:top?rnd(-60,-10):rnd(-20,H),s:rnd(6,11),vy:rnd(20,44),vx:rnd(-8,10),rot:rnd(0,6.28),vr:rnd(-1.2,1.2),fl:rnd(0,6.28),vf:rnd(1.5,3.5),sw:rnd(0,6.28),ss:rnd(.5,1.2),sa:rnd(14,32),col:PETAL[(Math.random()*PETAL.length)|0],a:rnd(.35,.7)}; }
  function dust(){ return {k:'d',amb:1,x:rnd(0,W),y:rnd(0,H),s:rnd(1,2.4),vy:rnd(-10,-3),vx:rnd(-3,3),tw:rnd(0,6.28),vt:rnd(1,2.4)}; }
  function seed(){ parts = parts.filter(p => !p.amb); if(reduceMotion) return; const np = W<600?9:16, nd = W<600?14:28; for(let i=0;i<np;i++) parts.push(petal(false)); for(let i=0;i<nd;i++) parts.push(dust()); }
  function burst(){
    const n = W<600 ? 90 : 170;
    for(let i=0;i<n;i++){
      const left = i%2===0, ang = (left?-60:-120)*Math.PI/180 + rnd(-.45,.45), sp = rnd(420,950);
      parts.push({k:'c',x:left?W*.06:W*.94,y:H*.95,vx:Math.cos(ang)*sp,vy:Math.sin(ang)*sp,w:rnd(5,9),h:rnd(8,15),rot:rnd(0,6.28),vr:rnd(-9,9),tilt:rnd(0,6.28),vt:rnd(4,9),col:CONF[(Math.random()*CONF.length)|0],life:rnd(3,5),age:0});
    }
    for(let i=0;i<60;i++){ const a = rnd(0,6.283), sp = rnd(60,240); parts.push({k:'s',x:W/2,y:H*.45,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,s:rnd(1.2,2.8),life:rnd(1.2,2.4),age:0}); }
  }
  function rain(ms){ rainUntil = performance.now()+ms; }
  function frame(t){
    if(!running) return;
    const dt = Math.min((t-last)/1000,.05); last = t;
    cx.clearRect(0,0,W,H);
    if(rainUntil>t && parts.length<380){
      for(let i=0;i<2;i++){ const p = petal(true); p.amb = 0; p.a = rnd(.6,.95); p.s = rnd(7,13); p.vy = rnd(60,120); parts.push(p); }
      if(Math.random()<.5) parts.push({k:'c',x:rnd(0,W),y:-12,vx:rnd(-30,30),vy:rnd(80,160),w:rnd(4,7),h:rnd(7,12),rot:rnd(0,6.28),vr:rnd(-6,6),tilt:rnd(0,6.28),vt:rnd(3,7),col:'#D6B77A',life:8,age:0,soft:1});
    }
    for(let i=parts.length-1;i>=0;i--){
      const p = parts[i];
      if(p.k==='p'){
        p.sw += p.ss*dt; p.fl += p.vf*dt; p.y += p.vy*dt; p.x += (p.vx+Math.cos(p.sw)*p.sa)*dt; p.rot += p.vr*dt;
        if(p.y>H+30){ if(p.amb){ Object.assign(p, petal(true)); } else { parts.splice(i,1); continue; } }
        if(p.x<-40) p.x = W+30; else if(p.x>W+40) p.x = -30;
        cx.save(); cx.translate(p.x,p.y); cx.rotate(p.rot); cx.scale(1,.55+.45*Math.cos(p.fl)); cx.globalAlpha = p.a; cx.fillStyle = p.col;
        const s = p.s; cx.beginPath(); cx.moveTo(0,-s); cx.bezierCurveTo(s*.95,-s*.55,s*.8,s*.55,0,s); cx.bezierCurveTo(-s*.8,s*.55,-s*.95,-s*.55,0,-s); cx.fill(); cx.restore();
      } else if(p.k==='d'){
        p.tw += p.vt*dt; p.y += p.vy*dt; p.x += p.vx*dt; if(p.y<-10){ p.y = H+10; p.x = rnd(0,W); }
        const a = .25+.5*Math.abs(Math.sin(p.tw));
        cx.globalAlpha = a*.35; cx.fillStyle = '#D6B77A'; cx.beginPath(); cx.arc(p.x,p.y,p.s*2.6,0,6.283); cx.fill();
        cx.globalAlpha = a; cx.fillStyle = '#F0DDB0'; cx.beginPath(); cx.arc(p.x,p.y,p.s,0,6.283); cx.fill();
      } else if(p.k==='c'){
        p.age += dt;
        if(!p.soft){ p.vy += 900*dt; p.vx *= (1-1.6*dt); p.vy *= (1-.9*dt); } else p.vy += 40*dt;
        p.x += p.vx*dt; p.y += p.vy*dt; p.rot += p.vr*dt; p.tilt += p.vt*dt;
        if(p.age>p.life || p.y>H+30){ parts.splice(i,1); continue; }
        cx.save(); cx.translate(p.x,p.y); cx.rotate(p.rot); cx.scale(1,Math.cos(p.tilt)); cx.globalAlpha = Math.max(0,Math.min(1,(p.life-p.age)/.8)); cx.fillStyle = p.col; cx.fillRect(-p.w/2,-p.h/2,p.w,p.h); cx.restore();
      } else if(p.k==='s'){
        p.age += dt; p.vx *= (1-2.2*dt); p.vy *= (1-2.2*dt); p.vy += 40*dt; p.x += p.vx*dt; p.y += p.vy*dt;
        if(p.age>p.life){ parts.splice(i,1); continue; }
        const a = 1-p.age/p.life;
        cx.globalAlpha = a*.4; cx.fillStyle = '#D6B77A'; cx.beginPath(); cx.arc(p.x,p.y,p.s*3,0,6.283); cx.fill();
        cx.globalAlpha = a; cx.fillStyle = '#FFF3CF'; cx.beginPath(); cx.arc(p.x,p.y,p.s,0,6.283); cx.fill();
      }
    }
    cx.globalAlpha = 1;
    requestAnimationFrame(frame);
  }
  function start(){ if(running) return; resize(); seed(); running = true; last = performance.now(); requestAnimationFrame(frame); }
  addEventListener('resize', () => { if(running){ resize(); seed(); } });
  document.addEventListener('visibilitychange', () => { if(document.hidden) running = false; else if(cv.isConnected && started){ running = true; last = performance.now(); requestAnimationFrame(frame); } });
  let started = false;
  return {start(){ started = true; start(); }, burst, rain};
})();

/* =====================================================================
   BLOOM — realistic roses burst out of the envelope (canvas, GPU-friendly)
   ===================================================================== */
const bloom = (() => {
  const cv = $('#bloom'), cx = cv.getContext('2d');
  let sprites = [], spriteJobs = [], W=0,H=0,dpr=1, raf=0;

  function mulberry32(a){ return function(){ a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a>>>15, 1|a); t = t + Math.imul(t ^ t>>>7, 61|t) ^ t; return ((t ^ t>>>14)>>>0)/4294967296; }; }
  function shade(hex, amt){
    amt = clamp(amt,-1,1); const n = parseInt(hex.slice(1),16); let r = n>>16, g = (n>>8)&255, b = n&255;
    const tg = amt<0?0:255, p = Math.abs(amt);
    return `rgb(${Math.round((tg-r)*p+r)},${Math.round((tg-g)*p+g)},${Math.round((tg-b)*p+b)})`;
  }
  function petal(ctx, cx0, cy0, ang, r0, L, Wd, base, rng, depth){
    ctx.save(); ctx.translate(cx0,cy0); ctx.rotate(ang); ctx.translate(0,-r0);
    const path = new Path2D();
    path.moveTo(0,0);
    path.bezierCurveTo(-Wd*.95,-L*.10,-Wd*1.15,-L*.80,-Wd*.30,-L*.99);
    path.quadraticCurveTo(0,-L*1.07,Wd*.30,-L*.99);
    path.bezierCurveTo(Wd*1.15,-L*.80,Wd*.95,-L*.10,0,0);
    path.closePath();
    const j = (rng()-.5)*.12, g = ctx.createLinearGradient(0,0,0,-L);
    g.addColorStop(0, shade(base,-.55-depth*.05)); g.addColorStop(.35, shade(base,-.2-depth*.03+j)); g.addColorStop(.8, shade(base,.02+j)); g.addColorStop(1, shade(base,.26));
    ctx.shadowColor = 'rgba(70,0,25,.38)'; ctx.shadowBlur = L*.13; ctx.shadowOffsetY = L*.035;
    ctx.fillStyle = g; ctx.fill(path); ctx.shadowColor = 'transparent';
    ctx.save(); ctx.clip(path);
    const g2 = ctx.createLinearGradient(-Wd,0,Wd,0);
    g2.addColorStop(0,'rgba(0,0,0,.20)'); g2.addColorStop(.28,'rgba(0,0,0,0)'); g2.addColorStop(.72,'rgba(255,255,255,.07)'); g2.addColorStop(1,'rgba(0,0,0,.16)');
    ctx.fillStyle = g2; ctx.fillRect(-Wd*1.3,-L*1.2,Wd*2.6,L*1.3);
    const g3 = ctx.createRadialGradient(0,-L*.98,0,0,-L*.98,Wd*.95);
    g3.addColorStop(0,'rgba(255,255,255,.5)'); g3.addColorStop(1,'rgba(255,255,255,0)');
    ctx.fillStyle = g3; ctx.fillRect(-Wd*1.3,-L*1.2,Wd*2.6,L*1.3);
    ctx.restore(); ctx.restore();
  }
  function rose(size, base, seed){
    const c = document.createElement('canvas'); c.width = c.height = size;
    const ctx = c.getContext('2d'), rng = mulberry32(seed), m = size/2, R = size*.41;
    [{n:7,r0:.16,L:1,W:.46},{n:6,r0:.12,L:.8,W:.40},{n:5,r0:.09,L:.62,W:.33},{n:4,r0:.06,L:.45,W:.26},{n:3,r0:.03,L:.30,W:.19}].forEach((ly,li) => {
      const off = rng()*6.283;
      for(let i=0;i<ly.n;i++) petal(ctx,m,m, off+i*(6.283/ly.n)+(rng()-.5)*.25, ly.r0*R, ly.L*R*(.93+rng()*.14), ly.W*R*(.92+rng()*.16), base, rng, li);
    });
    const cg = ctx.createRadialGradient(m,m,0,m,m,R*.18); cg.addColorStop(0,shade(base,-.68)); cg.addColorStop(1,shade(base,-.32));
    ctx.fillStyle = cg; ctx.beginPath(); ctx.arc(m,m,R*.18,0,6.283); ctx.fill();
    return c;
  }
  function blossom(size, base, seed){
    const c = document.createElement('canvas'); c.width = c.height = size;
    const ctx = c.getContext('2d'), rng = mulberry32(seed), m = size/2, R = size*.42;
    const off = rng()*6.283;
    for(let i=0;i<5;i++) petal(ctx,m,m, off+i*(6.283/5), R*.04, R, R*.62, base, rng, 0);
    const g = ctx.createRadialGradient(m,m,0,m,m,R*.2); g.addColorStop(0,'#fff2c4'); g.addColorStop(1,'#d9a94a');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(m,m,R*.13,0,6.283); ctx.fill();
    ctx.fillStyle = '#8a5a14';
    for(let i=0;i<9;i++){ const a = i/9*6.283; ctx.beginPath(); ctx.arc(m+Math.cos(a)*R*.2, m+Math.sin(a)*R*.2, R*.022, 0, 6.283); ctx.fill(); }
    return c;
  }
  function planJobs(){
    // matches the colours in the photos: deep reds, hot pinks, blush, cream
    const size = 220; let seed = 11;
    const plan = [['#b3122f',4,'r'],['#c4162f',3,'r'],['#8e1530',2,'r'],['#e0577d',3,'r'],['#f2a3b5',3,'r'],['#f7c9d3',2,'r'],['#fbe9dc',3,'r'],
                  ['#e8748f',2,'b'],['#f6c1d3',2,'b'],['#c4162f',2,'b'],['#fbe9dc',1,'b']];
    plan.forEach(([col,n,type]) => { for(let i=0;i<n;i++){ const s = seed += 7; spriteJobs.push(() => sprites.push(type==='r' ? rose(size,col,s) : blossom(size,col,s))); } });
  }
  function prewarm(){
    planJobs();
    (function step(){ const j = spriteJobs.shift(); if(!j) return; try{ j(); }catch(e){ console.warn(e); } setTimeout(step, 24); })();
  }
  function ensure(){ while(spriteJobs.length){ try{ spriteJobs.shift()(); }catch(e){ console.warn(e); } } }

  function simple(size, col){
    const c = document.createElement('canvas'); c.width = c.height = size; const x = c.getContext('2d'), m = size/2;
    for(let i=0;i<8;i++){ x.save(); x.translate(m,m); x.rotate(i*Math.PI/4); x.fillStyle = col; x.beginPath(); x.ellipse(0,-size*.24,size*.13,size*.22,0,0,6.283); x.fill(); x.restore(); }
    x.fillStyle = '#fff2c4'; x.beginPath(); x.arc(m,m,size*.08,0,6.283); x.fill(); return c;
  }
  const easeOutCubic = p => 1 - Math.pow(1-p,3);
  const easeOutBack = p => { const c1 = 1.5, c3 = c1+1; return 1 + c3*Math.pow(p-1,3) + c1*Math.pow(p-1,2); };

  function run(ox, oy, onFull, onDone){
    ensure();
    if(!sprites.length) sprites.push(simple(220,'#e0577d'), simple(220,'#f2a3b5'), simple(220,'#b3122f'), simple(220,'#fbe9dc'));
    dpr = Math.min(devicePixelRatio||1, 1.5); W = innerWidth; H = innerHeight;
    cv.width = W*dpr; cv.height = H*dpr; cx.setTransform(dpr,0,0,dpr,0,0); cv.style.display = 'block';

    const base = clamp(W/3.1, 105, 190);
    const step = base*.84;
    const cols = Math.ceil(W/step)+1, rows = Math.ceil(H/step)+1;
    const list = [];
    for(let i=0;i<cols;i++) for(let j=0;j<rows;j++) list.push({x:(i/(cols-1))*W + rnd(-.3,.3)*step, y:(j/(rows-1))*H + rnd(-.3,.3)*step});
    for(let k=0;k<Math.round(cols*rows*.35);k++) list.push({x:rnd(0,W), y:rnd(0,H)});
    list.forEach(t => t.d = Math.hypot(t.x-ox, t.y-oy));
    list.sort((a,b) => a.d-b.d);
    const maxD = list[list.length-1].d || 1;

    const T_GROW = 2.7, T_FULL = 3.35, FALL_AT = T_FULL + .25;
    const fl = list.map(t => {
      const size = base*rnd(.95,1.55);
      return {
        spr: sprites[(Math.random()*sprites.length)|0], size, x1:t.x, y1:t.y,
        r0: rnd(-.6,.6), r1: rnd(-3.2,3.2),
        delay: (t.d/maxD)*1.45 + rnd(0,.2), dur: rnd(1.0,1.35), arc: rnd(50,130)*(oy>H*.5?1:1),
        fd: (t.y/H)*.75 + rnd(0,.25), vy: rnd(-120,40), vr: rnd(-3,3),
        z: Math.random()
      };
    }).sort((a,b) => a.z-b.z);

    let t0 = 0, fullFired = false, fallStarted = false;
    const g = 2300*(H/800);

    function frame(now){
      if(!t0) t0 = now;
      const t = (now-t0)/1000;
      cx.clearRect(0,0,W,H);

      // backdrop that fills the gaps between roses
      let bgA = clamp((t-.5)/1.7, 0, 1);
      if(t > FALL_AT) bgA = 1 - clamp((t-FALL_AT)/.9, 0, 1);
      if(bgA > 0){
        const gr = cx.createRadialGradient(W/2,H*.45,0,W/2,H*.45,Math.max(W,H)*.75);
        gr.addColorStop(0,'#8a2a40'); gr.addColorStop(1,'#4A101D');
        cx.globalAlpha = bgA; cx.fillStyle = gr; cx.fillRect(0,0,W,H); cx.globalAlpha = 1;
      }

      if(!fullFired && t >= T_FULL){ fullFired = true; onFull && onFull(); }
      if(t >= FALL_AT) fallStarted = true;

      let alive = 0;
      for(const f of fl){
        let x, y, s, rot, a = 1;
        if(!fallStarted || t < FALL_AT + f.fd){
          const p = clamp((t-f.delay)/f.dur, 0, 1);
          if(p <= 0) { alive++; continue; }
          const e = easeOutCubic(p);
          x = ox + (f.x1-ox)*e; y = oy + (f.y1-oy)*e - Math.sin(p*Math.PI)*f.arc;
          s = f.size*clamp(easeOutBack(p),0,1.12); rot = f.r0 + (f.r1-f.r0)*e; a = clamp(p*5,0,1);
          // gentle idle float once landed
          if(p >= 1){ const w = t*1.4 + f.z*20; x += Math.sin(w)*2.2; y += Math.cos(w*.8)*2.2; }
          f.fx = x; f.fy = y; f.fs = s; f.fr = rot;
          alive++;
        } else {
          const ft = t - (FALL_AT + f.fd);
          x = f.fx + Math.sin(ft*2+f.z*9)*10; y = f.fy + f.vy*ft + .5*g*ft*ft; s = f.fs; rot = f.fr + f.vr*ft;
          if(y - s > H) continue;
          alive++;
        }
        cx.save(); cx.translate(x,y); cx.rotate(rot); cx.globalAlpha = a; cx.drawImage(f.spr, -s/2, -s/2, s, s); cx.restore();
      }
      if(fallStarted && alive === 0){ cv.style.display = 'none'; cx.clearRect(0,0,W,H); onDone && onDone(); return; }
      raf = requestAnimationFrame(frame);
    }
    raf = requestAnimationFrame(frame);
    return () => { cancelAnimationFrame(raf); cv.style.display = 'none'; };
  }
  return {prewarm, run, get ready(){ return sprites.length; }};
})();
setTimeout(() => bloom.prewarm(), 200);

/* =====================================================================
   MUSIC (starts only after the visitor taps the envelope)
   ===================================================================== */
const bgm = $('#bgm'), musicBtn = $('#music');
let musicOK = true, userPaused = false;
bgm.src = CONFIG.music;
bgm.addEventListener('error', () => { musicOK = false; musicBtn.classList.remove('avail'); });
bgm.addEventListener('canplay', () => { if(musicOK) musicBtn.classList.add('avail'); }, {once:true});
bgm.addEventListener('play',  () => musicBtn.classList.add('playing'));
bgm.addEventListener('pause', () => musicBtn.classList.remove('playing'));
function fadeTo(v, ms=1800){ const f = bgm.volume, t0 = performance.now(); (function s(t){ const k = Math.min(1,(t-t0)/ms); bgm.volume = f+(v-f)*k; if(k<1) requestAnimationFrame(s); })(t0); }
function startMusic(){ if(!musicOK || userPaused) return; bgm.preload = 'auto'; bgm.volume = 0; const p = bgm.play(); if(p && p.then) p.then(() => fadeTo(CONFIG.musicVolume)).catch(() => {}); }
musicBtn.addEventListener('click', () => {
  if(bgm.paused){ userPaused = false; bgm.volume = CONFIG.musicVolume; bgm.play().catch(()=>{}); }
  else { userPaused = true; bgm.pause(); }
});

/* =====================================================================
   ENVELOPE → BLOOM → HERO
   ===================================================================== */
const gate = $('#gate'), env = $('#env'), hero = $('.hero');
let opened = false;

$('#envBtn').addEventListener('click', async () => {
  if(opened) return;
  opened = true;
  $('.gate-hint').style.visibility = 'hidden';
  startMusic();
  fx.start();
  env.classList.add('open');

  await wait(600);
  const r = env.getBoundingClientRect();
  const cap = $('#bloomCap');
  let cancel = null, finished = false;
  const showScene = () => { gate.style.display = 'none'; document.body.classList.add('ready'); hero.classList.add('revealed'); cap.classList.remove('show'); };
  const finish = () => { if(finished) return; finished = true; showScene(); document.body.classList.remove('locked'); if(cancel) cancel(); };
  setTimeout(() => cap.classList.add('show'), 1900);
  try{
    cancel = bloom.run(r.left + r.width/2, r.top + r.height*.30, showScene, finish);
  }catch(err){ console.warn(err); finish(); }
  setTimeout(finish, 11000); // safety net
});

/* =====================================================================
   PARALLAX
   ===================================================================== */
const heroPar = $('#heroPar'), parEls = $$('[data-par]');
let ticking = false;
function parallax(){
  ticking = false;
  const y = scrollY;
  if(y < innerHeight*1.2) heroPar.style.transform = `translate3d(0,${y*.14}px,0)`;
  parEls.forEach(el => {
    const r = el.getBoundingClientRect();
    if(r.bottom < -100 || r.top > innerHeight+100) return;
    el.style.transform = `translate3d(0,${(r.top + r.height/2 - innerHeight/2)*parseFloat(el.dataset.par)}px,0)`;
  });
}
if(!reduceMotion) addEventListener('scroll', () => { if(!ticking){ ticking = true; requestAnimationFrame(parallax); } }, {passive:true});

/* =====================================================================
   SCROLL REVEAL
   ===================================================================== */
$$('.split').forEach(el => {
  const words = el.textContent.trim().split(/\s+/);
  el.textContent = '';
  words.forEach((w,i) => { const s = document.createElement('span'); s.className = 'word'; s.style.setProperty('--i', i); s.textContent = w; el.appendChild(s); el.appendChild(document.createTextNode(' ')); });
});
const io = new IntersectionObserver(es => es.forEach(e => {
  if(!e.isIntersecting) return;
  e.target.classList.add('in');
  if(e.target.classList.contains('split')) $$('.word', e.target).forEach(w => w.classList.add('in'));
  io.unobserve(e.target);
}), {threshold:.15, rootMargin:'0px 0px -6% 0px'});
$$('.rv, .split, .paper').forEach(el => io.observe(el));

/* =====================================================================
   GALLERY (scrapbook wall) + LIGHTBOX
   ===================================================================== */
const wall = $('#wall');
const rots = [-1.8, 1.4, -.8, 2, -1.4, .9, -2, 1.1];
const items = PHOTOS.map((p,i) => {
  const fig = document.createElement('figure');
  fig.className = 'shot' + (i%3===1 ? ' pol' : '') + (i%4===0 ? ' tape' : '');
  fig.style.setProperty('--r', rots[i%rots.length] + 'deg');
  const b = document.createElement('button'); b.type = 'button'; b.setAttribute('aria-label', `Open photo ${i+1} of ${PHOTOS.length}`);
  const im = new Image(); im.src = p.src; im.width = p.w; im.height = p.h; im.alt = `Memory ${i+1}`; im.loading = 'lazy'; im.decoding = 'async';
  b.appendChild(im); fig.appendChild(b); wall.appendChild(fig);
  b.addEventListener('click', () => openLB(i));
  return fig;
});
const gio = new IntersectionObserver(es => es.forEach(e => {
  if(!e.isIntersecting) return;
  const el = e.target; el.style.setProperty('--d', (Math.random()*.18) + 's'); el.classList.add('in'); gio.unobserve(el);
}), {threshold:.08, rootMargin:'0px 0px -4% 0px'});
function observeShots(){ items.forEach(f => { f.classList.remove('in'); gio.observe(f); }); }
observeShots();

const lb = $('#lb'), lbImg = $('#lbImg'), lbCount = $('#lbCount');
let cur = 0, lastFocus = null;
function show(i){
  cur = (i + PHOTOS.length) % PHOTOS.length;
  lbImg.classList.add('out');
  const n = new Image();
  n.onload = () => { lbImg.src = n.src; lbImg.alt = `Memory ${cur+1}`; requestAnimationFrame(() => lbImg.classList.remove('out')); };
  n.src = PHOTOS[cur].src;
  lbCount.textContent = `${cur+1} / ${PHOTOS.length}`;
  [1,-1].forEach(d => { new Image().src = PHOTOS[(cur+d+PHOTOS.length)%PHOTOS.length].src; });
}
function openLB(i){ lastFocus = document.activeElement; lockScroll(); lb.classList.add('open'); lb.setAttribute('aria-hidden','false'); show(i); $('#lbClose').focus({preventScroll:true}); }
function closeLB(){ lb.classList.remove('open'); lb.setAttribute('aria-hidden','true'); unlockScroll(); if(lastFocus) lastFocus.focus({preventScroll:true}); }
$('#lbClose').addEventListener('click', closeLB);
$('#lbPrev').addEventListener('click', () => show(cur-1));
$('#lbNext').addEventListener('click', () => show(cur+1));
lb.addEventListener('click', e => { if(e.target === lb || e.target.classList.contains('lb-stage')) closeLB(); });
document.addEventListener('keydown', e => {
  if(!lb.classList.contains('open')) return;
  if(e.key === 'Escape') closeLB();
  else if(e.key === 'ArrowRight') show(cur+1);
  else if(e.key === 'ArrowLeft') show(cur-1);
  else if(e.key === 'Tab'){ const f = $$('button', lb), a = f[0], z = f[f.length-1]; if(e.shiftKey && document.activeElement === a){ e.preventDefault(); z.focus(); } else if(!e.shiftKey && document.activeElement === z){ e.preventDefault(); a.focus(); } }
});
let tx = 0, ty = 0;
lb.addEventListener('touchstart', e => { tx = e.touches[0].clientX; ty = e.touches[0].clientY; }, {passive:true});
lb.addEventListener('touchend', e => { const dx = e.changedTouches[0].clientX - tx, dy = e.changedTouches[0].clientY - ty; if(Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) show(dx < 0 ? cur+1 : cur-1); }, {passive:true});

/* =====================================================================
   FINAL SURPRISE + REPLAY
   ===================================================================== */
const cta = $('#cta'), reveal = $('#reveal');
cta.addEventListener('click', () => {
  cta.classList.add('done'); reveal.classList.add('show');
  fx.start(); fx.burst(); fx.rain(6500);
  setTimeout(() => reveal.scrollIntoView({behavior: reduceMotion ? 'auto' : 'smooth', block:'center'}), 500);
});
$('#replay').addEventListener('click', () => {
  scrollTo({top:0, behavior:'instant'});
  document.body.classList.remove('ready'); document.body.classList.add('locked');
  hero.classList.remove('revealed');
  reveal.classList.remove('show'); cta.classList.remove('done');
  opened = false; env.classList.remove('open');
  gate.style.display = ''; $('.gate-hint').style.visibility = '';
  $$('.rv.in, .paper.in').forEach(el => { el.classList.remove('in'); io.observe(el); });
  $$('.split').forEach(el => { el.classList.remove('in'); $$('.word', el).forEach(w => w.classList.remove('in')); io.observe(el); });
  observeShots();
});

/* =====================================================================
   TAP SPARKLES (gold, subtle)
   ===================================================================== */
document.addEventListener('pointerdown', e => {
  if(lb.classList.contains('open')) return;
  for(let i=0;i<5;i++){
    const s = document.createElement('span'); s.className = 'tapspark'; s.textContent = i%2 ? '✦' : '✧';
    s.style.left = e.clientX+'px'; s.style.top = e.clientY+'px';
    s.style.setProperty('--tx', rnd(-46,46)+'px'); s.style.setProperty('--ty', rnd(-60,-14)+'px'); s.style.fontSize = rnd(10,18)+'px';
    document.body.appendChild(s); setTimeout(() => s.remove(), 950);
  }
}, {passive:true});

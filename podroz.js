(() => {
  'use strict';
  const hero = document.querySelector('.hero');
  const get = selector => hero.querySelector(selector);
  const sceneSwitch = get('.switch-art');
  const motion = get('.motion');
  const book = get('.magic-book');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const canvas = get('.airmail');
  const context = canvas.getContext('2d');
  const url = new URL(location.href);
  let onGlobe = url.searchParams.get('scena') !== 'paszport';
  let muted = false, inView = true, ready = false;
  let frame = 0, started = 0, pausedAt = 0, drawing = false;
  try { muted = localStorage.getItem('plin:motion') === 'off'; } catch {}

  // The paths, canvas and resting stamps use the same coordinate system.
  // (500,85) lies on the upper fold of the passport.
  const layout = [
    [1, 49,224, 87,-18], [3,115,106,65, 14], [2,202,48,90,-14], [4,338,53,58,14],
    [5,667,42,63,-13], [7,784,72,91,16], [6,884,123,60,-15], [8,950,229,90,17]
  ];
  const shelf = get('.souvenirs');
  const rest = layout.map(([id,x,y,w,a],i)=>{
    const holder = document.createElement('span');
    const image = new Image(120,100);
    image.alt = '';
    image.src = 'assets/znaczki/'+id+'.svg';
    holder.style.cssText = 'left:'+x/10+'%;top:'+y/2.6+'%;width:'+w/10+
       '%;--slant:'+a+'deg;--time:'+(3+i%3*.55)+'s;--phase:'+(-i*.65)+'s';
    holder.append(image);
    shelf.append(holder);
    return {image,holder,x,y,w,a:a*Math.PI/180};
  });
  const sheets = rest.map(s=>s.image);
  const fixed = rest.map(({x,y,w,a,image},i)=>({
    x,y,w,a,image, stay:true, delay:80+Math.abs(3.5-i)*104, duration:1050+Math.abs(x-500)*1.57,
    height: Math.max(50, (y-45)*.85),spin: Math.sign(x-500)*1.28
  }));
  function letter(i) {
    const sign = i%2 ? 1 : -1;
    const lane = Math.random();
    return {image:sheets[(i*5)%sheets.length],x:500+sign*(286+lane*204),
      y:105+lane*234+Math.random()*38, w:14+Math.random()*29,
      delay:36*i+Math.random()*45, duration:1200+Math.random()*1000,
      height:58+lane*87+Math.random()*28,a:sign*(Math.random()-.5),
      spin:sign*(2+Math.random()*4)};
  }
  let letters = [], dust = [];
  // Rasterize each tiny illustration once. The burst reuses these eight surfaces.
  function cacheStamps(){
    for(const [i,image] of sheets.entries()){
      const sprite=document.createElement('canvas');
      sprite.width=216;sprite.height=180;
      const paint=sprite.getContext?.('2d');
      if(!paint)continue;
      paint.drawImage(image,0,0,sprite.width,sprite.height);
      fixed[i].image=sheets[i]=sprite;
    }
  }
  function setupCanvas(){
    if(!context || !onGlobe)return;
    const scale = Math.min(2,window.devicePixelRatio || 1);
    const w = Math.max(1,Math.round(canvas.clientWidth*scale));
    const h = Math.max(1,Math.round(canvas.clientHeight*scale));
    if(canvas.width!==w || canvas.height!==h){canvas.width=w; canvas.height=h;}
    context.setTransform(w/1440,0,0,h/620,220*w/1440,100*h/620);
  }
  function particle(){
    const side = Math.random()<.5 ? 1:-1;
    return {x:(.08+Math.random())*395*side,y:45+Math.random()*96,
      size:1+3.9*Math.random()**3,delay:Math.random()*3350,duration:600+Math.random()*1150};
  }
  function paint(now){
    frame=0;
    const t=now-started;
    const ctx=context;
    ctx.clearRect(-220,-100,1440,620);
    let active=false;
    for(const l of letters){
      const f=(t-l.delay)/l.duration;
      if(f>=1){
        if(l.stay)l.node.style.opacity='';
        continue;
      }
      active=true;
      if(f<=0)continue;
      const p=1-(1-f)**(l.stay?2.45:1.75);
      const x=500+(l.x-500)*p;
      const y=85+(l.y-85)*p-4*l.height*p*(1-p);
      const k=l.stay ? 1 : Math.sin(Math.PI*f);
      const w=l.w*(.14+.86*Math.min(1,f*3))*(l.stay?1:.64+.36*k);
      ctx.save();
      ctx.translate(x,y);
      ctx.rotate(l.a+l.spin*(1-p));
      if(!l.stay)ctx.scale(.28+.72*Math.abs(Math.cos(f*l.spin)),1);
      const ceiling = Math.min(1,Math.max(0,(y+22)/56));
      ctx.globalAlpha=l.stay ? Math.min(1,f*6) : k*.92*ceiling;
      ctx.drawImage(l.image,-w*.5,-w*5/12,w,w*5/6);
      ctx.restore();
    }
    for(const d of dust){
      const p=(t-d.delay)/d.duration;
      if(p<0||p>=1)continue;
      const x=500+d.x*p, y=85-d.y*Math.sin(p*2.7)+36*p;
      ctx.globalAlpha=Math.sin(p*Math.PI)*.98;
      ctx.fillStyle='#ffdc78';
      ctx.beginPath();ctx.arc(x,y,d.size,0,Math.PI*2);ctx.fill();
      if(d.size>3){
        ctx.fillStyle='#fff7ce';
        ctx.fillRect(x-1,y-d.size*2,2,d.size*4);
        ctx.fillRect(x-2*d.size,y-1,d.size*4,2);
      }
    }
    ctx.globalAlpha=1;
    if(active)frame=requestAnimationFrame(paint);
    else settle();
  }
  function settle(){
    cancelAnimationFrame(frame);
    frame=0;pausedAt=0;drawing=false;
    if(context)context.clearRect(-220,-100,1440,620);
    rest.forEach(({holder})=>holder.style.opacity='');
  }
  function stopped(){return document.hidden || !inView || muted || reduced.matches}
  function burst(){
    if(!onGlobe || stopped() || !ready || !context)return;
    settle();setupCanvas();
    // Exactly 100 stamps per burst. Eight of them land along the dotted paths.
    letters = Array.from({length:100-fixed.length},(_,i)=>letter(i));
    fixed.forEach((s,i)=>{
      const node=rest[i].holder;
      node.style.opacity='0';
      letters.push({...s,node});
    });
    dust=Array.from({length:146},particle);
    started=performance.now();drawing=true;frame=requestAnimationFrame(paint);
  }
  function syncMotion(){
    hero.classList.toggle('asleep',!inView || document.hidden);
    hero.classList.toggle('paused',muted || reduced.matches);
    motion.title=muted?'Wznów animację':'Wstrzymaj animację';
    motion.setAttribute('aria-label',motion.title);
    motion.querySelector('use').setAttribute('href',muted?'#play':'#pause');
    book.disabled=muted || reduced.matches || !context;
    if(book.disabled)book.title='';
    else book.title=book.getAttribute('aria-label');
    if(reduced.matches){settle();return}
    if(!drawing)return;
    if(stopped() && frame){
      pausedAt=performance.now();
      cancelAnimationFrame(frame);frame=0;
    }else if(!stopped() && !frame){
      started+=performance.now()-pausedAt;
      pausedAt=0;frame=requestAnimationFrame(paint);
    }
  }
  function changeScene(){
    hero.classList.toggle('globe',onGlobe);
    sceneSwitch.title=onGlobe?'Pokaż siostry z paszportem':'Pokaż siostry na globie';
    sceneSwitch.setAttribute('aria-label','Zmień ilustrację. '+sceneSwitch.title);
    if(!onGlobe)settle();
  }
  sceneSwitch.addEventListener('click',()=>{
    onGlobe=!onGlobe;
    hero.classList.remove('reveal');
    changeScene();
    get('.sr-only').textContent=onGlobe?'Lena i Nela na globie':'Lena i Nela z magicznym paszportem';
    if(onGlobe)burst();
    requestAnimationFrame(()=>hero.classList.add('reveal'));
    const current=new URL(location.href);
    if(onGlobe)current.searchParams.delete('scena');
    else current.searchParams.set('scena','paszport');
    try{history.replaceState(history.state,'',current)}catch{}
  });
  motion.addEventListener('click',()=>{
    muted=!muted;
    syncMotion();
    try{localStorage.setItem('plin:motion',muted?'off':'on')}catch{}
    if(!muted && !drawing)burst();
  });
  book.addEventListener('click',burst);
  if(reduced.addEventListener)reduced.addEventListener('change',syncMotion);
  document.addEventListener('visibilitychange',syncMotion);
  new ResizeObserver(()=>{if(drawing)setupCanvas()}).observe(canvas);
  if('IntersectionObserver' in window){
    new IntersectionObserver(([entry])=>{inView=entry.isIntersecting;syncMotion()}).observe(hero);
  }
  changeScene();
  syncMotion();
  const load=img=>new Promise((ok,fail)=>{
    if(img.complete){if(img.naturalWidth)ok();else fail();return}
    img.addEventListener('load',ok,{once:true});img.addEventListener('error',fail,{once:true});
  });
  Promise.all([...sheets,get('.magic-book img'),get('.wordmark')].map(load))
    .then(()=>{cacheStamps();ready=true;burst()})
    .catch(()=>{book.disabled=true;settle()});
})();

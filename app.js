const episodes = [
  {
    spotify:'4UCam0Q2oN5oSXQpeO4yda',
    place:'Japonia', title:'Karp, który płynął pod prąd',
    story:'Wiatr porywa kolorowego karpia, którego Hana przygotowała dla młodszego brata. Lena i Nela ruszają na poszukiwania. Tylko jak złapać rybę, która lata?',
    question:'Co to jest onigiri?', answer:'To japońska przekąska z ryżu. Często ma kształt trójkąta.'
  },
  {
    spotify:'21P9dZFyD4f4um3KYq2DFW',
    place:'Egipt', title:'Wiadomość zapisana obrazkami',
    story:'Nad Nilem na siostry czeka wiadomość od dziadka. Zamiast liter na papirusie widnieją obrazki. Jak odczytać tę wiadomość?',
    question:'Jak nazywały się znaki na papirusie?', answer:'To hieroglify. Nawet rysunek zwierzęcia mógł oznaczać konkretny dźwięk.'
  },
  {
    spotify:'6bHQFFHorXhhugf8B4JknF',
    place:'Włochy', title:'Maska, która odpłynęła',
    story:'W Wenecji trwa karnawał. Gdy pewna maska wpada do wody, siostry wyruszają w pościg po kanałach miasta. Komu po drodze opowiedzą o swojej zgubie?',
    question:'Jak nazywa się długa wenecka łódź?', answer:'To gondola. Osoba, która nią kieruje, to gondolier lub gondolierka.'
  },
  {
    spotify:'5Z63TThCjCjmuTpsAFSkOI',
    place:'Kenia', title:'Wielka przeprawa',
    story:'Nad rzeką na sawannie gromadzą się zebry i gnu. Lena i Nela mają policzyć zwierzęta podczas przeprawy. Jak to zrobić, gdy tyle pasków naraz miga przed oczami?',
    question:'Po co zwierzęta przeprawiają się przez rzekę?', answer:'Wędrują w poszukiwaniu wody i świeżej trawy.'
  },
  {
    spotify:'1J95Wk01LlSxzcfRjtrhPS',
    place:'Australia', title:'Gwiazdka na plaży',
    story:'Zamiast śniegu pod stopami sióstr skrzypi piasek. Jak obchodzi się Boże Narodzenie, kiedy na dworze panuje pełnia lata?',
    question:'Który australijski ssak ma dziób i składa jaja?', answer:'Dziobak! Chociaż wykluwa się z jaja, jako maluch pije mleko mamy.'
  },
  {
    spotify:'0iq7rN6P78jhGCK9mULeFr',
    place:'Brazylia', title:'Las, który robi deszcz',
    story:'Ulewa porywa miseczkę z sadzonką Luany. Siostry płyną czółnem między zalanymi drzewami. Drogę wskażą im liść i pewien różowy delfin.',
    question:'Jak ryby pomagają sadzić las?', answer:'Kiedy rzeka zalewa las, ryby zjadają spadające do wody owoce i roznoszą ich nasiona.'
  },
  {
    spotify:'6hzNtJ98sdWP4aPPWwaOus',
    place:'Meksyk', title:'Motyle w chmurach',
    story:'Pani Remedios co roku odwiedza starą jodłę w górach. Tym razem na gałęziach nie ma ani jednego motyla. Czy we mgle siostry odnajdą pomarańczowe skrzydła?',
    question:'Skąd przylatują do Meksyku monarchy?', answer:'Z USA, a niektóre aż z Kanady. Potrafią pokonać ponad cztery tysiące kilometrów.'
  },
  {
    spotify:'25SnLUDebFIToKlKVQlZr9',
    place:'Indie', title:'Latawce nad Różowym Miastem',
    story:'Nad dachami Dżajpuru tańczą dwa latawce. Jeden należy do Neli, drugi do Kabira. Kiedy pęka sznurek, dziewczynce trudno pogodzić się z przegraną.',
    question:'Co wisi na niebie nad Różowym Miastem w święto Makar Sankranti?', answer:'Kolorowe latawce. Na tym, który puszcza Kabir, widać pysk tygrysa.'
  },
  {
    spotify:'0FIfcgmdeCpSb3HkcquV6k',
    place:'Islandia', title:'Chleb z gorącej ziemi',
    story:'Śnieżyca odcina drogę, a w szkole pełnej gości brakuje chleba. Nad brzegiem jeziora czeka zakopany garnek. Żeby do niego dotrzeć, Lena musi odważyć się wyjść w ciemność.',
    question:'Co zastępuje piekarnik nad islandzkim jeziorem?', answer:'Gorący piasek! Zakopany w nim garnek z ciastem ogrzewa się przez całą dobę.'
  },
  {
    spotify:'', out:true,
    place:'Kanada', title:'Czterdzieści wiader',
    story:'Z klonów kapie słodki sok, a wiadra zaraz się przeleją. Trzeba zebrać sto dwadzieścia, zanim zapadnie noc. Lena liczy, kto przyniósł najwięcej, i nagle nic nie idzie tak, jak powinno.',
    question:'Ile wiader soku potrzeba na jedno wiadro syropu klonowego?', answer:'Około czterdziestu! Prawie cała reszta to woda, która ucieka z garnka jako para.'
  },
  {
    spotify:'', out:true,
    place:'Czechy', title:'Smok ze sklepu',
    story:'Za godzinę zaczyna się przedstawienie, a w praskim teatrze lalek brakuje smoka. Siostry biegną po niego do sklepu. Tylko że po czesku sklep to wcale nie sklep.',
    question:'Co po czesku znaczy słowo „sklep”?', answer:'Piwnica! A na sklep mówi się po czesku obchod.'
  },
  {
    spotify:'', out:true,
    place:'Słowacja', title:'Tort idzie w góry',
    story:'Do schroniska w Tatrach nie dojedzie żadna ciężarówka. Weselny tort musi więc wejść na górę na plecach tragarki Janki. Nela dostaje najmniejszy ładunek: słoik jagód.',
    question:'Jak trafia jedzenie do wysokich schronisk w słowackich Tatrach?', answer:'Na plecach! Wnoszą je tragarze na drewnianych ramach, czyli kroszniach.'
  }
].map((e,i)=>({...e,id:i+1,image:'assets/odcinki/'+String(i+1).padStart(2,'0')+'.webp'}));
const coloringPages=9; // odcinki od 1 do tego numeru mają gotową kolorowankę

const one=(selector,root=document)=>root.querySelector(selector);
const all=(selector,root=document)=>[...root.querySelectorAll(selector)];
const ico=(name)=>'<svg aria-hidden="true" class="icon"><use href="#'+name+'"/></svg>';
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
const spotifyShow = one('[data-spotify]').getAttribute('href');
const isOut = ep=>Boolean(ep.spotify||ep.out); // out:true = odcinek już jest w Spotify, brakuje tylko linku do niego
const playable = episodes.filter(isOut);
const stampsKey = 'plin:pieczatki:1';
let storageOK = true;
let stamps = new Set();
try {
  const values=JSON.parse(localStorage.getItem(stampsKey)||'[]');
  if(Array.isArray(values)) stamps=new Set(values.filter(id=>playable.some(e=>e.id===id)));
} catch { storageOK=false }


const menuButton=one('.hamburger');
const nav=one('#nav');
function menu(open){
  menuButton.setAttribute('aria-expanded',String(open));
  menuButton.setAttribute('aria-label',open?'Zamknij menu':'Otwórz menu');
  menuButton.innerHTML=ico(open?'close':'menu');
  nav.classList.toggle('isOpen',open);
}
menuButton.onclick=()=>menu(!nav.classList.contains('isOpen'));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('isOpen')){menu(false);menuButton.focus()}});
document.addEventListener('click',e=>{if(!menuButton.contains(e.target)&&nav.classList.contains('isOpen'))menu(false)});
document.addEventListener('focusin',e=>{if(!one('.topbar').contains(e.target)&&nav.classList.contains('isOpen'))menu(false)});
all('#nav a').forEach(link=>link.addEventListener('click',()=>{
  const dest=one(link.hash);
  dest.setAttribute('tabindex','-1');
  dest.focus({preventScroll:true});
  dest.addEventListener('blur',()=>dest.removeAttribute('tabindex'),{once:true});
}));

const sparkles=one('.shimmer');
[[4,20,3],[2.5,53,2],[5,68,4],[12,16,2],[16,74,3],[21,20,2],[31,22,4],[38,17,3],[43,28,12],[32.5,80,2],[40,51,3],[47,14,2],[52,17,4],[60,13,2],[64,29,10],[65,52,16],[70,48,8],[73,50,5],[67,61,6],[66,67,5],[71,66,8],[93,45,4],[37,62,3]].forEach(([x,y,d],i)=>{
  let n=document.createElement('i');
  n.style.cssText='left:'+x+'%;top:'+y+'%;width:'+d+'px;height:'+d+'px;animation-delay:-'+i*1.72+'s';
  if(d>=7){n.className='star';n.innerHTML=ico('star')}
  sparkles.append(n);
});

const cards=one('#cards');
const showall=one('#showall');
function makeCards(){
  cards.innerHTML=episodes.map(e=>`<div role="listitem"><button class="card" data-id="${e.id}" aria-haspopup="dialog">
    <span class="frame"><img src="${e.image}" width="820" height="550" alt="" loading="${e.id<=4?'eager':'lazy'}">
    <span class="number" aria-hidden="true">${e.id}</span>
    ${isOut(e)?'<span class="card-play">'+ico('play')+'</span>':'<span class="teaser">Zapowiedź</span>'}</span>
    <span class="card-body"><span class="country">${e.place}</span><span class="subtitle">${e.title}</span></span></button></div>`).join('');
  updateCards();
  cards.addEventListener('click',e=>{const el=e.target.closest('button[data-id]');if(el)detail(+el.dataset.id)});
}
function updateCards(){
  all('.card',cards).forEach((el,i)=>{
    const ep=episodes[i], done=stamps.has(ep.id);
    el.classList.toggle('opened',done);
    el.setAttribute('aria-label','Odcinek '+ep.id+'. '+ep.place+'. '+ep.title+(!isOut(ep)?'. Zapowiedź':'')+(done?'. Pieczątka zebrana':''));
    one('.number',el).innerHTML=done?ico('check'):String(ep.id);
  });
}
makeCards();
function slide(dir){
  const max=cards.scrollWidth-cards.clientWidth;
  const step=cards.children[1].offsetLeft-cards.children[0].offsetLeft;
  let left=(Math.round(cards.scrollLeft/step)+dir)*step;
  if (dir===1&&cards.scrollLeft>=max-2) left=0;
  if (dir===-1&&cards.scrollLeft<2) left=max;
  cards.scrollTo({left:Math.max(0,Math.min(left,max)),behavior:reduce.matches?'instant':'smooth'});
}
one('#previous').onclick=()=>slide(-1);
one('#next').onclick=()=>slide(1);
cards.addEventListener('keydown',e=>{
  if(!['ArrowLeft','ArrowRight'].includes(e.key))return;
  e.preventDefault();
  const id=Number(e.target.closest('[data-id]').dataset.id);
  const el=cards.children[(id-1+(e.key==='ArrowRight'?1:-1)+episodes.length)%episodes.length];
  one('button',el).focus({preventScroll:true});
  el.scrollIntoView({block:'nearest',inline:'nearest',behavior:reduce.matches?'instant':'smooth'});
});
function progress(){
  let pct=cards.clientWidth/cards.scrollWidth;
  one('.progress i').style.width=(pct*100)+'%';
  one('.progress i').style.transform='translateX('+(100*cards.scrollLeft/cards.clientWidth)+'%)';
}
cards.addEventListener('scroll',progress,{passive:true});
new ResizeObserver(progress).observe(cards);
showall.onclick=()=>{
  const expanded=cards.classList.toggle('expanded');
  showall.setAttribute('aria-expanded',String(expanded));
  one('span',showall).textContent=expanded?'Zwiń listę':'Wszystkie odcinki';
  one('.cycle').hidden=expanded;
  one('.under-track').hidden=expanded;
  cards.scrollLeft=0;
  if(innerWidth<731||one('#odcinki').getBoundingClientRect().top<-10)one('#odcinki').scrollIntoView({block:'start'});
};

const panel=one('#dialog'), content=one('#modalBody');
let lastId=0;
function show(markup){
  content.innerHTML=markup;
  if(!panel.open)panel.showModal();
  panel.scrollTop=0;
  one('.close').focus({preventScroll:true});
}
one('.close').onclick=()=>panel.close();
panel.addEventListener('close',()=>{if(!panel.open)content.replaceChildren()});
panel.addEventListener('click',e=>{
  if(e.target!==panel)return;
  const b=panel.getBoundingClientRect();
  if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)panel.close();
});
function detail(id,fromPassport=false){
  const ep=episodes[id-1];
  lastId=id;
  const url=ep.spotify?'https://open.spotify.com/episode/'+ep.spotify:spotifyShow;
  const player=ep.spotify?`<iframe class="player" src="https://open.spotify.com/embed/episode/${ep.spotify}" title="Spotify – ${ep.place}, ${ep.title}" width="100%" height="152" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" referrerpolicy="strict-origin-when-cross-origin"></iframe>`:'';
  const stampButton=isOut(ep)?'<button class="pill stamp-action"></button>':'';
  show(`<div class="modal-hero"><img alt="" src="${ep.image}"></div>
  <div class="modal-info"><div class="dialog-label">${isOut(ep)?'':'Zapowiedź · '}Odcinek ${ep.id} &nbsp;·&nbsp; ${ep.place}</div>
    <h2 id="modalHeading">${ep.title}</h2><p class="modal-desc">${ep.story}</p>
    ${player}
    <details class="question"><summary>${ep.question}</summary><p>${ep.answer}</p></details>
    <div class="dialog-buttons"><a class="pill gold" href="${url}" target="_blank" rel="noopener noreferrer">${ico('spotify')}${ep.spotify?'Otwórz w Spotify':isOut(ep)?'Posłuchaj w Spotify':'Seria na Spotify'}</a>
    ${stampButton}</div>
    <div class="episode-extras">
      ${ep.id<=coloringPages?`<a class="text-action" href="assets/kolorowanki/${String(ep.id).padStart(2,'0')}.pdf" download="Kolorowanka-${ep.id}-${ep.place}.pdf">${ico('download')} Kolorowanka (PDF)</a>`:''}
      <button class="text-action" data-passport>${fromPassport?'Wróć do paszportu':'Zobacz mój paszport'}</button>
    </div>
  </div>`);
  if(!isOut(ep))return;
  const stamp=one('.stamp-action');
  function label(){
    const done=stamps.has(id);
    stamp.setAttribute('aria-pressed',String(done));
    stamp.innerHTML=done?ico('check')+'Pieczątka wbita':ico('book')+'Wbij pieczątkę';
    stamp.title=done?'Usuń pieczątkę':'Oznacz odcinek jako przesłuchany';
  }
  stamp.onclick=()=>{
    if(stamps.has(id))stamps.delete(id);else stamps.add(id);
    try{localStorage.setItem(stampsKey,JSON.stringify([...stamps]));storageOK=true}catch{storageOK=false}
    label();updateCards();
  };
  label();
}
function passport(){
  const amount=stamps.size;
  show(`<div class="passport-info"><h2 id="modalHeading">Mój paszport</h2>
  <div class="overline">${ico('star')} Zebrane pieczątki &nbsp; ${amount} z ${playable.length} ${ico('star')}</div>
  <p>${amount===playable.length?'Wszystkie kraje odwiedzone! Wybierz ulubioną podróż, żeby przeżyć ją jeszcze raz.':'Po wysłuchaniu odcinka wybierz kraj i wbij pieczątkę do paszportu.'}</p>
  <div class="stampgrid">${episodes.map(e=>`<button data-visit="${e.id}" class="${stamps.has(e.id)?'stamped':''}" aria-label="${e.place}, ${!isOut(e)?'zapowiedź':stamps.has(e.id)?'pieczątka wbita':'brak pieczątki'}"><span class="stamp-art"><img alt="" width="120" height="100" src="assets/znaczki/${e.id}.svg"><i>${stamps.has(e.id)?ico('check'):e.id}</i></span>${e.place}${isOut(e)?'':'<small>Zapowiedź</small>'}</button>`).join('')}</div>
  <p class="saved">${storageOK?'Pieczątki są zapisywane tylko w tej przeglądarce.':'Pieczątki znikną po odświeżeniu strony. Przeglądarka zablokowała zapis.'}</p>
  <button class="pill gold" data-random>${ico('die')}${amount===playable.length?'Losuj odcinek':'Losuj nową podróż'}</button></div>`);
}
document.addEventListener('click',e=>{
  if(e.target.closest('[data-passport]'))passport();
  const trip=e.target.closest('[data-visit]');
  if(trip)detail(+trip.dataset.visit,true);
  if(e.target.closest('[data-random]')){
    const unseen=playable.filter(ep=>!stamps.has(ep.id));
    const pool=unseen.length?unseen:playable;
    const choices=pool.length>1?pool.filter(ep=>ep.id!==lastId):pool;
    detail(choices[Math.floor(Math.random()*choices.length)].id,panel.open);
  }
});

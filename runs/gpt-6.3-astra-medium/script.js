'use strict';
const $=id=>document.getElementById(id);
const storage={
 get(key,fallback){try{return JSON.parse(localStorage.getItem('rahlaty.'+key))??fallback}catch{return fallback}},
 set(key,value){try{localStorage.setItem('rahlaty.'+key,JSON.stringify(value));return true}catch{return false}}
};
let en=storage.get('en',false), dark=storage.get('dark',false), trips=storage.get('trips',[]);
let from=0,to=5,car=0,ride=null,rating=0,zoom=1,panX=0,panY=0;
const words={
 brand:['رحلتي','Rahlati'],book:['حجز رحلة','Book a ride'],history:['رحلاتي','My rides'],title:['احجز رحلتك','Book your ride'],
 from:['نقطة الانطلاق','Pick-up'],to:['وجهة الوصول','Destination'],swap:['تبديل النقطتين','Swap locations'],vehicle:['نوع السيارة','Car type'],
 time:['وقت الرحلة','Ride time'],code:['كود الخصم','Promo code'],optional:['اختياري','Optional'],price:['سعر الرحلة','Ride fare'],tax:['الضريبة (15%)','Tax (15%)'],
 discount:['الخصم','Discount'],total:['الإجمالي','Total'],start:['ابدأ الرحلة','Start ride'],distance:['المسافة','Distance'],duration:['المدة','Duration'],
 km:['كم','km'],min:['دقيقة','min'],currency:['ريال','SAR'],riding:['الرحلة جارية','In transit'],left:['متبقية','left'],peak:['وقت الذروة × 1.25','Peak fare × 1.25'],
 invalid:['كود الخصم غير صحيح','Invalid promo code'],low:['يتطلب WELCOME سعرًا لا يقل عن 40 ريالًا','WELCOME requires a fare of at least SAR 40'],ok:['تم تطبيق الخصم','Promo applied'],required:['حدّد وقت الرحلة','Choose a ride time'],
 plus:['تكبير','Zoom in'],minus:['تصغير','Zoom out'],center:['إعادة ضبط الخريطة','Reset map'],light:['الوضع الفاتح','Light mode'],night:['الوضع الداكن','Dark mode'],close:['إغلاق','Close'],remove:['حذف الرحلة','Delete ride'],
 arrived:['وصلت إلى وجهتك!','You’ve arrived!'],rate:['كيف كانت رحلتك؟','How was your ride?'],save:['حفظ الرحلة','Save ride'],empty:['لا توجد رحلات محفوظة بعد','No saved rides yet'],sum:['مجموع المبالغ','Total spent'],failed:['تعذّر الحفظ في هذا المتصفح','Browser storage unavailable'],
 eco:['اقتصادية','Economy'],family:['عائلية','Family'],luxury:['فاخرة','Luxury'],
 airport:['المطار','Airport'],train:['محطة القطار','Train station'],market:['السوق','Market'],mall:['المول','Mall'],hospital:['المستشفى','Hospital'],college:['الجامعة','University'],stadium:['الاستاد','Stadium'],beach:['الشاطئ','Beach']
};
const t=k=>words[k][+en], types=['eco','family','luxury'];
const paths={
 route:'M6 9a3 3 0 1 0 0-6 3 3 0 1 0 0 6M18 21a3 3 0 1 0 0-6 3 3 0 1 0 0 6M9 6h8a3 3 0 0 1 0 6H7a3 3 0 0 0 0 6h8',
 history:'M3 11a9 9 0 1 1 2 7M3 5v6h6M12 7v6l4 2',
 down:'M5 9l7 7 7-7',swap:'M7 20V4L3 8M17 4v16l4-4',arrow:'M21 12H3l7-7M3 12l7 7',
 clock:'M22 12a10 10 0 1 0-20 0 10 10 0 1 0 20 0M12 6v6l4 2',
 tag:'M3 4v8l9 9 9-9-9-9H4zM8 7a1 1 0 1 0 0 2 1 1 0 1 0 0-2',
 pin:'M12 22S4 14 4 9a8 8 0 0 1 16 0c0 5-8 13-8 13M15 9a3 3 0 1 0-6 0 3 3 0 1 0 6 0',
 center:'M20 12a8 8 0 1 0-16 0 8 8 0 1 0 16 0M12 1v4m0 14v4M1 12h4m14 0h4M14 12a2 2 0 1 0-4 0 2 2 0 1 0 4 0',
 globe:'M22 12a10 10 0 1 0-20 0 10 10 0 1 0 20 0M2 12h20M12 2q-9 10 0 20 9-10 0-20',
 moon:'M21 14A9.5 9.5 0 0 1 10 3a9.5 9.5 0 1 0 11 11',
 sun:'M17 12a5 5 0 1 0-10 0 5 5 0 1 0 10 0M12 1v2m0 18v2M1 12h2m18 0h2M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2',
 trash:'M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7',
 airport:'M3 9l8 1 6-6q4-3 4 1l-7 8 1 8-2 1-3-7-5 4-3-3 5-4-6-2z',
 train:'M5 15V6Q5 3 8 3h8q3 0 3 3v9q0 3-3 3H8q-3 0-3-3M5 11h14M9 14h.2m6 0h.2M9 18l-3 4m9-4 3 4',
 market:'M3 10l2-7h14l2 7q-2 4-6 1-3 3-6 0-4 3-6-1M5 13v8h14v-8M10 21v-6h4v6',
 mall:'M4 8h16l1 13H3zM8 11V6a4 4 0 0 1 8 0v5',
 hospital:'M9 3h6v6h6v6h-6v6H9v-6H3V9h6z',
 college:'M2 9l10-5 10 5-10 5zM6 12v5q6 5 12 0v-5M22 9v8',
 stadium:'M2 9c0-6 20-6 20 0s-20 6-20 0M2 9l2 9q8 5 16 0l2-9M8 14v5m8-5v5',
 beach:'M3 9Q10-4 21 14zM12 12L9 21M4 21h15M9 10q3-6 6-5'
};
function icon(k){return '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[k]+'"/></svg>'}
document.querySelectorAll('[data-i]').forEach(el=>el.innerHTML=icon(el.dataset.i));
const places=[
 ['airport',2,3,'#3379dd'],['train',10,5,'#8056cf'],['market',11,6,'#e99122'],['mall',17,3,'#ce519a'],
 ['hospital',5,10,'#ef5656'],['college',14,11,'#4869d7'],['stadium',18,16,'#119c68'],['beach',7,18,'#079ec3']
];
const nameOf=i=>t(places[i][0]);
const nodes=places.map(([,x,y])=>[x*50,y*40]).concat([
 [250,120],[250,280],[410,280],[410,440],[500,280],[550,280],[700,280],[700,120],
 [850,280],[850,440],[700,640],[410,640],[350,640],[250,440],[550,440],[900,440],[500,120],[550,200],[250,200]
]);
const streets=[[0,8,24,15,3],[8,26,9,4,21],[26,1,25],[1,12],[24,1],[25,2,13,22],[9,10,12,13,14,16],[10,11,19,20,7],[21,11,22,5,17,23,6,18,19],[15,14,5,18],[3,16,17],[4,11],[14,17],[21,20],[12,22]];
const graph=nodes.map(()=>[]);
let roads='';
for(const row of streets){
 roads+='M'+row.map(n=>nodes[n].join(' ')).join('L');
 row.slice(1).forEach((b,i)=>{const a=row[i];graph[a].push(b);graph[b].push(a)});
}
const lengthBetween=([x,y],[a,b])=>Math.hypot(x-a,y-b);
function route(a,b){
 const cost=nodes.map(()=>Infinity),prev=[],open=new Set(nodes.keys());cost[a]=0;
 while(open.size){
  const u=[...open].reduce((x,y)=>cost[x]<cost[y]?x:y);
  if(u===b)break;
  open.delete(u);
  for(const v of graph[u]){
   const d=cost[u]+lengthBetween(nodes[u],nodes[v]);
   if(d<cost[v]){cost[v]=d;prev[v]=u}
  }
 }
 const list=[b];
 while(list[0]!==a)list.unshift(prev[list[0]]);
 return list.map(i=>nodes[i]);
}
function rounded(points){
 let d='M'+points[0];
 for(let i=1;i<points.length-1;i++){
  const p=points[i],near=q=>p.map((v,j)=>v+(q[j]-v)*14/lengthBetween(p,q));
  d+='L'+near(points[i-1])+'Q'+p+' '+near(points[i+1]);
 }
 return d+'L'+points.at(-1);
}
function drawCity(){
 let seed=73;
 const random=()=> (seed=seed*16807%2147483647)/2147483647;
 let art='<rect width="100%" height="100%" fill="var(--land)"/>';
 const path=(d,c,w)=>'<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="'+w+'" stroke-linejoin="round" stroke-linecap="round"/>';
 for(let i=0;i<6;i++){
  const x=i%3*350,y=Math.floor(i/3)*400;
  art+='<clipPath id="zone'+i+'"><rect x="'+x+'" y="'+y+'" width="350" height="400"/></clipPath><g clip-path="url(#zone'+i+')"><g transform="translate('+x+' '+y+') rotate('+[-18,9,-27,21,-12,17][i]+' 175 200)">';
  for(let a=-120;a<480;a+=60)for(let b=-120;b<520;b+=40){
   art+='<rect x="'+a+'" y="'+b+'" width="60" height="40" fill="none" stroke="var(--road)" stroke-width="4"/>';
   if(random()<.09)art+='<rect x="'+(a+3)+'" y="'+(b+3)+'" width="54" height="34" rx="4" fill="var(--park)"/>';
   else for(let j=0;j<3;j++)art+='<rect x="'+(a+5+j*17)+'" y="'+(b+6)+'" width="15" height="'+(12+random()*17)+'" fill="var(--block)" rx="2"/>';
  }
  art+='</g></g>';
 }
 for(const [x,y,w,h,r] of [[64,349,137,120,-17],[304,321,81,86,17],[580,42,89,122,-12],[756,319,92,88,14],[503,498,137,102,-12],[786,679,118,93,18],[180,17,83,61,-12],[936,156,89,121,-27],[466,697,119,95,8]]){
  art+='<g transform="translate('+x+' '+y+') rotate('+r+')"><rect width="'+w+'" height="'+h+'" rx="15" fill="var(--park)" stroke="var(--road)" stroke-width="6"/>';
  art+=path('M0 '+h*.8+' Q'+w*.55+' '+h*.77+' '+w*.66+' 0M'+w*.4+' '+h+'Q'+w*.35+' '+h*.3+' '+w+' '+h*.4,'#fff9',3);
  for(let j=0;j<17;j++)art+='<circle cx="'+(10+random()*(w-20))+'" cy="'+(10+random()*(h-20))+'" r="'+(3+random()*6)+'" fill="var(--tree)" opacity=".68"/>';
  art+='</g>';
 }
 const coast='M-20 475C120 478 119 577 212 605S258 687 313 726S457 726 512 820';
 art+=path(coast,'var(--road)',50)+path(coast,'var(--sand)',28)+'<path d="'+coast+'H-20Z" fill="var(--water)"/>'+path(coast,'var(--water)',3);
 for(let j=0;j<46;j++)art+=path('M'+random()*210+' '+(658+random()*150)+'q6 4 12 0t12 0','#fff7',2);
 for(const [x,y] of [[75,588],[167,700],[252,759]])art+='<g transform="translate('+x+' '+y+') rotate(12)" fill="white"><path d="M-15 0h31l-6 6H-9ZM-1-27V-3h-12ZM2-22 14-3H2Z"/></g>';
 const extra='M-10 120H100M0 280H250M0 400H250M250 0V120M500 0V120M700 0V120M850 0V120M850 120H1010M850 280H1010M900 440H1010M900 640H1010M700 640V810M900 640V810M410 640V720M550 440V640M0 12L250 200M1000 540L700 640M350 640L250 590 0 440';
 const avenue='M-20 231C176 244 145 358 335 358S600 326 665 213 801 49 1020 66M89-10C63 184 112 281 198 400S339 538 547 541 826 536 1006 729';
 art+=path(extra+roads,'var(--edge)',14)+path(extra+roads,'var(--road)',11)+path(avenue,'var(--edge)',22)+path(avenue,'var(--road)',19)+path(avenue,'#efc675',8)+path(avenue,'#fff5d6',4);
 $('city').innerHTML=art+'<g fill="none" stroke-linejoin="round" stroke-linecap="round"><path id="outline" stroke="white" stroke-width="13"/><path id="line" stroke="#00a675" stroke-width="8"/></g>';
}
function carArt(i){
 const color=['#23b58a','#b6c7d4','#40475b'][i];
 const roof=['M21 29 37 16Q42 12 64 14L84 27','M12 29 19 11Q28 8 65 11L85 27','M17 29 39 17Q54 10 70 17L90 29'][i];
 return `<svg viewBox="0 0 120 60" aria-hidden="true"><defs>
 <linearGradient id="paint${i}" x2="0" y2="1"><stop stop-color="${color}"/><stop offset=".43" stop-color="${color}"/><stop offset=".5" stop-color="white"/><stop offset=".57" stop-color="${color}"/><stop offset="1" stop-color="#142431"/></linearGradient>
 </defs><ellipse cx="60" cy="49" rx="55" ry="4" fill="#101920" opacity=".16"/>
 <path d="${roof}Q114 29 114 38L116 44 108 46H11Q2 45 5 37L7 30Z" fill="url(#paint${i})" stroke="#182931" stroke-width=".7"/>
 <path d="${i===1?'M18 26 22 14Q42 12 63 14L80 26Z':'M28 27 41 17Q54 15 64 17L79 26Z'}" fill="#203141"/>
 <path d="M35 25 45 17H58L48 25Z" fill="#a1c4d2" opacity=".54"/>
 <path d="M55 16 56 27M34 15V26" stroke="${color}" stroke-width="2"/>
 <path d="M56 27V42M37 42H79L77 28M75 29l3-4h5v4Z" fill="none" stroke="#182931" opacity=".5"/>
 <path d="M39 32h6m15 0h6" stroke="#32424e" stroke-width="2"/>
 <path d="M99 31 112 34 110 37H104Z" fill="#fff"/><path d="M6 32H17L13 36H6" fill="#e34437"/>
 ${[25,94].map(x=>'<g transform="translate('+x+' 43)"><circle r="10" fill="#151c26"/><circle r="6.5" fill="#bdc8cf"/><circle r="4" fill="none" stroke="#4a5561" stroke-width="3" stroke-dasharray="3 2"/></g>').join('')}</svg>`;
}
function quote(a,b,type,time,code){
 const km=Math.round(lengthBetween(places[a].slice(1),places[b].slice(1))*13)/10;
 const minutes=Math.ceil(km*2.4);
 const peak=(time>='07:00'&&time<'09:00')||(time>='16:00'&&time<'19:00');
 const price=Math.max(20,(8+2.5*km+.4*minutes)*[1,1.35,1.8][type]*(peak?1.25:1));
 let discount=0,error='';
 switch(code.trim().toUpperCase()){
  case '':break;
  case 'RAHLA10':discount=Math.min(15,price*.1);break;
  case 'WELCOME':if(price>=40)discount=12;else error='low';break;
  default:error='invalid';
 }
 const tax=(price-discount)*.15;
 return {km,minutes,peak,price,discount,tax,total:price-discount+tax,error};
}
const money=n=>n.toFixed(2)+' '+t('currency');
const current=()=>quote(from,to,car,$('time').value,$('code').value);
function update(){
 const q=current(),valid=$('time').validity.valid;
 $('distance').textContent=q.km.toFixed(1)+' '+t('km');
 $('duration').textContent=q.minutes+' '+t('min');
 for(const k of ['price','discount','tax','total'])$(k).textContent=valid?money(q[k]):'—';
 $('notice').classList.toggle('error',!!q.error||!valid);
 $('notice').textContent=valid?[q.peak?t('peak'):'',q.error?t(q.error):q.discount?t('ok'):''].filter(Boolean).join(' · '):t('required');
 $('start').disabled=!valid||!!ride;
}
function drawStops(){
 $('markers').innerHTML=places.map(([k,x,y,color],i)=>{
  const selected=i===from||i===to;
  const drop=selected?'<svg class="drop" viewBox="0 0 40 50"><path d="M20 48Q1 29 1 20a19 19 0 1 1 38 0q0 9-19 28" fill="var(--pin)" stroke="white" stroke-width="2"/><circle cx="20" cy="20" r="7" fill="white"/></svg>':'';
  return `<button class="stop ${selected?'selected':''} ${[0,2,3].includes(i)?'below':''}" style="left:${5*x}%;top:${5*y}%;--accent:${color};--pin:${i===from?'#009967':'#f4554e'}" aria-label="${i===from?t('from')+' ':i===to?t('to')+' ':''}${t(k)}" ${ride?'disabled':''}>${drop}<span class="caption">${icon(k)}${t(k)}</span></button>`;
 }).join('');
 document.querySelectorAll('.stop').forEach((button,i)=>button.onclick=()=>{
  if(ride)return;
  if(next==='from'){
   if(i===to)to=from;
   from=i;
   next='to';
  }else{
   if(i===from)return;
   to=i;
   next='from';
  }
  renderRoute();
  $('markers').children[i].focus({preventScroll:true});
 });
}
let next='from';
function renderRoute(){
 for(const key of ['from','to']){
  $(key).innerHTML=places.map((p,i)=>'<option value="'+i+'" '+(i===(key==='from'?to:from)?'disabled':'')+'>'+nameOf(i)+'</option>').join('');
  $(key).value=key==='from'?from:to;
 }
 $('locationsHint').textContent=en?(next==='from'?'Select a pick-up on the map':'Select a destination on the map'):(next==='from'?'اختر الانطلاق من الخريطة':'اختر الوجهة من الخريطة');
 const d=rounded(route(from,to));
 $('line').setAttribute('d',d);$('outline').setAttribute('d',d);
 drawStops();update();
}
function styleCars(){
 [...$('cars').children].forEach((b,i)=>b.setAttribute('aria-pressed',i===car));
 update();
}
function render(){
 document.documentElement.lang=en?'en':'ar';
 document.documentElement.dir=en?'ltr':'rtl';
 document.documentElement.classList.toggle('dark',dark);
 document.title=t('brand');
 document.querySelectorAll('[data-t]').forEach(el=>el.textContent=t(el.dataset.t));
 $('lang').innerHTML=icon('globe')+(en?'العربية':'English');
 $('theme').innerHTML=icon(dark?'sun':'moon');
 for(const id of ['theme','plus','minus','center','swap','close']){
  $(id).title=t(id==='theme'?(dark?'light':'night'):id);$(id).setAttribute('aria-label',$(id).title);
 }
 $('code').placeholder=t('optional');
 $('cars').innerHTML=types.map((k,i)=>'<button '+(ride?'disabled':'')+'>'+carArt(i)+t(k)+'</button>').join('');
 [...$('cars').children].forEach((b,i)=>b.onclick=()=>{car=i;styleCars()});
 renderRoute();styleCars();
}
$('lang').onclick=()=>{en=!en;storage.set('en',en);render()};
$('theme').onclick=()=>{dark=!dark;storage.set('dark',dark);render()};
$('swap').onclick=()=>{[from,to]=[to,from];next='from';renderRoute()};
$('from').onchange=()=>{from=+$('from').value;next='to';renderRoute()};
$('to').onchange=()=>{to=+$('to').value;next='from';renderRoute()};
$('time').oninput=$('code').oninput=update;
const view=$('viewport');
function moveMap(z=zoom,x=panX,y=panY){
 zoom=Math.min(2.5,Math.max(1,z));
 panX=Math.min(0,Math.max(view.clientWidth*(1-zoom),x));
 panY=Math.min(0,Math.max(view.clientHeight*(1-zoom),y));
 $('world').style.transform='translate('+panX+'px,'+panY+'px) scale('+zoom+')';
 view.style.touchAction=zoom>1?'none':'pan-y';
 view.style.cursor=zoom>1?'grab':'default';
}
function scaleMap(delta){
 const z=Math.min(2.5,Math.max(1,zoom+delta));
 moveMap(z,(panX-view.clientWidth/2)*z/zoom+view.clientWidth/2,(panY-view.clientHeight/2)*z/zoom+view.clientHeight/2);
}
$('plus').onclick=()=>scaleMap(.5);
$('minus').onclick=()=>scaleMap(-.5);
$('center').onclick=()=>moveMap(1);
window.addEventListener('resize',()=>moveMap(1));
let drag;
view.onpointerdown=e=>{
 if(zoom===1||e.target.closest('button'))return;
 drag=[e.clientX-panX,e.clientY-panY];view.setPointerCapture(e.pointerId);
};
view.onpointermove=e=>{if(drag)moveMap(zoom,e.clientX-drag[0],e.clientY-drag[1])};
view.onlostpointercapture=()=>drag=null;
view.onkeydown=e=>{
 const shift={ArrowRight:[-50,0],ArrowLeft:[50,0],ArrowUp:[0,50],ArrowDown:[0,-50]}[e.key];
 if(zoom>1&&shift){e.preventDefault();moveMap(zoom,panX+shift[0],panY+shift[1])}
};
view.onfocusin=e=>{
 if(zoom===1||!e.target.matches('.stop:focus-visible'))return;
 const [,x,y]=places[[...$('markers').children].indexOf(e.target)];
 moveMap(zoom,view.clientWidth*(.5-zoom*x/20),view.clientHeight*(.5-zoom*y/20));
};
$('driver').innerHTML='<svg width="42" height="24" viewBox="0 0 42 24"><rect x="1" y="1" width="40" height="22" rx="7" fill="#063e36" stroke="white" stroke-width="2"/><rect x="5" y="4" width="28" height="16" rx="5" fill="#abdfdf"/><path d="M10 3L13 12 10 21H28L25 12 28 3Z" fill="#008c66"/><path stroke="#ff6556" stroke-width="3" d="M3 5v4m0 6v4"/><path stroke="white" stroke-width="3" d="M38 5v4m0 6v4"/></svg>';
function lock(active){
 document.querySelectorAll('.panel button,.panel input,select,.stop,.zoom button,#center').forEach(b=>b.disabled=active);
 $('stats').hidden=active;$('progress').hidden=!active;$('driver').hidden=!active;
}
$('start').onclick=()=>{
 if(ride||!$('time').validity.valid)return;
 ride={from,to,car,time:$('time').value,...current()};
 lock(true);moveMap(1);
 $('history').disabled=true;
 view.closest('.map').scrollIntoView({block:'nearest',behavior:'smooth'});
 const line=$('line'),len=line.getTotalLength(),start=performance.now();
 function frame(now){
  const f=Math.min(1,Math.max(0,(now-start)/6000)),d=len*f;
  const p=line.getPointAtLength(d),a=line.getPointAtLength(Math.max(0,d-3)),b=line.getPointAtLength(Math.min(len,d+3));
  const angle=Math.atan2((b.y-a.y)*view.clientHeight/800,(b.x-a.x)*view.clientWidth/1000);
  Object.assign($('driver').style,{left:p.x/10+'%',top:p.y/8+'%',transform:'translate(-50%,-50%) rotate('+angle+'rad)'});
  $('progress').querySelector('progress').value=f;
  $('remaining').textContent=Math.ceil(ride.minutes*(1-f))+' '+t('min')+' '+t('left');
  if(f<1)requestAnimationFrame(frame);
  else{if($('modal').open)$('modal').close();summary()}
 }
 requestAnimationFrame(frame);
};
function details(r){
 return `<b>${nameOf(r.from)} ${en?'→':'←'} ${nameOf(r.to)}</b>
 <small>${t(types[r.car])} · <bdi>${r.time}</bdi> · ${r.km.toFixed(1)} ${t('km')} · ${r.minutes} ${t('min')}</small>
 <b>${money(r.total)}</b> ${r.rating?' · '+'★'.repeat(r.rating):''}`;
}
function openModal(title,html){
 $('heading').textContent=t(title);$('content').innerHTML=html;
 $('modal').showModal();
}
function summary(){
 rating=0;
 openModal('arrived','<article>'+details(ride)+'</article>'+t('rate')+'<div id="stars" dir="ltr">'+[1,2,3,4,5].map(n=>'<button aria-label="'+n+'/5" aria-pressed="false">★</button>').join('')+'</div><button class="primary" id="save">'+t('save')+'</button>');
 const stars=[...$('stars').children];
 stars.forEach((b,i)=>b.onclick=()=>{
  rating=i+1;stars.forEach((s,j)=>{s.classList.toggle('lit',j<rating);s.setAttribute('aria-pressed',j===i)});
 });
 $('save').onclick=closeModal;
}
function closeModal(){
 if($('save')&&ride){
  trips.unshift({...ride,rating,date:Date.now()});
  const saved=storage.set('trips',trips);
  ride=null;lock(false);$('history').disabled=false;update();
  if(!saved)$('notice').textContent=t('failed');
 }
 $('modal').close();
}
$('close').onclick=closeModal;
$('modal').oncancel=e=>{e.preventDefault();closeModal()};
function historyView(){
 openModal('history',trips.map(r=>'<article><button aria-label="'+t('remove')+'">'+icon('trash')+'</button>'+details(r)+'<small>'+new Date(r.date).toLocaleDateString(en?'en-GB':'ar-EG')+'</small></article>').join('')+`
 ${trips.length?'':'<p>'+t('empty')+'</p>'}<div>${t('sum')} <strong>${money(trips.reduce((s,r)=>s+r.total,0))}</strong></div>`);
 $('content').querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{
  trips.splice(i,1);const saved=storage.set('trips',trips);
  historyView();if(!saved)$('content').append(t('failed'));
  ($('content').querySelectorAll('button')[i]||$('close')).focus();
 });
}
$('history').onclick=historyView;
$('book').onclick=()=>{if(!ride)$('from').focus();else view.scrollIntoView()};
$('modal').setAttribute('aria-labelledby','heading');
$('time').onclick=()=>{try{$('time').showPicker?.()}catch{}};
drawCity();render();

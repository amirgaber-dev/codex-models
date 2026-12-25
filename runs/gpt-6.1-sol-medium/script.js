'use strict';
const places = [
  { id: 'airport', x: 2, y: 3, ar: 'المطار', en: 'Airport', dx: 18, dy: -45 },
  { id: 'station', x: 10, y: 5, ar: 'محطة القطار', en: 'Train station', dx: -72, dy: -48 },
  { id: 'market', x: 11, y: 6, ar: 'السوق', en: 'Market', dx: 88, dy: 33 },
  { id: 'mall', x: 17, y: 3, ar: 'المول', en: 'Mall', dx: -5, dy: -45 },
  { id: 'hospital', x: 5, y: 10, ar: 'المستشفى', en: 'Hospital', dx: -30, dy: -40 },
  { id: 'university', x: 14, y: 11, ar: 'الجامعة', en: 'University', dx: 24, dy: -40 },
  { id: 'stadium', x: 18, y: 16, ar: 'الاستاد', en: 'Stadium', dx: -35, dy: -40 },
  { id: 'beach', x: 7, y: 18, ar: 'الشاطئ', en: 'Beach', dx: 0, dy: -43 }
];
const copy = {
  ar: {
    brand:'رحلتي',brandCaption:'كل وجهة، بداية جديدة.',cityStatus:'مدينتك، على مهل',eyebrow:'مشوار جديد، بطريقتك',heading:'المدينة أقرب مما تظن',intro:'اختر وجهتك، ودع الطريق علينا.',introNote:'مدينة واحدة. وجهات لا تُنسى.',bookTitle:'إلى أين نأخذك؟',from:'نقطة الانطلاق',to:'وجهتك',chooseCar:'اختر سيارتك',economy:'اقتصادية',economySub:'خفيفة على جيبك',family:'عائلية',familySub:'مساحة للجميع',luxury:'فاخرة',luxurySub:'تفاصيل تستحقها',rideTime:'وقت الرحلة',timeNote:'الذروة: 07:00–09:00 و16:00–19:00 · ×1.25',couponLabel:'لديك كود خصم؟',distance:'المسافة',duration:'المدة المتوقعة',fare:'سعر الرحلة',discount:'الخصم',tax:'ضريبة القيمة المضافة (15%)',total:'الإجمالي',inclusive:'شامل الضريبة',startRide:'ابدأ الرحلة',bookingFootnote:'رحلة تجريبية على الخريطة · بدون دفع فعلي',mapEyebrow:'من هنا تبدأ الحكاية',mapTitle:'اكتشف طريقك',km:'كم',min:'دقيقة',pickOrigin:'حدد الانطلاق',pickDestination:'حدد الوصول',mapHint:'اضغط على أحد الأماكن',yourRoute:'مسارك عبر شوارع المدينة',ready:'جاهزون للانطلاق',simulation:'محاكاة الرحلة في 6 ثوانٍ',historyEyebrow:'كل مشوار له حكاية',myRides:'رحلاتي',totalSpent:'مجموع رحلاتك',footer:'مسافة صغيرة، تجربة مختلفة.',localNote:'رحلاتك محفوظة على هذا الجهاز',arrivedEyebrow:'وصلت بالسلامة',arrivedTitle:'وجهة جديدة، مشوار جميل.',ratingQuestion:'كيف كانت رحلتك؟',done:'تم، إلى مشوار جديد',savedNote:'حُفظت رحلتك تلقائيًا في «رحلاتي»',currency:'ر.س',normal:'خارج الذروة',peak:'وقت الذروة ×1.25',couponHint:'جرّب RAHLA10 أو WELCOME',couponInvalid:'هذا الكود غير معروف. جرّب RAHLA10 أو WELCOME.',couponMinimum:'كود WELCOME يتطلب سعر رحلة لا يقل عن 40 ريالًا قبل الضريبة.',couponSuccess:'تم تطبيق الكود! وفّرت {amount}.',samePlace:'اختر مكانين مختلفين للانطلاق والوصول.',choosePlace:'اختر مكانًا',emptyTitle:'هنا تبدأ حكاياتك القادمة',emptyText:'أكمل رحلتك الأولى، وستجد تفاصيلها هنا.',deleteRide:'حذف الرحلة',deleted:'حُذفت الرحلة من سجلك.',rating:'تقييم {n} من 5 نجوم',rated:'شكرًا لك! حُفظ تقييمك.',unrated:'بدون تقييم',onWay:'في الطريق إلى {place}',remaining:'{n} دقيقة متبقية',riding:'الرحلة جارية…',arriving:'لحظات ونصل',dark:'تفعيل الوضع الداكن',light:'تفعيل الوضع الفاتح',swap:'تبديل الانطلاق والوصول',zoomIn:'تكبير الخريطة',zoomOut:'تصغير الخريطة',zoomReset:'عرض الخريطة كاملة',mapTitleA11y:'خريطة المدينة',mapDesc:'خريطة تفاعلية لمساحة 20 × 20 كم. استخدم Tab للتنقل بين الأماكن وEnter أو مسافة لاختيارها.',mapGroup:'اختر النقطة على الخريطة',progress:'تقدم الرحلة',starGroup:'تقييم الرحلة من خمس نجوم',north:'حي النخيل',east:'حي الندى',central:'وسط المدينة',coast:'الواجهة البحرية',storageError:'تعذر الحفظ على هذا الجهاز. ستبقى رحلاتك متاحة حتى إغلاق الصفحة.',timeInvalid:'اختر وقتًا صالحًا للرحلة.',selectedFrom:'نقطة الانطلاق',selectedTo:'نقطة الوصول',selectAnnounce:'تم اختيار {place} — {type}.',bookingTitle:'رحلتي — المدينة أقرب',rideComplete:'وصلت إلى {place}. حُفظت الرحلة، ويمكنك تقييمها الآن.'
  },
  en: {
    brand:'Rahlati',brandCaption:'Every destination, a new beginning.',cityStatus:'Your city, at your pace',eyebrow:'A NEW WAY TO GET THERE',heading:'The city is closer than you think',intro:'Pick your destination. We’ll take it from here.',introNote:'One city. Countless little adventures.',bookTitle:'Where are we headed?',from:'PICKUP',to:'DESTINATION',chooseCar:'Your kind of ride',economy:'Economy',economySub:'Easy on your pocket',family:'Family',familySub:'Room for everyone',luxury:'Luxury',luxurySub:'A little extra comfort',rideTime:'Departure time',timeNote:'Peak: 07:00–09:00 & 16:00–19:00 · ×1.25',couponLabel:'Have a promo code?',distance:'Distance',duration:'Est. duration',fare:'Ride fare',discount:'Discount',tax:'VAT (15%)',total:'Total',inclusive:'Including VAT',startRide:'Let’s go',bookingFootnote:'A simulated city ride · No actual payment',mapEyebrow:'YOUR NEXT STORY STARTS HERE',mapTitle:'Find your way',km:'km',min:'min',pickOrigin:'Set pickup',pickDestination:'Set destination',mapHint:'Select a place on the map',yourRoute:'Your route through the city',ready:'Ready when you are',simulation:'A 6-second ride simulation',historyEyebrow:'A LITTLE HISTORY OF GETTING THERE',myRides:'My rides',totalSpent:'Total spent',footer:'A short distance. A different experience.',localNote:'Your rides are saved on this device',arrivedEyebrow:'YOU’VE ARRIVED',arrivedTitle:'New place. Great little journey.',ratingQuestion:'How was your ride?',done:'Done. On to the next one.',savedNote:'Your ride was automatically saved to My rides',currency:'SAR',normal:'Off-peak',peak:'Peak time ×1.25',couponHint:'Try RAHLA10 or WELCOME',couponInvalid:'Unknown code. Try RAHLA10 or WELCOME.',couponMinimum:'WELCOME needs a ride fare of at least SAR 40 before VAT.',couponSuccess:'Code applied! You saved {amount}.',samePlace:'Choose different places for pickup and destination.',choosePlace:'Choose a place',emptyTitle:'Your next stories start here',emptyText:'Complete your first ride to see its details here.',deleteRide:'Delete ride',deleted:'Ride deleted from your history.',rating:'Rate {n} out of 5 stars',rated:'Thank you! Your rating is saved.',unrated:'Not rated',onWay:'On the way to {place}',remaining:'{n} min remaining',riding:'Ride in progress…',arriving:'Almost there',dark:'Switch to dark mode',light:'Switch to light mode',swap:'Swap pickup and destination',zoomIn:'Zoom in',zoomOut:'Zoom out',zoomReset:'Show full map',mapTitleA11y:'City map',mapDesc:'Interactive 20 × 20 km city map. Use Tab to move between places and Enter or Space to select.',mapGroup:'Choose a point on the map',progress:'Ride progress',starGroup:'Rate your ride out of five stars',north:'PALM DISTRICT',east:'AL NADA',central:'CITY CENTER',coast:'THE WATERFRONT',storageError:'Could not save on this device. Your rides remain available until you close this page.',timeInvalid:'Choose a valid departure time.',selectedFrom:'Pickup',selectedTo:'Destination',selectAnnounce:'{place} selected as {type}.',bookingTitle:'Rahlati — The city is closer',rideComplete:'You arrived at {place}. Your ride is saved and ready to rate.'
  }
};
const $ = id => document.getElementById(id);
const findPlace = id => places.find(p => p.id === id);
const t = (key, values = {}) => Object.entries(values).reduce((text, [k,v]) => text.replaceAll(`{${k}}`, String(v)), copy[state.lang][key] || key);
const svgNS = 'http://www.w3.org/2000/svg';
const carFactors = { economy: 1, family: 1.35, luxury: 1.8 };
const state = {lang:'ar',theme:'light',origin:'airport',destination:'university',car:'economy',time:'10:00',coupon:'',pick:'origin',running:false,progress:0,snapshot:null,zoom:1,rides:[],arrivalId:null};
let toastTimer;
let storageWarning = false;
function readStorage(key) { try { return JSON.parse(localStorage.getItem(key)); } catch { return null; } }
function persist(key, data) {
  try { localStorage.setItem(key, JSON.stringify(data)); }
  catch { if (!storageWarning) { storageWarning = true; toast(t('storageError')); } }
}
const prefs = readStorage('rahlati-preferences');
if (prefs?.lang === 'en') state.lang = 'en';
if (prefs?.theme === 'dark') state.theme = 'dark';
const storedRides = readStorage('rahlati-rides');
if (Array.isArray(storedRides)) state.rides = storedRides.filter(r => r && typeof r.id === 'string' && /^[a-zA-Z0-9-]+$/.test(r.id) && findPlace(r.origin) && findPlace(r.destination) && r.origin !== r.destination && Object.hasOwn(carFactors,r.car) && typeof r.time === 'string' && /^([01]\d|2[0-3]):[0-5]\d$/.test(r.time) && ['distance','duration','fare','discount','tax','total','timestamp'].every(k => typeof r[k] === 'number' && Number.isFinite(r[k]) && r[k] >= 0) && Number.isFinite(new Date(r.timestamp).getTime()) && Number.isInteger(r.rating) && r.rating >= 0 && r.rating <= 5).sort((a,b) => b.timestamp-a.timestamp);
function icon(name, cls = 'icon') { return `<svg class="${cls}" aria-hidden="true"><use href="#i-${name}"/></svg>`; }
function svgEl(name, attrs = {}) { const el=document.createElementNS(svgNS,name); Object.entries(attrs).forEach(([k,v])=>el.setAttribute(k,v));return el; }
function money(value) { return `${value.toFixed(2)} ${t('currency')}`; }
function toast(message) { clearTimeout(toastTimer); $('toast').textContent=message; $('toast').classList.add('visible'); toastTimer=setTimeout(()=>$('toast').classList.remove('visible'),4200); }
function calculateFare(origin, destination, car, time, coupon) {
  const a=findPlace(origin), b=findPlace(destination);
  if(!a || !b || a.id===b.id || !/^([01]\d|2[0-3]):[0-5]\d$/.test(time)) return null;
  const distance=Math.round(Math.hypot(a.x-b.x,a.y-b.y)*1.3*10)/10;
  const duration=Math.ceil(distance*2.4);
  const [hour,minute]=time.split(':').map(Number), minutes=hour*60+minute;
  const peak=(minutes>=420 && minutes<540)||(minutes>=960 && minutes<1140);
  const fare=Math.max(20,(8+2.5*distance+0.4*duration)*carFactors[car]*(peak?1.25:1));
  const code=coupon.trim().toUpperCase();
  let discount=0, error='';
  if(code==='RAHLA10') discount=Math.min(fare*.1,15);
  else if(code==='WELCOME') { if(fare>=40) discount=12; else error='couponMinimum'; }
  else if(code) error='couponInvalid';
  const tax=(fare-discount)*.15;
  return {distance,duration,fare,discount,tax,total:fare-discount+tax,peak,error};
}
function currentFare() { return calculateFare(state.origin,state.destination,state.car,state.time,state.coupon); }
function renderFare() {
  const fare=currentFare();
  $('start-ride').disabled=state.running||!fare;
  $('start-ride').querySelector('span').textContent=t(state.running?'riding':'startRide');
  $('distance-value').textContent=fare?`${fare.distance.toFixed(1)} ${t('km')}`:'—';
  $('duration-value').textContent=fare?`${fare.duration} ${t('min')}`:'—';
  ['fare','discount','tax'].forEach(key=>$(key+'-value').textContent=fare?`${key==='discount'&&fare.discount? '− ' : ''}${money(fare[key])}`:'—');
  $('total-value').replaceChildren();
  if(fare) { $('total-value').append(document.createTextNode(fare.total.toFixed(2))); const unit=document.createElement('small');unit.textContent=t('currency');$('total-value').append(unit); } else $('total-value').textContent='—';
  $('discount-row').classList.toggle('has-discount',!!fare?.discount);
  $('peak-badge').textContent=fare?t(fare.peak?'peak':'normal'):'—';
  $('peak-badge').classList.toggle('is-peak',!!fare?.peak);
  const msg=$('coupon-message');msg.className='coupon-message';
  if(!fare){msg.textContent=t('timeInvalid');msg.classList.add('error');}
  else if(fare.error){msg.textContent=t(fare.error);msg.classList.add('error');}
  else if(fare.discount){msg.textContent=t('couponSuccess',{amount:money(fare.discount)});msg.classList.add('success');}
  else msg.textContent=t('couponHint');
  $('coupon').setAttribute('aria-invalid',String(!!fare?.error));
}
function renderSelects() {
  for(const type of ['origin','destination']) {
    const el=$(type);el.replaceChildren();
    for(const p of places){const option=document.createElement('option');option.value=p.id;option.textContent=p[state.lang];option.disabled=p.id===state[type==='origin'?'destination':'origin'];el.append(option);}
    el.value=state[type];
  }
}
// Every road is part of the same connected grid. Place coordinates use 50 SVG units per km.
const roadXs=[2,5,7,10,11,14,17,18];
const roadYs=[3,5,6,10,11,16,18];
function buildMap() {
  for(const x of roadXs) drawRoad(`M${x*50} 45V925`);
  for(const y of roadYs) drawRoad(`M45 ${y*50}H955`);
  for(const [cx,cy] of [[290,375],[320,425],[405,380],[585,375],[640,430],[760,625],[810,660],[765,710],[100,605],[195,610],[120,680]]) {
    const tree=svgEl('g');tree.append(svgEl('circle',{cx,cy:cy+4,r:12,opacity:.25}),svgEl('circle',{cx,cy,r:10}));$('trees').append(tree);
  }
  for(const p of places) {
    const g=svgEl('g',{class:'place','data-place':p.id,tabindex:'0',role:'button',transform:`translate(${p.x*50},${p.y*50})`});
    // An invisible 78-unit target keeps the map usable on narrow touch screens.
    g.append(svgEl('circle',{r:39,fill:'transparent'}));
    const label=svgEl('g',{transform:`translate(${p.dx},${p.dy})`,filter:'url(#marker-shadow)'});
    label.append(svgEl('rect',{class:'place-label-bg',x:-75,y:-22,width:150,height:44,rx:12}),svgEl('text',{class:'place-label',y:2}));
    g.append(label,svgEl('circle',{class:'place-dot',r:15}),svgEl('circle',{class:'place-core',r:5}));
    g.addEventListener('click',()=>selectMapPlace(p.id));
    g.addEventListener('keydown',event=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();selectMapPlace(p.id);}});
    $('places').append(g);
  }
}
function drawRoad(d) {
  $('roads-border').append(svgEl('path',{d,fill:'none',stroke:'var(--road-border)','stroke-width':27,'stroke-linecap':'round'}));
  $('roads').append(svgEl('path',{d,fill:'none',stroke:'var(--road)','stroke-width':23,'stroke-linecap':'round'}));
  $('road-center').append(svgEl('path',{d,fill:'none',stroke:'var(--road-center)','stroke-width':1,'stroke-dasharray':'5 9'}));
}
function renderMapLabels() {
  for(const p of places) {
    const g=document.querySelector(`[data-place="${p.id}"]`),text=g.querySelector('text'),bg=g.querySelector('.place-label-bg');
    text.textContent=p[state.lang];text.style.direction=state.lang==='ar'?'rtl':'ltr';
    const width=Math.max(102,text.getComputedTextLength()+30);bg.setAttribute('width',width);bg.setAttribute('x',-width/2);
    const selected=p.id===state.origin?'selectedFrom':p.id===state.destination?'selectedTo':null;
    g.setAttribute('aria-label',p[state.lang]+(selected?` — ${t(selected)}`:''));
    g.setAttribute('aria-pressed',String(!!selected));
    g.classList.toggle('selected-origin',p.id===state.origin);g.classList.toggle('selected-destination',p.id===state.destination);
    g.setAttribute('aria-disabled',String(state.running));
  }
  document.querySelectorAll('[data-map-label]').forEach(el=>el.textContent=t(el.dataset.mapLabel));
}
// Dijkstra follows the visible road graph, never cutting across city blocks.
function roadRoute(origin,destination) {
  const a=findPlace(origin),b=findPlace(destination);
  const nodes=roadXs.flatMap(x=>roadYs.map(y=>({x,y,key:`${x},${y}`})));
  const distances=new Map(nodes.map(n=>[n.key,Infinity])),previous=new Map(),unvisited=new Set(nodes.map(n=>n.key));
  const start=`${a.x},${a.y}`,end=`${b.x},${b.y}`;distances.set(start,0);
  while(unvisited.size){
    let current=null,best=Infinity;
    for(const key of unvisited)if(distances.get(key)<best){current=key;best=distances.get(key);}
    if(current===null||current===end)break;
    unvisited.delete(current);
    const [x,y]=current.split(',').map(Number),xi=roadXs.indexOf(x),yi=roadYs.indexOf(y);
    const neighbours=[[roadXs[xi-1],y],[roadXs[xi+1],y],[x,roadYs[yi-1]],[x,roadYs[yi+1]]].filter(([nx,ny])=>nx!==undefined&&ny!==undefined);
    for(const [nx,ny] of neighbours){const key=`${nx},${ny}`;if(!unvisited.has(key))continue;const next=best+Math.abs(x-nx)+Math.abs(y-ny);if(next<distances.get(key)){distances.set(key,next);previous.set(key,current);}}
  }
  const route=[];let at=end;while(at){const [x,y]=at.split(',').map(Number);route.unshift({x:x*50,y:y*50});at=previous.get(at);}
  return route.filter((p,i,all)=>i===0||i===all.length-1||!((all[i-1].x===p.x&&p.x===all[i+1].x)||(all[i-1].y===p.y&&p.y===all[i+1].y)));
}
function roundedPath(points) {
  let d=`M${points[0].x} ${points[0].y}`;
  for(let i=1;i<points.length-1;i++){
    const p=points[i],prev=points[i-1],next=points[i+1];
    const before=Math.hypot(p.x-prev.x,p.y-prev.y),after=Math.hypot(next.x-p.x,next.y-p.y),r=Math.min(10,before/3,after/3);
    const x1=p.x+(prev.x-p.x)*r/before,y1=p.y+(prev.y-p.y)*r/before,x2=p.x+(next.x-p.x)*r/after,y2=p.y+(next.y-p.y)*r/after;
    d+=` L${x1} ${y1} Q${p.x} ${p.y} ${x2} ${y2}`;
  }
  const last=points.at(-1);return d+` L${last.x} ${last.y}`;
}
function renderRoute() {
  if(state.running)return;
  const d=roundedPath(roadRoute(state.origin,state.destination));
  for(const id of ['route-outline','route-path','route-dashes'])$(id).setAttribute('d',d);
  positionCar(0);
}
function positionCar(fraction) {
  const path=$('route-path'),length=path.getTotalLength(),distance=length*fraction;
  const point=path.getPointAtLength(distance),before=path.getPointAtLength(Math.max(0,distance-1)),after=path.getPointAtLength(Math.min(length,distance+1));
  const angle=Math.atan2(after.y-before.y,after.x-before.x)*180/Math.PI;
  $('moving-car').setAttribute('transform',`translate(${point.x},${point.y}) rotate(${angle})`);
}
function setPick(type) {
  state.pick=type;
  for(const key of ['origin','destination']){$('pick-'+key).classList.toggle('active',key===type);$('pick-'+key).setAttribute('aria-pressed',String(key===type));}
}
function selectMapPlace(id) {
  if(state.running)return;
  const other=state.pick==='origin'?'destination':'origin';
  if(id===state[other]){toast(t('samePlace'));return;}
  const picked=state.pick;state[picked]=id;
  toast(t('selectAnnounce',{place:findPlace(id)[state.lang],type:t(picked==='origin'?'selectedFrom':'selectedTo')}));
  if(picked==='origin')setPick('destination');
  updateBooking();
}
function updateBooking() { renderSelects();renderFare();renderMapLabels();renderRoute(); }
function renderHistory() {
  $('history-count').textContent=String(state.rides.length);
  $('history-total').textContent=money(state.rides.reduce((sum,ride)=>sum+ride.total,0));
  const list=$('history-list');list.replaceChildren();
  if(!state.rides.length){
    const empty=document.createElement('div');empty.className='history-empty';
    empty.innerHTML=`<span class="empty-icon">${icon('pin')}</span><div><h3>${t('emptyTitle')}</h3><p>${t('emptyText')}</p></div>`;list.append(empty);return;
  }
  for(const ride of state.rides){
    const item=document.createElement('article');item.className='history-item';
    const a=findPlace(ride.origin),b=findPlace(ride.destination);
    const date=new Intl.DateTimeFormat(state.lang==='ar'?'ar-EG':'en-GB',{day:'numeric',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit'}).format(new Date(ride.timestamp));
    item.innerHTML=`<span class="history-car">${icon('car','car-icon')}</span><div class="history-info"><div class="history-route"><span>${a[state.lang]}</span>${icon('arrow')}<span>${b[state.lang]}</span></div><div class="history-meta"><span>${date}</span><span>·</span><span>${t(ride.car)}</span><span>·</span><span>${ride.distance.toFixed(1)} ${t('km')}</span><span>·</span><span>${ride.duration} ${t('min')}</span><span>·</span><span>${t('rideTime')}: ${ride.time}</span></div></div><strong class="history-price">${money(ride.total)}</strong><span class="history-rating${ride.rating?'':' history-unrated'}" aria-label="${ride.rating?t('rating',{n:ride.rating}):t('unrated')}">${ride.rating?'★'.repeat(ride.rating)+'☆'.repeat(5-ride.rating):t('unrated')}</span>`;
    const del=document.createElement('button');del.type='button';del.className='delete-ride';del.setAttribute('aria-label',`${t('deleteRide')}: ${a[state.lang]} — ${b[state.lang]}`);del.innerHTML=icon('trash');
    del.addEventListener('click',()=>{
      const index=state.rides.findIndex(r=>r.id===ride.id);state.rides=state.rides.filter(r=>r.id!==ride.id);persist('rahlati-rides',state.rides);renderHistory();toast(t('deleted'));
      const buttons=document.querySelectorAll('.delete-ride');if(buttons.length)buttons[Math.min(index,buttons.length-1)].focus();else {$('history-title').tabIndex=-1;$('history-title').focus();}
    });item.append(del);list.append(item);
  }
}
function renderProgress() {
  if(!state.snapshot)return;
  const destination=findPlace(state.snapshot.destination)[state.lang],remaining=Math.ceil(state.snapshot.duration*(1-state.progress));
  $('progress-title').textContent=t('onWay',{place:destination});$('remaining-time').textContent=remaining?t('remaining',{n:remaining}):t('arriving');
  $('progress-fill').style.width=`${state.progress*100}%`;
  $('progress-track').setAttribute('aria-valuenow',Math.round(state.progress*100));
  $('progress-track').setAttribute('aria-valuetext',t('remaining',{n:remaining}));
}
function toggleBookingControls(disabled) {
  for(const el of document.querySelectorAll('#origin,#destination,#swap,input[name=car],#ride-time,#coupon,#pick-origin,#pick-destination'))el.disabled=disabled;
  document.querySelectorAll('.place').forEach(el=>el.setAttribute('aria-disabled',String(disabled)));
}
function startRide() {
  if(state.running)return;
  const fare=currentFare();if(!fare){toast(t('timeInvalid'));return;}
  state.running=true;state.progress=0;state.snapshot={...fare,origin:state.origin,destination:state.destination,car:state.car,time:state.time};
  state.zoom=1;updateZoom();toggleBookingControls(true);renderFare();
  $('map-idle').hidden=true;$('ride-progress').hidden=false;renderProgress();
  // On phones, keep the running car visible after starting from the booking card.
  if(window.matchMedia('(max-width: 760px)').matches)$('map-canvas').scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'center'});
  let started=null;
  function animate(now){
    if(started===null)started=now;
    state.progress=Math.min(1,(now-started)/6000);
    // A gentle ease at both ends preserves smooth motion and the full six-second ride.
    const eased=state.progress*state.progress*(3-2*state.progress);
    positionCar(eased);renderProgress();
    if(state.progress<1)requestAnimationFrame(animate);else finishRide();
  }
  requestAnimationFrame(animate);
}
function finishRide() {
  state.running=false;
  const ride={...state.snapshot,id:`${Date.now()}-${Math.random().toString(36).slice(2,9)}`,timestamp:Date.now(),rating:0};
  state.rides.unshift(ride);state.arrivalId=ride.id;persist('rahlati-rides',state.rides);
  toggleBookingControls(false);renderFare();renderHistory();renderArrival();
  $('arrival-dialog').showModal();
}
function renderArrival() {
  const ride=state.rides.find(r=>r.id===state.arrivalId);if(!ride)return;
  $('arrival-route').textContent=`${findPlace(ride.origin)[state.lang]} ← ${findPlace(ride.destination)[state.lang]}`;
  if(state.lang==='en')$('arrival-route').textContent=`${findPlace(ride.origin).en} → ${findPlace(ride.destination).en}`;
  $('arrival-distance').textContent=`${ride.distance.toFixed(1)} ${t('km')}`;$('arrival-duration').textContent=`${ride.duration} ${t('min')}`;$('arrival-total').textContent=money(ride.total);
  const stars=$('rating-stars');stars.replaceChildren();
  for(let n=1;n<=5;n++){
    const button=document.createElement('button');button.type='button';button.textContent='★';button.className=n<=ride.rating?'selected':'';button.setAttribute('aria-label',t('rating',{n}));button.setAttribute('aria-pressed',String(n===ride.rating));button.dataset.rating=n;
    button.addEventListener('click',()=>{ride.rating=n;persist('rahlati-rides',state.rides);renderArrival();renderHistory();$('rating-stars').querySelector(`[data-rating="${n}"]`).focus();});
    button.addEventListener('keydown',event=>{if(['ArrowLeft','ArrowRight','Home','End'].includes(event.key)){event.preventDefault();const next=event.key==='Home'?1:event.key==='End'?5:Math.min(5,Math.max(1,n+(event.key==='ArrowRight'?1:-1)));stars.querySelector(`[data-rating="${next}"]`).focus();}});
    stars.append(button);
  }
  $('rating-feedback').textContent=ride.rating?t('rated'):'';
}
function closeArrival() { $('arrival-dialog').close(); }
$('arrival-dialog').addEventListener('close',()=>{state.arrivalId=null;$('ride-progress').hidden=true;$('map-idle').hidden=false;renderRoute();$('start-ride').focus({preventScroll:true});});
function updateZoom(){const size=1000/state.zoom,offset=(1000-size)/2;$('city-map').setAttribute('viewBox',`${offset} ${offset} ${size} ${size}`);$('zoom-in').disabled=state.zoom>=1.8;$('zoom-out').disabled=state.zoom<=1;document.querySelector('.map-scale>span:first-child').style.width=`${(window.matchMedia('(max-width: 760px)').matches?27:42)*state.zoom}px`;}
function applyTheme() {
  document.documentElement.dataset.theme=state.theme;
  $('theme-toggle').setAttribute('aria-label',t(state.theme==='light'?'dark':'light'));
  $('theme-toggle').innerHTML=icon(state.theme==='light'?'moon':'sun');
  document.querySelector('meta[name=theme-color]').content=state.theme==='light'?'#f5f6f2':'#14251f';
}
function applyLanguage() {
  document.documentElement.lang=state.lang;document.documentElement.dir=state.lang==='ar'?'rtl':'ltr';document.title=t('bookingTitle');
  for(const el of document.querySelectorAll('[data-i18n]')) {
    const key=el.dataset.i18n;
    if(key==='heading'){el.textContent=t(key);const dot=document.createElement('span');dot.className='accent';dot.textContent='.';el.append(dot);}
    else el.textContent=t(key);
  }
  $('language-toggle').innerHTML=state.lang==='ar'?'EN <span aria-hidden="true">↗</span>':'عربي <span aria-hidden="true">↖</span>';
  $('language-toggle').lang=state.lang==='ar'?'en':'ar';$('language-toggle').setAttribute('aria-label',state.lang==='ar'?'Switch to English':'التبديل إلى العربية');
  $('coupon').placeholder=state.lang==='ar'?'RAHLA10 أو WELCOME':'RAHLA10 or WELCOME';
  for(const [id,key] of [['swap','swap'],['zoom-in','zoomIn'],['zoom-out','zoomOut'],['zoom-reset','zoomReset'],['progress-track','progress'],['rating-stars','starGroup']])$(id).setAttribute('aria-label',t(key));
  document.querySelector('.brand').setAttribute('aria-label',t('brand'));
  document.querySelector('.map-pick-tabs').setAttribute('aria-label',t('mapGroup'));
  $('map-svg-title').textContent=t('mapTitleA11y');$('map-svg-desc').textContent=t('mapDesc');
  applyTheme();renderSelects();renderFare();renderMapLabels();renderHistory();renderProgress();renderArrival();
}
buildMap();applyLanguage();renderRoute();updateZoom();
for(const type of ['origin','destination'])$(type).addEventListener('change',event=>{if(state.running)return;const other=type==='origin'?'destination':'origin';if(event.target.value===state[other]){toast(t('samePlace'));renderSelects();return;}state[type]=event.target.value;updateBooking();});
$('swap').addEventListener('click',()=>{if(state.running)return;[state.origin,state.destination]=[state.destination,state.origin];updateBooking();});
for(const input of document.querySelectorAll('input[name=car]'))input.addEventListener('change',()=>{state.car=input.value;renderFare();});
$('ride-time').addEventListener('input',event=>{state.time=event.target.value;renderFare();});
$('coupon').addEventListener('input',event=>{state.coupon=event.target.value;renderFare();});
$('pick-origin').addEventListener('click',()=>setPick('origin'));$('pick-destination').addEventListener('click',()=>setPick('destination'));
$('start-ride').addEventListener('click',startRide);$('close-arrival').addEventListener('click',closeArrival);
$('language-toggle').addEventListener('click',()=>{state.lang=state.lang==='ar'?'en':'ar';applyLanguage();persist('rahlati-preferences',{lang:state.lang,theme:state.theme});});
$('theme-toggle').addEventListener('click',()=>{state.theme=state.theme==='light'?'dark':'light';applyTheme();persist('rahlati-preferences',{lang:state.lang,theme:state.theme});});
$('zoom-in').addEventListener('click',()=>{state.zoom=Math.min(1.8,+(state.zoom+.2).toFixed(1));updateZoom();});
$('zoom-out').addEventListener('click',()=>{state.zoom=Math.max(1,+(state.zoom-.2).toFixed(1));updateZoom();});
$('zoom-reset').addEventListener('click',()=>{state.zoom=1;updateZoom();});
window.addEventListener('resize',updateZoom);

'use strict';
const $ = id => document.getElementById(id);
const places = [
 {id:'airport',ar:'المطار',en:'Airport',x:2,y:3},
 {id:'station',ar:'محطة القطار',en:'Train station',x:10,y:5},
 {id:'market',ar:'السوق',en:'Market',x:11,y:6},
 {id:'mall',ar:'المول',en:'Mall',x:17,y:3},
 {id:'hospital',ar:'المستشفى',en:'Hospital',x:5,y:10},
 {id:'university',ar:'الجامعة',en:'University',x:14,y:11},
 {id:'stadium',ar:'الاستاد',en:'Stadium',x:18,y:16},
 {id:'beach',ar:'الشاطئ',en:'Beach',x:7,y:18}
];
const translations = {
 ar:{brand:'رحلتي',headerNote:'مسافات صغيرة. تجارب كبيرة.',eyebrow:'مدينتك، على طريقتك',headline:'إلى أين تأخذك المدينة؟',subtitle:'اختر وجهتك. والباقي رحلة لطيفة.',cityScale:'كيلومتر من الاحتمالات',yourRide:'خطّط لرحلتك',rideSettings:'إعدادات الرحلة',from:'نقطة الانطلاق',to:'وجهتك',swap:'تبديل الانطلاق والوصول',chooseCar:'مساحتك على الطريق',carHint:'اختر سيارتك',economy:'اقتصادية',family:'عائلية',luxury:'فاخرة',rideTime:'وقت الرحلة',promo:'كود الخصم',distance:'المسافة',duration:'المدة المتوقعة',normalTime:'خارج الذروة',peak:'وقت الذروة ×1.25',fare:'سعر الرحلة',discount:'الخصم',tax:'الضريبة (15%)',total:'الإجمالي',start:'ابدأ الرحلة',simulation:'رحلة تجريبية على خريطة افتراضية · لا دفع فعلي',explore:'اكتشف المحيط',mapTitle:'مدينة فيها كل وجهاتك',interactive:'خريطة تفاعلية',pickOrigin:'حدّد الانطلاق',pickDestination:'حدّد الوصول',mapTip:'اضغط على أحد الأماكن',km:'كم',min:'دقيقة',currency:'ريال',mapCredit:'خريطة مرسومة خصيصًا لرحلتي',yourStories:'كل رحلة، حكاية',myRides:'رحلاتي',totalSpent:'مجموع الرحلات',footer:'رحلتي · استمتع بالطريق، قبل الوصول.',arrived:'وصلت بالسلامة',arrivalTitle:'وجهة جديدة، حكاية جديدة.',rateRide:'كيف كانت رحلتك؟',saved:'حُفظت رحلتك في «رحلاتي».',anotherRide:'رحلة أخرى؟',empty:'المدينة تنتظرك. رحلتك الأولى تبدأ من هنا.',delete:'حذف',unrated:'بدون تقييم',rated:'شكرًا! حُفظ تقييمك.',invalidCode:'هذا الكود غير معروف. جرّب RAHLA10 أو WELCOME.',notEligible:'كود WELCOME يتطلب سعر رحلة لا يقل عن 40 ريالًا.',couponApplied:'تم تطبيق الخصم بنجاح.',couponHint:'جرّب RAHLA10 لخصم 10%، حتى 15 ريالًا.',choose:'اختر مكانًا',selectBoth:'حدّد الانطلاق والوصول لرسم المسار.',same:'اختر مكانًا مختلفًا عن النقطة الأخرى.',onWay:'أنت في الطريق',remaining:'دقيقة متبقية',dark:'تفعيل الوضع الداكن',light:'تفعيل الوضع الفاتح',close:'إغلاق',mapLabel:'اختيار نقطة على الخريطة',mapDesc:'مدينة افتراضية مساحتها 20 × 20 كيلومتر. انتقل بين أزرار الأماكن بلوحة المفاتيح ثم اضغط Enter أو مسافة.',progress:'تقدم الرحلة',rating:'تقييم الرحلة من خمس نجوم',timeRequired:'اختر وقتًا صالحًا للرحلة.',storageError:'تعذّر الحفظ في المتصفح؛ تبقى البيانات لهذه الجلسة فقط.',estimated:'المسافة تقديرية: الخط المستقيم × 1.3.'},
 en:{brand:'rahlati',headerNote:'Small distances. Great experiences.',eyebrow:'YOUR CITY, YOUR WAY',headline:'Where will the city take you?',subtitle:'Pick a destination. Enjoy the way there.',cityScale:'kilometres of possibility',yourRide:'Plan your ride',rideSettings:'Ride settings',from:'Starting point',to:'Your destination',swap:'Swap starting point and destination',chooseCar:'Your space on the road',carHint:'Choose your car',economy:'Economy',family:'Family',luxury:'Luxury',rideTime:'Ride time',promo:'Promo code',distance:'Distance',duration:'Estimated time',normalTime:'Off-peak',peak:'Peak time ×1.25',fare:'Ride fare',discount:'Discount',tax:'Tax (15%)',total:'Total',start:'Start ride',simulation:'A simulated city ride · No actual payment',explore:'EXPLORE AROUND YOU',mapTitle:'A city of possibilities',interactive:'Interactive map',pickOrigin:'Set start',pickDestination:'Set destination',mapTip:'Select a place on the map',km:'km',min:'min',currency:'SAR',mapCredit:'A map drawn for Rahlati',yourStories:'EVERY RIDE, A STORY',myRides:'My rides',totalSpent:'Total spent',footer:'Rahlati · Enjoy the journey, before you arrive.',arrived:'YOU HAVE ARRIVED',arrivalTitle:'New destination. New story.',rateRide:'How was your ride?',saved:'Your ride is saved in My rides.',anotherRide:'Another ride?',empty:'The city is waiting. Your first ride starts here.',delete:'Delete',unrated:'Not rated',rated:'Thank you! Your rating is saved.',invalidCode:'Unknown code. Try RAHLA10 or WELCOME.',notEligible:'WELCOME requires a ride fare of at least SAR 40.',couponApplied:'Your discount has been applied.',couponHint:'Try RAHLA10: 10% off, up to SAR 15.',choose:'Choose a place',selectBoth:'Choose a start and destination to see the route.',same:'Choose a place different from the other point.',onWay:'On your way',remaining:'min remaining',dark:'Enable dark mode',light:'Enable light mode',close:'Close',mapLabel:'Select a point on the map',mapDesc:'A fictional 20 × 20 kilometre city. Tab between place buttons and press Enter or Space to select.',progress:'Ride progress',rating:'Rate your ride out of five stars',timeRequired:'Choose a valid ride time.',storageError:'Browser storage is unavailable; data is kept for this session only.',estimated:'Estimated distance: straight line × 1.3.'}
};
let storageAvailable = true;
function read(key, fallback) { try { const value = localStorage.getItem(key); return value === null ? fallback : JSON.parse(value); } catch { return fallback; } }
function save(key, value) { try { localStorage.setItem(key, JSON.stringify(value)); } catch { storageAvailable = false; } }
let lang = read('rahlati-language','ar') === 'en' ? 'en':'ar';
let dark = read('rahlati-dark',false) === true;
let history = read('rahlati-rides',[]);
const carFactors = {economy:1, family:1.35, luxury:1.8};
if (!Array.isArray(history)) history=[];
history = history.filter(r => r && typeof r.id==='string' && places.some(p=>p.id===r.origin) && places.some(p=>p.id===r.destination) && r.origin!==r.destination && Object.hasOwn(carFactors,r.car) && ['total','distance','duration','fare','discount','tax'].every(k=>typeof r[k]==='number' && Number.isFinite(r[k]) && r[k]>=0) && Number.isFinite(new Date(r.date).getTime()) && Number.isInteger(r.rating) && r.rating>=0 && r.rating<=5).sort((a,b)=>new Date(b.date)-new Date(a.date));
let origin='airport', destination='university', pick='origin', riding=false, quote=null, routePoints=[], currentRide=null, progressValue=0;
const t = key => translations[lang][key] || key;
const name = id => places.find(p=>p.id===id)?.[lang] || '';
const money = n => `${n.toFixed(2)} ${t('currency')}`;
const ns='http://www.w3.org/2000/svg';
function svgNode(tag,attrs) { const el=document.createElementNS(ns,tag); Object.entries(attrs).forEach(([k,v])=>el.setAttribute(k,v)); return el; }
function calculate(a,b,car,time,code) {
 const distance=Math.round(Math.hypot(a.x-b.x,a.y-b.y)*1.3*10)/10;
 const duration=Math.ceil(distance*2.4);
 const [hours,minutes]=time.split(':').map(Number), mins=hours*60+minutes;
 const peak=(mins>=420 && mins<540)||(mins>=960 && mins<1140);
 const fare=Math.max(20,(8+2.5*distance+0.4*duration)*carFactors[car]*(peak?1.25:1));
 let discount=0, message='couponHint', error=false;
 const normalized=code.trim().toUpperCase();
 if(normalized==='RAHLA10'){discount=Math.min(fare*.1,15);message='couponApplied';}
 else if(normalized==='WELCOME'){if(fare>=40){discount=12;message='couponApplied';}else{message='notEligible';error=true;}}
 else if(normalized){message='invalidCode';error=true;}
 const tax=(fare-discount)*.15;
 return {distance,duration,peak,fare,discount,tax,total:fare-discount+tax,message,error};
}
function populateSelects(){
 ['origin','destination'].forEach(id=>{
  const select=$(id);select.replaceChildren();const blank=new Option(t('choose'),'');select.add(blank);
  places.forEach(p=>{const option=new Option(p[lang],p.id);option.disabled=p.id===(id==='origin'?destination:origin);select.add(option);});
  select.value=id==='origin'?origin:destination;
 });
}
function renderPlaces(){
 $('places').replaceChildren();
 places.forEach(p=>{
  const selected=p.id===origin||p.id===destination;
  const group=svgNode('g',{class:`map-place${selected?' selected':''}`,transform:`translate(${p.x*20} ${p.y*20})`,tabindex:riding?'-1':'0',role:'button','aria-label':`${p[lang]} · x=${p.x}, y=${p.y} ${t('km')} · ${t(pick==='origin'?'pickOrigin':'pickDestination')}`,'aria-pressed':String(selected),'aria-disabled':String(riding)});
  group.append(svgNode('circle',{class:'marker-ring',r:6}),svgNode('circle',{class:'marker-core',r:2.4}));
  const label=svgNode('text',{class:'place-label',x:0,y:-13,'text-anchor':'middle',direction:lang==='ar'?'rtl':'ltr'});
  const first=svgNode('tspan',{x:0});first.textContent=p[lang];
  const second=svgNode('tspan',{x:0,dy:8,class:'secondary',direction:lang==='ar'?'ltr':'rtl'});second.textContent=p[lang==='ar'?'en':'ar'];
  label.append(first,second);group.append(label);
  group.addEventListener('click',()=>selectPlace(p.id));
  group.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();selectPlace(p.id);const replacement=[...$('places').children].find(el=>el.getAttribute('transform')===group.getAttribute('transform'));replacement?.focus();}});
  $('places').append(group);
 });
}
function selectPlace(id){
 if(riding)return;
 if(id===(pick==='origin'?destination:origin)){$('mapStatus').textContent=t('same');return;}
 if(pick==='origin'){origin=id;pick='destination';}else{destination=id;pick='origin';}
 populateSelects();renderModes();update();
}
function renderModes(){
 $('pickOrigin').setAttribute('aria-pressed',String(pick==='origin'));
 $('pickDestination').setAttribute('aria-pressed',String(pick==='destination'));
 renderPlaces();
}
function drawRoute(){
 if(!origin||!destination){routePoints=[];$('route').setAttribute('d','');$('routeHalo').setAttribute('d','');return;}
 const a=places.find(p=>p.id===origin),b=places.find(p=>p.id===destination);
 // All coordinates are on the SVG's one-kilometre street grid.
 const middleX=Math.round((a.x+b.x)/2);
 const candidates=[[a.x*20,a.y*20],[middleX*20,a.y*20],[middleX*20,b.y*20],[b.x*20,b.y*20]];
 routePoints=candidates.filter((p,i)=>!i||p[0]!==candidates[i-1][0]||p[1]!==candidates[i-1][1]);
 const d=routePoints.map((p,i)=>`${i?'L':'M'}${p[0]} ${p[1]}`).join(' ');
 $('route').setAttribute('d',d);$('routeHalo').setAttribute('d',d);
}
function update(){
 renderPlaces();drawRoute();
 const time=$('time').value;
 const validTime=/^([01]\d|2[0-3]):[0-5]\d$/.test(time);
 const a=places.find(p=>p.id===origin),b=places.find(p=>p.id===destination);
 quote=a&&b&&a!==b&&validTime?calculate(a,b,document.querySelector('input[name="car"]:checked').value,time,$('coupon').value):null;
 ['distance','duration','fare','discount','tax','total'].forEach(key=>{
  $(key).textContent=!quote?'—':key==='distance'?`${quote.distance.toFixed(1)} ${t('km')}`:key==='duration'?`${quote.duration} ${t('min')}`:money(quote[key]);
 });
 $('distance').title=t('estimated');
 $('peakBadge').textContent=t(quote?.peak?'peak':'normalTime');
 $('couponMessage').textContent=t(!validTime?'timeRequired':quote?.message||'couponHint');
 $('couponMessage').className=`field-message ${!validTime||quote?.error?'error':quote?.discount?'success':''}`;
 $('start').disabled=riding||!quote;
 $('mapStatus').textContent=origin&&destination?`${name(origin)} ${lang==='ar'?'←':'→'} ${name(destination)}`:t('selectBoth');
 if(riding)renderProgress();
}
function renderHistory(){
 $('historyTotal').textContent=money(history.reduce((sum,r)=>sum+r.total,0));
 const list=$('historyList');list.replaceChildren();
 if(!history.length){const empty=document.createElement('div');empty.className='empty-state';empty.textContent=t('empty');list.append(empty);return;}
 history.forEach(ride=>{
  const row=document.createElement('article');row.className='history-row';
  const icon=document.createElement('span');icon.className='history-icon';icon.textContent='↗';icon.setAttribute('aria-hidden','true');
  const route=document.createElement('div');route.className='history-route';
  const title=document.createElement('strong');title.textContent=`${name(ride.origin)} ${lang==='ar'?'←':'→'} ${name(ride.destination)}`;
  const details=document.createElement('small');details.textContent=`${new Date(ride.date).toLocaleString(lang==='ar'?'ar-EG':'en-GB',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})} · ${t(ride.car)} · ${ride.distance.toFixed(1)} ${t('km')} · ${ride.duration} ${t('min')}`;
  route.append(title,details);
  const cost=document.createElement('div');cost.className='history-cost';cost.textContent=money(ride.total);
  const rating=document.createElement('small');rating.textContent=ride.rating?`${'★'.repeat(ride.rating)} (${ride.rating}/5)`:t('unrated');cost.append(rating);
  const del=document.createElement('button');del.className='delete-ride';del.textContent=t('delete');del.setAttribute('aria-label',`${t('delete')}: ${name(ride.origin)} — ${name(ride.destination)}`);
  del.addEventListener('click',()=>{const index=history.findIndex(r=>r.id===ride.id);history=history.filter(r=>r.id!==ride.id);save('rahlati-rides',history);renderHistory();const buttons=list.querySelectorAll('button');if(buttons.length)buttons[Math.min(index,buttons.length-1)].focus();else $('start').focus();});
  row.append(icon,route,cost,del);list.append(row);
 });
}
function renderProgress(){
 $('progressLabel').textContent=t('onWay');
 $('remaining').textContent=`${Math.ceil(currentRide.duration*(1-progressValue))} ${t('remaining')}`;
 $('progress').value=progressValue*100;
}
function renderArrival(){
 if(!currentRide)return;
 $('arrivalRoute').textContent=`${name(currentRide.origin)} ${lang==='ar'?'←':'→'} ${name(currentRide.destination)}`;
 $('arrivalSummary').textContent=`${currentRide.distance.toFixed(1)} ${t('km')} · ${currentRide.duration} ${t('min')} · ${money(currentRide.total)}`;
 $('stars').replaceChildren();
 for(let i=1;i<=5;i++){
  const star=document.createElement('button');star.type='button';star.textContent='★';star.className=i<=currentRide.rating?'active':'';star.setAttribute('aria-label',`${i} / 5`);star.setAttribute('aria-pressed',String(currentRide.rating===i));
  star.addEventListener('click',()=>{currentRide.rating=i;const saved=history.find(r=>r.id===currentRide.id);if(saved)saved.rating=i;save('rahlati-rides',history);renderHistory();renderArrival();$('stars').children[i-1].focus();});
  $('stars').append(star);
 }
 $('ratingMessage').textContent=t(!storageAvailable?'storageError':currentRide.rating?'rated':'saved');
}
function setRideLock(locked){$('rideControls').disabled=locked;$('pickOrigin').disabled=locked;$('pickDestination').disabled=locked;$('start').disabled=locked;}
function startRide(){
 if(riding||!quote)return;
 riding=true;progressValue=0;
 currentRide={...quote,id:`${Date.now()}-${Math.random().toString(36).slice(2)}`,origin,destination,car:document.querySelector('input[name="car"]:checked').value,time:$('time').value,date:new Date().toISOString(),rating:0};
 setRideLock(true);renderPlaces();$('progressPanel').hidden=false;renderProgress();
 const segments=routePoints.slice(1).map((p,i)=>({a:routePoints[i],b:p,length:Math.hypot(p[0]-routePoints[i][0],p[1]-routePoints[i][1])}));
 const totalLength=segments.reduce((sum,s)=>sum+s.length,0);
 const car=$('movingCar');car.setAttribute('visibility','visible');
 let started;
 function frame(now){
  if(started===undefined)started=now;
  progressValue=Math.min((now-started)/6000,1);
  const eased=progressValue*progressValue*(3-2*progressValue);
  let travelled=eased*totalLength,segment=segments[segments.length-1];
  for(const s of segments){segment=s;if(travelled<=s.length)break;travelled-=s.length;}
  const fraction=Math.min(1,travelled/segment.length);
  const x=segment.a[0]+(segment.b[0]-segment.a[0])*fraction,y=segment.a[1]+(segment.b[1]-segment.a[1])*fraction;
  const angle=Math.atan2(segment.b[1]-segment.a[1],segment.b[0]-segment.a[0])*180/Math.PI;
  car.setAttribute('transform',`translate(${x} ${y}) rotate(${angle})`);renderProgress();
  if(progressValue<1)requestAnimationFrame(frame);else finishRide();
 }
 requestAnimationFrame(frame);
}
function finishRide(){
 riding=false;currentRide.date=new Date().toISOString();history.unshift(currentRide);save('rahlati-rides',history);
 setRideLock(false);$('movingCar').setAttribute('visibility','hidden');$('progressPanel').hidden=true;
 update();renderHistory();renderArrival();$('arrival').showModal();$('done').focus();
}
function renderLanguage(){
 document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';
 document.title=lang==='ar'?'رحلتي — المدينة أقرب':'Rahlati — Your city, closer';
 document.querySelectorAll('[data-i18n]').forEach(el=>el.textContent=t(el.dataset.i18n));
 $('language').textContent=lang==='ar'?'English ↔':'العربية ↔';$('language').lang=lang==='ar'?'en':'ar';
 $('swap').setAttribute('aria-label',t('swap'));$('mapModes').setAttribute('aria-label',t('mapLabel'));$('svgTitle').textContent=t('mapTitle');$('svgDescription').textContent=t('mapDesc');$('progress').setAttribute('aria-label',t('progress'));$('stars').setAttribute('aria-label',t('rating'));$('closeArrival').setAttribute('aria-label',t('close'));
 populateSelects();renderModes();update();renderHistory();renderArrival();renderTheme();
}
function renderTheme(){document.body.classList.toggle('dark',dark);$('theme').setAttribute('aria-label',t(dark?'light':'dark'));$('theme').setAttribute('aria-pressed',String(dark));document.querySelector('meta[name="theme-color"]').content=dark?'#14241f':'#f5f4ee';}
$('origin').addEventListener('change',e=>{origin=e.target.value;pick='destination';populateSelects();renderModes();update();});
$('destination').addEventListener('change',e=>{destination=e.target.value;pick='origin';populateSelects();renderModes();update();});
$('swap').addEventListener('click',()=>{[origin,destination]=[destination,origin];populateSelects();update();});
$('pickOrigin').addEventListener('click',()=>{pick='origin';renderModes();});$('pickDestination').addEventListener('click',()=>{pick='destination';renderModes();});
$('time').addEventListener('input',update);$('coupon').addEventListener('input',update);document.querySelectorAll('input[name="car"]').forEach(el=>el.addEventListener('change',update));
$('language').addEventListener('click',()=>{lang=lang==='ar'?'en':'ar';save('rahlati-language',lang);renderLanguage();});
$('theme').addEventListener('click',()=>{dark=!dark;save('rahlati-dark',dark);renderTheme();});
$('start').addEventListener('click',startRide);
$('done').addEventListener('click',()=>$('arrival').close());$('closeArrival').addEventListener('click',()=>$('arrival').close());$('arrival').addEventListener('close',()=>$('start').focus());
renderLanguage();

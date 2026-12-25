(() => {
  'use strict';
  const places = [
    {id:'airport', ar:'المطار', en:'Airport', x:2, y:3, dx:18, dy:-16},
    {id:'station', ar:'محطة القطار', en:'Train station', x:10, y:5, dx:-15, dy:-24},
    {id:'market', ar:'السوق', en:'Market', x:11, y:6, dx:20, dy:27},
    {id:'mall', ar:'المول', en:'Mall', x:17, y:3, dx:-15, dy:-18},
    {id:'hospital', ar:'المستشفى', en:'Hospital', x:5, y:10, dx:18, dy:-16},
    {id:'university', ar:'الجامعة', en:'University', x:14, y:11, dx:18, dy:-16},
    {id:'stadium', ar:'الاستاد', en:'Stadium', x:18, y:16, dx:-18, dy:-18},
    {id:'beach', ar:'الشاطئ', en:'Beach', x:7, y:18, dx:18, dy:-16}
  ];
  const translations = {
    ar:{brand:'رحلتي',eyebrow:'مدينتك، على طريقتك',heading:'المشوار يبدأ <em>من هنا.</em>',intro:'اختر وجهتك، واترك الباقي علينا.',stamp:'كل الطرق تؤدي إلى',mapKicker:'01 / استكشف المدينة',mapTitle:'إلى أين نذهب؟',mapBadge:'خريطة المدينة',mapHint:'اضغط على مكان لاختيار نقطة الانطلاق، ثم الوجهة.',mapScale:'مدينة رحلتي الخيالية',origin:'نقطة الانطلاق',destination:'الوجهة',mapTip:'يمكنك الاختيار من الخريطة أو القوائم',bookingKicker:'02 / خطط لمشوارك',bookingTitle:'تفاصيل الرحلة',carType:'نوع السيارة',rideTime:'وقت الرحلة',economy:'اقتصادية',family:'عائلية',luxury:'فاخرة',promo:'كود الخصم',optional:'(اختياري)',estimate:'تفاصيل التكلفة',estimateNote:'تقدير رحلتك',distance:'المسافة',duration:'المدة',price:'السعر',discount:'الخصم',tax:'الضريبة (15%)',total:'الإجمالي',startRide:'ابدأ الرحلة',bookingFoot:'رحلة مريحة تبدأ بخطوة بسيطة ✳',onTheWay:'في الطريق',arrivedKicker:'وصلت بالسلامة ✳',arrived:'كيف كانت رحلتك؟',rate:'قيّم رحلتك',historyKicker:'03 / ذكريات الطريق',history:'رحلاتي',historyTotal:'مجموع الرحلات',footer:'صُنعت لمشاوير أجمل.',choose:'اختر مكانًا',km:'كم',min:'دقيقة',currency:'ر.س',invalid:'كود الخصم غير صحيح.',threshold:'يتطلب هذا الكود سعرًا لا يقل عن 40 ر.س.',valid:'تم تطبيق الخصم.',selectFirst:'اختر الانطلاق والوجهة لتطبيق الكود.',empty:'لا توجد رحلات بعد. وجهتك الأولى بانتظارك.',delete:'حذف',remaining:'المتبقي',rated:'شكرًا لتقييمك!',stars:'نجوم',swap:'تبديل نقطتي الانطلاق والوصول',theme:'تبديل المظهر',mapLabel:'خريطة المدينة'},
    en:{brand:'Rihlati',eyebrow:'YOUR CITY, YOUR WAY',heading:'The journey starts <em>here.</em>',intro:'Pick your destination. We’ll take it from here.',stamp:'All roads lead to',mapKicker:'01 / EXPLORE THE CITY',mapTitle:'Where to?',mapBadge:'CITY MAP',mapHint:'Select a place for your pickup, then your destination.',mapScale:'The fictional city of Rihlati',origin:'Pickup',destination:'Destination',mapTip:'Choose on the map or from the lists',bookingKicker:'02 / PLAN YOUR RIDE',bookingTitle:'Ride details',carType:'Car type',rideTime:'Ride time',economy:'Economy',family:'Family',luxury:'Luxury',promo:'Promo code',optional:'(optional)',estimate:'Fare details',estimateNote:'Your ride estimate',distance:'Distance',duration:'Duration',price:'Fare',discount:'Discount',tax:'Tax (15%)',total:'Total',startRide:'Start ride',bookingFoot:'A better ride starts with a little journey ✳',onTheWay:'On the way',arrivedKicker:'YOU HAVE ARRIVED ✳',arrived:'How was your ride?',rate:'Rate your ride',historyKicker:'03 / ROAD MEMORIES',history:'My rides',historyTotal:'Total spent',footer:'Made for better journeys.',choose:'Choose a place',km:'km',min:'min',currency:'SAR',invalid:'This promo code is invalid.',threshold:'This code requires a fare of at least SAR 40.',valid:'Discount applied.',selectFirst:'Choose pickup and destination to apply a code.',empty:'No rides yet. Your first destination awaits.',delete:'Delete',remaining:'Remaining',rated:'Thanks for your rating!',stars:'stars',swap:'Swap pickup and destination',theme:'Toggle theme',mapLabel:'City map'}
  };
  const $ = id => document.getElementById(id);
  const safeGet = (key, fallback) => { try { const value = localStorage.getItem(key); return value === null ? fallback : JSON.parse(value); } catch { return fallback; } };
  const safeSet = (key, value) => { try { localStorage.setItem(key, JSON.stringify(value)); } catch {} };
  let lang = safeGet('rihlati-lang','ar'), theme = safeGet('rihlati-theme','light');
  if (!translations[lang]) lang = 'ar';
  let rides = safeGet('rihlati-rides',[]); if (!Array.isArray(rides)) rides = [];
  let origin = '', destination = '', animation = null, activeRide = null, lastRideId = null;
  const t = key => translations[lang][key];
  const find = id => places.find(p => p.id === id);
  const money = n => `${Number(n).toFixed(2)} ${t('currency')}`;
  const svgNS = 'http://www.w3.org/2000/svg';
  function svg(tag, attrs) { const node = document.createElementNS(svgNS, tag); Object.entries(attrs).forEach(([k,v])=>node.setAttribute(k,v)); return node; }
  function drawStreets() {
    const group = $('streets');
    [2,5,7,10,11,14,17,18].forEach(x => { group.append(svg('path',{d:`M ${x*40} 0 V 800`,stroke:'var(--road-edge)','stroke-width':22})); group.append(svg('path',{d:`M ${x*40} 0 V 800`,stroke:'var(--road)','stroke-width':15})); });
    [3,5,6,10,11,16,18].forEach(y => { group.append(svg('path',{d:`M 0 ${y*40} H 800`,stroke:'var(--road-edge)','stroke-width':22})); group.append(svg('path',{d:`M 0 ${y*40} H 800`,stroke:'var(--road)','stroke-width':15})); });
  }
  function drawMarkers() {
    const group = $('mapMarkers'); group.replaceChildren();
    places.forEach(p => {
      const marker = svg('g',{class:`marker${origin===p.id?' selected-start':''}${destination===p.id?' selected-end':''}`,transform:`translate(${p.x*40} ${p.y*40})`,tabindex:'0',role:'button','aria-label':p[lang], 'aria-pressed':String(origin===p.id||destination===p.id)});
      marker.append(svg('circle',{class:'pin',r:12})); marker.append(svg('circle',{r:4,fill:'#264e3d'}));
      const label = svg('text',{x:p.dx,y:p.dy,'text-anchor':p.dx<0?'end':'start',direction:lang==='ar'?'rtl':'ltr'}); label.textContent=p[lang]; marker.append(label);
      marker.addEventListener('click',()=>chooseMap(p.id)); marker.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();chooseMap(p.id);}}); group.append(marker);
    });
  }
  function chooseMap(id) { if(animation) return; if (!origin || (origin && destination)) {origin=id;destination='';} else if(id!==origin) destination=id; update(); }
  function fillSelects() {
    [['origin',origin,destination],['destination',destination,origin]].forEach(([id,value,other])=>{ const select=$(id); select.replaceChildren(new Option(t('choose'),'')); places.forEach(p=>{const option=new Option(p[lang],p.id); option.disabled=p.id===other;select.add(option);}); select.value=value; });
  }
  function calculate() {
    if (!origin || !destination || origin===destination) return null;
    const a=find(origin), b=find(destination), distance=Math.round(Math.hypot(a.x-b.x,a.y-b.y)*1.3*10)/10, duration=Math.ceil(distance*2.4);
    const time=$('time').value, mins=time ? Number(time.slice(0,2))*60+Number(time.slice(3,5)) : -1;
    const peak=(mins>=420&&mins<540)||(mins>=960&&mins<1140)?1.25:1;
    const price=Math.max(20,(8+2.5*distance+0.4*duration)*Number($('vehicle').value)*peak);
    const code=$('promo').value.trim().toUpperCase(); let discount=0, message='';
    if(code==='RAHLA10'){discount=Math.min(price*.1,15);message='valid';} else if(code==='WELCOME'){if(price>=40){discount=12;message='valid';}else message='threshold';} else if(code) message='invalid';
    const tax=(price-discount)*.15; return {distance,duration,price,discount,tax,total:price-discount+tax,message};
  }
  function updateRoute() {
    let d=''; if(origin&&destination){const a=find(origin),b=find(destination);d=`M ${a.x*40} ${a.y*40} H ${b.x*40} V ${b.y*40}`;}
    $('route').setAttribute('d',d);$('routeUnder').setAttribute('d',d);
  }
  function update() {
    fillSelects(); drawMarkers(); updateRoute(); const result=calculate();
    $('distance').textContent=result?`${result.distance.toFixed(1)} ${t('km')}`:'—'; $('duration').textContent=result?`${result.duration} ${t('min')}`:'—';
    ['price','discount','tax','total'].forEach(key=>$(key).textContent=result?money(result[key]):'—');
    let msg=result?.message || ($('promo').value.trim()&&!result?'selectFirst':''); $('promoMessage').textContent=msg?t(msg):''; $('promoMessage').classList.toggle('valid',msg==='valid');
    $('startRide').disabled=!result||!!animation||!$('time').value;
  }
  function renderHistory() {
    const list=$('historyList');list.replaceChildren();
    $('historyTotal').textContent=money(rides.reduce((sum,r)=>sum+Number(r.total||0),0));
    if(!rides.length){const empty=document.createElement('div');empty.className='empty';empty.textContent=t('empty');list.append(empty);return;}
    rides.forEach(ride=>{const row=document.createElement('div');row.className='history-item';const icon=document.createElement('div');icon.className='history-icon';icon.textContent='↗';const info=document.createElement('div');info.className='history-info';const title=document.createElement('strong');title.textContent=`${find(ride.origin)?.[lang]||ride.origin} ← ${find(ride.destination)?.[lang]||ride.destination}`;if(lang==='en')title.textContent=`${find(ride.origin)?.en||ride.origin} → ${find(ride.destination)?.en||ride.destination}`;const meta=document.createElement('small');meta.textContent=`${new Date(ride.date).toLocaleDateString(lang==='ar'?'ar-SA':'en-US')} · ${ride.distance.toFixed(1)} ${t('km')} · ${ride.duration} ${t('min')}${ride.rating?' · '+ '★'.repeat(ride.rating):''}`;info.append(title,meta);const amount=document.createElement('strong');amount.className='history-amount';amount.textContent=money(ride.total);const del=document.createElement('button');del.className='delete';del.type='button';del.textContent=t('delete');del.setAttribute('aria-label',`${t('delete')} ${title.textContent}`);del.addEventListener('click',()=>{rides=rides.filter(r=>r.id!==ride.id);safeSet('rihlati-rides',rides);renderHistory();});row.append(icon,info,amount,del);list.append(row);});
  }
  function renderRating() {const group=$('rating');group.replaceChildren();const current=rides.find(r=>r.id===lastRideId)?.rating||0;for(let i=1;i<=5;i++){const button=document.createElement('button');button.type='button';button.textContent='★';button.className=i<=current?'active':'';button.setAttribute('aria-label',`${i} ${t('stars')}`);button.setAttribute('aria-pressed',String(i===current));button.addEventListener('click',()=>{const ride=rides.find(r=>r.id===lastRideId);if(!ride)return;ride.rating=i;safeSet('rihlati-rides',rides);renderRating();renderHistory();$('ratingMessage').textContent=t('rated');});group.append(button);}}
  function setLanguage() {
    document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';document.title=lang==='ar'?'رحلتي | Rihlati':'Rihlati | City rides';
    document.querySelectorAll('[data-i18n]').forEach(el=>{const key=el.dataset.i18n;if(key==='heading')el.innerHTML=t(key);else if(key==='promo'){el.firstChild.textContent=t(key)+' ';}else el.textContent=t(key);});
    $('langToggle').textContent=lang==='ar'?'EN':'عربي';$('themeToggle').setAttribute('aria-label',t('theme'));$('swap').setAttribute('aria-label',t('swap'));$('cityMap').setAttribute('aria-label',t('mapLabel'));$('rating').setAttribute('aria-label',t('rate'));
    if(activeRide && !$('complete').hidden) showSummary(activeRide);if(animation) $('remaining').textContent=`${t('remaining')}: ${Math.ceil(activeRide.duration*(1-animation.progress))} ${t('min')}`;
    $('ratingMessage').textContent='';renderRating();renderHistory();update();
  }
  function showSummary(ride){$('completeSummary').textContent=`${find(ride.origin)[lang]} → ${find(ride.destination)[lang]} · ${ride.distance.toFixed(1)} ${t('km')} · ${money(ride.total)}`;}
  function lockInputs(locked){['origin','destination','swap','vehicle','time','promo'].forEach(id=>$(id).disabled=locked);$('mapMarkers').style.pointerEvents=locked?'none':'';$('mapMarkers').querySelectorAll('.marker').forEach(el=>el.setAttribute('tabindex',locked?'-1':'0'));}
  function startRide(){const result=calculate();if(!result||animation||!$('time').value)return; activeRide={id:Date.now().toString(36)+Math.random().toString(36).slice(2),origin,destination,...result,date:new Date().toISOString(),rating:0};$('complete').hidden=true;$('progressArea').hidden=false;$('car').setAttribute('visibility','visible');lockInputs(true);animation={progress:0};update();lockInputs(true);const path=$('route'),length=path.getTotalLength(),start=performance.now();
    function frame(now){const p=Math.min((now-start)/6000,1);animation.progress=p;const point=path.getPointAtLength(length*p), before=path.getPointAtLength(Math.max(0,length*p-1)), after=path.getPointAtLength(Math.min(length,length*p+1));const angle=Math.atan2(after.y-before.y,after.x-before.x)*180/Math.PI;$('car').setAttribute('transform',`translate(${point.x} ${point.y}) rotate(${angle})`);$('progress').value=p*100;$('remaining').textContent=`${t('remaining')}: ${Math.ceil(result.duration*(1-p))} ${t('min')}`;if(p<1){requestAnimationFrame(frame);}else{animation=null;lastRideId=activeRide.id;rides.unshift(activeRide);safeSet('rihlati-rides',rides);$('car').setAttribute('visibility','hidden');$('progressArea').hidden=true;$('complete').hidden=false;showSummary(activeRide);$('ratingMessage').textContent='';renderRating();renderHistory();lockInputs(false);update();}}
    requestAnimationFrame(frame);
  }
  $('origin').addEventListener('change',e=>{origin=e.target.value;update();});$('destination').addEventListener('change',e=>{destination=e.target.value;update();});$('swap').addEventListener('click',()=>{[origin,destination]=[destination,origin];update();});['vehicle','time','promo'].forEach(id=>$(id).addEventListener('input',update));$('startRide').addEventListener('click',startRide);
  $('langToggle').addEventListener('click',()=>{lang=lang==='ar'?'en':'ar';safeSet('rihlati-lang',lang);setLanguage();});$('themeToggle').addEventListener('click',()=>{theme=theme==='dark'?'light':'dark';document.body.classList.toggle('dark',theme==='dark');safeSet('rihlati-theme',theme);});
  document.body.classList.toggle('dark',theme==='dark');drawStreets();setLanguage();
})();

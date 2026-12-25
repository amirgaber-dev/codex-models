(() => {
  'use strict';
  const $ = (s) => document.querySelector(s);
  const NS = 'http://www.w3.org/2000/svg';
  const places = [
    {id:'airport', ar:'المطار', en:'Airport', x:2,y:3, label:[18,-14,'start']},
    {id:'rail', ar:'محطة القطار', en:'Train station', x:10,y:5, label:[18,-16,'start']},
    {id:'market', ar:'السوق', en:'Market', x:11,y:6, label:[16,27,'start']},
    {id:'mall', ar:'المول', en:'Mall', x:17,y:3, label:[-13,-17,'end']},
    {id:'hospital', ar:'المستشفى', en:'Hospital', x:5,y:10, label:[18,-15,'start']},
    {id:'university', ar:'الجامعة', en:'University', x:14,y:11, label:[18,-15,'start']},
    {id:'stadium', ar:'الاستاد', en:'Stadium', x:18,y:16, label:[-15,-21,'end']},
    {id:'beach', ar:'الشاطئ', en:'Beach', x:7,y:18, label:[16,24,'start']}
  ];
  // Each connection is a drivable road with its own intermediate junctions, in map km.
  const edges = [
    ['airport','rail',[[2,3],[4,3],[4,5],[8,5],[10,5]]],
    ['rail','market',[[10,5],[10.5,5.5],[11,6]]],
    ['rail','mall',[[10,5],[13,5],[14,5],[14,3],[17,3]]],
    ['rail','hospital',[[10,5],[8,5],[8,8],[5,8],[5,10]]],
    ['rail','university',[[10,5],[12,5],[12,9],[14,9],[14,11]]],
    ['university','stadium',[[14,11],[17,11],[17,14],[18,16]]],
    ['hospital','beach',[[5,10],[5,14],[7,14],[7,18]]],
    ['market','university',[[11,6],[11,8],[12,9],[14,9]]],
    ['hospital','university',[[5,10],[8,10],[10,10],[12,9],[14,11]]],
    ['mall','stadium',[[17,3],[18,6],[18,10],[17,11],[18,16]]],
    ['airport','hospital',[[2,3],[2,7],[5,8],[5,10]]],
    ['beach','stadium',[[7,18],[11,18],[14,17],[18,16]]]
  ];
  const cars = [
    {id:'economy', ar:'اقتصادية',en:'Economy',factor:1},
    {id:'family', ar:'عائلية',en:'Family',factor:1.35},
    {id:'luxury', ar:'فاخرة',en:'Premium',factor:1.8}
  ];
  const T = {
    ar:{brand:'رحلتي',theme:'المظهر',eyebrow:'تنقّل أسهل، يوم أجمل',headline:'مشوارك يبدأ <em>من هنا.</em>',subtitle:'اختر وجهتك، واترك لنا الطريق.',stamp:'كم² من المدينة<br>على خريطتك',city:'المدينة',mapTitle:'خريطتك، بطريقتك',start:'الانطلاق',destination:'الوصول',sea:'البحر',park:'حديقة النخيل',park2:'حديقة الندى',mapHint:'اضغط على أي موقع لتحديده',road:'طرق المدينة',green:'مساحات خضراء',coast:'الساحل',yourRide:'رحلتك',plan:'خطّط لمشوارك',from:'من',to:'إلى',car:'السيارة',time:'وقت الرحلة',promo:'كود الخصم',apply:'تطبيق',estimate:'تقدير الرحلة',updated:'محدّث الآن',km:'كم',minutes:'دقيقة',basePrice:'السعر',discount:'الخصم',tax:'الضريبة 15%',total:'الإجمالي',begin:'ابدأ الرحلة',history:'سجلّك',myTrips:'رحلاتي',spent:'إجمالي المبالغ',footer:'رحلتك على مزاجك.',arrived:'وصلت بالسلامة',tripComplete:'اكتملت رحلتك',rate:'كيف كانت الرحلة؟',save:'حفظ الرحلة',empty:'لم تقم بأي رحلة بعد.',running:'رحلتك جارية',left:'متبقية',badCode:'هذا الكود غير صحيح.',minFare:'السعر لا يبلغ 40 ريالًا، لذا لا ينطبق هذا الكود.',applied:'تم تطبيق الخصم بنجاح.',noRoute:'اختر نقطتي انطلاق ووصول مختلفتين.',same:'اختر مكانًا مختلفًا عن نقطة الانطلاق.',kmUnit:'كم',minUnit:'دقيقة',delete:'حذف الرحلة',rated:'تقييمك',routeSep:'إلى',saved:'حُفظت الرحلة في رحلاتي.',cancel:'أغلق الرحلة أولًا.',timeLabel:'الوقت'},
    en:{brand:'Rahlati',theme:'Theme',eyebrow:'Easier rides, brighter days',headline:'Your ride starts <em>right here.</em>',subtitle:'Pick your destination. We’ll take it from here.',stamp:'square km of city<br>at your fingertips',city:'THE CITY',mapTitle:'Your map, your way',start:'Pickup',destination:'Drop-off',sea:'THE SEA',park:'Palm Grove',park2:'Dew Park',mapHint:'Tap a place to select it',road:'City roads',green:'Green spaces',coast:'Coastline',yourRide:'YOUR RIDE',plan:'Plan your trip',from:'From',to:'To',car:'Car',time:'Ride time',promo:'Promo code',apply:'Apply',estimate:'Trip estimate',updated:'Updated now',km:'km',minutes:'min',basePrice:'Fare',discount:'Discount',tax:'Tax 15%',total:'Total',begin:'Start ride',history:'YOUR LOG',myTrips:'My trips',spent:'Total spent',footer:'Your ride, your way.',arrived:'ARRIVED SAFELY',tripComplete:'Trip complete',rate:'How was your ride?',save:'Save trip',empty:'No trips yet. Your next one starts here.',running:'Ride in progress',left:'left',badCode:'That promo code isn’t valid.',minFare:'Fare is under SAR 40, so this code does not apply.',applied:'Discount applied.',noRoute:'Choose two different places to travel.',same:'Choose a different drop-off location.',kmUnit:'km',minUnit:'min',delete:'Delete trip',rated:'Rating',routeSep:'to',saved:'Trip saved to My trips.',cancel:'Finish the current ride first.',timeLabel:'Time'}
  };
  let lang = localStorage.getItem('rahlati-lang') || 'ar';
  let theme = localStorage.getItem('rahlati-theme') || 'light';
  let activePromo = null, quote = null, mapPick = null, animationFrame = 0, pendingTrip = null, rating = 5;
  const byId = id => places.find(p => p.id === id);
  const tr = key => T[lang][key] || key;
  const money = n => `${n.toFixed(2)} ${lang==='ar'?'ر.س':'SAR'}`;
  const xy = pair => `${pair[0]*50},${pair[1]*50}`;

  function renderNetwork(){
    const group = $('#roads');
    edges.forEach((edge,index) => {
      const poly = edge[2].map(xy).join(' ');
      for(const cls of ['road-edge','road-core','road-center']){
        const el = document.createElementNS(NS,'polyline'); el.setAttribute('points',poly); el.setAttribute('class',cls); group.appendChild(el);
      }
    });
  }
  function renderPlaces(){
    const group = $('#places'); group.replaceChildren();
    places.forEach((p,index)=>{
      const x=p.x*50,y=p.y*50,[dx,dy,anchor]=p.label;
      const g=document.createElementNS(NS,'g');g.setAttribute('class','place');g.setAttribute('transform',`translate(${x} ${y})`);g.dataset.id=p.id;g.setAttribute('role','button');g.setAttribute('tabindex','0');g.setAttribute('aria-label',name(p));
      const title=document.createElementNS(NS,'title');title.textContent=name(p);g.appendChild(title);
      const pin=document.createElementNS(NS,'circle');pin.setAttribute('r','15');pin.setAttribute('class','place-pin');g.appendChild(pin);
      const core=document.createElementNS(NS,'circle');core.setAttribute('r','4');core.setAttribute('class','place-core');g.appendChild(core);
      const tx=x+dx,ty=y+dy,label=name(p),width=Math.max(70,label.length*(lang==='ar'?17:15)+24),left=anchor==='end'?dx-width-5:dx-5;
      const bg=document.createElementNS(NS,'rect');bg.setAttribute('x',left);bg.setAttribute('y',dy-24);bg.setAttribute('width',width);bg.setAttribute('height','48');bg.setAttribute('class','place-label-bg');g.appendChild(bg);
      const text=document.createElementNS(NS,'text');text.setAttribute('x',dx);text.setAttribute('y',dy);text.setAttribute('text-anchor',anchor);text.setAttribute('direction','ltr');text.textContent=label;g.appendChild(text);
      g.addEventListener('click',()=>pickPlace(p.id));g.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();pickPlace(p.id)}});group.appendChild(g);
    });
    updateSelectionStyles();
  }
  function name(p){return p[lang]}
  function fillSelects(){
    for(const id of ['fromSelect','toSelect']){
      const el=$('#'+id),previous=el.value;el.replaceChildren();
      places.forEach(p=>{const o=document.createElement('option');o.value=p.id;o.textContent=name(p);el.appendChild(o)});
      if(previous && byId(previous))el.value=previous;
    }
    const car=$('#carSelect'),old=car.value;car.replaceChildren();cars.forEach(c=>{const o=document.createElement('option');o.value=c.id;o.textContent=c[lang];car.appendChild(o)});if(old)car.value=old;
    $('#fromSelect').setAttribute('aria-label',tr('from'));$('#toSelect').setAttribute('aria-label',tr('to'));$('#carSelect').setAttribute('aria-label',tr('car'));
  }
  function updateSelectionStyles(){document.querySelectorAll('.place').forEach(el=>{el.classList.toggle('selected-start',el.dataset.id===$('#fromSelect').value);el.classList.toggle('selected-end',el.dataset.id===$('#toSelect').value)})}
  function placeDistance(a,b){return Math.hypot(a.x-b.x,a.y-b.y)}
  function roadPath(from,to){
    const graph=new Map();
    edges.forEach(([a,b,points])=>{
      const length=points.slice(1).reduce((sum,p,i)=>sum+Math.hypot(p[0]-points[i][0],p[1]-points[i][1]),0);
      if(!graph.has(a))graph.set(a,[]);if(!graph.has(b))graph.set(b,[]);
      graph.get(a).push({to:b,points,cost:length});graph.get(b).push({to:a,points:[...points].reverse(),cost:length});
    });
    const dist=new Map([[from,0]]),prev=new Map(),unseen=new Set(graph.keys());
    while(unseen.size){let cur=null,best=Infinity;for(const n of unseen)if((dist.get(n)??Infinity)<best){cur=n;best=dist.get(n)}if(cur===null||cur===to)break;unseen.delete(cur);
      for(const e of graph.get(cur)||[]){const d=best+e.cost;if(d<(dist.get(e.to)??Infinity)){dist.set(e.to,d);prev.set(e.to,{from:cur,points:e.points})}}
    }
    if(!dist.has(to))return [];
    const chunks=[];let node=to;while(node!==from){const item=prev.get(node);if(!item)return [];chunks.unshift(item.points);node=item.from}
    const result=[];chunks.forEach(chunk=>chunk.forEach(point=>{if(!result.length||result.at(-1)[0]!==point[0]||result.at(-1)[1]!==point[1])result.push(point)}));return result;
  }
  function setRoute(){
    const a=$('#fromSelect').value,b=$('#toSelect').value;
    if(a===b){const other=places.find(p=>p.id!==a).id;$('#toSelect').value=other;}
    const route=roadPath($('#fromSelect').value,$('#toSelect').value);
    $('#routeLine').setAttribute('points',route.map(xy).join(' '));
    updateSelectionStyles();return route;
  }
  function calc(){
    const a=byId($('#fromSelect').value),b=byId($('#toSelect').value);if(!a||!b)return null;
    const distance=Number((placeDistance(a,b)*1.3).toFixed(1)),duration=Math.ceil(distance*2.4);
    const raw=8+2.5*distance+0.4*duration, car=cars.find(c=>c.id===$('#carSelect').value)||cars[0];
    const hour=Number(($('#timeInput').value||'10:00').split(':')[0]),minute=Number(($('#timeInput').value||'10:00').split(':')[1]),clock=hour+minute/60;
    const peak=(clock>=7&&clock<9)||(clock>=16&&clock<19),base=Math.max(20,raw*car.factor*(peak?1.25:1));
    let discount=0,promoMsg='',promoError=false;
    if(activePromo==='RAHLA10')discount=Math.min(base*.10,15);
    else if(activePromo==='WELCOME'){if(base>=40)discount=12;else {promoMsg=tr('minFare');promoError=true}}
    const after=base-discount,tax=after*.15,total=after+tax;
    return {a,b,distance,duration,base,discount,tax,total,peak,promoMsg,promoError};
  }
  function updateQuote(){
    quote=calc();if(!quote)return;
    $('#distanceVal').textContent=quote.distance.toFixed(1);$('#durationVal').textContent=String(quote.duration);
    $('#baseFare').textContent=money(quote.base);$('#discountVal').textContent=`− ${money(quote.discount)}`;$('#taxVal').textContent=money(quote.tax);$('#totalVal').textContent=money(quote.total);
    if(activePromo){$('#promoMessage').textContent=quote.promoMsg||tr('applied');$('#promoMessage').classList.toggle('error',quote.promoError)}
  }
  function applyPromo(){
    const code=$('#promoInput').value.trim().toUpperCase();$('#promoMessage').classList.remove('error');
    if(!code){activePromo=null;$('#promoMessage').textContent='';updateQuote();return}
    if(code!=='RAHLA10'&&code!=='WELCOME'){$('#promoMessage').textContent=tr('badCode');$('#promoMessage').classList.add('error');return}
    if(code==='WELCOME'&&calc().base<40){$('#promoMessage').textContent=tr('minFare');$('#promoMessage').classList.add('error');return}
    activePromo=code;updateQuote();
  }
  function pickPlace(id){
    const from=$('#fromSelect').value,to=$('#toSelect').value;
    if(mapPick){if(id===mapPick){$('#tripStatus').textContent=tr('same');return}const field=mapPick;$('#'+field+'Select').value=id;mapPick=null}
    else if(id===from){mapPick='to';$('#tripStatus').textContent=lang==='ar'?'اختر نقطة الوصول من الخريطة.':'Now select your drop-off on the map.';return}
    else if(id===to){mapPick='from';$('#tripStatus').textContent=lang==='ar'?'اختر نقطة الانطلاق من الخريطة.':'Now select your pickup on the map.';return}
    else {$('#fromSelect').value=id;mapPick='to';$('#tripStatus').textContent=lang==='ar'?'اختر نقطة الوصول من الخريطة.':'Now select your drop-off on the map.';return}
    $('#tripStatus').textContent='';setRoute();updateQuote();
  }
  function routeLengths(points){let lengths=[0];for(let i=1;i<points.length;i++)lengths.push(lengths[i-1]+Math.hypot((points[i][0]-points[i-1][0])*50,(points[i][1]-points[i-1][1])*50));return lengths}
  function routePosition(points,lengths,t){const total=lengths.at(-1)||1,want=total*t;let i=1;while(i<lengths.length-1&&lengths[i]<want)i++;const segment=lengths[i]-lengths[i-1]||1,f=(want-lengths[i-1])/segment,a=points[i-1],b=points[i];return {x:(a[0]+(b[0]-a[0])*f)*50,y:(a[1]+(b[1]-a[1])*f)*50,angle:Math.atan2(b[1]-a[1],b[0]-a[0])*180/Math.PI}}
  function startRide(){
    if(animationFrame){$('#tripStatus').textContent=tr('cancel');return}
    const points=setRoute();quote=calc();if(!points.length||!quote)return;
    const marker=$('#carMarker'),shape=$('#carShape'),lengths=routeLengths(points),start=performance.now(),run=6000;
    marker.setAttribute('visibility','visible');$('#progressPanel').hidden=false;$('#startBtn').disabled=true;$('#tripStatus').textContent='';
    const step=now=>{const t=Math.min(1,(now-start)/run),eased=t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2,p=routePosition(points,lengths,eased);marker.setAttribute('transform',`translate(${p.x} ${p.y})`);shape.setAttribute('transform',`rotate(${p.angle})`);$('#progressFill').style.width=`${t*100}%`;$('#progressLabel').textContent=tr('running');$('#remainingLabel').textContent=`${Math.ceil(quote.duration*(1-t))} ${tr('left')}`;if(t<1){animationFrame=requestAnimationFrame(step)}else{animationFrame=0;$('#remainingLabel').textContent=`0 ${tr('left')}`;showArrival()}};
    animationFrame=requestAnimationFrame(step);
  }
  function showArrival(){
    pendingTrip={id:Date.now(),from:quote.a.id,to:quote.b.id,distance:quote.distance,duration:quote.duration,total:quote.total,time:$('#timeInput').value,car:$('#carSelect').value,rating:5,date:new Date().toISOString()};rating=5;
    $('#arrivalRoute').textContent=`${name(quote.a)} ${tr('routeSep')} ${name(quote.b)}`;
    $('#arrivalSummary').innerHTML=`<div><small>${tr('kmUnit')}</small><strong>${quote.distance.toFixed(1)}</strong></div><div><small>${tr('minUnit')}</small><strong>${quote.duration}</strong></div><div><small>${tr('total')}</small><strong>${money(quote.total)}</strong></div>`;
    renderStars();$('#arrivalModal').hidden=false;$('#closeModal').focus();
  }
  function renderStars(){const box=$('#stars');box.replaceChildren();for(let i=1;i<=5;i++){const b=document.createElement('button');b.type='button';b.textContent='★';b.className=i<=rating?'active':'';b.setAttribute('role','radio');b.setAttribute('aria-checked',String(i===rating));b.setAttribute('aria-label',`${i} / 5`);b.addEventListener('click',()=>{rating=i;pendingTrip.rating=i;renderStars()});box.appendChild(b)}}
  function saveTrip(){if(!pendingTrip)return;const trips=JSON.parse(localStorage.getItem('rahlati-trips')||'[]');trips.unshift(pendingTrip);localStorage.setItem('rahlati-trips',JSON.stringify(trips));$('#arrivalModal').hidden=true;$('#progressPanel').hidden=true;$('#startBtn').disabled=false;$('#carMarker').setAttribute('visibility','hidden');$('#tripStatus').textContent=tr('saved');renderTrips();$('#startBtn').focus();pendingTrip=null}
  function renderTrips(){let trips=[];try{trips=JSON.parse(localStorage.getItem('rahlati-trips')||'[]')}catch{}
    trips.sort((a,b)=>b.id-a.id);$('#tripCount').textContent=String(trips.length);const list=$('#tripsList');list.replaceChildren();if(!trips.length){const e=document.createElement('div');e.className='empty-trips';e.textContent=tr('empty');list.appendChild(e)}
    trips.forEach(t=>{const row=document.createElement('div');row.className='trip-item';const route=document.createElement('div');route.className='trip-route';route.textContent=`${name(byId(t.from)||{ar:t.from,en:t.from})} ${tr('routeSep')} ${name(byId(t.to)||{ar:t.to,en:t.to})}`;const meta=document.createElement('div');meta.className='trip-meta';const car=cars.find(c=>c.id===t.car);meta.textContent=`${t.distance.toFixed(1)} ${tr('kmUnit')} · ${t.duration} ${tr('minUnit')} · ${car?car[lang]:''} · ★ ${t.rating||5}`;const price=document.createElement('span');price.className='trip-price';price.textContent=money(t.total);const del=document.createElement('button');del.type='button';del.className='delete-trip';del.textContent='×';del.setAttribute('aria-label',tr('delete'));del.addEventListener('click',()=>{const next=JSON.parse(localStorage.getItem('rahlati-trips')||'[]').filter(x=>x.id!==t.id);localStorage.setItem('rahlati-trips',JSON.stringify(next));renderTrips()});row.append(route,meta,price,del);list.appendChild(row)});
    $('#spentTotal').textContent=money(trips.reduce((sum,t)=>sum+Number(t.total||0),0));
  }
  function applyLanguage(){document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';document.querySelectorAll('[data-i]').forEach(el=>{const value=tr(el.dataset.i);if(value.includes('<em>')||value.includes('<br>'))el.innerHTML=value;else el.textContent=value});$('#langBtn').textContent=lang==='ar'?'EN':'عربي';$('#themeBtn').setAttribute('aria-label',lang==='ar'?'تبديل المظهر':'Toggle appearance');$('#promoInput').placeholder=lang==='ar'?'مثال: RAHLA10':'e.g. RAHLA10';$('#progressLabel').textContent=tr('running');fillSelects();renderPlaces();setRoute();updateQuote();renderTrips();if(!$('#arrivalModal').hidden&&pendingTrip){$('#arrivalRoute').textContent=`${name(byId(pendingTrip.from))} ${tr('routeSep')} ${name(byId(pendingTrip.to))}`;renderStars()}}
  function applyTheme(){document.documentElement.dataset.theme=theme;localStorage.setItem('rahlati-theme',theme);$('#themeBtn .theme-icon').textContent=theme==='dark'?'☼':'◐'}
  function swap(){if(animationFrame)return;const f=$('#fromSelect').value;$('#fromSelect').value=$('#toSelect').value;$('#toSelect').value=f;mapPick=null;$('#tripStatus').textContent='';setRoute();updateQuote()}
  $('#fromSelect').addEventListener('change',()=>{mapPick=null;$('#tripStatus').textContent='';setRoute();updateQuote()});$('#toSelect').addEventListener('change',()=>{mapPick=null;$('#tripStatus').textContent='';setRoute();updateQuote()});$('#carSelect').addEventListener('change',updateQuote);$('#timeInput').addEventListener('input',updateQuote);$('#applyPromo').addEventListener('click',applyPromo);$('#promoInput').addEventListener('keydown',e=>{if(e.key==='Enter')applyPromo()});$('#swapBtn').addEventListener('click',swap);$('#startBtn').addEventListener('click',startRide);$('#saveTrip').addEventListener('click',saveTrip);$('#closeModal').addEventListener('click',()=>{if(pendingTrip){$('#arrivalModal').hidden=true;$('#progressPanel').hidden=true;$('#startBtn').disabled=false;$('#carMarker').setAttribute('visibility','hidden');pendingTrip=null}});$('#arrivalModal').addEventListener('keydown',e=>{if(e.key==='Escape')$('#closeModal').click()});$('#langBtn').addEventListener('click',()=>{lang=lang==='ar'?'en':'ar';localStorage.setItem('rahlati-lang',lang);applyLanguage()});$('#themeBtn').addEventListener('click',()=>{theme=theme==='dark'?'light':'dark';applyTheme()});
  renderNetwork();fillSelects();applyTheme();applyLanguage();
})();

/* layouts for about, contact, solutions, solution details */
(()=>{if(!['about','contact','solutions','solution-details','services','service-details','index'].includes(page))return;
const m=$('main'),PL=["p-APC.png", "p-Dell_EMC.png", "p-IBM.png", "p-Nexans.png", "p-VMware.jpg", "p-autodesk.jpg", "p-avaya.png", "p-bosch.png", "p-cisco.jpg", "p-ericsson.png", "p-fortinet.png", "p-fujitsu.png", "p-hikvision.png", "p-hp.jpg", "p-juniper.png", "p-kaspersky.png", "p-microsoft.jpg", "p-oracle.png", "p-paloalto.png", "p-polycom.jpg", "p-redline.png", "p-samsung.jpg", "p-sony.png", "p-veeam.png"],q=(s,r=m)=>r.querySelector(s),all=(s,r=m)=>[...r.querySelectorAll(s)],calm=matchMedia('(prefers-reduced-motion:reduce)').matches,arr=AR?'left':'right';
/* OFFICE: place name / address for links. Embed uses official Computrack Maps pin. */
const OFFICE='Computrack for Information Technology, 10 Geziret Al Arab Street, Mohandessin, Giza',OQ=encodeURIComponent(OFFICE);
const G=`https://www.google.com/maps/search/?api=1&query=${OQ}`,GD=`https://www.google.com/maps/dir/?api=1&destination=${OQ}`,mail='info@computrack.com.eg';
const MAP_EMBED='https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d110554.56819951364!2d31.126452044930172!3d30.013030036107367!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x145846e44824ff65%3A0x60db4154512539ac!2sComputrack%20for%20Information%20Technology!5e0!3m2!1sen!2sus!4v1798615753857!5m2!1sen!2sus';
/* Office map coordinates (Geziret Al Arab, Mohandessin) — adjust if pin is slightly off */
const OFFICE_LAT=30.05585, OFFICE_LNG=31.20045;
const words=h=>h.split(' ').map((w,i)=>`<span class="wd" style="--d:${i*.12}s">${w}</span>`).join(' ');
const press=(set,b)=>set.forEach(x=>{x.classList.toggle('on',x==b);x.setAttribute('aria-pressed',x==b)});
const pop=e=>!calm&&e.animate([{opacity:0,transform:'translateY(30px) scale(.96)'},{opacity:1,transform:'none'}],{duration:500,easing:'ease-out'});
const ST=[['who.jpg',T('Who we are','من نحن'),T('Founded in 2010, CompuTrack provides the Egyptian market with state-of-the-art emerging technologies.','تأسست كمبيوتراك عام 2010 وتقدم للسوق المصري أحدث التقنيات الناشئة.')],['vision.jpg',T('Our vision','رؤيتنا'),T('Technology that every organization can rely on and understand.','تقنية تعتمد عليها كل مؤسسة وتفهمها.')],['mission.jpg',T('Our mission','رسالتنا'),T('Deliver clear, secure solutions and stay with clients after launch.','تقديم حلول واضحة وآمنة والبقاء مع العميل بعد الإطلاق.')],['values.png',T('Our values','قيمنا'),T('Innovation, integrity, excellence, commitment and collaboration.','الابتكار والنزاهة والتميز والالتزام والتعاون.')]];
if(page=='about'){
const milestones=[[2010,T('Founded in Cairo','تأسست في القاهرة')],[2014,T('Enterprise delivery','تسليم مؤسسي')],[2018,T('Security & cloud','الأمن والسحابة')],[2024,T('End-to-end partner','شريك متكامل')]];
m.innerHTML=`<header class="a3-hero">
<div class="a3-bg" aria-hidden="true">
${['who.jpg','mission.jpg','vision.jpg','about-2.jpg'].map((f,i)=>`<i class="a3-layer ${i?'':'on'}" style="background-image:url(assets/img/${f})"></i>`).join('')}
<span class="a3-grad"></span>
<span class="a3-grid"></span>
</div>
<div class="container a3-in">
<nav class="a3-crumb" aria-label="breadcrumb"><a href="index.html">${T('Home','الرئيسية')}</a><i class="bi bi-chevron-${arr}"></i><span>${T('About','عن الشركة')}</span></nav>
<div class="row g-4 align-items-center">
<div class="col-lg-7">
<p class="a3-tag"><i class="bi bi-stars"></i> ${T('Since 2010','منذ 2010')}</p>
<h1>${words(T('Built around clear technology','تقنية مبنية بوضوح'))}</h1>
<p class="lead">${T('CompuTrack for Information Technology — infrastructure, software, cloud and security for the Egyptian market.','كمبيوتراك لتكنولوجيا المعلومات — بنية تحتية وبرمجيات وسحابة وأمن للسوق المصري.')}</p>
<div class="a3-actions">
<a class="go" href="#a3-who">${T('Our story','قصتنا')}</a>
<a class="a3-btn" href="contact.html">${T('Talk to us','تحدث معنا')}</a>
</div>
</div>
<div class="col-lg-5">
<div class="a3-panel">
${[[2010,T('Founded','التأسيس')],[S.length,T('Services','خدمات')],[P.length,T('Solutions','حلول')],[PL.length,T('Partners','شركاء')]].map((v,i)=>`<div class="a3-cell" style="--d:${.08+i*.1}s"><b data-c="${v[0]}">${v[0]}</b><span>${v[1]}</span></div>`).join('')}
</div>
</div>
</div>
</div>
</header>

<section id="a3-who" class="a3-who n-rv">
<div class="container">
<div class="row g-5 align-items-center">
<div class="col-lg-6">
<div class="a3-frame">
<img src="assets/img/about-2.jpg" alt="" class="a3-img-main">
<img src="assets/img/who.jpg" alt="" class="a3-img-side">
<div class="a3-live"><i class="bi bi-geo-alt-fill"></i> ${T('Cairo, Egypt','القاهرة، مصر')}</div>
</div>
</div>
<div class="col-lg-6">
<p class="a3-k">${ST[0][1]}</p>
<h2>${T('Who we are','من نحن')}</h2>
<p class="lead">${ST[0][2]}</p>
<p>${T('We help customers streamline and monitor operations, manage resources and take better decisions, growing together with our customers, employees and community.','نساعد عملاءنا على تنظيم عملياتهم ومتابعتها وإدارة مواردهم واتخاذ قرارات أفضل، وننمو مع عملائنا وموظفينا ومجتمعنا.')}</p>
<div class="a3-tags">${[T('Innovation','الابتكار'),T('Integrity','النزاهة'),T('Excellence','التميز'),T('Collaboration','التعاون')].map((t,i)=>`<span style="--d:${i*.08}s">${t}</span>`).join('')}</div>
</div>
</div>
</div>
</section>

<section class="a3-vmv n-rv">
<div class="container">
<div class="text-center mb-4">
<p class="a3-k center">${T('What guides us','ما يوجهنا')}</p>
<h2>${T('Vision, mission and values','الرؤية والرسالة والقيم')}</h2>
</div>
<div class="a3-cards">${ST.slice(1).map((v,i)=>`<article class="a3-card" style="--d:${i*.12}s">
<div class="a3-card-media" style="background-image:url(assets/img/${v[0]})"><em>0${i+1}</em></div>
<div class="a3-card-txt"><h3>${v[1]}</h3><p>${v[2]}</p></div>
</article>`).join('')}</div>
</div>
</section>

<section class="a3-path n-rv">
<div class="container">
<div class="text-center mb-4">
<p class="a3-k center">${T('Timeline','الجدول الزمني')}</p>
<h2>${T('Our journey','رحلتنا')}</h2>
</div>
<div class="a3-rail">
<span class="a3-rail-line" aria-hidden="true"></span>
${milestones.map((x,i)=>`<div class="a3-stop" style="--d:${i*.12}s">
<span class="a3-stop-dot"></span>
<b>${x[0]}</b>
<p>${x[1]}</p>
</div>`).join('')}
</div>
</div>
</section>

<section class="a3-svc n-rv">
<div class="container">
<div class="text-center mb-4">
<h2>${T('Everything around your business','كل ما يحيط بأعمالك')}</h2>
<p>${T('Five core services that cover the full technology journey.','خمس خدمات أساسية تغطي رحلة التقنية بالكامل.')}</p>
</div>
<div class="a3-svc-list">${S.map((s,i)=>`<a href="service-details.html?id=${i}" class="a3-svc-row" style="--d:${i*.08}s">
<span class="a3-svc-ico"><i class="bi bi-${s[0]}"></i></span>
<span class="a3-svc-txt"><h3>${T(s[1],s[2])}</h3><p>${T(s[3],s[4])}</p></span>
<span class="a3-svc-arrow"><i class="bi bi-arrow-${arr}"></i></span>
</a>`).join('')}</div>
</div>
</section>`;
if(!calm){const layers=all('.a3-layer');let k=0;setInterval(()=>{if(document.hidden||!layers.length)return;layers[k].classList.remove('on');k=(k+1)%layers.length;layers[k].classList.add('on')},4800)}
all('.a3-cell [data-c]').forEach(b=>{const t=+b.dataset.c,from=t>100?t-40:0;let t0;const step=x=>{t0??=x;const k=Math.min((x-t0)/1400,1);b.textContent=Math.round(from+(t-from)*k);if(k<1)requestAnimationFrame(step)};requestAnimationFrame(step)})
}

if(page=='contact'){
const C4=[
['telephone',T('Call us','اتصل بنا'),'<bdi dir="ltr">02 3761 8931</bdi>','tel:+20237618931'],
['telephone-plus',T('Second line','خط آخر'),'<bdi dir="ltr">02 3761 8951</bdi>','tel:+20237618951'],
['envelope-paper',T('Email','البريد'),mail,'mailto:'+mail],
['geo-alt',T('Office','المكتب'),T('10 Geziret Al Arab Street, Mohandessin, Giza','10 شارع جزيرة العرب، المهندسين، الجيزة'),G]
];
m.innerHTML=`<header class="c3-hero">
<div class="c3-bg" style="background-image:url(assets/img/s1.jpg)" aria-hidden="true"></div>
<div class="c3-veil"></div>
<div class="c3-blobs" aria-hidden="true"><i></i><i></i><i></i></div>
<div class="container c3-in">
<nav class="c3-crumb" aria-label="breadcrumb">
<a href="index.html" style="--d:0s"><i class="bi bi-house-door"></i> ${T('Home','الرئيسية')}</a>
<span class="c3-sep" style="--d:.1s"><i class="bi bi-chevron-${arr}"></i></span>
<span class="c3-now" style="--d:.2s">${T('Contact','تواصل معنا')}</span>
</nav>
<h1>${words(T('Let’s start a clear conversation','لنبدأ حواراً واضحاً'))}</h1>
<p class="lead">${T('Call, write, or visit — we respond with a practical next step.','اتصل أو راسل أو زرنا — نرد بخطوة عملية تالية.')}</p>
</div>
</header>

<section class="c3-ways n-rv">
<div class="container">
<div class="c3-ways-row">${C4.map((c,i)=>`<a class="c3-way" href="${c[3]}" style="--d:${i*.1}s">
<span class="c3-way-ico"><i class="bi bi-${c[0]}"></i></span>
<span class="c3-way-body"><b>${c[1]}</b><span>${c[2]}</span></span>
<span class="c3-way-go"><i class="bi bi-arrow-${arr}"></i></span>
</a>`).join('')}</div>
</div>
</section>

<section class="c3-body n-rv">
<div class="container">
<div class="row g-4 align-items-stretch">
<div class="col-lg-5">
<div class="c3-side">
<div class="c3-side-pics">
<img src="assets/img/s1.jpg" alt="">
<img src="${pic('s4')}" alt="">
</div>
<div class="c3-side-card">
<div class="c3-dot" aria-hidden="true"></div>
<h3>CompuTrack</h3>
<p>${T('10 Geziret Al Arab Street, Mohandessin, Giza','10 شارع جزيرة العرب، المهندسين، الجيزة')}</p>
<a href="${G}" target="_blank" rel="noopener"><i class="bi bi-map"></i> ${T('Open in Maps','افتح في الخرائط')}</a>
</div>
</div>
</div>
<div class="col-lg-7">
<div class="c3-form">
<div class="c3-form-top">
<span class="c3-form-ico"><i class="bi bi-chat-dots"></i></span>
<div><h2>${T('Start your project','ابدأ مشروعك')}</h2><p>${T('Three short steps','ثلاث خطوات قصيرة')}</p></div>
</div>
${contactHome()}
</div>
</div>
</div>
</div>
</section>

<section class="c3-map n-rv">
<div class="c3-map-wrap">
<div id="ctMap" class="ct2-map-canvas" role="region" aria-label="${T('Office location','موقع المكتب')}"></div>
<div class="c3-map-card">
<div class="c3-map-logo"><img src="assets/img/map-pin.png" alt="CompuTrack" width="40" height="50"></div>
<h2 class="h5">CompuTrack</h2>
<p>${T('10 Geziret Al Arab Street, Mohandessin, Giza','10 شارع جزيرة العرب، المهندسين، الجيزة')}</p>
<div class="c3-map-acts">
<a class="go" href="${G}" target="_blank" rel="noopener">${T('Open in Google Maps','افتح في خرائط جوجل')}</a>
<a class="c3-dir" href="${GD}" target="_blank" rel="noopener"><i class="bi bi-sign-turn-right"></i> ${T('Get directions','الاتجاهات')}</a>
</div>
</div>
</div>
</section>`;
all('.c3-form .ct .row.g-3.mb-3, .c3-form .cq').forEach(e=>e.remove());
const ct=q('.c3-form .ct');
if(ct){
  ct.classList.add('in');
  ct.removeAttribute('style');
  ct.style.cssText='background:none;padding:0;color:inherit';
  const head=ct.querySelector('.text-center');
  if(head) head.style.display='none';
}
const wz=q('.c3-form .wz');
if(wz && typeof initWz==='function') initWz(wz);
}

const initCtMap=()=>{
  const el=document.getElementById('ctMap');
  if(!el) return;
  const pinUrl='assets/img/map-pin.png';
  const addr=T('10 Geziret Al Arab Street, Mohandessin, Giza','10 شارع جزيرة العرب، المهندسين، الجيزة');
  const boot=()=>{
    try{
      const map=L.map(el,{scrollWheelZoom:false}).setView([OFFICE_LAT,OFFICE_LNG],16);
      L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}',{
        maxZoom:19,
        attribution:'Tiles &copy; Esri'
      }).addTo(map);
      const icon=L.icon({iconUrl:pinUrl,iconSize:[56,70],iconAnchor:[28,70],popupAnchor:[0,-62]});
      const marker=L.marker([OFFICE_LAT,OFFICE_LNG],{icon,title:'CompuTrack'}).addTo(map);
      marker.bindPopup(
        `<div class="ct2-map-pop"><strong>CompuTrack</strong><span>${addr}</span><a href="${G}" target="_blank" rel="noopener">${T('Open in Google Maps','افتح في خرائط جوجل')}</a></div>`,
        {maxWidth:240}
      ).openPopup();
      setTimeout(()=>map.invalidateSize(),200);
    }catch(e){
      console.warn(e);
      el.innerHTML=`<iframe title="${T('Office location','موقع المكتب')}" loading="lazy" allowfullscreen referrerpolicy="no-referrer-when-downgrade" src="${MAP_EMBED}" style="width:100%;height:100%;border:0;display:block"></iframe>`;
    }
  };
  if(window.L){boot();return}
  if(!document.getElementById('leaflet-css')){
    const l=document.createElement('link');l.id='leaflet-css';l.rel='stylesheet';
    l.href='https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';document.head.appendChild(l);
  }
  const s=document.createElement('script');
  s.src='https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
  s.onload=boot;
  s.onerror=()=>{el.innerHTML=`<iframe title="${T('Office location','موقع المكتب')}" loading="lazy" allowfullscreen referrerpolicy="no-referrer-when-downgrade" src="${MAP_EMBED}" style="width:100%;height:100%;border:0;display:block"></iframe>`};
  document.head.appendChild(s);
};
if(page=='contact') initCtMap();



if(page=='solutions'){let f='all',n=12,v='grid';try{v=localStorage.getItem('solview')||'grid'}catch{}
m.innerHTML=`<header class="s-hero"><div class="s-fly" aria-hidden="true">${[0,2,7,23,29,4].map((i,k)=>`<img src="${pic('p'+i)}" alt="" style="--d:${-k*1.3}s">`).join('')}</div><div class="container text-center"><h1>${words(T('Solutions for every challenge','حلول لكل تحدٍ'))}</h1><input id="nq" class="form-control form-control-lg" placeholder="${T('Search solutions','ابحث في الحلول')}" aria-label="${T('Search solutions','ابحث في الحلول')}"></div></header>
<section><div class="container"><div class="s-bar">${[['all',['All','الكل']],...Object.entries(C)].map(([k,c])=>`<button data-k="${k}" class="${k=='all'?'on':''}" aria-pressed="${k=='all'}">${T(...c)} <b>${k=='all'?P.length:P.filter(p=>p[0]==k).length}</b></button>`).join('')}</div>
<div class="d-flex justify-content-between align-items-center gap-2 my-3"><p id="nc" class="m-0" aria-live="polite"></p><div class="s-view">${[['grid','grid-3x3-gap',T('Grid','شبكة')],['list','list-ul',T('List','قائمة')],['compact','grid-3x3',T('Compact','مصغر')],['mosaic','columns-gap',T('Mosaic','فسيفساء')]].map(x=>`<button data-v="${x[0]}" aria-label="${x[2]}" title="${x[2]}" class="${x[0]==v?'on':''}" aria-pressed="${x[0]==v}"><i class="bi bi-${x[1]}"></i></button>`).join('')}</div></div><div id="ng"></div><div class="text-center mt-4"><button class="go" id="more">${T('Load more','عرض المزيد')}</button></div></div></section>`;
const draw=()=>{const s=q('#nq').value.toLowerCase(),l=P.map((p,i)=>i).filter(i=>(f=='all'||P[i][0]==f)&&T(P[i][1],P[i][2]).toLowerCase().includes(s));q('#ng').className='s-grid '+v;q('#ng').innerHTML=l.slice(0,n).map(i=>`<a class="s-card" href="solution-details.html?id=${i}"><img loading="lazy" src="${pic('p'+i)}" alt=""><div><small>${T(...C[P[i][0]])}</small><h3>${T(P[i][1],P[i][2])}</h3><p>${PD[i][0]}</p><span>${T('Explore','استكشف')} <i class="bi bi-arrow-${arr}"></i></span></div></a>`).join('')||`<p>${T('No matching solution. Try another word or category.','لا توجد نتائج. جرّب كلمة أو تصنيفاً آخر.')}</p>`;q('#nc').textContent=l.length+' '+T('solutions','حل');q('#more').hidden=l.length<=n;all('.s-card').forEach((c,i)=>!calm&&c.animate([{opacity:0,transform:'translateY(40px)'},{opacity:1,transform:'none'}],{duration:500,delay:(i%12)*60,fill:'backwards'}))};
all('[data-k]').forEach(b=>b.onclick=()=>{f=b.dataset.k;n=12;press(all('[data-k]'),b);draw()});all('[data-v]').forEach(b=>b.onclick=()=>{v=b.dataset.v;try{localStorage.setItem('solview',v)}catch{}press(all('[data-v]'),b);draw()});q('#nq').oninput=()=>{n=12;draw()};q('#more').onclick=()=>{n+=12;draw()};draw()}
if(page=='solution-details'){const i=P[id]?id:0,p=P[i],name=T(p[1],p[2]),imgs=Array.from({length:NP[i]},(_,k)=>pic('p'+i,k)),idx=P.map((x,k)=>k).filter(k=>k!=i),rel=[...idx.filter(k=>P[k][0]==p[0]),...idx.filter(k=>P[k][0]!=p[0])].slice(0,5),row=l=>`<div class="d-mq"><div>${[...l,...l].map(n=>`<img src="assets/img/${n}" alt="${n.slice(2).split('.')[0]}">`).join('')}</div></div>`;
const PANE=[[T('Overview','نظرة عامة'),`<p class="lead">${PD[i][0]}</p><p>${T(`Our ${p[1].toLowerCase()} solution starts with a review of your current setup. We agree on the scope, design around your needs, deploy in stages and train your team before handover.`,`يبدأ حل ${p[2]} بمراجعة وضعك الحالي، ثم نتفق على النطاق ونصمم حسب احتياجك وننفذ على مراحل وندرب فريقك قبل التسليم.`)}</p>`],[T('Features','المزايا'),PD[i][1].map(x=>`<p class="d-ft"><i class="bi bi-check2-circle"></i> ${x}</p>`).join('')],[T('How we work','طريقة العمل'),`<ol class="d-steps">${[T('Review your needs','دراسة احتياجك'),T('Design the solution','تصميم الحل'),T('Deploy and test','التنفيذ والاختبار'),T('Train and support','التدريب والدعم')].map(x=>`<li>${x}</li>`).join('')}</ol>`]];
m.innerHTML=`<section class="d-top"><div class="container"><p><a href="index.html">${T('Home','الرئيسية')}</a> / <a href="solutions.html">${T('Solutions','الحلول')}</a> / ${name}</p><div class="row g-5"><div class="col-lg-6"><div class="d-gal"><button class="d-main" aria-label="${T('Enlarge image','تكبير الصورة')}"><img src="${imgs[0]}" alt="${name}"></button>${imgs.length>1?`<div class="d-th">${imgs.map((s,k)=>`<button class="${k?'':'on'}" aria-pressed="${!k}"><img src="${s}" alt="${name} ${k+1}"></button>`).join('')}</div>`:''}</div></div>
<div class="col-lg-6"><span class="d-tag">${T(...C[p[0]])}</span><h1>${words(name)}</h1><div class="d-tabs">${PANE.map((x,k)=>`<button class="${k?'':'on'}" aria-pressed="${!k}">${x[0]}</button>`).join('')}</div><div class="d-pane"></div><a class="go" href="contact.html">${T('Ask about this solution','استفسر عن هذا الحل')}</a></div></div></div></section>
<section class="d-prt n-rv"><h2 class="text-center mb-4">${T('Technology partners','شركاء التقنية')}</h2>${row(PL.slice(0,12))}${row(PL.slice(12))}</section>
<section class="n-rv"><div class="container"><h2 class="mb-4">${T('Related solutions','حلول ذات صلة')}</h2><div class="d-rel">${rel.map(k=>`<a href="solution-details.html?id=${k}" style="background-image:linear-gradient(transparent 35%,#10434ff5),url(${pic('p'+k)})"><h3>${T(P[k][1],P[k][2])}</h3><p>${PD[k][0]}</p></a>`).join('')}</div></div></section><dialog class="d-lb"><img alt="${name}"><button aria-label="${T('Close','إغلاق')}"><i class="bi bi-x-lg"></i></button></dialog>`;
const tabs=all('.d-tabs button'),tab=k=>{press(tabs,tabs[k]);q('.d-pane').innerHTML=PANE[k][1];pop(q('.d-pane'))};tabs.forEach((b,k)=>b.onclick=()=>tab(k));tab(0);
const big=q('.d-main img'),lb=q('.d-lb');all('.d-th button').forEach(b=>b.onclick=()=>{big.src=q('img',b).getAttribute('src');press(all('.d-th button'),b);pop(big)});q('.d-main').onclick=()=>{q('img',lb).src=big.src;lb.showModal()};lb.onclick=()=>lb.close()}
if(page=='services'){m.innerHTML=`<header class="w-hero">${S.map((s,i)=>`<i class="${i?'':'on'}" style="background-image:url(${pic('s'+i)})"></i>`).join('')}<div class="container"><h1>${words(T('Services that move you forward','خدمات تدفعك للأمام'))}</h1><div class="w-list">${S.map((s,i)=>`<a href="service-details.html?id=${i}" class="${i?'':'on'}"><i class="bi bi-${s[0]}"></i><b>${T(s[1],s[2])}</b><span>${T(s[3],s[4])}</span><u></u></a>`).join('')}</div></div></header>
${S.map((s,i)=>`<section class="w-row ${i%2?'rev':''} n-rv"><div class="container row mx-auto g-5 align-items-center"><div class="col-lg-6"><div class="w-img"><img loading="lazy" src="${pic('s'+i)}" alt=""></div></div><div class="col-lg-6"><i class="bi bi-${s[0]} w-ic"></i><h2>${T(s[1],s[2])}</h2><p class="lead">${T(s[3],s[4])}</p><ul class="w-chips">${SD[i][0].map((f,k)=>`<li style="--d:${.4+k*.15}s">${f}</li>`).join('')}</ul><a class="go" href="service-details.html?id=${i}">${T('View service','عرض الخدمة')}</a></div></div></section>`).join('')}`;
const h=q('.w-hero'),bg=all('.w-hero>i'),ls=all('.w-list a');let k=0,hold=false;const go=i=>{k=i;bg.forEach((x,j)=>x.classList.toggle('on',j==i));ls.forEach((x,j)=>x.classList.toggle('on',j==i))};ls.forEach((a,i)=>a.onmouseenter=a.onfocus=()=>go(i));h.onpointerenter=()=>hold=true;h.onpointerleave=()=>hold=false;if(!calm){h.classList.add('auto');setInterval(()=>{if(!hold&&!document.hidden)go((k+1)%S.length)},4000)}}
if(page=='service-details'){
const i=S[id]?id:0,s=S[i],name=T(s[1],s[2]),two=Array.from({length:Math.max(NS[i],1)},(_,k)=>pic('s'+i,k)),
ST4=[['search',T('Discovery','الاستكشاف'),T('We understand your goal and current setup.','نفهم هدفك ووضعك الحالي.')],['pencil-square',T('Planning','التخطيط'),T('We agree on scope, plan and responsibilities.','نتفق على النطاق والخطة والمسؤوليات.')],['gear',T('Delivery','التنفيذ'),T('The work is carried out and tested in stages.','يُنفذ العمل ويُختبر على مراحل.')],['check2-circle',T('Follow-up','المتابعة'),T('We review the result and hand over.','نراجع النتيجة ونسلّم العمل.')]],
rel=[(i+1)%S.length,(i+2)%S.length,(i+3)%S.length];
m.innerHTML=`<header class="sd2-hero">
<div class="sd2-hero-bg" id="sd2HeroBg" style="background-image:url(${two[0]})"></div>
<div class="sd2-hero-mask"></div>
<div class="container sd2-hero-in">
<nav class="sd2-crumb" aria-label="breadcrumb">
<a href="index.html" style="--d:0s">${T('Home','الرئيسية')}</a>
<span class="sd2-sep" style="--d:.08s"><i class="bi bi-chevron-${arr}"></i></span>
<a href="services.html" style="--d:.12s">${T('Services','الخدمات')}</a>
<span class="sd2-sep" style="--d:.18s"><i class="bi bi-chevron-${arr}"></i></span>
<span class="sd2-here" style="--d:.24s">${name}</span>
</nav>
<div class="row g-4 align-items-end">
<div class="col-lg-8">
<span class="sd2-badge"><i class="bi bi-${s[0]}"></i> ${T('Service','خدمة')}</span>
<h1>${words(name)}</h1>
<p class="lead">${T(s[3],s[4])}</p>
<div class="sd2-actions"><a class="go" href="#sd2-ask">${T('Build your request','جهّز طلبك')}</a><a class="sd2-ghost" href="contact.html">${T('Talk to us','تحدث معنا')}</a></div>
</div>
<div class="col-lg-4">
<div class="sd2-thumbs">${two.map((f,k)=>`<button type="button" class="sd2-thumb ${k?'':'on'}" data-src="${f}" style="background-image:url(${f})" aria-label="${k+1}"></button>`).join('')}</div>
</div>
</div>
</div>
</header>

<nav class="sd2-tabs n-rv"><div class="container">${S.map((x,k)=>`<a class="${k==i?'on':''}" href="service-details.html?id=${k}" style="--d:${k*.06}s"><i class="bi bi-${x[0]}"></i><span>${T(x[1],x[2])}</span></a>`).join('')}</div></nav>

<section class="sd2-body n-rv">
<div class="container">
<div class="row g-5">
<div class="col-lg-8">
<div class="sd2-block">
<h2>${T('Description','الوصف')}</h2>
<p class="lead">${T(s[3],s[4])}</p>
<p>${T('A needs assessment, a documented design, staged delivery and support after go-live.','تقييم للاحتياج وتصميم موثق وتنفيذ على مراحل ودعم بعد الإطلاق.')}</p>
</div>
<div class="sd2-block">
<h2>${T('What is included','ما تشمله الخدمة')}</h2>
<div class="sd2-feats">${SD[i][0].map((f,k)=>`<div class="sd2-feat" style="--d:${k*.08}s">
<div class="sd2-feat-img" style="background-image:url(${pic('p'+(i*5+k)%24)})"></div>
<div class="sd2-feat-body"><h3>${f}</h3><p>${T('Included in this service package.','مضمّن في حزمة هذه الخدمة.')}</p></div>
</div>`).join('')}</div>
<p class="sd2-tech"><b>${T('Typical technologies','التقنيات المعتادة')}:</b> ${SD[i][1]}</p>
</div>
<div class="sd2-block">
<h2>${T('How it works','كيف نعمل')}</h2>
<div class="sd2-steps">${ST4.map((v,k)=>`<button type="button" class="sd2-step ${k?'':'on'}" data-k="${k}" style="--d:${k*.1}s">
<span class="sd2-step-num">0${k+1}</span>
<i class="bi bi-${v[0]}"></i>
<div><b>${v[1]}</b><span>${v[2]}</span></div>
</button>`).join('')}</div>
</div>
</div>
<div class="col-lg-4">
<aside class="sd2-aside">
<div class="sd2-aside-img" id="sd2AsideImg" style="background-image:url(${two[0]})"></div>
<div class="sd2-aside-body">
<div class="sd2-aside-ico"><i class="bi bi-${s[0]}"></i></div>
<h3>${name}</h3>
<p>${T(s[3],s[4])}</p>
<ul>${SD[i][0].slice(0,5).map(f=>`<li><i class="bi bi-check2-circle"></i>${f}</li>`).join('')}</ul>
<a class="go w-100 text-center" href="#sd2-ask">${T('Request this service','اطلب هذه الخدمة')}</a>
</div>
</aside>
</div>
</div>
</div>
</section>

<section class="sd2-rel n-rv">
<div class="container">
<div class="d-flex justify-content-between align-items-end flex-wrap gap-2 mb-4">
<div>
<p class="ab2-k" style="margin-bottom:.35rem">${T('Explore more','استكشف المزيد')}</p>
<h2 class="m-0">${T('Related services','خدمات ذات صلة')}</h2>
</div>
<a class="sd2-all" href="services.html">${T('All services','كل الخدمات')} <i class="bi bi-arrow-${arr}"></i></a>
</div>
<div class="sd2-rel-grid">${rel.map((k,j)=>{const x=S[k];return`<a href="service-details.html?id=${k}" class="sd2-rel-card" style="--d:${j*.12}s">
<div class="sd2-rel-img" style="background-image:url(${pic('s'+k)})">
<div class="sd2-rel-overlay"><i class="bi bi-${x[0]}"></i><h3>${T(x[1],x[2])}</h3></div>
</div>
<div class="sd2-rel-body"><p>${T(x[3],x[4])}</p><span>${T('View service','عرض الخدمة')} <i class="bi bi-arrow-${arr}"></i></span></div>
</a>`}).join('')}</div>
</div>
</section>

<section id="sd2-ask" class="sd2-ask n-rv">
<div class="container text-center">
<div class="sd2-ask-box">
<h2>${T('Build your request','جهّز طلبك')}</h2>
<p>${T('Select what you need, then open the message in your email.','اختر ما تحتاجه ثم افتح الرسالة في بريدك.')}</p>
<div class="sd2-tags">${SD[i][0].map(f=>`<button type="button" class="tg" aria-pressed="false">${f}</button>`).join('')}</div>
<a class="go off" id="ym">${T('Open in email','فتح في البريد')}</a>
</div>
</div>
</section>`;
all('.sd2-thumb').forEach(b=>b.onclick=()=>{all('.sd2-thumb').forEach(x=>x.classList.toggle('on',x==b));const u=`url(${b.dataset.src})`;const h=q('#sd2HeroBg'),a=q('#sd2AsideImg');if(h)h.style.backgroundImage=u;if(a)a.style.backgroundImage=u});
all('.sd2-step').forEach(b=>b.onclick=()=>{all('.sd2-step').forEach(x=>x.classList.toggle('on',x==b));pop(b)});
all('.tg').forEach(b=>b.onclick=()=>{b.setAttribute('aria-pressed',b.classList.toggle('on'));const l=all('.tg.on').map(x=>x.textContent),go=q('#ym');go.classList.toggle('off',!l.length);l.length?go.href=`mailto:${mail}?subject=${encodeURIComponent(name)}&body=${encodeURIComponent(l.join('\\n'))}`:go.removeAttribute('href')})}


if(page=='index'){q('.kpi')?.remove();const old=q('.sv')?.closest('section');if(old){old.outerHTML=`<section class="z-sec n-rv"><div class="container"><h2 class="text-center mb-4">${T('Our services','خدماتنا')}</h2><div class="z-bento">${S.map((s,i)=>`<a href="service-details.html?id=${i}" style="--d:${i*.12}s"><img src="${pic('s'+i)}" alt=""><div><i class="bi bi-${s[0]}"></i><h3>${T(s[1],s[2])}</h3><p>${T(s[3],s[4])}</p></div></a>`).join('')}</div></div></section>`;
all('.z-bento a').forEach(e=>{e.onpointermove=v=>{if(calm||v.pointerType!='mouse')return;const r=e.getBoundingClientRect();e.style.transform=`perspective(900px) rotateX(${(.5-(v.clientY-r.top)/r.height)*7}deg) rotateY(${((v.clientX-r.left)/r.width-.5)*7}deg)`};e.onpointerleave=()=>e.style.transform=''})}

const ctSec=[...m.querySelectorAll('section')].find(s=>s.classList.contains('ct')||s.querySelector('.wz')||(s.querySelector('h2')&&/contact|تواصل|project|مشروع|Start|ابدأ/i.test(s.querySelector('h2').textContent||'')));
if(ctSec){
ctSec.outerHTML=`<section class="ic-sec n-rv">
<div class="ic-bg" aria-hidden="true"><span></span><span></span><span></span></div>
<div class="container">
<div class="ic-shell">
<div class="ic-left">
<p class="ic-kicker">${T('Contact','تواصل')}</p>
<h2>${T('Let’s build the next step','لنبنِ الخطوة التالية')}</h2>
<p>${T('Share a short brief. We respond with a clear plan and the right specialists.','شارك موجزاً قصيراً. نرد بخطة واضحة والمتخصصين المناسبين.')}</p>
<div class="ic-list">
<a class="ic-item" href="tel:+20237618931" style="--d:.05s"><i class="bi bi-telephone"></i><div><b>${T('Call','اتصال')}</b><span dir="ltr">02 3761 8931</span></div></a>
<a class="ic-item" href="mailto:info@computrack.com.eg" style="--d:.12s"><i class="bi bi-envelope"></i><div><b>${T('Email','بريد')}</b><span>info@computrack.com.eg</span></div></a>
<a class="ic-item" href="contact.html" style="--d:.18s"><i class="bi bi-geo-alt"></i><div><b>${T('Visit','زيارة')}</b><span>${T('Mohandessin, Giza','المهندسين، الجيزة')}</span></div></a>
</div>
<a class="ic-map-link" href="contact.html">${T('Full contact page & map','صفحة التواصل والخريطة')} <i class="bi bi-arrow-${arr}"></i></a>
</div>
<div class="ic-right">
<div class="ic-card">
<div class="ic-card-top"><i class="bi bi-chat-dots"></i><div><b>${T('Project request','طلب مشروع')}</b><span>${T('Three short steps','ثلاث خطوات قصيرة')}</span></div></div>
${contactHome()}
</div>
</div>
</div>
</div>
</section>`;
all('.ic-sec .ct .row.g-3.mb-3, .ic-sec .cq').forEach(e=>e.remove());
const wz=q('.ic-sec .wz');
if(wz){const wrap=wz.closest('.ct');if(wrap){wrap.classList.add('in');wrap.removeAttribute('style');wrap.style.cssText='background:none;padding:0;color:inherit'}
const head=wrap&&wrap.querySelector('.text-center');if(head)head.style.display='none';
initWz(wz)}
}
}

if(!calm){const o=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;o.unobserve(e.target);e.target.classList.add('n-in');all('[data-c]',e.target).forEach(b=>{const t=+b.dataset.c,from=t>100?t-40:0;let t0;const step=x=>{t0??=x;const k=Math.min((x-t0)/1500,1);b.textContent=Math.round(from+(t-from)*k);if(k<1)requestAnimationFrame(step)};requestAnimationFrame(step)})}),{threshold:.08});all('.n-rv').filter(e=>!e.classList.contains('n-in')).forEach(e=>{e.classList.add('n-wait');o.observe(e)})}
})();

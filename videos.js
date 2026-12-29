// مكتبة الفيديو: كل قسم له لون، وداخله فيديوهاته: [ملف clip/X.mp4 وغلافه img/p-v-X.webp، العنوان، بالإنجليزي، المدة بالثواني]. أول فيديو هو البارز. فيديو جديد = سطر جديد
const VID=[
{id:"uae",n:"الإمارات",e:"The UAE",c:"#063A22",g:"#12935A",v:[
  ["","",[
   ["mbz", "محمد بن زايد", "Mohamed bin Zayed", 180],
   ["flag-day", "خفاقاً عالياً", "Flying High", 22],
   ["eid55-zayed", "عيد الاتحاد 55", "55th Eid Al Etihad", 98],
   ["maqta", "حكاية المقطع", "The Maqta Story", 76],
   ["guggenheim", "جوجنهايم أبوظبي", "Guggenheim Abu Dhabi", 72]]]]},
{id:"anim",n:"أنيميشن",e:"Animation",c:"#2A0F4F",g:"#7C4BE0",v:[
  ["","",[
   ["wahda-nights", "متى ترجع ليالينا؟", "When Will Our Nights Return?", 79],
   ["green-light", "الإشارة الخضراء", "Green Light", 41],
   ["cup-hype", "ليلة النهائي", "Final Night", 59],
   ["fuhood", "نداء الفهود", "Call of the Cheetahs", 81],
   ["jazira-anime", "حكاية مشجع الجزيرة", "A Jazira Fan’s Story", 69]]]]},
{id:"stands",n:"من المدرج",e:"From the Stands",c:"#4A3203",g:"#D39A1E",v:[
  ["","",[
   ["cup-final", "نهائي الكأس من المدرج", "The Final from the Stands", 419],
   ["ain-nassr", "العين والنصر السعودي", "Al Ain vs Al Nassr", 238],
   ["wasl-salute", "زعبيل ترد التحية", "Zabeel Salutes Back", 33],
   ["wasl-fans", "جمهور الوصل يتحدى", "Wasl Fans’ Challenge", 79],
   ["jazira-fans", "رسالة مشجع صغير", "A Young Fan’s Message", 85]]]]},
{id:"league",n:"دوري أدنوك",e:"ADNOC Pro League",c:"#071D3B",g:"#2D6BD1",v:[
  ["الدوري","The league",[
   ["league-back", "عاد النبض", "The Pulse Is Back", 67],
   ["minute75", "بعد الدقيقة 75", "After Minute 75", 34],
   ["dorina-turk", "دورينا.. فخرنا", "Our League, Our Pride", 189],
   ["awards", "جوائز المحترفين", "Pro League Awards", 216]]],
  ["لاعبين ومدربين","Players and coaches",[
   ["wahda-chamusca", "وصول شاموسكا", "Chamusca Arrives", 65],
   ["wahda-player", "تشيرين في الوحدة", "Cerin at Al Wahda", 31],
   ["jazira-player", "أصلاني في الجزيرة", "Asllani at Al Jazira", 23],
   ["shabab-player", "شباب الأهلي بالذهبي", "Shabab Al Ahli in Gold", 27]]]]},
{id:"cups",n:"الكؤوس",e:"The Cups",c:"#23300A",g:"#7E9A2A",v:[
  ["كأس رئيس الدولة","The President’s Cup",[
   ["cup-draw", "قرعة دور الـ16", "Round of 16 Draw", 59],
   ["sharjah-cup", "الشارقة بطل الكأس", "Sharjah Win the Cup", 136],
   ["cup-anthem", "عزف السلام الوطني", "The National Anthem", 22],
   ["cup-poster", "ملصق دور الـ16", "Round of 16 Poster", 18],
   ["cup-oneday", "باقي يوم واحد", "One Day to Go", 15],
   ["cup-fixtures", "مباريات دور الـ16", "Round of 16 Fixtures", 24],
   ["cup-stadiums", "ملاعب ربع النهائي", "Quarter-final Stadiums", 18]]],
  ["السوبر","The Super Cup",[
   ["super-preview", "سوبر إعمار.. منو تتوقع؟", "Super Cup Preview", 95],
   ["super-song", "أغنية سوبر إعمار", "Emaar Super Cup Song", 153],
   ["super-shield", "درع السوبر", "The Super Shield", 67]]]]},
{id:"team",n:"المنتخب",e:"The National Team",c:"#3B0716",g:"#C21E46",v:[
  ["","",[
   ["gulf27", "أبيضنا في الخليجية", "Our Whites at the Gulf Cup", 43],
   ["gulf-memory", "ذكريات الخليج", "Gulf Cup Memories", 59],
   ["scarf", "شال واحد يجمعنا", "One Scarf Unites Us", 43],
   ["uae-shirt", "قميص جمهور الإمارات", "The UAE Fans Shirt", 23]]]]},
{id:"comm",n:"مبادرات مجتمعية",e:"Community",c:"#043A40",g:"#14A0A6",v:[
  ["","",[
   ["baniyas-cup", "بطولة بني ياس", "Bani Yas Tournament", 84],
   ["uae-codes", "الإمارات تبرمج", "UAE Vibe Codes", 68],
   ["marathon", "ماراثون أدنوك أبوظبي", "Abu Dhabi Marathon", 53]]]]},
{id:"gen",n:"مواضيع عامة",e:"General Topics",c:"#1B2430",g:"#5C7690",v:[
  ["","",[
   ["speed-limit", "هامش السرعة في دبي", "Dubai’s Speed Margin", 68],
   ["billion-summit", "قمة المليار متابع", "1 Billion Summit", 80],
   ["muse", "Muse وصلت الإمارات", "Muse Is Here", 75],
   ["adipec", "دليلك إلى أديبك", "Your Guide to ADIPEC", 123]]]]}
];
const VT={ar:{all:'كل الأقسام',n:'الفيديوهات',ln:(a,b)=>`${a} فيديو في ${b} أقسام`,c:n=>n<3?'فيديو':n<11?`${n} فيديوهات`:`${n} فيديو`,ep:n=>n<11?`${n} حلقات`:`${n} حلقة`,ser:'سلاسلي',play:'شغل الفيديو',pv:'السابق',nx:'التالي',x:'إغلاق',ns:'القسم التالي',secs:'أقسام الفيديو'},
en:{all:'All sections',n:'Videos',ln:(a,b)=>`${a} videos in ${b} sections`,c:n=>`${n} videos`,ep:n=>`${n} episodes`,ser:'My series',play:'Play video',pv:'Previous',nx:'Next',x:'Close',ns:'Next section',secs:'Video sections'}};
/* صفحة المكتبة وصفحة كل قسم. الصور خفيفة، والفيديو ما يتحمل إلا يوم تضغطه */
const videoPage=(id,o)=>{const{L,T,I,x,by,box,card,share}=o,V=VT[L],en=L==='en',nm=s=>en?s.e:s.n,tt=v=>en?v[2]:v[1],all=s=>s.v.flatMap(g=>g[2]),tm=n=>`${n/60|0}:${String(n%60).padStart(2,'0')}`;
 const PLAY=I('M8 5v14l11-7z'),FWD=I('M15 5l-7 7 7 7','fl'),w=by('videos'),s=VID.find(q=>'videos-'+q.id===id);
 const fan=l=>`<span class="fan">${l.map(q=>`<img src="img/${q}.webp" alt="" loading="lazy">`).join('')}</span>`;
 const door=q=>`<button class="door" data-open="videos-${q.id}" style="--c:${q.c};--g:${q.g}">${fan(all(q).slice(0,3).map(v=>'q-'+v[0]))}<b>${nm(q)}</b><small>${V.c(all(q).length)}</small></button>`;
 const ser=i=>{const q=by(i);return`<button class="door" data-open="${i}" style="--c:${q.dp};--g:${q.gl}">${fan(['c-'+q.id,...q.eps.slice(1,3).map(e=>'p-'+e[2])])}<b>${x(q,'n')}</b><small>${V.ep(q.eps.length)}</small></button>`};
 const cover=(v,k)=>`<button class="vc" data-vp="${v[0]}" aria-label="${V.play}: ${tt(v)}"><img src="img/p-v-${v[0]}.webp" alt="" ${k?'loading="lazy"':''}><span class="pb1">${PLAY}</span><i dir="ltr">${tm(v[3])}</i></button>`;
 if(!s){box.style.cssText=`--c:${w.dp};--f:#fff;--g:${w.gl}`;const top=['flag-day','wahda-nights','gulf27','fuhood','league-back'];
  box.innerHTML=`<div class="wt"><button data-x>${T.back}</button><b>${en?'El3azy':'العازي'}</b></div><div class="arc" aria-hidden="true">${top.map((k,i)=>`<img src="img/p-v-${k}.webp" alt="" style="--i:${i-2};--a:${Math.abs(i-2)}">`).join('')}</div><h2><span class="au">${V.n}</span></h2><p class="ln">${V.ln(VID.reduce((a,q)=>a+all(q).length,0),VID.length)}</p><div class="wrap doors">${VID.map(door).join('')}</div><div class="wrap"><h3 class="sh">${V.ser}</h3></div><div class="wrap doors two">${ser('salfa')}${ser('dawri')}</div>${share(w)}`;return}
 const n=VID[(VID.indexOf(s)+1)%VID.length],lead=all(s)[0];box.style.cssText=`--c:${s.c};--f:#fff;--g:${s.g}`;
 box.innerHTML=`<div class="wt"><button data-open="videos">${T.back}</button><b>${V.n}</b></div><div class="vch" role="group" aria-label="${V.secs}">${VID.map(q=>`<button data-open="videos-${q.id}" ${q===s?'aria-current="page"':''}>${nm(q)}</button>`).join('')}</div><h2><span class="au">${nm(s)}</span></h2><p class="ln">${V.c(all(s).length)}</p>`+
 s.v.map((g,gi)=>{const l=gi?g[2]:g[2].slice(1),f=(v,i)=>`<div class="vi${l.length%2&&i===l.length-1?' lone':''}">${cover(v,1)}<b>${tt(v)}</b></div>`;return`<div class="wrap">${g[0]?`<h3 class="sh vsh">${en?g[1]:g[0]}</h3>`:''}${gi?'':`<div class="vl">${cover(lead,0)}<span><b>${tt(lead)}</b><button class="cta" data-vp="${lead[0]}">${V.play}</button></span></div>`}<div class="vg">${l.map(f).join('')}</div></div>`}).join('')+
 `<button class="nx nxv" data-open="videos-${n.id}" style="--nc:${n.c};--nf:#fff;--ng:${n.g}">${fan(all(n).slice(0,3).map(v=>'q-'+v[0]))}<span><small>${V.ns}</small><b>${nm(n)}</b></span></button>`;
 requestAnimationFrame(()=>{const c=box.querySelector('.vch'),a=c&&c.querySelector('[aria-current]');if(a){const r=c.getBoundingClientRect(),q=a.getBoundingClientRect();c.scrollLeft+=q.left+q.width/2-r.left-r.width/2}})};
/* المشغل: الفيديو بكبر الشاشة، والسابق والتالي من نفس القسم أو من حلقات السلسلة */
const videoPlayer=(key,o)=>{const{L,I,toast,bad,quiet}=o,V=VT[L],e=WORKS.find(w=>w.tall&&w.eps.some(v=>v[4]===key)),s=e?{c:e.dp,g:e.gl}:VID.find(q=>q.v.some(g=>g[2].some(v=>v[0]===key)));if(!s)return;quiet();const l=e?e.eps.map((v,k)=>[v[4],v[0],e.en.eps[k][0]]):s.v.flatMap(g=>g[2]);let i=l.findIndex(v=>v[0]===key);const from=document.activeElement,p=document.createElement('div');
 p.id='vp';p.setAttribute('role','dialog');p.setAttribute('aria-modal','true');p.style.cssText=`--c:${s.c};--g:${s.g}`;
 p.innerHTML=`<div class="vt"><button class="vx" aria-label="${V.x}">${I('M6 6l12 12M18 6L6 18')}</button><b></b></div><div class="vv"></div><div class="vb"><button data-d="-1" aria-label="${V.pv}">${I('M9 5l7 7-7 7','fl')}</button><small dir="ltr"></small><button data-d="1" aria-label="${V.nx}">${I('M15 5l-7 7 7 7','fl')}</button></div>`;
 document.body.append(p);const q=c=>p.querySelector(c);let m=null;
 const stop=()=>{if(m){m.onerror=null;m.pause();m.removeAttribute('src');m.load();m.remove();m=null}};
 const play=()=>{stop();const v=l[i],t=L==='en'?v[2]:v[1];p.setAttribute('aria-label',t);q('.vt b').textContent=t;q('small').textContent=`${i+1} / ${l.length}`;m=document.createElement('video');m.src=`clip/${v[0]}.mp4`;m.poster=`img/p-${e?'':'v-'}${v[0]}.webp`;m.controls=true;m.playsInline=true;m.setAttribute('playsinline','');m.setAttribute('controlslist','nodownload');q('.vv').append(m);const now=m,no=()=>{if(now===m)toast(bad)};m.onerror=no;m.play().catch(r=>{if(r.name!=='AbortError'&&r.name!=='NotAllowedError')no()})};
 const close=()=>{stop();p.remove();document.removeEventListener('keydown',key_,true);removeEventListener('hashchange',close);from&&from.isConnected&&from.focus({preventScroll:true})};
 const go=d=>{i=(i+d+l.length)%l.length;play()},key_=e=>{if(e.key==='Escape'){e.stopImmediatePropagation();e.preventDefault();close()}else if(e.key==='Tab'){const f=[...p.querySelectorAll('button,video')],a=f.indexOf(document.activeElement);e.preventDefault();f[(a+(e.shiftKey?-1:1)+f.length)%f.length].focus()}};
 document.addEventListener('keydown',key_,true);addEventListener('hashchange',close);p.onclick=e=>{if(e.target.closest('.vx')||['vv','vt','vb'].includes(e.target.className))return close();const b=e.target.closest('[data-d]');if(b)go(+b.dataset.d)};q('.vx').focus({preventScroll:true});play()};

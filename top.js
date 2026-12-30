// トップと記事の一覧の動き。数字は kuruma.js、記事は kiji.js から読む
{
const $=(s,p=document)=>p.querySelector(s),$$=(s,p=document)=>[...p.querySelectorAll(s)];
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const ga=(n,o)=>{try{gtag('event',n,o)}catch(e){}};
const NOTE='https://note.com/kuraberu_ya/n/';

/* 記事の1行。kiji.js の1件から作る */
const TAG={kei:'軽',minivan:'ミニバン',suv:'SUV',zancre:'残クレ、見積書',iji:'維持費',kisei:'帰省、高速',uru:'売る、乗りかえ',ev:'HV、EV、軽油',shigoto:'仕事の車',youhin:'車内、用品'};
const KAWARI={kei:'kuruma/nbox',minivan:'kuruma/voxy',suv:'kuruma/cx5',zancre:'kuruma/alphard',iji:'kuruma/yaris',kisei:'kuruma/ycross',uru:'kuruma/miraes',ev:'kuruma/vezel',shigoto:'kuruma/hiace',youhin:'room/kuruma'};
const pic=k=>k.img?`kiji/${k.img}`:k.tag.includes('youhin')?'room/kuruma':k.car[0]?`kuruma/${k.car[0]}`:KAWARI[k.tag[0]];
const row=k=>`<li><a href="${NOTE+k.id}" data-ga="kiji" data-n="${k.id}"><span class="e${k.img?'':' k'}"><img src="img/${pic(k)}.webp" loading="lazy" width="112" height="63" alt=""></span><span class="m"><b>${k.t}</b><small>${k.s}</small><i>${k.d.slice(5).replace('-','/').replace(/^0/,'').replace('/0','/')}${k.pr?'　広告入り':''}${k.yen?`　有料${k.yen}円`:''}</i></span></a></li>`;

/* 記事をさがす（トップは5本、一覧のページは全部） */
const box=$('#sagasu');
if(box&&window.KIJI){
 const max=+box.dataset.max||999,ul=$('ul.rows',box),kazu=$('.kazu'),q=$('input[type=search]',box),chips=$('.chips',box),more=$('.zenbu',box);
 let tag=new URLSearchParams(location.search).get('tag')||'';if(!TAG[tag])tag='';
 chips.innerHTML=`<button type="button" data-t="">すべて</button>`+Object.entries(TAG).map(([k,n])=>`<button type="button" data-t="${k}">${n}</button>`).join('');
 const norm=s=>s.normalize('NFKC').toLowerCase().replace(/[ァ-ン]/g,c=>String.fromCharCode(c.charCodeAt(0)-96));
 const draw=()=>{const w=norm(q?.value||'').split(/\s+/).filter(Boolean);
  const L=KIJI.filter(k=>(!tag||k.tag.includes(tag))&&w.every(x=>norm(k.t+k.s+k.tag.map(t=>TAG[t]).join('')+k.car.map(c=>KURUMA.find(o=>o.g==c)?.n||'').join('')).includes(x)));
  ul.innerHTML=L.slice(0,max).map(row).join('')||'<li class="nai">見つかりませんでした。車の名前か、別の言葉でさがしてみてください。</li>';
  if(kazu)kazu.textContent=`${L.length}本`;$$('button',chips).forEach(b=>b.setAttribute('aria-pressed',b.dataset.t==tag));
  if(more){more.href='kiji.html'+(tag?'?tag='+tag:'');more.textContent=tag?`${TAG[tag]}の記事を${L.length}本ぜんぶ見る`:`${L.length}本の記事からさがす`}};
 chips.onclick=e=>{const b=e.target.closest('button');if(!b)return;tag=b.dataset.t;draw();ga('sagasu',{tag});if(max>99)history.replaceState(0,'',tag?'?tag='+tag:location.pathname)};
 if(q)q.oninput=()=>{if(q.value&&tag)tag='';draw()};draw();
}

/* 2台をくらべる。お札の1段が1万円 */
const st=$('#dai');
if(st){
 const N=window.NEN,K=Object.fromEntries(KURUMA.map(c=>[c.id,c])),P=new URLSearchParams(location.search);
 const km1=c=>c.f=='e'?c.w/1e3*N.e/N.wari:c.f=='p'?N.ie*c.e/1e3*N.e/N.wari+(1-N.ie)*N.r/(c.w*N.wari):N[c.f]/(c.w*N.wari),en=(c,km)=>Math.round(km*km1(c)+c.z),man=y=>(y/1e4).toFixed(1);
 const S={a:K[P.get('a')]?P.get('a'):'nbox',b:K[P.get('b')]?P.get('b'):'yaris',km:+P.get('km')>=2000&&+P.get('km')<=30000?+P.get('km'):10000,picked:!!(P.get('a')||P.get('b'))};
 const GY=240,MAX=100,CX={a:91,b:269},s=32;
 // 車の絵と同じ向きの、お札の束
 const pr=(x,z)=>[s*(x*.814-z*.581),s*(x*.581+z*.814)*.168],A=2.3,B=.92,Q=[pr(-A,B),pr(A,B),pr(A,-B),pr(-A,-B)];
 const pt=(p,dx,y)=>`${(p[0]+dx).toFixed(1)},${(p[1]-y).toFixed(1)}`;
 const taba=(h,u)=>{let o='';const n=Math.ceil(h/u-.001);for(let i=0;i<n;i++){const y0=i*u,y1=Math.min(h,y0+u),d=Math.sin(i*12.9)*1.1;
   o+=`<path fill="#f1e8cf" d="M${pt(Q[0],d,y0)}L${pt(Q[1],d,y0)}L${pt(Q[1],d,y1)}L${pt(Q[0],d,y1)}z"/><path fill="#cdbb8b" d="M${pt(Q[1],d,y0)}L${pt(Q[2],d,y0)}L${pt(Q[2],d,y1)}L${pt(Q[1],d,y1)}z"/>`;
   const m=(k)=>[Q[0][0]+(Q[1][0]-Q[0][0])*k,Q[0][1]+(Q[1][1]-Q[0][1])*k];o+=`<path fill="${i%5==4?'#ff7a1a':'#fff'}" d="M${pt(m(.44),d,y0+u*.12)}L${pt(m(.56),d,y0+u*.12)}L${pt(m(.56),d,y1-u*.12)}L${pt(m(.44),d,y1-u*.12)}z"/><path stroke="#8d7a48" stroke-width=".7" fill="none" d="M${pt(Q[0],d,y0)}L${pt(Q[1],d,y0)}L${pt(Q[2],d,y0)}"/>`}
  const d=Math.sin((n-1)*12.9)*1.1;return o+`<path fill="#f8f2df" stroke="#8d7a48" stroke-width=".7" d="M${Q.map(p=>pt(p,d,h)).join('L')}z"/>`};
 const W=s*1200/195,H=W*640/1200;
 const paint=(ya,yb)=>{const top=Math.max(en(K[S.a],S.km),en(K[S.b],S.km)),px=MAX/top,u=px*1e4;const tl=Math.max(-11,Math.min(11,(ya-yb)*px*.25)),by=x=>(GY+12+tl*(180-x)/89).toFixed(1);
  $('#sao').innerHTML=`<path fill="#b8892b" d="M180 ${by(180)}L198 274H162z"/><path fill="#f7c948" stroke="#8d6a1f" stroke-width=".8" d="M6 ${by(6)}L354 ${by(354)}v7L6 ${+by(6)+7}z"/><circle cx="180" cy="${+by(180)+3.5}" r="6.5" fill="#fff6d8" stroke="#8d6a1f" stroke-width="1.5"/>`;
  for(const[k,y]of[['a',ya],['b',yb]]){const g=$('#t'+k),h=y*px,GY_=GY+(k=='a'?tl:-tl);$('.taba',g).setAttribute('transform',`translate(0 ${GY_.toFixed(1)})`);$('.taba',g).innerHTML=taba(h,u);const c=$('image',g);c.setAttribute('y',(GY_-h-H*495/640).toFixed(1));$('.gaku',g).setAttribute('y',(GY_-h-84).toFixed(1));$('.gaku tspan',g).textContent=man(y)}};
 let raf,old=[0,0];const mita=new Set();
 // 1年の額が入れかわる距離。2,000kmから3万kmの間にあるときだけ返す
 const gyaku=(a,b)=>{const x=(b.z-a.z)/(km1(a)-km1(b));return x>2e3&&x<3e4?x:0};
 const show=(first)=>{
  const a=K[S.a],b=K[S.b],ya=en(a,S.km),yb=en(b,S.km),d=Math.abs(ya-yb),hi=ya>yb?a:b,lo=ya>yb?b:a,nm=c=>a.n==b.n?`${c.n}の${c.s.includes('ガソリン')?'ガソリン車':'ディーゼル車'}`:c.n;
  for(const[k,c]of[['a',a],['b',b]]){$(`#t${k} image`).setAttribute('href',`img/kuruma/${c.g}.webp`);$(`#e${k} b`).textContent=c.n;$(`#e${k}`).classList.toggle('nagai',c.n.length>6);$(`#e${k} small`).textContent=c.s}
  $('#sa').classList.toggle('nagai',hi.n.length>6);$('#sa').innerHTML=S.a==S.b?'<span>同じ車です。</span><b>もう1台</b><span>えらんでください</span>':d<Math.max(1e3,3000*S.km/1e4)?`<span>この2台は、1年で</span><b>ほぼ同じ</b>`:`<span>${nm(hi)}が、1年で</span><b>約${Math.abs(man(ya)-man(yb)).toFixed(1)}<i>万円</i></b><span>高い</span>`;
  $$('.ninki button').forEach(x=>x.setAttribute('aria-pressed',x.dataset.kurabe==S.a+','+S.b));
  const zd=Math.abs(a.z-b.z),fa=ya-a.z,fb=yb-b.z,fd=Math.abs(fa-fb),m1=y=>(y/1e4).toFixed(1)+'万',m2=y=>(Math.round(y/100)*100).toLocaleString(),de=c=>c.f=='e'||c.f=='p',nd=de(a)&&de(b)&&a.f=='e'&&b.f=='e'?'電気代':de(a)||de(b)?'燃料と電気代':'燃料代';
  $('#wake').innerHTML=S.a==S.b?'<p>もう1台をえらぶと、内訳が出ます。</p>':`<p>${Math.max(zd,fd)<3e3?`税金も${nd}も、ほとんど同じです。`:fd>=zd?`いちばん効くのは<b>${nd}</b>。1年で約${m1(fd)}円違います。`:`いちばん効くのは<b>税金</b>。1年で約${m1(zd)}円違います。`}</p><table><thead><tr><th></th><th>${a.n}${a.n==b.n?`<small>${a.s}</small>`:''}</th><th>${b.n}${a.n==b.n?`<small>${b.s}</small>`:''}</th></tr></thead><tbody><tr><th>${nd}</th><td>約${m2(fa)}円</td><td>約${m2(fb)}円</td></tr><tr><th>税金</th><td>${a.z.toLocaleString()}円</td><td>${b.z.toLocaleString()}円</td></tr><tr class="nashi"><th>車の値段、保険、車検、タイヤ、駐車場など</th><td colspan="2">入っていません</td></tr></tbody></table>${S.a!=S.b&&a.s.includes('4WD')!=b.s.includes('4WD')?`<p class="denki">${a.s.includes('4WD')?a.n:b.n}は4WD、${a.s.includes('4WD')?b.n:a.n}は2WDの額です。同じ車でも、4WDは燃費の数字が下がりやすいです。</p>`:''}${de(a)||de(b)?`<p class="denki">電気は、家で1kWh ${N.e}円で充電した場合の額です。${a.f=='p'||b.f=='p'?'プラグインの車は、走る距離の半分を家の充電、半分をガソリンと置いています。':''}外の急速充電が多いと高くなります。家の充電器の工事代も、入っていません。</p>`:''}`;
  const km=$('#km'),X=gyaku(a,b),sh=$('#shirushi'),yo=c=>c.toLocaleString();km.value=S.km;km.style.setProperty('--p',(S.km-2e3)/28e3);$('#kmo').textContent=yo(S.km)+'km';km.setAttribute('aria-valuetext',yo(S.km)+'km、'+$('#sa').innerText.replace(/\n/g,''));
  sh.hidden=!X;if(X)sh.style.setProperty('--p',(X-2e3)/28e3);
  $('#gyaku').innerHTML=S.a==S.b?'':X?`<b>約${yo(Math.round(X/100)*100)}kmで逆転。</b>それより短いと、${nm(a.z<b.z?a:b)}が安い。`:'3万kmまで動かしても、順番は変わりません。';
  const muki=S.a+S.b+(ya>yb);if(X&&show.m&&show.m!=muki&&show.m.startsWith(S.a+S.b)&&!mita.has(S.a+S.b)){mita.add(S.a+S.b);st.parentNode.classList.add('miseru');setTimeout(()=>st.parentNode.classList.remove('miseru'),2200);ga('gyakuten',{n:S.a+','+S.b})}show.m=muki;
  const k=pickKiji(a,b);$('#kotae-kiji').innerHTML=row(k);const nx=$('#top').dataset;nx.next=S.picked?'くわしい記事を読む':'自分の車に変える';nx.href=S.picked?NOTE+k.id:'#erabu';nx.n=k.id;bar();
  cancelAnimationFrame(raf);const f=old,t0=performance.now(),T=still||first==='now'?0:750;old=[ya,yb];
  const go=t=>{const u=T?Math.min(1,(t-t0)/T):1,e=1-Math.pow(1-u,3);paint(f[0]+(ya-f[0])*e,f[1]+(yb-f[1])*e);if(u<1)raf=requestAnimationFrame(go);else st.classList.add('deta')};st.classList.remove('deta');go(t0);
 };
 // 選んだ2台に近い記事。2台とも出てくる記事を先に、なければ高いほうの車の代表の記事
 const DAIHYO={alto:'nff99c4490c84',miraes:'nff99c4490c84',hustler:'n3b5a619f363d',nbox:'n12c5392759fb',delicamini:'n2d9b884ec67e',jimny:'n3b5a619f363d',yaris:'na65eac05a8d9',ycross:'n7c9105c69bcf',vezel:'nd72629d53c45',kicks:'nd72629d53c45',cx30:'ne8e3277a0f97',cx5:'n3be1fcf87de2',nomad:'nd40a1665e188',cx60:'ne8e3277a0f97',cx80:'ne8e3277a0f97',pajero:'ncb8202944829',lc250:'n5ae70eec0fdb',lc250d:'ncb8202944829',gclass:'n5ae70eec0fdb',voxy:'n71ceec1e1309',alphard:'ne646c0c76177',delica:'n3ec4d92b4e90',hiace:'n5ae70eec0fdb',hiaceg:'n5ae70eec0fdb',spacia:'n12c5392759fb',tanto:'n12c5392759fb',racco:'ne89a44031133',roomy:'na65eac05a8d9',aqua:'ndb4fcfcd259c',prius:'nd72629d53c45',mini:'na65eac05a8d9',golf:'na65eac05a8d9',a3:'na65eac05a8d9',model3:'n93bb9e7db1e2',wrv:'n3be1fcf87de2',zrv:'n40f3eac97987',crv:'n3be1fcf87de2',xtrail:'n40f3eac97987',rav4:'n95bce5a6941e',forester:'n95bce5a6941e',outlander:'n93bb9e7db1e2',lbx:'n7c9105c69bcf',nx:'n3be1fcf87de2',modely:'n93bb9e7db1e2',sealion7:'n93bb9e7db1e2',x1:'ne8e3277a0f97',glc:'n726d4f8d94f6',sienta:'n71ceec1e1309',freed:'n71ceec1e1309',serena:'n71ceec1e1309',elgrand:'ne646c0c76177',vellfire:'ne646c0c76177'};
 const FUTARI={'alphard,nbox':'n12c5392759fb','lc250,pajero':'ncb8202944829','delica,lc250':'n3ec4d92b4e90','delica,lc250d':'n3ec4d92b4e90','lc250,nomad':'nd40a1665e188','lc250d,nomad':'nd40a1665e188','alto,nbox':'nff99c4490c84','miraes,nbox':'nff99c4490c84','nbox,yaris':'na65eac05a8d9','cx5,rav4':'n95bce5a6941e','cx5,forester':'n95bce5a6941e','xtrail,zrv':'n40f3eac97987','serena,voxy':'n71ceec1e1309','racco,spacia':'n8b5298439d05','nbox,racco':'n8b5298439d05'};
 function pickKiji(a,b){const f=id=>KIJI.find(k=>k.id==id),m=FUTARI[[a.id,b.id].sort().join()];return f(m)||f(DAIHYO[en(a,1e4)>en(b,1e4)?a.id:b.id])||KIJI[0]}
 const url=()=>{const u=`?a=${S.a}&b=${S.b}${S.km!=1e4?'&km='+S.km:''}`;try{history.replaceState(0,'',u+location.hash)}catch(e){}return u};
 // 車をえらぶ画面
 const dl=$('#erabu'),lst=$('.kurumatachi',dl);let who='b';
 const KUMI={kei:'軽',com:'コンパクト、セダン',suv:'SUV',big:'大きいSUV',van:'ミニバン、バン'};
 const MEKA={denki:'電気で走る車',toyota:'トヨタ',lexus:'レクサス',nissan:'日産',honda:'ホンダ',suzuki:'スズキ',daihatsu:'ダイハツ',mazda:'マツダ',mitsubishi:'三菱',subaru:'スバル',tesla:'テスラ',byd:'BYD',benz:'ベンツ',bmw:'BMW',audi:'アウディ',vw:'VW',mini:'ミニ'};
 let meka='';const mk=$('.meka',dl);mk.innerHTML='<button type="button" data-m="">すべて</button>'+Object.entries(MEKA).map(([k,n])=>`<button type="button" data-m="${k}">${n}</button>`).join('');
 const narabu=()=>{$$('button',mk).forEach(x=>x.setAttribute('aria-pressed',x.dataset.m==meka));const V=KURUMA.filter(c=>!meka||c.m==meka||meka=='denki'&&(c.f=='e'||c.f=='p'));
  lst.innerHTML=Object.entries(KUMI).map(([t,n])=>{const L=V.filter(c=>c.t==t);return L.length?`<h3 id="g-${t}">${n}</h3><div class="g">`+L.map(c=>`<button type="button" data-id="${c.id}" ${S[who]==c.id?'aria-current="true"':''}><img src="img/kuruma/${c.g}.webp" loading="lazy" width="150" height="80" alt=""><b>${c.n}</b><small>${c.s}</small></button>`).join('')+'</div>':''}).join('');lst.scrollTop=0;$$('[data-j]',dl).forEach(x=>x.disabled=!V.some(c=>c.t==x.dataset.j))};
 const open=w=>{who=w;meka='';$('h2',dl).textContent=w=='a'?'左の車をえらぶ':'右の車をえらぶ';narabu();mk.scrollLeft=0;dl.showModal();lst.scrollTop=0;ga('erabu_hiraku',{gawa:w})};
 mk.onclick=e=>{const b=e.target.closest('[data-m]');if(b){meka=b.dataset.m;narabu();ga('meka',{n:meka})}};
 $('#ea').onclick=()=>open('a');$('#eb').onclick=()=>open('b');$('#jibun').onclick=()=>open('a');
 $('.toji',dl).onclick=()=>dl.close();dl.onclick=e=>{if(e.target==dl)dl.close();const j=e.target.closest('[data-j]');if(j)$('#g-'+j.dataset.j).scrollIntoView({behavior:still?'auto':'smooth'});const b=e.target.closest('[data-id]');if(!b)return;S[who]=b.dataset.id;S.picked=true;dl.close();url();show();ga('erabu',{kuruma:S[who],aite:S[who=='a'?'b':'a']});$('#top').scrollIntoView({behavior:still?'auto':'smooth'})};
 let demo;$('#km').oninput=e=>{cancelAnimationFrame(demo);S.km=+e.target.value;show('now')};$('#km').onchange=()=>{url();ga('kyori',{km:S.km})};
 $('#okuru').onclick=async()=>{const u=location.origin+location.pathname+url();ga('okuru',{});try{if(navigator.share)await navigator.share({title:'くらべる屋',text:`${K[S.a].n}と${K[S.b].n}、1年でいくら違う？`,url:u});else{await navigator.clipboard.writeText(u);$('#okuru').textContent='リンクをコピーしました'}}catch(e){}};
 addEventListener('kuraberu',e=>{Object.assign(S,e.detail);S.picked=true;url();show();$('#top').scrollIntoView({behavior:still?'auto':'smooth'})});
 $$('[data-kurabe]').forEach(x=>x.onclick=e=>{e.preventDefault();const[a,b]=x.dataset.kurabe.split(',');dispatchEvent(new CustomEvent('kuraberu',{detail:{a,b}}));ga('osusume',{n:x.dataset.kurabe})});

 /* 画面の下のボタン。いま見ている場所の「次」を1つだけ出す */
 var bar=()=>{const el=$('#tsugi');if(!el)return;const y=innerHeight*.55,sec=$$('main>[data-next],footer[data-next],main>[data-nashi]').filter(x=>x.getBoundingClientRect().top<y).pop()||$('#top'),d=sec.dataset;el.hidden=!d.next||sec.id=='top'&&$('#jibun').getBoundingClientRect().bottom>70;if(d.next){const a=$('a',el);a.textContent=d.next;a.href=d.href;a.dataset.ga='tsugi';a.dataset.n=sec.id}};
 addEventListener('scroll',()=>{clearTimeout(bar.t);bar.t=setTimeout(bar,60)},{passive:true});
 $('#tsugi a').addEventListener('click',e=>{if(e.currentTarget.getAttribute('href')=='#erabu'){e.preventDefault();open('a')}});
 $$('a[href="#erabu"]:not(#tsugi a)').forEach(x=>x.onclick=e=>{e.preventDefault();open('a')});
 if(still||S.picked)show();else{S.km=3000;show('now');const t0=performance.now()+900,go=t=>{const u=Math.max(0,Math.min(1,(t-t0)/2600)),k=Math.round((3e3+7e3*(1-Math.pow(1-u,2)))/250)*250;if(k!=S.km&&u<1){S.km=k;show('now')}if(u<1)demo=requestAnimationFrame(go);else{S.km=1e4;show('now')}};demo=requestAnimationFrame(go);$$('.top button').forEach(x=>x.addEventListener('click',()=>{if(S.km<1e4&&!S.picked){S.km=1e4}cancelAnimationFrame(demo)},{capture:true}))}
}

/* 困りごとに合う広告を1つだけ出す。リンクは元のまま template から写す */
const ko=$('#komari');
if(ko){const set=k=>{$$('[data-k]',ko).forEach(b=>b.setAttribute('aria-pressed',b.dataset.k==k));$('.deru',ko).replaceChildren($('#ad-'+k).content.cloneNode(true))};ko.onclick=e=>{const b=e.target.closest('[data-k]');if(b){set(b.dataset.k);ga('komari',{n:b.dataset.k})}};set('hoken')}

/* 残クレ：月々から総額へ */
const h=$('#hero');
if(h){const b=$('#oshi');let t;const set=s=>{clearTimeout(t);h.dataset.s=s;b.textContent=s=='go'?'月々に戻す':'で、総額は？'};
 b.onclick=()=>{set(h.dataset.s=='go'?'mae':'go');ga('sougaku',{})};
 if(!still&&'IntersectionObserver'in window){set('mae');new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){o.disconnect();t=setTimeout(()=>set('go'),2600)}},{threshold:.5}).observe(h)}}

/* 押された所を数える。名前だけを送り、個人の情報は送らない */
addEventListener('click',e=>{const a=e.target.closest('a');if(!a)return;const u=a.href;
 if(/a8\.net|amazon\.co\.jp|a\.r10\.to/.test(u))ga('ad_click',{n:a.textContent.slice(0,30)});
 else if(u.includes('room.rakuten'))ga('room_click',{n:a.dataset.n||'room'});
 else if(u.includes('instagram.com'))ga('follow_click',{n:a.dataset.n||'footer'});
 else if(u.includes('note.com'))ga('kiji_click',{n:a.dataset.n||u.split('/').pop()})},true);
}

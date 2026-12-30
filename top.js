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
 const en=(c,km)=>Math.round(km/(c.w*N.wari)*N[c.f]+c.z),man=y=>(y/1e4).toFixed(1);
 const S={a:K[P.get('a')]?P.get('a'):'nbox',b:K[P.get('b')]?P.get('b'):'alphard',km:[5000,10000,15000,20000].includes(+P.get('km'))?+P.get('km'):10000,picked:!!(P.get('a')||P.get('b'))};
 const GY=262,MAX=118,CX={a:91,b:269},s=32;
 // 車の絵と同じ向きの、お札の束
 const pr=(x,z)=>[s*(x*.814-z*.581),s*(x*.581+z*.814)*.168],A=2.3,B=.92,Q=[pr(-A,B),pr(A,B),pr(A,-B),pr(-A,-B)];
 const pt=(p,dx,y)=>`${(p[0]+dx).toFixed(1)},${(p[1]-y).toFixed(1)}`;
 const taba=(h,u)=>{let o='';const n=Math.ceil(h/u-.001);for(let i=0;i<n;i++){const y0=i*u,y1=Math.min(h,y0+u),d=Math.sin(i*12.9)*1.1;
   o+=`<path fill="#f1e8cf" d="M${pt(Q[0],d,y0)}L${pt(Q[1],d,y0)}L${pt(Q[1],d,y1)}L${pt(Q[0],d,y1)}z"/><path fill="#cdbb8b" d="M${pt(Q[1],d,y0)}L${pt(Q[2],d,y0)}L${pt(Q[2],d,y1)}L${pt(Q[1],d,y1)}z"/>`;
   const m=(k)=>[Q[0][0]+(Q[1][0]-Q[0][0])*k,Q[0][1]+(Q[1][1]-Q[0][1])*k];o+=`<path fill="${i%5==4?'#ff7a1a':'#fff'}" d="M${pt(m(.44),d,y0+u*.12)}L${pt(m(.56),d,y0+u*.12)}L${pt(m(.56),d,y1-u*.12)}L${pt(m(.44),d,y1-u*.12)}z"/><path stroke="#8d7a48" stroke-width=".7" fill="none" d="M${pt(Q[0],d,y0)}L${pt(Q[1],d,y0)}L${pt(Q[2],d,y0)}"/>`}
  const d=Math.sin((n-1)*12.9)*1.1;return o+`<path fill="#f8f2df" stroke="#8d7a48" stroke-width=".7" d="M${Q.map(p=>pt(p,d,h)).join('L')}z"/>`};
 const W=s*1200/195,H=W*640/1200;
 const paint=(ya,yb)=>{const top=Math.max(en(K[S.a],S.km),en(K[S.b],S.km)),px=MAX/top,u=px*1e4;for(const[k,y]of[['a',ya],['b',yb]]){const g=$('#t'+k),h=y*px;$('.taba',g).innerHTML=taba(h,u);const c=$('image',g);c.setAttribute('y',(GY-h-H*495/640).toFixed(1));$('.gaku',g).setAttribute('y',(GY-h-84).toFixed(1));$('.gaku tspan',g).textContent=man(y)}};
 let raf,old=[0,0];
 const show=(first)=>{
  const a=K[S.a],b=K[S.b],ya=en(a,S.km),yb=en(b,S.km),d=Math.abs(ya-yb),hi=ya>yb?a:b,lo=ya>yb?b:a,nm=c=>a.n==b.n?`${c.n}の${c.s.includes('ガソリン')?'ガソリン車':'ディーゼル車'}`:c.n;
  for(const[k,c]of[['a',a],['b',b]]){$(`#t${k} image`).setAttribute('href',`img/kuruma/${c.g}.webp`);$(`#e${k} b`).textContent=c.n;$(`#e${k} small`).textContent=c.s}
  $('#sa').innerHTML=S.a==S.b?'<span>同じ車です。</span><b>もう1台</b><span>えらんでください</span>':d<3000*S.km/1e4?`<span>この2台は、1年で</span><b>ほぼ同じ</b>`:`<span>${nm(hi)}が、1年で</span><b>約${man(d)}<i>万円</i></b><span>高い</span>`;
  $$('#km input').forEach(i=>i.checked=+i.value==S.km);$('#kmt').textContent=S.km/1e4+'万';
  const k=pickKiji(a,b);$('#kotae-kiji').innerHTML=row(k);const nx=$('#top').dataset;nx.next=S.picked?'くわしい記事を読む':'自分の車をえらぶ';nx.href=S.picked?NOTE+k.id:'#erabu';nx.n=k.id;bar();
  cancelAnimationFrame(raf);const f=old,t0=performance.now(),T=still||first==='now'?0:750;old=[ya,yb];
  const go=t=>{const u=T?Math.min(1,(t-t0)/T):1,e=1-Math.pow(1-u,3);paint(f[0]+(ya-f[0])*e,f[1]+(yb-f[1])*e);if(u<1)raf=requestAnimationFrame(go);else st.classList.add('deta')};st.classList.remove('deta');go(t0);
 };
 // 選んだ2台に近い記事。2台とも出てくる記事を先に、なければ高いほうの車の代表の記事
 const DAIHYO={alto:'nff99c4490c84',miraes:'nff99c4490c84',hustler:'n3b5a619f363d',nbox:'n12c5392759fb',delicamini:'n2d9b884ec67e',jimny:'n3b5a619f363d',yaris:'na65eac05a8d9',ycross:'n7c9105c69bcf',vezel:'nd72629d53c45',kicks:'nd72629d53c45',cx30:'ne8e3277a0f97',cx5:'n3be1fcf87de2',nomad:'nd40a1665e188',cx60:'ne8e3277a0f97',cx80:'ne8e3277a0f97',pajero:'ncb8202944829',lc250:'n5ae70eec0fdb',lc250d:'ncb8202944829',gclass:'n5ae70eec0fdb',voxy:'n71ceec1e1309',alphard:'ne646c0c76177',delica:'n3ec4d92b4e90',hiace:'n5ae70eec0fdb',hiaceg:'n5ae70eec0fdb'};
 const FUTARI={'alphard,nbox':'n12c5392759fb','lc250,pajero':'ncb8202944829','delica,lc250':'n3ec4d92b4e90','delica,lc250d':'n3ec4d92b4e90','lc250,nomad':'nd40a1665e188','lc250d,nomad':'nd40a1665e188','alto,nbox':'nff99c4490c84','miraes,nbox':'nff99c4490c84','nbox,yaris':'na65eac05a8d9'};
 function pickKiji(a,b){const f=id=>KIJI.find(k=>k.id==id),m=FUTARI[[a.id,b.id].sort().join()];return f(m)||f(DAIHYO[en(a,1e4)>en(b,1e4)?a.id:b.id])||KIJI[0]}
 const url=()=>{const u=`?a=${S.a}&b=${S.b}${S.km!=1e4?'&km='+S.km:''}`;try{history.replaceState(0,'',u+location.hash)}catch(e){}return u};
 // 車をえらぶ画面
 const dl=$('#erabu'),lst=$('.kurumatachi',dl);let who='b';
 const KUMI={kei:'軽',suv:'コンパクト、SUV',big:'大きいSUV',van:'ミニバン、バン'};
 const open=w=>{who=w;$('h2',dl).textContent=w=='a'?'左の車をえらぶ':'右の車をえらぶ';lst.innerHTML=Object.entries(KUMI).map(([t,n])=>`<h3 id="g-${t}">${n}</h3><div class="g">`+KURUMA.filter(c=>c.t==t).map(c=>`<button type="button" data-id="${c.id}" ${S[w]==c.id?'aria-current="true"':''}><img src="img/kuruma/${c.g}.webp" loading="lazy" width="150" height="80" alt=""><b>${c.n}</b><small>${c.s}</small></button>`).join('')+'</div>').join('');dl.showModal();lst.scrollTop=0;ga('erabu_hiraku',{gawa:w})};
 $('#ea').onclick=()=>open('a');$('#eb').onclick=()=>open('b');$('#jibun').onclick=()=>open('a');
 $('.toji',dl).onclick=()=>dl.close();dl.onclick=e=>{if(e.target==dl)dl.close();const j=e.target.closest('[data-j]');if(j)$('#g-'+j.dataset.j).scrollIntoView({behavior:still?'auto':'smooth'});const b=e.target.closest('[data-id]');if(!b)return;S[who]=b.dataset.id;S.picked=true;dl.close();url();show();ga('erabu',{kuruma:S[who],aite:S[who=='a'?'b':'a']});$('#top').scrollIntoView({behavior:still?'auto':'smooth'})};
 $('#km').onchange=e=>{S.km=+e.target.value;url();show();ga('kyori',{km:S.km})};
 $('#okuru').onclick=async()=>{const u=location.origin+location.pathname+url();ga('okuru',{});try{if(navigator.share)await navigator.share({title:'くらべる屋',text:`${K[S.a].n}と${K[S.b].n}、1年でいくら違う？`,url:u});else{await navigator.clipboard.writeText(u);$('#okuru').textContent='リンクをコピーしました'}}catch(e){}};
 addEventListener('kuraberu',e=>{Object.assign(S,e.detail);S.picked=true;url();show();$('#top').scrollIntoView({behavior:still?'auto':'smooth'})});
 $$('[data-kurabe]').forEach(x=>x.onclick=e=>{e.preventDefault();const[a,b]=x.dataset.kurabe.split(',');dispatchEvent(new CustomEvent('kuraberu',{detail:{a,b}}));ga('osusume',{n:x.dataset.kurabe})});

 /* 画面の下のボタン。いま見ている場所の「次」を1つだけ出す */
 var bar=()=>{const el=$('#tsugi');if(!el)return;const y=innerHeight*.55,sec=$$('main>[data-next],footer[data-next],main>[data-nashi]').filter(x=>x.getBoundingClientRect().top<y).pop()||$('#top'),d=sec.dataset;el.hidden=!d.next;if(d.next){const a=$('a',el);a.textContent=d.next;a.href=d.href;a.dataset.ga='tsugi';a.dataset.n=sec.id}};
 addEventListener('scroll',()=>{clearTimeout(bar.t);bar.t=setTimeout(bar,60)},{passive:true});
 $('#tsugi a').addEventListener('click',e=>{if(e.currentTarget.getAttribute('href')=='#erabu'){e.preventDefault();open('a')}});
 $$('a[href="#erabu"]:not(#tsugi a)').forEach(x=>x.onclick=e=>{e.preventDefault();open('a')});
 show();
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

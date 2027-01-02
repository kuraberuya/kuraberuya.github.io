// あと5年乗るか、いま買い替えるか。金額は万円。動画「うちの車、あと何年？」と同じ置き方
// 売る額の平均 av：買取店の査定の平均（2026年12月、2026年から年式を引いた年数。3年から）。15年目から先は仮の額
// hi：高く売れる例が平均の何倍か（8年から）。wakai：3〜7年の倍率、仮の数字で、同じ買取店の過去6か月の最高額より下に収めた。yasui：2019年10月より後の登録（3〜6年）で自動車税が安い分。t：いまの車の毎年の税（13年まで、14年から）、w：車検の重量税（13年未満、13年から）
const CAR={
 kei:{n:'軽自動車',g:'nbox',wakai:[1.3,1.5,1.58,1.58,1.75],av:[79,64.6,60.9,50.5,42,35.6,22.8,16.1,13.2,9.5,7,5.7,5,4,3,2],hi:65.2/35.6,hi5:11/7,t:[1.08,1.29],sk:{3:5.692,5:6.655,7:6.7253,9:7.497,11:7.85,13:8.1935},hoken:4.9886,ten:1.21,tire:3.68,nen:21.6},
 com:{n:'小さい普通車',g:'sienta',wakai:[1.3,1.45,1.5,1.45,1.6],yasui:.4,av:[177.9,139.9,98.1,97,86.3,68.6,50.6,38,35.8,14.4,11.5,10.8,10,8,6,5],hi:110/63.5,hi5:2,t:[3.45,3.96],w:[2.46,3.42],hoken:5.3846,ten:1.694,tire:6.28,nen:17},
 van:{n:'ミニバン、SUV',g:'voxy',wakai:[1.2,1.15,1.2,1.35,1.4],yasui:.35,av:[240.7,234.1,188.5,152.1,138.1,105.7,88.4,63.5,48.9,42.8,24,22.9,20,17,14,12],hi:110/63.5,hi5:2,t:[3.95,4.54],w:[3.28,4.56],hoken:7.2753,ten:1.694,tire:7.98,nen:13.6}
};
// 次の車（新車）。p 支払総額（諸費用は仮に軽8万円、ほか10万円）、u 5年後に売る額（平均、高く売れる例）、tz 1年の自動車税、f 最初の重量税と自賠責、s 3年目の車検
const TSUGI={
 kei:{n:'軽の新車',g:'nbox',p:184.88,u:[60.9,96.1],tz:1.08,f:0,s:5.692+.112,hoken:4.9886,ten:1.21,tire:3.68,nen:21.6},
 com:{n:'小さい3列のハイブリッド',g:'sienta',p:297.43,u:[98.1,213.6],tz:3.05,f:2.518,s:5.182+1.856+1.5,hoken:5.3846,ten:1.694,tire:6.28,nen:27.6},
 van:{n:'ミニバンのハイブリッド',g:'voxy',p:380.04,u:[188.5,298.3],tz:3.6,f:3.268,s:5.182+1.856+2,hoken:7.2753,ten:1.694,tire:7.98,nen:23.6}
};
const av=(k,a)=>CAR[k].av[Math.min(a,18)-3];
const bai=(k,a)=>CAR[k].wakai[a-3]??CAR[k].hi;
function keisan(o){ // o: kind age km uru next soon price ato5 tsugi5 nen gas
  const c=CAR[o.kind],t=TSUGI[o.next],gas=f=>o.km*5/(f*.85)*o.gas/1e4,kai=Math.floor((o.km*5-1)/40000);
  let a=o.age%2?o.age:o.age+1;if(!o.soon&&a==o.age)a+=2;
  let sk=0;for(let i=0;i<(o.soon?3:2);i++,a+=2)sk+=c.sk?c.sk[Math.min(Math.max(a,3),13)]+.112:5.182+1.856+c.w[a>=13?1:0];
  let zei=0;for(let i=1;i<=5;i++)zei+=c.t[o.age+i>13?1:0]-(o.age<=6?c.yasui||0:0);
  const u=o.uru??av(o.kind,o.age),u5=o.ato5??Math.min(u,av(o.kind,o.age+5)*u/av(o.kind,o.age));
  const k=(o.price??t.p)/t.p,s5=o.tsugi5??t.u[0]*k,s5h=o.tsugi5??t.u[1]*k;
  const A={kau:0,uru:0,gas:gas(o.nen??c.nen),zei,hoken:(c.hoken+1)*5,sk,ten:c.ten*2,tire:c.tire*kai};
  const B={kau:t.p*k,uru:-u,gas:gas(t.nen),zei:t.tz*5,hoken:(t.hoken+1)*5,sk:t.s+t.f,ten:t.ten*3,tire:t.tire*kai};
  const sum=x=>Object.values(x).reduce((p,q)=>p+q,0),na=sum(A),nb=sum(B);
  // 平均で売れた時と、高く売れた時。額を入れてもらった所は、その額のまま動かさない
  const uh=o.uru!=null?u:u*bai(o.kind,o.age),u5h=o.uru!=null||o.ato5!=null?u5:Math.min(u5*(c.yasui&&o.age<=4?c.hi:c.hi5),u5+uh-u); // 5年後の上乗せは、いまの上乗せより大きくしない
  const r={A:{...A,ato:-u5},B:{...B,ato:-s5},noru:na-u5,kae:nb-s5,noruH:na-u5h,kaeH:nb+u-uh-s5h,u,u5,s5,p:t.p*k};
  r.hi=r.kae-r.noru;r.lo=Math.min(r.hi,r.kaeH-r.noruH);return r;
}
if(typeof module!='undefined')module.exports={keisan,CAR,TSUGI};

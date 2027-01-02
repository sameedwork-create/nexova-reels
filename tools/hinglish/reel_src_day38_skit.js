// Day 38 VECTOR skit (Hinglish): "Ramadan ke ads kab shuru karein?" (plan early, check the 2027 start date first).
// Shop-owner host (curly bun, teal top, saffron apron, hoop earrings) on the LEFT, props on the RIGHT (x 430 to 888),
// diagonal band transitions, Lilita One + Manrope, saffron / teal / cream / terracotta palette ("chai" look).
// Placeholders __WORDS__, __ENV__, __CUTS__ are filled by build_day38.py.
const INK='#2b1a10',SAFF='#ffb627',SAFFD='#e08e00',TEAL='#19b5a5',TEALD='#0e7f74',CREAM='#fff3dc',TERRA='#e2572b',TERRAD='#b63d18',SKY='#8fd8f0',SKYD='#3fa9d1',PEACH='#ffd6bf',GREY='#d8cbb8',GREEN='#34c26b',GREEND='#1b8d4b',RED='#e5383b',SKIN='#c98e6a',HAIR='#21140f',SLATE='#5b6575';
const DF='Lilita One',BF='Manrope';
const WORDS=__WORDS__;
const ENV=__ENV__;
const [C1,C2,C3,C4,C5,C6,C7,C8,END]=__CUTS__;
const cvs=document.createElement('canvas').getContext('2d');
const FW=f=>f===DF?'400':'800';
function fit(txt,maxW,maxS,fam=DF){cvs.font=FW(fam)+' 100px "'+fam+'"';return Math.min(maxS,Math.floor(100*maxW/cvs.measureText(txt).width));}
function Wt(w,n=0){let c=0;for(const x of WORDS){if(x[0]===w){if(c===n)return x[1];c++;}}throw new Error('no word '+w+' '+n);}
const E=t=>ENV[Math.max(0,Math.min(ENV.length-1,Math.round(t*30)))];
const sm=x=>x*x*(3-2*x);
function trap(t,a,b,c,d){if(t<=a||t>=d)return 0;if(t<b)return sm((t-a)/(b-a));if(t<=c)return 1;return 1-sm((t-c)/(d-c));}
function T(par,str,o){const w=o.w||760,fam=o.fam||DF;const sz=o.size||fit(str,w,o.max||140,fam);
  const n=mk(par,'abs',{left:(o.x-w/2)+'px',top:o.y+'px',width:w+'px',textAlign:o.al||'center',fontFamily:fam,fontWeight:FW(fam),fontSize:sz+'px',lineHeight:String(o.lh||1.06),color:o.c||INK,whiteSpace:'nowrap',textShadow:o.sh?`${o.sh}px ${o.sh}px 0 ${o.shc||INK}`:'none'},str);n._sz=sz;return n;}
function box(par,x,y,w,h,bg,o={}){return mk(par,'abs',{left:x+'px',top:y+'px',width:w+'px',height:h+'px',background:bg,border:(o.b||7)+'px solid '+INK,borderRadius:(o.r==null?22:o.r)+'px',boxShadow:`${o.sh==null?9:o.sh}px ${o.sh==null?9:o.sh}px 0 ${INK}`});}
function icon(par,x,y,w,h,draw,o={}){const L=svgLayer(par,{left:x+'px',top:y+'px',width:w+'px',height:h+'px'},100,100);L.svg.setAttribute('viewBox','0 0 100 100');L.svg.setAttribute('width','100%');L.svg.setAttribute('height','100%');draw(L.svg);L.svg.style.overflow='visible';
  L.node.style.filter=o.flat?'none':`drop-shadow(${o.sh||7}px ${o.sh||7}px 0 ${INK})`;return L.node;}
const sk=(w=6)=>({stroke:INK,'stroke-width':w,'stroke-linejoin':'round','stroke-linecap':'round'});
function slam(n,t,s0=1.35){init(n,{o:0,s:s0});to(n,t,.1,{o:1,s:1},'expo');return n;}
function pop(n,t,s0=.55){init(n,{o:0,s:s0});to(n,t,.1,{o:1},'out');to(n,t,.4,{s:1},'spring');return n;}
function rise(n,t,dy=40){init(n,{o:0,y:dy});to(n,t,.12,{o:1},'out');to(n,t,.4,{y:0},'expo');return n;}
function bob(n,amp,per,ph=0){CBS.push(t=>{n.style.translate='0px '+(Math.sin((t/per+ph)*6.2832)*amp).toFixed(2)+'px';});}
function sway(n,deg,per,ph=0){CBS.push(t=>{n.style.rotate=(Math.sin((t/per+ph)*6.2832)*deg).toFixed(2)+'deg';});}
function pill(par,txt,x,y,w,h,bg,fg,fs,fam){fam=fam||BF;return mk(par,'abs',{left:x+'px',top:y+'px',width:w+'px',height:h+'px',background:bg,border:'6px solid '+INK,borderRadius:(h/2)+'px',boxShadow:'7px 7px 0 '+INK,color:fg,fontFamily:fam,fontWeight:FW(fam),fontSize:(fs||fit(txt,w-40,40,fam))+'px',display:'flex',alignItems:'center',justifyContent:'center',whiteSpace:'nowrap'},txt);}
// ---- icon drawers (100 x 100)
const dGift=s=>{svgEl(s,'rect',{x:12,y:44,width:76,height:50,rx:4,fill:TERRA,...sk(7)});svgEl(s,'rect',{x:6,y:28,width:88,height:20,rx:4,fill:TERRAD,...sk(7)});svgEl(s,'rect',{x:43,y:28,width:14,height:66,fill:SAFF,...sk(6)});svgEl(s,'path',{d:'M50 28 Q30 2 22 16 Q20 28 50 28 Z M50 28 Q70 2 78 16 Q80 28 50 28 Z',fill:SAFF,...sk(6)});};
const dCamera=s=>{svgEl(s,'rect',{x:6,y:28,width:88,height:58,rx:10,fill:SLATE,...sk(7)});svgEl(s,'path',{d:'M32 28 L38 14 L62 14 L68 28',fill:SLATE,...sk(7)});svgEl(s,'circle',{cx:50,cy:57,r:22,fill:SKY,...sk(7)});svgEl(s,'circle',{cx:50,cy:57,r:9,fill:INK});svgEl(s,'rect',{x:76,y:36,width:12,height:9,rx:3,fill:SAFF,...sk(3)});};
const dMag=s=>{svgEl(s,'circle',{cx:40,cy:40,r:28,fill:'rgba(143,216,240,.55)',...sk(8)});svgEl(s,'path',{d:'M61 61 L92 92',fill:'none',...sk(13)});svgEl(s,'path',{d:'M28 30 Q34 22 44 22',fill:'none',stroke:CREAM,'stroke-width':6,'stroke-linecap':'round'});};
const dTick=s=>{svgEl(s,'path',{d:'M18 52 L42 76 L84 26',fill:'none',stroke:CREAM,'stroke-width':14,'stroke-linecap':'round','stroke-linejoin':'round'});};
const dCross=s=>{svgEl(s,'path',{d:'M16 16 L84 84 M84 16 L16 84',fill:'none',stroke:RED,'stroke-width':16,'stroke-linecap':'round'});};
const dFlag=s=>{svgEl(s,'path',{d:'M24 8 L24 96',fill:'none',...sk(9)});svgEl(s,'path',{d:'M26 12 Q56 0 88 14 L88 52 Q56 38 26 50 Z',fill:TERRA,...sk(7)});};
const dCoin=s=>{svgEl(s,'circle',{cx:50,cy:50,r:40,fill:SAFF,...sk(7)});svgEl(s,'circle',{cx:50,cy:50,r:25,fill:'none',stroke:SAFFD,'stroke-width':6});svgEl(s,'path',{d:'M26 34 Q32 24 46 22',fill:'none',stroke:CREAM,'stroke-width':6,'stroke-linecap':'round'});};
const dStar=s=>{svgEl(s,'path',{d:'M50 6 L62 36 L94 38 L69 58 L78 90 L50 72 L22 90 L31 58 L6 38 L38 36 Z',fill:SAFF,...sk(6)});};
const dCres=s=>{svgEl(s,'path',{d:'M66 8 A42 42 0 1 0 66 92 A34 34 0 1 1 66 8 Z',fill:SAFF,...sk(6)});};
const dBag=s=>{svgEl(s,'path',{d:'M34 34 Q34 8 50 8 Q66 8 66 34',fill:'none',...sk(7)});svgEl(s,'path',{d:'M18 32 L82 32 L90 94 L10 94 Z',fill:SAFF,...sk(7)});svgEl(s,'circle',{cx:36,cy:48,r:5,fill:INK});svgEl(s,'circle',{cx:64,cy:48,r:5,fill:INK});};
const dArrowUp=s=>{svgEl(s,'path',{d:'M50 92 L50 16 M22 44 L50 14 L78 44',fill:'none',...sk(12)});};
// ---- scenes
function scene(tin,tout,bg,first){
  const g=mk(S,'abs',{left:'0px',top:'0px',width:'1080px',height:'1920px'});
  mk(g,'abs',{left:'0px',top:'0px',width:'1080px',height:'1920px',background:bg});
  if(first){to(g,tout,.001,{o:0},'lin');return g;}
  cut(g,tin,tout);return g;}
function dots(g,col){mk(g,'abs',{left:'0px',top:'0px',width:'1080px',height:'1920px',backgroundImage:`radial-gradient(${col} 5px, transparent 6px)`,backgroundSize:'58px 58px',backgroundPosition:'14px 14px'});}
function title(g,lines,cols,y0,o={}){const w=o.w||770;const sz=Math.min(o.max||112,...lines.map(s=>fit(s,w,o.max||112)));
  return lines.map((s,i)=>T(g,s,{x:504,y:y0+Math.round(i*sz*1.04),w:w+60,size:sz,c:cols[i],sh:o.sh||6,shc:cols[i]===INK?(o.ink_sh||CREAM):(o.shc||INK)}));}
// ---- February 2027 wall calendar, Monday first (1 Feb 2027 is a Monday, so the month is exactly four rows)
function cal(par,x,y,w,h){
  const c=box(par,x,y,w,h,CREAM,{r:18,b:7,sh:10});const iw=w-14,ih=h-14;
  [70,iw-70].forEach(px=>mk(c,'abs',{left:(px-8)+'px',top:'-22px',width:'16px',height:'40px',background:GREY,border:'5px solid '+INK,borderRadius:'8px',zIndex:'2'}));
  mk(c,'abs',{left:'0px',top:'0px',width:iw+'px',height:'62px',background:TERRA,borderRadius:'11px 11px 0 0',borderBottom:'6px solid '+INK,display:'flex',alignItems:'center',justifyContent:'center',fontFamily:DF,fontSize:'36px',color:CREAM,letterSpacing:'.05em',whiteSpace:'nowrap'},'FEBRUARY 2027');
  const cw=(iw-24)/7,dy0=70,dh=30,ry0=dy0+dh+4,rh=(ih-ry0-14)/4;
  ['M','T','W','T','F','S','S'].forEach((d,i)=>mk(c,'abs',{left:(12+i*cw)+'px',top:dy0+'px',width:cw+'px',height:dh+'px',textAlign:'center',fontFamily:BF,fontWeight:'800',fontSize:'20px',color:TERRAD},d));
  const cells={};
  for(let k=1;k<=28;k++){const r=Math.floor((k-1)/7),cc=(k-1)%7;
    cells[k]=mk(c,'abs',{left:(12+cc*cw)+'px',top:(ry0+r*rh)+'px',width:cw+'px',height:rh+'px',display:'flex',alignItems:'center',justifyContent:'center',fontFamily:BF,fontWeight:'800',fontSize:'26px',color:INK},String(k));}
  c._cells=cells;c._cw=cw;c._rh=rh;c._ry0=ry0;c._iw=iw;c._ih=ih;return c;}
// ---- five week blocks (W1..W5), act = active indexes
function miniBar(g,x,y,act,t0,bw){bw=bw||82;const gap=6;
  const cols=[SKY,SKY,SAFF,GREEN,CREAM];
  return cols.map((col,i)=>{const b=mk(g,'abs',{left:(x+i*(bw+gap))+'px',top:y+'px',width:bw+'px',height:'58px',background:col,border:'6px solid '+INK,borderRadius:'12px',boxShadow:'5px 5px 0 '+INK,display:'flex',alignItems:'center',justifyContent:'center',fontFamily:DF,fontSize:'26px',color:INK},i===4?'':'W'+(i+1));
    if(i===4)icon(b,(bw-12-36)/2,0,36,42,dFlag,{flat:true});
    const on=act.includes(i);pop(b,t0+i*.05,.6);if(!on)init(b,{o:0});
    if(!on){to(b,t0+i*.05,.1,{o:.38},'out');}else{init(b,{y:-10});to(b,t0+i*.05,.3,{y:-10},'lin');}
    return b;});}
// ---- the host: shop owner with curly bun (un-mirrored, left; arm swings out to the props on the right)
function host(par,hx,hy,sc){
  const L=svgLayer(par,{left:hx+'px',top:hy+'px',width:'400px',height:'600px'},400,600);
  const root=svgEl(L.svg,'g',{transform:`scale(${sc})`});
  const ink=(w=6)=>({stroke:INK,'stroke-width':w,'stroke-linejoin':'round','stroke-linecap':'round'});
  const A=(tag,at,p=root)=>svgEl(p,tag,at);
  const la=A('g',{});A('path',{d:'M96 332 L90 540',fill:'none',stroke:INK,'stroke-width':64,'stroke-linecap':'round'},la);A('path',{d:'M96 332 L90 540',fill:'none',stroke:TEAL,'stroke-width':52,'stroke-linecap':'round'},la);
  const body=A('g',{});
  A('rect',{x:178,y:226,width:44,height:74,rx:12,fill:SKIN,...ink()},body);
  A('path',{d:'M66 560 L66 352 Q66 298 128 288 L176 280 Q200 300 224 280 L272 288 Q334 298 334 352 L334 560 Z',fill:TEAL,...ink()},body);
  A('path',{d:'M140 318 L140 286 M260 318 L260 286',fill:'none',...ink(8)},body);
  A('path',{d:'M128 318 L272 318 L306 560 L94 560 Z',fill:SAFF,...ink()},body);
  A('rect',{x:152,y:430,width:96,height:64,rx:10,fill:SAFFD,...ink(5)},body);
  A('rect',{x:214,y:402,width:13,height:54,rx:4,fill:TERRA,...ink(4)},body);
  A('path',{d:'M214 402 L220 386 L227 402 Z',fill:SKIN,...ink(3)},body);
  const head=A('g',{});
  [[112,150,44],[288,150,44],[150,92,44],[250,92,44],[200,64,50]].forEach(([x,y,r])=>A('circle',{cx:x,cy:y,r:r,fill:HAIR,...ink()},head));   // curls behind the face
  A('circle',{cx:200,cy:26,r:38,fill:HAIR,...ink()},head);A('rect',{x:172,y:50,width:56,height:14,rx:7,fill:SAFF,...ink(5)},head);   // bun and tie
  A('ellipse',{cx:200,cy:186,rx:78,ry:88,fill:SKIN,...ink()},head);
  [[136,118,30],[178,104,32],[224,106,32],[266,120,28]].forEach(([x,y,r])=>A('circle',{cx:x,cy:y,r:r,fill:HAIR,...ink(5)},head));     // curly fringe
  A('circle',{cx:122,cy:228,r:13,fill:'none',stroke:SAFFD,'stroke-width':7},head);A('circle',{cx:278,cy:228,r:13,fill:'none',stroke:SAFFD,'stroke-width':7},head);
  const eyes=[168,232].map(x=>{const g=A('g',{},head);A('ellipse',{cx:x,cy:190,rx:10,ry:14,fill:INK},g);A('circle',{cx:x+3,cy:184,r:4,fill:CREAM},g);return g;});
  const brows=[['M142 158 Q166 144 192 154'],['M208 154 Q234 144 258 158']].map(d=>A('path',{d:d[0],fill:'none',stroke:HAIR,'stroke-width':9,'stroke-linecap':'round'},head));
  A('circle',{cx:142,cy:222,r:14,fill:TERRA,opacity:.35},head);A('circle',{cx:258,cy:222,r:14,fill:TERRA,opacity:.35},head);
  A('path',{d:'M200 196 Q194 212 204 214',fill:'none',stroke:INK,'stroke-width':4,'stroke-linecap':'round',opacity:.55},head);
  const mg=A('g',{transform:'translate(200 240)'},head);
  const smile=A('path',{d:'M-18 -4 Q0 12 18 -4',fill:'none',...ink(5)},mg);
  const mo=A('ellipse',{cx:0,cy:0,rx:18,ry:6,fill:'#5a1a2e',...ink(5)},mg);
  const tg=A('ellipse',{cx:0,cy:8,rx:10,ry:5,fill:'#ff7b8f'},mg);
  const ra=A('g',{});
  A('path',{d:'M0 0 L0 108',fill:'none',stroke:INK,'stroke-width':64,'stroke-linecap':'round'},ra);A('path',{d:'M0 0 L0 108',fill:'none',stroke:TEAL,'stroke-width':52,'stroke-linecap':'round'},ra);
  A('path',{d:'M-9 130 L-9 186 Q-9 198 2 198 Q13 198 13 186 L13 130 Z',fill:SKIN,...ink(6)},ra);
  A('circle',{cx:2,cy:138,r:27,fill:SKIN,...ink(6)},ra);
  A('rect',{x:-24,y:88,width:52,height:12,rx:5,fill:SAFF,...ink(4)},ra);
  // arm keyframes [arrive_time, angle]: negative angle swings the arm out to the props on the right; -150 = hand up by the head (thinking)
  const KT=[[Wt('تقریباً')-.1,-124],[Wt('سوچ')-.05,-150],[Wt('چلاؤں')-.1,-122],[Wt('پہلے')+.05,-10],[Wt('تاریخ',0)+.1,-126],[Wt('آٹھ')-.15,-134],[Wt('آخری')-.05,-10],[Wt('چاند')-.1,-150],
            [Wt('پانچ',1)-.12,-124],[Wt('ہفتہ',0)-.1,-120],[Wt('ہفتہ',1)-.1,-126],[Wt('ہفتہ',2)-.1,-120],[Wt('جو',0)-.1,-130],[Wt('آج')-.1,-10],[Wt('calendar')-.1,-126],[Wt('لکھیں')-.12,-134],[Wt('پھر')+.05,-10]];
  KT.sort((a,b)=>a[0]-b[0]);
  const K=[[0,-8]];let pa=-8;KT.forEach(([t,a])=>{const d=Math.max(K[K.length-1][0]+.01,t-.18);K.push([d,pa]);K.push([t,a]);pa=a;});
  const armAt=t=>{if(t<=K[0][0])return K[0][1];for(let i=0;i<K.length-1;i++){if(t<K[i+1][0]){const u=(t-K[i][0])/(K[i+1][0]-K[i][0]);return K[i][1]+(K[i+1][1]-K[i][1])*sm(u);}}return K[K.length-1][1];};
  const BR=[[Wt('کب')-.05,.6],[Wt('سوچ'),.5],[Wt('آٹھ')-.1,.5],[Wt('budget'),.5],[Wt('لکھیں'),.4]];
  const BL=[.9,3.9,6.3,9.8,12.9,16.0,19.2,22.5,25.7,28.8,32.0,34.5];
  CBS.push(t=>{
    const e=Math.max(E(t),t<.14?.7:0);
    const ang=armAt(t)+Math.sin(t*2.3)*2;
    ra.setAttribute('transform',`translate(298 334) rotate(${ang.toFixed(2)})`);
    la.setAttribute('transform',`rotate(${(Math.sin(t*1.9)*1.2).toFixed(2)} 96 332)`);
    head.setAttribute('transform',`translate(0 ${(e*2.4+Math.sin(t*3)*.8).toFixed(2)}) rotate(${(Math.sin(t*1.6)*1.3).toFixed(2)} 200 270)`);
    body.setAttribute('transform',`translate(0 ${(Math.sin(t*2.2)*1.6).toFixed(2)})`);
    let bl=1;for(const tb of BL){const d=Math.abs(t-tb-.07);if(d<.07)bl=Math.min(bl,Math.max(.1,d/.07));}
    eyes.forEach(g=>g.setAttribute('transform',`translate(0 190) scale(1 ${bl.toFixed(2)}) translate(0 -190)`));
    let bw=0;for(const b of BR)bw+=9*trap(t,b[0]-.1,b[0],b[0]+b[1]-.15,b[0]+b[1]);
    brows.forEach(p=>p.setAttribute('transform',`translate(0 ${(-bw).toFixed(2)})`));
    const open=e>.07;smile.style.display=open?'none':'block';mo.style.display=open?'block':'none';tg.style.display=(e>.35)?'block':'none';
    mo.setAttribute('rx',(16+9*e).toFixed(2));mo.setAttribute('ry',(3+19*e).toFixed(2));tg.setAttribute('cy',(2+9*e).toFixed(2));
  });
}

function build(){
  const CX=504, RX=430, RW=458;   // props column: x 430 to 888
  // ================= A: hook (visible at frame 0): "Ramadan ke ads kab shuru karein?"
  {const g=scene(-1,C1,TEAL,true);dots(g,'rgba(43,26,16,.12)');
   title(g,['RAMADAN KE ADS','KAB SHURU','KAREIN?'],[CREAM,INK,SAFF],352,{max:124,sh:7}).forEach((n,i)=>bob(n,3,2.6,i*.16));
   const c=cal(g,RX+4,742,RW-8,390);bob(c,3,3.0);
   const st=pill(g,'~5 HAFTE BAAQI',RX+10,1160,420,80,TERRA,CREAM,40,DF);slam(st,Wt('پانچ',0)-.03,1.4);init(st,{r:-5});sway(st,3,1.2);
  }
  // ================= B: "Main soch rahi thi, Ramadan shuru ho to ads chalaungi"
  {const g=scene(C1,C2,SAFF);dots(g,'rgba(43,26,16,.10)');
   const t1=title(g,['RAMADAN SHURU,','TAB ADS!'],[INK,CREAM],352,{max:120,sh:7});slam(t1[0],Wt('میں',0)-.02,1.3);slam(t1[1],Wt('ہو',0)-.05,1.25);
   const tl=box(g,RX,650,RW,270,CREAM,{r:18,b:7,sh:10});pop(tl,Wt('میں',0)+.02,.85);bob(tl,2,3.2);
   mk(tl,'abs',{left:'38px',top:'172px',width:(RW-14-76)+'px',height:'12px',background:INK,borderRadius:'6px'});
   for(let i=0;i<6;i++)mk(tl,'abs',{left:(36+i*((RW-14-76-8)/5))+'px',top:'160px',width:'10px',height:'36px',background:INK,borderRadius:'5px'});
   T(tl,'AAJ',{x:62,y:206,w:120,size:34,c:TERRAD});
   const fl=icon(tl,RW-14-150,22,110,124,dFlag,{sh:5});pop(fl,Wt('رمضان',1)-.02,.5);
   T(tl,'RAMADAN',{x:RW-14-86,y:206,w:220,size:34,c:TERRAD});
   const ap=pill(tl,'ADS ON!',112,58,170,64,TEAL,CREAM,34,DF);slam(ap,Wt('ads',1)-.05,1.5);init(ap,{r:-4});
   // the stamp: zero days to test
   const sp=mk(g,'abs',{left:(RX+170)+'px',top:'960px',width:'250px',height:'250px',borderRadius:'50%',border:'10px solid '+TERRAD,background:CREAM,boxShadow:'9px 9px 0 '+INK,display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center'});
   mk(sp,'abs',{left:'0px',top:'34px',width:'230px',textAlign:'center',fontFamily:DF,fontSize:'74px',color:TERRAD,lineHeight:'1',whiteSpace:'nowrap'},'0 DIN');
   mk(sp,'abs',{left:'0px',top:'138px',width:'230px',textAlign:'center',fontFamily:BF,fontWeight:'800',fontSize:'28px',color:INK,lineHeight:'1.1',whiteSpace:'nowrap'},'TEST KA<br>WAQT');
   slam(sp,Wt('چلاؤں')+.05,1.6);init(sp,{r:-7});sway(sp,2.5,1.6);
  }
  // ================= C: check the date first (two sources, expected, moon sighting decides)
  {const g=scene(C2,C3,CREAM);dots(g,'rgba(43,26,16,.07)');
   const t1=title(g,['PEHLE TAREEKH','DEKHO'],[INK,TERRAD],352,{max:116,sh:7,ink_sh:SAFF});slam(t1[0],Wt('پہلے')-.02,1.3);slam(t1[1],Wt('تاریخ',0)-.03,1.25);
   const c=cal(g,RX+4,618,RW-8,304);pop(c,Wt('تاریخ',0)+.02,.85);bob(c,2,3.2);
   // ring around 8 and 9 (Monday, Tuesday, row two)
   const rg=mk(c,'abs',{left:(12-4)+'px',top:(c._ry0+c._rh*1+2)+'px',width:(c._cw*2+8)+'px',height:(c._rh-4)+'px',border:'6px solid '+TERRA,borderRadius:'999px',background:'rgba(226,87,43,.14)'});pop(rg,Wt('آٹھ')-.05,.5);sway(rg,2,1.4);
   [8,9].forEach(k=>{c._cells[k].style.color=TERRAD;c._cells[k].style.fontSize='30px';});
   const cr=icon(g,RX+RW-86,552,56,56,dCres,{sh:5});pop(cr,Wt('رمضان',2)-.02,.5);
   const lb=pill(g,'RAMADAN ~ 8 YA 9 FEB',RX+4,946,RW-8,58,SAFF,INK,30,DF);slam(lb,Wt('February')-.12,1.3);
   const q=box(g,RX,1024,RW,216,INK,{r:20,b:7,sh:9});pop(q,Wt('آخری')-.12,.85);
   mk(q,'abs',{left:'20px',top:'12px',width:(RW-54)+'px',fontFamily:BF,fontWeight:'800',fontSize:'27px',lineHeight:'1.18',color:SAFF},'Expected 8 or 9 Feb 2027.<br>Moon sighting decides.');
   const gl=mk(q,'abs',{left:'20px',top:'88px',width:(RW-54)+'px',fontFamily:DF,fontSize:'38px',lineHeight:'1',color:CREAM},'Chaand tay karega.');write(gl,Wt('چاند')-.05,.6);
   mk(q,'abs',{left:'20px',top:'144px',width:(RW-54)+'px',fontFamily:BF,fontWeight:'700',fontSize:'21px',lineHeight:'1.25',color:CREAM},'Source: ARY News, Daily Pakistan.<br>Dates as reported in Dec 2026.');
  }
  // ================= D: five weeks
  {const g=scene(C3,C4,TERRA);dots(g,'rgba(43,26,16,.10)');
   const t1=title(g,['5 HAFTE','KA PLAN'],[CREAM,INK],352,{max:124,sh:7});slam(t1[0],Wt('یعنی')-.02,1.3);slam(t1[1],Wt('کا',0)-.05,1.25);
   const bars=miniBar(g,RX+12,690,[0,1,2,3,4],Wt('پانچ',1)-.08);bars.forEach((b,i)=>bob(b,2,2.4,i*.12));
   const a1=T(g,'AAJ 2 JAN',{x:RX+12+41,y:778,w:200,size:28,fam:BF,c:CREAM});rise(a1,Wt('ہفتے',1)-.02,16);
   const a2=T(g,'~8 FEB',{x:RX+12+4*88+41,y:778,w:200,size:28,fam:BF,c:CREAM});rise(a2,Wt('سادہ')-.02,16);
   const rn=mk(g,'abs',{left:(RX+58)+'px',top:'880px',width:'340px',height:'340px',borderRadius:'50%',background:CREAM,border:'9px solid '+INK,boxShadow:'10px 10px 0 '+INK});
   mk(rn,'abs',{left:'0px',top:'28px',width:'322px',textAlign:'center',fontFamily:DF,fontSize:'190px',color:TERRAD,lineHeight:'1'},'5');
   mk(rn,'abs',{left:'0px',top:'214px',width:'322px',textAlign:'center',fontFamily:DF,fontSize:'52px',color:INK,lineHeight:'1'},'HAFTE');
   slam(rn,Wt('ہفتے',1)+.04,1.4);init(rn,{r:-4});sway(rn,2,1.7);
  }
  // ================= E: week 1-2, offer and photos
  {const g=scene(C4,C5,SKY);dots(g,'rgba(43,26,16,.09)');
   const t1=title(g,['HAFTA 1-2','OFFER + PHOTOS'],[INK,TERRAD],352,{max:118,sh:7});slam(t1[0],Wt('ہفتہ',0)-.02,1.3);slam(t1[1],Wt('ایک',0)+.1,1.25);
   miniBar(g,RX+12,650,[0,1],Wt('ہفتہ',0)-.05);
   const c=box(g,RX,736,RW,490,CREAM,{r:20,b:7,sh:10});pop(c,Wt('ایک',0)-.05,.85);bob(c,3,3.0);
   const gf=icon(c,(RW-14)/2-120,56,240,240,dGift,{flat:true});pop(gf,Wt('ایک',0)+.1,.6);bob(gf,4,2.2);
   const of=pill(c,'OFFER',18,36,190,70,TERRA,CREAM,40,DF);slam(of,Wt('offer')-.05,1.5);init(of,{r:-6});
   const cm=icon(c,34,316,140,140,dCamera,{sh:6});pop(cm,Wt('photos')-.32,.5);
   const ph=pill(c,'PHOTOS',196,350,220,72,SAFF,INK,38,DF);slam(ph,Wt('photos')-.02,1.4);init(ph,{r:3});
   const fx=mk(c,'abs',{left:'30px',top:'10px',width:(RW-74)+'px',height:'290px',background:'#ffffff',borderRadius:'24px'});
   init(fx,{o:0});to(fx,Wt('photos')-.09,.04,{o:.92},'lin');to(fx,Wt('photos')-.05,.3,{o:0},'out');
  }
  // ================= F: week 3, one small test ad
  {const g=scene(C5,C6,SAFF);dots(g,'rgba(43,26,16,.09)');
   const t1=title(g,['HAFTA 3','CHHOTA TEST AD'],[INK,CREAM],352,{max:118,sh:7});slam(t1[0],Wt('ہفتہ',1)-.02,1.3);slam(t1[1],Wt('چھوٹا')-.05,1.25);
   miniBar(g,RX+12,650,[2],Wt('ہفتہ',1)-.05);
   const ac=box(g,RX+58,740,340,400,CREAM,{r:20,b:7,sh:10});pop(ac,Wt('تین')+.02,.85);bob(ac,3,3.0);
   mk(ac,'abs',{left:'0px',top:'0px',width:'326px',height:'62px',background:TERRA,borderRadius:'13px 13px 0 0',borderBottom:'6px solid '+INK,display:'flex',alignItems:'center',justifyContent:'center',fontFamily:DF,fontSize:'32px',color:CREAM,whiteSpace:'nowrap'},'APKI DUKAAN');
   icon(ac,103,80,120,120,dBag,{flat:true});
   mk(ac,'abs',{left:'0px',top:'214px',width:'326px',textAlign:'center',fontFamily:DF,fontSize:'44px',color:INK,lineHeight:'1'},'OFFER');
   mk(ac,'abs',{left:'30px',top:'280px',width:'266px',height:'14px',background:GREY,borderRadius:'7px'});mk(ac,'abs',{left:'30px',top:'308px',width:'190px',height:'14px',background:GREY,borderRadius:'7px'});
   mk(ac,'abs',{left:'66px',top:'344px',width:'194px',height:'52px',background:TEAL,border:'5px solid '+INK,borderRadius:'26px',display:'flex',alignItems:'center',justifyContent:'center',fontFamily:BF,fontWeight:'800',fontSize:'22px',color:CREAM},'ORDER NOW');
   const ts=pill(g,'TEST',RX+270,716,170,72,RED,CREAM,44,DF);slam(ts,Wt('test')-.05,1.6);init(ts,{r:8});sway(ts,3,1.1);
   const cn=icon(g,RX+36,1156,84,84,dCoin,{sh:6});pop(cn,Wt('چھوٹا')+.05,.5);bob(cn,3,1.8);
   const cb=pill(g,'CHHOTA BUDGET',RX+132,1164,300,68,CREAM,INK,34,DF);slam(cb,Wt('ad',0)-.02,1.3);
   const il=mk(g,'abs',{left:(RX+58)+'px',top:'1136px',width:'340px',fontFamily:BF,fontWeight:'800',fontSize:'20px',color:INK,opacity:'0'},'');
  }
  // ================= G: week 4, put more budget behind the ad that worked
  {const g=scene(C6,C7,TEAL);dots(g,'rgba(43,26,16,.10)');
   const t1=title(g,['HAFTA 4','JO CHALA,','USKA BUDGET'],[CREAM,INK,SAFF],348,{max:100,sh:6});slam(t1[0],Wt('ہفتہ',2)-.02,1.3);slam(t1[1],Wt('جو',0)-.05,1.25);slam(t1[2],Wt('budget')-.2,1.25);
   miniBar(g,RX+12,692,[3],Wt('ہفتہ',2)-.05);
   const card=(x,name,band,fade)=>{const c=box(g,x,772,212,262,CREAM,{r:18,b:6,sh:9});
     mk(c,'abs',{left:'0px',top:'0px',width:'200px',height:'54px',background:band,borderRadius:'11px 11px 0 0',borderBottom:'5px solid '+INK,display:'flex',alignItems:'center',justifyContent:'center',fontFamily:DF,fontSize:'30px',color:INK},name);
     icon(c,62,68,72,72,dBag,{flat:true});
     mk(c,'abs',{left:'24px',top:'160px',width:'152px',height:'12px',background:GREY,borderRadius:'6px'});mk(c,'abs',{left:'24px',top:'184px',width:'110px',height:'12px',background:GREY,borderRadius:'6px'});
     if(fade)init(c,{o:.6});return c;};
   const a=card(RX+4,'AD A',GREY,true),b=card(RX+238,'AD B',SKY,false);
   pop(a,Wt('ہفتہ',2)+.3,.7);pop(b,Wt('ہفتہ',2)+.4,.7);bob(b,3,2.4);
   const cx=icon(g,RX+58,830,100,100,dCross,{sh:5});slam(cx,Wt('ad',1)-.02,1.6);
   const tk=mk(g,'abs',{left:(RX+380)+'px',top:'744px',width:'76px',height:'76px',borderRadius:'50%',background:GREEN,border:'6px solid '+INK,boxShadow:'6px 6px 0 '+INK});icon(tk,6,6,52,52,dTick,{flat:true});slam(tk,Wt('چلا')-.02,1.6);
   const pa=pill(g,'NAHI CHALA',RX+2,1056,218,58,CREAM,INK,30,DF);rise(pa,Wt('ad',1)+.05,20);
   const pb=pill(g,'CHALA!',RX+254,1056,178,58,GREEN,CREAM,34,DF);rise(pb,Wt('چلا')+.06,20);
   const ar=icon(g,RX+170,1136,60,112,dArrowUp,{sh:5});pop(ar,Wt('budget')+.05,.5);
   for(let i=0;i<5;i++){const cn=icon(g,RX+300,1222-i*20,120,40,s=>{svgEl(s,'ellipse',{cx:50,cy:50,rx:46,ry:30,fill:i%2?SAFF:SAFFD,...sk(8)});},{flat:true});pop(cn,Wt('budget')+.04+i*.1,.5);}
  }
  // ================= H: write the date, count the weeks
  {const g=scene(C7,C8,PEACH);dots(g,'rgba(43,26,16,.08)');
   const t1=title(g,['TAREEKH LIKHO,','HAFTE GINO'],[INK,TERRAD],352,{max:116,sh:7});slam(t1[0],Wt('آج')-.02,1.3);slam(t1[1],Wt('پھر')-.05,1.25);
   const c=cal(g,RX+4,630,RW-8,340);pop(c,Wt('calendar')-.1,.85);bob(c,2,3.2);
   // the red pen circles the 8th, drawn along its length
   const cw=c._cw,rh=c._rh,cx0=12+cw*.5,cy0=c._ry0+rh*1.5,rx=cw*.52,ry=rh*.44;
   const L=svgLayer(c,{left:'0px',top:'0px',width:c._iw+'px',height:c._ih+'px'},c._iw,c._ih);
   const pth=svgEl(L.svg,'path',{d:`M${cx0} ${cy0-ry} A${rx} ${ry} 0 1 0 ${cx0} ${cy0+ry} A${rx} ${ry} 0 1 0 ${cx0+7} ${cy0-ry-3}`,fill:'none',stroke:TERRAD,'stroke-width':7,'stroke-linecap':'round',pathLength:'100','stroke-dasharray':'100','stroke-dashoffset':'100'});
   const tp=Wt('لکھیں')-.1;CBS.push(t=>pth.setAttribute('stroke-dashoffset',String(100*(1-EASE.inout(clamp((t-tp)/.55))))));
   // five week boxes tick off one by one while she says "hafte ginein"
   const t0=Wt('پھر')+.05,dt=(Wt('گنیں')+.12-t0)/5;
   for(let i=0;i<5;i++){const b=mk(g,'abs',{left:(RX+12+i*88)+'px',top:'1010px',width:'82px',height:'82px',background:CREAM,border:'6px solid '+INK,borderRadius:'14px',boxShadow:'5px 5px 0 '+INK,display:'flex',alignItems:'center',justifyContent:'center',fontFamily:DF,fontSize:'30px',color:INK},'W'+(i+1));
     pop(b,Wt('لکھیں')+.25,.6);
     const k=mk(g,'abs',{left:(RX+12+i*88+8)+'px',top:'1018px',width:'66px',height:'66px',borderRadius:'50%',background:GREEN,border:'5px solid '+INK});icon(k,4,4,48,48,dTick,{flat:true});slam(k,t0+i*dt,1.6);}
   const nt=T(g,'AAJ SE GINTI SHURU',{x:CX+160,y:1126,w:470,max:44,fam:DF,c:INK});rise(nt,Wt('گنیں')-.15,18);
  }
  // ================= I: end card
  {const g=scene(C8,END+2,'#070b1f');
   to(g,C8,END-C8+2,{s:1.04},'lin');
   const lg=document.createElement('img');lg.src='logo.png';lg.style.cssText='position:absolute;left:380px;top:290px;width:320px;height:auto';g.appendChild(lg);bob(lg,5,3.0);
   const y1=T(g,'YEH US DOST KO',{x:CX,y:590,w:760,max:66,c:SAFF,sh:4,shc:'#000'});slam(y1,Wt('یہ'),1.2);
   const s1=T(g,'SEND',{x:CX,y:660,w:700,size:210,c:CREAM,sh:10,shc:TERRAD});slam(s1,Wt('send')-.04,1.3);bob(s1,3,2.6);
   const s2=T(g,'KAR DEIN',{x:CX,y:880,w:700,size:fit('KAR DEIN',700,130),c:SAFF,sh:7,shc:'#000'});slam(s2,Wt('کریں',1),1.25);bob(s2,3,2.6,.3);
   const gp=pill(g,'jo Ramadan mein bechta hai',CX-330,1030,660,76,TEAL,CREAM,30,BF);gp.style.border='6px solid #fff';gp.style.boxShadow='none';rise(gp,Wt('رمضان',4)-.05,30);
   const c1=T(g,'nexovamedia1@gmail.com',{x:CX,y:1130,w:800,size:fit('nexovamedia1@gmail.com',780,50,BF),fam:BF,c:CREAM});rise(c1,Wt('بیچتا')+.05,16);
   const c2=T(g,'+92 322 2614169',{x:CX,y:1194,w:800,size:fit('nexovamedia1@gmail.com',780,50,BF),fam:BF,c:SAFF});rise(c2,Wt('بیچتا')+.2,16);
  }
  // ================= persistent layer: counter, host, skit tag (visible A to H)
  {const HL=mk(S,'abs',{left:'0px',top:'0px',width:'1080px',height:'1920px'});to(HL,C8,.001,{o:0},'lin');
   host(HL,-40,790,1.12);
   mk(HL,'abs',{left:'0px',top:'1290px',width:'1080px',height:'630px',background:TEALD,borderTop:'6px solid '+INK});
   for(let i=0;i<9;i++)mk(HL,'abs',{left:(i*130-10)+'px',top:'1300px',width:'8px',height:'620px',background:'rgba(43,26,16,.28)'});
   mk(HL,'abs',{left:'-20px',top:'1272px',width:'1120px',height:'40px',background:SAFF,border:'6px solid '+INK,borderRadius:'12px'});
   // chai cup on the counter (steam sways)
   const cup=svgLayer(HL,{left:'890px',top:'1170px',width:'150px',height:'110px'},150,110);
   svgEl(cup.svg,'path',{d:'M20 40 L100 40 L94 96 Q92 104 84 104 L36 104 Q28 104 26 96 Z',fill:CREAM,...sk(6)});svgEl(cup.svg,'path',{d:'M100 52 Q132 52 128 72 Q124 88 96 86',fill:'none',...sk(6)});
   const stm=[0,1].map(i=>{const p=svgEl(cup.svg,'path',{d:`M${48+i*26} 32 Q${40+i*26} 20 ${52+i*26} 10 Q${62+i*26} 0 ${54+i*26} -8`,fill:'none',stroke:'rgba(255,243,220,.85)','stroke-width':6,'stroke-linecap':'round'});return p;});
   cup.svg.style.overflow='visible';CBS.push(t=>stm.forEach((p,i)=>p.setAttribute('transform',`translate(${(Math.sin(t*2.1+i)*3).toFixed(2)} ${(Math.sin(t*1.7+i*2)*2).toFixed(2)})`)));
   mk(HL,'abs',{left:'330px',top:'1350px',width:'420px',height:'64px',display:'flex',alignItems:'center',justifyContent:'center',fontFamily:DF,fontSize:'44px',letterSpacing:'.2em',color:'rgba(255,243,220,.3)'},'DUKAAN');
   mk(HL,'abs',{left:'120px',top:'294px',height:'44px',padding:'0 20px',background:'rgba(43,26,16,.86)',borderRadius:'22px',color:CREAM,fontFamily:BF,fontWeight:'800',fontSize:'22px',display:'flex',alignItems:'center',whiteSpace:'nowrap'},'Skit. Not a real client.');
  }
  // ================= diagonal band over every cut
  {const SL=mk(S,'abs',{left:'0px',top:'0px',width:'1080px',height:'1920px'});SL.style.pointerEvents='none';
   const COLS=[TERRA,INK,SAFF,TEAL,SKY,TERRA,SAFF,INK];
   [C1,C2,C3,C4,C5,C6,C7,C8].forEach((c,i)=>{
     const BW=2400;   // the band is wider than the screen plus its tilt, so it fully covers for only about 2 frames around the cut
     const bar=mk(SL,'abs',{left:((1080-BW)/2)+'px',top:'-700px',width:BW+'px',height:'3320px',background:COLS[i],borderLeft:'16px solid '+INK,borderRight:'16px solid '+INK});
     init(bar,{x:-2150,r:14});to(bar,c-.215,.43,{x:2150},'lin');});
  }
  renderAt(0);
}
Promise.all([document.fonts.load('400 100px "Lilita One"'),document.fonts.load('800 28px "Manrope"'),document.fonts.load('700 28px "Manrope"')]).then(()=>{
  const lg=new Image();lg.onload=lg.onerror=()=>{build();window.__ready=true;};lg.src='logo.png';});

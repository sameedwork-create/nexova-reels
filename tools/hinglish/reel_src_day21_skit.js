// Day 21 VECTOR skit (Hinglish): "Mera cousin bhi ads chalata hai." Shop-owner host (bun, orange dupatta) on the RIGHT, props on the LEFT,
// push transitions (new scene slides in from the right behind an ink edge), Archivo Black + DM Sans, navy / tangerine / mint palette.
// Placeholders __WORDS__ [word,start,end], __ENV__ (mouth envelope 30 fps), __CUTS__ [C1..C6,END] are filled by build_day21.py.
const INK='#0b1a2e',CREAM='#fff4e0',NAVY='#12315a',NAVYD='#0a1f3a',ORG='#ff7a1a',ORGD='#d85f08',MINT='#38d6a0',MINTD='#1aa77a',BUT='#ffd966',BUTD='#e6b422',SKY='#8fd3ff',SKYD='#4aa8e0',ROSE='#ff5d7a',ROSED='#d63a58',SKIN='#c98a5e',HAIR='#2b1810',RED='#ff3b3b',GREEN='#2ecc71',GREY='#b7c3d4';
const DF='Archivo Black',BF='DM Sans';
const WORDS=__WORDS__;
const ENV=__ENV__;
const [C1,C2,C3,C4,C5,C6,END]=__CUTS__;
const cvs=document.createElement('canvas').getContext('2d');
function fit(txt,wt,maxW,maxS,fam=DF){cvs.font=wt+' 100px "'+fam+'"';return Math.min(maxS,Math.floor(100*maxW/cvs.measureText(txt).width));}
function Wt(w,n=0){let c=0;for(const x of WORDS){if(x[0]===w){if(c===n)return x[1];c++;}}throw new Error('no word '+w+' '+n);}
const E=t=>ENV[Math.max(0,Math.min(ENV.length-1,Math.round(t*30)))];
const sm=x=>x*x*(3-2*x);
function trap(t,a,b,c,d){if(t<=a||t>=d)return 0;if(t<b)return sm((t-a)/(b-a));if(t<=c)return 1;return 1-sm((t-c)/(d-c));}
function T(par,str,o){const w=o.w||760,wt=o.wt||'400',fam=o.fam||DF;const sz=o.size||fit(str,wt,w,o.max||140,fam);
  const n=mk(par,'abs',{left:(o.x-w/2)+'px',top:o.y+'px',width:w+'px',textAlign:o.al||'center',fontFamily:fam,fontWeight:wt,fontSize:sz+'px',lineHeight:String(o.lh||1.08),color:o.c||INK,whiteSpace:'nowrap',textShadow:o.sh?`${o.sh}px ${o.sh}px 0 ${o.shc||INK}`:'none'},str);n._sz=sz;return n;}
function box(par,x,y,w,h,bg,o={}){return mk(par,'abs',{left:x+'px',top:y+'px',width:w+'px',height:h+'px',background:bg,border:(o.b||7)+'px solid '+INK,borderRadius:(o.r==null?22:o.r)+'px',boxShadow:`${o.sh==null?9:o.sh}px ${o.sh==null?9:o.sh}px 0 ${INK}`});}
function icon(par,x,y,w,h,draw,o={}){const L=svgLayer(par,{left:x+'px',top:y+'px',width:w+'px',height:h+'px'},100,100);const vb=o.vb||[100,100];L.svg.setAttribute('viewBox','0 0 '+vb[0]+' '+vb[1]);L.svg.setAttribute('width','100%');L.svg.setAttribute('height','100%');draw(L.svg);L.svg.style.overflow='visible';
  L.node.style.filter=o.flat?'none':`drop-shadow(${o.sh||7}px ${o.sh||7}px 0 ${INK})`;return L.node;}
const sk=(w=6)=>({stroke:INK,'stroke-width':w,'stroke-linejoin':'round','stroke-linecap':'round'});
function slam(n,t,s0=1.35){init(n,{o:0,s:s0});to(n,t,.1,{o:1,s:1},'expo');return n;}
function pop(n,t,s0=.55){init(n,{o:0,s:s0});to(n,t,.1,{o:1},'out');to(n,t,.4,{s:1},'spring');return n;}
function rise(n,t,dy=40){init(n,{o:0,y:dy});to(n,t,.12,{o:1},'out');to(n,t,.4,{y:0},'expo');return n;}
function bob(n,amp,per,ph=0){CBS.push(t=>{n.style.translate='0px '+(Math.sin((t/per+ph)*6.2832)*amp).toFixed(2)+'px';});}
function sway(n,deg,per,ph=0){CBS.push(t=>{n.style.rotate=(Math.sin((t/per+ph)*6.2832)*deg).toFixed(2)+'deg';});}
function off(n,t){to(n,t,.001,{o:0},'lin');return n;}
function pill(par,txt,x,y,w,h,bg,fg,fs,fam){fam=fam||BF;return mk(par,'abs',{left:x+'px',top:y+'px',width:w+'px',height:h+'px',background:bg,border:'6px solid '+INK,borderRadius:(h/2)+'px',boxShadow:'7px 7px 0 '+INK,color:fg,fontFamily:fam,fontWeight:fam===DF?'400':'800',fontSize:(fs||fit(txt,fam===DF?'400':'800',w-40,40,fam))+'px',display:'flex',alignItems:'center',justifyContent:'center',whiteSpace:'nowrap'},txt);}
// icon drawers
const dKey=s=>{svgEl(s,'circle',{cx:34,cy:40,r:28,fill:BUT,...sk(7)});svgEl(s,'circle',{cx:34,cy:40,r:10,fill:INK});svgEl(s,'rect',{x:58,y:33,width:88,height:15,rx:4,fill:BUT,...sk(7)});svgEl(s,'path',{d:'M112 48 L112 68 L124 68 L124 48 M134 48 L134 60 L146 60 L146 48',fill:BUT,...sk(7)});};
const dCoin=s=>{svgEl(s,'circle',{cx:50,cy:50,r:40,fill:BUT,...sk(8)});svgEl(s,'circle',{cx:50,cy:50,r:26,fill:'none',stroke:BUTD,'stroke-width':6});svgEl(s,'path',{d:'M44 36 L56 36 M50 36 L50 64 M42 64 L58 64',fill:'none',...sk(6)});};
const dTick=s=>{svgEl(s,'path',{d:'M18 52 L42 76 L84 26',fill:'none',stroke:CREAM,'stroke-width':14,'stroke-linecap':'round','stroke-linejoin':'round'});};
const dCross=s=>{svgEl(s,'path',{d:'M20 20 L80 80 M80 20 L20 80',fill:'none',stroke:CREAM,'stroke-width':14,'stroke-linecap':'round'});};
const dLock=s=>{svgEl(s,'path',{d:'M26 46 L26 30 Q26 8 50 8 Q74 8 74 30 L74 46',fill:'none',...sk(9)});svgEl(s,'rect',{x:14,y:44,width:72,height:50,rx:10,fill:BUT,...sk(8)});svgEl(s,'circle',{cx:50,cy:66,r:7,fill:INK});svgEl(s,'path',{d:'M50 66 L50 80',fill:'none',...sk(6)});};
const dEye=s=>{svgEl(s,'path',{d:'M6 50 Q50 6 94 50 Q50 94 6 50 Z',fill:CREAM,...sk(7)});svgEl(s,'circle',{cx:50,cy:50,r:19,fill:NAVY,...sk(6)});svgEl(s,'circle',{cx:57,cy:43,r:6,fill:CREAM});};
const dPhone=s=>{svgEl(s,'rect',{x:26,y:6,width:48,height:88,rx:10,fill:CREAM,...sk(8)});svgEl(s,'rect',{x:34,y:20,width:32,height:34,rx:4,fill:SKY,...sk(5)});svgEl(s,'path',{d:'M34 66 L66 66 M34 78 L56 78',fill:'none',...sk(6)});};
const dShop=s=>{svgEl(s,'path',{d:'M12 40 L20 10 L80 10 L88 40 Z',fill:ORG,...sk(7)});svgEl(s,'rect',{x:18,y:40,width:64,height:50,fill:CREAM,...sk(7)});svgEl(s,'rect',{x:42,y:56,width:18,height:34,fill:SKYD,...sk(5)});svgEl(s,'path',{d:'M12 40 Q28 54 38 40 Q50 54 62 40 Q74 54 88 40',fill:'none',...sk(5)});};
const dBox=s=>{svgEl(s,'path',{d:'M8 30 L50 12 L92 30 L92 76 L50 94 L8 76 Z',fill:'#d9a566',...sk(6)});svgEl(s,'path',{d:'M8 30 L50 48 L92 30 M50 48 L50 94',fill:'none',...sk(6)});svgEl(s,'path',{d:'M32 21 L72 39',fill:'none',stroke:CREAM,'stroke-width':8,'stroke-linecap':'round'});};
const dCard=s=>{svgEl(s,'rect',{x:6,y:16,width:88,height:60,rx:10,fill:ROSE,...sk(7)});svgEl(s,'rect',{x:6,y:30,width:88,height:14,fill:INK});svgEl(s,'rect',{x:16,y:54,width:24,height:14,rx:3,fill:BUT,...sk(4)});};
const dStop=s=>{svgEl(s,'path',{d:'M32 4 L68 4 L96 32 L96 68 L68 96 L32 96 L4 68 L4 32 Z',fill:RED,...sk(8)});svgEl(s,'path',{d:'M50 22 L50 58',fill:'none',stroke:CREAM,'stroke-width':14,'stroke-linecap':'round'});svgEl(s,'circle',{cx:50,cy:76,r:8,fill:CREAM});};

// ---------------- scenes: push transition (slides in from the right behind an ink edge)
function scene(tin,tout,bg,first){
  const g=mk(S,'abs',{left:'0px',top:'0px',width:'1080px',height:'1920px'});
  mk(g,'abs',{left:'0px',top:'0px',width:'1080px',height:'1920px',background:bg});
  if(first){to(g,tout,.001,{o:0},'lin');return g;}
  cut(g,tin,tout);init(g,{x:1080});to(g,tin,.46,{x:0},'expo');
  mk(g,'abs',{left:'-26px',top:'0px',width:'26px',height:'1920px',background:INK});
  return g;}
function wrapProps(g,minTop=600,sc=1.2){const wr=document.createElement('div');wr.style.cssText='position:absolute;left:0;top:0;width:1080px;height:1920px;transform-origin:120px 640px;transform:scale('+sc+')';
  [...g.children].filter(c=>c.style.top&&parseFloat(c.style.top)>=minTop&&parseFloat(c.style.width)<1080).forEach(c=>wr.appendChild(c));g.appendChild(wr);}
function dots(g,col){mk(g,'abs',{left:'0px',top:'0px',width:'1080px',height:'1920px',backgroundImage:`radial-gradient(${col} 5px, transparent 6px)`,backgroundSize:'54px 54px',backgroundPosition:'10px 10px'});}
function title(g,lines,cols,y0,o={}){const w=o.w||760;const sz=Math.min(o.max||112,...lines.map(s=>fit(s,'400',w,o.max||112)));
  return lines.map((s,i)=>T(g,s,{x:504,y:y0+Math.round(i*sz*1.06),w:w+40,size:sz,c:cols[i],sh:o.sh||6,shc:o.shc||INK}));}
function sub(g,txt,y,col,o={}){return T(g,txt,{x:504,y:y,w:760,wt:'800',fam:BF,max:o.max||46,c:col||NAVYD,sh:o.sh||0,shc:o.shc||CREAM});}
function bubble(par,x,y,w,h,txt,tailx,side){const b=box(par,x,y,w,h,CREAM,{r:30,b:7,sh:9});
  const lines=txt.split('|');const sz=Math.min(44,...lines.map(s=>fit(s,'800',w-50,44,BF)));
  mk(b,'abs',{left:'0px',top:'0px',width:(w-14)+'px',height:(h-14)+'px',display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',fontFamily:BF,fontWeight:'800',fontSize:sz+'px',lineHeight:'1.12',color:INK},lines.join('<br>'));
  if(side==='r'){const tl=svgLayer(b,{left:(w-14)+'px',top:(tailx)+'px',width:'60px',height:'60px'},60,60);svgEl(tl.svg,'path',{d:'M0 2 L0 44 L50 40 Z',fill:CREAM,...sk(6)});svgEl(tl.svg,'path',{d:'M-2 8 L-2 38',stroke:CREAM,'stroke-width':10});return b;}
  const tl=svgLayer(b,{left:(tailx)+'px',top:(h-8)+'px',width:'60px',height:'46px'},60,46);svgEl(tl.svg,'path',{d:'M2 0 L46 0 L40 40 Z',fill:CREAM,...sk(6)});svgEl(tl.svg,'path',{d:'M8 -2 L42 -2',stroke:CREAM,'stroke-width':10});
  return b;}

// ---------------- the host: a shop owner (bun, orange dupatta). Mirrored (sx -1) so she sits at the right and points left at the props.
function host(par,hx,hy,sc){
  const L=svgLayer(par,{left:hx+'px',top:hy+'px',width:'400px',height:'600px'},400,600);
  init(L.node,{sx:-1});
  const root=svgEl(L.svg,'g',{transform:`scale(${sc})`});
  const ink=(w=6)=>({stroke:INK,'stroke-width':w,'stroke-linejoin':'round','stroke-linecap':'round'});
  const A=(tag,at,p=root)=>svgEl(p,tag,at);
  const NAVC='#1d4f8f';
  A('ellipse',{cx:200,cy:166,rx:92,ry:100,fill:HAIR,...ink()});
  const la=A('g',{});A('path',{d:'M96 332 L90 540',fill:'none',stroke:INK,'stroke-width':64,'stroke-linecap':'round'},la);A('path',{d:'M96 332 L90 540',fill:'none',stroke:NAVC,'stroke-width':52,'stroke-linecap':'round'},la);
  const body=A('g',{});
  A('rect',{x:178,y:226,width:44,height:74,rx:12,fill:SKIN,...ink()},body);
  A('path',{d:'M66 560 L66 352 Q66 298 128 288 L176 280 Q200 300 224 280 L272 288 Q334 298 334 352 L334 560 Z',fill:NAVC,...ink()},body);
  A('path',{d:'M174 282 L200 322 L226 282 Z',fill:CREAM,...ink(5)},body);
  // dupatta over the far shoulder, falls across the chest
  A('path',{d:'M68 350 Q70 296 130 288 L176 281 Q196 296 214 284 L188 360 Q150 420 120 470 L70 470 Z',fill:ORG,...ink()},body);
  A('path',{d:'M96 360 L150 430 M84 410 L120 456',fill:'none',stroke:ORGD,'stroke-width':6,'stroke-linecap':'round'},body);
  const head=A('g',{});
  const bun=A('g',{},head);A('circle',{cx:200,cy:62,r:40,fill:HAIR,...ink()},bun);A('path',{d:'M172 56 Q200 40 228 56',fill:'none',stroke:'#5a3a24','stroke-width':6,'stroke-linecap':'round'},bun);
  A('circle',{cx:121,cy:192,r:16,fill:SKIN,...ink(5)},head);A('circle',{cx:279,cy:192,r:16,fill:SKIN,...ink(5)},head);
  A('circle',{cx:121,cy:212,r:6,fill:BUT,...ink(3)},head);A('circle',{cx:279,cy:212,r:6,fill:BUT,...ink(3)},head);
  A('ellipse',{cx:200,cy:182,rx:80,ry:90,fill:SKIN,...ink()},head);
  A('path',{d:'M118 172 Q108 78 200 72 Q292 78 282 172 Q262 118 200 116 Q142 118 118 172 Z',fill:HAIR,...ink()},head);
  A('circle',{cx:200,cy:98,r:7,fill:ORG,...ink(3)},head);   // bindi-like clip on the parting
  const eyes=[166,234].map(x=>{const g=A('g',{},head);A('ellipse',{cx:x,cy:188,rx:10,ry:14,fill:INK},g);A('circle',{cx:x+3,cy:182,r:4,fill:CREAM},g);return g;});
  // round glasses
  [166,234].forEach(x=>A('circle',{cx:x,cy:188,r:25,fill:'rgba(255,255,255,.14)',...ink(5)},head));A('path',{d:'M191 186 L209 186',fill:'none',...ink(5)},head);
  const brows=[['M142 152 Q166 140 190 150'],['M210 150 Q234 140 258 152']].map(d=>A('path',{d:d[0],fill:'none',stroke:HAIR,'stroke-width':8,'stroke-linecap':'round'},head));
  A('circle',{cx:136,cy:218,r:14,fill:ROSE,opacity:.45},head);A('circle',{cx:264,cy:218,r:14,fill:ROSE,opacity:.45},head);
  A('path',{d:'M200 196 Q194 212 204 214',fill:'none',stroke:INK,'stroke-width':4,'stroke-linecap':'round',opacity:.55},head);
  const mg=A('g',{transform:'translate(200 236)'},head);
  const smile=A('path',{d:'M-18 -4 Q0 12 18 -4',fill:'none',...ink(5)},mg);
  const mo=A('ellipse',{cx:0,cy:0,rx:18,ry:6,fill:'#5a1a2e',...ink(5)},mg);
  const tg=A('ellipse',{cx:0,cy:8,rx:10,ry:5,fill:'#ff7b8f'},mg);
  const ra=A('g',{});
  A('path',{d:'M0 0 L0 108',fill:'none',stroke:INK,'stroke-width':64,'stroke-linecap':'round'},ra);A('path',{d:'M0 0 L0 108',fill:'none',stroke:NAVC,'stroke-width':52,'stroke-linecap':'round'},ra);
  A('path',{d:'M-9 130 L-9 186 Q-9 198 2 198 Q13 198 13 186 L13 130 Z',fill:SKIN,...ink(6)},ra);
  A('circle',{cx:2,cy:138,r:27,fill:SKIN,...ink(6)},ra);
  A('rect',{x:-24,y:86,width:52,height:12,rx:5,fill:BUT,...ink(4)},ra);   // bangle
  // arm keyframes: [arrive_time, angle]; angle negative = arm swings out toward the props (left on screen after the mirror)
  const KT=[[.32,-62],[2.28,-100],[3.1,-10],[3.55,-158],[4.4,-126],[5.9,-104],[7.0,-10],[8.72,-102],[9.9,-90],[10.7,-10],[11.0,-112],[13.1,-96],[14.2,-10],[14.5,-124],[16.0,-102],[17.6,-10],[17.9,-96],[19.3,-112],[21.2,-10],[21.65,-108],[23.0,-96],[24.3,-10],[24.6,-112],[26.3,-98],[27.5,-10],[28.0,-84],[29.3,-104],[30.9,-10],[31.2,-104],[33.5,-10],[34.6,-60]];
  const K=[[0,-8]];let pa=-8;KT.forEach(([t,a])=>{const d=Math.max(K[K.length-1][0]+.01,t-.18);K.push([d,pa]);K.push([t,a]);pa=a;});
  const armAt=t=>{if(t<=K[0][0])return K[0][1];for(let i=0;i<K.length-1;i++){if(t<K[i+1][0]){const u=(t-K[i][0])/(K[i+1][0]-K[i][0]);return K[i][1]+(K[i+1][1]-K[i][1])*sm(u);}}return K[K.length-1][1];};
  const BR=[[2.3,.5],[4.3,.5],[8.6,.4],[14.4,.4],[21.5,.4],[27.2,.5],[29.1,.4]];
  const BL=[.9,3.7,6.3,9.5,12.6,15.9,19.0,22.7,25.4,28.7,31.5,33.2];
  CBS.push(t=>{
    const e=E(t);
    const a0=armAt(t);const ang=(a0<-60?Math.max(-168,a0*1.15):a0)+Math.sin(t*2.3)*2;
    ra.setAttribute('transform',`translate(298 334) rotate(${ang.toFixed(2)})`);
    la.setAttribute('transform',`rotate(${(Math.sin(t*1.9)*1.2).toFixed(2)} 96 332)`);
    head.setAttribute('transform',`translate(0 ${(e*2.4+Math.sin(t*3)*.8).toFixed(2)}) rotate(${(Math.sin(t*1.6)*1.3).toFixed(2)} 200 270)`);
    bun.setAttribute('transform',`rotate(${(Math.sin(t*2.6)*2.5+e*2).toFixed(2)} 200 100)`);
    body.setAttribute('transform',`translate(0 ${(Math.sin(t*2.2)*1.6).toFixed(2)})`);
    let bl=1;for(const tb of BL){const d=Math.abs(t-tb-.07);if(d<.07)bl=Math.min(bl,Math.max(.1,d/.07));}
    eyes.forEach(g=>g.setAttribute('transform',`translate(0 188) scale(1 ${bl.toFixed(2)}) translate(0 -188)`));
    let br=0;for(const b of BR)br+=9*trap(t,b[0]-.1,b[0],b[0]+b[1]-.15,b[0]+b[1]);
    brows.forEach(p=>p.setAttribute('transform',`translate(0 ${(-br).toFixed(2)})`));
    const open=e>.07;smile.style.display=open?'none':'block';mo.style.display=open?'block':'none';tg.style.display=(e>.35)?'block':'none';
    mo.setAttribute('rx',(16+9*e).toFixed(2));mo.setAttribute('ry',(3+19*e).toFixed(2));tg.setAttribute('cy',(2+9*e).toFixed(2));
  });
}

function build(){
  const CX=504;
  // ================= A: hook (visible at frame 0): "Cousin ko ad account dena hai?"
  {const g=scene(-1,C1+.6,ORG,true);dots(g,'rgba(11,26,46,.10)');
   title(g,['COUSIN KO','AD ACCOUNT','DENA HAI?'],[CREAM,NAVYD,CREAM],340,{max:130,sh:7,shc:INK}).forEach((n,i)=>bob(n,3,2.6,i*.16));
   // key with tag, swings
   const kw=mk(g,'abs',{left:'120px',top:'830px',width:'360px',height:'330px'});
   const key=icon(kw,10,40,330,165,dKey,{vb:[160,80],sh:8});sway(key,4,2.8);
   const tag=box(kw,70,200,230,86,CREAM,{r:16,b:6,sh:7});
   mk(tag,'abs',{left:'0px',top:'0px',width:'216px',height:'74px',display:'flex',alignItems:'center',justifyContent:'center',fontFamily:DF,fontSize:'34px',color:INK,textAlign:'center',lineHeight:'1'},'AD<br>ACCOUNT');
   mk(kw,'abs',{left:'184px',top:'150px',width:'6px',height:'60px',background:INK});
   bob(kw,5,3.0);
   // cousin's hand reaches in from the left on "Account de doon"
   const hd=mk(g,'abs',{left:'-120px',top:'906px',width:'230px',height:'74px',background:'#e0a77c',border:'6px solid '+INK,borderRadius:'37px',boxShadow:'6px 6px 0 '+INK});
   mk(hd,'abs',{left:'168px',top:'8px',width:'6px',height:'40px',background:'rgba(11,26,46,.3)',borderRadius:'4px'});
   init(hd,{x:-60,o:0});to(hd,Wt('Account'),.1,{o:1},'out');to(hd,Wt('Account'),.45,{x:150},'expo');to(hd,Wt('دے'),.35,{x:120,y:-6},'out');
   to(kw,Wt('دے'),.5,{x:30,r:-9},'expo');
   // speech bubble from the host: "Mera cousin bhi ads chalata hai."
   const bb=bubble(g,110,700,500,128,'Mera cousin bhi|ads chalata hai.',40,'r');
   init(bb,{o:1});
   wrapProps(g);
  }
  // ================= B: "Ruko. Pehle 3 sawal, warna ad money gayi."
  {const g=scene(C1,C2+.6,NAVY);dots(g,'rgba(255,244,224,.07)');
   const t1=T(g,'RUKO.',{x:CX,y:340,w:760,max:150,c:BUT,sh:8,shc:INK});slam(t1,Wt('رکو')-.03,1.3);
   const t2=T(g,'PEHLE 3 SAWAL',{x:CX,y:340+Math.round(fit('RUKO.','400',760,150)*1.05),w:800,max:100,c:CREAM,sh:7,shc:INK});slam(t2,Wt('تین')-.03,1.25);
   const st=icon(g,150,810,230,230,dStop,{sh:9});slam(st,Wt('رکو')+.02,1.5);sway(st,5,.9);off(st,Wt('ورنہ')-.06);
   const ch=[0,1,2].map(i=>{const c=mk(g,'abs',{left:(140+i*112)+'px',top:'1020px',width:'92px',height:'92px',borderRadius:'50%',background:[MINT,BUT,SKY][i],border:'6px solid '+INK,boxShadow:'6px 6px 0 '+INK,fontFamily:DF,fontSize:'52px',color:INK,display:'flex',alignItems:'center',justifyContent:'center'},String(i+1));pop(c,Wt('questions')-.16+i*.17,.4);bob(c,3,2.2,i*.2);return c;});
   // coins fall and vanish on "ad money gayi"
   [0,1,2].forEach(i=>{const co=icon(g,170+i*100,760,84,84,dCoin,{sh:6});init(co,{o:0,y:0});const t0=Wt('ad')-.02+i*.09;to(co,t0,.05,{o:1},'out');to(co,t0,.75,{y:360+i*20,r:i%2?-60:60},'in');to(co,Wt('گئی')+.05,.25,{o:0},'soft');});
   wrapProps(g);
  }
  // ================= C: 1. NAAM
  {const g=scene(C2,C3+.6,MINT);dots(g,'rgba(11,26,46,.09)');
   const n1=T(g,'1. NAAM',{x:CX,y:340,w:760,max:150,c:CREAM,sh:8,shc:INK});slam(n1,C2+.2,1.3);
   const s1=sub(g,'ACCOUNT KIS KE NAAM PAR?',340+170,NAVYD,{max:44});slam(s1,Wt('account',0)-.02,1.15);
   const p1=pill(g,'AD ACCOUNT',120,700,350,66,NAVY,CREAM,30);pop(p1,Wt('account',0)+.05,.7);
   const c1=box(g,120,790,380,200,CREAM,{r:24,b:7,sh:10});pop(c1,Wt('میرے',0)-.02,.7);bob(c1,3,2.8);
   icon(c1,18,22,92,92,dShop,{flat:true});
   mk(c1,'abs',{left:'122px',top:'26px',width:'250px',height:'120px',display:'flex',flexDirection:'column',justifyContent:'center',fontFamily:DF,fontSize:'38px',lineHeight:'1.05',color:INK},'MERA<br>BUSINESS');
   mk(c1,'abs',{left:'18px',top:'128px',width:'300px',fontFamily:BF,fontWeight:'800',fontSize:'26px',color:NAVY,letterSpacing:'.04em'},'NAAM PAR ACCOUNT');
   const tk=mk(g,'abs',{left:'430px',top:'760px',width:'84px',height:'84px',borderRadius:'50%',background:GREEN,border:'6px solid '+INK,boxShadow:'6px 6px 0 '+INK});icon(tk,2,2,68,68,dTick,{flat:true});slam(tk,Wt('نام',1)+.0,1.5);
   // arrow business -> cousin, cousin gets access only
   const ar=svgLayer(g,{left:'250px',top:'990px',width:'60px',height:'60px'},60,60);svgEl(ar.svg,'path',{d:'M30 4 L30 46 M10 28 L30 52 L50 28',fill:'none',...sk(9)});pop(ar.node,Wt('Cousin',0)-.05,.5);
   const c2=pill(g,'COUSIN: SIRF ACCESS',120,1062,350,70,BUT,INK,26);slam(c2,Wt('Cousin',0),1.3);bob(c2,3,2.4,.3);
   wrapProps(g);
  }
  // ================= D: 2. DEKHNA
  {const g=scene(C3,C4+.6,BUT);dots(g,'rgba(11,26,46,.08)');
   const n1=T(g,'2. DEKHNA',{x:CX,y:340,w:760,max:150,c:CREAM,sh:8,shc:INK});slam(n1,C3+.2,1.3);
   const s1=sub(g,'KHUD RESULTS DEKH SAKOON?',340+170,NAVYD,{max:44});slam(s1,Wt('کیا')-.02,1.15);
   // ads manager mock (illustrative)
   const dm=box(g,120,700,350,262,CREAM,{r:20,b:7,sh:10});pop(dm,Wt('کیا')+.1,.8);bob(dm,2,3,.1);
   mk(dm,'abs',{left:'0px',top:'0px',width:'336px',height:'52px',background:NAVY,borderRadius:'12px 12px 0 0',color:CREAM,fontFamily:BF,fontWeight:'800',fontSize:'26px',display:'flex',alignItems:'center',paddingLeft:'16px'},'ADS MANAGER');
   [['LEADS',130,MINT],['SPEND',100,ORG],['CTR',160,SKYD]].forEach(([lb,hh,col],i)=>{const bx=20+i*104;
     const bar=mk(dm,'abs',{left:bx+'px',top:(240-hh-10)+'px',width:'80px',height:hh+'px',background:col,border:'5px solid '+INK,borderRadius:'8px 8px 0 0',transformOrigin:'50% 100%'});init(bar,{sy:.02});to(bar,Wt('results')+i*.12,.5,{sy:1},'expo');
     mk(dm,'abs',{left:(bx-6)+'px',top:'226px',width:'92px',textAlign:'center',fontFamily:BF,fontWeight:'800',fontSize:'16px',color:INK},lb);});
   const il=mk(g,'abs',{left:'120px',top:'976px',width:'350px',fontFamily:BF,fontWeight:'700',fontSize:'22px',color:NAVYD},'Illustrative sample');pop(il,Wt('کیا')+.12,.9);
   const ey=icon(g,396,664,96,76,dEye,{vb:[100,100],sh:6});slam(ey,Wt('خود')-.02,1.4);bob(ey,3,2.2);
   // screenshot phone, crossed out
   const ph=icon(g,128,1010,100,104,dPhone,{sh:6});slam(ph,Wt('Screenshot'),1.4);
   const cr=mk(g,'abs',{left:'110px',top:'1004px',width:'140px',height:'120px',borderRadius:'60px',border:'7px solid '+RED});cr.style.background='transparent';
   const xx=icon(g,150,1022,64,64,s=>{svgEl(s,'path',{d:'M12 12 L88 88 M88 12 L12 88',fill:'none',stroke:RED,'stroke-width':18,'stroke-linecap':'round'});},{flat:true});
   slam(xx,Wt('نہیں',0),1.5);slam(cr,Wt('نہیں',0),1.3);
   // mera apna access
   const ma=pill(g,'MERA APNA ACCESS',262,1036,214,74,GREEN,CREAM,22);slam(ma,Wt('اپنا'),1.3);
   const hl=mk(g,'abs',{left:'108px',top:'688px',width:'374px',height:'286px',border:'8px solid '+RED,borderRadius:'28px',background:'transparent'});between(hl,Wt('Ads')-.05,Wt('access',1)+.2);
   wrapProps(g);
  }
  // ================= E: 3. KHARCH
  {const g=scene(C4,C5+.6,SKY);dots(g,'rgba(11,26,46,.08)');
   const n1=T(g,'3. KHARCH',{x:CX,y:340,w:760,max:150,c:CREAM,sh:8,shc:INK});slam(n1,C4+.2,1.3);
   const s1=sub(g,'PAISA KAHAN SE KATTA HAI?',340+170,NAVYD,{max:44});slam(s1,Wt('پیسہ')-.02,1.15);
   // payment card (div), coin flies into it
   const cd=box(g,120,712,350,206,ROSE,{r:22,b:7,sh:10});pop(cd,Wt('Payment')-.1,.7);bob(cd,3,2.8);
   mk(cd,'abs',{left:'0px',top:'38px',width:'336px',height:'40px',background:INK});
   mk(cd,'abs',{left:'22px',top:'108px',width:'62px',height:'44px',background:BUT,border:'5px solid '+INK,borderRadius:'8px'});
   mk(cd,'abs',{left:'22px',top:'160px',width:'290px',fontFamily:DF,fontSize:'30px',color:CREAM,letterSpacing:'.08em'},'PAYMENT');
   const co=icon(g,140,780,80,80,dCoin,{sh:6});init(co,{o:0});to(co,Wt('پیسہ'),.08,{o:1},'out');to(co,Wt('پیسہ')+.05,.8,{x:160,y:50,s:.6},'inout');to(co,Wt('کٹتا')+.1,.2,{o:0},'soft');
   const lk=pill(g,'MERA CONTROL',200,946,270,72,CREAM,INK,26);slam(lk,Wt('control'),1.35);
   const lki=icon(g,120,934,64,86,dLock,{sh:6});slam(lki,Wt('control')-.03,1.5);
   // limit slider
   const sb=box(g,120,1040,350,92,CREAM,{r:22,b:6,sh:8});pop(sb,Wt('Limit')-.1,.8);
   mk(sb,'abs',{left:'22px',top:'56px',width:'290px',height:'10px',background:GREY,borderRadius:'6px',border:'3px solid '+INK});
   const fl=mk(sb,'abs',{left:'22px',top:'56px',width:'20px',height:'10px',background:MINTD,borderRadius:'6px'});
   const hdl=mk(sb,'abs',{left:'22px',top:'42px',width:'36px',height:'36px',borderRadius:'50%',background:ORG,border:'5px solid '+INK});
   mk(sb,'abs',{left:'22px',top:'8px',fontFamily:DF,fontSize:'24px',color:INK},'BUDGET LIMIT');
   CBS.push(t=>{const k=EASE.expo(clamp((t-Wt('Limit'))/.7));const x=22+k*226;hdl.style.left=(x-4)+'px';fl.style.width=(x-18)+'px';});
   const flag=mk(sb,'abs',{left:'258px',top:'40px',width:'6px',height:'44px',background:INK});pop(flag,Wt('Limit')+.5,.6);
   const tk=mk(g,'abs',{left:'400px',top:'1000px',width:'84px',height:'84px',borderRadius:'50%',background:GREEN,border:'6px solid '+INK,boxShadow:'6px 6px 0 '+INK});icon(tk,2,2,68,68,dTick,{flat:true});slam(tk,Wt('میری'),1.5);
   wrapProps(g);
  }
  // ================= F: takeaway
  {const g=scene(C5,C6+.6,ROSE);dots(g,'rgba(11,26,46,.08)');
   const tl=title(g,['COUSIN ACHHA','HO SAKTA HAI.'],[CREAM,BUT],340,{max:104,sh:7});slam(tl[0],Wt('Cousin',1)-.02,1.3);slam(tl[1],Wt('اچھا')+.0,1.25);
   const p=pill(g,'SAWAL PHIR BHI',120,610,520,88,NAVY,CREAM,44,DF);slam(p,Wt('سوال'),1.35);
   const cl=box(g,120,722,380,264,CREAM,{r:22,b:7,sh:10});pop(cl,Wt('سوال')+.1,.8);
   [['1','NAAM'],['2','DEKHNA'],['3','KHARCH']].forEach(([n,lb],i)=>{
     const r=mk(cl,'abs',{left:'16px',top:(16+i*80)+'px',width:'304px',height:'66px',display:'flex',alignItems:'center'});
     mk(r,'abs',{left:'0px',top:'6px',width:'52px',height:'52px',borderRadius:'50%',background:[MINT,BUT,SKY][i],border:'5px solid '+INK,fontFamily:DF,fontSize:'30px',color:INK,display:'flex',alignItems:'center',justifyContent:'center'},n);
     mk(r,'abs',{left:'66px',top:'0px',height:'66px',display:'flex',alignItems:'center',fontFamily:DF,fontSize:'34px',color:INK},lb);
     const t=mk(r,'abs',{left:'296px',top:'4px',width:'56px',height:'56px',borderRadius:'50%',background:GREEN,border:'5px solid '+INK});icon(t,1,1,44,44,dTick,{flat:true});slam(t,Wt('پھر')+i*.28,1.6);});
   const a1=pill(g,'HAMARA ADVICE',130,1004,360,64,BUT,INK,26);slam(a1,Wt('advice'),1.3);init(a1,{r:-3});
   const a2=pill(g,"NOT META'S RULE",130,1082,360,64,CREAM,INK,26);slam(a2,Wt('Meta'),1.3);init(a2,{r:2});
   wrapProps(g);
  }
  // ================= G: end card (C6 to END)
  {const g=scene(C6,END+2,'#070b1f');
   to(g,C6,END-C6+2,{s:1.04},'lin');
   const lg=document.createElement('img');lg.src='logo.png';lg.style.cssText='position:absolute;left:380px;top:300px;width:320px;height:auto';g.appendChild(lg);bob(lg,5,3.0);
   const y1=T(g,'YEH US DOST KO',{x:CX,y:600,w:760,max:64,c:BUT,sh:4,shc:'#000'});slam(y1,Wt('یہ',1),1.2);
   const s1=T(g,'SEND',{x:CX,y:680,w:700,size:210,c:CREAM,sh:10,shc:ORGD});slam(s1,Wt('send'),1.3);bob(s1,3,2.6);
   const s2=T(g,'KAR DEIN',{x:CX,y:920,w:700,size:fit('KAR DEIN','400',700,130),c:BUT,sh:7,shc:ORGD});slam(s2,Wt('کریں'),1.25);bob(s2,3,2.6,.3);
   const gp=pill(g,'jo ads kisi ko dene wala hai',CX-330,1090,660,76,ORG,INK,30);gp.style.border='6px solid #fff';gp.style.boxShadow='none';rise(gp,Wt('جو'),30);
   const c1=T(g,'nexovamedia1@gmail.com',{x:CX,y:1210,w:800,size:fit('nexovamedia1@gmail.com','700',780,50,BF),fam:BF,wt:'700',c:CREAM});rise(c1,Wt('ads',1)+.1,16);
   const c2=T(g,'+92 322 2614169',{x:CX,y:1272,w:800,size:fit('nexovamedia1@gmail.com','700',780,50,BF),fam:BF,wt:'700',c:BUT});rise(c2,Wt('ads',1)+.25,16);
  }
  // ================= persistent layer: counter, boxes, host, skit tag (visible A to F)
  {const HL=mk(S,'abs',{left:'0px',top:'0px',width:'1080px',height:'1920px'});to(HL,C6-.02,.16,{o:0},'soft');
   host(HL,700,740,1.3);
   // shop counter drawn over the host (she stands behind it)
   mk(HL,'abs',{left:'0px',top:'1290px',width:'1080px',height:'630px',background:NAVYD,borderTop:'6px solid '+INK});
   mk(HL,'abs',{left:'30px',top:'1276px',width:'1020px',height:'38px',background:'#e9b46d',border:'6px solid '+INK,borderRadius:'12px'});
   mk(HL,'abs',{left:'330px',top:'1332px',width:'420px',height:'56px',display:'flex',alignItems:'center',justifyContent:'center',fontFamily:DF,fontSize:'40px',letterSpacing:'.2em',color:'rgba(255,244,224,.3)'},'DUKAAN');
   [0,1,2].forEach(i=>{const d=mk(HL,'abs',{left:(50+i*332)+'px',top:'1410px',width:'300px',height:'210px',background:NAVY,border:'6px solid '+INK,borderRadius:'18px'});
     mk(d,'abs',{left:'110px',top:'86px',width:'80px',height:'26px',background:BUTD,border:'5px solid '+INK,borderRadius:'13px'});});
   const tg=mk(HL,'abs',{left:'120px',top:'294px',height:'44px',padding:'0 20px',background:'rgba(11,26,46,.82)',borderRadius:'22px',color:CREAM,fontFamily:BF,fontWeight:'800',fontSize:'22px',display:'flex',alignItems:'center',whiteSpace:'nowrap'},'Skit. Not a real client.');
  }
  renderAt(0);
}
Promise.all([document.fonts.load('400 100px "Archivo Black"'),document.fonts.load('800 28px "DM Sans"'),document.fonts.load('700 28px "DM Sans"')]).then(()=>{
  const lg=new Image();lg.onload=lg.onerror=()=>{build();window.__ready=true;};lg.src='logo.png';});

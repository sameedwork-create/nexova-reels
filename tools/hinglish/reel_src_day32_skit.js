// Day 32 VECTOR skit (Hinglish): "Competitor ka ad copy kar do?" Meta Ad Library. Analyst host (braid, headphones, tomato cardigan) on the LEFT,
// props on the RIGHT (x 430 to 888), slat-sweep transitions (five coloured bars sweep across), Bitter 900 + Inter 800,
// aubergine / lilac / lime / tomato palette. Placeholders __WORDS__, __ENV__, __CUTS__ are filled by build_day32.py.
const INK='#1b1033',LIL='#c9b6ff',LILD='#9b7df0',LIME='#c6f432',LIMED='#8db300',TOM='#ff5a4e',TOMD='#d63c31',CREAM='#fff8ea',GOLD='#ffcf33',GOLDD='#e0a800',SKY='#9fe3ff',SKYD='#4fb6e6',PLUM='#3a1f6e',GREY='#cfc6e6',GREEN='#2fc77a',RED='#ff3b3b',SKIN='#d9a07a',HAIR='#1a0f12';
const DF='Bitter',BF='Inter';
const WORDS=__WORDS__;
const ENV=__ENV__;
const [C1,C2,C3,C4,C5,C6,END]=__CUTS__;
const SW=.26;   // slat sweep: bars cover the screen SW seconds after the sweep starts
const cvs=document.createElement('canvas').getContext('2d');
function fit(txt,wt,maxW,maxS,fam=DF){cvs.font=wt+' 100px "'+fam+'"';return Math.min(maxS,Math.floor(100*maxW/cvs.measureText(txt).width));}
function Wt(w,n=0){let c=0;for(const x of WORDS){if(x[0]===w){if(c===n)return x[1];c++;}}throw new Error('no word '+w+' '+n);}
const E=t=>ENV[Math.max(0,Math.min(ENV.length-1,Math.round(t*30)))];
const sm=x=>x*x*(3-2*x);
function trap(t,a,b,c,d){if(t<=a||t>=d)return 0;if(t<b)return sm((t-a)/(b-a));if(t<=c)return 1;return 1-sm((t-c)/(d-c));}
function T(par,str,o){const w=o.w||760,wt=o.wt||'900',fam=o.fam||DF;const sz=o.size||fit(str,wt,w,o.max||140,fam);
  const n=mk(par,'abs',{left:(o.x-w/2)+'px',top:o.y+'px',width:w+'px',textAlign:o.al||'center',fontFamily:fam,fontWeight:wt,fontSize:sz+'px',lineHeight:String(o.lh||1.06),color:o.c||INK,whiteSpace:'nowrap',textShadow:o.sh?`${o.sh}px ${o.sh}px 0 ${o.shc||INK}`:'none'},str);n._sz=sz;return n;}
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
function pill(par,txt,x,y,w,h,bg,fg,fs,fam){fam=fam||BF;return mk(par,'abs',{left:x+'px',top:y+'px',width:w+'px',height:h+'px',background:bg,border:'6px solid '+INK,borderRadius:(h/2)+'px',boxShadow:'7px 7px 0 '+INK,color:fg,fontFamily:fam,fontWeight:fam===DF?'900':'800',fontSize:(fs||fit(txt,fam===DF?'900':'800',w-40,40,fam))+'px',display:'flex',alignItems:'center',justifyContent:'center',whiteSpace:'nowrap'},txt);}
// ---- icon drawers (100 x 100)
const dBag=s=>{svgEl(s,'path',{d:'M34 34 Q34 8 50 8 Q66 8 66 34',fill:'none',...sk(7)});svgEl(s,'path',{d:'M18 32 L82 32 L90 94 L10 94 Z',fill:GOLD,...sk(7)});svgEl(s,'circle',{cx:36,cy:48,r:5,fill:INK});svgEl(s,'circle',{cx:64,cy:48,r:5,fill:INK});};
const dSpeech=s=>{svgEl(s,'path',{d:'M8 14 Q8 6 16 6 L84 6 Q92 6 92 14 L92 60 Q92 68 84 68 L50 68 L26 92 L28 68 L16 68 Q8 68 8 60 Z',fill:CREAM,...sk(7)});svgEl(s,'path',{d:'M24 26 L76 26 M24 44 L58 44',fill:'none',...sk(7)});};
const dTag=s=>{svgEl(s,'path',{d:'M8 50 L50 8 L92 8 L92 50 L50 92 Z',fill:TOM,...sk(7)});svgEl(s,'circle',{cx:74,cy:26,r:7,fill:CREAM,...sk(4)});};
const dBtn=s=>{svgEl(s,'rect',{x:4,y:22,width:92,height:44,rx:22,fill:LIME,...sk(7)});svgEl(s,'path',{d:'M26 44 L74 44',fill:'none',...sk(7)});svgEl(s,'path',{d:'M62 50 L62 98 L74 86 L84 106 L92 102 L82 82 L98 80 Z',fill:CREAM,...sk(5)});};
const dMag=s=>{svgEl(s,'circle',{cx:40,cy:40,r:28,fill:'rgba(159,227,255,.55)',...sk(8)});svgEl(s,'path',{d:'M61 61 L92 92',fill:'none',...sk(13)});svgEl(s,'path',{d:'M28 30 Q34 22 44 22',fill:'none',stroke:CREAM,'stroke-width':6,'stroke-linecap':'round'});};
const dTick=s=>{svgEl(s,'path',{d:'M18 52 L42 76 L84 26',fill:'none',stroke:CREAM,'stroke-width':14,'stroke-linecap':'round','stroke-linejoin':'round'});};
const dCross=s=>{svgEl(s,'path',{d:'M16 16 L84 84 M84 16 L16 84',fill:'none',stroke:RED,'stroke-width':16,'stroke-linecap':'round'});};
const dBook=s=>{svgEl(s,'path',{d:'M8 18 Q30 8 50 20 Q70 8 92 18 L92 82 Q70 72 50 84 Q30 72 8 82 Z',fill:CREAM,...sk(7)});svgEl(s,'path',{d:'M50 20 L50 84',fill:'none',...sk(6)});svgEl(s,'path',{d:'M18 36 Q30 32 40 38 M18 52 Q30 48 40 54 M60 38 Q70 32 82 36 M60 54 Q70 48 82 52',fill:'none',...sk(5)});};
const dStop=s=>{svgEl(s,'path',{d:'M32 4 L68 4 L96 32 L96 68 L68 96 L32 96 L4 68 L4 32 Z',fill:RED,...sk(8)});svgEl(s,'path',{d:'M50 22 L50 58',fill:'none',stroke:CREAM,'stroke-width':14,'stroke-linecap':'round'});svgEl(s,'circle',{cx:50,cy:76,r:8,fill:CREAM});};
const dPlant=s=>{svgEl(s,'path',{d:'M50 60 Q20 50 12 14 Q44 20 50 60 Z',fill:GREEN,...sk(6)});svgEl(s,'path',{d:'M50 60 Q80 46 90 10 Q56 18 50 60 Z',fill:LIMED,...sk(6)});svgEl(s,'path',{d:'M26 62 L74 62 L68 98 L32 98 Z',fill:TOM,...sk(7)});};
// ---- scenes: ink-edged colour field; transitions are the slat sweeps layered on top (see end of build)
function scene(tin,tout,bg,first){
  const g=mk(S,'abs',{left:'0px',top:'0px',width:'1080px',height:'1920px'});
  mk(g,'abs',{left:'0px',top:'0px',width:'1080px',height:'1920px',background:bg});
  if(first){to(g,tout,.001,{o:0},'lin');return g;}
  cut(g,tin,tout);return g;}
function dots(g,col){mk(g,'abs',{left:'0px',top:'0px',width:'1080px',height:'1920px',backgroundImage:`radial-gradient(${col} 5px, transparent 6px)`,backgroundSize:'58px 58px',backgroundPosition:'14px 14px'});}
function title(g,lines,cols,y0,o={}){const w=o.w||770;const sz=Math.min(o.max||112,...lines.map(s=>fit(s,'900',w,o.max||112)));
  return lines.map((s,i)=>T(g,s,{x:504,y:y0+Math.round(i*sz*1.04),w:w+60,size:sz,c:cols[i],sh:o.sh||6,shc:o.shc||INK}));}
// ---- generic competitor / own ad card (illustrative)
function adCard(par,x,y,w,h,name,band,o={}){
  const c=box(par,x,y,w,h,CREAM,{r:20,b:7,sh:o.sh==null?10:o.sh});
  const bn=mk(c,'abs',{left:'0px',top:'0px',width:(w-14)+'px',height:'66px',background:band,borderRadius:'13px 13px 0 0',borderBottom:'6px solid '+INK,display:'flex',alignItems:'center',justifyContent:'center',fontFamily:DF,fontWeight:'900',fontSize:fit(name,'900',w-60,34)+'px',color:o.fg||INK,whiteSpace:'nowrap'},name);
  icon(c,(w-14)/2-60,86,120,120,dBag,{flat:true});
  mk(c,'abs',{left:'0px',top:'218px',width:(w-14)+'px',textAlign:'center',fontFamily:DF,fontWeight:'900',fontSize:'46px',color:INK,lineHeight:'1'},o.head||'BIG SALE');
  mk(c,'abs',{left:'30px',top:'286px',width:(w-74)+'px',height:'14px',background:GREY,borderRadius:'7px'});
  mk(c,'abs',{left:'30px',top:'314px',width:(w-134)+'px',height:'14px',background:GREY,borderRadius:'7px'});
  const bt=mk(c,'abs',{left:((w-14)/2-82)+'px',top:(h-14-78)+'px',width:'164px',height:'54px',background:o.btn||TOM,border:'5px solid '+INK,borderRadius:'27px',display:'flex',alignItems:'center',justifyContent:'center',fontFamily:BF,fontWeight:'800',fontSize:'24px',color:CREAM},o.btnTxt||'ORDER NOW');
  c._name=bn;c._btn=bt;return c;}
// ---- the host: analyst with braid and headphones (un-mirrored, on the left, arm swings out to the props on the right)
function host(par,hx,hy,sc){
  const L=svgLayer(par,{left:hx+'px',top:hy+'px',width:'400px',height:'600px'},400,600);
  const root=svgEl(L.svg,'g',{transform:`scale(${sc})`});
  const ink=(w=6)=>({stroke:INK,'stroke-width':w,'stroke-linejoin':'round','stroke-linecap':'round'});
  const A=(tag,at,p=root)=>svgEl(p,tag,at);
  const la=A('g',{});A('path',{d:'M96 332 L90 540',fill:'none',stroke:INK,'stroke-width':64,'stroke-linecap':'round'},la);A('path',{d:'M96 332 L90 540',fill:'none',stroke:TOM,'stroke-width':52,'stroke-linecap':'round'},la);
  const body=A('g',{});
  A('rect',{x:178,y:226,width:44,height:74,rx:12,fill:SKIN,...ink()},body);
  A('path',{d:'M66 560 L66 352 Q66 298 128 288 L176 280 Q200 300 224 280 L272 288 Q334 298 334 352 L334 560 Z',fill:TOM,...ink()},body);
  A('path',{d:'M172 282 L200 340 L228 282 Z',fill:CREAM,...ink(5)},body);
  A('path',{d:'M200 340 L200 560',fill:'none',stroke:TOMD,'stroke-width':6},body);
  A('circle',{cx:172,cy:410,r:7,fill:CREAM,...ink(3)},body);A('circle',{cx:172,cy:470,r:7,fill:CREAM,...ink(3)},body);
  const br=A('g',{});   // braid over the left shoulder
  A('path',{d:'M132 150 Q76 230 96 330 Q108 400 96 470',fill:'none',stroke:INK,'stroke-width':50,'stroke-linecap':'round'},br);
  A('path',{d:'M132 150 Q76 230 96 330 Q108 400 96 470',fill:'none',stroke:HAIR,'stroke-width':38,'stroke-linecap':'round'},br);
  [[92,250],[96,300],[102,350],[102,400],[98,448]].forEach(([x,y])=>A('path',{d:`M${x-16} ${y} Q${x} ${y+16} ${x+16} ${y}`,fill:'none',stroke:'#4a2f3a','stroke-width':5,'stroke-linecap':'round'},br));
  A('ellipse',{cx:96,cy:476,rx:22,ry:12,fill:LIME,...ink(5)},br);
  const head=A('g',{});
  A('ellipse',{cx:200,cy:182,rx:80,ry:90,fill:SKIN,...ink()},head);
  A('path',{d:'M118 172 Q108 78 200 72 Q292 78 282 172 Q262 118 200 116 Q142 118 118 172 Z',fill:HAIR,...ink()},head);
  A('path',{d:'M104 190 Q96 56 200 52 Q304 56 296 190',fill:'none',stroke:INK,'stroke-width':20,'stroke-linecap':'round'},head);
  A('path',{d:'M104 190 Q96 56 200 52 Q304 56 296 190',fill:'none',stroke:GOLD,'stroke-width':9,'stroke-linecap':'round'},head);
  [112,288].forEach(x=>{A('rect',{x:x-20,y:166,width:40,height:62,rx:18,fill:PLUM,...ink(6)},head);A('rect',{x:x-8,y:178,width:16,height:38,rx:8,fill:LILD},head);});
  const eyes=[168,232].map(x=>{const g=A('g',{},head);A('ellipse',{cx:x,cy:190,rx:10,ry:14,fill:INK},g);A('circle',{cx:x+3,cy:184,r:4,fill:CREAM},g);return g;});
  const brows=[['M142 156 Q166 142 192 152'],['M208 152 Q234 142 258 156']].map(d=>A('path',{d:d[0],fill:'none',stroke:HAIR,'stroke-width':9,'stroke-linecap':'round'},head));
  A('circle',{cx:140,cy:220,r:14,fill:TOM,opacity:.4},head);A('circle',{cx:260,cy:220,r:14,fill:TOM,opacity:.4},head);
  A('path',{d:'M200 196 Q194 212 204 214',fill:'none',stroke:INK,'stroke-width':4,'stroke-linecap':'round',opacity:.55},head);
  const mg=A('g',{transform:'translate(200 238)'},head);
  const smile=A('path',{d:'M-18 -4 Q0 12 18 -4',fill:'none',...ink(5)},mg);
  const mo=A('ellipse',{cx:0,cy:0,rx:18,ry:6,fill:'#5a1a2e',...ink(5)},mg);
  const tg=A('ellipse',{cx:0,cy:8,rx:10,ry:5,fill:'#ff7b8f'},mg);
  const ra=A('g',{});
  A('path',{d:'M0 0 L0 108',fill:'none',stroke:INK,'stroke-width':64,'stroke-linecap':'round'},ra);A('path',{d:'M0 0 L0 108',fill:'none',stroke:TOM,'stroke-width':52,'stroke-linecap':'round'},ra);
  A('path',{d:'M-9 130 L-9 186 Q-9 198 2 198 Q13 198 13 186 L13 130 Z',fill:SKIN,...ink(6)},ra);
  A('circle',{cx:2,cy:138,r:27,fill:SKIN,...ink(6)},ra);
  A('rect',{x:-24,y:88,width:52,height:12,rx:5,fill:GOLD,...ink(4)},ra);
  // arm keyframes [arrive_time, angle]: negative angle swings the arm out to the props on the right; -160 = stop hand
  const KT=[[2.45,-165],[3.4,-10],[8.9,-112],[10.0,-112],[10.3,-10],[13.5,-96],[16.5,-112],[19.4,-100],[22.4,-86],[25.45,-10],[26.0,-84],[29.2,-10],[30.3,-122],[32.2,-10]];
  const K=[[0,-8]];let pa=-8;KT.forEach(([t,a])=>{const d=Math.max(K[K.length-1][0]+.01,t-.18);K.push([d,pa]);K.push([t,a]);pa=a;});
  const armAt=t=>{if(t<=K[0][0])return K[0][1];for(let i=0;i<K.length-1;i++){if(t<K[i+1][0]){const u=(t-K[i][0])/(K[i+1][0]-K[i][0]);return K[i][1]+(K[i+1][1]-K[i][1])*sm(u);}}return K[K.length-1][1];};
  const BR=[[2.3,.6],[7.1,.5],[13.4,.4],[16.5,.4],[25.9,.4],[30.0,.5]];
  const BL=[.9,3.9,6.1,9.5,12.6,15.9,19.0,22.7,25.4,28.7,31.5,33.2];
  CBS.push(t=>{
    const e=E(t);
    const a0=armAt(t);const ang=a0+Math.sin(t*2.3)*2;
    ra.setAttribute('transform',`translate(298 334) rotate(${ang.toFixed(2)})`);
    la.setAttribute('transform',`rotate(${(Math.sin(t*1.9)*1.2).toFixed(2)} 96 332)`);
    head.setAttribute('transform',`translate(0 ${(e*2.4+Math.sin(t*3)*.8).toFixed(2)}) rotate(${(Math.sin(t*1.6)*1.3).toFixed(2)} 200 270)`);
    br.setAttribute('transform',`rotate(${(Math.sin(t*2.6)*2.2+e*1.6).toFixed(2)} 132 150)`);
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
  // ================= A: hook (visible at frame 0): "Competitor ka ad copy kar do?"
  {const g=scene(-1,C1,LIME,true);dots(g,'rgba(27,16,51,.10)');
   title(g,['COMPETITOR KA','AD COPY','KAR DO?'],[INK,TOMD,INK],330,{max:126,sh:7}).forEach((n,i)=>bob(n,3,2.6,i*.16));
   // ghost copy slides out behind the original on "copy kar do" (created first so it sits under the card)
   const gh=box(g,RX+8,690,RW-16,430,GREY,{r:20,b:7,sh:0});init(gh,{o:0});to(gh,Wt('copy'),.05,{o:1},'out');to(gh,Wt('copy'),.5,{x:34,y:30},'expo');
   const ad0=adCard(g,RX+8,690,RW-16,430,'UNKI DUKAAN',TOM,{fg:CREAM});bob(ad0,3,3.0);
   const il=mk(g,'abs',{left:(RX+8)+'px',top:'1130px',width:'440px',fontFamily:BF,fontWeight:'800',fontSize:'24px',color:INK},'Illustrative sample');
   // keycaps CTRL + C, C presses on "copy"
   const kc=(txt,x,w)=>{const k=mk(g,'abs',{left:x+'px',top:'1170px',width:w+'px',height:'70px',background:CREAM,border:'6px solid '+INK,borderRadius:'14px',boxShadow:'0 8px 0 '+INK,display:'flex',alignItems:'center',justifyContent:'center',fontFamily:BF,fontWeight:'800',fontSize:'30px',color:INK},txt);return k;};
   const k1=kc('CTRL',RX+90,130),k2=kc('C',RX+240,86);
   init(k2,{y:0});to(k2,Wt('copy')-.03,.07,{y:8},'out');to(k2,Wt('copy')+.1,.15,{y:0},'out');
   const pl=pill(g,'EK MINUTE!',130,700,300,70,TOM,CREAM,34,DF);slam(pl,Wt('ایک')-.02,1.35);init(pl,{r:-4});
   const st=icon(g,176,590,92,92,dStop,{sh:7});slam(st,Wt('ایک')+.02,1.5);sway(st,5,.9);
  }
  // ================= B: "Copy karenge to unka naam bhi saath aa jayega"
  {const g=scene(C1,C2,LIL);dots(g,'rgba(27,16,51,.09)');
   const t1=title(g,['UNKA NAAM','BHI COPY HOGA'],[INK,CREAM],330,{max:116,sh:7});slam(t1[0],Wt('Copy',0)-.02,1.3);slam(t1[1],Wt('ان')-.05,1.25);
   const orig=adCard(g,RX+8,690,RW-16,430,'UNKI DUKAAN',TOM,{fg:CREAM,sh:0});orig.style.opacity='.55';
   const cp=adCard(g,RX+34,720,RW-16,430,'UNKI DUKAAN',TOM,{fg:CREAM});pop(cp,Wt('Copy',0)+.05,.8);bob(cp,3,3.0);
   // red circle on the competitor's name on "naam"
   const rc=mk(g,'abs',{left:(RX+52)+'px',top:'734px',width:(RW-52)+'px',height:'80px',border:'8px solid '+RED,borderRadius:'44px',background:'transparent'});slam(rc,Wt('نام',0)-.03,1.5);
   const sp=pill(g,'UNKA NAAM!',RX+40,1190,330,70,RED,CREAM,34,DF);slam(sp,Wt('نام',0)+.12,1.5);init(sp,{r:-5});
   const ar=icon(g,RX+384,1170,60,84,s=>{svgEl(s,'path',{d:'M50 6 L50 74 M24 50 L50 82 L76 50',fill:'none',...sk(11)});},{sh:5});pop(ar,Wt('ساتھ')-.02,.5);
   const il=mk(g,'abs',{left:(RX+8)+'px',top:'652px',width:'300px',fontFamily:BF,fontWeight:'800',fontSize:'22px',color:INK},'Illustrative sample');
  }
  // ================= C: Meta Ad Library (sourced sentence)
  {const g=scene(C2,C3,CREAM);dots(g,'rgba(27,16,51,.07)');
   const t1=title(g,['META','AD LIBRARY'],[TOMD,INK],330,{max:128,sh:7});slam(t1[0],Wt('Meta',0)-.02,1.3);slam(t1[1],Wt('Meta',1)-.02,1.25);
   // browser window with search bar and four result tiles (illustrative)
   const bw=box(g,RX,600,RW,286,'#ffffff',{r:20,b:7,sh:9});pop(bw,Wt('products')-.1,.8);bob(bw,2,3.2,.1);
   mk(bw,'abs',{left:'0px',top:'0px',width:(RW-14)+'px',height:'42px',background:LILD,borderRadius:'13px 13px 0 0',borderBottom:'5px solid '+INK});
   [0,1,2].forEach(i=>mk(bw,'abs',{left:(14+i*24)+'px',top:'12px',width:'14px',height:'14px',borderRadius:'50%',background:[TOM,GOLD,LIME][i],border:'3px solid '+INK}));
   const sb=mk(bw,'abs',{left:'14px',top:'54px',width:(RW-42)+'px',height:'46px',background:CREAM,border:'5px solid '+INK,borderRadius:'23px'});
   icon(sb,6,2,34,34,dMag,{flat:true});
   const qs=mk(sb,'abs',{left:'48px',top:'0px',width:'330px',height:'36px',fontFamily:BF,fontWeight:'800',fontSize:'24px',color:INK,display:'flex',alignItems:'center'},'');
   typeText(qs,'UNKI DUKAAN',Wt('پر')-.05,14);
   [[0,0,LILD],[1,0,GOLD],[0,1,SKY],[1,1,TOM]].forEach(([cx,cy,col],i)=>{
     const tl=mk(bw,'abs',{left:(14+cx*212)+'px',top:(112+cy*84)+'px',width:'204px',height:'74px',background:CREAM,border:'5px solid '+INK,borderRadius:'12px'});
     mk(tl,'abs',{left:'8px',top:'8px',width:'44px',height:'44px',background:col,border:'4px solid '+INK,borderRadius:'8px'});
     mk(tl,'abs',{left:'62px',top:'10px',width:'110px',height:'10px',background:GREY,borderRadius:'5px'});mk(tl,'abs',{left:'62px',top:'30px',width:'80px',height:'10px',background:GREY,borderRadius:'5px'});
     mk(tl,'abs',{left:'62px',top:'46px',width:'80px',height:'18px',background:GREEN,borderRadius:'9px',display:'flex',alignItems:'center',justifyContent:'center',fontFamily:BF,fontWeight:'800',fontSize:'13px',color:CREAM,letterSpacing:'.06em'},'ACTIVE');
     pop(tl,Wt('active')-.02+i*.22,.6);});
   const il=mk(g,'abs',{left:(RX+4)+'px',top:'894px',width:'300px',fontFamily:BF,fontWeight:'800',fontSize:'22px',color:INK},'Illustrative sample');
   // the sourced sentence (quoted exactly, 12 words)
   const q=box(g,RX,930,RW,300,INK,{r:20,b:7,sh:9});pop(q,Wt('تمام')-.06,.85);
   mk(q,'abs',{left:'22px',top:'14px',width:(RW-58)+'px',fontFamily:BF,fontWeight:'800',fontSize:'28px',lineHeight:'1.18',color:LIME},'"People can search for<br>all active ads running<br>across products<br>from Meta."');
   mk(q,'abs',{left:'22px',top:'156px',width:(RW-58)+'px',fontFamily:BF,fontWeight:'700',fontSize:'21px',lineHeight:'1.25',color:CREAM},'Source: Meta Transparency Center,<br>Ad Library tools');
   const gl=mk(q,'abs',{left:'22px',top:'214px',width:(RW-58)+'px',fontFamily:BF,fontWeight:'800',fontSize:'28px',lineHeight:'1.2',color:GOLD},'Active ads search<br>ho sakte hain.');write(gl,Wt('search')-.05,.6);
  }
  // ================= D: read first, write three lines (promise / offer / button)
  {const g=scene(C3,C4,LIL);dots(g,'rgba(27,16,51,.09)');
   const t1=title(g,['PEHLE PADHO','3 LINE LIKHO'],[INK,CREAM],330,{max:116,sh:7});slam(t1[0],Wt('پہلے',0)-.02,1.3);slam(t1[1],Wt('تین')-.03,1.25);
   const nb=box(g,RX,620,RW,606,CREAM,{r:18,b:7,sh:10});pop(nb,Wt('تو',1)+.05,.85);bob(nb,2,3.2);
   for(let i=0;i<7;i++)mk(nb,'abs',{left:'-18px',top:(26+i*84)+'px',width:'34px',height:'34px',borderRadius:'50%',background:LILD,border:'5px solid '+INK});
   mk(nb,'abs',{left:'44px',top:'0px',width:'6px',height:'592px',background:'rgba(255,90,78,.45)'});
   const rows=[['PROMISE','Kya wada kar raha hai?',dSpeech,'Promise',0],['OFFER','Qeemat ya discount?',dTag,'Offer',0],['BUTTON','Aap se kya karwana hai?',dBtn,'Button',0]];
   rows.forEach(([hd,sb2,dr,key],i)=>{const y0=34+i*184;const t0=Wt(key);
     const ic=icon(nb,62,y0+14,96,96,dr,{sh:6});pop(ic,t0-.02,.5);
     const h1=mk(nb,'abs',{left:'176px',top:(y0+4)+'px',width:'250px',fontFamily:DF,fontWeight:'900',fontSize:'48px',color:INK,lineHeight:'1',whiteSpace:'nowrap'},hd);write(h1,t0,.3);
     const s1=mk(nb,'abs',{left:'176px',top:(y0+64)+'px',width:'260px',fontFamily:BF,fontWeight:'800',fontSize:'24px',color:PLUM,lineHeight:'1.15',whiteSpace:'normal'},sb2);write(s1,t0+.5,.5);
     const ul=mk(nb,'abs',{left:'62px',top:(y0+142)+'px',width:'366px',height:'8px',background:INK,borderRadius:'4px',transformOrigin:'0 50%'});init(ul,{sx:.001});to(ul,t0+.2,.5,{sx:1},'expo');
     const tk=mk(nb,'abs',{left:'392px',top:(y0+4)+'px',width:'52px',height:'52px',borderRadius:'50%',background:GREEN,border:'5px solid '+INK});icon(tk,0,0,44,44,dTick,{flat:true});
     slam(tk,[Wt('رہا'),Wt('discount')+.55,Wt('چاہتا')][i]+.1,1.6);});
   const pn=icon(g,RX+RW-70,574,88,88,dMag,{sh:6});slam(pn,Wt('پڑھیں')-.05,1.5);sway(pn,6,1.8);
  }
  // ================= E: then your own name, your own offer, your own words
  {const g=scene(C4,C5,TOM);dots(g,'rgba(27,16,51,.10)');
   const t1=title(g,['PHIR APNA AD','APNE ALFAAZ'],[CREAM,INK],330,{max:118,sh:7,shc:INK});slam(t1[0],Wt('پھر')-.02,1.3);slam(t1[1],Wt('اپنے')-.05,1.25);
   const c=box(g,RX+8,654,RW-16,484,CREAM,{r:20,b:7,sh:10});pop(c,Wt('پھر')+.05,.85);bob(c,3,3.0);
   const bg2=mk(c,'abs',{left:'0px',top:'0px',width:(RW-30)+'px',height:'66px',background:GREY,borderRadius:'13px 13px 0 0',borderBottom:'6px solid '+INK});between(bg2,-1,Wt('نام',1)-.05);
   const bn=mk(c,'abs',{left:'0px',top:'0px',width:(RW-30)+'px',height:'66px',background:LIME,borderRadius:'13px 13px 0 0',borderBottom:'6px solid '+INK,display:'flex',alignItems:'center',justifyContent:'center',fontFamily:DF,fontWeight:'900',fontSize:'34px',color:INK},'APKA NAAM');write(bn,Wt('نام',1)-.02,.3);
   icon(c,(RW-30)/2-60,88,120,120,dBag,{flat:true});
   const hd=mk(c,'abs',{left:'0px',top:'218px',width:(RW-30)+'px',textAlign:'center',fontFamily:DF,fontWeight:'900',fontSize:'42px',color:INK,lineHeight:'1'},'APNA OFFER');write(hd,Wt('offer')-.02,.4);
   const tgi=icon(c,30,272,64,64,dTag,{sh:5});pop(tgi,Wt('offer')+.05,.5);
   mk(c,'abs',{left:'112px',top:'290px',width:(RW-170)+'px',height:'14px',background:GREY,borderRadius:'7px'});
   const w1=mk(c,'abs',{left:'30px',top:'350px',width:(RW-76)+'px',fontFamily:BF,fontWeight:'800',fontSize:'27px',color:PLUM,lineHeight:'1.2'},'Apne alfaaz, apni awaaz');write(w1,Wt('الفاظ')-.02,.5);
   const bt=mk(c,'abs',{left:((RW-30)/2-110)+'px',top:'398px',width:'220px',height:'56px',background:TOM,border:'5px solid '+INK,borderRadius:'28px',display:'flex',alignItems:'center',justifyContent:'center',whiteSpace:'nowrap',fontFamily:BF,fontWeight:'800',fontSize:'24px',color:CREAM},'APKA BUTTON');pop(bt,Wt('الفاظ')+.35,.6);
   const il=mk(g,'abs',{left:(RX+190)+'px',top:'1158px',width:'260px',fontFamily:BF,fontWeight:'800',fontSize:'22px',color:INK},'Illustrative sample');
  }
  // ================= F: takeaway (our advice, not Meta's rule)
  {const g=scene(C5,C6,LIME);dots(g,'rgba(27,16,51,.10)');
   const t1=title(g,['COPY NAHI.','SEEKHNA.'],[INK,TOMD],330,{max:140,sh:8});slam(t1[0],Wt('Copy',1)-.03,1.3);slam(t1[1],Wt('سیکھنا')-.03,1.25);
   // crossed-out keycaps, open book
   const kc=(txt,x,w)=>mk(g,'abs',{left:x+'px',top:'760px',width:w+'px',height:'80px',background:CREAM,border:'6px solid '+INK,borderRadius:'14px',boxShadow:'0 8px 0 '+INK,display:'flex',alignItems:'center',justifyContent:'center',fontFamily:BF,fontWeight:'800',fontSize:'34px',color:INK},txt);
   const k1=kc('CTRL',RX+10,140),k2=kc('C',RX+176,96);
   const x1=icon(g,RX+4,716,300,168,dCross,{flat:true});slam(x1,Wt('نہیں',0),1.4);
   const bk=icon(g,RX+300,730,140,140,dBook,{sh:8});slam(bk,Wt('سیکھنا')+.05,1.4);bob(bk,3,2.4);
   const a1=pill(g,'HAMARI ADVICE',RX-40,960,420,76,GOLD,INK,34);slam(a1,Wt('advice'),1.3);init(a1,{r:-3});
   const a2=pill(g,"NOT META'S RULE",RX-40,1060,460,76,CREAM,INK,34);slam(a2,Wt('Meta',2),1.3);init(a2,{r:2});
  }
  // ================= G: end card (C6 to END)
  {const g=scene(C6,END+2,'#070b1f');
   to(g,C6,END-C6+2,{s:1.04},'lin');
   const lg=document.createElement('img');lg.src='logo.png';lg.style.cssText='position:absolute;left:380px;top:300px;width:320px;height:auto';g.appendChild(lg);bob(lg,5,3.0);
   const y1=T(g,'YEH US DOST KO',{x:CX,y:640,w:760,max:64,c:GOLD,sh:4,shc:'#000'});slam(y1,Wt('یہ',1),1.2);
   const s1=T(g,'SEND',{x:CX,y:720,w:700,size:210,c:CREAM,sh:10,shc:TOMD});slam(s1,Wt('send'),1.3);bob(s1,3,2.6);
   const s2=T(g,'KAR DEIN',{x:CX,y:960,w:700,size:fit('KAR DEIN','900',700,130),c:LIME,sh:7,shc:'#000'});slam(s2,Wt('کریں',1),1.25);bob(s2,3,2.6,.3);
   const gp=pill(g,'jo competitor ko dekhta hai',CX-330,1130,660,76,LIL,INK,30);gp.style.border='6px solid #fff';gp.style.boxShadow='none';rise(gp,Wt('competitor'),30);
   const c1=T(g,'nexovamedia1@gmail.com',{x:CX,y:1250,w:800,size:fit('nexovamedia1@gmail.com','800',780,50,BF),fam:BF,wt:'800',c:CREAM});rise(c1,Wt('دیکھتا')+.1,16);
   const c2=T(g,'+92 322 2614169',{x:CX,y:1312,w:800,size:fit('nexovamedia1@gmail.com','800',780,50,BF),fam:BF,wt:'800',c:GOLD});rise(c2,Wt('دیکھتا')+.25,16);
  }
  // ================= persistent layer: desk, host, skit tag (visible A to F)
  {const HL=mk(S,'abs',{left:'0px',top:'0px',width:'1080px',height:'1920px'});to(HL,C6,.001,{o:0},'lin');
   host(HL,-34,770,1.22);
   mk(HL,'abs',{left:'0px',top:'1290px',width:'1080px',height:'630px',background:PLUM,borderTop:'6px solid '+INK});
   mk(HL,'abs',{left:'-20px',top:'1272px',width:'1120px',height:'40px',background:GOLD,border:'6px solid '+INK,borderRadius:'12px'});
   const pl=icon(HL,900,1160,130,130,dPlant,{sh:6});sway(pl,2,3.1);
   mk(HL,'abs',{left:'330px',top:'1342px',width:'420px',height:'56px',display:'flex',alignItems:'center',justifyContent:'center',fontFamily:DF,fontWeight:'900',fontSize:'38px',letterSpacing:'.18em',color:'rgba(255,248,234,.28)'},'AD DESK');
   [0,1,2].forEach(i=>{const d=mk(HL,'abs',{left:(50+i*332)+'px',top:'1430px',width:'300px',height:'200px',background:'#2e1860',border:'6px solid '+INK,borderRadius:'18px'});
     mk(d,'abs',{left:'110px',top:'82px',width:'80px',height:'26px',background:GOLDD,border:'5px solid '+INK,borderRadius:'13px'});});
   mk(HL,'abs',{left:'120px',top:'294px',height:'44px',padding:'0 20px',background:'rgba(27,16,51,.84)',borderRadius:'22px',color:CREAM,fontFamily:BF,fontWeight:'800',fontSize:'22px',display:'flex',alignItems:'center',whiteSpace:'nowrap'},'Skit. Not a real client.');
  }
  // ================= slat sweeps over every cut (five bars, staggered, ink-edged)
  {const SL=mk(S,'abs',{left:'0px',top:'0px',width:'1080px',height:'1920px'});SL.style.pointerEvents='none';
   const COLS=[INK,TOM,LIME,LIL,GOLD];
   [C1,C2,C3,C4,C5,C6].forEach(c=>{
     COLS.forEach((col,i)=>{const bar=mk(SL,'abs',{left:'0px',top:(i*384)+'px',width:'1080px',height:'385px',background:col,borderBottom:'6px solid '+INK});
       init(bar,{x:-1180});const t0=c-SW+i*.03;to(bar,t0,.14,{x:0},'expo');to(bar,t0+SW-.0+.02,.17,{x:1180},'in');});
   });
  }
  renderAt(0);
}
Promise.all([document.fonts.load('900 100px "Bitter"'),document.fonts.load('800 28px "Inter"'),document.fonts.load('700 28px "Inter"')]).then(()=>{
  const lg=new Image();lg.onload=lg.onerror=()=>{build();window.__ready=true;};lg.src='logo.png';});

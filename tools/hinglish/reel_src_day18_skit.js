// Day 18 VECTOR skit (Hinglish): "Bhai, boost button daba do." Host character with lip-sync, Poppins, iris transitions.
// Placeholders __WORDS__ [word,start,end], __ENV__ (mouth envelope 30 fps) and __CUTS__ [C1..C6,END] are filled by build_day18.py.
const INK='#24103a',CREAM='#fff6e6',VIO='#6a35d9',VIOD='#4a22a8',CORAL='#ff6b6b',SUN='#ffcf3f',SUND='#e0a21a',TEAL='#19b5a5',TEALD='#0f8678',PINK='#ff9ecb',SKY='#a9dcff',LIME='#c8f169',LIMED='#9fd13f',SKIN='#d99a6c',HAIR='#1b1030',RED='#ff3d57',BLUE='#2f6bff',GREEN='#2ecc71';
const WORDS=__WORDS__;
const ENV=__ENV__;
const [C1,C2,C3,C4,C5,C6,END]=__CUTS__;
const cvs=document.createElement('canvas').getContext('2d');
function fit(txt,wt,maxW,maxS,fam='Poppins'){cvs.font=wt+' 100px "'+fam+'"';return Math.min(maxS,Math.floor(100*maxW/cvs.measureText(txt).width));}
function Wt(w,n=0){let c=0;for(const x of WORDS){if(x[0]===w){if(c===n)return x[1];c++;}}throw new Error('no word '+w+' '+n);}
const E=t=>ENV[Math.max(0,Math.min(ENV.length-1,Math.round(t*30)))];
const sm=x=>x*x*(3-2*x);
function trap(t,a,b,c,d){if(t<=a||t>=d)return 0;if(t<b)return sm((t-a)/(b-a));if(t<=c)return 1;return 1-sm((t-c)/(d-c));}
function T(par,str,o){const w=o.w||760,wt=o.wt||'700',fam=o.fam||'Poppins';const sz=o.size||fit(str,wt,w,o.max||140,fam);
  const n=mk(par,'abs',{left:(o.x-w/2)+'px',top:o.y+'px',width:w+'px',textAlign:o.al||'center',fontFamily:fam,fontWeight:wt,fontSize:sz+'px',lineHeight:String(o.lh||1.1),color:o.c||INK,whiteSpace:'nowrap',textShadow:o.sh?`${o.sh}px ${o.sh}px 0 ${o.shc||INK}`:'none'},str);n._sz=sz;return n;}
function box(par,x,y,w,h,bg,o={}){return mk(par,'abs',{left:x+'px',top:y+'px',width:w+'px',height:h+'px',background:bg,border:(o.b||7)+'px solid '+INK,borderRadius:(o.r==null?26:o.r)+'px',boxShadow:`${o.sh==null?10:o.sh}px ${o.sh==null?10:o.sh}px 0 ${INK}`});}
function icon(par,x,y,w,h,draw,o={}){const L=svgLayer(par,{left:x+'px',top:y+'px',width:w+'px',height:h+'px'},100,100);const vb=o.vb||[100,100];L.svg.setAttribute('viewBox','0 0 '+vb[0]+' '+vb[1]);L.svg.setAttribute('width','100%');L.svg.setAttribute('height','100%');draw(L.svg);L.svg.style.overflow='visible';
  L.node.style.filter=o.flat?'none':`drop-shadow(${o.sh||8}px ${o.sh||8}px 0 ${INK})`;return L.node;}
const sk=(w=6)=>({stroke:INK,'stroke-width':w,'stroke-linejoin':'round','stroke-linecap':'round'});
function slam(n,t,s0=1.35){init(n,{o:0,s:s0});to(n,t,.1,{o:1,s:1},'expo');return n;}
function pop(n,t,s0=.55){init(n,{o:0,s:s0});to(n,t,.1,{o:1},'out');to(n,t,.4,{s:1},'spring');return n;}
function rise(n,t,dy=40){init(n,{o:0,y:dy});to(n,t,.12,{o:1},'out');to(n,t,.4,{y:0},'expo');return n;}
function bob(n,amp,per,ph=0){CBS.push(t=>{n.style.translate='0px '+(Math.sin((t/per+ph)*6.2832)*amp).toFixed(2)+'px';});}
function off(n,t){to(n,t,.001,{o:0},'lin');return n;}
function pill(par,txt,x,y,w,h,bg,fg,fs){return mk(par,'abs',{left:x+'px',top:y+'px',width:w+'px',height:h+'px',background:bg,border:'6px solid '+INK,borderRadius:(h/2)+'px',boxShadow:'7px 7px 0 '+INK,color:fg,fontFamily:'Poppins',fontWeight:'700',fontSize:(fs||fit(txt,'700',w-44,44))+'px',display:'flex',alignItems:'center',justifyContent:'center',whiteSpace:'nowrap'},txt);}
// icon drawers (viewBox 100)
const dTarget=s=>{svgEl(s,'circle',{cx:50,cy:50,r:44,fill:CREAM,...sk(10)});svgEl(s,'circle',{cx:50,cy:50,r:28,fill:RED,...sk(10)});svgEl(s,'circle',{cx:50,cy:50,r:11,fill:CREAM,...sk(10)});};
const dCoin=s=>{svgEl(s,'rect',{x:14,y:58,width:72,height:18,fill:SUND,...sk(10)});svgEl(s,'ellipse',{cx:50,cy:58,rx:36,ry:13,fill:SUN,...sk(10)});svgEl(s,'ellipse',{cx:50,cy:36,rx:36,ry:13,fill:SUN,...sk(10)});svgEl(s,'rect',{x:14,y:36,width:72,height:22,fill:SUND,stroke:'none'});svgEl(s,'ellipse',{cx:50,cy:36,rx:36,ry:13,fill:SUN,...sk(10)});};
const dClock=s=>{svgEl(s,'circle',{cx:50,cy:50,r:42,fill:CREAM,...sk(10)});svgEl(s,'path',{d:'M50 24 L50 50 L68 62',fill:'none',...sk(11)});};
const dPhone=s=>{svgEl(s,'rect',{x:26,y:6,width:48,height:88,rx:10,fill:CREAM,...sk(10)});svgEl(s,'rect',{x:34,y:20,width:32,height:30,rx:4,fill:SKY,...sk(6)});svgEl(s,'path',{d:'M34 62 L66 62 M34 74 L56 74',fill:'none',...sk(8)});};
const dPlane=s=>{svgEl(s,'path',{d:'M6 46 L94 8 L68 90 L48 62 L30 74 L34 52 Z',fill:CREAM,...sk(6)});svgEl(s,'path',{d:'M94 8 L34 52 L48 62 Z',fill:SKY,...sk(5)});};
const dTick=s=>{svgEl(s,'path',{d:'M18 52 L42 76 L84 26',fill:'none',stroke:CREAM,'stroke-width':14,'stroke-linecap':'round','stroke-linejoin':'round'});};

// ---------------- scenes with iris transitions
let SC=0;const RINGS=[];const IR=[[700,1010],[270,820],[700,860],[270,820],[700,860],[540,960]];
function scene(tin,tout,bg,first){
  const g=mk(S,'abs',{left:'0px',top:'0px',width:'1080px',height:'1920px',overflow:'hidden'});
  mk(g,'abs',{left:'0px',top:'0px',width:'1080px',height:'1920px',background:bg});
  if(first){to(g,tout,.001,{o:0},'lin');return g;}
  cut(g,tin,tout);const [cx,cy]=IR[SC++];
  g._clip=t=>{const k=clamp((t-tin)/.5);if(k>=1)return 'none';return `circle(${(1900*EASE.expo(k)).toFixed(1)}px at ${cx}px ${cy}px)`;};
  RINGS.push([tin,cx,cy]);return g;}
function deco(g,col,seed){const r=rng(seed);for(let i=0;i<4;i++){const s=180+Math.floor(r()*240);const n=mk(g,'abs',{left:Math.floor(r()*880-80)+'px',top:Math.floor(r()*1500+80)+'px',width:s+'px',height:s+'px',borderRadius:'50%',background:col});bob(n,10+r()*10,5+r()*3,r());}}
// title lines: all same size, fit to the longest line
function title(g,lines,cols,y0,o={}){const w=o.w||760;const sz=Math.min(o.max||120,...lines.map(s=>fit(s,'700',w,o.max||120)));
  return lines.map((s,i)=>{const n=T(g,s,{x:504,y:y0+Math.round(i*sz*1.1),w:w+40,size:sz,c:cols[i],sh:o.sh||6,shc:o.shc||INK});return n;});}
function postBits(b,w,y0){ // avatar, name bars, picture, heart row, caption bars
  mk(b,'abs',{left:'20px',top:(y0)+'px',width:'38px',height:'38px',borderRadius:'50%',background:PINK,border:'5px solid '+INK});
  mk(b,'abs',{left:'70px',top:(y0+6)+'px',width:'120px',height:'13px',background:INK,borderRadius:'7px'});
  mk(b,'abs',{left:'70px',top:(y0+26)+'px',width:'74px',height:'9px',background:'#b8aed0',borderRadius:'5px'});
  const iw=w-40,ih=124;const im=mk(b,'abs',{left:'20px',top:(y0+50)+'px',width:iw+'px',height:ih+'px',background:SKY,border:'5px solid '+INK,borderRadius:'16px',overflow:'hidden'});
  const sv=svgLayer(im,{left:'0px',top:'0px',width:(iw-10)+'px',height:(ih-10)+'px'},iw-10,ih-10);
  svgEl(sv.svg,'circle',{cx:iw-70,cy:38,r:20,fill:SUN,...sk(4)});svgEl(sv.svg,'path',{d:`M-6 ${ih-10} L56 46 L108 94 L160 58 L${iw+6} ${ih-10} Z`,fill:LIME,...sk(5)});
  const hs=svgLayer(b,{left:'20px',top:(y0+190)+'px',width:'100px',height:'34px'},100,34);
  svgEl(hs.svg,'path',{d:'M16 28 C-4 12 6 -2 16 6 C26 -2 36 12 16 28 Z',fill:RED,...sk(4)});svgEl(hs.svg,'circle',{cx:62,cy:15,r:12,fill:'none',...sk(4)});
  mk(b,'abs',{left:'20px',top:(y0+236)+'px',width:'230px',height:'11px',background:INK,borderRadius:'6px'});
  mk(b,'abs',{left:'20px',top:(y0+258)+'px',width:'160px',height:'9px',background:'#b8aed0',borderRadius:'5px'});}
// list row: icon square + label
function row(par,label,x,y,w,h,bg,draw,t0,ib){const b=box(par,x,y,w,h,bg,{r:22,b:6,sh:8});const hi=h-12,is=hi-22;
  if(draw)icon(b,14,11,is,is,draw,{flat:true});
  const fs=fit(label,'700',w-12-(draw?is+40:30),34);
  mk(b,'abs',{left:(draw?is+30:20)+'px',top:'0px',height:hi+'px',display:'flex',alignItems:'center',fontFamily:'Poppins',fontWeight:'700',fontSize:fs+'px',color:INK,whiteSpace:'nowrap'},label);
  pop(b,t0,.7);return b;}

// ---------------- the host (SVG character), mouth driven by ENV (voice loudness)
function host(par,hx,hy,sc){
  const L=svgLayer(par,{left:hx+'px',top:hy+'px',width:'400px',height:'600px'},400,600);
  const root=svgEl(L.svg,'g',{transform:`scale(${sc})`});
  const ink=(w=6)=>({stroke:INK,'stroke-width':w,'stroke-linejoin':'round','stroke-linecap':'round'});
  const A=(tag,at,p=root)=>svgEl(p,tag,at);
  const tail=A('g',{});A('path',{d:'M262 118 C352 96 394 212 330 298 C336 226 302 190 258 176 Z',fill:HAIR,...ink()},tail);
  A('ellipse',{cx:200,cy:160,rx:98,ry:106,fill:HAIR,...ink()});
  const la=A('g',{});A('path',{d:'M96 332 L90 540',fill:'none',stroke:INK,'stroke-width':64,'stroke-linecap':'round'},la);A('path',{d:'M96 332 L90 540',fill:'none',stroke:TEAL,'stroke-width':52,'stroke-linecap':'round'},la);
  const body=A('g',{});
  A('rect',{x:178,y:226,width:44,height:74,rx:12,fill:SKIN,...ink()},body);
  A('path',{d:'M66 560 L66 352 Q66 298 128 288 L176 280 Q200 300 224 280 L272 288 Q334 298 334 352 L334 560 Z',fill:TEAL,...ink()},body);
  A('path',{d:'M174 282 L200 326 L226 282 Z',fill:CREAM,...ink(5)},body);
  const head=A('g',{});
  A('circle',{cx:121,cy:190,r:16,fill:SKIN,...ink(5)},head);A('circle',{cx:279,cy:190,r:16,fill:SKIN,...ink(5)},head);
  A('ellipse',{cx:200,cy:180,rx:80,ry:90,fill:SKIN,...ink()},head);
  A('path',{d:'M116 178 Q104 74 200 70 Q296 74 284 178 Q270 122 206 120 Q150 122 116 178 Z',fill:HAIR,...ink()},head);
  const eyes=[166,234].map(x=>{const g=A('g',{},head);A('ellipse',{cx:x,cy:186,rx:10,ry:14,fill:INK},g);A('circle',{cx:x+3,cy:180,r:4,fill:CREAM},g);return g;});
  const brows=[['M144 156 Q166 144 188 154'],['M212 154 Q234 144 256 156']].map(d=>A('path',{d:d[0],fill:'none',stroke:HAIR,'stroke-width':8,'stroke-linecap':'round'},head));
  A('circle',{cx:138,cy:214,r:14,fill:PINK,opacity:.55},head);A('circle',{cx:262,cy:214,r:14,fill:PINK,opacity:.55},head);
  A('path',{d:'M200 192 Q194 208 204 210',fill:'none',stroke:INK,'stroke-width':4,'stroke-linecap':'round',opacity:.55},head);
  const mg=A('g',{transform:'translate(200 230)'},head);
  const smile=A('path',{d:'M-18 -4 Q0 12 18 -4',fill:'none',...ink(5)},mg);
  const mo=A('ellipse',{cx:0,cy:0,rx:18,ry:6,fill:'#5a1a2e',...ink(5)},mg);
  const tg=A('ellipse',{cx:0,cy:8,rx:10,ry:5,fill:'#ff7b8f'},mg);
  const ra=A('g',{});  // gesture arm, shoulder pivot (298,334)
  A('path',{d:'M0 0 L0 108',fill:'none',stroke:INK,'stroke-width':64,'stroke-linecap':'round'},ra);A('path',{d:'M0 0 L0 108',fill:'none',stroke:TEAL,'stroke-width':52,'stroke-linecap':'round'},ra);
  A('path',{d:'M-9 130 L-9 186 Q-9 198 2 198 Q13 198 13 186 L13 130 Z',fill:SKIN,...ink(6)},ra);
  A('circle',{cx:2,cy:138,r:27,fill:SKIN,...ink(6)},ra);
  // arm keyframes: [arrive_time, angle]; the arm leaves the last angle 0.18 s before it arrives (angles aim the finger at the prop being named)
  const KT=[[1.3,-82],[2.5,-10],[5.95,-95],[7.2,-10],[8.2,-150],[9.08,-137],[9.56,-112],[10.5,-76],[12.5,-10],[13.55,-151],[13.8,-142],[14.05,-127],[14.3,-104],[15.72,-68],[16.48,-80],[17.2,-151],[18.5,-10],[19.75,-153],[20.5,-144],[21.7,-101],[22.35,-94],[23.5,-10],[24.1,-145],[26.1,-135],[26.5,-108],[27.4,-110],[28.3,-10]];
  const K=[[0,-8]];let pa=-8;KT.forEach(([t,a])=>{const d=Math.max(K[K.length-1][0]+.01,t-.18);K.push([d,pa]);K.push([t,a]);pa=a;});
  const armAt=t=>{if(t<=K[0][0])return K[0][1];for(let i=0;i<K.length-1;i++){if(t<K[i+1][0]){const u=(t-K[i][0])/(K[i+1][0]-K[i][0]);return K[i][1]+(K[i+1][1]-K[i][1])*sm(u);}}return K[K.length-1][1];};
  const BR=[[2.7,.5],[4.9,.4],[12.4,.4],[18.3,.4],[24.0,.5],[29.3,.4]];
  const BL=[.9,3.6,6.2,9.4,12.9,16.1,19.2,22.8,25.3,28.8,31.0];
  CBS.push(t=>{
    const e=E(t);
    const ang=armAt(t)+Math.sin(t*2.3)*2;
    ra.setAttribute('transform',`translate(298 334) rotate(${ang.toFixed(2)})`);
    la.setAttribute('transform',`rotate(${(Math.sin(t*1.9)*1.2).toFixed(2)} 96 332)`);
    tail.setAttribute('transform',`rotate(${(Math.sin(t*2.6)*3+e*2).toFixed(2)} 262 130)`);
    head.setAttribute('transform',`translate(0 ${(e*2.4+Math.sin(t*3)*.8).toFixed(2)}) rotate(${(Math.sin(t*1.6)*1.3).toFixed(2)} 200 270)`);
    body.setAttribute('transform',`translate(0 ${(Math.sin(t*2.2)*1.6).toFixed(2)})`);
    let bl=1;for(const tb of BL){const d=Math.abs(t-tb-.07);if(d<.07)bl=Math.min(bl,Math.max(.1,d/.07));}
    eyes.forEach(g=>g.setAttribute('transform',`translate(0 186) scale(1 ${bl.toFixed(2)}) translate(0 -186)`));
    let br=0;for(const b of BR)br+=b[1]*0+9*trap(t,b[0]-.1,b[0],b[0]+b[1]-.15,b[0]+b[1]);
    brows.forEach(p=>p.setAttribute('transform',`translate(0 ${(-br).toFixed(2)})`));
    const open=e>.07;smile.style.display=open?'none':'block';mo.style.display=open?'block':'none';tg.style.display=(e>.35)?'block':'none';
    mo.setAttribute('rx',(16+9*e).toFixed(2));mo.setAttribute('ry',(3+19*e).toFixed(2));tg.setAttribute('cy',(2+9*e).toFixed(2));
  });
}

function build(){
  // ================= A: hook (visible at frame 0)
  {const g=scene(-1,C1+.5,VIO,true);deco(g,'rgba(255,255,255,.10)',11);
   const sz=fit('BOOST BUTTON','700',700,120);
   [['BHAI,',SUN],['BOOST BUTTON',CREAM],['DABA DO.',CREAM]].forEach(([s,c],i)=>{const n=T(g,s,{x:504,y:352+Math.round(i*sz*1.1),w:800,size:sz,c:c,sh:7,shc:INK});bob(n,3,2.6,i*.14);});
   const ph=box(g,540,700,340,470,CREAM,{r:46,b:9,sh:12});bob(ph,4,3.0);
   postBits(ph,340-18,26);
   const bt=mk(ph,'abs',{left:'20px',top:'318px',width:'282px',height:'74px',background:BLUE,border:'6px solid '+INK,borderRadius:'38px',boxShadow:'5px 5px 0 '+INK,color:CREAM,fontFamily:'Poppins',fontWeight:'700',fontSize:'32px',display:'flex',alignItems:'center',justifyContent:'center'},'BOOST POST');
   to(bt,1.38,.07,{s:.92},'out');to(bt,1.47,.3,{s:1},'spring');
   const rp=mk(ph,'abs',{left:'121px',top:'315px',width:'80px',height:'80px',borderRadius:'50%',border:'7px solid '+CREAM});init(rp,{o:0,s:.3});
   to(rp,1.4,.05,{o:.9},'out');to(rp,1.4,.55,{s:3.4},'out');to(rp,1.55,.4,{o:0},'soft');
   // thumb: comes in from the lower right, presses, leaves
   const th=mk(g,'abs',{left:'675px',top:'1029px',width:'250px',height:'70px',background:SKIN,border:'6px solid '+INK,borderRadius:'35px',transformOrigin:'35px 35px',boxShadow:'6px 6px 0 '+INK});
   mk(th,'abs',{left:'66px',top:'10px',width:'6px',height:'38px',background:'rgba(36,16,58,.35)',borderRadius:'4px'});
   init(th,{o:0,x:260,y:200,r:35});to(th,.95,.06,{o:1},'out');to(th,.95,.42,{x:0,y:0},'expo');to(th,1.38,.08,{s:.92},'out');to(th,1.48,.25,{s:1},'out');
   to(th,1.72,.3,{x:260,y:200},'in');to(th,2.0,.01,{o:0},'lin');
  }
  // ================= B: "daba dein?" then "boost = ek ad" (C1 to C2)
  {const g=scene(C1,C2+.5,LIME);deco(g,'rgba(159,209,63,.55)',22);
   const a=title(g,['DABA DEIN?'],[INK],352,{max:118,sh:6,shc:CREAM})[0];slam(a,C1+.18,1.3);off(a,Wt('Boost',0)-.08);
   const s1=T(g,'PEHLE YEH JAAN LEIN.',{x:504,y:488,w:760,max:50,c:VIOD,sh:3,shc:CREAM});slam(s1,Wt('پہلے'),1.2);off(s1,Wt('Boost',0)-.08);
   const b1=T(g,'BOOST =',{x:504,y:352,w:760,max:118,c:VIOD,sh:6,shc:CREAM});slam(b1,Wt('Boost',0)-.02,1.3);
   const b2=T(g,'EK AD.',{x:504,y:352+Math.round(fit('BOOST =','700',760,118)*1.1),w:760,size:fit('BOOST =','700',760,118),c:INK,sh:6,shc:CREAM});slam(b2,Wt('ایک',0),1.3);
   const q=mk(g,'abs',{left:'226px',top:'648px',width:'88px',height:'88px',borderRadius:'50%',background:CREAM,border:'6px solid '+INK,boxShadow:'6px 6px 0 '+INK,color:INK,fontFamily:'Poppins',fontWeight:'700',fontSize:'60px',display:'flex',alignItems:'center',justifyContent:'center'},'?');
   pop(q,Wt('دیں'),.4);bob(q,4,1.4);off(q,Wt('جان')+.5);
   const cd=box(g,540,740,340,330,CREAM,{r:30,b:8,sh:11});init(cd,{r:-3});pop(cd,C1+.3,.7);bob(cd,3,3.2);
   postBits(cd,340-16,22);
   const st=mk(cd,'abs',{left:'110px',top:'186px',width:'190px',height:'100px',border:'9px solid '+RED,borderRadius:'18px',color:RED,background:'rgba(255,246,230,.92)',fontFamily:'Poppins',fontWeight:'700',fontSize:'68px',display:'flex',alignItems:'center',justifyContent:'center'},'AD');
   init(st,{r:-14});slam(st,Wt('ad',0),2.3);
   to(cd,Wt('ad',0),.05,{x:7},'out');to(cd,Wt('ad',0)+.05,.35,{x:0},'spring');
  }
  // ================= C: Boost mein kya chunte hain (C2 to C3)
  {const g=scene(C2,C3+.5,PINK);deco(g,'rgba(255,255,255,.28)',33);
   const tl=title(g,['BOOST MEIN','CHUNTE HAIN'],[VIOD,INK],352,{max:104,sh:6,shc:CREAM});slam(tl[0],Wt('Boost',1)-.03,1.3);slam(tl[1],Wt('Boost',1)+.7,1.25);
   const hd=pill(g,'BOOST',500,640,380,64,VIO,CREAM,32);pop(hd,Wt('Boost',1)+.05,.7);
   const RW=[['GOAL',dTarget,Wt('goal',0),CREAM],['BUDGET',dCoin,Wt('budget'),SKY],['SCHEDULE',dClock,Wt('schedule'),SUN],['PLACEMENTS',dPhone,Wt('placements'),LIME]];
   RW.forEach((r,i)=>{const b=row(g,r[0],500,722+i*96,380,86,r[3],r[1],r[2]);bob(b,3,2.6,i*.2);});
  }
  // ================= D: Ads Manager, zyada options (C3 to C4)
  {const g=scene(C3,C4+.5,TEAL);deco(g,'rgba(255,255,255,.14)',44);
   const tl=title(g,['ADS MANAGER','ZYADA OPTIONS'],[CREAM,SUN],352,{max:104,sh:6,shc:INK});slam(tl[0],Wt('Ads'),1.3);slam(tl[1],Wt('options'),1.25);
   const hd=pill(g,'ADS MANAGER',500,640,380,64,TEALD,CREAM,28);pop(hd,Wt('Ads')+.1,.7);
   const RW=['OBJECTIVE','AUDIENCE','CREATIVE','PLACEMENTS'];const rn=[];
   RW.forEach((s,i)=>{const b=row(g,s,500,720+i*76,380,66,CREAM,null,Wt('options')+i*.26);bob(b,2,2.8,i*.2);rn.push(b);});
   const ob=rn[0];
   // objective row lights up when the word is said
   const hl=mk(g,'abs',{left:'488px',top:'708px',width:'404px',height:'90px',border:'8px solid '+RED,borderRadius:'28px'});between(hl,Wt('objective')-.05,C4);
   const ch=[['LEADS',Wt('leads'),SKY,500],['SALES',Wt('sales'),LIME,700]];
   ch.forEach(c=>{const p=pill(g,c[0],c[3],1040,180,70,c[2],INK,32);slam(p,c[1],1.35);});
  }
  // ================= E: Meta kehta hai (C4 to C5)
  {const g=scene(C4,C5+.5,SUN);deco(g,'rgba(255,255,255,.30)',55);
   const tl=title(g,['META','KEHTA HAI'],[VIOD,INK],352,{max:118,sh:6,shc:CREAM});slam(tl[0],Wt('Meta'),1.3);slam(tl[1],Wt('مطابق'),1.25);
   const p1=pill(g,'AWARENESS',500,690,380,76,CREAM,INK,32);slam(p1,Wt('awareness'),1.3);
   const p2=pill(g,'ENGAGEMENT',500,780,380,76,SKY,INK,32);slam(p2,Wt('engagement'),1.3);
   const ar=icon(g,660,868,80,64,s=>{svgEl(s,'path',{d:'M40 4 L40 46 M18 28 L40 52 L62 28',fill:'none',...sk(9)});},{flat:true,vb:[80,64]});pop(ar,Wt('لیے'),.5);
   const bp=pill(g,'BOOST',500,942,270,92,VIO,CREAM,42);slam(bp,Wt('boost',1),1.35);
   const tk=mk(g,'abs',{left:'802px',top:'940px',width:'96px',height:'96px',borderRadius:'50%',background:GREEN,border:'7px solid '+INK,boxShadow:'7px 7px 0 '+INK});
   const tkv=icon(tk,3,3,80,80,dTick,{flat:true});slam(tk,Wt('اچھا'),1.4);
   const lb=pill(g,'ACHHA TAREEQA',500,1054,380,64,CREAM,INK,30);pop(lb,Wt('طریقہ'),.6);
  }
  // ================= F: goal likhein (C5 to C6)
  {const g=scene(C5,C6+.5,CORAL);deco(g,'rgba(255,255,255,.22)',66);
   const tl=title(g,['BOOST SE PEHLE','GOAL LIKHEIN'],[CREAM,SUN],352,{max:104,sh:6,shc:INK});slam(tl[0],Wt('Boost',2)-.02,1.3);slam(tl[1],Wt('goal',1)-.02,1.25);
   const bp=pill(g,'BOOST',580,646,240,84,VIO,CREAM,40);pop(bp,Wt('Boost',2)+.1,.6);
   // hold-on ring drawn around the button
   const rl=svgLayer(g,{left:'20px',top:'50px',width:'1080px',height:'1920px'},1080,1920);
   stroke(rl.svg,'M540 640 C540 586 640 578 700 586 C770 592 846 600 846 640 C846 684 760 696 690 692 C610 690 534 686 540 640',{color:CREAM,w:8,t0:Wt('دبانے'),dur:.7,ease:'inout'});
   const np=box(g,500,780,380,320,CREAM,{r:24,b:7,sh:10});pop(np,Wt('goal',1)-.15,.7);
   for(let i=0;i<4;i++)mk(np,'abs',{left:(40+i*88)+'px',top:'-18px',width:'26px',height:'40px',borderRadius:'13px',background:INK});
   for(let i=0;i<4;i++)mk(np,'abs',{left:'24px',top:(170+i*34)+'px',width:'340px',height:'4px',background:SKY});
   const gl=mk(np,'abs',{left:'28px',top:'36px',width:'340px',fontFamily:'Caveat',fontWeight:'700',fontSize:'92px',color:INK,whiteSpace:'nowrap',lineHeight:'1.1'},'Goal:');
   const hw=mk(np,'abs',{left:'28px',top:'124px',width:'340px',fontFamily:'Caveat',fontWeight:'700',fontSize:'96px',color:VIOD,whiteSpace:'nowrap',lineHeight:'1.1'},'ek line');
   write(hw,Wt('ایک',2),.95,'lin');
   const pen=mk(np,'abs',{left:'0px',top:'150px',width:'40px',height:'80px'});
   const pv=svgLayer(pen,{left:'0px',top:'0px',width:'40px',height:'80px'},40,80);svgEl(pv.svg,'path',{d:'M6 76 L12 52 L30 8 L38 12 L22 56 Z',fill:SUN,...sk(5)});svgEl(pv.svg,'path',{d:'M6 76 L12 52 L22 56 Z',fill:INK});
   const w0=Wt('ایک',2);CBS.push(t=>{const k=clamp((t-w0)/.95);pen.style.translate=(34+k*250)+'px '+(Math.sin(t*22)*4).toFixed(1)+'px';pen.style.visibility=(t>w0-.05&&t<w0+1.15)?'visible':'hidden';});
   const dn=mk(np,'abs',{left:'286px',top:'30px',width:'76px',height:'76px',borderRadius:'50%',background:GREEN,border:'6px solid '+INK});icon(dn,0,0,64,64,dTick,{flat:true});slam(dn,Wt('لیں',1)-.0,1.4);
  }
  // ================= G: end card (C6 to END)
  {const g=scene(C6,END+2,'#070b1f');
   to(g,C6,END-C6+2,{s:1.04},'lin');
   const lg=document.createElement('img');lg.src='logo.png';lg.style.cssText='position:absolute;left:380px;top:300px;width:320px;height:auto';g.appendChild(lg);bob(lg,5,3.0);
   const y1=T(g,'YEH US DOST KO',{x:504,y:560,w:760,max:56,c:SUN,sh:4,shc:'#000'});slam(y1,Wt('یہ',1),1.2);
   const s1=T(g,'SEND',{x:504,y:622,w:700,size:200,c:CREAM,sh:10,shc:VIOD});slam(s1,Wt('send'),1.3);bob(s1,3,2.6);
   const s2=T(g,'KAR DEIN',{x:504,y:850,w:700,size:fit('KAR DEIN','700',700,120),c:SUN,sh:7,shc:VIOD});slam(s2,Wt('کریں'),1.25);bob(s2,3,2.6,.3);
   const pl=icon(g,170,1000,110,110,dPlane,{});init(pl,{o:0,r:-8});to(pl,Wt('کریں'),.05,{o:1},'out');to(pl,Wt('کریں'),.9,{x:640,y:-360,r:-22},'expo');to(pl,Wt('کریں')+.7,.25,{o:0},'soft');
   const gp=pill(g,'jo har post boost karta hai',504-330,1000,660,76,VIO,CREAM,32);gp.style.border='6px solid #fff';gp.style.boxShadow='none';rise(gp,Wt('جو'),30);
   const c1=T(g,'nexovamedia1@gmail.com',{x:504,y:1124,w:800,size:fit('nexovamedia1@gmail.com','700',780,50,'Inter'),fam:'Inter',wt:'700',c:CREAM});rise(c1,Wt('post')+.2,16);
   const c2=T(g,'+92 322 2614169',{x:504,y:1186,w:800,size:fit('nexovamedia1@gmail.com','700',780,50,'Inter'),fam:'Inter',wt:'700',c:SUN});rise(c2,Wt('post')+.35,16);
  }
  // ================= persistent layer: host, desk, skit tag, source (visible A to F)
  {const HL=mk(S,'abs',{left:'0px',top:'0px',width:'1080px',height:'1920px'});to(HL,C6-.02,.3,{o:0},'soft');
   host(HL,70,700,.95);
   // desk
   mk(HL,'abs',{left:'0px',top:'1140px',width:'1080px',height:'130px',background:INK});
   mk(HL,'abs',{left:'40px',top:'1136px',width:'1000px',height:'34px',background:'#f2b36b',border:'6px solid '+INK,borderRadius:'12px'});
   // chai cup + steam
   const cup=svgLayer(HL,{left:'418px',top:'1070px',width:'70px',height:'70px'},70,70);
   svgEl(cup.svg,'path',{d:'M46 28 Q68 26 66 44 Q64 58 44 54',fill:'none',...sk(5)});
   svgEl(cup.svg,'path',{d:'M6 24 L50 24 L46 62 Q28 70 10 62 Z',fill:CREAM,...sk(5)});svgEl(cup.svg,'path',{d:'M9 32 L47 32',stroke:'#b8723a','stroke-width':6,'stroke-linecap':'round'});
   [0,1,2].forEach(i=>{const s=mk(HL,'abs',{left:(430+i*14)+'px',top:'1034px',width:'6px',height:'30px',borderRadius:'4px',background:'rgba(255,246,230,.8)'});
     CBS.push(t=>{const k=((t*.7+i*.31)%1);s.style.translate=(Math.sin((t+i)*3)*4).toFixed(1)+'px '+(-k*22).toFixed(1)+'px';s.style.opacity=(Math.sin(k*3.14)*.8).toFixed(2);});});
   // skit tag (top left, inside the safe zone)
   const tg=mk(HL,'abs',{left:'120px',top:'294px',height:'40px',padding:'0 18px',background:'rgba(36,16,58,.82)',borderRadius:'20px',color:CREAM,fontFamily:'Inter',fontWeight:'700',fontSize:'22px',display:'flex',alignItems:'center',whiteSpace:'nowrap',letterSpacing:'.02em'},'Skit. Not a real client.');
   // source line on the desk panel, shown while the facts are on screen
   const sr=mk(HL,'abs',{left:'120px',top:'1182px',width:'800px',fontFamily:'Inter',fontWeight:'600',fontSize:'24px',lineHeight:'1.3',color:CREAM},'Source: Meta Business Help Center,<br>"The difference between boosted posts and Meta ads"');
   init(sr,{o:0});to(sr,15.7,.2,{o:1},'out');to(sr,23.6,.2,{o:0},'soft');
  }
  // iris rings sit above everything
  RINGS.forEach(([tin,cx,cy])=>{const rg=mk(S,'abs',{border:'12px solid '+INK,borderRadius:'50%',background:'transparent',display:'none'});
    CBS.push(t=>{const k=clamp((t-tin)/.5);if(k<=0||k>=1){rg.style.display='none';return;}const r=1900*EASE.expo(k);rg.style.display='block';rg.style.left=(cx-r)+'px';rg.style.top=(cy-r)+'px';rg.style.width=(2*r)+'px';rg.style.height=(2*r)+'px';rg.style.opacity=(1-k*k).toFixed(2);});});
  renderAt(0);
}
Promise.all([document.fonts.load('700 100px "Poppins"'),document.fonts.load('700 28px "Inter"'),document.fonts.load('600 28px "Inter"'),document.fonts.load('700 90px "Caveat"')]).then(()=>{
  const lg=new Image();lg.onload=lg.onerror=()=>{build();window.__ready=true;};lg.src='logo.png';});

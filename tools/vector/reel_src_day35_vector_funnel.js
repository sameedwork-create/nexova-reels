// Day 35 VECTOR diagram (English): what is a marketing funnel (Amazon Ads definition), four plain steps, 9 in 10 leave at one step (illustrative).
// LOOK: flat colour scenes (tomato, bone, aqua, periwinkle, tomato again, bone, #070b1f end card), navy ink #0f1b33 8px outlines + hard shadows,
// Bowlby One (display, caps only) + JetBrains Mono 700 (labels, sources). One icon family drawn in code (eye, lens, bubble, bag, heart, person, bookmark, pencil).
// Funnel tiers keep one colour each across scenes: SEE sky, LOOK lemon, ASK orange, BUY green. Colour wipe behind an ink band between scenes, slow 1.04 push per scene.
const INK='#0f1b33',BONE='#f6efe0',PAPER='#fffaf0',TOM='#ff5f45',TOMD='#d83a22',AQUA='#62d6c8',PERI='#9aa6ff',SKY='#7cc4ff',LEMON='#ffd23f',ORG='#ff9a3d',GRN='#4fd18b',GRND='#239a63',GREY='#d9d2c0';
const DISP='Bowlby One',MONO='JetBrains Mono';
const WT=__WT__;
const t_=i=>WT[i];
const cvs=document.createElement('canvas').getContext('2d');
function fit(txt,wt,maxW,maxS,fam=DISP){cvs.font=wt+' 100px "'+fam+'"';return Math.min(maxS,Math.floor(100*maxW/cvs.measureText(txt).width));}
function tw(txt,wt,size,fam=DISP){cvs.font=wt+' '+size+'px "'+fam+'"';return cvs.measureText(txt).width;}
function T(par,str,o){const w=o.w||760,fam=o.fam||DISP,wt=o.wt||(fam===MONO?'700':'400');const sz=o.size||fit(str,wt,w,o.max||140,fam);
  const n=mk(par,'abs',{left:(o.x-w/2)+'px',top:o.y+'px',width:w+'px',textAlign:o.al||'center',fontFamily:fam,fontWeight:wt,fontSize:sz+'px',lineHeight:'1.04',letterSpacing:o.ls||'0.01em',color:o.c||INK,whiteSpace:'nowrap',textShadow:o.sh?`${o.sh}px ${o.sh}px 0 ${o.shc||INK}`:'none'},str);n._sz=sz;return n;}
function box(par,x,y,w,h,bg,o={}){return mk(par,'abs',{left:x+'px',top:y+'px',width:w+'px',height:h+'px',background:bg,border:(o.b||8)+'px solid '+INK,borderRadius:(o.r==null?28:o.r)+'px',boxShadow:`${o.sh==null?12:o.sh}px ${o.sh==null?12:o.sh}px 0 ${o.shc||INK}`});}
function ico(par,x,y,size,draw,o={}){const n=mk(par,'abs',{left:x+'px',top:y+'px',width:size+'px',height:size+'px'});
  const s=document.createElementNS(SVGNS,'svg');s.setAttribute('width',size);s.setAttribute('height',size);s.setAttribute('viewBox','0 0 100 100');s.style.overflow='visible';n.appendChild(s);draw(s);
  n.style.filter=o.flat?'none':`drop-shadow(${o.sh||7}px ${o.sh||7}px 0 ${INK})`;return n;}
const sk=(w=6)=>({stroke:INK,'stroke-width':w,'stroke-linejoin':'round','stroke-linecap':'round'});
function slam(n,t,s0=1.35){init(n,{o:0,s:s0});to(n,t,.1,{o:1,s:1},'expo');return n;}
function pop(n,t,s0=.55){init(n,{o:0,s:s0});to(n,t,.1,{o:1},'out');to(n,t,.4,{s:1},'spring');return n;}
function rise(n,t,dy=40){init(n,{o:0,y:dy});to(n,t,.12,{o:1},'out');to(n,t,.4,{y:0},'expo');return n;}
function bob(n,amp,per,ph=0){CBS.push(t=>{n.style.translate='0px '+(Math.sin((t/per+ph)*6.2832)*amp).toFixed(2)+'px';});}
function tilt(n,deg,per,ph=0){CBS.push(t=>{n.style.rotate=(Math.sin((t/per+ph)*6.2832)*deg).toFixed(2)+'deg';});}
let wd=0;
function scene(tin,tout,bg,first,push){
  const g=mk(S,'abs',{left:'0px',top:'0px',width:'1080px',height:'1920px',overflow:'hidden'});
  mk(g,'abs',{left:'0px',top:'0px',width:'1080px',height:'1920px',background:bg});
  if(push)to(g,Math.max(tin,0),(tout-Math.max(tin,0)),{s:1.04},'lin');
  if(first){to(g,tout,.001,{o:0},'lin');return g;}
  cut(g,tin,tout);const left=(wd++%2)===1;wipe(g,tin,.4,left?'left':'right');
  const band=mk(S,'abs',{left:'0px',top:'0px',width:'90px',height:'1920px',background:INK});
  init(band,{x:left?1080:-90});cut(band,tin,tin+.42);to(band,tin,.4,{x:left?0:990},'expo');
  return g;
}
function pill(par,txt,x,y,t0,o={}){const sz=o.size||40,fam=o.fam||DISP,wt=fam===MONO?'700':'400';cvs.font=wt+' '+sz+'px "'+fam+'"';const w=Math.ceil(cvs.measureText(txt).width)+64;
  const p=mk(par,'abs',{left:(x-w/2)+'px',top:y+'px',width:w+'px',height:(sz+34)+'px',background:o.bg||INK,border:o.bd?('6px solid '+INK):'none',borderRadius:'60px',color:o.c||PAPER,fontFamily:fam,fontWeight:wt,fontSize:sz+'px',display:'flex',alignItems:'center',justifyContent:'center',whiteSpace:'nowrap'},txt);if(t0!=null)pop(p,t0);return p;}
function mono(par,txt,x,y,size,c,al,w){return mk(par,'abs',{left:(al==='left'?x:x-(w||760)/2)+'px',top:y+'px',width:(w||760)+'px',textAlign:al||'center',fontFamily:MONO,fontWeight:'700',fontSize:size+'px',color:c||INK,whiteSpace:'nowrap',lineHeight:'1.2'},txt);}
function illus(g,x,y,c){return mono(g,'Illustrative sample',x,y,22,c);}
function arrow(svg,x1,y1,x2,y2,o){const c=o.c||INK,w=o.w||10,t0=o.t0,dur=o.dur||.35;stroke(svg,`M${x1} ${y1} L${x2} ${y2}`,{color:c,w,t0,dur,ease:'expo'});
  const a=Math.atan2(y2-y1,x2-x1),L=o.head||30;const p=ang=>[x2-L*Math.cos(a+ang),y2-L*Math.sin(a+ang)];const h1=p(.5),h2=p(-.5);
  stroke(svg,`M${h1[0]} ${h1[1]} L${x2} ${y2} L${h2[0]} ${h2[1]}`,{color:c,w,t0:t0+dur*.7,dur:.15,ease:'out'});}
function dotP(par,x,y,r,col){return mk(par,'abs',{left:(x-r)+'px',top:(y-r)+'px',width:(2*r)+'px',height:(2*r)+'px',borderRadius:'50%',background:col,border:'5px solid '+INK});}
// ---- icon drawers (viewBox 100) ----
const dEye=s=>{svgEl(s,'path',{d:'M4 50 Q50 6 96 50 Q50 94 4 50 Z',fill:PAPER,...sk(6)});svgEl(s,'circle',{cx:50,cy:50,r:20,fill:SKY,...sk(5)});svgEl(s,'circle',{cx:50,cy:50,r:8,fill:INK});svgEl(s,'circle',{cx:56,cy:44,r:3,fill:PAPER});};
const dLens=s=>{svgEl(s,'path',{d:'M62 62 L90 90',fill:'none',stroke:INK,'stroke-width':15,'stroke-linecap':'round'});svgEl(s,'circle',{cx:42,cy:42,r:31,fill:LEMON,...sk(7)});svgEl(s,'path',{d:'M24 40 Q28 26 42 22',fill:'none',...sk(5)});};
const dBubble=s=>{svgEl(s,'path',{d:'M14 12 H86 Q94 12 94 20 V58 Q94 66 86 66 H46 L24 88 L26 66 H14 Q6 66 6 58 V20 Q6 12 14 12 Z',fill:PAPER,...sk(6)});
  svgEl(s,'path',{d:'M24 32 H76 M24 48 H58',fill:'none',...sk(5)});};
const dBag=s=>{svgEl(s,'path',{d:'M34 34 V28 Q34 10 50 10 Q66 10 66 28 V34',fill:'none',...sk(6)});svgEl(s,'path',{d:'M16 32 H84 L90 92 H10 Z',fill:GRN,...sk(6)});svgEl(s,'path',{d:'M32 62 L45 75 L69 48',fill:'none',...sk(7)});};
const dHeart=s=>{svgEl(s,'path',{d:'M50 90 C10 60 6 34 24 22 C36 14 46 22 50 32 C54 22 64 14 76 22 C94 34 90 60 50 90 Z',fill:TOM,...sk(6)});};
const dPerson=s=>{
  svgEl(s,'path',{d:'M14 98 Q14 62 50 62 Q86 62 86 98 Z',fill:SKY,...sk(6)});
  svgEl(s,'circle',{cx:50,cy:34,r:21,fill:LEMON,...sk(6)});
  svgEl(s,'circle',{cx:42,cy:32,r:3.4,fill:INK});svgEl(s,'circle',{cx:58,cy:32,r:3.4,fill:INK});
  svgEl(s,'path',{d:'M41 44 Q50 51 59 44',fill:'none',...sk(4)});
};
const dBook=s=>{svgEl(s,'path',{d:'M26 6 L74 6 L74 94 L50 72 L26 94 Z',fill:LEMON,...sk(7)});svgEl(s,'path',{d:'M38 34 L48 46 L64 24',fill:'none',...sk(7)});};
const dPencil=s=>{const g=svgEl(s,'g',{transform:'rotate(38 50 50)'});svgEl(g,'rect',{x:38,y:2,width:24,height:70,rx:4,fill:LEMON,...sk(6)});svgEl(g,'rect',{x:38,y:2,width:24,height:14,rx:4,fill:TOM,...sk(6)});
  svgEl(g,'path',{d:'M38 72 L50 98 L62 72 Z',fill:PAPER,...sk(6)});svgEl(g,'path',{d:'M46 90 L50 98 L54 90 Z',fill:INK});};
// funnel tier: trapezoid with its own colour, label (and optional icon) centred on it
function tier(g,cx,y,wt,wb,h,col,label,fs,icon,t0,o={}){
  const L=svgLayer(g,{left:'0px',top:'0px',width:'1080px',height:'1920px'});
  svgEl(L.svg,'path',{d:`M${cx-wt/2} ${y} L${cx+wt/2} ${y} L${cx+wb/2} ${y+h} L${cx-wb/2} ${y+h} Z`,fill:col,stroke:INK,'stroke-width':8,'stroke-linejoin':'round'});
  L.node.style.filter=`drop-shadow(10px 10px 0 ${INK})`;L.node.style.transformOrigin=cx+'px '+(y+h/2)+'px';
  pop(L.node,t0,.8);
  const isz=o.isz||80,txtW=tw(label,'400',fs),total=(icon?isz+18:0)+txtW,x0=cx-total/2;
  const lab=T(g,label,{x:x0+(icon?isz+18:0)+txtW/2,y:y+h/2-fs*.53,w:txtW+60,size:fs,c:INK});pop(lab,t0+.04,.6);
  let ic=null;if(icon){ic=ico(g,x0,y+h/2-isz/2,isz,icon,{sh:5});pop(ic,t0+.02,.5);}
  return {node:L.node,lab,ic};
}

const [C1,C2,C3,C4,C5,C6,END]=__CUTS__;
function build(){
  // ================= A: hook (frame 0 to C1): clicks, no orders; dots leak out of a funnel
  {const g=scene(-1,C1+.5,TOM,true,true);
   const sz=fit('ORDERS.','400',736,140);
   const l1=T(g,'CLICKS.',{x:504,y:286,w:760,size:sz,c:BONE,sh:8,shc:INK});
   const l2=T(g,'NO',{x:504,y:286+Math.round(sz*1.0),w:760,size:sz,c:BONE,sh:8,shc:INK});
   const l3=T(g,'ORDERS.',{x:504,y:286+Math.round(sz*2.0),w:760,size:sz,c:BONE,sh:8,shc:INK});
   to(l2,t_(4)-.05,.1,{s:1.12},'out');to(l2,t_(4)+.05,.3,{s:1},'out');to(l3,t_(5)-.02,.1,{s:1.12},'out');to(l3,t_(5)+.08,.3,{s:1},'out');
   const fn=svgLayer(g,{left:'0px',top:'0px',width:'1080px',height:'1920px'});
   svgEl(fn.svg,'path',{d:'M184 780 L824 780 L564 1066 L564 1146 L444 1146 L444 1066 Z',fill:BONE,stroke:INK,'stroke-width':8,'stroke-linejoin':'round'});
   fn.node.style.filter=`drop-shadow(10px 10px 0 ${INK})`;
   const rows=[[826,[-231,-165,-99,-33,33,99,165,231]],[886,[-165,-99,-33,33,99,165]],[946,[-99,-33,33,99]],[1006,[-33,33]],[1062,[0]]];
   let k=0;
   rows.forEach(r=>r[1].forEach(dx=>{const d=dotP(g,504+dx,r[0],18,[SKY,LEMON,SKY][k%3]);bob(d,3,1.8,k*.13);
     const left=dx<0||(dx===0&&k%2===0);const tk=1.5+(k%7)*.08+Math.floor(k/7)*.05;
     to(d,tk,.9,{x:(left?-1:1)*(260+((k*37)%90)),y:260+((k*53)%120),r:(left?-1:1)*(120+(k%5)*30),o:0},'soft');k++;}));
   // ? bubbles at the leaks
   [[104,930],[904,930]].forEach(([x,y],i)=>{const q=mk(g,'abs',{left:(x-52)+'px',top:(y-52)+'px',width:'104px',height:'104px',borderRadius:'50%',background:LEMON,border:'8px solid '+INK,boxShadow:`7px 7px 0 ${INK}`,display:'flex',alignItems:'center',justifyContent:'center',fontFamily:DISP,fontSize:'64px',color:INK},'?');
     pop(q,t_(6)+i*.12,.4);bob(q,4,2.2,i*.4);});
   illus(g,504,1196,INK);
  }
  // ================= B: definition (C1 to C2), bone
  {const g=scene(C1,C2+.5,BONE,false,true);
   const sz=fit('A FUNNEL?','400',736,120);
   const a1=T(g,'WHAT IS',{x:504,y:284,w:760,size:sz,c:INK,sh:6,shc:TOM});slam(a1,C1+.3,1.25);bob(a1,2,2.8);
   const a2=T(g,'A FUNNEL?',{x:504,y:284+Math.round(sz*1.04),w:760,size:sz,c:INK,sh:6,shc:TOM});slam(a2,C1+.42,1.25);bob(a2,2,2.8,.3);
   const card=box(g,130,560,748,400,PAPER,{r:30,sh:12});
   const hd=mk(card,'abs',{left:'0px',top:'0px',width:'732px',height:'72px',background:SKY,borderBottom:'6px solid '+INK,borderRadius:'22px 22px 0 0'});
   mono(hd,'Amazon Ads: What is a Marketing Funnel?',18,22,22,INK,'left',700);
   pop(card,t_(9)-.1,.9);
   const qs=42,qy0=96,qlh=66;
   const q=['\u201CA marketing funnel is the','purchase cycle consumers','go through from awareness','to loyalty.\u201D'];
   function hl(line,pre,word,t0,col){const x0=24+tw(pre,'700',qs,MONO),w=tw(word,'700',qs,MONO);const b=mk(card,'abs',{left:(x0-6)+'px',top:(qy0+line*qlh+2)+'px',width:(w+12)+'px',height:'52px',background:col,borderRadius:'10px',transformOrigin:'0 50%'});init(b,{sx:0});to(b,t0,.35,{sx:1},'expo');return b;}
   hl(1,'','purchase cycle',t_(16)-.05,LEMON);hl(2,'go through from ','awareness',t_(22)-.05,SKY);hl(3,'to ','loyalty',t_(24)-.05,GRN);
   const tt=[t_(12)-.1,t_(16)-.05,t_(19),t_(23)-.05];
   q.forEach((s,i)=>{const n=mk(card,'abs',{left:'24px',top:(qy0+i*qlh)+'px',fontFamily:MONO,fontWeight:'700',fontSize:qs+'px',color:INK,whiteSpace:'nowrap',lineHeight:'1.3'},s);write(n,tt[i],.7,'lin');});
   // road from awareness to loyalty
   const sl=svgLayer(g,{left:'0px',top:'0px',width:'1080px',height:'1920px'});
   const ey=ico(g,124,1000,96,dEye,{sh:6});pop(ey,t_(21)-.1,.5);
   const hr=ico(g,792,1000,96,dHeart,{sh:6});pop(hr,t_(24)-.15,.5);
   const l1=mono(g,'AWARENESS',172,1108,22,INK,'center',230);rise(l1,t_(22)-.05,8);
   const l2=mono(g,'LOYALTY',840,1108,22,INK,'center',230);rise(l2,t_(24)-.05,8);
   arrow(sl.svg,246,1048,770,1048,{t0:t_(21)-.05,dur:1.1,w:10,head:26});
   const pr=ico(g,240,986,70,dPerson,{sh:5});pop(pr,t_(21),.4);to(pr,t_(21)+.3,1.0,{x:430},'inout');bob(pr,3,.8);
   const s1=mono(g,'Source: Amazon Ads, \u201CWhat is a Marketing Funnel?\u201D',504,1176,23,INK,'center',840);
   const s2=mono(g,'advertising.amazon.com/library/guides/marketing-funnel',504,1210,21,INK,'center',840);
   rise(s1,t_(9)+.5,10);rise(s2,t_(9)+.6,10);
  }
  // ================= C: four plain steps (C2 to C3), aqua
  {const g=scene(C2,C3+.5,AQUA,false,true);
   const tg=pill(g,'IN PLAIN WORDS',504,296,C2+.4,{size:28,fam:MONO,bg:INK,c:PAPER});
   const ti=T(g,'FOUR STEPS',{x:504,y:372,w:760,max:112,c:INK,sh:6,shc:BONE});slam(ti,t_(28)-.12,1.25);bob(ti,2,2.8);
   const W_=[[720,590],[590,460],[460,330],[330,200]],C_=[SKY,LEMON,ORG,GRN],N_=['SEE','LOOK','ASK','BUY'],I_=[dEye,dLens,dBubble,dBag],TT=[t_(31)-.05,t_(34)-.05,t_(36)-.05,t_(38)-.05];
   // ghost slots appear on "four steps", fill on each word
   const gh=svgLayer(g,{left:'0px',top:'0px',width:'1080px',height:'1920px'});
   W_.forEach((w,i)=>{const y=530+i*154;const p=svgEl(gh.svg,'path',{d:`M${504-w[0]/2} ${y} L${504+w[0]/2} ${y} L${504+w[1]/2} ${y+140} L${504-w[1]/2} ${y+140} Z`,fill:'none',stroke:INK,'stroke-width':6,'stroke-dasharray':'16 14','stroke-linejoin':'round'});});
   pop(gh.node,t_(28)-.1,.9);gh.node.style.transformOrigin='504px 830px';
   W_.forEach((w,i)=>{tier(g,504,530+i*154,w[0],w[1],140,C_[i],N_[i],56,I_[i],TT[i],{isz:78});});
   const nt=mono(g,'Our plain version. Other funnels use 3, 5 or more steps.',504,1180,22,INK,'center',840);rise(nt,t_(36),8);
  }
  // ================= D: a hundred people (C3 to C4), periwinkle
  {const g=scene(C3,C4+.5,PERI,false,true);
   const tg=pill(g,'PICTURE',504,296,C3+.4,{size:28,fam:MONO,bg:INK,c:PAPER});
   const ti=T(g,'100 PEOPLE',{x:504,y:372,w:760,max:112,c:INK,sh:6,shc:BONE});slam(ti,t_(41)-.12,1.25);bob(ti,2,2.8);
   const W_=[[440,360],[360,280],[280,200],[200,130]],C_=[SKY,LEMON,ORG,GRN],N_=['SEE','LOOK','ASK','BUY'],NUM=['100','40','4','2'],NT=[t_(41)-.05,t_(43)-.05,t_(45)-.05,t_(47)-.05];
   W_.forEach((w,i)=>{const y=540+i*132;tier(g,330,y,w[0],w[1],120,C_[i],N_[i],42,null,C3+.3+i*.08);
     const nm=T(g,NUM[i],{x:760,y:y+60-46,w:300,size:92,c:INK,sh:6,shc:BONE});slam(nm,NT[i],1.3);bob(nm,2,2.8,i*.2);});
   const st=pill(g,'ILLUSTRATIVE EXAMPLE',504,1130,t_(49)-.15,{size:30,fam:MONO,bg:LEMON,c:INK,bd:true});init(st,{r:-3});
   const s2=mono(g,'Made-up numbers. Not real data.',504,1214,22,INK,'center',800);rise(s2,t_(49)+.1,8);
  }
  // ================= E: nine in ten leave (C4 to C5), tomato
  {const g=scene(C4,C5+.5,TOM,false,true);
   const s9=fit('9 IN 10','400',736,150);
   const a1=T(g,'9 IN 10',{x:504,y:284,w:760,size:s9,c:BONE,sh:8,shc:INK});slam(a1,C4+.15,1.25);bob(a1,2,2.8);
   const s2=fit('LEAVE HERE','400',736,100);
   const a2=T(g,'LEAVE HERE',{x:504,y:284+Math.round(s9*1.04),w:760,size:s2,c:BONE,sh:6,shc:INK});slam(a2,t_(55)-.1,1.25);bob(a2,2,2.8,.3);
   const card=box(g,130,586,748,396,PAPER,{r:30,sh:12});pop(card,C4+.35,.9);
   const cl=box(card,22,16,176,56,LEMON,{r:28,sh:6,b:6});T(cl,'LOOK',{x:76,y:11,w:150,size:30});
   const cr=box(card,548,16,150,56,ORG,{r:28,sh:6,b:6});T(cr,'ASK',{x:63,y:11,w:120,size:30});
   const stay=[4,15,26,37];const R=rng(11);
   for(let i=0;i<40;i++){const col=i%10,row=Math.floor(i/10);const cx=48+col*46,cy=128+row*46;
     const d=dotP(card,cx,cy,17,LEMON);const si=stay.indexOf(i);
     if(si>=0){const tx=610+(si%2)*54,ty=150+Math.floor(si/2)*54;to(d,t_(57)+.1+si*.1,.6,{x:tx-cx,y:ty-cy},'inout');CBS.push(t=>{d.style.background=t>t_(57)+.5?ORG:LEMON;});}
     else{const tl=t_(55)+(i%10)*.04+row*.06;to(d,tl,.6,{x:(R()-.5)*60,y:150+R()*70,r:(R()-.5)*120},'soft');to(d,tl+.08,.34,{o:0},'lin');}}
   const ar=svgLayer(card,{left:'0px',top:'0px',width:'732px',height:'380px'},732,380);
   arrow(ar.svg,506,200,556,200,{t0:t_(55),dur:.3,w:8,head:18});
   const n36=T(card,'36',{x:260,y:100,w:300,size:150,c:TOMD,sh:6,shc:INK});slam(n36,t_(57)-.05,1.3);bob(n36,3,2.6);
   const n36l=mono(card,'LEFT BEFORE ASKING',260,256,24,INK,'center',420);rise(n36l,t_(57)+.1,8);
   const cp=T(card,'40 LOOK, 4 ASK',{x:366,y:300,w:700,fam:MONO,size:28,c:INK});rise(cp,t_(52),8);
   const il=mono(card,'Illustrative example, not real data',366,344,21,'rgba(15,27,51,.7)','center',700);
   const p1=pill(g,'FIX THIS STEP FIRST',504,1022,t_(60)-.1,{size:40,bg:LEMON,c:INK,bd:true});bob(p1,3,2.4);
   const p2=pill(g,'THEN PAY FOR MORE CLICKS',504,1122,t_(63)-.1,{size:33,bg:PAPER,c:INK,bd:true});bob(p2,3,2.4,.5);
   const ad=mono(g,'Our advice, not a platform rule',504,1220,22,INK,'center',800);rise(ad,t_(60),8);
  }
  // ================= F: today's check (C5 to C6), bone
  {const g=scene(C5,C6+.5,BONE,false,true);
   const sz=Math.min(fit('TODAY\u2019S','400',736,128),fit('CHECK','400',736,128));
   const a1=T(g,'TODAY\u2019S',{x:504,y:284,w:760,size:sz,c:INK,sh:7,shc:TOM});slam(a1,t_(69)-.12,1.25);bob(a1,2,2.8);
   const a2=T(g,'CHECK',{x:504,y:284+Math.round(sz*1.02),w:760,size:sz,c:INK,sh:7,shc:TOM});slam(a2,t_(69)+.04,1.25);bob(a2,2,2.8,.3);
   const card=box(g,130,610,748,556,PAPER,{r:30,sh:12});pop(card,C5+.3,.9);
   const N_=['SEE','LOOK','ASK','BUY'],C_=[SKY,LEMON,ORG,GRN];
   const sl=svgLayer(card,{left:'0px',top:'0px',width:'732px',height:'540px'},732,540);
   const tally=[7,5,1,1];
   N_.forEach((n,i)=>{const y=18+i*132;
     const row=mk(card,'abs',{left:'0px',top:y+'px',width:'732px',height:'120px'});
     const ch=box(row,24,14,190,84,C_[i],{r:42,sh:6,b:6});T(ch,n,{x:89,y:22,w:170,size:40});
     mk(row,'abs',{left:'246px',top:'86px',width:'440px',height:'5px',background:INK,borderRadius:'3px'});
     rise(row,t_(70)+i*.2-.15,24);
     // tally scribble
     let d='';for(let k=0;k<tally[i];k++){d+=`M${262+k*30} ${y+34} L${268+k*30} ${y+88} `;}
     stroke(sl.svg,d,{color:INK,w:7,t0:t_(75)-.1+i*.17,dur:.34,ease:'out'});
     if(i<3){const ay=y+104;stroke(sl.svg,`M119 ${ay-4} L119 ${ay+26}`,{color:INK,w:6,t0:t_(70)+i*.2+.35,dur:.2,ease:'out'});}
   });
   // circle the biggest drop (between LOOK and ASK)
   const ex=470,ey=18+132*1.5+66,rx=262,ry=102;
   stroke(sl.svg,`M${ex-rx} ${ey} A${rx} ${ry} 0 1 1 ${ex+rx} ${ey} A${rx} ${ry} 0 1 1 ${ex-rx+10} ${ey-14}`,{color:TOMD,w:9,t0:t_(78)-.05,dur:.55,ease:'expo'});
   const bd=pill(g,'BIGGEST DROP',504,1196,t_(80)-.1,{size:30,fam:MONO,bg:TOMD,c:PAPER});
   const pn=ico(g,770,1000,120,dPencil,{sh:6});pop(pn,t_(70)-.1,.5);bob(pn,4,2.2);tilt(pn,5,2.4);
   mono(g,'Illustrative sample',504,1262,20,'rgba(15,27,51,.7)','center',600);
  }
  // ================= G: end card (C6 to END)
  {const g=scene(C6,END+2,'#070b1f');
   const lg=document.createElement('img');lg.src='logo.png';lg.style.cssText='position:absolute;left:400px;top:300px;width:280px;height:auto';g.appendChild(lg);bob(lg,5,3.0);
   const t1=T(g,'SAVE THIS',{x:504,y:560,w:760,size:Math.min(148,fit('SAVE THIS','400',720,148)),c:PAPER,sh:10,shc:TOMD});slam(t1,t_(82)-.12,1.3);bob(t1,3,2.6);
   const t2=T(g,'BEFORE YOUR NEXT AD',{x:504,y:760,w:740,max:56,c:LEMON,sh:5,shc:'#2a2f55'});rise(t2,t_(84)-.1,14);bob(t2,2,2.6,.3);
   const bk=ico(g,424,870,150,dBook,{sh:8});pop(bk,t_(83),.5);
   const ctx='nexovamedia1@gmail.com  |  +92 322 2614169';
   const ct=T(g,ctx,{x:504,y:1090,w:760,wt:'700',fam:MONO,c:PAPER});ct.style.fontSize=fit(ctx,'700',740,30,MONO)+'px';rise(ct,END-1.3,16);
   const sv='Want your funnel mapped? DM Nexova Media.';
   const sv2=T(g,sv,{x:504,y:1150,w:760,wt:'700',fam:MONO,c:AQUA});sv2.style.fontSize=fit(sv,'700',740,32,MONO)+'px';rise(sv2,END-1.0,16);
  }
  renderAt(0);
}
Promise.all([document.fonts.load('400 100px "Bowlby One"','CLICKS. NO ORDERS. WHAT IS A FUNNEL? FOUR STEPS 100 PEOPLE 9 IN 10 LEAVE HERE TODAY\u2019S CHECK SAVE THIS BEFORE YOUR NEXT AD SEE LOOK ASK BUY ? FIX THIS STEP FIRST THEN PAY FOR MORE CLICKS ILLUSTRATIVE EXAMPLE'),
  document.fonts.load('700 40px "JetBrains Mono"','Amazon Ads: What is a Marketing Funnel? Source: nexovamedia1@gmail.com +92 322 2614169 \u201C\u201D'),document.fonts.load('800 40px "JetBrains Mono"','x')]).then(()=>{
  const lg=new Image();lg.onload=lg.onerror=()=>{build();window.__ready=true;};lg.src='logo.png';});

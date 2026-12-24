// Day 29 VECTOR diagram (English): what an AI chatbot is, and is not.
// LOOK: flat colour scenes (cream, mint, coral, sun, deep teal), ink #1b1630 8px outlines + hard shadows, Fredoka 700 (display) + IBM Plex Mono 700 (labels, sources).
// One icon family drawn in code: a receptionist bot (headset), person, clock, tag, pin, bubble, tick, cross, angry face, ruler.
// Each scene enters with a colour wipe behind an ink band, slow 1.04 push per scene. Scenes: hook / what it answers from / can and can't / the policy / the check / end card.
const INK='#1b1630',PAPER='#fffaf0',CREAM='#fff1dc',MINT='#8fe3c0',MINTD='#2fb487',CORAL='#ff8a6b',CORALD='#d6452f',SUN='#ffd84a',SUND='#e0a800',TEAL='#0f6b66',TEALD='#0a4a47',SKY='#8ec9ff',SKYD='#3f8fe0',GREY='#e6dcc8';
const DISP='Fredoka',MONO='IBM Plex Mono';
const WT=__WT__;
const t_=i=>WT[i];
const cvs=document.createElement('canvas').getContext('2d');
function fit(txt,wt,maxW,maxS,fam=DISP){cvs.font=wt+' 100px "'+fam+'"';return Math.min(maxS,Math.floor(100*maxW/cvs.measureText(txt).width));}
function tw(txt,wt,size,fam=DISP){cvs.font=wt+' '+size+'px "'+fam+'"';return cvs.measureText(txt).width;}
function T(par,str,o){const w=o.w||760,wt=o.wt||'700',fam=o.fam||DISP;const sz=o.size||fit(str,wt,w,o.max||140,fam);
  const n=mk(par,'abs',{left:(o.x-w/2)+'px',top:o.y+'px',width:w+'px',textAlign:o.al||'center',fontFamily:fam,fontWeight:wt,fontSize:sz+'px',lineHeight:'1.04',letterSpacing:o.ls||'0.015em',color:o.c||INK,whiteSpace:'nowrap',textShadow:o.sh?`${o.sh}px ${o.sh}px 0 ${o.shc||INK}`:'none'},str);n._sz=sz;return n;}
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
function pill(par,txt,x,y,t0,o={}){const sz=o.size||40;cvs.font='700 '+sz+'px "'+(o.fam||DISP)+'"';const w=Math.ceil(cvs.measureText(txt).width)+64;
  const p=mk(par,'abs',{left:(x-w/2)+'px',top:y+'px',width:w+'px',height:(sz+34)+'px',background:o.bg||INK,borderRadius:'60px',color:o.c||PAPER,fontFamily:o.fam||DISP,fontWeight:'700',fontSize:sz+'px',display:'flex',alignItems:'center',justifyContent:'center',whiteSpace:'nowrap'},txt);if(t0!=null)pop(p,t0);return p;}
function mono(par,txt,x,y,size,c,al,w){return mk(par,'abs',{left:(al==='left'?x:x-(w||760)/2)+'px',top:y+'px',width:(w||760)+'px',textAlign:al||'center',fontFamily:MONO,fontWeight:'700',fontSize:size+'px',color:c||INK,whiteSpace:'nowrap',lineHeight:'1.2'},txt);}
function illus(g,x,y,c){return mono(g,'Illustrative sample',x,y,22,c);}
function arrow(svg,x1,y1,x2,y2,o){const c=o.c||INK,w=o.w||10,t0=o.t0,dur=o.dur||.35;stroke(svg,`M${x1} ${y1} L${x2} ${y2}`,{color:c,w,t0,dur,ease:'expo'});
  const a=Math.atan2(y2-y1,x2-x1),L=o.head||30;const p=ang=>[x2-L*Math.cos(a+ang),y2-L*Math.sin(a+ang)];const h1=p(.5),h2=p(-.5);
  stroke(svg,`M${h1[0]} ${h1[1]} L${x2} ${y2} L${h2[0]} ${h2[1]}`,{color:c,w,t0:t0+dur*.7,dur:.15,ease:'out'});}
// ---- icon drawers (viewBox 100) ----
const dBot=s=>{
  svgEl(s,'rect',{x:12,y:20,width:76,height:60,rx:20,fill:MINT,...sk(6)});
  svgEl(s,'circle',{cx:35,cy:48,r:8,fill:INK});svgEl(s,'circle',{cx:65,cy:48,r:8,fill:INK});
  svgEl(s,'circle',{cx:38,cy:45,r:2.8,fill:PAPER});svgEl(s,'circle',{cx:68,cy:45,r:2.8,fill:PAPER});
  svgEl(s,'path',{d:'M37 65 Q50 75 63 65',fill:'none',...sk(5)});
  svgEl(s,'path',{d:'M10 46 Q10 6 50 6 Q90 6 90 46',fill:'none',...sk(6)});
  svgEl(s,'rect',{x:3,y:36,width:14,height:28,rx:7,fill:SUN,...sk(5)});svgEl(s,'rect',{x:83,y:36,width:14,height:28,rx:7,fill:SUN,...sk(5)});
  svgEl(s,'path',{d:'M90 58 Q92 80 66 78',fill:'none',...sk(5)});svgEl(s,'circle',{cx:64,cy:78,r:5,fill:CORAL,...sk(4)});
  svgEl(s,'path',{d:'M22 100 Q22 86 36 86 L64 86 Q78 86 78 100 Z',fill:CORAL,...sk(6)});
};
const dPerson=s=>{
  svgEl(s,'path',{d:'M14 98 Q14 62 50 62 Q86 62 86 98 Z',fill:SKY,...sk(6)});
  svgEl(s,'circle',{cx:50,cy:34,r:21,fill:SUN,...sk(6)});
  svgEl(s,'circle',{cx:42,cy:32,r:3.4,fill:INK});svgEl(s,'circle',{cx:58,cy:32,r:3.4,fill:INK});
  svgEl(s,'path',{d:'M41 44 Q50 51 59 44',fill:'none',...sk(4)});
};
const dClock=s=>{
  svgEl(s,'circle',{cx:50,cy:50,r:44,fill:PAPER,...sk(6)});
  [[50,12,50,20],[88,50,80,50],[50,88,50,80],[12,50,20,50]].forEach(a=>svgEl(s,'path',{d:`M${a[0]} ${a[1]} L${a[2]} ${a[3]}`,fill:'none',...sk(5)}));
  svgEl(s,'path',{d:'M50 50 L50 24',fill:'none',...sk(6)});svgEl(s,'path',{d:'M50 50 L72 50',fill:'none',...sk(8)});svgEl(s,'circle',{cx:50,cy:50,r:5,fill:CORALD});
};
const dMoon=s=>{svgEl(s,'path',{d:'M66 6 C30 8 10 40 20 68 C30 94 66 100 92 80 C60 82 44 56 52 32 C56 22 60 14 66 6 Z',fill:SUN,...sk(6)});
  svgEl(s,'circle',{cx:78,cy:22,r:4,fill:SUN,...sk(4)});svgEl(s,'circle',{cx:90,cy:40,r:3,fill:SUN,...sk(3)});};
const dTag=s=>{svgEl(s,'path',{d:'M8 50 L50 8 H92 V50 L50 92 Z',fill:SUN,...sk(6)});svgEl(s,'circle',{cx:72,cy:28,r:8,fill:PAPER,...sk(4)});
  svgEl(s,'path',{d:'M34 52 L48 66 M42 44 L58 60',fill:'none',...sk(4)});};
const dPin=s=>{svgEl(s,'path',{d:'M50 96 C20 62 16 48 16 38 A34 34 0 0 1 84 38 C84 48 80 62 50 96 Z',fill:CORAL,...sk(6)});svgEl(s,'circle',{cx:50,cy:38,r:12,fill:PAPER,...sk(5)});};
const dBubble=s=>{svgEl(s,'path',{d:'M14 12 H86 Q94 12 94 20 V58 Q94 66 86 66 H46 L24 88 L26 66 H14 Q6 66 6 58 V20 Q6 12 14 12 Z',fill:PAPER,...sk(6)});
  svgEl(s,'path',{d:'M24 32 H76 M24 48 H58',fill:'none',...sk(5)});};
const dTick=s=>{svgEl(s,'path',{d:'M16 54 L40 78 L86 24',fill:'none',stroke:INK,'stroke-width':24,'stroke-linecap':'round','stroke-linejoin':'round'});
  svgEl(s,'path',{d:'M16 54 L40 78 L86 24',fill:'none',stroke:MINTD,'stroke-width':13,'stroke-linecap':'round','stroke-linejoin':'round'});};
const dCross=s=>{svgEl(s,'path',{d:'M22 22 L78 78 M78 22 L22 78',fill:'none',stroke:INK,'stroke-width':24,'stroke-linecap':'round'});
  svgEl(s,'path',{d:'M22 22 L78 78 M78 22 L22 78',fill:'none',stroke:CORALD,'stroke-width':13,'stroke-linecap':'round'});};
const dAngry=s=>{svgEl(s,'circle',{cx:50,cy:50,r:44,fill:CORAL,...sk(6)});
  svgEl(s,'path',{d:'M22 32 L44 42 M78 32 L56 42',fill:'none',...sk(7)});svgEl(s,'circle',{cx:35,cy:54,r:5.5,fill:INK});svgEl(s,'circle',{cx:65,cy:54,r:5.5,fill:INK});
  svgEl(s,'path',{d:'M30 78 Q50 62 70 78',fill:'none',...sk(6)});};
const dRuler=s=>{const g=svgEl(s,'g',{transform:'rotate(-24 50 50)'});svgEl(g,'rect',{x:4,y:32,width:92,height:38,rx:8,fill:SUN,...sk(6)});
  [18,32,46,60,74].forEach((x,i)=>svgEl(g,'path',{d:`M${x} 32 L${x} ${i%2?46:52}`,fill:'none',...sk(5)}));};
const dBook=s=>{svgEl(s,'path',{d:'M26 6 L74 6 L74 94 L50 72 L26 94 Z',fill:MINT,...sk(7)});svgEl(s,'path',{d:'M38 34 L48 46 L64 24',fill:'none',...sk(7)});};

const [C1,C2,C3,C4,C5,END]=__CUTS__;
function build(){
  // ================= A: hook (frame 0 to C1): not a salesperson, a receptionist at 3 AM
  {const g=scene(-1,C1+.5,CREAM,true,true);
   const sz=fit('SALESPERSON','700',736,150);
   const l1=T(g,'NOT A',{x:504,y:290,w:760,size:sz,c:INK});
   const l2=T(g,'SALESPERSON',{x:504,y:290+Math.round(sz*1.04),w:760,size:sz,c:INK});
   const yc=290+Math.round(sz*1.04)+sz*.56;
   const sl=svgLayer(g,{left:'0px',top:'0px',width:'1080px',height:'1920px'},1080,1920);
   stroke(sl.svg,`M112 ${yc+12} L896 ${yc-16}`,{color:INK,w:34,t0:1.55,dur:.3,ease:'expo'});
   stroke(sl.svg,`M112 ${yc+12} L896 ${yc-16}`,{color:CORALD,w:20,t0:1.55,dur:.3,ease:'expo'});
   const bot=ico(g,372,660,336,dBot,{sh:9});bob(bot,4,2.6);
   const desk=box(g,150,946,740,128,SUN,{r:36,sh:12});
   const np=box(desk,172,26,380,64,PAPER,{r:20,sh:6,b:6});T(np,'RECEPTIONIST',{x:184,y:8,w:340,max:42});pop(np,2.2,.6);
   // customers message the desk (illustrative)
   const b1=box(g,128,610,214,84,PAPER,{r:42,sh:7,b:6});T(b1,'Price?',{x:101,y:14,w:190,size:40,wt:'600'});bob(b1,4,2.8,.2);to(b1,t_(6)+.05,.12,{s:1.12},'out');to(b1,t_(6)+.17,.3,{s:1},'out');
   const b2=box(g,742,676,196,84,PAPER,{r:42,sh:7,b:6});T(b2,'Open?',{x:92,y:14,w:170,size:40,wt:'600'});pop(b2,t_(9)-.1,.4);bob(b2,4,2.8,.6);
   // 3 AM
   const ck=ico(g,262,1100,124,dClock,{sh:6});to(ck,3.8,.1,{s:1.2},'out');to(ck,3.9,.35,{s:1},'spring');
   const tm=T(g,'3:00 AM',{x:560,y:1124,w:300,size:54,fam:MONO,wt:'700',c:INK});to(tm,3.84,.12,{s:1.14},'out');to(tm,3.96,.3,{s:1},'out');
   const mo=ico(g,730,1100,112,dMoon,{sh:6});bob(mo,3,2.4);tilt(mo,6,2.4);
  }
  // ================= B: it answers from what you give it (C1 to C2), mint
  {const g=scene(C1,C2+.5,SKY,false,true);
   const sz=fit('WHAT YOU GIVE IT','700',716,96);
   const a1=T(g,'ANSWERS FROM',{x:504,y:290,w:740,size:sz,c:INK,sh:6,shc:CREAM});slam(a1,t_(15)-.12,1.25);bob(a1,2,2.8);
   const a2=T(g,'WHAT YOU GIVE IT',{x:504,y:290+Math.round(sz*1.06),w:740,size:sz,c:INK,sh:6,shc:CREAM,ls:'0.05em'});slam(a2,t_(17)-.1,1.25);bob(a2,2,2.8,.3);
   const bot=ico(g,374,920,260,dBot,{sh:8});pop(bot,C1+.35,.5);bob(bot,3,2.6);
   const sl=svgLayer(g,{left:'0px',top:'0px',width:'1080px',height:'1920px'},1080,1920);
   const defs=[['HOURS',dClock,21,252],['PRICES',dTag,22,504],['ADDRESS',dPin,24,756]];
   defs.forEach((d,i)=>{const x=d[3]-116;const card=box(g,x,540,232,250,PAPER,{r:30,sh:10});pop(card,t_(19)+i*.1,.5);
     const ic=ico(card,52,26,112,d[1],{flat:true});pop(ic,t_(d[2])-.05,.4);
     const lb=T(card,d[0],{x:108,y:160,w:200,max:38});rise(lb,t_(d[2])+.02,10);
     const ax=d[3],tx=504+(i-1)*40;arrow(sl.svg,ax,806,tx,904,{t0:t_(d[2])+.15,dur:.3,w:10,head:24});
     to(card,t_(d[2])+.3,.1,{s:1.06},'out');to(card,t_(d[2])+.4,.3,{s:1},'out');});
   illus(g,504,1196,'rgba(27,22,48,.7)');
  }
  // ================= C: can and can't (C2 to C3), coral
  {const g=scene(C2,C3+.5,CORAL,false,true);
   const p1=box(g,130,296,748,400,CREAM,{r:34,sh:12});
   const h1=box(p1,22,18,236,68,MINT,{r:34,sh:6,b:6});T(h1,'IT CAN',{x:112,y:8,w:200,size:40});pop(h1,C2+.4,.6);
   const tk=ico(p1,268,10,76,dTick,{flat:true});pop(tk,C2+.5,.5);
   const cap=mono(p1,'the same question, asked again',26,100,24,INK,'left',600);rise(cap,t_(29)-.1,8);
   const qy=[148,224,300];
   qy.forEach((y,i)=>{const q=box(p1,26,y,262,60,PAPER,{r:30,sh:6,b:6});T(q,'Price?',{x:131,y:4,w:200,size:34,wt:'600'});
     const tt=[t_(30),t_(32),t_(33)][i];pop(q,tt-.05,.5);
     const k=ico(p1,640,y-4,64,dTick,{flat:true});pop(k,tt+.2,.4);});
   const sl=svgLayer(p1,{left:'0px',top:'0px',width:'748px',height:'400px'},748,400);
   arrow(sl.svg,306,260,388,260,{t0:t_(30)+.05,dur:.3,w:9,head:24});
   const bot=ico(p1,398,150,200,dBot,{sh:7});pop(bot,t_(28)-.1,.5);bob(bot,3,2.6);
   // panel 2: can't
   const p2=box(g,130,726,748,420,CREAM,{r:34,sh:12});
   const h2=box(p2,22,18,262,68,CORALD,{r:34,sh:6,b:6});T(h2,'IT CAN\u2019T',{x:125,y:8,w:220,size:40,c:PAPER});pop(h2,t_(34)-.28,.6);
   const cr=ico(p2,294,10,76,dCross,{flat:true});pop(cr,t_(34)-.2,.5);
   const cap2=mono(p2,'it needs a human',26,100,24,INK,'left',600);rise(cap2,t_(36)-.1,8);
   const ang=ico(p2,92,150,170,dAngry,{sh:8});pop(ang,t_(38)-.05,.45);bob(ang,3,2.6);
   const la=T(p2,'ANGRY CUSTOMER',{x:177,y:336,w:330,max:36});rise(la,t_(38)+.05,10);
   const rul=ico(p2,452,150,170,dRuler,{sh:8});pop(rul,t_(43)-.05,.45);bob(rul,3,2.6,.4);
   const lb=T(p2,'CUSTOM ORDER',{x:537,y:336,w:330,max:36});rise(lb,t_(43)+.02,10);
   const x1=ico(p2,214,120,90,dCross,{sh:6});pop(x1,14.3,.4);
   const x2=ico(p2,574,120,90,dCross,{sh:6});pop(x2,15.92,.4);
   illus(g,504,1196,'rgba(27,22,48,.7)');
  }
  // ================= D: the policy (C3 to C4), sun
  {const g=scene(C3,C4+.5,SUN,false,true);
   const ti=T(g,'WHAT THE POLICY SAYS',{x:504,y:292,w:716,max:80,c:INK,sh:5,shc:CREAM});slam(ti,C3+.4,1.25);bob(ti,2,2.8);
   const card=box(g,130,408,748,372,PAPER,{r:30,sh:12});
   const hd=mk(card,'abs',{left:'0px',top:'0px',width:'732px',height:'92px',background:SKY,borderBottom:'6px solid '+INK,borderRadius:'22px 22px 0 0'});
   mono(hd,'WhatsApp Business Messaging Policy',18,12,23,INK,'left',700);mono(hd,'2. WhatsApp Business Platform Specific Terms',18,50,19,INK,'left',700);
   const q=[['\u201CYou may use automation',0],['when responding during',1],['the 24-hour window \u2026\u201D',2]];
   const qs=42,qy0=118;
   // highlight bars sit behind the words they mark
   function hl(line,pre,word,t0,col){const x0=26+tw(pre,'600',qs),w=tw(word,'600',qs);const b=mk(card,'abs',{left:(x0-6)+'px',top:(qy0+line*66+4)+'px',width:(w+12)+'px',height:'52px',background:col,borderRadius:'10px',transformOrigin:'0 50%'});init(b,{sx:0});to(b,t0,.35,{sx:1},'expo');return b;}
   hl(0,'\u201CYou may ','use automation',t_(52)-.05,MINT);
   hl(2,'the ','24-hour window',t_(56)-.05,CORAL);
   q.forEach(l=>{const n=mk(card,'abs',{left:'26px',top:(qy0+l[1]*66)+'px',fontFamily:DISP,fontWeight:'600',fontSize:qs+'px',color:INK,whiteSpace:'nowrap',lineHeight:'1.3'},l[0]);rise(n,t_(48)+(l[1]*.25)-.4,10);});
   pop(card,C3+.45,.9);
   // handoff diagram (second sentence)
   const sl=svgLayer(g,{left:'0px',top:'0px',width:'1080px',height:'1920px'},1080,1920);
   const cu=ico(g,150,858,130,dBubble,{sh:7});pop(cu,t_(60)-.1,.4);
   arrow(sl.svg,300,922,396,922,{t0:t_(61)-.05,dur:.3,w:9,head:24});
   const bt=ico(g,404,848,150,dBot,{sh:7});pop(bt,t_(62)-.1,.4);bob(bt,3,2.6);
   const hu=ico(g,742,850,140,dPerson,{sh:7});pop(hu,t_(64)-.1,.4);bob(hu,3,2.6,.5);
   arrow(sl.svg,570,922,726,922,{t0:t_(65)-.1,dur:.4,w:9,head:24,c:CORALD});
   const lab=pill(g,'In-Chat Human Agent transfer',504,1070,t_(68)-.35,{size:28,fam:MONO,bg:INK,c:PAPER});
   const ep=mono(g,'ESCALATION PATH',504,1030,24,CORALD);rise(ep,t_(68)-.4,8);
   const s1=mono(g,'Source: WhatsApp Business Messaging Policy',504,1170,24,INK);const s2=mono(g,'business.whatsapp.com/policy, section 2',504,1204,24,INK);
   rise(s1,t_(45)+.4,10);rise(s2,t_(45)+.5,10);
  }
  // ================= E: the check (C4 to C5), deep teal
  {const g=scene(C4,C5+.5,TEAL,false,true);
   const ti=T(g,'TODAY\u2019S CHECK',{x:504,y:290,w:700,max:104,c:CREAM,sh:7,shc:TEALD});slam(ti,t_(70)-.12,1.25);bob(ti,2,2.8);
   const pl=pill(g,'scroll your last chats',504,404,t_(71)-.2,{size:36,bg:SUN,c:INK});
   const card=box(g,130,500,748,630,PAPER,{r:34,sh:12});
   const rows=[['Price?',1],['Custom size, please?',0],['Timing?',1],['Price?',1],['It arrived broken.',0],['Timing?',1]];
   const avc=[SKY,SUN,CORAL,MINT,SKY,SUN];
   const RY=18,RH=98,circ=[];
   rows.forEach((r,i)=>{const y=RY+i*RH;const row=mk(card,'abs',{left:'0px',top:y+'px',width:'732px',height:RH+'px'});
     mk(row,'abs',{left:'20px',top:'24px',width:'50px',height:'50px',borderRadius:'50%',background:avc[i],border:'6px solid '+INK});
     mk(row,'abs',{left:'116px',top:'22px',fontFamily:DISP,fontWeight:'600',fontSize:'38px',color:INK,whiteSpace:'nowrap',lineHeight:'1.3'},r[0]);
     if(i<rows.length-1)mk(row,'abs',{left:'24px',top:(RH-3)+'px',width:'684px',height:'3px',background:GREY});
     rise(row,t_(71)+.15+i*.13,28);});
   // circles around repeated questions
   const sl=svgLayer(card,{left:'0px',top:'0px',width:'748px',height:'640px'},748,640);
   const order=[[0,28.2],[3,28.95],[2,29.4],[5,29.85]];
   order.forEach(([i,t0])=>{const txt=rows[i][0];const w=tw(txt,'600',38);const cx=116+w/2,cy=RY+i*RH+RH/2-2,rx=w/2+26,ry=36;
     stroke(sl.svg,`M${cx-rx} ${cy} A${rx} ${ry} 0 1 1 ${cx+rx} ${cy} A${rx} ${ry} 0 1 1 ${cx-rx+6} ${cy-10}`,{color:CORALD,w:7,t0,dur:.34,ease:'expo'});});
   // tags
   rows.forEach((r,i)=>{const y=RY+i*RH+20;const isBot=r[1]===1;const ti2=isBot?[30.8,30.88,30.96,31.04][[0,2,3,5].indexOf(i)]:(i===1?32.3:33.45);
     const tag=box(card,566,y,132,58,isBot?MINT:SUN,{r:29,sh:6,b:6});T(tag,isBot?'BOT':'YOU',{x:60,y:5,w:110,size:30});pop(tag,ti2,.5);});
   illus(g,504,1166,'rgba(255,241,220,.85)');
   mono(g,'Our advice, not a platform rule',504,1200,22,'rgba(255,241,220,.85)');
  }
  // ================= F: end card (C5 to END)
  {const g=scene(C5,END+2,'#070b1f');
   const lg=document.createElement('img');lg.src='logo.png';lg.style.cssText='position:absolute;left:400px;top:300px;width:280px;height:auto';g.appendChild(lg);bob(lg,5,3.0);
   const t1=T(g,'SAVE THIS',{x:504,y:560,w:760,size:148,c:PAPER,sh:10,shc:TEAL});slam(t1,33.9,1.3);bob(t1,3,2.6);
   const t2=T(g,'BEFORE YOU BUY A CHATBOT',{x:504,y:760,w:720,max:60,c:MINT,sh:5,shc:TEALD});rise(t2,t_(91)-.1,14);bob(t2,2,2.6,.3);
   const bk=ico(g,424,870,150,dBook,{sh:8});pop(bk,t_(90),.5);
   const ctx='nexovamedia1@gmail.com  |  +92 322 2614169';
   const ct=T(g,ctx,{x:504,y:1090,w:740,wt:'700',fam:MONO,c:PAPER});ct.style.fontSize=fit(ctx,'700',740,30,MONO)+'px';rise(ct,END-1.3,16);
   const sv='Want a chatbot with a human handoff? DM Nexova Media.';
   const sv2=T(g,sv,{x:504,y:1150,w:740,wt:'700',fam:DISP,c:SUN});sv2.style.fontSize=fit(sv,'700',740,40,DISP)+'px';rise(sv2,END-1.0,16);
  }
  renderAt(0);
}
Promise.all([document.fonts.load('700 100px "Fredoka"','NOT A SALESPERSON 3 AM ANSWERS FROM WHAT YOU GIVE IT SAVE THIS'),document.fonts.load('600 40px "Fredoka"','Price? Timing? Custom size, please?'),document.fonts.load('700 40px "Fredoka"','IT CAN\u2019T'),document.fonts.load('700 40px "IBM Plex Mono"','3:00 AM Source: WhatsApp'),document.fonts.load('600 40px "IBM Plex Mono"','x')]).then(()=>{
  const lg=new Image();lg.onload=lg.onerror=()=>{build();window.__ready=true;};lg.src='logo.png';});

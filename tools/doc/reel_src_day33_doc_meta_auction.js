// STYLE: DOC (documentary). Day 33 / Reel 39: how the Meta ad auction picks which ad shows (3 things decide).
// Medium: ledger-paper plates (#dce2cf, ruled, red margin) on a dark navy blotter with a cutting-mat grid, filmed by one camera
// that pans plate to plate with slow push-ins, 12 fps film grain, a little handheld drift, typed headings (Special Elite / Courier Prime),
// graphite-blue marginalia (Caveat), amber lower-third source labels.
// One authored moment: the auction paddle rises on the winning (lower-bid) ad. No fades, no glow, no whoosh on every move.
const INK='#1b1d1a',PAPER='#dce2cf',PAPER2='#e8ecdc',RED='#b0301f',AMBER='#d49a2a',PEN='#243b6b',GREY='#6c7266',TEAL='#1f6f6a',CREAM='#eeeadb',CARD='#f6f4e8';
const TOTAL=36.9;
const cvs=document.createElement('canvas').getContext('2d');
function fitSize(txt,font,wt,maxW,maxS){cvs.font=wt+' 100px "'+font+'"';return Math.min(maxS,Math.floor(100*maxW/cvs.measureText(txt).width));}
function tx(par,s,x,y,o={}){return mk(par,'abs',Object.assign({left:x+'px',top:y+'px',whiteSpace:'nowrap',lineHeight:'1',color:o.c||INK,fontFamily:o.f||'Special Elite',fontWeight:o.w||'400',fontSize:(o.s||40)+'px',letterSpacing:(o.ls||0)+'px'},o.css||{}),s);}
function typed(n,str,t0,cps,cur=true){CBS.push(t=>{const k=clamp(Math.floor((t-t0)*cps),0,str.length);const done=k>=str.length;n.textContent=t<t0?'':(str.slice(0,k)+((cur&&!done)?'|':''));});}
function write(n,t0,dur,ease='lin'){n._clip=t=>{const p=(EASE[ease]||ease)(clamp((t-t0)/dur));return `inset(-14% ${p>=1?'-14px':((1-p)*100)+'%'} -14% -2%)`;};init(n,{o:1});CBS.push(t=>{n.style.visibility=t<t0?'hidden':'visible';});return n;}
function ellPts(cx,cy,rx,ry,n=14,start=-0.5){const p=[];for(let i=0;i<=n;i++){const a=start+i/n*Math.PI*2*1.07;p.push([cx+Math.cos(a)*rx,cy+Math.sin(a)*ry]);}return p;}

// ---- rig (handheld drift) > shake (page jolt) > world (camera)
const rig=mk(S,'abs',{left:'0px',top:'0px',width:'1080px',height:'1920px'});
const shake=mk(rig,'abs',{left:'0px',top:'0px',width:'1080px',height:'1920px'});
const world=mk(shake,'abs',{left:'0px',top:'0px',width:'1080px',height:'1920px',transformOrigin:'0 0'});
CBS.push(t=>{const jx=1.7*Math.sin(t*1.7)+1.1*Math.sin(t*3.1+1),jy=1.5*Math.sin(t*1.3+2)+0.9*Math.sin(t*2.9),jr=0.12*Math.sin(t*1.1+.5);rig.style.transform=`translate(${jx.toFixed(2)}px,${jy.toFixed(2)}px) rotate(${jr.toFixed(3)}deg)`;});
function bump(t,a=11){to(shake,t,.04,{x:a,y:a*.8},'lin');to(shake,t+.04,.2,{x:0,y:0},'out');}
const CX=[540,1840,3140,4440,5740,7040],CY=700;
function camPos(i,s,dx=0,dy=0){return {x:540-s*(CX[i]+dx),y:775-s*(CY+dy),s};}
function camTo(t0,d,i,s,e='inout',dx=0,dy=0){to(world,t0,d,camPos(i,s,dx,dy),e);}
init(world,camPos(0,1.06));
// timeline: hold/drift on a plate, then pan (pans sit in the gaps between voice rows)
to(world,0,2.7,camPos(0,1.085,6,-6),'lin');
camTo(2.7,.8,1,1.06);            to(world,3.5,6.4,camPos(1,1.085,-14,10),'lin');
camTo(9.95,.7,2,1.06);           to(world,10.65,9.5,camPos(2,1.085,10,8),'lin');
camTo(20.15,.6,3,1.06);          to(world,20.75,4.8,camPos(3,1.085,-10,-8),'lin');
camTo(25.55,.6,4,1.06);          to(world,26.15,2.9,camPos(4,1.085,12,6),'lin');
camTo(29.1,.6,5,1.06);           to(world,29.7,3.2,camPos(5,1.085,-12,6),'lin');

// ---- desk: navy blotter with a cutting-mat grid
mk(world,'abs',{left:'-900px',top:'-400px',width:'9800px',height:'2800px',background:'linear-gradient(180deg,#1b2336 0%,#121826 100%)'});
mk(world,'abs',{left:'-900px',top:'-400px',width:'9800px',height:'2800px',backgroundImage:'repeating-linear-gradient(0deg,rgba(255,255,255,.05) 0px,rgba(255,255,255,.05) 1px,rgba(0,0,0,0) 1px,rgba(0,0,0,0) 70px),repeating-linear-gradient(90deg,rgba(255,255,255,.05) 0px,rgba(255,255,255,.05) 1px,rgba(0,0,0,0) 1px,rgba(0,0,0,0) 70px)'});
mk(world,'abs',{left:'-900px',top:'-400px',width:'9800px',height:'2800px',backgroundImage:'repeating-linear-gradient(45deg,rgba(255,255,255,.018) 0px,rgba(255,255,255,.018) 2px,rgba(0,0,0,0) 2px,rgba(0,0,0,0) 8px)'});

// ---- desk props
function prop(css,rot,html){const n=mk(world,'abs',css,html);init(n,{r:rot});return n;}
prop({left:'380px',top:'1310px',width:'520px',height:'30px',borderRadius:'4px 15px 15px 4px',background:'linear-gradient(180deg,#e8c14a 0%,#d0a02a 55%,#a97d1c 100%)',boxShadow:'10px 14px 16px rgba(0,0,0,.5)'},-8);
prop({left:'860px',top:'1306px',width:'54px',height:'30px',borderRadius:'3px',background:'#d98a8a'},-8);
prop({left:'1700px',top:'1290px',width:'250px',height:'250px',borderRadius:'50%',border:'12px solid rgba(220,200,160,.10)',mixBlendMode:'screen'},0);
prop({left:'2620px',top:'1280px',width:'100px',height:'200px'},14,'<svg viewBox="0 0 60 105" width="100%" height="100%"><path d="M16 80 V22 a14 14 0 0 1 28 0 V76 a8 8 0 0 1 -16 0 V30" fill="none" stroke="#b9bdc4" stroke-width="5" stroke-linecap="round"/></svg>');
prop({left:'3700px',top:'1296px',width:'360px',height:'260px',background:'linear-gradient(172deg,#2a3550 0%,#232d45 100%)',boxShadow:'10px 14px 16px rgba(0,0,0,.5)'},-4);
prop({left:'4900px',top:'1290px',width:'250px',height:'250px',borderRadius:'50%',border:'12px solid rgba(220,200,160,.09)',mixBlendMode:'screen'},0);
prop({left:'5800px',top:'1310px',width:'520px',height:'30px',borderRadius:'4px 15px 15px 4px',background:'linear-gradient(180deg,#e8c14a 0%,#d0a02a 55%,#a97d1c 100%)',boxShadow:'10px 14px 16px rgba(0,0,0,.5)'},6);
prop({left:'6700px',top:'1286px',width:'100px',height:'200px'},-10,'<svg viewBox="0 0 60 105" width="100%" height="100%"><path d="M16 80 V22 a14 14 0 0 1 28 0 V76 a8 8 0 0 1 -16 0 V30" fill="none" stroke="#b9bdc4" stroke-width="5" stroke-linecap="round"/></svg>');

// ---- plates (ledger paper)
function plate(i,w,h,rot,dy=0){const n=mk(world,'abs',{left:(CX[i]-w/2)+'px',top:(CY+dy-h/2)+'px',width:w+'px',height:h+'px',background:`linear-gradient(172deg,${PAPER2} 0%,${PAPER} 100%)`,boxShadow:'18px 28px 38px rgba(0,0,0,.6), 3px 4px 0 rgba(0,0,0,.3)'});init(n,{r:rot});
  mk(n,'abs',{left:'0px',top:'0px',width:w+'px',height:h+'px',backgroundImage:'repeating-linear-gradient(0deg,rgba(40,90,80,.15) 0px,rgba(40,90,80,.15) 1px,rgba(0,0,0,0) 1px,rgba(0,0,0,0) 38px)'});
  mk(n,'abs',{left:'34px',top:'0px',width:'3px',height:h+'px',background:'rgba(176,48,31,.30)'});
  mk(n,'abs',{left:'0px',top:'0px',width:w+'px',height:h+'px',boxShadow:'inset 0 0 70px rgba(70,90,60,.28)'});return n;}
const PW=760,PH=940;
function title(par,str,t0,x=60,y=52,cps=30){const n=tx(par,'',x,y,{f:'Courier Prime',w:'700',s:32,ls:4});typed(n,str,t0,cps);mk(par,'abs',{left:x+'px',top:(y+52)+'px',width:'640px',height:'5px',background:INK});return n;}
function lower(t0,t1,l1,l2){const n=mk(S,'abs',{left:'120px',top:'1158px',width:'700px',height:'86px'});
  mk(n,'abs',{left:'0px',top:'0px',width:'700px',height:'86px',background:'rgba(10,12,16,.92)'});
  mk(n,'abs',{left:'0px',top:'0px',width:'9px',height:'86px',background:AMBER});
  tx(n,l1,28,13,{f:'Montserrat',w:'700',s:20,c:AMBER,ls:2});tx(n,l2,28,44,{f:'Courier Prime',w:'700',s:25,c:CREAM});
  init(n,{o:0,x:-44});to(n,t0,.35,{o:1,x:0},'expo');to(n,t1,.25,{o:0,x:-24},'soft');return n;}
function svgIcon(par,css,html){return mk(par,'abs',css,html);}
const ICON_COIN='<svg viewBox="0 0 100 100" width="100%" height="100%"><circle cx="50" cy="50" r="42" fill="#e3b13a" stroke="#1b1d1a" stroke-width="6"/><circle cx="50" cy="50" r="27" fill="none" stroke="#1b1d1a" stroke-width="4"/></svg>';
const ICON_PERSON='<svg viewBox="0 0 100 100" width="100%" height="100%"><circle cx="50" cy="32" r="19" fill="#f6f4e8" stroke="#1b1d1a" stroke-width="6"/><path d="M14 90 C14 62 30 54 50 54 C70 54 86 62 86 90 Z" fill="#f6f4e8" stroke="#1b1d1a" stroke-width="6" stroke-linejoin="round"/></svg>';
const ICON_EYE='<svg viewBox="0 0 100 100" width="100%" height="100%"><path d="M8 50 C26 22 74 22 92 50 C74 78 26 78 8 50 Z" fill="#f6f4e8" stroke="#1f6f6a" stroke-width="6" stroke-linejoin="round"/><circle cx="50" cy="50" r="13" fill="#1f6f6a"/></svg>';
const ICON_EYE_X='<svg viewBox="0 0 100 100" width="100%" height="100%"><path d="M8 50 C26 22 74 22 92 50 C74 78 26 78 8 50 Z" fill="#f6f4e8" stroke="#b0301f" stroke-width="6" stroke-linejoin="round"/><circle cx="50" cy="50" r="13" fill="#b0301f"/><path d="M18 86 L84 14" stroke="#b0301f" stroke-width="8" stroke-linecap="round"/></svg>';

function build(){
  // ======== PLATE A: the hook (frame 0 shows the claim)
  const A=plate(0,PW,PH,-1.2);
  tx(A,'META  ·  AD AUCTION',60,52,{f:'Courier Prime',w:'700',s:26,c:GREY,ls:4});
  mk(A,'abs',{left:'60px',top:'100px',width:'640px',height:'6px',background:INK});
  let y=150;const lines=['3 THINGS','DECIDE IF','YOUR AD'];const szs=[];
  lines.forEach(s=>{const sz=fitSize(s,'Special Elite','400',640,150);szs.push(sz);tx(A,s,60,y,{s:sz});y+=Math.round(sz*1.06);});
  const szw=fitSize('WINS.','Special Elite','400',640,150);
  const wn=tx(A,'WINS.',60,y+10,{s:szw,c:RED});
  const svgA=svgLayer(A,{left:'0px',top:'0px',width:PW+'px',height:PH+'px'},PW,PH);
  stroke(svgA.svg,wobble(ellPts(60+322,150+szs[0]*.47,338,szs[0]*.60,16,-0.3),3,11),{color:PEN,w:7,t0:.45,dur:.55,ease:'inout'});
  tx(A,'yourshop.pk  ·  one ad, many rivals',60,850,{f:'Courier Prime',w:'400',s:24,c:GREY});

  // ======== PLATE B: the auction (who competes)
  const B=plate(1,PW,PH,1.0);
  title(B,'THE AUCTION',3.55);tx(B,'ILLUSTRATIVE',480,60,{f:'Courier Prime',w:'700',s:22,c:GREY,ls:3});
  const ph=mk(B,'abs',{left:'320px',top:'140px',width:'250px',height:'400px',border:'5px solid '+INK,borderRadius:'30px',background:CARD,boxSizing:'border-box'});
  mk(ph,'abs',{left:'20px',top:'22px',width:'38px',height:'38px',borderRadius:'50%',background:'#b9bdb0'});
  mk(ph,'abs',{left:'70px',top:'30px',width:'100px',height:'10px',background:'#b9bdb0'});mk(ph,'abs',{left:'70px',top:'46px',width:'66px',height:'8px',background:'#d0d3c7'});
  mk(ph,'abs',{left:'20px',top:'78px',width:'200px',height:'84px',background:'#d8dbcd'});
  const slot=mk(ph,'abs',{left:'20px',top:'176px',width:'200px',height:'124px',border:'4px dashed '+AMBER,boxSizing:'border-box'});
  const sl=tx(slot,'',46,50,{f:'Courier Prime',w:'700',s:24,c:AMBER,ls:2});typed(sl,'AD SLOT',4.5,12,false);
  mk(ph,'abs',{left:'20px',top:'316px',width:'200px',height:'10px',background:'#d0d3c7'});mk(ph,'abs',{left:'20px',top:'336px',width:'140px',height:'10px',background:'#d0d3c7'});
  init(ph,{o:0,y:40});to(ph,3.55,.5,{o:1,y:0},'expo');
  const n1=tx(B,'one chance',44,230,{f:'Caveat',w:'700',s:42,c:PEN});init(n1,{r:-3});write(n1,4.15,.8,'lin');
  const n2=tx(B,'to show an ad',44,276,{f:'Caveat',w:'700',s:42,c:PEN});init(n2,{r:-3});write(n2,4.65,.9,'lin');
  const chips=[];
  ['A','B','C','D','E'].forEach((L,i)=>{
    const c=mk(B,'abs',{left:(60+i*132)+'px',top:'640px',width:'112px',height:'96px',background:CARD,border:'3px solid '+INK,boxSizing:'border-box'});
    mk(c,'abs',{left:'0px',top:'0px',width:'106px',height:'10px',background:i<3?AMBER:'#9a9f90'});
    tx(c,'AD '+L,14,24,{f:'Courier Prime',w:'700',s:24});
    [54,70].forEach((yy,k)=>mk(c,'abs',{left:'14px',top:yy+'px',width:(k?50:78)+'px',height:'6px',background:'#a7ab9a'}));
    init(c,{o:0,y:-110});to(c,5.72+i*.13,.32,{o:1,y:0},'out');chips.push(c);});
  const svB=svgLayer(B,{left:'0px',top:'0px',width:PW+'px',height:PH+'px'},PW,PH);
  stroke(svB.svg,line(60,764,436,766,6,1.2,5),{color:INK,w:5,t0:7.45,dur:.4});
  stroke(svB.svg,line(60,752,60,764,2,.6,6),{color:INK,w:5,t0:7.4,dur:.12});stroke(svB.svg,line(436,752,436,766,2,.6,7),{color:INK,w:5,t0:7.8,dur:.12});
  const la=tx(B,'',60,778,{f:'Courier Prime',w:'700',s:22,c:INK});typed(la,'AIMED AT THIS PERSON',7.7,30,false);
  [0,1,2].forEach(i=>{});
  [3,4].forEach(i=>{to(chips[i],8.9,.3,{o:.32},'out');});
  stroke(svB.svg,line(466,650,558,726,4,1.2,12),{color:RED,w:7,t0:8.55,dur:.2});stroke(svB.svg,line(558,650,466,726,4,1.2,13),{color:RED,w:7,t0:8.72,dur:.2});
  stroke(svB.svg,line(598,650,690,726,4,1.2,14),{color:RED,w:7,t0:8.62,dur:.2});stroke(svB.svg,line(690,650,598,726,4,1.2,15),{color:RED,w:7,t0:8.8,dur:.2});
  stroke(svB.svg,line(456,764,700,766,4,1.2,8),{color:INK,w:5,t0:8.5,dur:.3});
  const lb=tx(B,'',456,778,{f:'Courier Prime',w:'700',s:22,c:RED});typed(lb,'NOT AIMED AT THEM',8.7,30,false);
  [0,1,2].forEach(i=>{to(chips[i],8.2,.35,{y:-16},'out');});
  [[116,330],[248,445],[380,510]].forEach(([cx,tx2],i)=>{stroke(svB.svg,line(cx,622,tx2,462,6,1.6,20+i),{color:AMBER,w:7,t0:9.1+i*.1,dur:.4,ease:'inout'});});
  const n3=tx(B,'they',596,300,{f:'Caveat',w:'700',s:42,c:PEN});init(n3,{r:3});write(n3,9.2,.3,'lin');
  const n4=tx(B,'compete',596,344,{f:'Caveat',w:'700',s:42,c:PEN});init(n4,{r:3});write(n4,9.4,.5,'lin');

  // ======== PLATE C: total value, parts 1 and 2
  const C=plate(2,PW,PH,-0.8);
  title(C,'THE WINNER',10.7);
  const hl1=['HIGHEST TOTAL','VALUE WINS.'];const hsz=Math.min(...hl1.map(s=>fitSize(s,'Special Elite','400',640,100)));
  hl1.forEach((s,i)=>{const n=tx(C,'',60,150+i*Math.round(hsz*1.12),{s:hsz,c:i?RED:INK});typed(n,s,10.6+i*.78,19,false);});
  const c1=mk(C,'abs',{left:'60px',top:'360px',width:'640px',height:'170px',background:CARD,border:'3px solid '+INK,boxSizing:'border-box',boxShadow:'5px 8px 0 rgba(0,0,0,.18)'});
  svgIcon(c1,{left:'26px',top:'36px',width:'96px',height:'96px'},ICON_COIN);
  tx(c1,'1 · YOUR BID',150,34,{f:'Courier Prime',w:'700',s:42});
  const wp=tx(c1,'what you\'d pay',150,98,{f:'Caveat',w:'700',s:54,c:PEN});write(wp,13.62,.8,'lin');
  init(c1,{o:0,y:46});to(c1,12.5,.34,{o:1,y:0},'expo');
  const c2=mk(C,'abs',{left:'60px',top:'560px',width:'640px',height:'230px',background:CARD,border:'3px solid '+INK,boxSizing:'border-box',boxShadow:'5px 8px 0 rgba(0,0,0,.18)'});
  svgIcon(c2,{left:'26px',top:'62px',width:'96px',height:'96px'},ICON_PERSON);
  tx(c2,'2 · ESTIMATED',150,24,{f:'Courier Prime',w:'700',s:40});tx(c2,'ACTION RATES',150,68,{f:'Courier Prime',w:'700',s:40});
  const q1=tx(c2,'',150,136,{f:'Courier Prime',w:'400',s:27,c:'#3b3d36'});typed(q1,'Is THIS person likely',17.25,21,false);
  const q2=tx(c2,'',150,172,{f:'Courier Prime',w:'400',s:27,c:'#3b3d36'});typed(q2,'to engage, or convert?',18.4,21,false);
  init(c2,{o:0,y:46});to(c2,14.82,.34,{o:1,y:0},'expo');
  const svC=svgLayer(C,{left:'0px',top:'0px',width:PW+'px',height:PH+'px'},PW,PH);
  stroke(svC.svg,line(262,731,328,732,3,1.0,31),{color:PEN,w:5,t0:17.8,dur:.28});

  // ======== PLATE D: part 3, ad quality
  const D=plate(3,PW,PH,1.2);
  title(D,'3 · AD QUALITY',20.78);tx(D,'ILLUSTRATIVE',480,60,{f:'Courier Prime',w:'700',s:22,c:GREY,ls:3});
  const ad=mk(D,'abs',{left:'110px',top:'150px',width:'540px',height:'340px',background:CARD,border:'3px solid '+INK,boxSizing:'border-box',boxShadow:'6px 10px 0 rgba(0,0,0,.2)'});
  svgIcon(ad,{left:'18px',top:'18px',width:'504px',height:'168px'},'<svg viewBox="0 0 504 168" width="100%" height="100%"><rect width="504" height="168" fill="#c7cfb6"/><circle cx="410" cy="52" r="26" fill="#e3b13a"/><path d="M0 168 L120 70 L210 140 L300 86 L420 168 Z" fill="#8fa38a"/><path d="M0 168 L80 118 L170 168 Z" fill="#6f8a74"/></svg>');
  mk(ad,'abs',{left:'18px',top:'208px',width:'330px',height:'14px',background:'#9ea295'});mk(ad,'abs',{left:'18px',top:'234px',width:'240px',height:'14px',background:'#b9bdb0'});
  const btn=mk(ad,'abs',{left:'18px',top:'272px',width:'170px',height:'46px',background:TEAL,color:'#f6f4e8',fontFamily:'Courier Prime',fontWeight:'700',fontSize:'22px',textAlign:'center',lineHeight:'46px',letterSpacing:'2px'},'SHOP NOW');
  init(ad,{o:0,y:60});to(ad,20.95,.45,{o:1,y:0},'expo');
  const fb=tx(D,'feedback from people',60,640,{f:'Caveat',w:'700',s:56,c:PEN});init(fb,{r:-1.5});write(fb,23.1,1.55,'lin');
  const tg1=mk(D,'abs',{left:'60px',top:'530px',width:'300px',height:'96px',background:CARD,border:'4px solid '+TEAL,boxSizing:'border-box'});
  svgIcon(tg1,{left:'16px',top:'14px',width:'72px',height:'64px'},ICON_EYE);tx(tg1,'VIEWED',104,30,{f:'Courier Prime',w:'700',s:36,c:TEAL});
  init(tg1,{o:0,y:-40});to(tg1,24.12,.3,{o:1,y:0},'out');
  const tg2=mk(D,'abs',{left:'400px',top:'530px',width:'300px',height:'96px',background:CARD,border:'4px solid '+RED,boxSizing:'border-box'});
  svgIcon(tg2,{left:'16px',top:'14px',width:'72px',height:'64px'},ICON_EYE_X);tx(tg2,'HIDDEN',104,30,{f:'Courier Prime',w:'700',s:36,c:RED});
  init(tg2,{o:0,y:-40});to(tg2,24.74,.3,{o:1,y:0},'out');
  const svD=svgLayer(D,{left:'0px',top:'0px',width:PW+'px',height:PH+'px'},PW,PH);
  stroke(svD.svg,line(210,528,250,494,4,1.2,41),{color:TEAL,w:6,t0:24.35,dur:.25});
  stroke(svD.svg,line(550,528,510,494,4,1.2,42),{color:RED,w:6,t0:24.95,dur:.25});

  // ======== PLATE E: the flip, illustrative bars, then the paddle
  const E=plate(4,PW,PH,-1.0);
  title(E,'WHO WINS?',26.15);tx(E,'ILLUSTRATIVE, NOT REAL DATA',60,112,{f:'Courier Prime',w:'700',s:22,c:GREY,ls:1});
  const rows=[['BID',140,26.2,[460,255]],['ESTIMATED ACTION RATE',290,26.75,[165,420]],['AD QUALITY',440,27.2,[205,410]],['TOTAL VALUE',610,27.75,[280,375]]];
  mk(E,'abs',{left:'60px',top:'585px',width:'640px',height:'4px',background:INK});
  rows.forEach(([lab,yy,t0,[a,b]],i)=>{
    const L=tx(E,lab,60,yy,{f:'Courier Prime',w:'700',s:26});between(L,t0-.1,null);
    const t1=tx(E,'YOURS',60,yy+44,{f:'Courier Prime',w:'700',s:24,c:GREY});between(t1,t0,null);
    const t2=tx(E,'THEIRS',60,yy+88,{f:'Courier Prime',w:'700',s:24,c:TEAL});between(t2,t0,null);
    const ba=mk(E,'abs',{left:'180px',top:(yy+42)+'px',width:a+'px',height:'28px',background:'#8d927f'});wipe(ba,t0,.5,'right');
    const bb=mk(E,'abs',{left:'180px',top:(yy+86)+'px',width:b+'px',height:'28px',background:TEAL});wipe(bb,t0+.18,.5,'right');});
  const svE=svgLayer(E,{left:'0px',top:'0px',width:PW+'px',height:PH+'px'},PW,PH);
  stroke(svE.svg,wobble(ellPts(180+230,140+56,278,36,16,-0.5),3,21),{color:PEN,w:5,t0:28.1,dur:.5,ease:'inout'});
  const hb=tx(E,'higher bid',480,214,{f:'Caveat',w:'700',s:46,c:PEN});init(hb,{r:-3});write(hb,28.2,.6,'lin');
  const pad=mk(E,'abs',{left:'572px',top:'636px',width:'128px',height:'170px'});
  mk(pad,'abs',{left:'4px',top:'0px',width:'120px',height:'120px',borderRadius:'50%',background:CARD,border:'8px solid '+INK,boxSizing:'border-box'});
  tx(pad,'WINS',24,44,{s:34,c:RED});
  mk(pad,'abs',{left:'52px',top:'116px',width:'24px',height:'44px',background:'#8a6a3c',border:'3px solid '+INK,boxSizing:'border-box'});
  init(pad,{o:0,y:80,r:-14});to(pad,28.95,.16,{o:1,y:0,r:-6},'expo');
  bump(28.95,12);

  // ======== PLATE F: the check
  const F=plate(5,PW,PH,0.8);
  title(F,'THE CHECK',29.5);tx(F,'ILLUSTRATIVE',480,60,{f:'Courier Prime',w:'700',s:22,c:GREY,ls:3});
  const card=mk(F,'abs',{left:'50px',top:'150px',width:'660px',height:'560px',background:'#fbfbf8',border:'2px solid #c9c4b4',boxShadow:'6px 10px 18px rgba(0,0,0,.35)'});
  init(card,{o:0,y:56});to(card,29.55,.4,{o:1,y:0},'expo');
  const ct1=tx(card,'',28,34,{f:'Montserrat',w:'800',s:34,c:'#202124'});typed(ct1,'Ad relevance diagnostics',30.1,17,false);
  mk(card,'abs',{left:'28px',top:'92px',width:'604px',height:'3px',background:'#dcdfe2'});
  const qq=['Was this ad relevant','to the audience','it reached?'];
  qq.forEach((s,i)=>{const n=tx(card,'',28,130+i*74,{s:50,c:i===2?RED:INK});typed(n,s,30.95+i*.36,22,false);});
  const svF=svgLayer(card,{left:'0px',top:'0px',width:'660px',height:'560px'},660,560);
  stroke(svF.svg,wobble(ellPts(28+320+107,130+26,120,36,14,-0.4),3,23),{color:PEN,w:6,t0:31.78,dur:.36,ease:'inout'});
  stroke(svF.svg,wobble(ellPts(500,420,70,70,14,-2.2),2,24),{color:PEN,w:8,t0:31.7,dur:.4});
  stroke(svF.svg,line(552,470,616,534,3,1.2,25),{color:PEN,w:12,t0:32.05,dur:.15});
  tx(card,'ILLUSTRATIVE SAMPLE',28,516,{f:'Courier Prime',w:'700',s:20,c:'#8a8f94',ls:3});

  // ---- lower thirds (screen space)
  const vg=mk(S,'abs',{left:'0px',top:'0px',width:'1080px',height:'1920px',background:'radial-gradient(ellipse 75% 62% at 50% 42%,rgba(0,0,0,0) 38%,rgba(0,0,0,.62) 100%)'});
  mk(S,'abs',{left:'0px',top:'0px',width:'1080px',height:'1920px',background:'#8aa0b8',mixBlendMode:'soft-light',opacity:'.12'});
  lower(3.8,9.85,'SOURCE: META BUSINESS HELP','About ad auctions · read 28 Dec 2026');
  lower(10.95,20.0,'SOURCE: META BUSINESS HELP','About ad auctions · read 28 Dec 2026');
  lower(21.0,25.45,'SOURCE: META BUSINESS HELP','About ad auctions · read 28 Dec 2026');
  lower(26.3,28.7,'SOURCE: META BUSINESS HELP','Bars are illustrative, not data');
  lower(30.0,32.15,'SOURCE: META BUSINESS HELP','Same page: ad relevance diagnostics');

  // ---- end card
  const ec=mk(S,'abs',{left:'0px',top:'0px',width:'1080px',height:'1920px',background:'#0d0d0c'});
  init(ec,{x:1080});to(ec,32.3,.55,{x:0},'inout');
  const lgw=mk(ec,'abs',{left:'350px',top:'310px',width:'380px',height:'240px'});
  const lg=document.createElement('img');lg.src='logo.png';lg.style.cssText='position:absolute;left:0;top:0;width:380px;height:auto';lgw.appendChild(lg);
  to(lgw,32.9,4.0,{s:1.05},'lin');
  const L3=[['SAVE THIS',32.55],['FOR YOUR NEXT',33.2],['AD REVIEW.',33.78]];let y3=690;
  L3.forEach(([s,t0],i)=>{const sz=fitSize(s,'Special Elite','400',768,112);cvs.font='400 100px "Special Elite"';const lw=cvs.measureText(s).width*sz/100;const n=tx(ec,'',Math.round(540-lw/2),y3,{s:sz,c:i===2?AMBER:CREAM});typed(n,s,t0,22,false);y3+=Math.round(sz*1.12);});
  const ct=tx(ec,'nexovamedia1@gmail.com  |  +92 322 2614169',156,1160,{f:'Courier Prime',w:'700',s:28,c:CREAM,css:{width:'768px',textAlign:'center'}});between(ct,34.7,null);
  const gcv=[];
  for(let i=0;i<3;i++)gcv.push(grain({seed:733+i*13,op:.5,mode:'overlay',alpha:46,scale:2}));
  CBS.push(t=>{const k=Math.floor(t*12)%3;gcv.forEach((c,i)=>{c.style.display=(i===k)?'block':'none';});});
}
Promise.all([document.fonts.load('400 40px "Special Elite"'),document.fonts.load('700 28px "Courier Prime"'),document.fonts.load('400 28px "Courier Prime"'),document.fonts.load('700 44px "Caveat"'),document.fonts.load('600 22px "Montserrat"'),document.fonts.load('700 22px "Montserrat"'),document.fonts.load('800 40px "Montserrat"'),document.fonts.load('900 90px "Montserrat"')]).then(()=>{
  build();renderAt(0);window.__ready=true;});

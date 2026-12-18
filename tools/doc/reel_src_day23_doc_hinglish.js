// STYLE: DOC (documentary). Day 23 / Reel 29 (Hinglish): Meta Pixel kya hai. Same medium as Day 19 (aged plates on a dark desk, one handheld camera, 12 fps grain).
// Medium: aged paper plates (#e6dbc2) lying on a dark desk, filmed by one camera that pans plate to plate with slow push-ins,
// 12 fps film grain, a little handheld drift, typed headings (Special Elite / Courier Prime), blue-pen marginalia (Caveat), amber lower-third source labels.
// One authored moment: the red NOT GUARANTEED stamp slams (page jolt + bass hit). No fades, no glow, no whoosh on every move.
const INK='#1d1a15',PAPER='#e6dbc2',PAPER2='#efe6d0',RED='#b0301f',AMBER='#d49a2a',PEN='#1f3b8f',GREY='#7a7466',GREEN='#2f6b3a',CREAM='#efe6d0';
const TOTAL=38.0;
const cvs=document.createElement('canvas').getContext('2d');
function fitSize(txt,font,wt,maxW,maxS){cvs.font=wt+' 100px "'+font+'"';return Math.min(maxS,Math.floor(100*maxW/cvs.measureText(txt).width));}
function tx(par,s,x,y,o={}){return mk(par,'abs',Object.assign({left:x+'px',top:y+'px',whiteSpace:'nowrap',lineHeight:'1',color:o.c||INK,fontFamily:o.f||'Special Elite',fontWeight:o.w||'400',fontSize:(o.s||40)+'px',letterSpacing:(o.ls||0)+'px'},o.css||{}),s);}
function typed(n,str,t0,cps,cur=true){CBS.push(t=>{const k=clamp(Math.floor((t-t0)*cps),0,str.length);const done=k>=str.length;n.textContent=t<t0?'':(str.slice(0,k)+((cur&&!done)?'|':''));});}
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
// timeline: hold/drift on a plate, then pan in the gaps between spoken rows
to(world,0,4.5,camPos(0,1.085,6,-6),'lin');
camTo(4.50,.62,1,1.06);          to(world,5.12,10.65,camPos(1,1.085,-14,10),'lin');
camTo(15.78,.52,2,1.06);         to(world,16.30,6.5,camPos(2,1.085,10,8),'lin');
camTo(22.80,.60,3,1.06);         to(world,23.40,7.5,camPos(3,1.085,-10,-8),'lin');

// ---- desk
const desk=mk(world,'abs',{left:'-900px',top:'-400px',width:'9800px',height:'2800px',background:'linear-gradient(180deg,#1d221e 0%,#161a16 100%)'});
mk(world,'abs',{left:'-900px',top:'-400px',width:'9800px',height:'2800px',backgroundImage:'repeating-linear-gradient(90deg,rgba(0,0,0,.32) 0px,rgba(0,0,0,.32) 3px,rgba(0,0,0,0) 3px,rgba(0,0,0,0) 410px)'});
mk(world,'abs',{left:'-900px',top:'-400px',width:'9800px',height:'2800px',backgroundImage:'repeating-linear-gradient(0deg,rgba(255,255,255,.018) 0px,rgba(255,255,255,.018) 1px,rgba(0,0,0,0) 1px,rgba(0,0,0,0) 9px)'});

// ---- desk props (world space, give parallax and a lived-in table)
function prop(css,rot,html){const n=mk(world,'abs',css,html);init(n,{r:rot});return n;}
prop({left:'420px',top:'1300px',width:'470px',height:'26px',borderRadius:'13px',background:'linear-gradient(180deg,#2c4aa8 0%,#1f3b8f 55%,#162a68 100%)',boxShadow:'10px 14px 16px rgba(0,0,0,.5)'},-11);
prop({left:'820px',top:'1303px',width:'46px',height:'26px',borderRadius:'4px 13px 13px 4px',background:'#0f1d4a'},-11);
prop({left:'1560px',top:'1290px',width:'250px',height:'250px',borderRadius:'50%',border:'12px solid rgba(70,40,12,.34)',mixBlendMode:'multiply'},0);
prop({left:'2380px',top:'1320px',width:'430px',height:'24px',borderRadius:'3px',background:'linear-gradient(180deg,#e3b13a 0%,#c8932a 60%,#a97a1f 100%)',boxShadow:'10px 14px 16px rgba(0,0,0,.5)'},7);
prop({left:'2796px',top:'1316px',width:'42px',height:'24px',borderRadius:'2px',background:'#c9605a'},7);
prop({left:'3620px',top:'1280px',width:'120px',height:'210px'},12,'<svg viewBox="0 0 60 105" width="100%" height="100%"><path d="M16 80 V22 a14 14 0 0 1 28 0 V76 a8 8 0 0 1 -16 0 V30" fill="none" stroke="#a9a69c" stroke-width="5" stroke-linecap="round"/></svg>');
prop({left:'4700px',top:'1290px',width:'250px',height:'250px',borderRadius:'50%',border:'12px solid rgba(70,40,12,.30)',mixBlendMode:'multiply'},0);
prop({left:'5180px',top:'1310px',width:'470px',height:'26px',borderRadius:'13px',background:'linear-gradient(180deg,#2c4aa8 0%,#1f3b8f 55%,#162a68 100%)',boxShadow:'10px 14px 16px rgba(0,0,0,.5)'},9);
prop({left:'6560px',top:'1290px',width:'430px',height:'24px',borderRadius:'3px',background:'linear-gradient(180deg,#e3b13a 0%,#c8932a 60%,#a97a1f 100%)',boxShadow:'10px 14px 16px rgba(0,0,0,.5)'},-8);

// ---- plates
function plate(i,w,h,rot,dy=0){const n=mk(world,'abs',{left:(CX[i]-w/2)+'px',top:(CY+dy-h/2)+'px',width:w+'px',height:h+'px',background:`linear-gradient(172deg,${PAPER2} 0%,${PAPER} 100%)`,boxShadow:'18px 28px 38px rgba(0,0,0,.55), 3px 4px 0 rgba(0,0,0,.28)'});init(n,{r:rot});
  mk(n,'abs',{left:'0px',top:'0px',width:w+'px',height:h+'px',boxShadow:'inset 0 0 70px rgba(120,90,40,.28)'});return n;}
const PW=760,PH=940;
function title(par,str,t0,x=60,y=52,cps=30){const n=tx(par,'',x,y,{f:'Courier Prime',w:'700',s:32,ls:4});typed(n,str,t0,cps);mk(par,'abs',{left:x+'px',top:(y+52)+'px',width:'640px',height:'5px',background:INK});return n;}
function lower(t0,t1,l1,l2){const n=mk(S,'abs',{left:'120px',top:'1158px',width:'700px',height:'86px'});
  mk(n,'abs',{left:'0px',top:'0px',width:'700px',height:'86px',background:'rgba(12,12,10,.9)'});
  mk(n,'abs',{left:'0px',top:'0px',width:'9px',height:'86px',background:AMBER});
  tx(n,l1,28,13,{f:'Montserrat',w:'700',s:20,c:AMBER,ls:2});tx(n,l2,28,44,{f:'Courier Prime',w:'700',s:25,c:CREAM});
  init(n,{o:0,x:-44});to(n,t0,.35,{o:1,x:0},'expo');to(n,t1,.25,{o:0,x:-24},'soft');return n;}
function build(){
  // ======== PLATE A: the hook (frame 0 already shows the whole headline)
  const A=plate(0,PW,PH,-1.2);
  tx(A,'AD REPORT',60,52,{f:'Courier Prime',w:'700',s:28,c:GREY,ls:5});tx(A,'ILLUSTRATIVE',480,56,{f:'Courier Prime',w:'700',s:22,c:GREY,ls:3});
  mk(A,'abs',{left:'60px',top:'100px',width:'640px',height:'6px',background:INK});
  const a0=tx(A,'',60,138,{f:'Courier Prime',w:'700',s:36,c:GREY,ls:2});typed(a0,'AD PAR PAISA LAGA.',-2,40,false);
  const szA=fitSize('CLICK AAYE.','Special Elite','400',640,150);
  const a1=tx(A,'',60,196,{s:szA});typed(a1,'CLICK AAYE.',-1.5,30,false);
  const szQ=fitSize('PHIR?','Special Elite','400',640,170);
  const a2=tx(A,'',60,196+Math.round(szA*1.08),{s:szQ,c:RED});typed(a2,'PHIR?',-1.2,30,false);
  // ledger: two columns
  mk(A,'abs',{left:'60px',top:'520px',width:'290px',height:'270px',border:'4px solid '+INK,background:'rgba(255,255,255,.18)'});
  tx(A,'CLICKS',78,536,{f:'Courier Prime',w:'700',s:26,c:GREY,ls:4});
  mk(A,'abs',{left:'410px',top:'520px',width:'290px',height:'270px',border:'4px solid '+INK,background:'rgba(255,255,255,.18)'});
  tx(A,'KHAREEDARI',428,536,{f:'Courier Prime',w:'700',s:26,c:GREY,ls:4});
  const qm=tx(A,'?',0,0,{s:230,c:RED,css:{left:'490px',top:'585px'}});
  appear(qm,3.28,{d:.3,dy:0,s0:1.5});
  const svA=svgLayer(A,{left:'0px',top:'0px',width:PW+'px',height:PH+'px'},PW,PH);
  [[112,630,112,742,1.62],[158,628,158,744,1.80],[204,630,204,742,1.98],[250,628,250,744,2.16]].forEach(([x1,y1,x2,y2,t0],i)=>stroke(svA.svg,line(x1,y1,x2,y2,4,1.6,60+i),{color:PEN,w:7,t0,dur:.15,ease:'lin'}));
  stroke(svA.svg,line(92,724,276,650,5,1.8,70),{color:PEN,w:7,t0:2.34,dur:.2,ease:'lin'});
  stroke(svA.svg,wobble(ellPts(548,692,104,126,16,-0.4),3,21),{color:PEN,w:7,t0:3.9,dur:.5,ease:'inout'});

  // ======== PLATE B: what the Meta Pixel is
  const B=plate(1,PW,PH,1.0);
  title(B,'META PIXEL',6.5,60,52,12);tx(B,'FIG. 1',590,60,{f:'Courier Prime',w:'700',s:24,c:GREY,ls:3});
  const bw=mk(B,'abs',{left:'60px',top:'136px',width:'640px',height:'330px',background:'#fbf7ea',border:'3px solid '+INK,boxShadow:'6px 8px 0 rgba(0,0,0,.25)'});
  mk(bw,'abs',{left:'0px',top:'0px',width:'640px',height:'48px',background:'#d8d0b8',borderBottom:'3px solid '+INK});
  [0,1,2].forEach(i=>mk(bw,'abs',{left:(16+i*26)+'px',top:'14px',width:'16px',height:'16px',borderRadius:'50%',background:[RED,AMBER,GREEN][i]}));
  mk(bw,'abs',{left:'110px',top:'9px',width:'400px',height:'30px',background:'#fbf7ea',border:'2px solid '+INK,borderRadius:'15px'});
  tx(bw,'yourshop.pk',128,13,{f:'Courier Prime',w:'700',s:22,c:INK});
  mk(bw,'abs',{left:'24px',top:'70px',width:'592px',height:'46px',background:'#cfc6ac'});
  mk(bw,'abs',{left:'24px',top:'132px',width:'250px',height:'150px',background:'#d9d1b9'});
  [0,1,2,3].forEach(i=>mk(bw,'abs',{left:'296px',top:(138+i*36)+'px',width:(i===3?160:320)+'px',height:'12px',background:'#c9c0a8'}));
  tx(bw,'ILLUSTRATIVE',430,300,{f:'Courier Prime',w:'700',s:18,c:GREY,ls:2});
  appear(bw,7.92,{d:.45,dy:50});
  const cc=mk(B,'abs',{left:'60px',top:'540px',width:'460px',height:'250px',background:'#1d1a15',boxShadow:'8px 10px 0 rgba(0,0,0,.3)'});
  tx(cc,'&lt;head&gt;',28,22,{f:'Courier Prime',w:'700',s:30,c:CREAM});
  [0,2].forEach(i=>mk(cc,'abs',{left:'60px',top:(76+i*36)+'px',width:(i===0?340:300)+'px',height:'12px',background:'#6b6556'}));
  const pxbar=mk(cc,'abs',{left:'60px',top:'112px',width:'260px',height:'12px',background:AMBER});wipe(pxbar,11.72,.4);
  tx(cc,'&lt;/head&gt;',28,180,{f:'Courier Prime',w:'700',s:30,c:CREAM});
  appear(cc,10.78,{d:.45,dy:70});
  const svB=svgLayer(bw,{left:'0px',top:'0px',width:'640px',height:'330px'},640,330);
  stroke(svB.svg,wobble([[60,215],[130,170],[210,230],[300,190],[390,250],[470,205],[560,260]],3,31),{color:AMBER,w:8,t0:12.9,dur:1.45,ease:'inout'});
  const nb1=tx(B,'ek chhota code',440,490,{f:'Caveat',w:'700',s:42,c:PEN,css:{transform:'rotate(-2deg)'}});write(nb1,11.2,.75,'lin');
  const nb2=tx(B,'visitor ki activity',60,478,{f:'Caveat',w:'700',s:44,c:PEN,css:{transform:'rotate(-1.5deg)'}});write(nb2,13.42,.8,'lin');
  const svB2=svgLayer(B,{left:'0px',top:'0px',width:PW+'px',height:PH+'px'},PW,PH);
  stroke(svB2.svg,line(62,530,330,528,5,1.6,41),{color:PEN,w:5,t0:14.08,dur:.45});

  // ======== PLATE C: the action is called an event
  const C=plate(2,PW,PH,-0.8);
  title(C,'ACTION = EVENT',16.35,60,52,18);
  tx(C,'STANDARD EVENTS',60,126,{f:'Courier Prime',w:'700',s:22,c:GREY,ls:4});
  const ev=[['Purchase',18.05,9],['AddToCart',19.05,11],['Lead',20.10,6]];
  ev.forEach(([s,t0,cps],i)=>{
    const y=170+i*160;
    const ph=mk(C,'abs',{left:'60px',top:y+'px',width:'640px',height:'130px',border:'3px dashed #9a927c',background:'rgba(255,255,255,.14)'});
    between(ph,17.55+i*.1,null);
    const cd=mk(C,'abs',{left:'60px',top:y+'px',width:'640px',height:'130px',background:'#fbf7ea',border:'3px solid '+INK,boxShadow:'0 5px 0 rgba(0,0,0,.28)'});
    mk(cd,'abs',{left:'24px',top:'38px',width:'54px',height:'54px',border:'4px solid '+INK});
    const nm=tx(cd,'',104,26,{s:fitSize(s,'Special Elite','400',500,76)});typed(nm,s,t0,cps,false);
    appear(cd,t0-.22,{d:.3,dy:40});
    const sv=svgLayer(cd,{left:'0px',top:'0px',width:'640px',height:'130px'},640,130);
    svgEl(sv.svg,'path',{d:'M0 0',fill:'none'});
    stroke(sv.svg,wobble([[30,66],[48,86],[82,40]],2,81+i),{color:PEN,w:8,t0:t0+s.length/cps+.08,dur:.18,ease:'lin'});
  });
  const evl=tx(C,'',60,676,{s:94,c:RED});typed(evl,'= EVENT',20.96,14,false);
  const svC=svgLayer(C,{left:'0px',top:'0px',width:PW+'px',height:PH+'px'},PW,PH);
  stroke(svC.svg,line(60,782,470,786,6,1.8,91),{color:PEN,w:6,t0:21.5,dur:.45});

  // ======== PLATE D: the check
  const D=plate(3,PW,PH,1.2);
  title(D,'AAJ KA CHECK',23.5,60,52,16);
  const s1=tx(D,'',60,130,{f:'Courier Prime',w:'700',s:30,c:INK,ls:2});typed(s1,'1  EK PAGE KHOLEIN',25.0,14,false);
  const s2=tx(D,'',60,176,{f:'Courier Prime',w:'700',s:30,c:INK,ls:2});typed(s2,'2  EVENTS MANAGER',27.35,14,false);
  const s3=tx(D,'',60,222,{f:'Courier Prime',w:'700',s:30,c:RED,ls:2});typed(s3,'3  PAGEVIEW AAYA?',29.15,16,false);
  const em=mk(D,'abs',{left:'50px',top:'290px',width:'660px',height:'306px',background:'#fbfbf8',border:'2px solid #c9c4b4',boxShadow:'6px 10px 18px rgba(0,0,0,.35)'});
  [[-26,-1],[640,1]].forEach(([x,k])=>{const tp=mk(D,'abs',{left:(50+x)+'px',top:'276px',width:'96px',height:'34px',background:'rgba(224,206,140,.88)'});init(tp,{r:k*28});});
  tx(em,'Events Manager',28,24,{f:'Montserrat',w:'600',s:22,c:'#5f6368'});
  mk(em,'abs',{left:'28px',top:'66px',width:'604px',height:'3px',background:'#dcd8ca'});
  [0,1].forEach(i=>{const g=mk(em,'abs',{left:'28px',top:(76+i*60)+'px',width:'604px',height:'46px',background:'#f1efe8',border:'2px solid #e2dfd2'});mk(g,'abs',{left:'22px',top:'18px',width:(i?170:230)+'px',height:'10px',background:'#d3cfc0'});});
  tx(em,'ILLUSTRATIVE SAMPLE',330,30,{f:'Courier Prime',w:'700',s:20,c:'#8a8f94',ls:3});
  const row=mk(em,'abs',{left:'28px',top:'200px',width:'604px',height:'100px',background:'#fff',border:'2px solid #cfcab9'});
  const rn=tx(row,'',26,26,{f:'Courier Prime',w:'700',s:44,c:'#202124'});typed(rn,'PageView',29.16,16,false);
  const pill=mk(row,'abs',{left:'456px',top:'25px',width:'118px',height:'50px',background:'#137333',borderRadius:'25px',color:'#fff',fontFamily:'Montserrat',fontWeight:'800',fontSize:'24px',textAlign:'center',lineHeight:'50px',letterSpacing:'2px'},'NEW');
  appear(pill,29.62,{d:.3,dy:0,s0:1.4});
  const svD=svgLayer(em,{left:'0px',top:'0px',width:'660px',height:'330px'},660,330);
  stroke(svD.svg,wobble(ellPts(330,250,336,70,16,-0.5),3,17),{color:PEN,w:6,t0:29.95,dur:.5,ease:'inout'});
  const stampSz=fitSize('SAHI LAGA','Montserrat','900',360,84);
  const st=mk(D,'abs',{left:'140px',top:'614px',width:'480px',height:Math.round(stampSz*2.75)+'px',border:'11px solid '+GREEN,color:GREEN,fontFamily:'Montserrat',fontWeight:'900',fontSize:stampSz+'px',textAlign:'center',lineHeight:Math.round(stampSz*1.14)+'px',letterSpacing:'3px',paddingTop:Math.round(stampSz*.2)+'px',boxSizing:'border-box',mixBlendMode:'multiply',background:'rgba(240,235,215,.55)'},'PIXEL<br>SAHI LAGA');
  init(st,{o:0,s:1.55,r:-7});to(st,30.52,.1,{o:1,s:1,r:-7},'expo');
  CBS.push(()=>{});bump(30.52,11);

  // ---- grade + lower thirds (screen space)
  const vg=mk(S,'abs',{left:'0px',top:'0px',width:'1080px',height:'1920px',background:'radial-gradient(ellipse 75% 62% at 50% 42%,rgba(0,0,0,0) 38%,rgba(0,0,0,.62) 100%)'});
  mk(S,'abs',{left:'0px',top:'0px',width:'1080px',height:'1920px',background:'#c9852e',mixBlendMode:'soft-light',opacity:'.12'});
  lower(6.45,15.7,'SOURCE: META FOR DEVELOPERS','Meta Pixel');
  lower(16.4,22.7,'SOURCE: META FOR DEVELOPERS','Meta Pixel: standard events');
  lower(23.45,32.6,'SOURCE: META FOR DEVELOPERS','Meta Pixel: Get Started');

  // ---- end card (sell-our-service line, same as Day 22)
  const ec=mk(S,'abs',{left:'0px',top:'0px',width:'1080px',height:'1920px',background:'#0d0d0c'});
  init(ec,{x:1080});to(ec,32.78,.5,{x:0},'inout');
  const lgw=mk(ec,'abs',{left:'314px',top:'300px',width:'380px',height:'240px'});
  const lg=document.createElement('img');lg.src='logo.png';lg.style.cssText='position:absolute;left:0;top:0;width:380px;height:auto';lgw.appendChild(lg);
  to(lgw,33.0,5.0,{s:1.05},'lin');
  const L3=[['META ADS',33.26],['CHALWANE HAIN?',33.82],['MESSAGE KAREIN.',35.95]];let y3=670;
  L3.forEach(([s,t0],i)=>{const sz=fitSize(s,'Special Elite','400',700,112);cvs.font='400 100px "Special Elite"';const lw=cvs.measureText(s).width*sz/100;const n=tx(ec,'',Math.round(504-lw/2),y3,{s:sz,c:i===2?AMBER:CREAM});typed(n,s,t0,i===1?15:16,false);y3+=Math.round(sz*1.12);});
  const nx=tx(ec,'NEXOVA MEDIA',120,1010,{f:'Montserrat',w:'700',s:30,c:AMBER,ls:6,css:{width:'768px',textAlign:'center'}});between(nx,34.94,null);
  const ct=tx(ec,'nexovamedia1@gmail.com  |  +92 322 2614169',120,1160,{f:'Courier Prime',w:'700',s:28,c:CREAM,css:{width:'768px',textAlign:'center'}});between(ct,36.1,null);
  const gcv=[];
  for(let i=0;i<3;i++)gcv.push(grain({seed:700+i*13,op:.5,mode:'overlay',alpha:46,scale:2}));
  CBS.push(t=>{const k=Math.floor(t*12)%3;gcv.forEach((c,i)=>{c.style.display=(i===k)?'block':'none';});});
}
Promise.all([document.fonts.load('400 40px "Special Elite"'),document.fonts.load('700 28px "Courier Prime"'),document.fonts.load('400 28px "Courier Prime"'),document.fonts.load('700 44px "Caveat"'),document.fonts.load('600 22px "Montserrat"'),document.fonts.load('700 22px "Montserrat"'),document.fonts.load('800 40px "Montserrat"'),document.fonts.load('900 90px "Montserrat"')]).then(()=>{
  build();renderAt(0);window.__ready=true;});

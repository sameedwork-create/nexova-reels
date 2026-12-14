// STYLE: DOC (documentary). Day 19 / Reel 25: how Google finds your site (crawl, index, serve).
// Medium: aged paper plates (#e6dbc2) lying on a dark desk, filmed by one camera that pans plate to plate with slow push-ins,
// 12 fps film grain, a little handheld drift, typed headings (Special Elite / Courier Prime), blue-pen marginalia (Caveat), amber lower-third source labels.
// One authored moment: the red NOT GUARANTEED stamp slams (page jolt + bass hit). No fades, no glow, no whoosh on every move.
const INK='#1d1a15',PAPER='#e6dbc2',PAPER2='#efe6d0',RED='#b0301f',AMBER='#d49a2a',PEN='#1f3b8f',GREY='#7a7466',GREEN='#2f6b3a',CREAM='#efe6d0';
const TOTAL=36.3;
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
// timeline: hold/drift on a plate, then pan
to(world,0,2.75,camPos(0,1.085,6,-6),'lin');
camTo(2.75,.8,1,1.06);           to(world,3.55,6.15,camPos(1,1.085,-14,10),'lin');
camTo(9.7,.7,2,1.06);            to(world,10.4,5.05,camPos(2,1.085,10,8),'lin');
camTo(15.45,.65,3,1.06);         to(world,16.1,3.68,camPos(3,1.085,-10,-8),'lin');
camTo(19.78,.62,4,1.06);         to(world,20.4,6.05,camPos(4,1.085,12,6),'lin');
camTo(26.45,.75,5,1.06);         to(world,27.2,5.4,camPos(5,1.085,-12,6),'lin');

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
  // ======== PLATE A: the hook
  const A=plate(0,PW,PH,-1.2);
  tx(A,'SITE FILE',60,52,{f:'Courier Prime',w:'700',s:28,c:GREY,ls:5});tx(A,'ILLUSTRATIVE',480,56,{f:'Courier Prime',w:'700',s:22,c:GREY,ls:3});
  mk(A,'abs',{left:'60px',top:'100px',width:'640px',height:'6px',background:INK});
  let y=150;['YOUR','WEBSITE','IS LIVE.'].forEach(s=>{const sz=fitSize(s,'Special Elite','400',640,150);tx(A,s,60,y,{s:sz});y+=Math.round(sz*1.04);});
  const q=tx(A,'',60,y+36,{s:fitSize('ON GOOGLE?','Special Elite','400',640,130),c:RED});typed(q,'ON GOOGLE?',1.28,13);
  const qs=fitSize('ON GOOGLE?','Special Elite','400',640,130);
  const svgA=svgLayer(A,{left:'0px',top:'0px',width:PW+'px',height:PH+'px'},PW,PH);
  stroke(svgA.svg,wobble(ellPts(60+640/2,y+36+qs/2,360,qs*.78,16,-0.3),3,11),{color:PEN,w:7,t0:2.15,dur:.5,ease:'inout'});
  tx(A,'yourshop.pk',60,850,{f:'Courier Prime',w:'400',s:26,c:GREY});

  // ======== PLATE B: stage 1, crawling
  const B=plate(1,PW,PH,1.0);
  title(B,'STAGE 1 · CRAWLING',2.95);tx(B,'FIG. 1',590,60,{f:'Courier Prime',w:'700',s:24,c:GREY,ls:3});
  const sv=svgLayer(B,{left:'0px',top:'0px',width:PW+'px',height:PH+'px'},PW,PH);
  const N={h:[380,262],a:[190,415],b:[570,415],c:[110,585],d:[290,585],e:[470,585],f:[650,585]};
  const links=[['h','a'],['a','c'],['a','d'],['h','b'],['b','e'],['b','f']];
  links.forEach(([p,q],i)=>svgEl(sv.svg,'path',{d:line(N[p][0],N[p][1],N[q][0],N[q][1],5,1.4,20+i),stroke:'#a39b84','stroke-width':3,fill:'none','stroke-dasharray':'9 8'}));
  const times={h:3.5,a:4.5,c:5.0,d:5.5,b:6.0,e:6.5,f:7.0};
  const crawl=[['h','a',4.1],['a','c',4.6],['a','d',5.1],['h','b',5.6],['b','e',6.1],['b','f',6.6]];
  crawl.forEach(([p,q,t0],i)=>stroke(sv.svg,line(N[p][0],N[p][1],N[q][0],N[q][1],5,1.6,40+i),{color:AMBER,w:9,t0,dur:.38,ease:'inout'}));
  Object.keys(N).forEach(k=>{const [cx,cy]=N[k];
    mk(B,'abs',{left:(cx-42)+'px',top:(cy-54)+'px',width:'84px',height:'108px',border:'3px dashed #9a927c',background:'rgba(255,255,255,.22)'});
    const so=mk(B,'abs',{left:(cx-42)+'px',top:(cy-54)+'px',width:'84px',height:'108px',border:'4px solid '+(k==='h'?AMBER:INK),background:'#fbf7ea'});
    [24,44,64].forEach((yy,i)=>mk(so,'abs',{left:'12px',top:yy+'px',width:(i===2?34:54)+'px',height:'6px',background:'#8d8571'}));
    between(so,times[k],null);});
  tx(B,'yourshop.pk',380-80,262-54-30,{f:'Courier Prime',w:'700',s:22,c:INK,css:{width:'160px',textAlign:'center',left:(380-80)+'px'}});
  // tray with downloaded copies
  mk(B,'abs',{left:'60px',top:'700px',width:'640px',height:'118px',border:'4px solid '+INK,background:'rgba(0,0,0,.05)'});
  tx(B,'DOWNLOADED',76,710,{f:'Courier Prime',w:'700',s:20,c:GREY,ls:3});
  [['TEXT',76,6.22],['IMAGES',290,6.82],['VIDEOS',504,7.62]].forEach(([s,x,t0])=>{
    const c=mk(B,'abs',{left:x+'px',top:'746px',width:'188px',height:'58px',background:'#fbf7ea',border:'3px solid '+INK,color:INK,fontFamily:'Courier Prime',fontWeight:'700',fontSize:'28px',textAlign:'center',lineHeight:'52px',letterSpacing:'3px'},s);
    init(c,{o:0,y:-120});to(c,t0,.3,{o:1,y:0},'out');});
  const nb=tx(B,'crawler = automated program',150,126,{f:'Caveat',w:'700',s:40,c:PEN,css:{transform:'rotate(-2deg)'}});
  write(nb,8.2,.9,'lin');
  // ======== PLATE C: stage 2, indexing
  const C=plate(2,PW,PH,-0.8);
  title(C,'STAGE 2 · INDEXING',9.95);
  mk(C,'abs',{left:'60px',top:'140px',width:'640px',height:'560px',background:'#4a3822',border:'7px solid #2a1f12',boxShadow:'inset 0 12px 30px rgba(0,0,0,.55)'});
  const words=['shoes','bakery','dentist','recipes','tutor','salon','plumber','cafe','tailor'];
  words.forEach((w,i)=>{const col=i%3,row=Math.floor(i/3);
    const cd=mk(C,'abs',{left:(86+col*200)+'px',top:(168+row*134)+'px',width:'188px',height:'116px',background:'#fbf7ea',boxShadow:'0 4px 0 rgba(0,0,0,.35)'});
    mk(cd,'abs',{left:'0px',top:'0px',width:'188px',height:'6px',background:RED});
    tx(cd,w,16,34,{s:32});mk(cd,'abs',{left:'16px',top:'84px',width:'110px',height:'6px',background:'#c9c0a8'});
    init(cd,{o:0,y:-130});to(cd,10.55+i*.17,.3,{o:1,y:0},'out');});
  const me=mk(C,'abs',{left:'86px',top:'570px',width:'188px',height:'116px',background:'#fbf7ea',boxShadow:'0 4px 0 rgba(0,0,0,.35)',border:'4px solid '+AMBER});
  mk(me,'abs',{left:'0px',top:'0px',width:'180px',height:'6px',background:AMBER});tx(me,'yourshop.pk',12,38,{s:25});mk(me,'abs',{left:'12px',top:'84px',width:'110px',height:'6px',background:'#c9c0a8'});
  init(me,{o:0,x:700});to(me,12.15,.4,{o:1,x:0},'out');
  const gi=tx(C,'',60,716,{s:46});typed(gi,'THE GOOGLE INDEX',12.45,22);
  const nc=tx(C,'a large database',330,756,{f:'Caveat',w:'700',s:54,c:PEN,css:{transform:'rotate(-2deg)'}});write(nc,13.95,.85,'lin');
  const svC=svgLayer(C,{left:'0px',top:'0px',width:PW+'px',height:PH+'px'},PW,PH);
  stroke(svC.svg,wobble([[318,782],[270,762],[262,726]],2,5),{color:PEN,w:5,t0:14.75,dur:.4});
  stroke(svC.svg,line(262,726,246,746,2,1,9),{color:PEN,w:5,t0:15.1,dur:.12});
  stroke(svC.svg,line(262,726,282,742,2,1,10),{color:PEN,w:5,t0:15.12,dur:.12});

  // ======== PLATE D: stage 3, serving
  const D=plate(3,PW,PH,1.2);
  title(D,'STAGE 3 · SERVING',15.6);
  mk(D,'abs',{left:'60px',top:'140px',width:'640px',height:'86px',background:'#fbf7ea',border:'3px solid '+INK,borderRadius:'43px'});
  const sg=svgLayer(D,{left:'0px',top:'0px',width:PW+'px',height:PH+'px'},PW,PH);
  svgEl(sg.svg,'circle',{cx:112,cy:180,r:15,stroke:INK,'stroke-width':5,fill:'none'});svgEl(sg.svg,'path',{d:'M124 192 L138 206',stroke:INK,'stroke-width':6,'stroke-linecap':'round'});
  const qn=tx(D,'',160,163,{s:40});typed(qn,'best running shoes',16.05,19);
  const titles=['Running Shoes: A Simple Guide','How to Pick Running Shoes','Running Shoe Sizes Explained'];
  titles.forEach((tt,i)=>{const cy=262+i*180,t0=17.0+i*.4;
    const cd=mk(D,'abs',{left:'60px',top:cy+'px',width:'640px',height:'160px',background:'#fbf7ea',border:'2px solid #c9c0a8'});
    tx(cd,tt,22,14,{s:31,c:PEN});mk(cd,'abs',{left:'22px',top:'50px',width:(tt.length*17)+'px',height:'3px',background:PEN});
    tx(cd,'example.pk › '+['shoes','guides','sizes'][i],22,62,{f:'Courier Prime',w:'400',s:21,c:GREEN});
    const hl=mk(cd,'abs',{left:'20px',top:'94px',width:'176px',height:'32px',background:'rgba(212,154,42,.62)',mixBlendMode:'multiply'});wipe(hl,18.4+i*.13,.3,'right');
    tx(cd,['Running shoes that fit well, how to','Running shoes come in many types, so','Running shoe size can change by brand,'][i],22,96,{f:'Courier Prime',w:'400',s:22,c:'#4d493f'});
    tx(cd,['pick the right pair for your feet.','start with how and where you run.','so check the fit before you buy.'][i],22,126,{f:'Courier Prime',w:'400',s:22,c:'#4d493f'});
    init(cd,{o:0,y:46});to(cd,t0,.32,{o:1,y:0},'expo');});
  tx(D,'ILLUSTRATIVE',480,58,{f:'Courier Prime',w:'700',s:22,c:GREY,ls:3});

  // ======== PLATE E: the catch
  const E=plate(4,PW,PH,-1.0);
  title(E,'THE CATCH',19.98);
  [['CRAWL',40],['INDEX',285],['SERVE',530]].forEach(([s,x])=>{mk(E,'abs',{left:x+'px',top:'140px',width:'190px',height:'84px',border:'4px solid '+INK,background:'#fbf7ea',color:INK,fontFamily:'Courier Prime',fontWeight:'700',fontSize:'34px',textAlign:'center',lineHeight:'76px',letterSpacing:'3px'},s);});
  tx(E,'→',233,150,{f:'Courier Prime',w:'700',s:60});tx(E,'→',478,150,{f:'Courier Prime',w:'700',s:60});
  const ql=['“Google doesn’t guarantee','that it will crawl,','index, or serve','your page.”'];
  const qsz=Math.min(...ql.map(s=>fitSize(s,'Special Elite','400',640,56)));
  const qt=[[21.40,22.62],[22.62,23.62],[23.70,24.95],[25.00,25.55]];
  ql.forEach((s,i)=>{const n=tx(E,'',60,276+i*Math.round(qsz*1.42),{s:qsz});typed(n,s,qt[i][0],s.length/(qt[i][1]-qt[i][0]),false);});
  const stampSz=fitSize('GUARANTEED','Montserrat','900',500,92);
  const st=mk(E,'abs',{left:'70px',top:'556px',width:'620px',height:Math.round(stampSz*2.75)+'px',border:'11px solid '+RED,color:RED,fontFamily:'Montserrat',fontWeight:'900',fontSize:stampSz+'px',textAlign:'center',lineHeight:Math.round(stampSz*1.14)+'px',letterSpacing:'3px',paddingTop:Math.round(stampSz*.2)+'px',boxSizing:'border-box',mixBlendMode:'multiply'},'NOT<br>GUARANTEED');
  init(st,{o:0,s:1.55,r:-8});to(st,25.70,.1,{o:1,s:1,r:-8},'expo');

  // ======== PLATE F: the check
  const F=plate(5,PW,PH,0.8);
  title(F,'CHECK ONE PAGE',26.62,60,52,28);
  const card=mk(F,'abs',{left:'50px',top:'150px',width:'660px',height:'560px',background:'#fbfbf8',border:'2px solid #c9c4b4',boxShadow:'6px 10px 18px rgba(0,0,0,.35)'});
  [[-26,18],[640,22]].forEach(([x,r])=>{const tp=mk(F,'abs',{left:(50+x)+'px',top:'136px',width:'96px',height:'34px',background:'rgba(224,206,140,.88)'});init(tp,{r:r>0?28:-28});});
  tx(card,'Search Console',28,26,{f:'Montserrat',w:'600',s:22,c:'#5f6368'});
  const ut=tx(card,'',28,66,{f:'Montserrat',w:'800',s:40,c:'#202124'});typed(ut,'URL Inspection',27.55,26,false);
  mk(card,'abs',{left:'28px',top:'142px',width:'604px',height:'70px',border:'2px solid #bdc1c6',borderRadius:'35px',background:'#fff'});
  const uu=tx(card,'',52,163,{f:'Courier Prime',w:'700',s:25,c:'#202124'});typed(uu,'https://yourshop.pk/contact',28.15,27,true);
  const gr=mk(card,'abs',{left:'28px',top:'264px',width:'604px',height:'94px',background:'#e6f4ea',borderRadius:'16px'});
  svgEl(svgLayer(gr,{left:'0px',top:'0px',width:'604px',height:'94px'},604,94).svg,'path',{d:'M34 48 L48 62 L74 32',stroke:'#137333','stroke-width':9,fill:'none','stroke-linecap':'round','stroke-linejoin':'round'});
  tx(gr,'URL is on Google',100,28,{f:'Montserrat',w:'700',s:36,c:'#137333'});
  const rd=mk(card,'abs',{left:'28px',top:'378px',width:'604px',height:'94px',background:'#fce8e6',borderRadius:'16px'});
  svgEl(svgLayer(rd,{left:'0px',top:'0px',width:'604px',height:'94px'},604,94).svg,'path',{d:'M36 30 L72 66 M72 30 L36 66',stroke:'#c5221f','stroke-width':9,fill:'none','stroke-linecap':'round'});
  tx(rd,'URL is not on Google',100,28,{f:'Montserrat',w:'700',s:36,c:'#c5221f'});
  init(gr,{o:0,y:30});to(gr,30.82,.35,{o:1,y:0},'expo');init(rd,{o:0,y:30});to(rd,31.0,.35,{o:1,y:0},'expo');
  tx(card,'ILLUSTRATIVE SAMPLE',28,506,{f:'Courier Prime',w:'700',s:20,c:'#8a8f94',ls:3});
  const sf=svgLayer(card,{left:'0px',top:'0px',width:'660px',height:'560px'},660,560);
  stroke(sf.svg,line(28,100,222,103,4,1.6,31),{color:PEN,w:5,t0:29.65,dur:.4});
  stroke(sf.svg,wobble(ellPts(330,311,326,66,16,-0.5),3,17),{color:PEN,w:6,t0:31.62,dur:.55,ease:'inout'});

  // ---- lower thirds (screen space)
  const vg=mk(S,'abs',{left:'0px',top:'0px',width:'1080px',height:'1920px',background:'radial-gradient(ellipse 75% 62% at 50% 42%,rgba(0,0,0,0) 38%,rgba(0,0,0,.62) 100%)'});
  mk(S,'abs',{left:'0px',top:'0px',width:'1080px',height:'1920px',background:'#c9852e',mixBlendMode:'soft-light',opacity:'.12'});
  lower(4.5,9.95,'SOURCE: GOOGLE SEARCH CENTRAL','In-depth guide to how Google Search works');
  lower(11.1,19.65,'SOURCE: GOOGLE SEARCH CENTRAL','In-depth guide to how Google Search works');
  lower(21.0,26.4,'SOURCE: GOOGLE SEARCH CENTRAL','In-depth guide to how Google Search works');
  lower(27.5,32.55,'SOURCE: SEARCH CONSOLE HELP','URL Inspection tool');

  // ---- end card
  const ec=mk(S,'abs',{left:'0px',top:'0px',width:'1080px',height:'1920px',background:'#0d0d0c'});
  init(ec,{x:1080});to(ec,32.38,.55,{x:0},'inout');
  const lgw=mk(ec,'abs',{left:'350px',top:'310px',width:'380px',height:'240px'});
  const lg=document.createElement('img');lg.src='logo.png';lg.style.cssText='position:absolute;left:0;top:0;width:380px;height:auto';lgw.appendChild(lg);
  to(lgw,33.0,3.4,{s:1.05},'lin');
  const L3=[['SAVE THIS',32.75],['FOR YOUR NEXT',33.55],['WEBSITE UPDATE.',34.1]];let y3=690;
  L3.forEach(([s,t0],i)=>{const sz=fitSize(s,'Special Elite','400',768,112);cvs.font='400 100px "Special Elite"';const lw=cvs.measureText(s).width*sz/100;const n=tx(ec,'',Math.round(540-lw/2),y3,{s:sz,c:i===2?AMBER:CREAM});typed(n,s,t0,22,false);y3+=Math.round(sz*1.12);});
  const ct=tx(ec,'nexovamedia1@gmail.com  |  +92 322 2614169',156,1160,{f:'Courier Prime',w:'700',s:28,c:CREAM,css:{width:'768px',textAlign:'center'}});between(ct,35.0,null);
  const gcv=[];
  for(let i=0;i<3;i++)gcv.push(grain({seed:700+i*13,op:.5,mode:'overlay',alpha:46,scale:2}));
  CBS.push(t=>{const k=Math.floor(t*12)%3;gcv.forEach((c,i)=>{c.style.display=(i===k)?'block':'none';});});
}
Promise.all([document.fonts.load('400 40px "Special Elite"'),document.fonts.load('700 28px "Courier Prime"'),document.fonts.load('400 28px "Courier Prime"'),document.fonts.load('700 44px "Caveat"'),document.fonts.load('600 22px "Montserrat"'),document.fonts.load('700 22px "Montserrat"'),document.fonts.load('800 40px "Montserrat"'),document.fonts.load('900 90px "Montserrat"')]).then(()=>{
  build();renderAt(0);window.__ready=true;});

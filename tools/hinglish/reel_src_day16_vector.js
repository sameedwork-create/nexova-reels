// Day 12 VECTOR 2D (Urdu): What is Meta Ads. Three-floor building (campaign / ad set / ad). Flat colour, ink outlines, Noto Nastaliq Urdu.
const INK='#0d1535',BLUE='#2f6bff',BLUED='#1a3fe0',SKY='#cfe0ff',SUN='#ffc83d',SUND='#e0a21a',ORG='#ff7a3d',ORGD='#d95a22',CREAM='#fff8ec',MINT='#6fe3b5',MINTD='#35b78a',PINK='#ff9bb5',NAVY='#14214d',RED='#ff4d5e';
const WORDS=__WORDS__; // [word,start,end] (estimated inside each row)
const F=document.createElement('style');
F.textContent=`@font-face{font-family:'NotoNU';font-weight:400;src:url('file:///home/claude/reel/fonts_ur/noto-nastaliq-urdu-arabic-400-normal.woff2') format('woff2');}
@font-face{font-family:'NotoNU';font-weight:700;src:url('file:///home/claude/reel/fonts_ur/noto-nastaliq-urdu-arabic-700-normal.woff2') format('woff2');}`;
document.head.appendChild(F);
const cvs=document.createElement('canvas').getContext('2d');
function fit(txt,wt,maxW,maxS,fam='Montserrat'){cvs.font=wt+' 100px "'+fam+'"';return Math.min(maxS,Math.floor(100*maxW/cvs.measureText(txt).width));}
function Wt(w,n=0){let c=0;for(const x of WORDS){if(x[0]===w){if(c===n)return x[1];c++;}}throw new Error('no word '+w+' '+n);}
// Latin text
function T(par,str,o){const w=o.w||760,wt=o.wt||'900';const sz=o.size||fit(str,wt,w,o.max||140);
  const n=mk(par,'abs',{left:(o.x-w/2)+'px',top:o.y+'px',width:w+'px',textAlign:o.al||'center',fontFamily:'Montserrat',fontWeight:wt,fontSize:sz+'px',lineHeight:'1.04',color:o.c||INK,whiteSpace:'nowrap',textShadow:o.sh?`${o.sh}px ${o.sh}px 0 ${o.shc||INK}`:'none'},str);n._sz=sz;return n;}
// Urdu text, ink-aware: o.y = top of the visible ink, o.h = max ink height, o.w = max ink width. Returns node with _top,_h,_w.
function inkm(str,wt,sz){cvs.font=wt+' '+sz+'px "NotoNU"';cvs.direction='rtl';cvs.textAlign='center';const m=cvs.measureText(str);
  return {asc:m.actualBoundingBoxAscent,desc:m.actualBoundingBoxDescent,l:m.actualBoundingBoxLeft,r:m.actualBoundingBoxRight,fa:m.fontBoundingBoxAscent,fd:m.fontBoundingBoxDescent};}
function U(par,str,o){const wt=o.wt||'700';const m0=inkm(str,wt,100);
  const ih=(m0.asc+m0.desc)/100,iw=(m0.l+m0.r)/100;
  const sz=Math.floor(Math.min(o.max||150,(o.h||260)/ih,(o.w||760)/iw));
  const m=inkm(str,wt,sz);const LH=Math.round(sz*2.4);
  const base=(LH-(m.fa+m.fd))/2+m.fa;const top=o.y-(base-m.asc);
  const boxW=1400;const dx=(m.r-m.l)/2;
  const n=mk(par,'abs',{left:(o.x-boxW/2-dx)+'px',top:top+'px',width:boxW+'px',textAlign:'center',direction:'rtl',fontFamily:'NotoNU',fontWeight:wt,fontSize:sz+'px',lineHeight:LH+'px',color:o.c||INK,whiteSpace:'nowrap',textShadow:o.sh?`${o.sh}px ${o.sh}px 0 ${o.shc||INK}`:'none'},str);
  n._sz=sz;n._top=o.y;n._h=m.asc+m.desc;n._w=m.l+m.r;return n;}
function box(par,x,y,w,h,bg,o={}){return mk(par,'abs',{left:x+'px',top:y+'px',width:w+'px',height:h+'px',background:bg,border:(o.b||8)+'px solid '+INK,borderRadius:(o.r==null?28:o.r)+'px',boxShadow:`${o.sh==null?12:o.sh}px ${o.sh==null?12:o.sh}px 0 ${INK}`});}
function icon(par,x,y,w,h,draw,o={}){const L=svgLayer(par,{left:x+'px',top:y+'px',width:w+'px',height:h+'px'},w,h);draw(L.svg);L.svg.style.overflow='visible';
  L.node.style.filter=o.flat?'none':`drop-shadow(${o.sh||9}px ${o.sh||9}px 0 ${INK})`;return L.node;}
const sk=(w=7)=>({stroke:INK,'stroke-width':w,'stroke-linejoin':'round','stroke-linecap':'round'});
function slam(n,t,s0=1.35){init(n,{o:0,s:s0});to(n,t,.1,{o:1,s:1},'expo');return n;}
function pop(n,t,s0=.55){init(n,{o:0,s:s0});to(n,t,.1,{o:1},'out');to(n,t,.4,{s:1},'spring');return n;}
function rise(n,t,dy=40){init(n,{o:0,y:dy});to(n,t,.12,{o:1},'out');to(n,t,.4,{y:0},'expo');return n;}
function bob(n,amp,per,ph=0){CBS.push(t=>{n.style.translate='0px '+(Math.sin((t/per+ph)*6.2832)*amp).toFixed(2)+'px';});}
function tilt(n,deg,per,ph=0){CBS.push(t=>{n.style.rotate=(Math.sin((t/per+ph)*6.2832)*deg).toFixed(2)+'deg';});}
let wd=0;
function scene(tin,tout,bg,first){
  const g=mk(S,'abs',{left:'0px',top:'0px',width:'1080px',height:'1920px',overflow:'hidden'});
  mk(g,'abs',{left:'0px',top:'0px',width:'1080px',height:'1920px',background:bg});
  if(first){to(g,tout,.001,{o:0},'lin');return g;}
  cut(g,tin,tout);const left=(wd++%2)===1;wipe(g,tin,.4,left?'left':'right');
  const band=mk(S,'abs',{left:'0px',top:'0px',width:'90px',height:'1920px',background:INK});
  init(band,{x:left?1080:-90});cut(band,tin,tin+.42);to(band,tin,.4,{x:left?0:990},'expo');
  return g;
}
const FLC=[ORG,SUN,MINT];
function mini(par,hi,x=772,y=300){const n=mk(par,'abs',{left:x+'px',top:y+'px',width:'104px',height:'160px'});
  for(let i=0;i<3;i++)mk(n,'abs',{left:'0px',top:(i*54)+'px',width:'104px',height:'46px',background:i===hi?FLC[i]:'rgba(255,248,236,.45)',border:'5px solid '+INK,borderRadius:'10px'});return n;}
// floor of the big building
function floor(par,x,y,w,h,col,drawIcon,o={}){const b=box(par,x,y,w,h,col,{r:24,sh:o.sh==null?10:o.sh});
  for(let i=0;i<3;i++)mk(b,'abs',{left:(w*.56+i*(w*.13))+'px',top:(h*.28)+'px',width:(w*.09)+'px',height:(h*.40)+'px',background:CREAM,border:'6px solid '+INK,borderRadius:'10px'});
  if(drawIcon){const I=icon(b,w*.08,h*.12,h*.7,h*.7,drawIcon,{flat:true});}
  return b;}
// icon drawers (viewBox 100)
const dTarget=s=>{svgEl(s,'circle',{cx:50,cy:50,r:44,fill:CREAM,...sk(6)});svgEl(s,'circle',{cx:50,cy:50,r:28,fill:RED,...sk(6)});svgEl(s,'circle',{cx:50,cy:50,r:11,fill:CREAM,...sk(6)});};
const dCoin=s=>{svgEl(s,'rect',{x:14,y:60,width:72,height:16,fill:SUND,...sk(6)});svgEl(s,'ellipse',{cx:50,cy:60,rx:36,ry:13,fill:SUN,...sk(6)});svgEl(s,'rect',{x:14,y:42,width:72,height:16,fill:SUND,...sk(6)});svgEl(s,'ellipse',{cx:50,cy:42,rx:36,ry:13,fill:SUN,...sk(6)});svgEl(s,'ellipse',{cx:50,cy:24,rx:36,ry:13,fill:SUN,...sk(6)});};
const dClock=s=>{svgEl(s,'circle',{cx:50,cy:50,r:42,fill:CREAM,...sk(7)});svgEl(s,'path',{d:'M50 24 L50 50 L68 62',fill:'none',...sk(8)});};
const dPeople=s=>{[[28,38,13],[72,38,13],[50,32,16]].forEach(([x,y,r],i)=>{svgEl(s,'circle',{cx:x,cy:y,r:r,fill:[PINK,SKY,CREAM][i],...sk(6)});});
  svgEl(s,'path',{d:'M6 90 Q8 58 30 58 Q42 58 46 66 Q58 58 70 58 Q92 58 94 90 Z',fill:BLUE,...sk(6)});svgEl(s,'path',{d:'M30 90 Q32 56 50 56 Q68 56 70 90 Z',fill:ORG,...sk(6)});};
const dPhone=s=>{svgEl(s,'rect',{x:26,y:6,width:48,height:88,rx:10,fill:CREAM,...sk(6)});svgEl(s,'rect',{x:33,y:20,width:34,height:30,rx:4,fill:SKY,...sk(4)});svgEl(s,'path',{d:'M33 60 L67 60 M33 70 L58 70',fill:'none',...sk(5)});};
const dBook=s=>{svgEl(s,'path',{d:'M26 8 L74 8 L74 94 L50 72 L26 94 Z',fill:SUN,...sk(8)});svgEl(s,'path',{d:'M38 36 L48 48 L64 26',fill:'none',stroke:INK,'stroke-width':8,'stroke-linecap':'round','stroke-linejoin':'round'});};
const dMag=s=>{svgEl(s,'circle',{cx:40,cy:40,r:28,fill:'rgba(207,224,255,.55)',...sk(8)});svgEl(s,'path',{d:'M60 60 L90 90',fill:'none',...sk(12)});};

const [C1,C2,C3,C4,C5,END]=__CUTS__;
function numb(g,n){const b=mk(g,'abs',{left:'128px',top:'342px',width:'124px',height:'124px',borderRadius:'50%',background:CREAM,border:'8px solid '+INK,boxShadow:'8px 8px 0 '+INK,display:'flex',alignItems:'center',justifyContent:'center',fontFamily:'Montserrat',fontWeight:'900',fontSize:'74px',color:INK},n);return b;}
function head(g,txt,col,shc,tin){const ti=T(g,txt,{x:512,y:0,w:470,max:130,c:col,sh:8,shc:shc});ti.style.top=(404-ti._sz*.52)+'px';return ti;}
function gloss(g,txt,t0){cvs.font='800 36px "Montserrat"';const w=Math.ceil(cvs.measureText(txt).width)+70;
  const p=mk(g,'abs',{left:(504-w/2)+'px',top:'560px',width:w+'px',height:'76px',background:INK,borderRadius:'40px',color:CREAM,fontFamily:'Montserrat',fontWeight:'800',fontSize:'36px',display:'flex',alignItems:'center',justifyContent:'center',whiteSpace:'nowrap'},txt);pop(p,t0);return p;}

function build(){
  // ================= A: hook, building appears (0 to 4.6)
  {const g=scene(-1,C1+.5,BLUE,true);
   const sun=mk(g,'abs',{left:'190px',top:'590px',width:'700px',height:'700px',borderRadius:'50%',background:BLUED,opacity:.55});
   const t1=T(g,'META ADS',{x:504,y:282,w:700,max:150,c:CREAM,sh:8,shc:INK});bob(t1,3,2.6);
   const t3=T(g,'KYA HAI?',{x:504,y:282+Math.round(t1._sz*1.04),w:700,size:t1._sz,c:CREAM,sh:8,shc:INK});bob(t3,3,2.6,.15);
   const t2=T(g,'teen floor ki building',{x:504,y:282+Math.round(t1._sz*2.14),w:700,max:54,wt:'800',c:SUN,sh:5,shc:INK});bob(t2,3,2.6,.3);
   // ground and three floors
   mk(g,'abs',{left:'130px',top:'1236px',width:'764px',height:'20px',background:INK,borderRadius:'8px'});
   const fy=[640,848,1034];  // top, mid, bottom (heights 190,176,176 approx)
   const fl=[[ORG,dTarget,Wt('تین'),688,184],[SUN,dCoin,Wt('floor',0),882,172],[MINT,dPhone,Wt('building'),1064,166]];
   [[688,184],[882,172],[1064,166]].forEach(([y,h])=>{mk(g,'abs',{left:'190px',top:y+'px',width:'640px',height:h+'px',border:'6px dashed rgba(255,248,236,.55)',borderRadius:'24px'});});
   // build bottom-up visually: bottom drops first
   const order=[[2,Wt('تین')],[1,Wt('floor',0)],[0,Wt('building')]];
   const nodes=[];
   fl.forEach((f,i)=>{const b=floor(g,190,f[3],640,f[4],f[0],f[1]);nodes[i]=b;});
   order.forEach(([i,t])=>{const b=nodes[i];init(b,{o:0,y:-160});to(b,t,.08,{o:1},'out');to(b,t,.5,{y:0},'spring');});
   // roof on top
   const roof=icon(g,170,580,680,112,s=>{svgEl(s,'path',{d:'M10 104 L340 10 L670 104 Z',fill:BLUED,...sk(8)});},{});
   const rf=roof;init(rf,{o:0,y:-120});to(rf,Wt('building')+.25,.08,{o:1},'out');to(rf,Wt('building')+.25,.5,{y:0},'spring');
   [1,2,3].forEach((n,i)=>{});
  }
  // ================= B: campaign (C1 to C2)
  {const g=scene(C1,C2+.5,ORG);
   mini(g,0);
   const num=numb(g,'1');slam(num,C1+.25);
   // target (left), dart flies into the centre on "maqsad", objective card (right)
   const tg=icon(g,150,700,380,380,s=>{const c=(r,f)=>svgEl(s,'circle',{cx:190,cy:190,r:r,fill:f,...sk(8)});c(172,CREAM);c(124,ORG);c(74,CREAM);c(24,RED);},{});
   pop(tg,C1+.6,.4);bob(tg,4,2.4);
   const ti=head(g,'CAMPAIGN',CREAM,INK);slam(ti,Wt('Campaign'),1.25);
   gloss(g,'goal yahan chuna jata hai',Wt('Campaign')+.12);
   const dart=icon(g,340,862,330,56,s=>{svgEl(s,'path',{d:'M30 28 L300 28',fill:'none',...sk(10)});svgEl(s,'path',{d:'M0 28 L34 12 L34 44 Z',fill:RED,...sk(6)});svgEl(s,'path',{d:'M300 28 L326 6 M300 28 L326 50 M276 28 L302 6 M276 28 L302 50',fill:'none',stroke:RED,'stroke-width':10,'stroke-linecap':'round'});},{flat:true});
   init(dart,{o:0,x:430,y:-120});to(dart,Wt('goal')-.4,.05,{o:1},'out');to(dart,Wt('goal')-.4,.4,{x:0,y:0},'expo');
   const mqb=box(g,566,700,314,196,CREAM,{r:30});pop(mqb,Wt('goal')+.02,.7);
   T(mqb,'GOAL',{x:149,y:34,w:260,size:88,c:INK});
   mk(mqb,'abs',{left:'0px',top:'132px',width:'298px',textAlign:'center',fontFamily:'Montserrat',fontWeight:'900',fontSize:'26px',letterSpacing:'.08em',color:INK},'OBJECTIVE');
   // objective chips
   const ch=[['LEADS',Wt('Leads'),SKY],['SALES',Wt('Sales'),MINT],['TRAFFIC',Wt('Traffic'),SUN]];
   ch.forEach((c,i)=>{const b=mk(g,'abs',{left:(144+i*240-(i===2?10:0))+'px',top:'1126px',width:(i===2?260:210)+'px',height:'84px',background:c[2],border:'7px solid '+INK,borderRadius:'44px',boxShadow:'8px 8px 0 '+INK,color:INK,fontFamily:'Montserrat',fontWeight:'900',fontSize:'34px',display:'flex',alignItems:'center',justifyContent:'center'},c[0]);slam(b,c[1],1.3);});
  }
  // ================= C: ad set (C2 to C3)
  {const g=scene(C2,C3+.5,SUN);
   mini(g,1);
   const num=numb(g,'2');slam(num,C2+.4);
   const ti=head(g,'AD SET',INK,CREAM);slam(ti,Wt('Ad',0),1.25);
   gloss(g,'kitna paisa, kis ko, kab tak',Wt('Ad',0)+.12);
   const cards=[[dCoin,'BUDGET','kitna paisa',Wt('budget'),CREAM],[dClock,'SCHEDULE','kab tak',Wt('schedule'),SKY],[dPeople,'AUDIENCE','kis ko dikhana',Wt('audience'),PINK]];
   cards.forEach((c,i)=>{const x=136+i*254;const b=box(g,x,720,236,420,c[4],{r:30,sh:11});
     icon(b,38,22,150,150,c[0],{flat:true});
     T(b,c[1],{x:104,y:206,w:206,size:fit(c[1],'900',200,40),c:INK});
     T(b,c[2],{x:104,y:262,w:206,size:fit(c[2],'700',190,28),wt:'700',c:INK});
     slam(b,c[3],1.2);bob(b,3,2.4,i*.25);});
  }
  // ================= D: ad (C3 to C4)
  {const g=scene(C3,C4+.5,MINT);
   mini(g,2);
   const num=numb(g,'3');slam(num,C3+.2);
   const ti=head(g,'AD',INK,CREAM);slam(ti,Wt('Ad',1),1.25);
   gloss(g,'jo log asal mein dekhte hain',Wt('Ad',1)+.12);
   // phone
   const ph=box(g,366,672,348,552,CREAM,{r:46,sh:12});rise(ph,Wt('Ad',1)+.46,50);
   mk(ph,'abs',{left:'110px',top:'12px',width:'120px',height:'12px',background:INK,borderRadius:'8px'});
   const av=mk(ph,'abs',{left:'24px',top:'44px',width:'46px',height:'46px',borderRadius:'50%',background:BLUE,border:'5px solid '+INK});
   mk(ph,'abs',{left:'82px',top:'50px',width:'130px',height:'14px',background:INK,borderRadius:'8px'});mk(ph,'abs',{left:'82px',top:'72px',width:'80px',height:'10px',background:'#9aa6c9',borderRadius:'6px'});
   // creative image (becomes video, then text lines are marked)
   const im=mk(ph,'abs',{left:'22px',top:'100px',width:'292px',height:'210px',background:SKY,border:'6px solid '+INK,borderRadius:'16px',overflow:'hidden'});
   const isv=svgLayer(im,{left:'0px',top:'0px',width:'280px',height:'198px'},280,198);
   svgEl(isv.svg,'circle',{cx:210,cy:56,r:30,fill:SUN,...sk(5)});svgEl(isv.svg,'path',{d:'M-10 198 L70 84 L130 160 L190 100 L300 198 Z',fill:MINTD,...sk(6)});
   const play=mk(im,'abs',{left:'90px',top:'50px',width:'100px',height:'100px',borderRadius:'50%',background:CREAM,border:'6px solid '+INK});
   const ps=svgLayer(play,{left:'0px',top:'0px',width:'88px',height:'88px'},88,88);svgEl(ps.svg,'path',{d:'M34 24 L34 64 L66 44 Z',fill:INK,...sk(5)});
   between(play,Wt('video')-.03,Wt('text')-.05);
   const pbar=mk(im,'abs',{left:'16px',top:'172px',width:'248px',height:'10px',background:'rgba(13,21,53,.35)',borderRadius:'6px'});
   const pfill=mk(pbar,'abs',{left:'0px',top:'0px',width:'248px',height:'10px',background:RED,borderRadius:'6px',transformOrigin:'0 50%'});init(pfill,{sx:0});to(pfill,Wt('video'),.7,{sx:.7},'lin');between(pbar,Wt('video')-.03,Wt('text')-.05);
   const l1=mk(ph,'abs',{left:'22px',top:'328px',width:'250px',height:'20px',background:INK,borderRadius:'10px'});
   const l2=mk(ph,'abs',{left:'22px',top:'362px',width:'290px',height:'14px',background:'#9aa6c9',borderRadius:'8px'});
   const l3=mk(ph,'abs',{left:'22px',top:'386px',width:'210px',height:'14px',background:'#9aa6c9',borderRadius:'8px'});
   const bt=mk(ph,'abs',{left:'22px',top:'440px',width:'292px',height:'66px',background:BLUE,border:'6px solid '+INK,borderRadius:'18px',color:CREAM,fontFamily:'Montserrat',fontWeight:'800',fontSize:'28px',display:'flex',alignItems:'center',justifyContent:'center'},'Learn more');
   // highlight rings that follow the words
   const ring=(x,y,w,h,t0,t1)=>{const r=mk(ph,'abs',{left:x+'px',top:y+'px',width:w+'px',height:h+'px',border:'7px solid '+RED,borderRadius:'18px'});between(r,t0,t1);return r;};
   ring(10,88,316,234,Wt('Image'),Wt('video')-.04);ring(10,88,316,234,Wt('video'),Wt('text')-.04);ring(10,318,316,96,Wt('text'),Wt('text')+.85);
   // side callouts
   const co=(txt,lat,x,y,t0,t1,col)=>{const b=box(g,x,y,206,150,col,{r:26,sh:9});T(b,txt,{x:93,y:50,w:190,size:fit(txt,'900',184,44),c:INK});slam(b,t0,1.2);if(t1)to(b,t1,.2,{o:0},'soft');return b;};
   co('IMAGE',0,130,690,Wt('Image'),Wt('video')-.06,PINK);
   co('VIDEO',0,742,800,Wt('video'),null,SUN);
   co('TEXT',0,130,930,Wt('text'),null,SKY);
   // eye looks at the phone while "log dekhte hain"
   const eye=icon(g,130,780,210,110,s=>{svgEl(s,'path',{d:'M10 55 Q105 -20 200 55 Q105 130 10 55 Z',fill:CREAM,...sk(7)});const pu=svgEl(s,'circle',{cx:120,cy:55,r:26,fill:BLUE,...sk(6)});svgEl(s,'circle',{cx:128,cy:48,r:8,fill:CREAM});},{flat:true});
   pop(eye,Wt('لوگ'),.6);to(eye,Wt('Image')-.05,.001,{o:0},'lin');
  }
  // ================= E: diagnose (C4 to C5)
  {const g=scene(C4,C5+.5,NAVY);
   // results chart that falls, then becomes the building
   const ch=mk(g,'abs',{left:'0px',top:'0px',width:'1080px',height:'1920px'});between(ch,C4+.05,Wt('مسئلہ')-.05);
   const tt=T(ch,'RESULTS KHARAB?',{x:504,y:330,w:780,max:100,c:CREAM,sh:7,shc:'#000'});slam(tt,Wt('results'),1.2);
   const cb=box(ch,170,580,700,520,CREAM,{r:30,sh:12});rise(cb,C4+.15,50);
   const cl=svgLayer(cb,{left:'0px',top:'0px',width:'684px',height:'504px'},684,504);
   svgEl(cl.svg,'path',{d:'M60 60 L60 440 L630 440',fill:'none',...sk(8)});
   stroke(cl.svg,'M80 120 L200 160 L300 130 L400 230 L500 330 L610 410',{color:RED,w:14,t0:Wt('اگلی')+.1,dur:2.0,ease:'inout'});
   const dd=svgEl(cl.svg,'circle',{cx:610,cy:410,r:18,fill:RED,...sk(7)});CBS.push(t=>{dd.style.visibility=t>Wt('اگلی')+2.1?'visible':'hidden';});
   // building with a magnifier
   const bg=mk(g,'abs',{left:'0px',top:'0px',width:'1080px',height:'1920px'});between(bg,Wt('مسئلہ')-.1,null);
   const q=T(bg,'KIS FLOOR MEIN?',{x:504,y:330,w:780,max:100,c:CREAM,sh:7,shc:'#000'});slam(q,Wt('مسئلہ'),1.2);
   const fls=[[ORG,dTarget,'CAMPAIGN',Wt('Goal')],[SUN,dCoin,'AD SET',Wt('Audience')],[MINT,dPhone,'AD',Wt('ad')]];
   const fb=[];
   fls.forEach((f,i)=>{const b=floor(bg,170,590+i*200,700,176,f[0],f[1]);fb[i]=b;rise(b,Wt('مسئلہ')+.1+i*.12,40);
     const lb=mk(b,'abs',{left:'196px',top:'124px',width:'200px',fontFamily:'Montserrat',fontWeight:'900',fontSize:'23px',letterSpacing:'.06em',color:INK},f[2]);});
   // flash the floor that is being named
   fls.forEach((f,i)=>{const hl=mk(bg,'abs',{left:'158px',top:(578+i*200)+'px',width:'724px',height:'200px',border:'10px solid '+RED,borderRadius:'32px'});between(hl,f[3],f[3]+(i===2?1.4:.8));});
   const mg=icon(bg,610,520,170,170,dMag,{});init(mg,{o:0,y:0});to(mg,Wt('Goal')-.05,.05,{o:1},'out');
   to(mg,Wt('Goal'),.01,{y:0},'lin');to(mg,Wt('Audience')-.2,.3,{y:200},'expo');to(mg,Wt('ad')-.2,.3,{y:400},'expo');
   const qs=[Wt('Goal'),Wt('Audience'),Wt('ad')].forEach((t,i)=>{const b=mk(bg,'abs',{left:'760px',top:(610+i*200)+'px',width:'90px',height:'90px',borderRadius:'50%',background:CREAM,border:'7px solid '+INK,display:'flex',alignItems:'center',justifyContent:'center',fontFamily:'Montserrat',fontWeight:'900',fontSize:'58px',color:INK},'?');slam(b,t,1.4);});
   const src=mk(bg,'abs',{left:'130px',top:'1200px',width:'820px',fontFamily:'Inter',fontWeight:'600',fontSize:'25px',color:'#aab8e6'},'Source: Meta for Developers, Marketing API, campaign structure');rise(src,Wt('Goal')+.5,12);
  }
  // ================= F: end card (C5 to END)
  {const g=scene(C5,END+2,'#070b1f');
   const lg=document.createElement('img');lg.src='logo.png';lg.style.cssText='position:absolute;left:380px;top:300px;width:320px;height:auto';g.appendChild(lg);bob(lg,5,3.0);
   const t1=T(g,'SAVE',{x:504,y:560,w:700,size:210,c:CREAM,sh:10,shc:BLUED});slam(t1,Wt('save'),1.3);bob(t1,3,2.6);
   const t2=T(g,'KAR LEIN',{x:504,y:790,w:700,size:118,c:SUN,sh:7,shc:BLUED});slam(t2,Wt('save')+.25,1.25);bob(t2,3,2.6,.3);
   const bk=icon(g,394,950,260,250,sv=>{const gg=svgEl(sv,'g',{transform:'scale(2.2)'});dBook(gg);},{});pop(bk,Wt('کر'),.5);
   const ct=T(g,'nexovamedia1@gmail.com  |  +92 322 2614169',{x:504,y:1180,w:760,size:fit('nexovamedia1@gmail.com  |  +92 322 2614169','700',760,30),wt:'700',c:CREAM});rise(ct,Wt('save')+.8,16);
  }
  renderAt(0);
}
Promise.all([document.fonts.load('900 100px "Montserrat"'),document.fonts.load('800 40px "Montserrat"'),document.fonts.load('700 28px "Montserrat"'),document.fonts.load('700 100px "NotoNU"','میٹا ایڈز کیا ہے؟ کیمپین'),document.fonts.load('400 100px "NotoNU"','میٹا')]).then(()=>{
  const lg=new Image();lg.onload=lg.onerror=()=>{build();window.__ready=true;};lg.src='logo.png';});

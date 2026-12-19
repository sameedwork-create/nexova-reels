// Day 24 VECTOR diagram (English): Google Ads KPI 1, impressions / clicks / CTR / avg. CPC.
// LOOK: flat colour scenes, one colour per metric (impressions sky, clicks lime, CTR pink, avg CPC butter), ink #16131f 8px outlines + hard shadows,
// Bricolage Grotesque 800 (display) + Space Mono 700 (numbers, sources). One icon family: flat shapes drawn in code (eye, cursor, coin, arrow, book).
// Each scene enters with a colour wipe behind an ink band. A 10 x 10 dot grid (100 people) opens the reel and returns for the CTR.
const INK='#16131f',PAPER='#fffdf5',LILAC='#b9a6ff',LILACD='#7f66ea',LIME='#c9f23d',LIMED='#8fb511',TOMATO='#ff5440',TOMATOD='#c92f1f',BUTTER='#ffe07a',BUTTERD='#e5b52e',SKY='#9fdcff',SKYD='#4fb0e8',PINK='#ff9ec4',PINKD='#e0568f',GREY='#d9d5e8',DEEP='#3a2f7a';
const DISP='Bricolage Grotesque',MONO='Space Mono';
const A=__ANCH__;
const t_=i=>A[i]; // A: old word index -> time (filled by build_day24.py from the final voice)
const cvs=document.createElement('canvas').getContext('2d');
function fit(txt,wt,maxW,maxS,fam=DISP){cvs.font=wt+' 100px "'+fam+'"';return Math.min(maxS,Math.floor(100*maxW/cvs.measureText(txt).width));}
function T(par,str,o){const w=o.w||760,wt=o.wt||'800',fam=o.fam||DISP;const sz=o.size||fit(str,wt,w,o.max||140,fam);
  const n=mk(par,'abs',{left:(o.x-w/2)+'px',top:o.y+'px',width:w+'px',textAlign:o.al||'center',fontFamily:fam,fontWeight:wt,fontSize:sz+'px',lineHeight:'1.04',letterSpacing:o.ls||'-0.01em',color:o.c||INK,whiteSpace:'nowrap',textShadow:o.sh?`${o.sh}px ${o.sh}px 0 ${o.shc||INK}`:'none'},str);n._sz=sz;return n;}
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
function pill(par,txt,x,y,t0,o={}){const sz=o.size||40;cvs.font='700 '+sz+'px "'+DISP+'"';const w=Math.ceil(cvs.measureText(txt).width)+64;
  const p=mk(par,'abs',{left:(x-w/2)+'px',top:y+'px',width:w+'px',height:(sz+34)+'px',background:o.bg||INK,borderRadius:'60px',color:o.c||PAPER,fontFamily:DISP,fontWeight:'700',fontSize:sz+'px',display:'flex',alignItems:'center',justifyContent:'center',whiteSpace:'nowrap'},txt);pop(p,t0);return p;}
function mono(par,txt,x,y,size,c,al,w){return mk(par,'abs',{left:(al==='left'?x:x-(w||760)/2)+'px',top:y+'px',width:(w||760)+'px',textAlign:al||'center',fontFamily:MONO,fontWeight:'700',fontSize:size+'px',color:c||INK,whiteSpace:'nowrap',lineHeight:'1.2'},txt);}
function source(g,page,t0,c,sz=26){const a=mono(g,'Source: Google Ads Help',504,1176,sz,c);const b=mono(g,'\u201C'+page+'\u201D',504,1210,sz,c);rise(a,t0,10);rise(b,t0+.08,10);return [a,b];}
function illus(g,x,y,c){return mono(g,'Illustrative sample',x,y,22,c);}
// dot grid: 10 x 10 people. returns nodes row-major
function dotGrid(par,cx,y0,cell,dia,bw){const x0=cx-5*cell;const D=[];
  for(let r=0;r<10;r++)for(let c=0;c<10;c++){D.push(mk(par,'abs',{left:(x0+c*cell+(cell-dia)/2)+'px',top:(y0+r*cell+(cell-dia)/2)+'px',width:dia+'px',height:dia+'px',borderRadius:'50%',background:PAPER,border:bw+'px solid '+INK}));}
  return D;}
function ring(par,cx,cy,r,col,t0,w=7){const n=mk(par,'abs',{left:(cx-r)+'px',top:(cy-r)+'px',width:(2*r)+'px',height:(2*r)+'px',borderRadius:'50%',border:w+'px solid '+col});
  init(n,{o:0,s:1});to(n,t0,.01,{o:.9},'lin');to(n,t0,.5,{s:2.3},'out');to(n,t0+.12,.38,{o:0},'soft');return n;}
// icon drawers (viewBox 100)
const dEye=s=>{svgEl(s,'path',{d:'M4 50 Q50 6 96 50 Q50 94 4 50 Z',fill:PAPER,...sk(6)});svgEl(s,'circle',{cx:50,cy:50,r:20,fill:INK,...sk(4)});svgEl(s,'circle',{cx:57,cy:43,r:6,fill:PAPER});};
const dCursor=s=>{svgEl(s,'path',{d:'M16 6 L16 82 L36 64 L50 96 L66 88 L52 58 L80 58 Z',fill:PAPER,...sk(6)});};
const dCoin=s=>{svgEl(s,'ellipse',{cx:50,cy:62,rx:38,ry:16,fill:BUTTERD,...sk(6)});svgEl(s,'rect',{x:12,y:44,width:76,height:18,fill:BUTTERD,stroke:'none'});svgEl(s,'path',{d:'M12 44 L12 62 M88 44 L88 62',fill:'none',...sk(6)});svgEl(s,'ellipse',{cx:50,cy:44,rx:38,ry:16,fill:BUTTER,...sk(6)});svgEl(s,'path',{d:'M50 34 L50 54 M42 38 Q50 32 58 38 M42 50 Q50 56 58 50',fill:'none',...sk(4)});};
const dBook=s=>{svgEl(s,'path',{d:'M26 6 L74 6 L74 94 L50 72 L26 94 Z',fill:LIME,...sk(7)});svgEl(s,'path',{d:'M38 34 L48 46 L64 24',fill:'none',...sk(7)});};

const [C1,C2,C3,C4,C5,C6,C7,END]=__CUTS__;
// report table: header cells = the four words, rows = grey bars (illustrative)
const HEAD=[['IMPR.',SKY],['CLICKS',LIME],['CTR',PINK],['AVG. CPC',BUTTER]];
function report(g,y,rows,t0,gap){const outer=box(g,144,y,720,12+104+22+rows*70+10,PAPER,{r:30,sh:12});const cells=[];
  HEAD.forEach((h,i)=>{const c=mk(outer,'abs',{left:(14+i*172)+'px',top:'8px',width:'160px',height:'104px',background:h[1],border:'6px solid '+INK,borderRadius:'18px',display:'flex',alignItems:'center',justifyContent:'center',fontFamily:DISP,fontWeight:'800',fontSize:fit(h[0],'800',140,38)+'px',color:INK,whiteSpace:'nowrap'},h[0]);cells.push(c);
    for(let r=0;r<rows;r++){const w=[100,64,120,84,110][(r*3+i)%5];mk(outer,'abs',{left:(14+i*172+(160-w)/2)+'px',top:(136+r*70)+'px',width:w+'px',height:'24px',background:GREY,borderRadius:'12px'});}});
  rise(outer,t0,50);cells.forEach((c,i)=>{pop(c,t0+gap*i+.1,.5);});return {outer,cells};}
// ad card (illustrative search result)
function adCard(g,y,t0){const c=box(g,224,y,560,250,PAPER,{r:30,sh:12});
  const tag=mk(c,'abs',{left:'28px',top:'26px',width:'74px',height:'44px',background:INK,color:PAPER,borderRadius:'12px',fontFamily:MONO,fontWeight:'700',fontSize:'28px',display:'flex',alignItems:'center',justifyContent:'center'},'Ad');
  mk(c,'abs',{left:'120px',top:'38px',width:'200px',height:'20px',background:GREY,borderRadius:'10px'});
  mk(c,'abs',{left:'28px',top:'94px',width:'420px',height:'32px',background:INK,borderRadius:'16px'});
  mk(c,'abs',{left:'28px',top:'148px',width:'490px',height:'18px',background:GREY,borderRadius:'9px'});mk(c,'abs',{left:'28px',top:'182px',width:'360px',height:'18px',background:GREY,borderRadius:'9px'});
  rise(c,t0,50);return c;}

function build(){
  // ================= A: hook (frame 0 to C1): 100 people, 5 click
  {const g=scene(-1,C1+.5,LILAC,true,true);
   const h1=T(g,'100 SAW IT.',{x:504,y:290,w:730,max:150,c:PAPER,sh:8,shc:INK});
   const h2=T(g,'5 CLICKED.',{x:504,y:290+Math.round(h1._sz*1.02),w:730,size:h1._sz,c:TOMATO,sh:8,shc:INK});
   const cell=62,dia=46,y0=610,x0=504-5*cell;const D=dotGrid(g,504,y0,cell,dia,6);
   // diagonal wave on "a hundred people saw your Google ad"
   D.forEach((d,i)=>{const r=Math.floor(i/10),c=i%10;const t=.25+(r+c)*.07;to(d,t,.12,{s:1.2},'out');to(d,t+.12,.3,{s:1},'out');});
   // five clicked dots are tomato from frame 0, then ping on "Five clicked it"
   const hit=[17,32,55,78,81],pt=[2.2,2.4,2.58,2.76,2.92];
   hit.forEach((k,j)=>{const d=D[k];d.style.background=TOMATO;d.style.zIndex=2;
     to(d,pt[j],.1,{s:1.45},'out');to(d,pt[j]+.1,.35,{s:1},'spring');
     const r=Math.floor(k/10),c=k%10;ring(g,x0+c*cell+cell/2,y0+r*cell+cell/2,24,TOMATO,pt[j]);});
   // the headline eases back so the thumbnail is the whole composition
   bob(h1,2,2.6);bob(h2,2,2.6,.2);
  }
  // ================= B: four words (C1 to C2): the report header
  {const g=scene(C1,C2+.5,INK,false,true);
   const ti=T(g,'4 WORDS',{x:504,y:300,w:720,max:170,c:PAPER,sh:8,shc:DEEP});slam(ti,C1+.38,1.3);
   const sb=T(g,'in your report',{x:504,y:300+Math.round(ti._sz*1.02)+8,w:700,max:62,wt:'700',c:LIME});rise(sb,t_(12)-.05,14);
   const R=report(g,640,5,t_(12)-.05,.26);
   illus(g,504,1190,'#b9b3d9');
   bob(ti,3,2.8);
  }
  // ================= C: impressions (C2 to C3), sky
  {const g=scene(C2,C3+.5,SKY,false,true);
   const ti=T(g,'IMPRESSIONS',{x:504,y:290,w:760,max:140,c:INK,sh:7,shc:PAPER});slam(ti,t_(17)-.1,1.25);bob(ti,3,2.8);
   const gl=pill(g,'how often your ad is shown',504,440,t_(18)-.2,{size:38});
   const cd=adCard(g,560,C2+.5);
   // eyes land one by one: each one is one showing
   const ep=[[136,520,-8],[770,500,7],[120,700,6],[790,720,-6],[150,775,-5],[760,785,6]];
   ep.forEach((e,i)=>{const n=ico(g,e[0],e[1],96,dEye,{sh:6});n.style.rotate=e[2]+'deg';pop(n,6.2+i*.3,.4);});
   const num=T(g,'0',{x:504,y:880,w:600,size:210,c:INK,sh:9,shc:PAPER,fam:MONO,wt:'700'});counter(num,6.1,8.1,0,100,'out');
   const lb=mono(g,'TIMES SHOWN',504,1090,36,INK);rise(lb,6.2,10);
   illus(g,504,1140,'rgba(22,19,31,.7)');
   source(g,'Impressions: Definition',7.3);
  }
  // ================= D: clicks (C3 to C4), lime
  {const g=scene(C3,C4+.5,LIME,false,true);
   const ti=T(g,'CLICKS',{x:504,y:290,w:760,max:190,c:INK,sh:8,shc:PAPER});slam(ti,t_(24)-.1,1.25);bob(ti,3,2.8);
   const gl=pill(g,'someone clicks your ad',504,500,t_(25)-.15,{size:38});
   const cd=adCard(g,620,C3+.5);
   // cursor clicks the ad 5 times
   const cur=ico(g,581,753,120,dCursor,{sh:7});init(cur,{o:0,x:260,y:-120});to(cur,9.0,.05,{o:1},'out');to(cur,9.0,.4,{x:0,y:0},'expo');
   const ck=[9.45,9.8,10.15,10.5,10.85];
   ck.forEach((t,i)=>{to(cur,t-.12,.09,{s:.82,y:14},'out');to(cur,t,.2,{s:1,y:0},'out');ring(g,600,762,38,TOMATO,t,8);to(cd,t,.08,{s:.97},'out');to(cd,t+.08,.2,{s:1},'out');});
   const num=T(g,'0',{x:504,y:905,w:300,size:190,c:TOMATO,sh:9,shc:INK,fam:MONO,wt:'700'});
   CBS.push(t=>{let k=0;ck.forEach(x=>{if(t>=x)k++;});num.textContent=k;});
   const lb=mono(g,'CLICKS',504,1118,36,INK);rise(lb,9.5,10);
   // note: source is placed beside the counter so it stays above y 1248
   const a=mono(g,'Source: Google Ads Help \u201CClick: Definition\u201D',504,1200,23,INK);rise(a,9.9,10);
  }
  // ================= E: CTR (C4 to C5), pink
  {const g=scene(C4,C5+.5,PINK,false,true);
   const ti=T(g,'CTR',{x:504,y:285,w:700,size:190,c:INK,sh:9,shc:PAPER});slam(ti,t_(31)-.1,1.25);bob(ti,3,2.8);
   const gl=pill(g,'click-through rate',504,490,t_(32)-.25,{size:38});
   const fm=pill(g,'CLICKS \u00F7 IMPRESSIONS',504,575,t_(33)-.25,{size:44,bg:PAPER,c:INK});fm.style.border='7px solid '+INK;fm.style.boxShadow='8px 8px 0 '+INK;
   // the hook grid returns: 100 dots show up with the word "impressions" idea, the 5 clicked ones ping on "clicks"
   const cell=33,dia=25,gy=830,gx0=504-5*cell;
   const D=dotGrid(g,504,gy,cell,dia,4);
   D.forEach((d,i)=>{const r=Math.floor(i/10),c=i%10;init(d,{o:0,s:.4});const t=11.5+(r+c)*.025;to(d,t,.06,{o:1},'out');to(d,t,.3,{s:1},'spring');});
   const hit=[17,32,55,78,81],pt=[12.4,12.52,12.64,12.76,12.88];
   const OV=[];
   hit.forEach((k,j)=>{const d=D[k];d.style.zIndex=2;const r=Math.floor(k/10),c=k%10;
     const ov=mk(g,'abs',{left:d.style.left,top:d.style.top,width:'25px',height:'25px',borderRadius:'50%',background:TOMATO,border:'4px solid '+INK,zIndex:3});OV.push([ov,r,c]);init(ov,{o:0,s:.5});to(ov,pt[j],.08,{o:1},'out');to(ov,pt[j],.3,{s:1.5},'out');to(ov,pt[j]+.3,.3,{s:1},'spring');
     ring(g,gx0+c*cell+cell/2,gy+r*cell+cell/2,15,TOMATO,pt[j],5);});
   // grid pulses on "impressions" (13.52) and again on "100 impressions" (15.62)
   [13.45,15.7].forEach((T0,q)=>{D.forEach((d,i)=>{const r=Math.floor(i/10),c=i%10;const t=T0+(r+c)*.035;to(d,t,.1,{s:1.22},'out');to(d,t+.1,.25,{s:1},'out');});
     OV.forEach(([ov,r,c])=>{const t=T0+(r+c)*.035;to(ov,t,.1,{s:1.22},'out');to(ov,t+.1,.25,{s:1},'out');});});
   // tomato dots flash again on "5 clicks" (15.15)
   OV.forEach(([ov],j)=>{const t=15.15+j*.06;to(ov,t,.1,{s:1.35},'out');to(ov,t+.1,.25,{s:1},'out');});
   // 5 [chip] / 100 [chip] = 5% [chip]
   const cy=700,ch=104;
   const b5=box(g,124,cy,150,ch,LIME,{r:24,sh:9});T(b5,'5',{x:67,y:6,w:130,size:84,c:INK});slam(b5,t_(37)-.12,1.3);
   const dv=T(g,'\u00F7',{x:322,y:cy+4,w:70,size:84,c:INK});slam(dv,t_(39)-.2,1.3);
   const b100=box(g,366,cy,210,ch,SKY,{r:24,sh:9});T(b100,'100',{x:97,y:6,w:190,size:84,c:INK});slam(b100,t_(39)-.12,1.3);
   const eq=T(g,'=',{x:626,y:cy+4,w:70,size:84,c:INK});slam(eq,t_(41)-.25,1.3);
   const b5p=box(g,676,cy-6,200,ch+12,TOMATO,{r:24,sh:9});T(b5p,'5%',{x:92,y:10,w:180,size:84,c:PAPER,sh:4,shc:INK});slam(b5p,t_(41)-.1,1.45);bob(b5p,3,2.4);
   source(g,'Click-through rate (CTR): Definition',12.6);
  }
  // ================= F: avg. CPC (C5 to C6), butter
  {const g=scene(C5,C6+.5,BUTTER,false,true);
   const ti=T(g,'AVG. CPC',{x:504,y:285,w:760,max:150,c:INK,sh:8,shc:PAPER});slam(ti,t_(42)-.1,1.25);bob(ti,3,2.8);
   const gl=pill(g,'average cost per click',504,430,t_(44)-.2,{size:38});
   // fraction diagram: total cost over number of clicks (20.0 to 23.3), then Google's two-click example
   const fr=mk(g,'abs',{left:'0px',top:'0px',width:'1080px',height:'1920px'});
   const num=box(fr,214,540,652,190,PAPER,{r:34,sh:11});ico(num,40,26,120,dCoin,{flat:true});T(num,'TOTAL COST',{x:408,y:30,w:430,max:76,c:INK});mono(num,'of your clicks',408,112,32,INK,'center',430);slam(num,t_(46)-.12,1.3);bob(num,3,2.4);
   const bar=mk(fr,'abs',{left:'214px',top:'764px',width:'652px',height:'16px',background:INK,borderRadius:'8px',transformOrigin:'0 50%'});init(bar,{sx:0});to(bar,t_(51)-.1,.35,{sx:1},'expo');
   const dvx=T(fr,'\u00F7',{x:504,y:790,w:90,size:76,c:INK});pop(dvx,t_(51)-.05,.5);
   const den=box(fr,214,860,652,190,PAPER,{r:34,sh:11});ico(den,40,26,120,dCursor,{flat:true});T(den,'CLICKS',{x:408,y:30,w:430,max:76,c:INK});mono(den,'the number of them',408,112,32,INK,'center',430);slam(den,t_(54)-.15,1.3);bob(den,3,2.4,.4);
   to(fr,24.06,.2,{o:0},'soft');
   // two clicks, two prices (Google's own example)
   const c1=box(g,144,630,312,260,PAPER,{r:30,sh:10});ico(c1,24,16,86,dCursor,{flat:true});mono(c1,'CLICK 1',150,40,30,INK,'left',140).style.left='122px';ico(c1,111,72,90,dCoin,{flat:true});const p1=T(c1,'$0.20',{x:148,y:166,w:280,size:58,fam:MONO,wt:'700',c:INK});pop(c1,t_(57)-.1,.5);slam(p1,t_(59)-.1,1.3);bob(c1,3,2.4);
   const pl=T(g,'+',{x:504,y:690,w:80,size:110,c:INK});pop(pl,t_(60)-.3,.5);
   const c2=box(g,552,630,312,260,PAPER,{r:30,sh:10});ico(c2,24,16,86,dCursor,{flat:true});mono(c2,'CLICK 2',150,40,30,INK,'left',140).style.left='122px';ico(c2,111,72,90,dCoin,{flat:true});const p2=T(c2,'$0.40',{x:148,y:166,w:280,size:58,fam:MONO,wt:'700',c:INK});pop(c2,t_(58)-.05,.5);slam(p2,t_(61)-.1,1.3);bob(c2,3,2.4,.4);
   const eqn=T(g,'$0.60 \u00F7 2 CLICKS',{x:504,y:925,w:720,size:60,fam:MONO,wt:'700',c:INK});rise(eqn,t_(62)-.05,14);
   const res=box(g,264,1000,552,120,TOMATO,{r:34,sh:11});T(res,'= $0.30',{x:268,y:4,w:520,size:88,fam:MONO,wt:'700',c:PAPER,sh:5,shc:INK});slam(res,t_(63)-.1,1.4);bob(res,3,2.4,.2);
   const ex=mono(g,'Google\u2019s own example',504,1135,24,INK);rise(ex,t_(59)+.1,10);
   source(g,'Average cost-per-click (Avg. CPC): Definition',20.4,INK,23);
  }
  // ================= G: the check (C6 to C7), ink
  {const g=scene(C6,C7+.5,INK,false,true);
   const ti=T(g,'TODAY\u2019S CHECK',{x:504,y:290,w:720,max:116,c:PAPER,sh:8,shc:DEEP});slam(ti,t_(65)-.12,1.25);bob(ti,3,2.8);
   const tab=mk(g,'abs',{left:'144px',top:'470px',width:'250px',height:'62px',background:LILAC,border:'6px solid '+PAPER,borderRadius:'18px 18px 0 0',color:INK,fontFamily:DISP,fontWeight:'800',fontSize:'34px',display:'flex',alignItems:'center',justifyContent:'center'},'Campaigns');pop(tab,t_(68)-.15,.6);
   const R=report(g,604,4,t_(68)-.1,.0);
   // left-to-right arrow over the table
   const sl=svgLayer(g,{left:'0px',top:'0px',width:'1080px',height:'1920px'},1080,1920);
   stroke(sl.svg,'M170 566 L842 566 M812 538 L846 566 M846 566 L812 594',{color:TOMATO,w:13,t0:t_(69)-.05,dur:1.7,ease:'inout'});
   // labels under each column on their word
   const L=[['SEEN',SKY,75],['CLICKED',LIME,76],['RATIO',PINK,77],['PRICE',BUTTER,78]];
   L.forEach((l,i)=>{const sz=fit(l[0],'800',160,44);const n=T(g,l[0],{x:246+i*172,y:1070,w:168,size:sz,c:l[1],sh:4,shc:'#000'});slam(n,t_(l[2])-.08,1.3);
     const hl=mk(g,'abs',{left:(158+i*172)+'px',top:'612px',width:'176px',height:'120px',border:'7px solid '+PAPER,borderRadius:'22px'});between(hl,t_(l[2])-.05,t_(l[2])+(i===3?1.3:.6));});
   illus(g,504,1160,'#b9b3d9');
   const ft=mono(g,'Column names as shown in Google Ads',504,1195,22,'#b9b3d9');
  }
  // ================= H: end card (C7 to END)
  {const g=scene(C7,END+2,'#070b1f');
   const lg=document.createElement('img');lg.src='logo.png';lg.style.cssText='position:absolute;left:400px;top:300px;width:280px;height:auto';g.appendChild(lg);bob(lg,5,3.0);
   const t1=T(g,'SAVE THIS',{x:504,y:560,w:760,size:148,c:PAPER,sh:10,shc:LILACD});slam(t1,t_(79)-.1,1.3);bob(t1,3,2.6);
   const t2=T(g,'FOR YOUR NEXT REPORT',{x:504,y:760,w:760,max:64,c:LIME,sh:5,shc:DEEP});rise(t2,t_(81)-.1,14);bob(t2,2,2.6,.3);
   const bk=ico(g,424,870,150,dBook,{sh:8});pop(bk,t_(80),.5);
   const ct=T(g,'nexovamedia1@gmail.com  |  +92 322 2614169',{x:504,y:1090,w:760,wt:'700',fam:MONO,c:PAPER});ct.style.fontSize=fit('nexovamedia1@gmail.com  |  +92 322 2614169','700',760,30,MONO)+'px';rise(ct,36.75,16);
   const sv=T(g,'Want us to run your Google Ads? DM Nexova Media.',{x:504,y:1150,w:760,wt:'700',fam:DISP,c:BUTTER});sv.style.fontSize=fit('Want us to run your Google Ads? DM Nexova Media.','700',760,40,DISP)+'px';rise(sv,37.05,16);
  }
  renderAt(0);
}
Promise.all([document.fonts.load('800 100px "Bricolage Grotesque"','100 SAW IT. 5 CLICKED.'),document.fonts.load('700 40px "Bricolage Grotesque"','how often your ad is shown'),document.fonts.load('700 100px "Space Mono"','$0.20 100 5'),document.fonts.load('400 30px "Space Mono"','x')]).then(()=>{
  const lg=new Image();lg.onload=lg.onerror=()=>{build();window.__ready=true;};lg.src='logo.png';});

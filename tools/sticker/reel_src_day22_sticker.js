// Day 22 (Thu Dec 17 2026) STICKER (paper grammar, faceless): "On Google Ads, a bigger bid isn't a guarantee."
// LOOK: paper ground #eee8da + one blue halftone corner per page (corner changes page to page), ink #14141c, one accent blue #2f5bff.
// Icons: Phosphor (fill) only, as paper stickers (white edge, hard offset shadow, 3 to 9 degree tilt). Type: Anton (display), Inter Tight (labels), Instrument Serif italic (one accent word per page).
// Tape labels: black, white Inter Tight 700, zigzag ends. Sound map: whoosh = page toss, pop = first sticker of a page, tick = checklist, one bass impact = stamp; all else silent.
// Source (Google Ads Help, "How the Google Ads auction works"): auction runs every time someone searches on Google; bid = "the maximum amount you're willing to pay for a click on your ad";
// six main factors: bid, quality of ads and landing page, Ad Rank thresholds, competitiveness of the auction, context of the person's search, expected impact of assets and other ad formats.
const INK='#14141c',BLUE='#2f5bff',BLUE2='#8fb0ff',PAPER='#eee8da',WHITE='#fffdf8',GREY='#6b6860',END='#070b1f',LEFT=120,COL=768,TOTAL=34.4;
const EDGE=['5px 0','-5px 0','0 5px','0 -5px','4px 4px','-4px 4px','4px -4px','-4px -4px'].map(o=>`drop-shadow(${o} 0 #fff)`).join(' ');
const SHADOW='drop-shadow(8px 10px 0 rgba(20,20,28,.24))';
const ACC=(s,c)=>`<span style="font-family:'Instrument Serif';font-style:italic;font-weight:400;font-size:1.2em;letter-spacing:-.01em;color:${c||BLUE}">${s}</span>`;

const jolt=mk(S,'abs',{left:'0px',top:'0px',width:'1080px',height:'1920px',background:PAPER});
function halftone(corner){const c=document.createElement('canvas');c.width=540;c.height=960;const g=c.getContext('2d');
  const sp=11,R=360,cx=corner[1]==='r'?540:0,cy=corner[0]==='b'?960:0;g.fillStyle=BLUE;g.globalAlpha=.2;
  for(let y=0;y<960;y+=sp)for(let x=0;x<540;x+=sp){const ox=x+(((y/sp)|0)%2?sp/2:0),d=Math.hypot(ox-cx,y-cy);if(d<R){const r=Math.pow(1-d/R,.9)*sp*.55;if(r>.45){g.beginPath();g.arc(ox,y,r,0,7);g.fill();}}}
  return c.toDataURL();}
const mkPage=(bg,corner)=>mk(jolt,'abs',{left:'0px',top:'0px',width:'1080px',height:'1920px',background:corner?`${bg} url(${halftone(corner)}) 0 0/1080px 1920px no-repeat`:bg});
const cvs=document.createElement('canvas').getContext('2d');
function fit(txt,font,wt,maxW,maxS,style){cvs.font=(style||'normal')+' '+wt+' 100px "'+font+'"';return Math.min(maxS,Math.floor(100*maxW/cvs.measureText(txt).width));}
function T(par,s,o){return mk(par,'abs',Object.assign({left:(o.x==null?LEFT:o.x)+'px',top:o.y+'px',width:(o.w||COL)+'px',whiteSpace:o.wrap?'normal':'nowrap',lineHeight:o.lh||'1',textAlign:o.align||'left',color:o.color||INK,fontFamily:o.font||'Inter Tight',fontWeight:o.wt||'800',fontSize:o.size+'px',letterSpacing:o.ls||'0'},o.css||{}),s);}
const BUMPS=[];const bump=(t,a=7)=>BUMPS.push([t,a]);
function flushBumps(){BUMPS.sort((p,q)=>p[0]-q[0]);BUMPS.forEach(([t,a])=>{to(jolt,t,.04,{x:a,y:a*.7},'lin');to(jolt,t+.04,.16,{x:0,y:0},'out');});}
function land(n,t,o={}){const r0=o.r||0;init(n,{o:0,s:o.s0||1.45,r:r0+(o.dr==null?9:o.dr)});to(n,t,.07,{o:1},'lin');to(n,t,.26,{s:1,r:r0},'expo');return n;}
function slam(n,t,a=7){init(n,{o:0,s:1.35});to(n,t,.1,{o:1,s:1},'expo');bump(t+.02,a);return n;}
function settle0(n,r0){init(n,{s:1.07,r:(r0||0)-3});to(n,0,.38,{s:1,r:r0||0},'out');return n;}   // hook page: complete at frame 0, then settles
function sticker(par,name,x,y,size,color,rot){const n=mk(par,'abs',{left:x+'px',top:y+'px',width:size+'px',height:size+'px'});
  const s=mk(n,'abs',{left:'0px',top:'0px',width:size+'px',height:size+'px',color:color,filter:EDGE+' '+SHADOW},ICONS[name].replace('<svg ','<svg style="width:100%;height:100%;display:block" '));
  init(n,{r:rot||0});return n;}
function tape(par,text,x,y,rot,size){size=size||32;const w=mk(par,'abs',{left:x+'px',top:y+'px',filter:'drop-shadow(5px 6px 0 rgba(20,20,28,.22))'});
  const nm=`<span style="display:block;width:${size*1.5}px;height:${size*1.5}px;margin:${-size*.45}px ${size*.12}px ${-size*.45}px ${-size*.3}px">${NMARK}</span><span>${text}</span>`;
  mk(w,'',{display:'flex',alignItems:'center',background:INK,color:'#fff',fontFamily:'Inter Tight',fontWeight:'700',fontSize:size+'px',letterSpacing:'3px',lineHeight:'1',padding:(size*.36)+'px '+(size*.8)+'px',whiteSpace:'nowrap',
    clipPath:'polygon(0 0,100% 0,98.5% 22%,100% 46%,98.5% 72%,100% 100%,0 100%,1.5% 76%,0 52%,1.5% 26%)'},nm);init(w,{r:rot});return w;}
function card(par,x,y,w,h,bg){return mk(par,'abs',{left:x+'px',top:y+'px',width:w+'px',height:h+'px',background:bg||WHITE,borderRadius:'12px',boxShadow:'8px 10px 0 rgba(20,20,28,.22)'});}
function rel(el){const a=el.getBoundingClientRect();return {x:a.left,y:a.top,w:a.width,h:a.height};}
function ringPath(r,padX,padY,seed){const cx=r.x+r.w/2,cy=r.y+r.h/2,rx=r.w/2+padX,ry=r.h/2+padY,pts=[];
  for(let i=0;i<=16;i++){const a=-Math.PI/2-.35+i/16*(Math.PI*2+.55);pts.push([cx+Math.cos(a)*rx,cy+Math.sin(a)*ry]);}return wobble(pts,2.4,seed,false);}
const SRC1='Source: Google Ads Help, \u201CHow the Google Ads auction works\u201D';

function build(){
  const p7=mkPage(END),p6=mkPage(PAPER,'bl'),p5=mkPage(PAPER,'tr'),p4=mkPage(PAPER,'br'),p3=mkPage(PAPER,'tl'),p2=mkPage(PAPER,'bl'),p1=mkPage(PAPER,'tr');   // p1 on top

  // ===== P1 hook (0 to 3.3): complete at frame 0
  let n;
  n=tape(p1,'GOOGLE ADS',LEFT,300,-3);settle0(n,-3);
  const h1s=fit('A BIGGER BID','Anton','400',COL,176);n=T(p1,'A BIGGER BID',{y:392,size:h1s,font:'Anton',wt:'400'});settle0(n,0);
  const h2s=fit('ISN\u2019T A','Anton','400',COL,200);n=T(p1,'ISN\u2019T A',{y:392+Math.round(h1s*1.02),size:h2s,font:'Anton',wt:'400'});settle0(n,0);
  const gy=392+Math.round(h1s*1.02)+Math.round(h2s*1.0);
  const gs=fit('guarantee.','Instrument Serif','400',COL,240,'italic');n=T(p1,'guarantee.',{y:gy-6,size:gs,font:'Instrument Serif',wt:'400',color:BLUE,css:{fontStyle:'italic',letterSpacing:'-.01em'}});settle0(n,0);
  n=sticker(p1,'coins-fill',540,gy+Math.round(gs*1.0)+10,300,BLUE,8);settle0(n,8);
  n=sticker(p1,'prohibit-fill',380,gy+Math.round(gs*1.0)+150,140,INK,-10);settle0(n,-10);
  to(p1,3.08,.42,{x:-1500,y:-260,r:-14},'in');

  // ===== P2 every search (3.4 to 7.3)
  n=tape(p2,'EVERY SEARCH',LEFT,300,-2.5);land(n,3.38,{r:-2.5,dr:-6});
  const e1=fit('EVERY SEARCH','Anton','400',COL,170);n=T(p2,'EVERY SEARCH',{y:392,size:e1,font:'Anton',wt:'400'});slam(n,3.45,6);
  const e2=fit('RUNS AN','Anton','400',COL,200);const e2y=392+Math.round(e1*1.02);n=T(p2,'RUNS AN',{y:e2y,size:e2,font:'Anton',wt:'400'});slam(n,5.90,6);
  const e3y=e2y+Math.round(e2*1.0);const e3=fit('auction.','Instrument Serif','400',COL,330,'italic');n=T(p2,'auction.',{y:e3y-6,size:e3,font:'Instrument Serif',wt:'400',color:BLUE,css:{fontStyle:'italic'}});slam(n,6.38,8);
  const by=e3y+Math.round(e3*1.0)+36;   // search bar
  const bar=card(p2,LEFT+64,by,COL-64,96,WHITE);bar.style.border='4px solid '+INK;
  const bq=mk(bar,'abs',{left:'96px',top:'22px',fontFamily:'Inter Tight',fontWeight:'700',fontSize:'44px',lineHeight:'1',color:INK,whiteSpace:'nowrap'},'');
  const caret=mk(bar,'abs',{left:'0px',top:'20px',width:'4px',height:'50px',background:BLUE});
  const tg=mk(bar,'abs',{right:'18px',top:'-34px',fontFamily:'Inter Tight',fontWeight:'600',fontSize:'22px',lineHeight:'1',color:GREY,whiteSpace:'nowrap'},'Illustrative search');
  appear(bar,4.25,{dy:24,d:.4});typeText(bq,'winter jackets',4.55,9);
  CBS.push(t=>{caret.style.left=(96+bq.getBoundingClientRect().width+8)+'px';caret.style.opacity=(t>=4.25&&t<7.2&&Math.floor(t*2.2)%2===0)?1:0;});
  n=sticker(p2,'magnifying-glass-fill',LEFT-10,by-62,190,BLUE,-9);land(n,4.40,{r:-9,dr:10});
  to(p2,7.30,.45,{x:0,y:-2300,r:2},'in');

  // ===== P3 ad auction (7.4 to 10.9)
  n=tape(p3,'AD AUCTION',LEFT,300,2.5);land(n,7.60,{r:2.5,dr:6});
  const a1=fit('YOUR AD CAN','Anton','400',COL,190);n=T(p3,'YOUR AD CAN',{y:392,size:a1,font:'Anton',wt:'400'});slam(n,9.22,6);
  const a2=fit('enter.','Instrument Serif','400',COL,230,'italic');const a2y=392+Math.round(a1*1.02);n=T(p3,'enter.',{y:a2y-6,size:a2,font:'Instrument Serif',wt:'400',color:BLUE,css:{fontStyle:'italic'}});slam(n,10.43,8);
  const gvy=a2y+Math.round(a2*1.0)+20;
  n=sticker(p3,'gavel-fill',LEFT+260,gvy,260,INK,-8);land(n,10.28,{r:-8,dr:10});bump(10.30,7);
  const sy=gvy+298,sw=232,sg=(COL-3*sw)/2;
  [{l:'AD',t:8.48,me:false},{l:'AD',t:8.95,me:false},{l:'YOUR AD',t:9.50,me:true}].forEach((s,i)=>{const sx=LEFT+i*(sw+sg);
    const c=card(p3,sx,sy,sw,112,s.me?BLUE:WHITE);
    const ic=mk(c,'abs',{left:'16px',top:'26px',width:'60px',height:'60px',color:s.me?'#fff':INK},ICONS['megaphone-simple-fill'].replace('<svg ','<svg style="width:100%;height:100%;display:block" '));
    mk(c,'abs',{left:'88px',top:'0px',height:'112px',display:'flex',alignItems:'center',fontFamily:'Inter Tight',fontWeight:'800',fontSize:(s.l.length>3?'30px':'40px'),color:s.me?'#fff':INK,whiteSpace:'nowrap',lineHeight:'1'},s.l);
    init(c,{r:(i-1)*3});land(c,s.t,{r:(i-1)*3,s0:1.3,dr:0});if(s.me)bump(s.t+.02,6);});
  to(p3,10.93,.45,{x:1500,y:-200,r:12},'in');

  // ===== P4 the bid (11.4 to 18.1)
  n=tape(p4,'YOUR BID',LEFT,300,-2.5);land(n,11.36,{r:-2.5,dr:-6});
  const bs=fit('BID','Anton','400',420,330);n=T(p4,'BID',{y:360,size:bs,font:'Anton',wt:'400'});slam(n,12.04,9);
  n=sticker(p4,'coins-fill',560,340,280,BLUE,9);land(n,11.90,{r:9,dr:10});
  const lb=T(p4,'the number you '+ACC('set'),{y:360+Math.round(bs*1.0)+6,size:46,wt:'700'});init(lb,{o:0,y:14});to(lb,12.2,.35,{o:1,y:0},'expo');
  const qy=360+Math.round(bs*1.0)+92;
  const q=card(p4,LEFT,qy,COL-8,10,WHITE);q.style.height='auto';q.style.padding='28px 32px';
  q.style.fontFamily='Inter Tight';q.style.fontWeight='600';q.style.fontSize='42px';q.style.lineHeight='1.28';q.style.color=INK;q.style.width=(COL-8)+'px';
  q.innerHTML='Your bid: \u201Cthe <span id="hl">maximum amount</span> you\u2019re willing to pay for <span id="hl2" style="white-space:nowrap">a click</span> on your ad.\u201D';
  appear(q,12.66,{dy:30,d:.5});
  const hl=q.querySelector('#hl');CBS.push(t=>{hl.style.color=t>=13.08?BLUE:INK;});
  const qlay=svgLayer(p4);const qr=rel(hl),cr=rel(q.querySelector('#hl2')),qq=rel(q);
  stroke(qlay.svg,line(qr.x,qr.y+qr.h+3,qr.x+qr.w,qr.y+qr.h+3,6,1.6,11),{color:BLUE,w:8,t0:13.18,dur:.55,ease:'out'});
  stroke(qlay.svg,line(cr.x,cr.y+cr.h+3,cr.x+cr.w,cr.y+cr.h+3,5,1.6,12),{color:BLUE,w:8,t0:14.84,dur:.45,ease:'out'});
  const mk4=svgEl(qlay.svg,'rect',{x:qr.x-4,y:qr.y+2,width:0,height:qr.h-2,rx:6,fill:'rgba(47,91,255,.24)'});CBS.push(t=>{mk4.setAttribute('width',(qr.w+8)*EASE.out(clamp((t-16.02)/.45)));});
  const stp=mk(p4,'abs',{left:(LEFT+40)+'px',top:(qy+qq.h+44)+'px',filter:'drop-shadow(8px 10px 0 rgba(20,20,28,.24))'});
  mk(stp,'',{background:INK,color:'#fff',fontFamily:'Anton',fontSize:'96px',lineHeight:'1',padding:'18px 44px 14px',whiteSpace:'nowrap',letterSpacing:'1px',clipPath:'polygon(0 0,100% 0,99% 24%,100% 50%,99% 76%,100% 100%,0 100%,1% 76%,0 50%,1% 24%)'},'NOT A PROMISE');
  init(stp,{o:0,s:1.7,r:-6});to(stp,17.72,.12,{o:1,s:1},'expo');bump(17.74,11);
  const s4=T(p4,SRC1,{y:1228,size:22,wt:'600',color:GREY});between(s4,13.9,null);
  to(p4,18.30,.45,{x:-1500,y:300,r:-12},'in');

  // ===== P5 1 of 6 (18.4 to 23.6)
  n=tape(p5,'THE AUCTION',LEFT,300,2);land(n,18.62,{r:2,dr:6});
  const o1=fit('1 OF 6','Anton','400',COL,170);n=T(p5,'1 OF 6',{y:368,size:o1,font:'Anton',wt:'400'});slam(n,19.14,9);
  const sub=T(p5,'factors '+ACC('decide')+' if your ad shows',{y:368+Math.round(o1*1.02)+8,size:40,wt:'700'});init(sub,{o:0,y:14});to(sub,19.3,.35,{o:1,y:0},'expo');
  const tiles=[{l:'YOUR BID',ic:'coins-fill',t:19.50},{l:'AD + PAGE<br>QUALITY',ic:'seal-check-fill',t:19.85},{l:'AD RANK<br>THRESHOLDS',ic:'ruler-fill',t:20.20},
    {l:'AUCTION<br>COMPETITION',ic:'users-three-fill',t:20.55},{l:'CONTEXT OF<br>THE SEARCH',ic:'map-pin-fill',t:20.90},{l:'ASSETS +<br>AD FORMATS',ic:'images-fill',t:21.25}];
  const ty0=624,th=156,tg2=14,tw=372,tgx=24;let bidCard=null;
  tiles.forEach((tl,i)=>{const tx=LEFT+(i%2)*(tw+tgx),ty=ty0+Math.floor(i/2)*(th+tg2),first=i===0;
    const c=card(p5,tx+36,ty,tw-36,th,first?BLUE:WHITE);
    mk(c,'abs',{left:'80px',top:'0px',width:(tw-36-92)+'px',height:th+'px',display:'flex',alignItems:'center',fontFamily:'Inter Tight',fontWeight:'800',fontSize:'29px',lineHeight:'1.12',color:first?'#fff':INK},tl.l);
    const st=sticker(p5,tl.ic,tx-8,ty+(th-112)/2,112,first?INK:(i%2?INK:BLUE),(i%2?5:-6));
    const g=mk(p5,'abs',{left:'0px',top:'0px',width:'0px',height:'0px'});   // group wrapper so card+sticker land together
    init(c,{o:0,s:1.25});to(c,tl.t,.12,{o:1,s:1},'expo');init(st,{o:0,s:1.35});to(st,tl.t,.12,{o:1,s:1},'expo');
    if(first){bump(tl.t+.02,6);bidCard=c;}});
  const b1=rel(bidCard);const l5=svgLayer(p5);stroke(l5.svg,ringPath({x:b1.x,y:b1.y,w:b1.w,h:b1.h},12,12,9),{color:INK,w:7,t0:22.28,dur:.65,ease:'inout'});
  const ty=ty0+3*th+2*tg2+30;
  const tk=T(p5,'Your bid is not the whole auction.',{y:ty,size:44,wt:'800'});init(tk,{o:0,y:20});to(tk,22.9,.4,{o:1,y:0},'expo');
  const ul=mk(p5,'abs',{left:LEFT+'px',top:(ty+52)+'px',width:'600px',height:'8px',background:BLUE});wipe(ul,23.2,.4,'right');
  const s5=T(p5,SRC1,{y:ty+78,size:22,wt:'600',color:GREY});between(s5,21.7,null);
  to(p5,23.66,.45,{x:0,y:-2300,r:-2},'in');

  // ===== P6 today's check (24.1 to 28.1)
  n=tape(p6,'TODAY\u2019S CHECK',LEFT,300,-2.5);land(n,24.12,{r:-2.5,dr:-6});
  const c1=fit('DO THIS','Anton','400',COL,150);n=T(p6,'DO THIS',{y:392,size:c1,font:'Anton',wt:'400'});slam(n,24.30,6);
  const c2=fit('today.','Instrument Serif','400',COL,210,'italic');n=T(p6,'today.',{y:392+Math.round(c1*1.0)-6,size:c2,font:'Instrument Serif',wt:'400',color:BLUE,css:{fontStyle:'italic'}});slam(n,24.5,6);
  const rows=[{s:'Open your campaign.',ic:'folder-open-fill',t:24.60,d:.85,k:25.55,col:INK,it:24.70},{s:'Find your bid.',ic:'coins-fill',t:25.78,d:.7,k:26.55,col:BLUE,it:26.06},{s:'Look up the other five.',ic:'list-magnifying-glass-fill',t:26.92,d:1.1,k:28.10,col:INK,it:26.80}];
  const ry0=392+Math.round(c1)+Math.round(c2)+40,rh=170;const l6=svgLayer(p6);
  rows.forEach((r,i)=>{const ry=ry0+i*rh;
    const st=sticker(p6,r.ic,LEFT-6,ry-14,128,r.col,(i%2?6:-6));land(st,r.it,{r:(i%2?6:-6),dr:0,s0:1.35});
    const tx=T(p6,r.s,{x:LEFT+150,y:ry+22,w:600,size:50,wt:'800'});write(tx,r.t,r.d,'lin');
    const bx=card(p6,LEFT+COL-66,ry+10,66,66,WHITE);bx.style.border='5px solid '+INK;bx.style.borderRadius='12px';land(bx,r.t,{s0:1.2,dr:0});
    stroke(l6.svg,'M '+(LEFT+COL-52)+' '+(ry+46)+' L '+(LEFT+COL-36)+' '+(ry+62)+' L '+(LEFT+COL-8)+' '+(ry+18),{color:BLUE,w:11,t0:r.k,dur:.26,ease:'out'});});
  to(p6,28.12,.45,{x:0,y:2300,r:2},'in');

  // ===== P7 end card (28.4 to 34.4): sell-our-service CTA
  const lg=mk(p7,'abs',{left:LEFT+'px',top:'310px',width:'300px',height:'auto'});const li=document.createElement('img');li.src='logo.png';li.style.cssText='display:block;width:300px;height:auto';lg.appendChild(li);
  to(lg,28.4,TOTAL-28.4,{s:1.08},'lin');
  n=sticker(p7,'chat-circle-dots-fill',680,300,200,BLUE,8);land(n,28.5,{r:8,dr:10});
  const E=[['WANT US TO RUN',28.60],['YOUR GOOGLE ADS?',29.40]];let y7=620;
  E.forEach(([s,t])=>{const sz=fit(s,'Anton','400',COL-40,120);const e=T(p7,s,{y:y7,size:sz,font:'Anton',wt:'400',color:'#fff'});slam(e,t,6);y7+=Math.round(sz*1.08);});
  const ms=fit('Message us.','Instrument Serif','400',COL-60,190,'italic');const me=T(p7,'Message us.',{y:y7+6,size:ms,font:'Instrument Serif',wt:'400',color:BLUE2,css:{fontStyle:'italic'}});slam(me,30.40,8);
  const ul7=mk(p7,'abs',{left:LEFT+'px',top:(y7+Math.round(ms*1.12))+'px',width:COL+'px',height:'8px',background:BLUE});wipe(ul7,31.0,.55,'right');
  const sv=T(p7,'Meta Ads  \u00b7  Google Ads  \u00b7  SEO  \u00b7  Websites  \u00b7  AI chatbots',{y:y7+Math.round(ms*1.12)+52,size:29,wt:'600',color:BLUE2,align:'center'});write(sv,31.35,0.9,'lin');
  const ct=T(p7,'nexovamedia1@gmail.com  |  +92 322 2614169',{y:y7+Math.round(ms*1.12)+118,size:32,wt:'700',color:'#fff',align:'center'});write(ct,32.35,1.0,'lin');

  to(jolt,0,TOTAL,{s:1.04},'lin');   // slow push so no page sits static
  flushBumps();
}
Promise.all([document.fonts.load('400 100px "Anton"'),document.fonts.load('700 40px "Inter Tight"'),document.fonts.load('800 40px "Inter Tight"'),document.fonts.load('600 40px "Inter Tight"'),document.fonts.load('italic 400 100px "Instrument Serif"')]).then(()=>{
  const li=new Image();li.src='logo.png';return li.decode().catch(()=>{});}).then(()=>{
  build();grain({seed:909,op:.30,mode:'multiply',alpha:18});renderAt(0);window.__ready=true;});

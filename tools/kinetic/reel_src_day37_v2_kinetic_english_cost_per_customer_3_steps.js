// Day 37 v2 (Fri Jan 1, 2027): CLARITY cut. "What did each customer cost you? Work it out in three steps." Cost per customer = ad spend / people who paid.
// STYLE: KINETIC poster, English, fourth use. Flat colour fields, Anton display type, hard cuts on the spoken word, printed plate offset, static print grain.
// Palette (new: not Day 1/17 red+yellow, Day 20 lime+orange, Day 27 blue+yellow, Day 31 teal+pink): lilac #bba7ff, signal green #17b26a, cream #f4eedf, ink #121212.
// Authored moment: a circular lilac flood out of the numeral when "two thousand" lands (scene 6). Strike bars cross out NOT LIKES / CLICKS / MESSAGES (scene 3).
// Banned here: gradients, glow, glass cards, emoji, bounce, UI mockups, a docked logo. No sourced number: the example is labelled "Our example. Not a client result."
// Times are the Parakeet word times of d37/vo.wav (vo_words.json); every card is shown on or just before its spoken word.
const FULL={left:'0px',top:'0px',width:'1080px',height:'1920px'};
const INK='#121212',CRM='#f4eedf',LIL='#bba7ff',GRN='#17b26a';
const PUSH=1.035,END=27.4;
let DY=0;
function field(color,t0,t1){const f=mk(S,'abs',Object.assign({background:color},FULL));cut(f,t0,t1);to(f,Math.max(t0,0),(t1==null?END:t1)-Math.max(t0,0),{s:PUSH},'lin');return f;}
function words(parent,o,list){
  const box=mk(parent,'abs',{left:(o.left??120)+'px',top:(o.top+DY)+'px',width:(o.w??800)+'px',fontFamily:o.font||'Anton',fontSize:o.size+'px',lineHeight:String(o.lh||0.98),
    letterSpacing:o.ls||'0.004em',textTransform:'uppercase',textAlign:o.align||'left',whiteSpace:'nowrap',color:o.color,
    textShadow:o.plate?`${o.off||7}px ${o.off||7}px 0 ${o.plate}`:'none'});
  const sps=list.map(([txt,t],i)=>{
    const sp=document.createElement('span');sp.style.display='inline-block';sp.textContent=txt;sp.style.opacity=0;
    box.appendChild(sp);if(i<list.length-1)box.appendChild(document.createTextNode(' '));return {sp,t};});
  CBS.push(tt=>{sps.forEach(({sp,t})=>{const on=tt>=t;sp.style.opacity=on?1:0;
    const p=clamp((tt-t)/0.1);sp.style.transform=on?`scale(${1+(o.stamp??0.045)*(1-EASE.out(p))})`:'scale(1)';});});
  return box;
}
function small(parent,txt,top,t,o={}){
  const n=mk(parent,'abs',{left:(o.left??120)+'px',top:(top+DY)+'px',width:(o.w??768)+'px',fontFamily:o.font||'Inter',fontWeight:o.weight||'600',fontSize:(o.size||28)+'px',lineHeight:'1.3',color:o.color,textTransform:o.upper?'uppercase':'none',letterSpacing:o.ls||'0',textAlign:o.align||'left'},txt);
  cut(n,t,o.t1==null?null:o.t1);return n;
}
// inverse-video line: every word is visible from frame 0, the spoken word flips to a solid block
function hookLine(parent,top,size,list,color,block,blockText){
  const box=mk(parent,'abs',{left:'104px',top:(top+DY)+'px',width:'880px',fontFamily:'Anton',fontSize:size+'px',lineHeight:'0.95',textTransform:'uppercase',whiteSpace:'nowrap',color,letterSpacing:'0.004em'});
  const sps=[];
  list.forEach(([txt,t],i)=>{const sp=document.createElement('span');sp.style.cssText='display:inline-block;padding:0 14px;';sp.textContent=txt;box.appendChild(sp);sps.push({sp,t});if(i<list.length-1)box.appendChild(document.createTextNode(' '));});
  CBS.push(tt=>{sps.forEach(({sp,t})=>{const on=tt>=t;sp.style.background=on?block:'transparent';sp.style.color=on?blockText:color;});});
  return box;
}
function group(parent,t0,t1){const g=mk(parent,'abs',FULL);cut(g,t0,t1);return g;}
// bar that draws left to right between t and t+d
function strike(parent,left,top,w,h,color,t,d){
  const b=mk(parent,'abs',{left:left+'px',top:top+'px',width:'0px',height:h+'px',background:color});
  CBS.push(tt=>{const p=EASE.out(clamp((tt-t)/d));b.style.width=(w*p)+'px';b.style.opacity=tt>=t?1:0;});
  return b;
}
// division sign drawn from shapes (no font glyph needed)
function divide(parent,left,top,w,color,t){
  const g=mk(parent,'abs',{left:left+'px',top:top+'px',width:w+'px',height:'90px'});
  mk(g,'abs',{left:'0px',top:'36px',width:w+'px',height:'18px',background:color});
  mk(g,'abs',{left:(w/2-14)+'px',top:'0px',width:'28px',height:'28px',borderRadius:'14px',background:color});
  mk(g,'abs',{left:(w/2-14)+'px',top:'62px',width:'28px',height:'28px',borderRadius:'14px',background:color});
  cut(g,t,null);return g;
}

// v2 helpers
function progress(parent,idx,t){ // three segments, the first idx are filled
  for(let i=0;i<3;i++){const b=mk(parent,'abs',{left:(120+i*270)+'px',top:(262+DY)+'px',width:'240px',height:'22px',background:i<idx?INK:'rgba(18,18,18,0.22)'});cut(b,t,null);}
}
function bar(parent,left,top,w,h,color,t,d){ // wipe-in rule
  const b=mk(parent,'abs',{left:left+'px',top:top+'px',width:w+'px',height:h+'px',background:color});cut(b,t,null);
  b._clip=tt=>{const p=EASE.expo(clamp((tt-t)/d));return `inset(0 ${((1-p)*100).toFixed(1)}% 0 0)`;};return b;
}

// ---------- 1 hook (0 to 3.70): the question is on screen at frame 0 ----------
DY=0;
const s1=field(LIL,-0.01,3.70);
hookLine(s1,280,200,[['WHAT',0.00],['DID',0.24]],INK,INK,LIL);
hookLine(s1,480,260,[['EACH',0.40]],INK,INK,LIL);
hookLine(s1,750,190,[['CUSTOMER',0.56]],INK,INK,LIL);
hookLine(s1,970,190,[['COST',1.12],['YOU?',1.36]],INK,INK,LIL);
small(s1,'WORK IT OUT IN',1210,1.84,{size:48,color:INK,weight:'800',ls:'0.05em'});
words(s1,{top:1270,size:200,color:INK,plate:CRM,off:9,stamp:0.06},[['3',2.64],['STEPS',2.88]]);

// ---------- 2 step 1: ad spend (3.70 to 6.02) ----------
const s2=field(GRN,3.70,6.02);DY=70;progress(s2,1,3.70);
words(s2,{top:330,size:170,color:INK},[['STEP',3.72],['1',4.16]]);
words(s2,{top:580,size:200,color:INK},[['ADD',4.56],['UP',4.80]]);
words(s2,{top:800,size:90,color:INK},[['YOUR',4.96]]);
words(s2,{top:900,size:200,color:INK,plate:CRM,off:10,stamp:0.06},[['AD',5.12],['SPEND',5.36]]);
small(s2,'ALL THE MONEY YOU PUT INTO ADS',1180,5.40,{size:40,color:INK,weight:'800',ls:'0.02em',w:800});

// ---------- 3 step 2: people who paid (6.02 to 8.56) ----------
DY=0;const s3=field(CRM,6.02,8.56);DY=70;progress(s3,2,6.02);
words(s3,{top:330,size:170,color:INK},[['STEP',6.04],['2',6.48]]);
words(s3,{top:580,size:200,color:INK},[['COUNT',6.96]]);
words(s3,{top:800,size:130,color:INK},[['THE',7.20],['PEOPLE',7.36]]);
words(s3,{top:940,size:200,color:INK,plate:LIL,off:10,stamp:0.06},[['WHO',7.68],['PAID',7.84]]);
small(s3,'REAL BUYERS ONLY.',1220,7.86,{size:40,color:INK,weight:'800',ls:'0.02em',w:800});
small(s3,'NOT LEADS. NOT CHATS.',1276,7.86,{size:40,color:INK,weight:'800',ls:'0.02em',w:800});

// ---------- 4 step 3: divide (8.56 to 11.38) ----------
DY=0;const s4=field(LIL,8.56,11.38);DY=70;progress(s4,3,8.56);
words(s4,{top:330,size:170,color:INK},[['STEP',8.58],['3',8.96]]);
words(s4,{top:580,size:230,color:INK},[['DIVIDE',9.52]]);
words(s4,{top:840,size:170,color:INK,plate:CRM,off:9,stamp:0.06},[['SPEND',9.92]]);
words(s4,{top:1040,size:90,color:INK},[['BY',10.32]]);
words(s4,{top:1140,size:170,color:INK,plate:CRM,off:9,stamp:0.06},[['CUSTOMERS',10.48]]);

// ---------- 5 the name of the number (11.38 to 13.42) ----------
DY=0;const s5=field(INK,11.38,13.42);DY=90;
words(s5,{top:310,size:120,color:CRM},[["THAT'S",11.40],['YOUR',11.68]]);
words(s5,{top:470,size:300,color:LIL,plate:GRN,off:12,stamp:0.07},[['COST',11.92]]);
words(s5,{top:790,size:120,color:CRM},[['PER',12.24]]);
words(s5,{top:920,size:190,color:CRM,plate:GRN,off:10,stamp:0.06},[['CUSTOMER',12.48]]);
small(s5,'AD SPEND \u00f7 PEOPLE WHO PAID',1190,12.80,{size:40,color:LIL,weight:'800',ls:'0.04em',w:800});

// ---------- 6 example set-up (13.42 to 17.55) ----------
DY=0;const s6=field(CRM,13.42,17.55);DY=80;
small(s6,'OUR EXAMPLE. NOT A CLIENT RESULT.',290,13.44,{size:32,color:INK,weight:'800',ls:'0.05em',w:800});
words(s6,{top:360,size:150,color:INK,plate:LIL,off:9,stamp:0.06},[['EXAMPLE',13.52]]);
words(s6,{top:600,size:190,color:INK,plate:LIL,off:10,stamp:0.06},[['RS',14.16],['10,000',14.16]]);
small(s6,'AD SPEND',820,15.36,{size:48,color:INK,weight:'800',ls:'0.05em'});
words(s6,{top:960,size:320,color:INK,plate:LIL,off:13,stamp:0.07,left:120,w:300},[['5',16.00]]);
words(s6,{top:990,size:130,color:INK,left:350},[['PEOPLE',16.40]]);
words(s6,{top:1130,size:130,color:INK,left:350},[['PAID',16.80]]);

// ---------- 7 the sum, stacked (17.55 to 21.00) ----------
DY=0;const s7=field(INK,17.55,21.00);
words(s7,{top:330,size:200,color:CRM},[['RS',17.56],['10,000',17.56]]);
small(s7,'AD SPEND',555,17.66,{size:44,color:LIL,weight:'800',ls:'0.06em'});
divide(s7,120,720,140,CRM,18.40);
words(s7,{top:670,size:220,color:CRM,left:330,w:600},[['5',18.80]]);
small(s7,'PEOPLE WHO PAID',930,18.96,{size:44,color:LIL,weight:'800',ls:'0.06em'});
bar(s7,104,1040,880,16,CRM,19.40,0.25);
const blk=mk(s7,'abs',{left:'104px',top:'1090px',width:'880px',height:'250px',background:LIL});cut(blk,19.86,null);
blk._clip=tt=>{const p=EASE.expo(clamp((tt-19.86)/0.32));return `inset(0 ${((1-p)*100).toFixed(1)}% 0 0)`;};
words(s7,{top:1110,size:200,color:INK,left:140,w:800},[['RS',19.90],['2,000',19.90]]);
small(s7,'COST PER CUSTOMER',1370,20.14,{size:44,color:LIL,weight:'800',ls:'0.06em'});

// ---------- 8 say it plainly (21.00 to 23.95) ----------
DY=0;const s8=field(GRN,21.00,23.95);DY=60;
words(s8,{top:330,size:200,color:INK},[['EACH',21.02]]);
words(s8,{top:540,size:190,color:INK,plate:CRM,off:9,stamp:0.06},[['CUSTOMER',21.34]]);
words(s8,{top:780,size:170,color:INK},[['COST',21.98],['YOU',22.30]]);
words(s8,{top:990,size:220,color:INK,plate:CRM,off:11,stamp:0.06},[['RS',22.46],['2,000',22.46]]);
small(s8,'OUR EXAMPLE. NOT A CLIENT RESULT.',1260,23.10,{size:34,color:INK,weight:'800',ls:'0.05em',w:860});

// ---------- 9 the ask, part one (23.95 to 25.45) ----------
DY=0;const s9=field(LIL,23.95,25.45);DY=220;
words(s9,{top:420,size:190,color:INK},[['TRY',23.97],['IT',24.49],['ON',24.65]]);
words(s9,{top:650,size:180,color:INK,plate:CRM,off:9,stamp:0.06},[['LAST',24.81],['MONTH',25.05]]);
small(s9,'AD SPEND \u00f7 PEOPLE WHO PAID',920,25.10,{size:42,color:INK,weight:'800',ls:'0.03em',w:800});

// ---------- 10 end card (25.45 on): the real logo, the ask ----------
DY=0;const s10=field(INK,25.45,null);DY=80;
const lg=document.createElement('img');lg.src='logo.png';
const lgn=mk(s10,'abs',{left:'290px',top:'350px',width:'500px',height:'369px'});lgn.appendChild(lg);lg.style.cssText='width:500px;height:369px;display:block';cut(lgn,25.45,null);
to(lgn,25.45,2.0,{s:1.04},'lin');
words(s10,{top:680,size:150,color:CRM,align:'center',w:1080,left:0},[['SAVE',25.53],['THIS.',25.85]]);
small(s10,'COST PER CUSTOMER',870,26.10,{size:38,color:LIL,align:'center',weight:'800',ls:'0.05em'});
small(s10,'nexovamedia1@gmail.com   \u00b7   +92 322 2614169',950,26.30,{size:32,color:CRM,align:'center'});
small(s10,'Our advice, not a platform rule. Example numbers, not a client result.',1020,26.50,{size:23,color:'#a9a595',align:'center',left:70,w:940});

// ---------- print grain: static, seeded, same on every frame ----------
(function(){const c=document.createElement('canvas');c.width=540;c.height=960;const g=c.getContext('2d');const im=g.createImageData(540,960);
  let a=1234567;const rnd=()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};
  for(let i=0;i<im.data.length;i+=4){const v=rnd()<.5?0:255;im.data[i]=im.data[i+1]=im.data[i+2]=v;im.data[i+3]=Math.floor(rnd()*26);}
  g.putImageData(im,0,0);c.style.cssText='position:absolute;left:0;top:0;width:1080px;height:1920px;mix-blend-mode:multiply;opacity:.55;pointer-events:none;image-rendering:pixelated';S.appendChild(c);})();

Promise.all([document.fonts.load('100px Anton'),document.fonts.load('600 30px Inter'),document.fonts.load('700 30px Inter'),document.fonts.load('800 30px Inter'),lg.decode()]).then(()=>{renderAt(0);window.__ready=true;});

// Day 37 (Fri Jan 1, 2027): "One number for 2027: what each customer cost you." Cost per real customer = ad spend / customers who actually paid.
// STYLE: KINETIC poster, English, fourth use. Flat colour fields, Anton display type, hard cuts on the spoken word, printed plate offset, static print grain.
// Palette (new: not Day 1/17 red+yellow, Day 20 lime+orange, Day 27 blue+yellow, Day 31 teal+pink): lilac #bba7ff, signal green #17b26a, cream #f4eedf, ink #121212.
// Authored moment: a circular lilac flood out of the numeral when "two thousand" lands (scene 6). Strike bars cross out NOT LIKES / CLICKS / MESSAGES (scene 3).
// Banned here: gradients, glow, glass cards, emoji, bounce, UI mockups, a docked logo. No sourced number: the example is labelled "Our example. Not a client result."
// Times are the Parakeet word times of d37/vo.wav (vo_words.json); every card is shown on or just before its spoken word.
const FULL={left:'0px',top:'0px',width:'1080px',height:'1920px'};
const INK='#121212',CRM='#f4eedf',LIL='#bba7ff',GRN='#17b26a';
const PUSH=1.035,END=19.9;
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

// ---------- 1 hook (0 to 1.98): the claim is on screen at frame 0 ----------
const s1=field(LIL,-0.01,1.98);DY=90;
hookLine(s1,296,330,[['ONE',0.00]],INK,INK,LIL);
hookLine(s1,640,260,[['NUMBER',0.32]],INK,INK,LIL);
hookLine(s1,930,200,[['FOR',0.64],['2027',0.80]],INK,INK,LIL);

// ---------- 2 what each customer cost you (1.98 to 3.90) ----------
DY=0;
const s2=field(INK,1.98,3.90);DY=190;
words(s2,{top:296,size:170,color:CRM},[['WHAT',1.99],['EACH',2.32]]);
words(s2,{top:480,size:200,color:CRM},[['CUSTOMER',2.56]]);
words(s2,{top:690,size:200,color:LIL,plate:GRN,off:10,stamp:0.06},[['COST',3.12],['YOU',3.44]]);
small(s2,'COST PER REAL CUSTOMER',960,3.38,{size:36,color:LIL,weight:'800',ls:'0.05em'});

// ---------- 3 not likes, not clicks, not messages (3.90 to 7.16) ----------
DY=0;
const s3=field(GRN,3.90,7.16);DY=60;
[['LIKES',3.92,4.24,296,4.68],['CLICKS',4.92,5.20,586,5.64],['MESSAGES',5.90,6.16,876,6.80]].forEach(([noun,tn,tw,y,ts])=>{
  words(s3,{top:y,size:90,color:INK},[['NOT',tn]]);
  words(s3,{top:y+92,size:190,color:INK,plate:CRM,off:8,stamp:0.06},[[noun,tw]]);
  strike(s3,108,y+92+104+DY,noun==='MESSAGES'?700:(noun==='CLICKS'?590:520),22,CRM,ts,0.16);
});

// ---------- 4 ad spend divided by the people who paid (7.16 to 11.38) ----------
DY=0;
const s4=field(CRM,7.16,11.38);
words(s4,{top:296,size:80,color:INK},[['TAKE',7.18],['YOUR',7.52]]);
words(s4,{top:382,size:200,color:INK,plate:LIL,off:10,stamp:0.06},[['AD',7.68],['SPEND',8.00]]);
divide(s4,120,618,190,INK,8.80);
words(s4,{top:748,size:130,color:INK},[['PEOPLE',9.76],['WHO',10.00]]);
words(s4,{top:878,size:100,color:INK},[['ACTUALLY',10.32]]);
words(s4,{top:974,size:240,color:INK,plate:LIL,off:12,stamp:0.06},[['PAID.',10.64]]);

// ---------- 5 our example (11.38 to 14.44) ----------
const s5=field(INK,11.38,14.44);
small(s5,'OUR EXAMPLE. NOT A CLIENT RESULT.',296,11.40,{size:30,color:CRM,weight:'800',ls:'0.06em'});
words(s5,{top:356,size:80,color:CRM},[['SAY',11.42]]);
words(s5,{top:440,size:200,color:LIL,plate:GRN,off:9,stamp:0.06},[['RS',11.76],['10,000',11.76]]);
words(s5,{top:700,size:80,color:CRM},[['BOUGHT',12.96]]);
words(s5,{top:790,size:300,color:CRM,plate:GRN,off:13,stamp:0.07},[['5',13.28]]);
words(s5,{top:1092,size:120,color:LIL},[['CUSTOMERS',13.60]]);

// ---------- 6 the answer, then the flood (14.44 to 16.10) ----------
const s6=field(CRM,14.44,16.10);
words(s6,{top:296,size:90,color:INK},[["THAT'S",14.46]]);
// the one authored moment: lilac floods out of the numeral
const fl=mk(s6,'abs',Object.assign({background:LIL},FULL));cut(fl,14.80,null);
fl._clip=t=>{const p=EASE.expo(clamp((t-14.80)/0.42));return `circle(${(p*1500).toFixed(1)}px at 540px 640px)`;};
words(fl,{top:296,size:90,color:INK},[["THAT'S",14.46]]);
words(fl,{top:410,size:110,color:INK,align:'center',left:0,w:1080},[['RS',14.82]]);
words(fl,{top:510,size:340,color:INK,plate:GRN,off:14,stamp:0.07,align:'center',left:0,w:1080},[['2,000',14.82]]);
words(fl,{top:890,size:170,color:INK,align:'center',left:0,w:1080},[['EACH',15.44]]);
small(fl,'10,000 \u00f7 5 = 2,000',1110,15.0,{size:40,color:INK,weight:'800',align:'center'});
small(fl,'Our example. Not a client result.',1170,15.1,{size:26,color:INK,weight:'600',align:'center'});

// ---------- 7 the check (16.10 to 17.94) ----------
DY=150;
const s7=field(GRN,16.10,17.94);
words(s7,{top:296,size:230,color:INK,plate:CRM,off:10,stamp:0.06},[['WORK',16.12],['IT',16.48]]);
words(s7,{top:526,size:230,color:INK,plate:CRM,off:10,stamp:0.06},[['OUT',16.72],['FOR',16.88]]);
words(s7,{top:756,size:150,color:INK,plate:CRM,off:8,stamp:0.05},[['LAST',17.12],['MONTH.',17.36]]);
small(s7,'AD SPEND \u00f7 PEOPLE WHO PAID',980,17.5,{size:38,color:INK,weight:'800',ls:'0.03em'});

// ---------- 8 end card (17.94 on): the real logo, the ask ----------
DY=0;
const s8=field(INK,17.94,null);DY=80;
const lg=document.createElement('img');lg.src='logo.png';
const lgn=mk(s8,'abs',{left:'290px',top:'350px',width:'500px',height:'369px'});lgn.appendChild(lg);lg.style.cssText='width:500px;height:369px;display:block';cut(lgn,17.94,null);
to(lgn,17.94,2.0,{s:1.04},'lin');
words(s8,{top:680,size:150,color:CRM,align:'center',w:1080,left:0},[['SAVE',17.96],['THIS.',18.40]]);
small(s8,'COST PER REAL CUSTOMER',870,18.6,{size:38,color:LIL,align:'center',weight:'800',ls:'0.05em'});
small(s8,'nexovamedia1@gmail.com   \u00b7   +92 322 2614169',950,18.8,{size:32,color:CRM,align:'center'});
small(s8,'Our advice, not a platform rule. Example numbers, not a client result.',1020,19.0,{size:23,color:'#a9a595',align:'center',left:70,w:940});

// ---------- print grain: static, seeded, same on every frame ----------
(function(){const c=document.createElement('canvas');c.width=540;c.height=960;const g=c.getContext('2d');const im=g.createImageData(540,960);
  let a=1234567;const rnd=()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};
  for(let i=0;i<im.data.length;i+=4){const v=rnd()<.5?0:255;im.data[i]=im.data[i+1]=im.data[i+2]=v;im.data[i+3]=Math.floor(rnd()*26);}
  g.putImageData(im,0,0);c.style.cssText='position:absolute;left:0;top:0;width:1080px;height:1920px;mix-blend-mode:multiply;opacity:.55;pointer-events:none;image-rendering:pixelated';S.appendChild(c);})();

Promise.all([document.fonts.load('100px Anton'),document.fonts.load('600 30px Inter'),document.fonts.load('700 30px Inter'),document.fonts.load('800 30px Inter'),lg.decode()]).then(()=>{renderAt(0);window.__ready=true;});

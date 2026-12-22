// Day 27 (Dec 22, 2026): "Click mehnga lag raha hai?" Meta KPI 2: CPM, CTR, CPC. STYLE: KINETIC poster, Hinglish (Roman Urdu on screen).
// Look: flat colour fields, Anton display type, hard cuts on the spoken word, printed plate offset, static print grain.
// Palette (new, not the orange/lime of Day 20 or the red/yellow of Day 1/17): electric blue #2a4cff, signal yellow #ffd93a, ink #0e0e12, bone #f3f0e8.
// Times come from the ElevenLabs word timestamps (vo_words.json); every card is shown on or just before its spoken word.
const FULL={left:'0px',top:'0px',width:'1080px',height:'1920px'};
const INK='#0e0e12',BNE='#f3f0e8',BLU='#2a4cff',YEL='#ffd93a';
const PUSH=1.035;
function field(color,t0,t1){const f=mk(S,'abs',Object.assign({background:color},FULL));cut(f,t0,t1);to(f,Math.max(t0,0),(t1==null?41:t1)-Math.max(t0,0),{s:PUSH},'lin');return f;}
function words(parent,o,list){
  const box=mk(parent,'abs',{left:(o.left??120)+'px',top:o.top+'px',width:(o.w??800)+'px',fontFamily:o.font||'Anton',fontSize:o.size+'px',lineHeight:String(o.lh||0.98),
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
  const n=mk(parent,'abs',{left:(o.left??120)+'px',top:top+'px',width:(o.w??768)+'px',fontFamily:o.font||'Inter',fontWeight:o.weight||'600',fontSize:(o.size||28)+'px',lineHeight:'1.3',color:o.color,textTransform:o.upper?'uppercase':'none',letterSpacing:o.ls||'0',textAlign:o.align||'left'},txt);
  cut(n,t,null);return n;
}
// inverse-video line: every word is visible from frame 0, the spoken word flips to a solid block
function hookLine(parent,top,size,list,color,block,blockText){
  const box=mk(parent,'abs',{left:'104px',top:top+'px',width:'880px',fontFamily:'Anton',fontSize:size+'px',lineHeight:'0.95',textTransform:'uppercase',whiteSpace:'nowrap',color,letterSpacing:'0.004em'});
  const sps=[];
  list.forEach(([txt,t],i)=>{const sp=document.createElement('span');sp.style.cssText='display:inline-block;padding:0 14px;';sp.textContent=txt;box.appendChild(sp);sps.push({sp,t});if(i<list.length-1)box.appendChild(document.createTextNode(' '));});
  CBS.push(tt=>{sps.forEach(({sp,t})=>{const on=tt>=t;sp.style.background=on?block:'transparent';sp.style.color=on?blockText:color;});});
  return box;
}
function bar(parent,top,h,color,t,left,w){const b=mk(parent,'abs',{left:(left??120)+'px',top:top+'px',width:(w??768)+'px',height:h+'px',background:color});cut(b,t,null);return b;}

// ---------- 1 hook (0 to 3.86): the question is on screen at frame 0 ----------
const s1=field(YEL,-0.01,3.86);
hookLine(s1,300,300,[['CLICK',0.00]],INK,INK,YEL);
hookLine(s1,610,210,[['MEHNGA?',0.40]],INK,INK,YEL);
words(s1,{top:880,size:100,color:INK},[['PEHLE',1.92],['DO',2.40],['NUMBER',2.56]]);
words(s1,{top:995,size:170,color:INK,plate:BLU,off:9},[['DEKHEIN.',2.96]]);

// ---------- 2 CPM (3.86 to 8.40) ----------
const s2=field(BLU,3.86,8.40);
words(s2,{top:296,size:290,color:YEL,plate:INK,off:10,stamp:0.06},[['CPM',3.86]]);
small(s2,'Cost per 1,000 impressions',600,4.8,{size:30,color:BNE,weight:'700'});
words(s2,{top:700,size:140,color:BNE},[['AD',5.19],['1,000',5.91]]);
words(s2,{top:840,size:120,color:BNE},[['BAAR',6.55],['DIKHANE',6.79]]);
words(s2,{top:980,size:176,color:YEL,plate:INK,off:8},[['QEEMAT.',7.43]]);
small(s2,'Source: Meta Business Help: CPM (cost per 1,000 impressions)',1190,7.5,{size:24,color:'#d3d9ff',weight:'600',w:790});

// ---------- 3 CTR (8.40 to 13.16) ----------
const s3=field(YEL,8.40,13.16);
words(s3,{top:296,size:290,color:INK,plate:BLU,off:10,stamp:0.06},[['CTR',8.40]]);
small(s3,'Link click-through rate',590,9.1,{size:30,color:INK,weight:'700'});
words(s3,{top:650,size:100,color:INK},[['DEKHNE',9.80],['WALON',10.20]]);
words(s3,{top:752,size:100,color:INK},[['MEIN',10.44],['SE',10.60],['KITNON',10.92]]);
words(s3,{top:854,size:120,color:INK},[['LINK',11.56],['PAR',11.88]]);
words(s3,{top:985,size:150,color:INK,plate:BLU,off:8},[['CLICK',12.12],['KIYA.',12.44]]);
small(s3,'link clicks \u00f7 impressions',1150,12.7,{size:34,color:INK,weight:'800'});
small(s3,'Source: Meta Business Help, CTR (link click-through rate)',1198,12.8,{size:26,color:INK,weight:'600'});

// ---------- 4 CPC (13.16 to 17.46) ----------
const s4=field(INK,13.16,17.46);
words(s4,{top:296,size:290,color:YEL,plate:BLU,off:10,stamp:0.06},[['CPC',13.16]]);
small(s4,'Cost per link click',590,13.95,{size:30,color:BNE,weight:'700'});
words(s4,{top:672,size:110,color:BNE},[['EK',14.41],['LINK',14.73],['CLICK',15.05]]);
words(s4,{top:790,size:120,color:BNE},[['KI',15.37],['AVERAGE',15.69]]);
words(s4,{top:920,size:190,color:YEL,plate:BLU,off:9},[['QEEMAT.',16.17]]);
small(s4,'spend \u00f7 link clicks',1160,16.5,{size:34,color:BNE,weight:'800'});
small(s4,'Source: Meta Business Help, CPC (cost per link click)',1208,16.6,{size:26,color:'#a9a9b3',weight:'600'});

// ---------- 5 the example (17.46 to 24.08): Meta's own numbers ----------
const s5=field(BNE,17.46,24.08);
small(s5,'META KI MISAAL',300,17.46,{size:32,color:BLU,weight:'800',ls:'0.08em'});
words(s5,{top:360,size:150,color:INK},[['$50',17.46],['KHARCH',18.40]]);
words(s5,{top:515,size:150,color:INK},[['10,000',19.45]]);
words(s5,{top:668,size:100,color:INK},[['IMPRESSIONS',20.32]]);
bar(s5,812,10,INK,21.2);
words(s5,{top:860,size:230,color:INK,plate:BLU,off:10,stamp:0.06},[['CPM',21.52]]);
words(s5,{top:860,size:230,color:INK,plate:BLU,off:10,stamp:0.06,left:610,w:300},[['$5',22.40]]);
small(s5,'$50 \u00f7 10,000 \u00d7 1,000 = $5',1150,22.9,{size:34,color:INK,weight:'800'});
small(s5,'Source: Meta Business Help: CPM (cost per 1,000 impressions)',1198,23.0,{size:24,color:INK,weight:'600',w:790});

// ---------- 6 the one authored moment (24.08 to 30.30): same CPM, half the clicks ----------
const s6=field(BLU,24.08,30.30);
// 6a (24.08 to 27.35): 100 clicks cost 50 cents each
const s6a=mk(s6,'abs',FULL);cut(s6a,24.08,27.35);
words(s6a,{top:350,size:170,color:BNE},[['100',24.08],['CLICKS',24.37]]);
words(s6a,{top:550,size:120,color:BNE},[['EK',25.30],['CLICK',25.55]]);
words(s6a,{top:700,size:420,color:YEL,plate:INK,off:14,stamp:0.07},[['50\u00a2',26.13]]);
// 6b (27.35 to 30.30): the table turns, the bottom half rises in yellow
const s6b=mk(s6,'abs',FULL);cut(s6b,27.35,30.30);
words(s6b,{top:296,size:120,color:BNE},[['100',27.35],['CLICKS',27.35]]);
words(s6b,{top:424,size:190,color:YEL,plate:INK,off:9},[['50\u00a2',27.35]]);
words(s6b,{top:424,size:76,color:BNE,left:500,w:400},[['PER',27.35],['CLICK',27.35]]);
small(s6b,'CTR 1%   (100 \u00f7 10,000)',662,27.4,{size:34,color:BNE,weight:'800'});
small(s6b,'Clicks ki tadaad hamari misaal hai, client result nahin.',712,27.4,{size:26,color:'#d3d9ff',weight:'600'});
const botp=mk(s6b,'abs',{left:'0px',top:'800px',width:'1080px',height:'1120px',background:YEL});
botp._clip=t=>{const p=EASE.expo(clamp((t-27.35)/0.32));return `inset(${(1-p)*100}% 0 0 0)`;};
words(botp,{top:40,size:112,color:INK},[['SIRF',27.61],['50',27.81],['CLICKS',28.29]]);
words(botp,{top:150,size:220,color:INK,plate:BLU,off:12,stamp:0.07},[['$1',29.17]]);
words(botp,{top:200,size:76,color:INK,left:500,w:400},[['PER',29.01],['CLICK',29.13]]);
small(botp,'CTR 0.5%   (50 \u00f7 10,000)',392,29.5,{size:34,color:INK,weight:'800'});

// ---------- 7a CPM wahi, CTR ne farq dala (30.30 to 33.72) ----------
const s7=field(INK,30.30,33.72);
words(s7,{top:296,size:220,color:YEL,plate:BLU,off:10,stamp:0.06},[['CPM',30.30]]);
words(s7,{top:520,size:170,color:BNE},[['WAHI.',30.90]]);
words(s7,{top:800,size:120,color:BNE},[['FARQ',31.70]]);
words(s7,{top:930,size:250,color:YEL,plate:BLU,off:11,stamp:0.06},[['CTR',32.18]]);
words(s7,{top:1010,size:100,color:BNE,left:520,w:380},[['NE',32.78],['DALA.',32.94]]);
small(s7,'Dono misalon mein CPM $5 hi tha.',1190,31.0,{size:30,color:'#c9c9d2',weight:'700'});

// ---------- 7b CPC barhe to dono dekhein (33.72 to 36.88) ----------
const s8=field(BLU,33.72,36.88);
words(s8,{top:296,size:250,color:YEL,plate:INK,off:10,stamp:0.06},[['CPC',33.72]]);
words(s8,{top:550,size:140,color:BNE},[['BARHE',34.34],['TO',34.98]]);
[['CPM?',35.14],['CTR?',35.46]].forEach(([txt,t],i)=>{
  const b=bar(s8,740+i*128,112,INK,t);
  mk(b,'abs',{left:'28px',top:'6px',fontFamily:'Anton',fontSize:'86px',lineHeight:'1',color:BNE,textTransform:'uppercase',whiteSpace:'nowrap'},txt);
});
words(s8,{top:1030,size:140,color:BNE,plate:INK,off:8},[['DONO',35.14],['DEKHEIN.',35.46]]);

// ---------- 8 end card (36.88 on): the real logo, the ask ----------
const s9=field(INK,36.88,null);
const lg=document.createElement('img');lg.src='logo.png';
const lgn=mk(s9,'abs',{left:'290px',top:'270px',width:'500px',height:'369px'});lgn.appendChild(lg);lg.style.cssText='width:500px;height:369px;display:block';cut(lgn,36.88,null);
to(lgn,36.88,2.7,{s:1.04},'lin');
words(s9,{top:680,size:150,color:BNE,align:'center',w:1080,left:0},[['SAVE',37.04]]);
words(s9,{top:828,size:150,color:YEL,align:'center',w:1080,left:0},[['KAR',37.36],['LEIN.',37.52]]);
small(s9,'Meta Ads KPI 2: CPM, CTR, CPC',1010,37.7,{size:32,color:BNE,align:'center',weight:'700'});
small(s9,'nexovamedia1@gmail.com   \u00b7   +92 322 2614169',1074,37.95,{size:32,color:BNE,align:'center'});
small(s9,'Source: Meta Business Help: CPM (cost per 1,000 impressions), CTR (link click-through rate), CPC (cost per link click).',1138,38.15,{size:24,color:'#a9a595',align:'center'});

// ---------- print grain: static, seeded, same on every frame ----------
(function(){const c=document.createElement('canvas');c.width=540;c.height=960;const g=c.getContext('2d');const im=g.createImageData(540,960);
  let a=1234567;const rnd=()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};
  for(let i=0;i<im.data.length;i+=4){const v=rnd()<.5?0:255;im.data[i]=im.data[i+1]=im.data[i+2]=v;im.data[i+3]=Math.floor(rnd()*26);}
  g.putImageData(im,0,0);c.style.cssText='position:absolute;left:0;top:0;width:1080px;height:1920px;mix-blend-mode:multiply;opacity:.55;pointer-events:none;image-rendering:pixelated';S.appendChild(c);})();

Promise.all([document.fonts.load('100px Anton'),document.fonts.load('600 30px Inter'),document.fonts.load('700 30px Inter'),document.fonts.load('800 30px Inter'),lg.decode()]).then(()=>{renderAt(0);window.__ready=true;});

// Day 31 (Dec 26, 2026): "1,000 clicks. Did even one turn into a call?" Google KPI 2: conversions, conversion rate, cost per conversion.
// STYLE: KINETIC poster, English. Flat colour fields, Anton display type, hard cuts on the spoken word, printed plate offset, static print grain.
// Palette (new: not the blue/yellow of Day 27, the lime/orange of Day 20, or the red/yellow of Day 1/17): riso teal #0b7a75, riso pink #ff6b9a, cream #f5eedd, ink #15110f.
// Authored moment: a circular colour flood from the numeral when "five percent" lands (scene 6). Banned here: gradients, glow, glass cards, emoji, bounce, UI mockups.
// Times are the Parakeet word times of d31/vo.wav (vo_words.json); every card is shown on or just before its spoken word.
const FULL={left:'0px',top:'0px',width:'1080px',height:'1920px'};
const INK='#15110f',CRM='#f5eedd',TEAL='#0b7a75',PNK='#ff6b9a';
const PUSH=1.035,END=38.4;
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
function bar(parent,top,h,color,t,left,w){const b=mk(parent,'abs',{left:(left??120)+'px',top:top+'px',width:(w??768)+'px',height:h+'px',background:color});cut(b,t,null);return b;}
function barText(b,txt,color,size){mk(b,'abs',{left:'28px',top:'4px',fontFamily:'Anton',fontSize:(size||80)+'px',lineHeight:'1',color,textTransform:'uppercase',whiteSpace:'nowrap'},txt);}
function group(parent,t0,t1){const g=mk(parent,'abs',FULL);cut(g,t0,t1);return g;}
// division sign drawn from shapes (no font glyph needed)
function divide(parent,left,top,w,color,t){
  const g=mk(parent,'abs',{left:left+'px',top:top+'px',width:w+'px',height:'90px'});
  mk(g,'abs',{left:'0px',top:'36px',width:w+'px',height:'18px',background:color});
  mk(g,'abs',{left:(w/2-14)+'px',top:'0px',width:'28px',height:'28px',borderRadius:'14px',background:color});
  mk(g,'abs',{left:(w/2-14)+'px',top:'62px',width:'28px',height:'28px',borderRadius:'14px',background:color});
  cut(g,t,null);return g;
}

// ---------- 1 hook (0 to 1.90): the claim is on screen at frame 0 ----------
const s1=field(PNK,-0.01,1.90);DY=110;
hookLine(s1,296,330,[['1,000',0.00]],INK,INK,PNK);
hookLine(s1,640,250,[['CLICKS',0.56]],INK,INK,PNK);
hookLine(s1,900,128,[['COST',0.96],['MONEY.',1.28]],INK,INK,PNK);

// ---------- 2 the question (1.90 to 4.04) ----------
DY=0;
const s2=field(INK,1.90,4.04);DY=170;
words(s2,{top:300,size:150,color:CRM},[['DID',1.92],['EVEN',2.16],['ONE',2.40]]);
words(s2,{top:452,size:150,color:CRM},[['TURN',2.64],['INTO',2.96]]);
words(s2,{top:640,size:250,color:PNK,plate:TEAL,off:11,stamp:0.06},[['A',3.18],['CALL?',3.36]]);

// ---------- 3 three numbers (4.04 to 5.88) ----------
DY=0;
const s3=field(TEAL,4.04,5.88);DY=170;
words(s3,{top:296,size:260,color:CRM,plate:INK,off:10,stamp:0.06},[['THREE',4.06]]);
words(s3,{top:560,size:200,color:CRM,plate:INK,off:9},[['NUMBERS',4.32]]);
words(s3,{top:790,size:112,color:PNK},[['CAN',4.80],['TELL',5.04],['YOU.',5.28]]);

// ---------- 4 conversions (5.88 to 11.24) ----------
DY=0;
const s4=field(CRM,5.88,11.24);
words(s4,{top:296,size:150,color:INK,plate:TEAL,off:9,stamp:0.06},[['CONVERSIONS',5.90]]);
small(s4,'The \u201cConversions\u201d column in Google Ads',466,6.3,{size:30,color:INK,weight:'700'});
words(s4,{top:560,size:86,color:INK},[['THE',6.95],['ACTIONS',7.20],['YOU',7.68]]);
words(s4,{top:660,size:80,color:INK},[['TOLD',7.84],['GOOGLE',8.08],['TO',8.48],['COUNT.',8.64]]);
[['A CALL',9.16,800],['A FORM',9.72,925],['A SALE',10.28,1050]].forEach(([txt,t,y])=>{const b=bar(s4,y,104,INK,t);barText(b,txt,CRM,78);});
small(s4,'Source: Google Ads Help, \u201cUnderstand your conversion tracking data\u201d',1196,9.0,{size:24,color:INK,weight:'600',w:790});

// ---------- 5 conversion rate (11.24 to 15.50) ----------
const s5=field(PNK,11.24,15.50);
words(s5,{top:296,size:168,color:INK,plate:TEAL,off:9,stamp:0.06},[['CONVERSION',11.26]]);
words(s5,{top:452,size:168,color:INK,plate:TEAL,off:9,stamp:0.06},[['RATE',11.90]]);
words(s5,{top:720,size:100,color:INK},[['CONVERSIONS',12.54]]);
bar(s5,846,10,INK,13.50);
words(s5,{top:884,size:100,color:INK},[['AD',14.14],['INTERACTIONS',14.56]]);
small(s5,'Text ads: an interaction is a click.',1030,14.8,{size:30,color:INK,weight:'700'});
small(s5,'Source: Google Ads Help, \u201cConversion rate: Definition\u201d and \u201cInteractions: Definition\u201d',1180,14.9,{size:24,color:INK,weight:'600',w:790});

// ---------- 6 Google's example, then the flood (15.50 to 19.46) ----------
const s6=field(INK,15.50,19.46);
const g1=group(s6,15.50,16.76);DY=220;
words(g1,{top:330,size:190,color:PNK,plate:TEAL,off:10,stamp:0.05},[["GOOGLE'S",15.52]]);
words(g1,{top:520,size:190,color:CRM},[['EXAMPLE',16.16]]);
DY=0;
const g2=group(s6,16.76,18.12);
words(g2,{top:290,size:320,color:PNK,plate:TEAL,off:12,stamp:0.06},[['50',16.78]]);
words(g2,{top:610,size:84,color:CRM},[['CONVERSIONS',16.92]]);
words(g2,{top:716,size:70,color:CRM},[['FROM',17.20]]);
words(g2,{top:790,size:230,color:CRM,plate:TEAL,off:10,stamp:0.05},[['1,000',17.48]]);
words(g2,{top:1040,size:88,color:CRM},[['INTERACTIONS',17.84]]);
// the one authored moment: pink floods out of the numeral
const fl=mk(s6,'abs',Object.assign({background:PNK},FULL));cut(fl,18.12,null);
fl._clip=t=>{const p=EASE.expo(clamp((t-18.12)/0.42));return `circle(${(p*1500).toFixed(1)}px at 540px 780px)`;};
words(fl,{top:380,size:460,color:INK,plate:TEAL,off:13,stamp:0.07,left:36,w:960,align:'center'},[['5%',18.16]]);
small(fl,'50 \u00f7 1,000 = 5%',1010,18.5,{size:42,color:INK,weight:'800',align:'center'});
small(fl,'Source: Google Ads Help, \u201cConversion rate: Definition\u201d',1080,18.6,{size:26,color:INK,weight:'600',align:'center'});

// ---------- 7 cost per conversion (19.46 to 23.80) ----------
const s7=field(TEAL,19.46,23.80);
words(s7,{top:296,size:150,color:CRM,plate:INK,off:8},[['COST',19.50],['PER',19.90]]);
words(s7,{top:450,size:168,color:PNK,plate:INK,off:9,stamp:0.06},[['CONVERSION',20.14]]);
small(s7,'Google Ads column: Cost / conv.',640,20.5,{size:30,color:CRM,weight:'700'});
words(s7,{top:720,size:120,color:CRM},[['TOTAL',21.00],['COST',21.48]]);
divide(s7,430,880,220,PNK,22.04);
words(s7,{top:990,size:120,color:CRM},[['CONVERSIONS',22.74]]);
small(s7,'Source: Google Ads Help, \u201cUnderstand your conversion tracking data\u201d',1196,22.2,{size:24,color:CRM,weight:'600',w:790});

// ---------- 8a our example (23.80 to 26.62) ----------
const s8=field(CRM,23.80,26.62);
small(s8,'OUR EXAMPLE. NOT A CLIENT RESULT.',296,23.80,{size:30,color:INK,weight:'800',ls:'0.06em'});
words(s8,{top:352,size:80,color:INK},[['SAY',23.83]]);
words(s8,{top:430,size:250,color:INK,plate:PNK,off:11,stamp:0.06},[['$100',24.12]]);
words(s8,{top:700,size:80,color:INK},[['BOUGHT',25.0]]);
words(s8,{top:780,size:250,color:INK,plate:PNK,off:11,stamp:0.06},[['50',25.33]]);
words(s8,{top:1040,size:110,color:INK},[['CONVERSIONS',25.72]]);
// ---------- 8b the answer (26.62 to 28.20) ----------
const s8b=field(INK,26.62,28.20);
words(s8b,{top:300,size:540,color:PNK,plate:TEAL,off:16,stamp:0.07,left:60,w:960,align:'center'},[['$2',26.68]]);
words(s8b,{top:860,size:200,color:CRM,align:'center',left:60,w:960},[['EACH',27.40]]);
small(s8b,'$100 \u00f7 50 = $2',1120,26.95,{size:40,color:CRM,weight:'800',align:'center'});
small(s8b,'Our example. Not a client result.',1180,27.0,{size:26,color:'#c9c1ad',weight:'600',align:'center'});

// ---------- 9 the check (28.20 to 33.30) ----------
const s9=field(PNK,28.20,33.30);
words(s9,{top:296,size:96,color:INK},[['OPEN',28.22],['GOOGLE',28.62],['ADS.',29.02]]);
words(s9,{top:420,size:96,color:INK,plate:TEAL,off:6},[['FIND',29.64],['CONVERSIONS.',29.96]]);
words(s9,{top:560,size:330,color:INK,plate:TEAL,off:14,stamp:0.06},[['ZERO?',30.80]]);
words(s9,{top:930,size:112,color:INK},[['CHECK',31.64],['TRACKING',31.98]]);
words(s9,{top:1050,size:112,color:INK,plate:TEAL,off:7},[['FIRST.',32.52]]);
small(s9,'Our advice, not Google\u2019s.',1196,32.4,{size:28,color:INK,weight:'700'});

// ---------- 10 end card (33.30 on): the real logo, the ask ----------
const s10=field(INK,33.30,null);
const lg=document.createElement('img');lg.src='logo.png';
const lgn=mk(s10,'abs',{left:'290px',top:'270px',width:'500px',height:'369px'});lgn.appendChild(lg);lg.style.cssText='width:500px;height:369px;display:block';cut(lgn,33.30,null);
to(lgn,33.30,5.0,{s:1.04},'lin');
words(s10,{top:680,size:150,color:CRM,align:'center',w:1080,left:0},[['SAVE',33.34],['THIS.',33.82]]);
words(s10,{top:828,size:76,color:PNK,align:'center',w:1080,left:0},[['THE',34.30],['NEXT',34.46],['1,000',34.70],['CLICKS',35.10]]);
words(s10,{top:914,size:76,color:CRM,align:'center',w:1080,left:0},[['MEAN',35.50],['SOMETHING.',35.74]]);
small(s10,'Google Ads KPI 2: the conversion metrics',1050,35.9,{size:30,color:CRM,align:'center',weight:'700'});
small(s10,'nexovamedia1@gmail.com   \u00b7   +92 322 2614169',1112,36.1,{size:32,color:CRM,align:'center'});
small(s10,'Source: Google Ads Help: Conversion rate: Definition; Understand your conversion tracking data; Interactions: Definition.',1176,36.3,{size:24,color:'#a9a595',align:'center'});

// ---------- print grain: static, seeded, same on every frame ----------
(function(){const c=document.createElement('canvas');c.width=540;c.height=960;const g=c.getContext('2d');const im=g.createImageData(540,960);
  let a=1234567;const rnd=()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};
  for(let i=0;i<im.data.length;i+=4){const v=rnd()<.5?0:255;im.data[i]=im.data[i+1]=im.data[i+2]=v;im.data[i+3]=Math.floor(rnd()*26);}
  g.putImageData(im,0,0);c.style.cssText='position:absolute;left:0;top:0;width:1080px;height:1920px;mix-blend-mode:multiply;opacity:.55;pointer-events:none;image-rendering:pixelated';S.appendChild(c);})();

Promise.all([document.fonts.load('100px Anton'),document.fonts.load('600 30px Inter'),document.fonts.load('700 30px Inter'),document.fonts.load('800 30px Inter'),lg.decode()]).then(()=>{renderAt(0);window.__ready=true;});

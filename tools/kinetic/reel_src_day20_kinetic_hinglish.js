// Day 20 (Dec 15, 2026): "Reach 1, impressions 3?" Meta KPI 1. STYLE: KINETIC poster, Hinglish (Roman Urdu on screen).
// Look: flat colour fields, Anton display type, hard cuts on the spoken word, printed plate offset, static print grain.
// Palette (new, not the red/yellow of earlier kinetic reels): orange #ff5a1f, ink #0f0f10, cream #f3eee2, lime #c9f23a.
// Times come from the ElevenLabs word timestamps (vo_words.json); every card is shown on or just before its spoken word.
const FULL={left:'0px',top:'0px',width:'1080px',height:'1920px'};
const INK='#0f0f10',CRM='#f3eee2',ORG='#ff5a1f',LIM='#c9f23a';
const PUSH=1.035;
function field(color,t0,t1){const f=mk(S,'abs',Object.assign({background:color},FULL));cut(f,t0,t1);to(f,Math.max(t0,0),(t1==null?40:t1)-Math.max(t0,0),{s:PUSH},'lin');return f;}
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
function bar(parent,top,h,color,t){const b=mk(parent,'abs',{left:'120px',top:top+'px',width:'768px',height:h+'px',background:color});cut(b,t,null);return b;}

// ---------- 1 hook (0 to 4.92): the claim and the question are on screen at frame 0 ----------
const s1=field(LIM,-0.01,4.92);
hookLine(s1,330,190,[['REACH',0.00],['1,',0.40]],INK,INK,LIM);
hookLine(s1,532,144,[['IMPRESSIONS',1.36]],INK,INK,LIM);
hookLine(s1,672,300,[['3?',2.16]],INK,INK,LIM);
words(s1,{top:1010,size:104,color:INK,plate:ORG,off:7,left:118},[['REPORT',3.04],['GHALAT',3.52]]);
words(s1,{top:1118,size:104,color:INK,plate:ORG,off:7,left:118},[['NAHI',3.84],['HAI.',4.08]]);

// ---------- 2a the example (4.92 to 7.99): one person, three views ----------
const s2=field(CRM,4.92,7.99);
words(s2,{top:330,size:190,color:INK},[['EK',4.92],['SHAKHS',5.11]]);
words(s2,{top:520,size:190,color:INK},[['NE',5.43],['AD',6.152]]);
words(s2,{top:710,size:190,color:INK,plate:ORG,off:8},[['3',6.552],['BAAR',6.792]]);
words(s2,{top:900,size:190,color:INK},[['DEKHA.',7.112]]);
// tally marks: one per view, printed beside "NE AD"
[[6.152,0],[6.552,1],[6.792,2]].forEach(([t,i])=>{const m=mk(s2,'abs',{left:(640+i*84)+'px',top:'540px',width:'44px',height:'170px',background:ORG});cut(m,t,null);});
small(s2,'Misaal (example). Asli data nahi.',1170,5.2,{size:30,color:INK});

// ---------- 2b the one authored moment (7.99 to 11.26): two numbers, same person ----------
const s3=field(INK,7.99,11.26);
const botp=mk(s3,'abs',{left:'0px',top:'770px',width:'1080px',height:'1150px',background:ORG});
words(s3,{top:318,size:120,color:CRM},[['REACH',7.992]]);
words(s3,{top:420,size:330,color:LIM,plate:ORG,off:10,stamp:0.06},[['1',8.552]]);
words(botp,{top:36,size:120,color:INK},[['IMPRESSIONS',9.472]]);
words(botp,{top:140,size:330,color:INK,plate:CRM,off:10,stamp:0.07},[['3',10.312]]);
small(s3,'Reach: kitne log.',1040,10.7,{size:34,color:INK,weight:'700',left:400,w:490});
small(s3,'Impressions: kitni baar.',1092,10.7,{size:34,color:INK,weight:'700',left:400,w:490});

// ---------- 3 reach (11.26 to 16.28) ----------
const s4=field(ORG,11.26,16.28);
words(s4,{top:312,size:230,color:CRM,plate:INK,off:9},[['REACH',11.262]]);
words(s4,{top:556,size:112,color:INK},[['KITNE',12.382],['ACCOUNTS',12.942]]);
words(s4,{top:676,size:112,color:CRM},[['NE',13.262],['AD',13.662],['DEKHA.',15.142]]);
words(s4,{top:812,size:150,color:INK,plate:CRM,off:7},[['KAM',13.902],['AZ',14.142],['KAM',14.302]]);
words(s4,{top:972,size:150,color:INK,plate:CRM,off:7},[['EK',14.622],['BAAR',14.862]]);
small(s4,'Meta for Developers, Ad Insights. Reach: the number of Accounts Center accounts that saw your ads at least once.',1128,12.7,{size:27,color:INK,weight:'600'});

// ---------- 4 impressions (16.28 to 20.59) ----------
const s5=field(INK,16.28,20.59);
words(s5,{top:322,size:140,color:CRM,plate:ORG,off:7},[['IMPRESSIONS',16.282]]);
words(s5,{top:486,size:118,color:LIM},[['AD',17.962],['KITNI',18.282],['BAAR',18.682]]);
words(s5,{top:640,size:160,color:CRM},[['SCREEN',18.922],['PAR',19.402]]);
words(s5,{top:836,size:300,color:CRM,plate:ORG,off:10,stamp:0.06},[['AAYA.',19.562]]);
small(s5,'Meta for Developers, Ad Insights. Impressions: the number of times your ads were on screen.',1168,17.4,{size:27,color:'#b9b3a4',weight:'600'});

// ---------- 5 frequency (20.59 to 25.63) ----------
const s6=field(LIM,20.59,25.63);
words(s6,{top:296,size:96,color:INK},[['AUR',20.592]]);
words(s6,{top:392,size:150,color:INK,plate:ORG,off:8},[['FREQUENCY?',20.8]]);
words(s6,{top:548,size:104,color:INK},[['HAR',21.92],['SHAKHS',22.16],['NE',22.52]]);
words(s6,{top:660,size:170,color:INK,plate:CRM,off:8},[['AVERAGE',22.8]]);
words(s6,{top:838,size:120,color:INK},[['KITNI',23.36],['BAAR',23.76]]);
words(s6,{top:958,size:120,color:INK},[['AD',24.0],['DEKHA.',24.28]]);
small(s6,'Meta for Developers, Ad Insights. Frequency: the average number of times each person saw your ad.',1112,21.9,{size:27,color:INK,weight:'600'});

// ---------- 6 estimated (25.63 to 30.22) ----------
const s7=field(CRM,25.63,30.22);
words(s7,{top:316,size:150,color:INK},[['META',25.63],['KHUD',25.95]]);
words(s7,{top:476,size:150,color:INK},[['KEHTA',26.27],['HAI:',26.63]]);
words(s7,{top:668,size:110,color:INK},[['REACH',27.23],['AUR',27.63]]);
words(s7,{top:780,size:150,color:INK},[['FREQUENCY',27.79]]);
words(s7,{top:956,size:190,color:CRM,plate:ORG,off:10,stamp:0.06},[['ESTIMATED',28.51]]);
// solid block behind the stamped word
const blk=mk(s7,'abs',{left:'104px',top:'948px',width:'780px',height:'176px',background:INK});cut(blk,28.51,null);s7.insertBefore(blk,s7.children[s7.children.length-2]);
small(s7,'Meta for Developers, Ad Insights: "This metric is estimated." (reach and frequency)',1168,28.9,{size:27,color:INK,weight:'600'});

// ---------- 7 the check (30.22 to 34.40) ----------
const s8=field(ORG,30.22,34.40);
words(s8,{top:296,size:96,color:INK},[['APNE',30.22]]);
words(s8,{top:392,size:140,color:CRM,plate:INK,off:8},[['ADS',30.556],['MANAGER',30.876]]);
[['REACH',31.676],['IMPRESSIONS',31.956],['FREQUENCY',32.236]].forEach(([txt,t],i)=>{
  const top=560+i*128;const b=bar(s8,top,112,INK,t);
  const l=mk(b,'abs',{left:'28px',top:'6px',fontFamily:'Anton',fontSize:'86px',lineHeight:'1',color:CRM,textTransform:'uppercase',whiteSpace:'nowrap'},txt);
});
words(s8,{top:964,size:124,color:INK},[['EK',32.556],['SAATH',32.796]]);
words(s8,{top:1084,size:124,color:CRM,plate:INK,off:7},[['DEKHEIN.',33.116]]);

// ---------- 8 end card (34.40 on): the real logo, the ask ----------
const s9=field(INK,34.40,null);
const lg=document.createElement('img');lg.src='logo.png';
const lgn=mk(s9,'abs',{left:'290px',top:'290px',width:'500px',height:'369px'});lgn.appendChild(lg);lg.style.cssText='width:500px;height:369px;display:block';cut(lgn,34.40,null);
to(lgn,34.40,2.8,{s:1.04},'lin');
words(s9,{top:716,size:150,color:CRM,align:'center',w:1080,left:0},[['SAVE',34.746]]);
words(s9,{top:864,size:150,color:LIM,align:'center',w:1080,left:0},[['KAR',35.066],['LEIN.',35.226]]);
small(s9,'Meta Ads KPI 1: reach, impressions, frequency',1062,35.55,{size:32,color:CRM,align:'center',weight:'700'});
small(s9,'nexovamedia1@gmail.com   ·   +92 322 2614169',1130,35.85,{size:32,color:CRM,align:'center'});
small(s9,'Source: Meta for Developers, Ad Insights (Marketing API).',1190,36.1,{size:26,color:'#a9a595',align:'center'});

// ---------- print grain: static, seeded, same on every frame ----------
(function(){const c=document.createElement('canvas');c.width=540;c.height=960;const g=c.getContext('2d');const im=g.createImageData(540,960);
  let a=1234567;const rnd=()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};
  for(let i=0;i<im.data.length;i+=4){const v=rnd()<.5?0:255;im.data[i]=im.data[i+1]=im.data[i+2]=v;im.data[i+3]=Math.floor(rnd()*26);}
  g.putImageData(im,0,0);c.style.cssText='position:absolute;left:0;top:0;width:1080px;height:1920px;mix-blend-mode:multiply;opacity:.55;pointer-events:none;image-rendering:pixelated';S.appendChild(c);})();

Promise.all([document.fonts.load('100px Anton'),document.fonts.load('100px "Archivo Black"'),document.fonts.load('600 30px Inter'),document.fonts.load('700 30px Inter'),lg.decode()]).then(()=>{renderAt(0);window.__ready=true;});

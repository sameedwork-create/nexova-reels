// Reel: "REELS GET THE LOWEST REACTION RATE" (Day 2). STYLE: HAND-DRAWN WHITEBOARD EXPLAINER (marker on a board).
// Medium: one long dry-erase board, off-white #f6f5f0 with faint ghosts of old writing. Markers: black #1b1b1b, red #d8382a, blue #1f5fbf, green #2c8a4b.
// Type: Permanent Marker (headlines) + Caveat bold (notes). Motion: strokes are DRAWN along their length, words are WRITTEN left to right,
// the camera PANS along the board (no hard cuts), slow push on the first panel. End card: a sheet of black paper taped over the board.
// Timing from d8/vo_words.json (Kokoro voice + Parakeet word times). Safe zone: x 120 to 888, y 288 to 1248.
const BOARD='#f6f5f0',K='#1b1b1b',R='#d8382a',B='#1f5fbf',G='#2c8a4b',GREY='#5b5b58';

// marker-edge roughness filter (defined once)
(function(){const s=document.createElementNS(SVGNS,'svg');s.setAttribute('width',0);s.setAttribute('height',0);s.style.position='absolute';
  s.innerHTML='<defs><filter id="mk" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves="2" seed="4" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="3.2" xChannelSelector="R" yChannelSelector="G"/></filter></defs>';
  document.body.appendChild(s);})();

const zoom=mk(S,'abs',{left:'0px',top:'0px',width:'1080px',height:'1920px'});
const world=mk(zoom,'abs',{left:'0px',top:'0px',width:'5400px',height:'1920px',background:BOARD,transformOrigin:'0 0'});
// ghosts of old writing: very faint wide strokes, so the board looks used
(function(){const L=svgLayer(world,{left:'0px',top:'0px',width:'5400px',height:'1920px'},5400,1920);const r=rng(21);
  for(let i=0;i<22;i++){const x=r()*5200,y=250+r()*1400;const pts=[];for(let k=0;k<5;k++)pts.push([x+k*70+r()*30,y+Math.sin(k*1.3+i)*40+r()*20]);
    svgEl(L.svg,'path',{d:wobble(pts,6,i+9),stroke:i%3?'#7d8a88':'#8b7a7a','stroke-width':30+r()*50,fill:'none','stroke-linecap':'round',opacity:.035+r()*.03});}
  for(let i=0;i<8;i++){const x=r()*5200,y=300+r()*1300;svgEl(L.svg,'ellipse',{cx:x,cy:y,rx:60+r()*90,ry:30+r()*50,fill:'#a9aaa3',opacity:.06,transform:`rotate(${r()*40-20} ${x} ${y})`});}})();

function panel(i){const p=mk(world,'abs',{left:(i*1080)+'px',top:'0px',width:'1080px',height:'1920px',filter:'url(#mk)'});
  const L=svgLayer(p,{left:'0px',top:'0px',width:'1080px',height:'1920px'});return {p,svg:L.svg};}
function ink(par,txt,o){const n=mk(par,'abs',{left:(o.left??130)+'px',top:o.top+'px',width:(o.w??960)+'px',fontFamily:o.font||'Permanent Marker',fontWeight:o.weight||'400',fontSize:o.size+'px',lineHeight:String(o.lh||1.0),color:o.color||K,whiteSpace:'nowrap',textAlign:o.align||'left'},txt);
  n.style.transformOrigin='0 50%';if(o.rot){init(n,{r:o.rot});}write(n,o.t0,o.dur||.8);return n;}
function scribble(svg,x,y,w,h,color,t0,dur){const pts=[];const r=rng(9+Math.round(x));let yy=y+h-10;while(yy>y+16){pts.push([x+10+r()*14,yy+r()*6]);pts.push([x+w-10-r()*14,yy-26-r()*14]);yy-=40+r()*16;}
  return stroke(svg,wobble(pts,3.2,5+Math.round(x)),{color,w:8,t0,dur,op:.85,ease:'lin'});}
function bar(svg,x,top,w,base,color,t0,t1){const h=base-top;
  stroke(svg,wobble(rectPts(x,top,w,h,4),2.4,Math.round(x)),{color,w:10,t0,dur:(t1-t0)*.45,ease:'inout'});
  scribble(svg,x,top,w,h,color,t0+(t1-t0)*.4,(t1-t0)*.6);}
function circ(cx,cy,rx,ry,n=20,start=0){const a=[];for(let i=0;i<=n;i++){const t=start+i/n*Math.PI*2;a.push([cx+Math.cos(t)*rx,cy+Math.sin(t)*ry]);}return a;}
// ---- Day 22 (new): "Same 3 questions every day" - HAND whiteboard. Blue = you, green = fix / bot, red = the pain.
// helpers for chat bubbles
function bub(svg,x,y,w,h,color,t0,dur,seed){return stroke(svg,wobble(rectPts(x,y,w,h,4),2.4,seed||Math.round(x+y)),{color,w:9,t0,dur,ease:'inout'});}
function squig(svg,x,y,w,color,t0,dur){const pts=[];const n=11;for(let i=0;i<=n;i++){pts.push([x+w*i/n,y+(i%2?14:-14)]);}
  return stroke(svg,wobble(pts,2.2,5),{color,w:8,t0,dur,ease:'lin',op:.9});}
function tick(svg,x,y,color,t0){stroke(svg,wobble([[x,y],[x+26,y+34],[x+80,y-40]],2,Math.round(x+y)),{color,w:14,t0,dur:.22,ease:'out'});}

// ---------- panel 0: hook (frame 0 = headline + first bubble already on the board) ----------
const P0=panel(0);
ink(P0.p,'SAME 3',{top:296,size:190,color:K,t0:-1,dur:.001,left:122});
ink(P0.p,'QUESTIONS',{top:500,size:118,color:K,t0:-1,dur:.001,left:122});
ink(P0.p,'EVERY DAY.',{top:622,size:124,color:R,t0:-1,dur:.001,left:122});
const Q=[['Price?',130,800,-1,.001],['Location?',210,915,.56,.4],['Delivery?',130,1030,1.12,.4],['Price?',210,1145,1.84,.35]];
Q.forEach(([tx,x,y,t0,d],i)=>{const col=i==3?R:K;
  bub(P0.svg,x,y,430,88,col,t0,Math.max(d,.001),30+i);
  ink(P0.p,tx,{top:y+4,size:72,font:'Caveat',weight:'700',color:col,t0:t0,dur:Math.max(d,.001),left:x+28,w:380});});
stroke(P0.svg,line(122,744,884,736,8,3,11),{color:R,w:12,t0:1.95,dur:.35});

// ---------- panel 1: "you type the same replies again and again" ----------
const P1=panel(1);
ink(P1.p,'YOU TYPE:',{top:312,size:96,font:'Caveat',weight:'700',color:B,t0:3.0,dur:.7,left:132,rot:-2});
[[3.84,440],[5.0,580],[6.2,720]].forEach(([t0,y],i)=>{bub(P1.svg,200,y,680,100,B,t0,.4,40+i);squig(P1.svg,240,y+50,600,B,t0+.35,.5);});
ink(P1.p,'THE SAME',{top:900,size:124,color:K,t0:6.86,dur:.6,left:122});
ink(P1.p,'AGAIN.',{top:1030,size:200,color:R,t0:7.62,dur:.42,left:122});

// ---------- panel 2: a free fix = WhatsApp Business quick replies ----------
const P2=panel(2);
ink(P2.p,'A FREE FIX.',{top:310,size:108,color:G,t0:8.66,dur:1.0,left:122});
stroke(P2.svg,line(124,440,770,432,6,3,63),{color:G,w:11,t0:9.9,dur:.45});
ink(P2.p,'WhatsApp Business app',{top:452,size:80,font:'Caveat',weight:'700',color:B,t0:10.78,dur:1.2,left:132});
stroke(P2.svg,wobble(rectPts(130,590,758,520,4),3,61),{color:K,w:10,t0:12.3,dur:.55});
ink(P2.p,'QUICK REPLIES',{top:622,size:64,color:K,t0:12.9,dur:.7,left:170});
stroke(P2.svg,line(170,708,700,700,6,3,62),{color:R,w:10,t0:14.78,dur:.4});
[['Price',13.10,744],['Location',13.58,850],['Delivery',13.98,956]].forEach(([w,t0,y],i)=>{
  tick(P2.svg,176,y+52,G,t0);
  ink(P2.p,w,{top:y,size:90,font:'Caveat',weight:'700',color:K,t0:t0+.1,dur:.4,left:290,w:520});});
ink(P2.p,'Source: WhatsApp Business Help,',{top:1146,size:38,font:'Caveat',weight:'400',color:GREY,t0:11.6,dur:1.2,left:126,w:900});
ink(P2.p,'"How to use quick replies".',{top:1190,size:38,font:'Caveat',weight:'400',color:GREY,t0:12.6,dur:1.0,left:126,w:900});

// ---------- panel 3: type "/", tap one answer, then tap send (WhatsApp Business Help: the reply lands in the message box, then you tap Send) ----------
const P3=panel(3);
ink(P3.p,'TYPE',{top:306,size:120,color:B,t0:16.12,dur:.5,left:122});
stroke(P3.svg,wobble(rectPts(130,470,250,250,4),3,71),{color:K,w:10,t0:16.35,dur:.3});
ink(P3.p,'/',{top:470,size:230,color:R,t0:16.67,dur:.25,left:218,w:140});
[['Price',16.95,470],['Location',17.07,566],['Delivery',17.19,662]].forEach(([w,t0,y],i)=>{
  stroke(P3.svg,line(430,y+84,880,y+82,5,2,72+i),{color:K,w:6,t0:t0,dur:.2,op:.7});
  ink(P3.p,w,{top:y,size:62,font:'Caveat',weight:'700',color:K,t0:t0,dur:.3,left:450,w:420});});
ink(P3.p,'TAP',{top:790,size:100,color:R,t0:17.31,dur:.4,left:122});
stroke(P3.svg,wobble(rectPts(432,466,448,92,4),2.4,77),{color:R,w:10,t0:17.35,dur:.3});
stroke(P3.svg,line(330,846,440,540,4,2,78),{color:R,w:8,t0:17.5,dur:.2,op:.85});
bub(P3.svg,330,930,550,100,B,17.95,.3,79);squig(P3.svg,368,980,474,B,18.22,.28);
ink(P3.p,'SEND',{top:1060,size:170,color:G,t0:18.6,dur:.5,left:122});
tick(P3.svg,640,1160,G,19.12);

// ---------- panel 4: still too many? a chatbot takes the simple ones ----------
const P4=panel(4);
ink(P4.p,'STILL TOO',{top:306,size:110,color:R,t0:20.06,dur:.6,left:122});
ink(P4.p,'MANY?',{top:424,size:180,color:R,t0:20.7,dur:.7,left:122});
// the bot (green)
stroke(P4.svg,wobble(rectPts(160,720,230,170,4),3,81),{color:G,w:11,t0:21.88,dur:.4});
stroke(P4.svg,line(275,720,275,672,3,1.5,82),{color:G,w:10,t0:22.22,dur:.15});
stroke(P4.svg,wobble(circ(275,656,18,18,10),1.2,83),{color:G,w:9,t0:22.32,dur:.2});
stroke(P4.svg,wobble(circ(225,785,20,20,10),1.2,84),{color:G,w:9,fill:G,t0:22.42,dur:.15});
stroke(P4.svg,wobble(circ(325,785,20,20,10),1.2,85),{color:G,w:9,fill:G,t0:22.52,dur:.15});
stroke(P4.svg,line(220,845,330,845,3,2,86),{color:G,w:9,t0:22.62,dur:.2});
stroke(P4.svg,wobble(rectPts(190,910,170,150,4),3,87),{color:G,w:11,t0:22.72,dur:.3});
ink(P4.p,'CHATBOT',{top:1090,size:62,color:G,t0:22.12,dur:.7,left:148,w:320});
// right column: the simple ones
ink(P4.p,'THE SIMPLE ONES',{top:650,size:54,font:'Caveat',weight:'700',color:B,t0:23.32,dur:.9,left:466,w:470});
bub(P4.svg,470,740,230,90,K,24.5,.28,91);ink(P4.p,'Price?',{top:748,size:62,font:'Caveat',weight:'700',color:K,t0:24.5,dur:.28,left:496,w:200});
bub(P4.svg,560,850,328,90,G,24.82,.28,92);squig(P4.svg,594,895,260,G,25.05,.25);
bub(P4.svg,470,970,260,90,K,25.12,.25,93);ink(P4.p,'Timing?',{top:978,size:62,font:'Caveat',weight:'700',color:K,t0:25.12,dur:.25,left:496,w:230});
bub(P4.svg,560,1080,328,90,G,25.38,.25,94);squig(P4.svg,594,1125,260,G,25.55,.22);

// ---------- camera ----------
[[0,2.3,.55],[2.9,8.1,.52],[8.66,15.74,.46],[16.2,19.45,.5],[20.1,25.9,.45]].forEach(([a,b,pan])=>{to(zoom,a,b-a,{s:1.04},'lin');to(zoom,b,pan,{s:1},'inout');});
cam(world,2.3,.6,{x:1080});
cam(world,8.1,.55,{x:2160});
cam(world,15.74,.5,{x:3240});
cam(world,19.5,.55,{x:4320});

// ---------- end card: black paper taped over the board ----------
const sheet=mk(S,'abs',{left:'0px',top:'0px',width:'1080px',height:'1920px',background:'#0e0e10',boxShadow:'0 -18px 40px rgba(0,0,0,.35)'});
init(sheet,{y:1990});to(sheet,25.9,.45,{y:0},'out');
function tape(x,y,rot,t){const n=mk(S,'abs',{left:x+'px',top:y+'px',width:'190px',height:'56px',background:'rgba(236,230,205,.82)'});init(n,{r:rot});cut(n,t,null);return n;}
tape(-40,-6,-38,26.25);tape(930,-8,40,26.3);tape(-44,1870,40,26.35);tape(934,1866,-36,26.4);
const lg=document.createElement('img');lg.src='logo.png';lg.style.cssText='position:absolute;left:112px;top:270px;width:380px;height:auto;opacity:0;transform-origin:0 0';sheet.appendChild(lg);
CBS.push(t=>{lg.style.opacity=t>=26.25?1:0;const k=Math.max(0,Math.min(1,(t-26.25)/5.7));lg.style.transform='scale('+(1+0.12*k)+')';});
function mark(txt,top,t0,dur,color,size,left,font){const n=mk(sheet,'abs',{left:(left??120)+'px',top:top+'px',width:'900px',fontFamily:font||'Permanent Marker',fontSize:size+'px',lineHeight:'1.0',color:color||'#f4f1ea',whiteSpace:'nowrap'},txt);write(n,t0,dur);return n;}
mark('SEND THIS TO',620,26.33,.6,'#f4f1ea',80);
mark('WHOEVER ANSWERS',716,27.05,.7,'#f4f1ea',80);
mark('"PRICE?"',826,27.93,.4,'#ffd400',130);
mark('ALL DAY.',972,28.33,.55,'#ffd400',130);
mark('nexovamedia1@gmail.com  ·  +92 322 2614169',1150,29.3,1.2,'#f4f1ea',44,120,'Caveat');
mark('Source: WhatsApp Business Help, "How to use quick replies".',1200,30.3,1.4,'#9aa0ad',34,120,'Caveat');
grain({seed:777,op:.35,mode:'multiply',alpha:22});

Promise.all([document.fonts.load('100px "Permanent Marker"'),document.fonts.load('700 60px Caveat'),document.fonts.load('400 30px Caveat')]).then(()=>{renderAt(0);window.__ready=true;});

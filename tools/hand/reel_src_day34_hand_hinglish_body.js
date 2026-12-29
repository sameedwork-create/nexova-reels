// ---- Day 34 (new): "Ad ka click kahan jaye?" HAND whiteboard, Hinglish. Blue = the ad / you, green = the fix, red = the pain.
// Word times come from the ElevenLabs take (WORDS = [[word,start,end],...], LINES = rows). Index map: R0 0-7, R1 8-13, R2 14-23, R3 24-27, R4 28-45, R5 46-53, R6 54-61, R7 62-73, R8 74-84.
const WORDS=__WORDS__;
const ws=i=>WORDS[i][1], we=i=>WORDS[i][2];
const TOTAL=__TOTAL__;
const T_PAN=[__PANS__];   // pan start times (gaps between rows)
const T_CARD=__CARD__;    // black end card rises
function bub(svg,x,y,w,h,color,t0,dur,seed){return stroke(svg,wobble(rectPts(x,y,w,h,4),2.4,seed||Math.round(x+y)),{color,w:9,t0,dur,ease:'inout'});}
function squig(svg,x,y,w,color,t0,dur,amp){const pts=[];const n=11;const a=amp||14;for(let i=0;i<=n;i++){pts.push([x+w*i/n,y+(i%2?a:-a)]);}
  return stroke(svg,wobble(pts,2.2,5),{color,w:8,t0,dur,ease:'lin',op:.9});}
function tick(svg,x,y,color,t0){stroke(svg,wobble([[x,y],[x+26,y+34],[x+80,y-40]],2,Math.round(x+y)),{color,w:14,t0,dur:.22,ease:'out'});}
function cursor(svg,x,y,color,t0,dur){const p=[[x,y],[x,y+86],[x+22,y+66],[x+40,y+106],[x+60,y+98],[x+42,y+58],[x+72,y+56],[x,y]];
  return stroke(svg,wobble(p,1.2,Math.round(x+y)),{color,w:7,fill:color,t0,dur,ease:'out'});}
function burst(svg,x,y,color,t0,dx){const m=dx||1;const ps=[[46,-20,86,-44],[18,-58,30,-100],[-22,-56,-48,-92]].map(([a,b,c,d],i)=>stroke(svg,line(x+a*m,y+b,x+c*m,y+d,2,1.5,50+i),{color,w:9,t0:t0+i*.05,dur:.16,ease:'out'}));
  CBS.push(t=>{if(t>t0+.6)ps.forEach(p=>p.style.visibility='hidden');});}

// ---------- panel 0: hook. Frame 0 = headline + the empty ad card + the cursor already on the board ----------
const P0=panel(0);
ink(P0.p,'AD KA CLICK',{top:300,size:108,color:K,t0:-1,dur:.001,left:122});
ink(P0.p,'KAHAN JAYE?',{top:432,size:108,color:R,t0:-1,dur:.001,left:122});
stroke(P0.svg,line(122,566,780,558,8,3,11),{color:R,w:12,t0:-1,dur:.001});
// the ad card (blue)
stroke(P0.svg,wobble(rectPts(140,690,720,330,4),3,21),{color:B,w:10,t0:-1,dur:.001});
ink(P0.p,'AD',{top:704,size:50,font:'Caveat',weight:'700',color:GREY,t0:-1,dur:.001,left:170,w:120});
cursor(P0.svg,650,930,K,-1,.001);
burst(P0.svg,662,936,R,ws(4),1);      // "click"
// what the ad promises: written when the voice says it
ink(P0.p,'Free consultation',{top:790,size:92,font:'Caveat',weight:'700',color:B,t0:ws(8),dur:we(13)-ws(8)-.55,left:172,w:660});
// a big red question mark for "kahan jata hai?"
ink(P0.p,'?',{top:1040,size:210,color:R,t0:ws(5),dur:.5,left:468,w:200});

// ---------- panel 1: the homepage (a busy sketch) ----------
const P1=panel(1);
stroke(P1.svg,wobble(rectPts(130,468,820,640,4),3,31),{color:K,w:10,t0:ws(14),dur:ws(19)-ws(14)});     // window
stroke(P1.svg,line(130,536,950,532,6,2,32),{color:K,w:7,t0:ws(17),dur:.4});
[0,1,2].forEach(i=>stroke(P1.svg,wobble(circ(172+i*44,502,12,12,10),1.2,33+i),{color:i==0?R:K,w:7,t0:ws(17)+.1+i*.06,dur:.18}));
ink(P1.p,'HOMEPAGE',{top:296,size:104,color:R,t0:ws(19),dur:we(19)-ws(19)+.3,left:122});
// menu bar: six small boxes
for(let i=0;i<6;i++)bub(P1.svg,160+i*130,566,108,52,K,ws(20)+i*.08,.2,40+i);
// links: blue underlines under the box row and in two columns
squig(P1.svg,160,660,780,B,ws(21),we(21)-ws(21)+.1,9);
squig(P1.svg,160,716,500,B,ws(21)+.2,.4,9);
// "sab kuch": boxes and scribbles, a lot of them
const clutter=[[160,770,230,120],[420,770,230,120],[680,770,250,120],[160,930,230,110],[420,930,230,110]];
clutter.forEach(([x,y,w,h],i)=>{bub(P1.svg,x,y,w,h,i%2?GREY:K,ws(22)+i*.07,.2,60+i);squig(P1.svg,x+20,y+h/2,w-40,i%2?GREY:B,ws(22)+.12+i*.07,.18,10);});
// the tiny offer, buried in the bottom right
ink(P1.p,'free consultation',{top:1004,size:28,font:'Caveat',weight:'400',color:GREY,t0:ws(22),dur:.5,left:682,w:260});
ink(P1.p,'Illustrative sketch',{top:1060,size:30,font:'Caveat',weight:'400',color:GREY,t0:ws(23),dur:.5,left:164,w:360});
// row 3: the hunt. magnifier circles the tiny offer; red OFFER KAHAN?
stroke(P1.svg,wobble(circ(790,1016,118,52,22),2,71),{color:R,w:11,t0:ws(24)+.1,dur:.55});
ink(P1.p,'OFFER KAHAN?',{top:1136,size:92,color:R,t0:ws(24),dur:we(27)-ws(24)-.2,left:122});

// ---------- panel 2: what Google says ----------
const P2=panel(2);
ink(P2.p,'GOOGLE ADS HELP',{top:300,size:78,color:B,t0:ws(28),dur:we(30)-ws(28)+.1,left:122});
stroke(P2.svg,line(124,404,736,398,6,3,63),{color:B,w:11,t0:ws(31),dur:.4});
ink(P2.p,'LANDING PAGE',{top:470,size:94,color:K,t0:ws(33),dur:we(34)-ws(33)+.1,left:122});
ink(P2.p,'AD + KEYWORDS',{top:590,size:88,color:K,t0:ws(40)-.05,dur:we(42)-ws(40)+.1,left:122});
ink(P2.p,'SE MATCH',{top:706,size:112,color:G,t0:ws(43),dur:we(45)-ws(43)+.1,left:122});
stroke(P2.svg,line(124,834,640,828,6,3,64),{color:G,w:12,t0:we(45)-.05,dur:.4});
// two mini cards with an equals sign
bub(P2.svg,140,890,300,150,B,ws(40),.35,65);ink(P2.p,'AD',{top:896,size:40,font:'Caveat',weight:'700',color:GREY,t0:ws(40),dur:.2,left:160,w:120});
ink(P2.p,'Free consultation',{top:962,size:44,font:'Caveat',weight:'700',color:B,t0:ws(40)+.2,dur:.45,left:156,w:270});
stroke(P2.svg,line(476,948,576,946,2,1.5,66),{color:G,w:13,t0:ws(43),dur:.2});
stroke(P2.svg,line(476,996,576,994,2,1.5,67),{color:G,w:13,t0:ws(43)+.1,dur:.2});
bub(P2.svg,610,890,300,150,G,ws(43)+.1,.35,68);ink(P2.p,'PAGE',{top:896,size:40,font:'Caveat',weight:'700',color:GREY,t0:ws(43)+.3,dur:.2,left:630,w:120});
ink(P2.p,'Free consultation',{top:962,size:44,font:'Caveat',weight:'700',color:G,t0:ws(43)+.4,dur:.45,left:626,w:270});
// source: wording matches the Google Ads Help page
ink(P2.p,'Source: Google Ads Help,',{top:1076,size:34,font:'Caveat',weight:'400',color:GREY,t0:ws(31),dur:.9,left:126,w:760});
ink(P2.p,'"Optimise your ads and landing pages".',{top:1116,size:34,font:'Caveat',weight:'400',color:GREY,t0:ws(33),dur:1.2,left:126,w:760});
ink(P2.p,'"Choose a landing page that closely',{top:1156,size:34,font:'Caveat',weight:'400',color:GREY,t0:ws(36),dur:1.4,left:126,w:760});
ink(P2.p,'matches your ad and keywords."',{top:1196,size:34,font:'Caveat',weight:'400',color:GREY,t0:ws(39),dur:1.2,left:126,w:760});

// ---------- panel 3: our advice ----------
const P3=panel(3);
ink(P3.p,'Hamara advice. Google ka rule nahi.',{top:306,size:46,font:'Caveat',weight:'700',color:GREY,t0:ws(46),dur:we(47)-ws(46)+.3,left:126,w:790});
[['EK AD',480,48,'#1b1b1b'],['EK PAGE',690,50,'#1b1b1b'],['EK KAAM',900,52,'#1b1b1b']].forEach(([txt,top,wi,col],i)=>{
  const a=ws(wi);ink(P3.p,txt,{top,size:132,color:i==2?R:K,t0:a-.05,dur:i==0?.8:(i==1?.78:.6),left:122});});
tick(P3.svg,810,560,G,we(49)+.0);
tick(P3.svg,810,770,G,we(51)+.0);
tick(P3.svg,810,980,G,we(53)-.05);
stroke(P3.svg,line(124,1070,760,1064,8,3,66),{color:R,w:12,t0:we(53)-.1,dur:.4});

// ---------- panel 4: the example. Free consultation -> a page that is just the form ----------
const P4=panel(4);
ink(P4.p,'FREE CONSULTATION',{top:300,size:68,color:B,t0:ws(54),dur:we(55)-ws(54)+.1,left:122});
stroke(P4.svg,line(540,402,540,520,3,2,81),{color:G,w:12,t0:ws(56),dur:.3,ease:'out'});
stroke(P4.svg,wobble([[500,490],[540,534],[580,490]],1.5,82),{color:G,w:12,t0:ws(56)+.25,dur:.2,ease:'out'});
stroke(P4.svg,wobble(rectPts(250,560,580,520,4),3,83),{color:G,w:11,t0:ws(57),dur:.6});
[[660,'Name'],[790,'Phone'],[920,'Message']].forEach(([y,lab],i)=>{
  const a=ws(60)+i*.12;stroke(P4.svg,wobble(rectPts(290,y-50,500,66,4),2,84+i),{color:K,w:6,t0:a,dur:.2,op:.8});
  ink(P4.p,lab,{top:y-48,size:40,font:'Caveat',weight:'400',color:GREY,t0:a+.1,dur:.2,left:312,w:300});});
stroke(P4.svg,wobble(rectPts(380,1000,320,56,4),2,89),{color:G,w:9,fill:G,t0:ws(61),dur:.3});
ink(P4.p,'SEEDHA FORM',{top:1118,size:84,color:G,t0:ws(58),dur:we(59)-ws(58)+.3,left:122});
ink(P4.p,'Illustrative sketch',{top:1214,size:30,font:'Caveat',weight:'400',color:GREY,t0:ws(60),dur:.5,left:126,w:360});

// ---------- panel 5: today's check ----------
const P5=panel(5);
ink(P5.p,'AAJ KA CHECK',{top:300,size:100,color:R,t0:ws(62),dur:we(64)-ws(62)+.1,left:122});
stroke(P5.svg,wobble(rectPts(330,470,420,640,4),3,91),{color:K,w:11,t0:ws(64),dur:.5});
stroke(P5.svg,line(500,500,580,500,2,1.5,92),{color:K,w:8,t0:ws(64)+.3,dur:.2});
bub(P5.svg,360,560,360,170,B,ws(65),.35,93);
ink(P5.p,'AD',{top:566,size:38,font:'Caveat',weight:'700',color:GREY,t0:ws(65),dur:.2,left:378,w:100});
ink(P5.p,'Free consultation',{top:640,size:44,font:'Caveat',weight:'700',color:B,t0:ws(65)+.1,dur:.4,left:376,w:330});
cursor(P5.svg,590,742,K,ws(67),.3);burst(P5.svg,596,746,R,ws(67)+.15,1);
ink(P5.p,'OFFER?',{top:900,size:92,color:G,t0:ws(69),dur:we(69)-ws(69)+.4,left:384,w:340});
stroke(P5.svg,wobble(rectPts(140,1160,70,70,3),1.6,95),{color:K,w:8,t0:ws(70),dur:.3});
ink(P5.p,'Offer foran dikhta hai?',{top:1160,size:58,font:'Caveat',weight:'700',color:K,t0:ws(70),dur:we(73)-ws(70)-.15,left:236,w:640});
tick(P5.svg,152,1196,G,we(73)-.2);

// ---------- camera: slow push per panel, pans in the gaps between rows ----------
const SEG=[[0,T_PAN[0]],[T_PAN[0]+.45,T_PAN[1]],[T_PAN[1]+.45,T_PAN[2]],[T_PAN[2]+.45,T_PAN[3]],[T_PAN[3]+.45,T_PAN[4]],[T_PAN[4]+.45,T_CARD]];
SEG.forEach(([a,b],i)=>{to(zoom,a,b-a,{s:1.04},'lin');if(i<5)to(zoom,b,.45,{s:1},'inout');});
T_PAN.forEach((t,i)=>cam(world,t,.45,{x:1080*(i+1)}));

// ---------- end card: black paper taped over the board ----------
const sheet=mk(S,'abs',{left:'0px',top:'0px',width:'1080px',height:'1920px',background:'#0e0e10',boxShadow:'0 -18px 40px rgba(0,0,0,.35)'});
init(sheet,{y:1990});to(sheet,T_CARD,.45,{y:0},'out');
function tape(x,y,rot,t){const n=mk(S,'abs',{left:x+'px',top:y+'px',width:'190px',height:'56px',background:'rgba(236,230,205,.82)'});init(n,{r:rot});cut(n,t,null);return n;}
tape(-40,-6,-38,T_CARD+.3);tape(930,-8,40,T_CARD+.35);tape(-44,1870,40,T_CARD+.4);tape(934,1866,-36,T_CARD+.45);
const lg=document.createElement('img');lg.src='logo.png';lg.style.cssText='position:absolute;left:112px;top:270px;width:380px;height:auto;opacity:0;transform-origin:0 0';sheet.appendChild(lg);
CBS.push(t=>{lg.style.opacity=t>=T_CARD+.3?1:0;const k=Math.max(0,Math.min(1,(t-T_CARD-.3)/(TOTAL-T_CARD-.3)));lg.style.transform='scale('+(1+0.12*k)+')';});
function mark(txt,top,t0,dur,color,size,left,font){const n=mk(sheet,'abs',{left:(left??120)+'px',top:top+'px',width:'900px',fontFamily:font||'Permanent Marker',fontSize:size+'px',lineHeight:'1.0',color:color||'#f4f1ea',whiteSpace:'nowrap'},txt);write(n,t0,dur);return n;}
mark('SEND THIS TO',640,ws(74)+.1,.6,'#f4f1ea',80);
mark('WHOEVER',746,ws(77)-.05,.55,'#ffd400',130);
mark('RUNS ADS.',896,ws(82)-.1,.7,'#ffd400',130);
mark('nexovamedia1@gmail.com  ·  +92 322 2614169',1100,we(84)-.4,1.0,'#f4f1ea',44,120,'Caveat');
mark('Source: Google Ads Help,',1160,we(84)-.1,.8,'#9aa0ad',32,120,'Caveat');
mark('"Optimise your ads and landing pages".',1198,we(84)+.2,1.0,'#9aa0ad',32,120,'Caveat');
grain({seed:777,op:.35,mode:'multiply',alpha:22});

Promise.all([document.fonts.load('100px "Permanent Marker"'),document.fonts.load('700 60px Caveat'),document.fonts.load('400 30px Caveat')]).then(()=>{renderAt(0);window.__ready=true;});

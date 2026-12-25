// Day 30 (Fri Dec 25 2026) PAPER, Hinglish holiday reel: "Aaj chhutti hai. Leads ki nahi."
// Built from the Day 22 PAPER file (same look and helpers): newsprint #e9e3d2, ink #141414, one red #c0281f, Playfair Display 900, Special Elite, Courier Prime.
// Fictional masthead only. On-screen text is Roman Urdu / English; the voice (ElevenLabs "Hina", take 2) is Urdu with English words.
// Fact (WhatsApp Help Center, "How to use away messages"; WhatsApp Business "Automation 101"): the WhatsApp Business app has away messages that let
// customers know you got their message and when they can expect to hear back; send them all the time, on a custom schedule, or outside business hours.
// Word times (assembled take, vo_words.json): aaj .00 chhutti .48 hai .88-1.15 | lekin 1.75 leads 2.55 nahin 3.07-3.45 | shop 3.95 band 4.35 hai 4.67 magar 5.23 messages 5.71 aa 6.27 rahe 6.39 hain 6.67-6.86
// | WhatsApp 7.36 Business 7.84 mein 8.32 away 8.64 message 8.96-9.28 on 9.36 kar 9.52 dein 9.76-9.95 | Customer 10.40 ko 10.96 khud 11.20 bakhud 11.44 reply 11.92 mil 12.16 jata 12.36 hai 12.68-12.93
// | jo 13.48 aaj 13.72 chhutti 13.88 par 14.28 hai 14.48 usay 14.92 yeh 15.24 bhej 15.40 dein 15.72-16.20
const SPEC={
  masthead:'THE NEXOVA TIMES',dateline:'FRI 25 DEC 2026  |  HOLIDAY EDITION',
  total:17.4,
  p1:{kicker:'HOLIDAY DESK',head:[{s:'AAJ CHHUTTI HAI.',t:-1,max:200},{s:'LEADS KI NAHI.',t:1.30,c:'red',max:200}],
      ul1:2.0,ul2:2.55,stampT:3.72,stamp:'SHOP BAND',inboxT:4.0,inboxLabel:'INBOX  |  25 DEC',
      slips:[{s:'Price kya hai?',t:5.0},{s:'Delivery hoti hai?',t:5.55},{s:'Aaj open ho?',t:6.1,c:'red'}],tag:'Illustrative messages',off:7.12},
  p2:{head:'THE FIX',word:'AWAY MESSAGE',wordT:7.62,wordLabel:'WhatsApp Business: Tools > Away message',labelT:8.0,
      lines:[{s:'Shukriya! Hum aaj',t:8.55,d:.6},{s:'chhutti par hain.',t:9.15,d:.6},{s:'Kal subah jawab denge.',t:9.75,d:.5}],
      stamp:'AUTO REPLY',stampT:10.04,hlT:10.5,sampleT:8.7,sample:'Sample wording. Ours.',
      take:[{s:'Message mil gaya.',t:10.7,d:.5},{s:'Jawab kab aayega, pata hai.',t:11.25,d:.85}],srcT:8.9,off:13.0},
  p3:{lines:['JO AAJ','CHHUTTI PAR HAI,','USAY YEH BHEJEIN.'],t:[13.45,13.9,14.8],ulT:15.45,contact:'nexovamedia1@gmail.com  |  +92 322 2614169',contactT:15.5}
};

const INK='#141414',RED='#c0281f',NEWS='#e9e3d2',GREY='#6d6a60',SLIP='#f4efdf',COL=768,LEFT=156;
const jolt=mk(S,'abs',{left:'0px',top:'0px',width:'1080px',height:'1920px',background:NEWS});
const mkPage=bg=>mk(jolt,'abs',{left:'0px',top:'0px',width:'1080px',height:'1920px',background:bg});
const cvs=document.createElement('canvas').getContext('2d');
function fitSize(txt,font,wt,maxW,maxS){cvs.font=wt+' 100px "'+font+'"';return Math.min(maxS,Math.floor(100*maxW/cvs.measureText(txt).width));}
function txt(par,s,o){return mk(par,'abs',Object.assign({left:LEFT+'px',width:COL+'px',whiteSpace:'nowrap',lineHeight:'1',textAlign:o.align||'left',color:o.color||INK,fontFamily:o.font||'Playfair Display',fontWeight:o.wt||'900',fontSize:o.size+'px',top:o.top+'px'},o.css||{}),s);}
const BUMPS=[];
function bump(t,a=7){BUMPS.push([t,a]);}
function flushBumps(){BUMPS.sort((p,q)=>p[0]-q[0]);BUMPS.forEach(([t,a])=>{to(jolt,t,.04,{x:a,y:a*.7},'lin');to(jolt,t+.04,.16,{x:0,y:0},'out');});}
function rel(el){const a=el.getBoundingClientRect();return {x:a.left,y:a.top,w:a.width,h:a.height};}

function build(){
  const p3=mkPage('#101010'),p2=mkPage(NEWS),p1=mkPage(NEWS);   // p1 is on top
  const col={red:RED};
  // ---------- page 1: front page
  let c=SPEC.p1;
  const ms=fitSize(SPEC.masthead,'Playfair Display','900',COL,70);
  txt(p1,SPEC.masthead,{size:ms,top:300,align:'center'});
  mk(p1,'abs',{left:LEFT+'px',top:(300+ms+14)+'px',width:COL+'px',height:'5px',background:INK});
  mk(p1,'abs',{left:LEFT+'px',top:(300+ms+24)+'px',width:COL+'px',height:'2px',background:INK});
  const dl=txt(p1,SPEC.dateline,{size:26,top:300+ms+38,align:'center',font:'Courier Prime',wt:'700'});write(dl,0,1.0,'lin');
  const kk=mk(p1,'abs',{left:LEFT+'px',top:(300+ms+96)+'px',padding:'8px 20px',background:RED,color:NEWS,fontFamily:'Montserrat',fontWeight:'900',fontSize:'34px',lineHeight:'1',letterSpacing:'3px',whiteSpace:'nowrap'},'');init(kk,{r:-3});
  typeText(kk,c.kicker,0.05,16);
  let y=300+ms+170;const headEls=[];
  c.head.forEach(h=>{const sz=fitSize(h.s,'Playfair Display','900',COL,h.max||190);const n=txt(p1,h.s,{size:sz,top:y,color:col[h.c]||INK});
    if(h.t>=0){init(n,{o:0,s:1.4});to(n,h.t,.1,{o:1,s:1},'expo');bump(h.t+.02,9);}headEls.push([n,y,sz]);y+=Math.round(sz*.98);});
  // red double underline under "LEADS KI NAHI."
  const h2=headEls[1],h2r=rel(h2[0]);
  const lyr1=svgLayer(p1);
  const uy=h2[1]+h2[2]+6;
  stroke(lyr1.svg,line(LEFT+4,uy,LEFT+h2r.w-4,uy,7,1.6,21),{color:RED,w:8,t0:c.ul1,dur:.55,ease:'out'});
  stroke(lyr1.svg,line(LEFT+30,uy+16,LEFT+h2r.w-30,uy+16,7,1.6,22),{color:RED,w:6,t0:c.ul2,dur:.5,ease:'out'});
  // inbox: label, SHOP BAND stamp, three DM slips
  const iy=uy+54;
  const il=txt(p1,'',{size:26,top:iy,font:'Courier Prime',wt:'700',color:GREY,css:{letterSpacing:'5px'}});typeText(il,c.inboxLabel,c.inboxT,17);
  const stp=mk(p1,'abs',{left:(LEFT+COL-262)+'px',top:(iy-14)+'px',padding:'8px 18px',border:'7px solid '+RED,color:RED,fontFamily:'Montserrat',fontWeight:'900',fontSize:'36px',lineHeight:'1',letterSpacing:'2px',whiteSpace:'nowrap'},c.stamp);
  init(stp,{o:0,s:1.8,r:-6});to(stp,c.stampT,.1,{o:1,s:1},'expo');bump(c.stampT+.02,8);
  const sy0=iy+50,sh=84,sg=16;
  c.slips.forEach((s,i)=>{const yy=sy0+i*(sh+sg),red=s.c==='red';
    const sl=mk(p1,'abs',{left:LEFT+'px',top:yy+'px',width:(COL-8)+'px',height:sh+'px',border:'4px solid '+(red?RED:INK),background:SLIP});
    mk(sl,'abs',{left:'18px',top:'28px',width:'22px',height:'22px',borderRadius:'11px',background:red?RED:INK});
    const tx=mk(sl,'abs',{left:'62px',top:'20px',fontFamily:'Special Elite',fontSize:'40px',lineHeight:'1',color:red?RED:INK,whiteSpace:'nowrap'},'');
    typeText(tx,s.s,s.t+.06,32);
    init(sl,{o:0,x:-60});to(sl,s.t,.18,{o:1,x:0},'expo');});
  const tgY=sy0+3*(sh+sg)+6;
  const tg=txt(p1,c.tag,{size:22,top:tgY,font:'Courier Prime',wt:'400',color:GREY});between(tg,c.slips[2].t+.2,null);
  to(p1,c.off,.45,{x:-1500,y:-260,r:-14},'in');

  // ---------- page 2: the fix (away message)
  c=SPEC.p2;
  txt(p2,c.head,{size:26,top:300,font:'Courier Prime',wt:'700',color:GREY,css:{letterSpacing:'6px'}});
  mk(p2,'abs',{left:LEFT+'px',top:'338px',width:COL+'px',height:'4px',background:INK});
  const ws=fitSize(c.word,'Playfair Display','900',COL,260);
  const wd=txt(p2,c.word,{size:ws,top:372,color:RED});init(wd,{o:0,s:1.4});to(wd,c.wordT,.1,{o:1,s:1},'expo');bump(c.wordT+.02,9);
  const wl=txt(p2,'',{size:32,top:372+ws+22,font:'Special Elite',wt:'400'});typeText(wl,c.wordLabel,c.labelT,40);
  const qy=372+ws+100,qh=250;
  const q=mk(p2,'abs',{left:LEFT+'px',top:qy+'px',width:(COL-64-8)+'px',height:qh+'px',padding:'30px 32px',border:'4px solid '+INK,background:SLIP});
  appear(q,c.lines[0].t-.2,{dy:30,d:.4});
  const lineEls=[];
  c.lines.forEach((l,i)=>{const n=mk(q,'abs',{left:'32px',top:(30+i*66)+'px',whiteSpace:'nowrap',fontFamily:'Special Elite',fontSize:'46px',lineHeight:'1.1',color:INK},l.s);
    write(n,l.t,l.d,'lin');lineEls.push(n);});
  const ks=lineEls[2];
  const lyr2=svgLayer(p2);
  const stp2=mk(p2,'abs',{left:(LEFT+30)+'px',top:(qy+qh+34)+'px',padding:'12px 26px',border:'9px solid '+RED,color:RED,fontFamily:'Montserrat',fontWeight:'900',fontSize:'56px',lineHeight:'1',letterSpacing:'2px',whiteSpace:'nowrap'},c.stamp);
  init(stp2,{o:0,s:1.8,r:-7});to(stp2,c.stampT,.1,{o:1,s:1},'expo');bump(c.stampT+.02,10);
  const ksr=rel(ks);
  stroke(lyr2.svg,line(ksr.x+2,ksr.y+ksr.h-2,ksr.x+ksr.w*0.43,ksr.y+ksr.h-2,6,1.6,31),{color:RED,w:8,t0:c.hlT,dur:.5,ease:'out'});   // under "Kal subah"
  const sm=txt(p2,'',{size:22,top:(qy-32),font:'Courier Prime',wt:'400',color:GREY,align:'right',css:{width:(COL-8)+'px'}});typeText(sm,c.sample,c.sampleT,26);
  const ty=qy+qh+34+56+84;
  c.take.forEach((r,i)=>{const n=txt(p2,r.s,{size:i===0?50:44,top:ty+i*70,font:'Special Elite',wt:'400'});write(n,r.t,r.d,'lin');});
  const s2a=txt(p2,'Source: WhatsApp Help Center,',{size:22,top:1196,font:'Courier Prime',wt:'400',color:GREY});between(s2a,c.srcT,null);
  const s2b=txt(p2,'\u201CHow to use away messages\u201D',{size:22,top:1222,font:'Courier Prime',wt:'400',color:GREY});between(s2b,c.srcT,null);
  to(p2,c.off,.45,{x:-1500,y:-260,r:-14},'in');

  // ---------- page 3: end card (black)
  c=SPEC.p3;
  const lg=mk(p3,'abs',{left:'350px',top:'320px',width:'380px',height:'auto'});
  const li=document.createElement('img');li.src='logo.png';li.style.cssText='display:block;width:380px;height:auto';lg.appendChild(li);
  to(lg,c.t[0]-.2,SPEC.total-c.t[0]+.2,{s:1.09},'lin');
  let y3=640;
  c.lines.forEach((s,i)=>{const sz=fitSize(s,'Playfair Display','900',COL,120);const n=txt(p3,s,{size:sz,top:y3,color:i===2?'#f2c230':NEWS});
    init(n,{o:0,s:1.3});to(n,c.t[i],.1,{o:1,s:1},'expo');bump(c.t[i]+.02,6);y3+=Math.round(sz*1.02);});
  const ul3=mk(p3,'abs',{left:LEFT+'px',top:(y3+10)+'px',width:COL+'px',height:'8px',background:'#f2c230'});wipe(ul3,c.ulT,.55,'right');
  const ct=txt(p3,c.contact,{size:28,top:1160,font:'Courier Prime',wt:'700',color:NEWS,align:'center'});write(ct,c.contactT,0.95,'lin');

  to(jolt,0,SPEC.total,{s:1.045},'lin');   // slow push so no page ever sits static
  flushBumps();
}
Promise.all([document.fonts.load('900 100px "Playfair Display"'),document.fonts.load('700 40px "Playfair Display"'),document.fonts.load('400 34px "Special Elite"'),document.fonts.load('700 28px "Courier Prime"'),document.fonts.load('400 28px "Courier Prime"'),document.fonts.load('900 34px "Montserrat"')]).then(()=>{
  const li=new Image();li.src='logo.png';return li.decode().catch(()=>{});}).then(()=>{
  build();grain({seed:909,op:.38,mode:'multiply',alpha:20});renderAt(0);window.__ready=true;});

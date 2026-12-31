// STYLE: COLLAGE (type-only paper-scrap "ransom note", stop-motion). Copy to <reel dir>/reel.js, edit SPEC only, keep the look.
// Best for: opinions, myths, rules, "stop doing X", any statement that should feel hand-made and a little rude. Words are the whole picture.
// Medium: a flat colour board per screen, every WORD is its own cut scrap (own typeface, torn edge, hard drop shadow, some with tape), slightly rotated.
// Motion: stop-motion. Scraps are SLAPPED down (1.15x for two frames, then 1), then chatter between two rotations at 8 fps. Screens change by hard SMASH CUT, board colour changes with the cut.
// No fades, no easing, no glow. The jitter is step-printed so it reads as paper, not as software.
// HOOK RULE: the first line of screen 1 has t:-1 so frame 0 already shows it. Max 3 lines per screen, 1 to 3 words per line.
// Fonts keys: serif (Playfair 900), type (Special Elite), mark (Permanent Marker), mono (Courier Prime 700), salt (Rock Salt), hand (Caveat 700), sans (Montserrat 900). Mix 3 to 4 per screen, never one per word in order.
// Each word: [text, fontKey, scrapColour, inkColour]. A line: {t, w:[...words], max:size cap}. Word i of a line lands at t + i*0.2.
// Needs logo.png in the reel dir. DEMO CONTENT is the Lebesgue Black Friday 2025 fact: replace with the day's verified fact and source.
const C={cream:'#f1ead8',yel:'#f2c230',red:'#d8382a',blk:'#141414',wht:'#ffffff',pink:'#f4a6bf',blue:'#2347ff'};
const SPEC={
  screens:[
    {bg:'#0f4f4a',t1:3.05,lines:[
      {t:-1, w:[['PAYMENT','sans',C.cream,C.blk],['FAIL','mark',C.yel,C.blk]],max:170},
      {t:1.5, w:[['ADS','type',C.red,C.cream],['RUK','sans',C.cream,C.blk]],max:170},
      {t:2.2, w:[['JAATE','serif',C.yel,C.blk],['HAIN','salt',C.pink,C.blk]],max:170},
      {t:0.6, w:[['META HELP: FAILED PAYMENT ISSUE','mono','#2a2a33','#d9d9e0']],max:34}]},
    {bg:'#3a1a3f',t1:7.25,lines:[
      {t:3.15, w:[['AAJ','serif',C.cream,C.blk],['31','sans',C.yel,C.blk]],max:200},
      {t:4.2, w:[['DECEMBER','mark',C.pink,C.blk]],max:200},
      {t:5.4, w:[['AD ACCOUNT','type',C.yel,C.blk]],max:170},
      {t:6.35, w:[['3','sans',C.red,C.cream],['CHECK','serif',C.cream,C.blk]],max:200}]},
    {bg:'#1d2b5c',t1:12.8,lines:[
      {t:7.35, w:[['1.','serif',C.yel,C.blk],['CARD','sans',C.cream,C.blk]],max:170},
      {t:9.05, w:[['EXPIRY','mark',C.pink,C.blk],['DATE','type',C.cream,C.blk]],max:150},
      {t:10.7, w:[['BACKUP','serif',C.yel,C.blk]],max:140},
      {t:11.1, w:[['PAYMENT','sans',C.cream,C.blk],['METHOD','hand',C.red,C.cream]],max:130},
      {t:8.4, w:[['META HELP: FAILED PAYMENT ISSUE','mono','#2a2a33','#d9d9e0']],max:34}]},
    {bg:'#4a1f12',t1:18.6,lines:[
      {t:12.9, w:[['2.','serif',C.cream,C.blk],['LOG','sans',C.yel,C.blk]],max:170},
      {t:14.4, w:[['ADMIN','sans',C.cream,C.blk],['KAUN?','mark',C.pink,C.blk]],max:140},
      {t:15.9, w:[['ADMIN','type',C.yel,C.blk],['PAYMENT','sans',C.cream,C.blk]],max:130},
      {t:16.9, w:[['METHOD','serif',C.cream,C.blk],['EDIT','salt',C.red,C.cream]],max:130},
      {t:13.6, w:[['META HELP: ADD PEOPLE TO AD ACCOUNT','mono','#2a2a33','#d9d9e0']],max:34}]},
    {bg:'#14141a',t1:22.0,lines:[
      {t:18.7, w:[['SAATH','sans',C.yel,C.blk],['NAHIN','type',C.cream,C.blk]],max:190},
      {t:20.3, w:[['ACCESS','serif',C.cream,C.blk]],max:190},
      {t:20.8, w:[['HATA','mark',C.pink,C.blk],['DEIN','sans',C.red,C.cream]],max:190},
      {t:19.3, w:[['HAMARA ADVICE, META KA RULE NAHIN','mono','#2a2a33','#d9d9e0']],max:32},
      {t:19.7, w:[['META HELP: AD ACCOUNT PERMISSIONS','mono','#2a2a33','#d9d9e0']],max:32}]},
    {bg:'#1f4a2a',t1:26.65,lines:[
      {t:22.1, w:[['3.','serif',C.yel,C.blk],['TOGGLE','sans',C.cream,C.blk]],max:170},
      {t:23.7, w:[['NEELA','sans',C.blue,C.wht],['ON','mark',C.yel,C.blk]],max:170},
      {t:25.2, w:[['GREY','serif','#a9a9a9',C.blk],['OFF','sans',C.cream,C.blk]],max:170},
      {t:22.9, w:[['META HELP: TURN AN AD ON OR OFF','mono','#2a2a33','#d9d9e0']],max:34}]},
    {bg:'#3a1a3f',t1:29.5,lines:[
      {t:26.75, w:[['JO','hand',C.yel,C.blk],['BAND','sans',C.cream,C.blk]],max:190},
      {t:27.6, w:[['HONA','type',C.pink,C.blk],['CHAHIYE','serif',C.cream,C.blk]],max:170},
      {t:28.4, w:[['NEELA','sans',C.blue,C.wht],['HAI?','mark',C.yel,C.blk]],max:190}]}
  ],
  end:{bg:'#0f4f4a',t:29.5,lines:[{t:29.6, w:[['CARD','sans',C.cream,C.blk],['LOG','type',C.yel,C.blk],['TOGGLE','mark',C.pink,C.blk]],max:110},{t:31.95, w:[['SAVE','sans',C.yel,C.blk],['KAR LEIN','serif',C.cream,C.blk]],max:150},{t:33.0, w:[['AAJ HI','mark',C.pink,C.blk],['DEKHEIN','sans',C.cream,C.blk]],max:130}],contact:'nexovamedia1@gmail.com | +92 322 2614169',contactT:34.3},
  total:36.9
};
const FONT={serif:['Playfair Display','900'],type:['Special Elite','400'],mark:['Permanent Marker','400'],mono:['Courier Prime','700'],salt:['Rock Salt','400'],hand:['Caveat','700'],sans:['Montserrat','900']};
const COL=768,GAP=16,cvs=document.createElement('canvas').getContext('2d');
const R=rng(2026);
const board=mk(S,'abs',{left:'0px',top:'0px',width:'1080px',height:'1920px',background:SPEC.screens[0].bg});
function wid(txt,fk,size){const f=FONT[fk];cvs.font=f[1]+' '+size+'px "'+f[0]+'"';return cvs.measureText(txt).width;}
function tornPoly(w,h){const e=()=>R()*7;const p=[];for(let x=0;x<=w;x+=Math.max(14,w/8))p.push([x,e()]);for(let y=0;y<=h;y+=Math.max(14,h/3))p.push([w-e(),y]);for(let x=w;x>=0;x-=Math.max(14,w/8))p.push([x,h-e()]);for(let y=h;y>=0;y-=Math.max(14,h/3))p.push([e(),y]);return 'polygon('+p.map(q=>q[0].toFixed(1)+'px '+q[1].toFixed(1)+'px').join(',')+')';}
let sid=0;
function scrap(parent,txt,fk,bg,fg,size,x,y,t0,t1){
  const f=FONT[fk],w=Math.ceil(wid(txt,fk,size))+Math.round(size*.5),h=Math.round(size*1.34);
  const wr=mk(parent,'abs',{left:x+'px',top:y+'px',width:w+'px',height:h+'px',filter:'drop-shadow(5px 7px 0 rgba(0,0,0,.4))'});
  mk(wr,'abs',{left:'0px',top:'0px',width:w+'px',height:h+'px',background:bg,clipPath:tornPoly(w,h),color:fg,fontFamily:f[0],fontWeight:f[1],fontSize:size+'px',lineHeight:h+'px',textAlign:'center',whiteSpace:'nowrap'},txt);
  if(R()<.45&&size>60){const tp=mk(wr,'abs',{left:(w*(.2+R()*.5))+'px',top:'-13px',width:'92px',height:'28px',background:'rgba(240,228,170,.82)'});init(tp,{r:(R()-.5)*30});}
  const base=(R()-.5)*9,i=sid++;
  CBS.push(t=>{ // step-printed: 12 fps clock, rotation chatters every 1/8 s
    const k=Math.floor(t*12)/12, vis=k>=t0&&(t1==null||k<t1);
    wr.style.display=vis?'block':'none';
    const sc=(k-t0)<.17?1.15:1, r=base+(((Math.floor(k*8)+i)%2)?1.3:-1.3);
    wr.style.transform='rotate('+r.toFixed(2)+'deg) scale('+sc+')';});
  return {w,h};
}
function layoutScreen(parent,lines,t1,yc=768){
  const rows=lines.map(L=>{const cap=L.max||200;let s=cap;
    const total=sz=>L.w.reduce((a,[tx,fk])=>a+wid(tx,fk,sz)+Math.round(sz*.5),0)+GAP*(L.w.length-1);
    if(total(s)>COL)s=Math.floor(s*COL/total(s));
    return {L,s,tw:total(s),h:Math.round(s*1.34)};});
  const H=rows.reduce((a,r)=>a+r.h,0)+26*(rows.length-1);
  let y=Math.max(300,yc-H/2);
  rows.forEach(r=>{let x=540-r.tw/2;r.L.w.forEach(([tx,fk,bg,fg],j)=>{const o=scrap(parent,tx,fk,bg,fg,r.s,x,y+(j%2?8:0),r.L.t+j*.2,t1);x+=o.w+GAP;});y+=r.h+26;});
}
function build(){
  SPEC.screens.forEach(sc=>layoutScreen(S,sc.lines,sc.t1));
  // board colour changes on the smash cuts
  CBS.push(t=>{const k=Math.floor(t*12)/12;let bg=SPEC.screens[0].bg;SPEC.screens.forEach((sc,i)=>{if(k>=sc.t1-.0001){bg=(SPEC.screens[i+1]||{bg:SPEC.end.bg}).bg;}});board.style.background=bg;});
  const e=SPEC.end;
  layoutScreen(S,e.lines,null,600);
  // logo on a black scrap
  const lw=400,lh=230,lg=mk(S,'abs',{left:(540-lw/2)+'px',top:'965px',width:lw+'px',height:lh+'px',filter:'drop-shadow(6px 8px 0 rgba(0,0,0,.4))'});
  mk(lg,'abs',{left:'0px',top:'0px',width:lw+'px',height:lh+'px',background:'#0e0e10',clipPath:tornPoly(lw,lh)},'<img src="logo.png" style="position:absolute;left:60px;top:14px;width:280px">');
  CBS.push(t=>{const k=Math.floor(t*12)/12;lg.style.display=k>=e.contactT-.7?'block':'none';lg.style.transform='rotate('+(-2+(Math.floor(k*8)%2?1:-1))+'deg) scale('+((k-(e.contactT-.7))<.17?1.15:1)+')';});
  const ct=mk(S,'abs',{left:'140px',top:'1212px',width:'800px',fontFamily:'Courier Prime',fontWeight:'700',fontSize:'30px',color:C.cream,textAlign:'center',whiteSpace:'nowrap'});
  CBS.push(t=>{ct.textContent=t>=e.contactT?e.contact:'';});
}
Promise.all(Object.values(FONT).map(f=>document.fonts.load(f[1]+' 60px "'+f[0]+'"'))).then(()=>{build();grain({seed:313,op:.4,mode:'multiply',alpha:22});renderAt(0);window.__ready=true;});

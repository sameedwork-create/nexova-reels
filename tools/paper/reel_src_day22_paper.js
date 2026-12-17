// Day 22 (Thu Dec 17 2026) PAPER: "On Google Ads, a bigger bid isn't a guarantee." Built from styles/style-paper.js (same look, helpers and motion;
// page 2 and 3 carry words and boxes instead of bars because the fact has no data series).
// Medium: newsprint #e9e3d2, ink #141414, one red #c0281f, Playfair Display 900 headlines, Special Elite body, Courier Prime labels. Fictional masthead only.
// Fact (Google Ads Help, "How the Google Ads auction works"): the auction takes place every time someone searches on Google; your bid is the maximum
// amount you're willing to pay for a click on your ad; six factors decide when and if your ad shows.
const SPEC={
  masthead:'THE NEXOVA TIMES',dateline:'THU 17 DEC 2026  |  SEARCH DESK',
  total:33.0,
  p1:{kicker:'GOOGLE ADS EXPLAINED',head:[{s:'A BIGGER BID',t:-1},{s:'ISN\u2019T A',t:1.95,max:210},{s:'GUARANTEE',t:2.34,c:'red',max:210}],
      query:'winter jackets',barT:3.45,typeT:3.75,tag:'Illustrative search',slips:[{l:'AD',t:5.95},{l:'AD',t:6.40},{l:'YOUR AD',t:9.55,c:'red'}],auctionT:6.4,off:10.92},
  p2:{head:'THE BID',word:'BID',wordT:12.0,wordLabel:'YOU SET THIS NUMBER',labelT:12.4,
      quotePre:'Your bid: \u201Cthe ',quoteHl:'maximum amount',quotePost:' you\u2019re willing to pay for <span id="hl2" style="white-space:nowrap">a click</span> on your ad.\u201D',quoteT:12.7,hlT:13.08,clickT:14.8,ringT:15.95,
      stamp:'NOT A PROMISE',stampT:17.72,off:17.88},
  p3:{head:'THE AUCTION',stat:'1 OF 6',statT:19.16,statLabel:'FACTORS DECIDE IF YOUR AD SHOWS',labelT:18.4,
      boxes:[{l:'YOUR BID',t:19.5},{l:'AD + PAGE QUALITY',t:19.85},{l:'ASSETS + FORMATS',t:20.2},{l:'AD RANK THRESHOLDS',t:20.55},{l:'CONTEXT OF YOUR AD',t:20.9},{l:'AUCTION COMPETITION',t:21.25}],
      ringT:22.3,takeaway:'Your bid is not the whole auction.',takeT:22.9,srcT:21.7,off:23.62},
  p4:{head:'TODAY\u2019S CHECK',rows:[{s:'Open your campaign.',t:24.12,d:1.1,k:25.22},{s:'Find your bid.',t:25.7,d:1.0,k:26.72},{s:'Look up the other five.',t:26.66,d:1.2,k:27.85}],off:28.1},
  p5:{lines:['SAVE THIS','FOR YOUR NEXT','GOOGLE ADS MEETING.'],t:[28.7,29.22,29.8],ulT:30.15,contact:'nexovamedia1@gmail.com  |  +92 322 2614169',contactT:30.75}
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
function ringPath(r,padX,padY,seed){const cx=r.x+r.w/2,cy=r.y+r.h/2,rx=r.w/2+padX,ry=r.h/2+padY,pts=[];
  for(let i=0;i<=16;i++){const a=-Math.PI/2-.35+i/16*(Math.PI*2+.55);pts.push([cx+Math.cos(a)*rx,cy+Math.sin(a)*ry]);}
  return wobble(pts,2.4,seed,false);}
function rel(el){const a=el.getBoundingClientRect();return {x:a.left,y:a.top,w:a.width,h:a.height};}

function build(){
  const p5=mkPage('#101010'),p4=mkPage(NEWS),p3=mkPage(NEWS),p2=mkPage(NEWS),p1=mkPage(NEWS);   // p1 is on top
  const col={red:RED};
  // ---------- page 1: front page
  let c=SPEC.p1;
  const ms=fitSize(SPEC.masthead,'Playfair Display','900',COL,70);
  txt(p1,SPEC.masthead,{size:ms,top:300,align:'center'});
  mk(p1,'abs',{left:LEFT+'px',top:(300+ms+14)+'px',width:COL+'px',height:'5px',background:INK});
  mk(p1,'abs',{left:LEFT+'px',top:(300+ms+24)+'px',width:COL+'px',height:'2px',background:INK});
  txt(p1,SPEC.dateline,{size:26,top:300+ms+38,align:'center',font:'Courier Prime',wt:'700'});
  const kk=mk(p1,'abs',{left:LEFT+'px',top:(300+ms+96)+'px',padding:'8px 20px',background:RED,color:NEWS,fontFamily:'Montserrat',fontWeight:'900',fontSize:'34px',lineHeight:'1',letterSpacing:'3px'},c.kicker);init(kk,{r:-3});
  let y=300+ms+170;
  c.head.forEach(h=>{const sz=fitSize(h.s,'Playfair Display','900',COL,h.max||190);const n=txt(p1,h.s,{size:sz,top:y,color:col[h.c]||INK});
    if(h.t>=0){init(n,{o:0,s:1.4});to(n,h.t,.1,{o:1,s:1},'expo');bump(h.t+.02);}y+=Math.round(sz*.98);});
  // search bar (typed query) then three ad slips dropped into the auction
  const barY=y+26;
  const bar=mk(p1,'abs',{left:LEFT+'px',top:barY+'px',width:(COL-8)+'px',height:'76px',border:'4px solid '+INK,background:SLIP});
  const bl=mk(bar,'abs',{left:'18px',top:'20px',fontFamily:'Courier Prime',fontWeight:'700',fontSize:'26px',lineHeight:'1',color:GREY,whiteSpace:'nowrap'},'SEARCH');
  const bq=mk(bar,'abs',{left:'168px',top:'14px',fontFamily:'Special Elite',fontSize:'40px',lineHeight:'1',color:INK,whiteSpace:'nowrap'},'');
  const caret=mk(bar,'abs',{left:'0px',top:'16px',width:'4px',height:'40px',background:INK});
  appear(bar,c.barT,{dy:22,d:.4});
  typeText(bq,c.query,c.typeT,9);
  CBS.push(t=>{caret.style.left=(168+bq.getBoundingClientRect().width+6)+'px';caret.style.opacity=(t>=c.barT&&t<c.off-0.4&&Math.floor(t*2.2)%2===0)?1:0;});
  const tg=mk(bar,'abs',{right:'16px',top:'27px',fontFamily:'Courier Prime',fontWeight:'400',fontSize:'20px',lineHeight:'1',color:GREY,whiteSpace:'nowrap'},c.tag);
  const slipY=barY+132,sw=226,sh=112,sg=(COL-3*sw)/2;
  const au=txt(p1,'AD AUCTION',{size:24,top:slipY-38,font:'Courier Prime',wt:'700',color:GREY,css:{letterSpacing:'6px'}});between(au,c.auctionT,null);
  c.slips.forEach((s,i)=>{const x=LEFT+i*(sw+sg);
    const sl=mk(p1,'abs',{left:x+'px',top:slipY+'px',width:sw+'px',height:sh+'px',border:'4px solid '+(s.c==='red'?RED:INK),background:s.c==='red'?RED:SLIP,
      color:s.c==='red'?NEWS:INK,fontFamily:'Playfair Display',fontWeight:'900',fontSize:(s.l.length>3?'34px':'44px'),display:'flex',alignItems:'center',justifyContent:'center',lineHeight:'1'},s.l);
    init(sl,{o:0,s:1.5,r:(i-1)*3});to(sl,s.t,.1,{o:1,s:1},'expo');bump(s.t+.02,5);});
  to(p1,c.off,.45,{x:-1500,y:-260,r:-14},'in');

  // ---------- page 2: the bid
  c=SPEC.p2;
  txt(p2,c.head,{size:26,top:300,font:'Courier Prime',wt:'700',color:GREY,css:{letterSpacing:'6px'}});
  mk(p2,'abs',{left:LEFT+'px',top:'338px',width:COL+'px',height:'4px',background:INK});
  const ws=fitSize(c.word,'Playfair Display','900',COL,260);
  const wd=txt(p2,c.word,{size:ws,top:362,color:RED});init(wd,{o:0,s:1.4});to(wd,c.wordT,.1,{o:1,s:1},'expo');bump(c.wordT+.02,9);
  const wl=txt(p2,c.wordLabel,{size:34,top:362+ws+18,font:'Special Elite',wt:'400'});between(wl,c.labelT,null);
  const qy=362+ws+110;
  const q=mk(p2,'abs',{left:LEFT+'px',top:qy+'px',width:(COL-64-8)+'px',padding:'30px 32px',border:'4px solid '+INK,background:SLIP,fontFamily:'Special Elite',fontSize:'42px',lineHeight:'1.3',color:INK},
    c.quotePre+'<span id="hl" style="white-space:nowrap">'+c.quoteHl+'</span>'+c.quotePost);
  appear(q,c.quoteT,{dy:30,d:.5});
  const hl=q.querySelector('#hl');CBS.push(t=>{hl.style.color=t>=c.hlT?RED:INK;});
  const stK=svgLayer(p2);   // underline + ring drawn over the quote
  const qr=rel(hl),qq=rel(q);
  const lyr=stK.svg;
  stroke(lyr,line(qr.x,qr.y+qr.h+4,qr.x+qr.w,qr.y+qr.h+4,6,1.6,11),{color:RED,w:8,t0:c.hlT+.1,dur:.55,ease:'out'});
  const cr=rel(q.querySelector('#hl2'));
  stroke(lyr,line(cr.x,cr.y+cr.h+4,cr.x+cr.w,cr.y+cr.h+4,5,1.6,12),{color:RED,w:8,t0:c.clickT,dur:.5,ease:'out'});
  stroke(lyr,ringPath({x:qr.x,y:qr.y,w:qr.w,h:qr.h},6,12,5),{color:RED,w:7,t0:c.ringT,dur:.6,ease:'inout'});
  const stp=mk(p2,'abs',{left:(LEFT+40)+'px',top:(qy+qq.h+28)+'px',padding:'14px 30px',border:'9px solid '+RED,color:RED,fontFamily:'Montserrat',fontWeight:'900',fontSize:'58px',lineHeight:'1',letterSpacing:'2px',whiteSpace:'nowrap',background:'rgba(233,227,210,.0)'},c.stamp);
  init(stp,{o:0,s:1.8,r:-7});to(stp,c.stampT,.1,{o:1,s:1},'expo');bump(c.stampT+.02,10);
  const sr2=txt(p2,'Source: Google Ads Help,',{size:22,top:1196,font:'Courier Prime',wt:'400',color:GREY});between(sr2,c.quoteT+1.4,null);
  const sr3=txt(p2,'\u201CHow the Google Ads auction works\u201D',{size:22,top:1222,font:'Courier Prime',wt:'400',color:GREY});between(sr3,c.quoteT+1.4,null);
  to(p2,c.off,.45,{x:-1500,y:-260,r:-14},'in');

  // ---------- page 3: six factors
  c=SPEC.p3;
  txt(p3,c.head,{size:26,top:300,font:'Courier Prime',wt:'700',color:GREY,css:{letterSpacing:'6px'}});
  mk(p3,'abs',{left:LEFT+'px',top:'338px',width:COL+'px',height:'4px',background:INK});
  const ss=fitSize(c.stat,'Playfair Display','900',COL,190);
  const st=txt(p3,c.stat,{size:ss,top:362,color:RED});init(st,{o:0,s:1.4});to(st,c.statT,.1,{o:1,s:1},'expo');bump(c.statT+.02,9);
  const sl2=txt(p3,c.statLabel,{size:32,top:362+ss+20,font:'Special Elite',wt:'400'});between(sl2,c.labelT,null);
  const gy=362+ss+110,bw=(COL-8-24)/2,bh=112,gx=24;
  const boxEls=[];
  c.boxes.forEach((b,i)=>{const cx=LEFT+(i%2)*(bw+gx),cy=gy+Math.floor(i/2)*(bh+gx),first=i===0;
    const bx=mk(p3,'abs',{left:cx+'px',top:cy+'px',width:bw+'px',height:bh+'px',border:'4px solid '+(first?RED:INK),background:first?RED:SLIP,color:first?NEWS:INK,
      fontFamily:'Courier Prime',fontWeight:'700',fontSize:'29px',lineHeight:'1.15',display:'flex',alignItems:'center',justifyContent:'center',textAlign:'center',padding:'0 10px'},b.l);
    init(bx,{o:0,s:1.25});to(bx,b.t,.12,{o:1,s:1},'expo');if(first)bump(b.t+.02,6);boxEls.push(bx);});
  const b1=rel(boxEls[0]);
  const lyr3=svgLayer(p3);
  stroke(lyr3.svg,ringPath({x:b1.x,y:b1.y,w:b1.w,h:b1.h},9,9,9),{color:INK,w:8,t0:c.ringT,dur:.65,ease:'inout'});
  const ty=gy+3*(bh+gx)+16;
  const tk=txt(p3,c.takeaway,{size:42,top:ty,wt:'700',css:{whiteSpace:'normal',lineHeight:'1.12'}});init(tk,{o:0,y:20});to(tk,c.takeT,.4,{o:1,y:0},'expo');
  const ul=mk(p3,'abs',{left:LEFT+'px',top:(ty+50)+'px',width:'0px',height:'8px',background:RED});
  ul.style.width='560px';wipe(ul,c.takeT+.35,.4,'right');
  const s3a=txt(p3,'Source: Google Ads Help,',{size:22,top:1196,font:'Courier Prime',wt:'400',color:GREY});between(s3a,c.srcT,null);
  const s3b=txt(p3,'\u201CHow the Google Ads auction works\u201D',{size:22,top:1222,font:'Courier Prime',wt:'400',color:GREY});between(s3b,c.srcT,null);
  to(p3,c.off,.45,{x:-1500,y:-260,r:-14},'in');

  // ---------- page 4: today's check
  c=SPEC.p4;
  txt(p4,c.head,{size:26,top:300,font:'Courier Prime',wt:'700',color:GREY,css:{letterSpacing:'6px'}});
  mk(p4,'abs',{left:LEFT+'px',top:'338px',width:COL+'px',height:'4px',background:INK});
  const rowsTop=[];
  c.rows.forEach((r,i)=>{const ry=560+i*230;rowsTop.push(ry);
    mk(p4,'abs',{left:LEFT+'px',top:ry+'px',width:'62px',height:'62px',border:'6px solid '+INK,background:SLIP});
    const tx=txt(p4,r.s,{size:50,top:ry+6,font:'Special Elite',wt:'400',css:{left:(LEFT+100)+'px',width:(COL-100)+'px'}});
    write(tx,r.t,r.d,'lin');
  });
  const lyr4=svgLayer(p4);
  c.rows.forEach((r,i)=>{const ry=rowsTop[i];
    stroke(lyr4.svg,'M '+(LEFT+10)+' '+(ry+34)+' L '+(LEFT+26)+' '+(ry+50)+' L '+(LEFT+58)+' '+(ry+6),{color:RED,w:10,t0:r.k,dur:.26,ease:'out'});});
  to(p4,c.off,.45,{x:-1500,y:-260,r:-14},'in');

  // ---------- page 5: end card (black)
  c=SPEC.p5;
  const lg=mk(p5,'abs',{left:'350px',top:'320px',width:'380px',height:'auto'});
  const li=document.createElement('img');li.src='logo.png';li.style.cssText='display:block;width:380px;height:auto';lg.appendChild(li);
  to(lg,c.t[0]-.2,SPEC.total-c.t[0]+.2,{s:1.09},'lin');
  let y5=640;
  c.lines.forEach((s,i)=>{const sz=fitSize(s,'Playfair Display','900',COL,120);const n=txt(p5,s,{size:sz,top:y5,color:i===2?'#f2c230':NEWS});
    init(n,{o:0,s:1.3});to(n,c.t[i],.1,{o:1,s:1},'expo');bump(c.t[i]+.02,6);y5+=Math.round(sz*1.02);});
  const ul5=mk(p5,'abs',{left:LEFT+'px',top:(y5+10)+'px',width:COL+'px',height:'8px',background:'#f2c230'});wipe(ul5,c.ulT,.55,'right');
  const ct=txt(p5,c.contact,{size:28,top:1160,font:'Courier Prime',wt:'700',color:NEWS,align:'center'});write(ct,c.contactT,1.2,'lin');

  to(jolt,0,SPEC.total,{s:1.045},'lin');   // slow push so no page ever sits static
  flushBumps();
}
Promise.all([document.fonts.load('900 100px "Playfair Display"'),document.fonts.load('700 40px "Playfair Display"'),document.fonts.load('400 34px "Special Elite"'),document.fonts.load('700 28px "Courier Prime"'),document.fonts.load('400 28px "Courier Prime"'),document.fonts.load('900 34px "Montserrat"')]).then(()=>{
  const li=new Image();li.src='logo.png';return li.decode().catch(()=>{});}).then(()=>{
  build();grain({seed:909,op:.38,mode:'multiply',alpha:20});renderAt(0);window.__ready=true;});

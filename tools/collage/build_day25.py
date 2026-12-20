import json, re, sys
D='/home/claude/reel/d25/'
T=open('/home/claude/reel/styles/style-collage.js').read()
C={'cream','yel','red','blk','wht','pink','blue'}
def w(text,font,bg,fg): return (text,font,bg,fg)
def js_word(x):
    t,f,b,g=x
    def col(c): return 'C.'+c if c in C else "'"+c+"'"
    return "['%s','%s',%s,%s]"%(t,f,col(b),col(g))
def js_line(t,words,mx=None):
    s="{t:%s, w:[%s]"%(t,','.join(js_word(x) for x in words))
    if mx: s+=",max:%d"%mx
    return s+"}"
TAG=[w('SKIT. NOT A REAL CLIENT.','mono','#2a2a33','#d9d9e0')]
screens=[
 ('#0f4f4a',3.0,[(-1,[w('LIKES','sans','cream','blk')],140),(-0.9,[w('BOHAT','mark','yel','blk')],140),(-0.8,[w('ORDERS','serif','red','cream')],140),(-0.7,[w('KAHAN?','type','pink','blk')],140),(-0.6,TAG,38)]),
 ('#3a1a3f',4.22,[(3.0,[w('EK','type','cream','blk'),w('BHI','hand','yel','blk')],200),(3.4,[w('NAHIN','salt','red','cream')],200),(3.6,TAG,38)]),
 ('#1d2b5c',8.03,[(4.27,[w('LIKE','sans','cream','blk')],200),(5.84,[w('KISI','hand','yel','blk'),w('NE','type','cream','blk')],170),(6.96,[w('UNGLI','mark','pink','blk'),w('LAGAI','sans','red','cream')],170)]),
 ('#14141a',10.67,[(8.08,[w('ORDER','sans','yel','blk')],200),(9.15,[w('KISI','hand','cream','blk'),w('NE','type','pink','blk')],170),(9.63,[w('PAISE','mark','yel','blk'),w('DIYE','salt','red','cream')],170)]),
 ('#4a1f12',12.68,[(10.72,[w('YEH','serif','cream','blk'),w('DO','sans','yel','blk')],200),(11.25,[w('ALAG','salt','red','cream')],220),(11.5,[w('BAATEIN','mark','cream','blk'),w('HAIN','type','pink','blk')],200)]),
 ('#0f4f4a',15.5,[(12.73,[w('AAKHRI','serif','yel','blk'),w('POST','sans','cream','blk')],170),(13.9,[w('KHOLO','mark','pink','blk')],200),(14.7,[w('AUR','type','cream','blk'),w('POOCHO','sans','yel','blk')],170)]),
 ('#3a1a3f',17.51,[(15.5,[w('ISNE','mono','cream','blk'),w('KYA','sans','yel','blk')],190),(16.05,[w('KARWANA','serif','cream','blk')],190),(16.55,[w('THA?','salt','red','cream')],190)]),
 ('#1f4a2a',20.52,[(17.56,[w('LIKE?','sans','cream','blk')],140),(18.46,[w('YA','hand','yel','blk')],140),(18.86,[w('WHATSAPP','mono','pink','blk')],140),(19.45,[w('MESSAGE?','serif','yel','blk')],140)]),
 ('#14141a',24.45,[(20.57,[w('LIKES','sans','cream','blk'),w('NAHIN','type','red','cream')],170),(21.75,[w('MESSAGES','serif','yel','blk')],170),(22.62,[w('ORDERS','mark','pink','blk'),w('GINO','sans','cream','blk')],170)]),
]
end=('#0f4f4a',24.45,[(24.5,[w('YEH','sans','cream','blk'),w('BHEJO','type','yel','blk')],100),(25.0,[w('US DOST KO','serif','cream','blk')],100),(26.1,[w('JO','mark','pink','blk'),w('LIKES','sans','yel','blk')],100),(27.1,[w('GIN RAHA HAI','salt','cream','blk')],100)])
CONTACT_T=29.2; TOTAL=31.6
out='const SPEC={\n  screens:[\n'
for bg,t1,lines in screens:
    out+="    {bg:'%s',t1:%s,lines:[\n      %s]},\n"%(bg,t1,',\n      '.join(js_line(t,ws,mx) for t,ws,mx in lines))
out=out.rstrip(',\n')+'\n  ],\n'
out+="  end:{bg:'%s',t:%s,lines:[%s],contact:'nexovamedia1@gmail.com | +92 322 2614169',contactT:%s},\n  total:%s\n};\n"%(end[0],end[1],','.join(js_line(t,ws,mx) for t,ws,mx in end[2]),CONTACT_T,TOTAL)
a=T.index('const SPEC={'); b=T.index('const FONT=')
new=T[:a]+out+T[b:]
new=new.replace("// DEMO CONTENT is the Lebesgue Black Friday 2025 fact: replace with the day's verified fact and source.","// Day 25 (Dec 20): Hinglish PK situation 'Likes bohat hain, orders kahan hain?' Advice only, no stat, no source.")
new=new.replace("if(R()<.45){const tp=","if(R()<.45&&size>60){const tp=")
open(D+'reel.js','w').write(new)
print('written',len(new))

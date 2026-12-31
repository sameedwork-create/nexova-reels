import json, re, sys
D='/home/claude/reel/d36/'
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
def TAG(txt): return [w(txt,'mono','#2a2a33','#d9d9e0')]
GREY='#a9a9a9'
screens=[
 # S1: Payment fail -> ads stop (row 0, 0-2.9)
 ('#0f4f4a',3.05,[(-1,[w('PAYMENT','sans','cream','blk'),w('FAIL','mark','yel','blk')],170),
                  (1.5,[w('ADS','type','red','cream'),w('RUK','sans','cream','blk')],170),
                  (2.2,[w('JAATE','serif','yel','blk'),w('HAIN','salt','pink','blk')],170),
                  (0.6,TAG('META HELP: FAILED PAYMENT ISSUE'),34)]),
 # S2: Aaj 31 December, ad account ke 3 check (row 1, 3.25-7.09)
 ('#3a1a3f',7.25,[(3.15,[w('AAJ','serif','cream','blk'),w('31','sans','yel','blk')],200),
                  (4.2,[w('DECEMBER','mark','pink','blk')],200),
                  (5.4,[w('AD ACCOUNT','type','yel','blk')],170),
                  (6.35,[w('3','sans','red','cream'),w('CHECK','serif','cream','blk')],200)]),
 # S3: 1. CARD (row 2, 7.49-12.61)
 ('#1d2b5c',12.8,[(7.35,[w('1.','serif','yel','blk'),w('CARD','sans','cream','blk')],170),
                  (9.05,[w('EXPIRY','mark','pink','blk'),w('DATE','type','cream','blk')],150),
                  (10.7,[w('BACKUP','serif','yel','blk')],140),
                  (11.1,[w('PAYMENT','sans','cream','blk'),w('METHOD','hand','red','cream')],130),
                  (8.4,TAG('META HELP: FAILED PAYMENT ISSUE'),34)]),
 # S4: 2. LOG (row 3, 12.98-18.42)
 ('#4a1f12',18.6,[(12.9,[w('2.','serif','cream','blk'),w('LOG','sans','yel','blk')],170),
                  (14.4,[w('ADMIN','sans','cream','blk'),w('KAUN?','mark','pink','blk')],140),
                  (15.9,[w('ADMIN','type','yel','blk'),w('PAYMENT','sans','cream','blk')],130),
                  (16.9,[w('METHOD','serif','cream','blk'),w('EDIT','salt','red','cream')],130),
                  (13.6,TAG('META HELP: ADD PEOPLE TO AD ACCOUNT'),34)]),
 # S5: remove access (row 4, 18.82-21.86)
 ('#14141a',22.0,[(18.7,[w('SAATH','sans','yel','blk'),w('NAHIN','type','cream','blk')],190),
                  (20.3,[w('ACCESS','serif','cream','blk')],190),
                  (20.8,[w('HATA','mark','pink','blk'),w('DEIN','sans','red','cream')],190),
                  (19.3,TAG('HAMARA ADVICE, META KA RULE NAHIN'),32),
                  (19.7,TAG('META HELP: AD ACCOUNT PERMISSIONS'),32)]),
 # S6: 3. TOGGLE (row 5, 22.2-26.46)
 ('#1f4a2a',26.65,[(22.1,[w('3.','serif','yel','blk'),w('TOGGLE','sans','cream','blk')],170),
                   (23.7,[w('NEELA','sans','blue','wht'),w('ON','mark','yel','blk')],170),
                   (25.2,[w('GREY','serif',GREY,'blk'),w('OFF','sans','cream','blk')],170),
                   (22.9,TAG('META HELP: TURN AN AD ON OR OFF'),34)]),
 # S7: which should be off but is blue (row 6, 26.83-29.31)
 ('#3a1a3f',29.5,[(26.75,[w('JO','hand','yel','blk'),w('BAND','sans','cream','blk')],190),
                  (27.6,[w('HONA','type','pink','blk'),w('CHAHIYE','serif','cream','blk')],170),
                  (28.4,[w('NEELA','sans','blue','wht'),w('HAI?','mark','yel','blk')],190)]),
]
end=('#0f4f4a',29.5,[(29.6,[w('CARD','sans','cream','blk'),w('LOG','type','yel','blk'),w('TOGGLE','mark','pink','blk')],110),
                     (31.95,[w('SAVE','sans','yel','blk'),w('KAR LEIN','serif','cream','blk')],150),
                     (33.0,[w('AAJ HI','mark','pink','blk'),w('DEKHEIN','sans','cream','blk')],130)])
CONTACT_T=34.3; TOTAL=36.9
out='const SPEC={\n  screens:[\n'
for bg,t1,lines in screens:
    out+="    {bg:'%s',t1:%s,lines:[\n      %s]},\n"%(bg,t1,',\n      '.join(js_line(t,ws,mx) for t,ws,mx in lines))
out=out.rstrip(',\n')+'\n  ],\n'
out+="  end:{bg:'%s',t:%s,lines:[%s],contact:'nexovamedia1@gmail.com | +92 322 2614169',contactT:%s},\n  total:%s\n};\n"%(end[0],end[1],','.join(js_line(t,ws,mx) for t,ws,mx in end[2]),CONTACT_T,TOTAL)
a=T.index('const SPEC={'); b=T.index('const FONT=')
new=T[:a]+out+T[b:]
new=new.replace("// DEMO CONTENT is the Lebesgue Black Friday 2025 fact: replace with the day's verified fact and source.","// Day 36 (Dec 31): Hinglish year-end ad account check (card, people, toggles). Facts from Meta Business Help pages, source tags on screen.")
new=new.replace("if(R()<.45){const tp=","if(R()<.45&&size>60){const tp=")
open(D+'reel.js','w').write(new)
print('written',len(new))

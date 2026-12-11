import json
src=open('reel_src.js').read()
W=json.load(open('vo_words.json')); L=json.load(open('vo_lines.json'))
st=lambda i:L[i]['start']
cuts=[round(st(1)-.35,2),round(st(3)-.35,2),round(st(4)-.17,2),round(st(6)-.28,2),round(st(8)-.23,2),round(L[8]['end']+1.2,2)]
json.dump(cuts,open('cuts.json','w'))
src=src.replace('__WORDS__',json.dumps(W,ensure_ascii=False)).replace('__CUTS__',json.dumps(cuts))
open('reel.js','w').write(src)
print(cuts)
# audio plan
def wt(w,n=0):
    c=0
    for x in W:
        if x[0]==w:
            if c==n: return x[1]
            c+=1
    raise KeyError(w)
CL=['SFX_50_Mobile_UI_Clicks_pack_34.wav','SFX_50_Mobile_UI_Clicks_pack_12.wav','SFX_50_Mobile_UI_Clicks_pack_16.wav','SFX_50_Mobile_UI_Clicks_pack_30.wav']
ev=[]
def click(t,db=-17): ev.append({'t':round(t,2),'wav':CL[len(ev)%4],'db':db,'align':'peak'})
for w in ['تین']: click(wt(w))
click(wt('floor',0));click(wt('building'))
click(cuts[0]+.25,-15);click(wt('Campaign'),-15);click(wt('goal'),-14)
for w in ['Leads','Sales','Traffic']: click(wt(w))
click(cuts[1]+.4,-15);click(wt('Ad',0),-15)
for w in ['budget','schedule','audience']: click(wt(w))
click(cuts[2]+.2,-15);click(wt('Ad',1),-15)
for w in ['Image','video','text']: click(wt(w),-16)
click(wt('results'),-15);click(wt('مسئلہ'),-15)
for w in ['Goal','Audience','ad']: click(wt(w),-16)
click(wt('save'),-14)
wh=['SFX_20_Cinematic_Whooshes_pack_04.wav','SFX_20_Cinematic_Whooshes_pack_09.wav']
for i,t in enumerate(cuts[:5]): ev.append({'t':t,'wav':wh[i%2],'db':-22,'align':'peak'})
ev.sort(key=lambda e:e['t'])
json.dump({'total':cuts[5],'music':None,'sfx':ev},open('audio2.json','w'),indent=1)

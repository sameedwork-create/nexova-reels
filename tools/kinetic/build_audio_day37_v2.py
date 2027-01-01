import json, numpy as np, soundfile as sf
PK={"SFX_Bass_Impact_FREE_00.wav":0.048,"SFX_50_Mobile_UI_Clicks_pack_12.wav":0.039,"SFX_50_Mobile_UI_Clicks_pack_30.wav":0.033}
LEN={"SFX_Bass_Impact_FREE_00.wav":11.7,"SFX_50_Mobile_UI_Clicks_pack_12.wav":0.17,"SFX_50_Mobile_UI_Clicks_pack_30.wav":0.16}
y,sr=sf.read('d37b/vo.wav'); h=int(sr*0.01); n=len(y)//h
db=np.array([20*np.log10(np.sqrt(np.mean(y[i*h:(i+1)*h]**2)+1e-12)) for i in range(n)])
C12="SFX_50_Mobile_UI_Clicks_pack_12.wav"; C30="SFX_50_Mobile_UI_Clicks_pack_30.wav"; B="SFX_Bass_Impact_FREE_00.wav"
cand=[]
def add(t,wav,dbv,mx,fade=0.05,pan=0.0):
    cand.append({"t":round(t,3),"wav":wav,"db":dbv,"pan":pan,"max":mx,"fade":fade,"align":"peak","late":0.0})
# scene-cut ticks, peak about 50 ms before the cut
for c in [3.70,6.02,8.56,11.38,13.42,17.55,21.00,23.95]:
    add(c-0.05,C12,-17,0.07,0.03)
# strike-through ticks as each bar finishes drawing
for t in [19.42]:
    add(t,C30,-20,0.06,0.03,0.12)
# bass hits in the gaps: the answer scene opens (before "That's"), the end card
add(20.93,B,-10,0.12,0.06)
add(25.37,B,-10,0.09,0.05)
cand.sort(key=lambda e:e["t"])
sfx=[];bad=[]
for e in cand:
    s=e["t"]-PK[e["wav"]]; en=s+min(e["max"],LEN[e["wav"]])
    a=max(0,int(s*100)); b=int(en*100)+1
    if (db[a:b]>-48).any(): bad.append((e["wav"][-12:],round(s,3),round(en,3)))
    else: sfx.append(e)
cfg={"total":27.4,"music":None,"sfx":sfx,"silence":[],"music_duck_db":-14,"vo_gain":1.0}
json.dump(cfg,open('d37b/audio2.json','w'),indent=1)
print("kept",len(sfx),"dropped (would overlap speech)",len(bad))
for b in bad: print("  dropped",b)

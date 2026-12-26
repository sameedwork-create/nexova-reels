import json, numpy as np, soundfile as sf
PK={"SFX_Bass_Impact_FREE_00.wav":0.048,"SFX_50_Mobile_UI_Clicks_pack_12.wav":0.039,"SFX_50_Mobile_UI_Clicks_pack_30.wav":0.033}
LEN={"SFX_Bass_Impact_FREE_00.wav":11.7,"SFX_50_Mobile_UI_Clicks_pack_12.wav":0.17,"SFX_50_Mobile_UI_Clicks_pack_30.wav":0.16}
y,sr=sf.read('d31/vo.wav'); h=int(sr*0.01); n=len(y)//h
db=np.array([20*np.log10(np.sqrt(np.mean(y[i*h:(i+1)*h]**2)+1e-12)) for i in range(n)])
sfx=[]
def add(t,wav,dbv,mx,fade=0.05,pan=0.0):
    sfx.append({"t":round(t,3),"wav":wav,"db":dbv,"pan":pan,"max":mx,"fade":fade,"align":"peak","late":0.0})
C12="SFX_50_Mobile_UI_Clicks_pack_12.wav"; C30="SFX_50_Mobile_UI_Clicks_pack_30.wav"; B="SFX_Bass_Impact_FREE_00.wav"
# scene-cut ticks, peak about 50 ms before the cut, only where the cut falls in a silent gap of the voice
for c in [1.90,4.04,5.88,11.24,15.50,19.46,23.80,28.20]:
    add(c-0.05,C12,-17,0.07,0.03)
# card pops in word gaps
add(6.96,C30,-19,0.06,0.03,-0.15); add(12.51,C30,-19,0.06,0.03,0.15); add(20.96,C30,-19,0.06,0.03,-0.15)
# bass hits in the gaps: the 5% sentence ends, the $2 answer lands, the end card
add(19.12,B,-10,0.12,0.06)
add(27.88,B,-9,0.11,0.06)
add(33.10,B,-10,0.08,0.05)
sfx.sort(key=lambda e:e["t"])
cfg={"total":38.4,"music":None,"sfx":sfx,"silence":[],"music_duck_db":-14,"vo_gain":1.0}
json.dump(cfg,open('d31/audio2.json','w'),indent=1)
bad=0
for e in sfx:
    s=e["t"]-PK[e["wav"]]; en=s+min(e["max"],LEN[e["wav"]])
    a=max(0,int(s*100)); b=int(en*100)+1
    if (db[a:b]>-48).any(): print("OVERLAP speech",e["wav"][-12:],round(s,3),round(en,3)); bad+=1
print("events",len(sfx),"overlaps",bad)

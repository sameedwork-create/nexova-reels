import json, numpy as np, soundfile as sf
PK={"SFX_Bass_Impact_FREE_00.wav":0.048,"SFX_50_Mobile_UI_Clicks_pack_12.wav":0.039,"SFX_50_Mobile_UI_Clicks_pack_30.wav":0.033}
LEN={"SFX_Bass_Impact_FREE_00.wav":11.7,"SFX_50_Mobile_UI_Clicks_pack_12.wav":0.17,"SFX_50_Mobile_UI_Clicks_pack_30.wav":0.16}
y,sr=sf.read('d27/vo.wav'); h=int(sr*0.01); n=len(y)//h
db=np.array([20*np.log10(np.sqrt(np.mean(y[i*h:(i+1)*h]**2)+1e-12)) for i in range(n)])
sfx=[]
def add(t,wav,dbv,mx,fade=0.05,pan=0.0):
    sfx.append({"t":round(t,3),"wav":wav,"db":dbv,"pan":pan,"max":mx,"fade":fade,"align":"peak","late":0.0})
C12="SFX_50_Mobile_UI_Clicks_pack_12.wav"; C30="SFX_50_Mobile_UI_Clicks_pack_30.wav"; B="SFX_Bass_Impact_FREE_00.wav"
# scene-cut ticks in the silence before each cut (peak 40-50 ms before the cut)
for c in [3.86,8.40,13.16,17.46,24.08]:
    add(c-0.05,C12,-17,0.07,0.03)
# card pops in word gaps
add(5.12,C30,-19,0.06,0.03,-0.15); add(9.64,C30,-19,0.06,0.03,0.15); add(14.34,C30,-19,0.06,0.03,-0.15)
add(18.00,C30,-19,0.06,0.03,0.15); add(21.38,C30,-19,0.06,0.03,-0.15); add(31.56,C30,-19,0.06,0.03,0.15)
# bass hits: the $5 sentence ends, the table turns, the $1 lands, the end card
add(23.20,B,-10,0.12,0.06)
add(27.37,B,-9,0.11,0.06)
add(29.84,B,-10,0.12,0.06)
add(36.80,B,-10,0.08,0.05)
add(30.20,C12,-17,0.07,0.03)
sfx.sort(key=lambda e:e["t"])
cfg={"total":39.4,"music":None,"sfx":sfx,"silence":[],"music_duck_db":-14,"vo_gain":1.0}
json.dump(cfg,open('d27/audio2.json','w'),indent=1)
bad=0
for e in sfx:
    s=e["t"]-PK[e["wav"]]; en=s+min(e["max"],LEN[e["wav"]])
    a=max(0,int(s*100)); b=int(en*100)+1
    if (db[a:b]>-48).any(): print("OVERLAP speech",e["wav"][-12:],round(s,3),round(en,3)); bad+=1
print("events",len(sfx),"overlaps",bad)

import json
W=json.load(open('d20/vo_words.json'))
PK={"SFX_Bass_Impact_FREE_00.wav":0.048,"SFX_50_Mobile_UI_Clicks_pack_12.wav":0.039,"SFX_50_Mobile_UI_Clicks_pack_30.wav":0.033}
LEN={"SFX_Bass_Impact_FREE_00.wav":11.7,"SFX_50_Mobile_UI_Clicks_pack_12.wav":0.17,"SFX_50_Mobile_UI_Clicks_pack_30.wav":0.16}
sfx=[]
def add(t,wav,db,mx,fade=0.05,pan=0.0):
    sfx.append({"t":round(t,3),"wav":wav,"db":db,"pan":pan,"max":mx,"fade":fade,"align":"peak","late":0.0})
# scene-cut ticks in the gap before each cut (peak 30 ms before the cut)
for c in [4.92,11.26,16.28,20.59,25.63,30.22]:
    add(c-0.05,"SFX_50_Mobile_UI_Clicks_pack_12.wav",-17,0.07,0.03)
add(6.552-0.045,"SFX_50_Mobile_UI_Clicks_pack_30.wav",-19,0.06,0.03,-0.15)
add(8.552-0.045,"SFX_50_Mobile_UI_Clicks_pack_30.wav",-19,0.06,0.03,0.15)
add(10.215,"SFX_Bass_Impact_FREE_00.wav",-9,0.145,0.06)
add(34.375,"SFX_Bass_Impact_FREE_00.wav",-9,0.16,0.07)
cfg={"total":37.1,"music":None,"sfx":sfx,"silence":[],"music_duck_db":-14,"vo_gain":1.0}
json.dump(cfg,open('d20/audio2.json','w'),indent=1)
bad=0
for e in sfx:
    s=e["t"]-PK[e["wav"]]; en=s+min(e["max"],LEN[e["wav"]])
    for w,a,b in W:
        if s<b and en>a:
            print("OVERLAP",e["wav"][-12:],round(s,3),round(en,3),"with",w,a,b); bad+=1
print("events",len(sfx),"overlaps",bad)

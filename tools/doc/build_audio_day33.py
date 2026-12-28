import json, numpy as np, soundfile as sf
W='sfxlib/wav/'
def info(name):
    y,sr=sf.read(W+name); y=np.abs(y if y.ndim==1 else y.max(axis=1))
    return float(np.argmax(y)/sr), len(y)/sr
y,sr=sf.read('d33/vo.wav'); h=int(sr*0.01); n=len(y)//h
db=np.array([20*np.log10(np.sqrt(np.mean(y[i*h:(i+1)*h]**2)+1e-12)) for i in range(n)])
sfx=[]
def add(t,wav,dbv,mx,fade=0.05,align="start",pan=0.0):
    sfx.append({"t":round(t,3),"wav":wav,"db":dbv,"pan":pan,"max":mx,"fade":fade,"align":align})
WH={"a":"SFX_20_Cinematic_Whooshes_pack_04.wav","b":"SFX_20_Cinematic_Whooshes_pack_09.wav","c":"SFX_20_Cinematic_Whooshes_pack_11.wav","d":"SFX_20_Cinematic_Whooshes_pack_14.wav"}
C30="SFX_50_Mobile_UI_Clicks_pack_30.wav"; C12="SFX_50_Mobile_UI_Clicks_pack_12.wav"; B="SFX_Bass_Impact_FREE_00.wav"
# camera pans that sit in voice gaps (row gaps: 2.602-3.102, 9.783-10.333, 20.105-20.555, 25.547-26.147, 31.858-32.408)
add(2.62,WH["a"],-22,0.45,0.18)
add(9.80,WH["b"],-22,0.48,0.18)
add(20.12,WH["c"],-22,0.40,0.16)
add(25.57,WH["d"],-22,0.52,0.18)
add(31.90,WH["b"],-22,0.48,0.18)
# cards drop in (peak on the visual pop, before the next voice row starts)
add(12.50,C12,-18,0.07,0.03,"peak",-0.1)
add(14.82,C30,-19,0.07,0.03,"peak",0.1)
# the auction paddle rises: bass hit, ends before the next voice row (29.41)
add(28.97,B,-11,0.42,0.12,"peak")
sfx.sort(key=lambda e:e["t"])
cfg={"total":36.9,"music":None,"sfx":sfx,"silence":[],"music_duck_db":-14,"sfx_duck_db":-6,"vo_gain":1.0}
json.dump(cfg,open('d33/audio2.json','w'),indent=1)
bad=0
for e in sfx:
    pk,ln=info(e["wav"])
    s=e["t"]-(pk if e["align"]=="peak" else 0); en=s+min(e["max"],ln-(pk if e["align"]=="peak" else 0)+ (pk if e["align"]=="peak" else 0))
    en=s+min(e["max"],ln)
    a=max(0,int(s*100)); b=int(en*100)+1
    flag=(db[a:b]>-48).any()
    print(("OVERLAP " if flag else "ok      "),e["wav"][-24:],round(s,3),round(en,3))
    bad+=flag
print("events",len(sfx),"overlaps",bad)

# Day 30: writes d30/audio2.json and checks every SFX against the voice's own silences (replicates audio2.build_sfx placement).
import json, numpy as np, soundfile as sf, subprocess, sys
LIB='/home/claude/reel/sfxlib/wav/'
y,sr=sf.read('d30/vo.wav')
if y.ndim>1:y=y[:,0]
h=int(sr*0.01); n=len(y)//h
db=np.array([20*np.log10(np.sqrt(np.mean(y[i*h:(i+1)*h]**2)+1e-12)) for i in range(n)])
B="SFX_Bass_Impact_FREE_00.wav"; C30="SFX_50_Mobile_UI_Clicks_pack_30.wav"; W09="SFX_20_Cinematic_Whooshes_pack_09.wav"; W11="SFX_20_Cinematic_Whooshes_pack_11.wav"
sfx=[]
def add(t,wav,dbv,mx,fade=0.05,pan=0.0):
    sfx.append({"t":round(t,3),"wav":wav,"db":dbv,"pan":pan,"max":mx,"fade":fade,"align":"peak","late":0.033})
add(1.30,B,-13,0.40,0.18)       # LEADS KI NAHI. slam, in the silence after "hai"
add(3.72,B,-14,0.19,0.08)       # SHOP BAND stamp
add(5.00,C30,-19,0.06,0.03,-0.15)  # first message slip
add(7.12,W09,-22,0.32,0.10)     # page 1 tossed
add(10.04,B,-14,0.33,0.15)      # AUTO REPLY stamp
add(13.15,W09,-23,0.28,0.10)    # page 2 tossed
add(14.80,B,-14,0.115,0.06)     # last line of the end card
sfx.sort(key=lambda e:e["t"])
cfg={"total":17.4,"music":None,"sfx":sfx,"silence":[],"music_duck_db":-14,"sfx_duck_db":-4,"vo_gain":1.0}
json.dump(cfg,open('d30/audio2.json','w'),indent=1)
bad=0
for e in sfx:
    w=subprocess.run(["ffmpeg","-v","error","-i",LIB+e["wav"],"-f","f32le","-ac","1","-ar","48000","-"],capture_output=True,check=True).stdout
    a=np.frombuffer(w,dtype="<f4")[:int(e["max"]*48000)]
    env=np.convolve(np.abs(a),np.ones(480)/480,mode="same"); pk=float(np.argmax(env))/48000
    s=e["t"]+e["late"]-pk; en=s+len(a)/48000
    i0=max(0,int(s*100)); i1=int(en*100)+1
    over=(db[i0:i1]>-46).any()
    print("%-38s start %.3f end %.3f %s"%(e["wav"][-26:],s,en,"OVERLAP speech" if over else "ok")); bad+=over
print("events",len(sfx),"overlaps",bad)

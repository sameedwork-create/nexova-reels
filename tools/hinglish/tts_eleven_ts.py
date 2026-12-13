#!/usr/bin/env python3
"""tts_eleven_ts.py DIR TAKE.mp3 EL_WORDS.json PAUSES : assemble an ElevenLabs take into vo.wav / vo_lines.json / vo_words.json
using the word timestamps ElevenLabs returns with the take (creative_get_flow_run_status, media[].words). Better than tts_eleven.py,
which estimates word times from silences. EL_WORDS.json = [[text,start,end],...] with the [pause] tokens kept: rows are the runs between them.
PAUSES = comma list of seconds inserted after each row (default .35). Word keys = tokens with punctuation stripped (Urdu script or Latin)."""
import sys, os, re, json, subprocess
import numpy as np, soundfile as sf
d,mp3,wj=sys.argv[1:4]
pauses=[float(x) for x in sys.argv[4].split(',')] if len(sys.argv)>4 else []
W=json.load(open(wj)); PUN='،۔؟:,.!?'
rows=[];cur=[]
for w in W:
    if w[0]=='[pause]':
        if cur: rows.append(cur);cur=[]
    else: cur.append(w)
if cur: rows.append(cur)
subprocess.run(['ffmpeg','-y','-v','error','-i',mp3,'-ar','48000','-ac','1',os.path.join(d,'take_48.wav')],check=True)
y,SR=sf.read(os.path.join(d,'take_48.wav'),dtype='float32')
B=[(r[0][1],r[-1][2]) for r in rows]
out=[];t=0.;meta=[];words=[]
for i,r in enumerate(rows):
    a,b=B[i]
    gb=(a-B[i-1][1]) if i>0 else .2; ga=(B[i+1][0]-b) if i<len(rows)-1 else .3
    c0=max(0,a-min(.05,gb/2)); c1=min(len(y)/SR,b+min(.10,ga/2))
    clip=y[int(c0*SR):int(c1*SR)].copy(); nf=int(.012*SR); clip[:nf]*=np.linspace(0,1,nf); clip[-nf:]*=np.linspace(1,0,nf)
    sh=t-c0   # take time -> timeline time
    for w in r: words.append([re.sub('['+PUN+']','',w[0]),round(w[1]+sh,3),round(w[2]+sh,3)])
    meta.append({'i':i,'text':' '.join(w[0] for w in r),'start':round(a+sh,3),'end':round(b+sh,3)})
    out.append(clip); t+=len(clip)/SR
    if i<len(rows)-1:
        g=pauses[i] if i<len(pauses) else .35
        out.append(np.zeros(int(g*SR),dtype=np.float32)); t+=g
wav=np.concatenate(out); raw=os.path.join(d,'vo_raw.wav'); sf.write(raw,wav,SR)
af='highpass=f=75,acompressor=threshold=-21dB:ratio=2.0:attack=10:release=140:makeup=2,deesser=i=0.2'
pol=os.path.join(d,'vo_pol.wav'); subprocess.run(['ffmpeg','-y','-v','error','-i',raw,'-af',af,'-ar','48000','-ac','1',pol],check=True)
z,sr=sf.read(pol); pk=np.abs(z).max()
if pk>.9: z=z*(.9/pk)
sf.write(os.path.join(d,'vo.wav'),z,sr)
json.dump(meta,open(os.path.join(d,'vo_lines.json'),'w'),indent=1,ensure_ascii=False)
json.dump(words,open(os.path.join(d,'vo_words.json'),'w'),ensure_ascii=False)
print('total %.2fs'%(len(z)/sr))
for m in meta: print('%6.2f-%6.2f  %s'%(m['start'],m['end'],m['text']))

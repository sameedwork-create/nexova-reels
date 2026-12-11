#!/usr/bin/env python3
"""tts_eleven.py DIR TAKE.mp3 ROWS.json : assemble an ElevenLabs take (all rows generated in ONE call, rows separated by [pause])
into vo.wav / vo_lines.json / vo_words.json. DIR/vo_el.txt = one row per line, `text ||pause`; ROWS.json = [[a,b],...] speech bounds (s)
of each row in the take (from silencedetect). Words: tokens (punctuation stripped) are the keys; timed by splitting each row at its K longest inner
silences (K = inner punctuation marks) and spreading words by character weight inside each part."""
import sys, os, re, json, subprocess
import numpy as np, soundfile as sf
d,mp3,rj=sys.argv[1:4]
B=json.load(open(rj))
subprocess.run(['ffmpeg','-y','-v','error','-i',mp3,'-ar','48000','-ac','1',os.path.join(d,'take_48.wav')],check=True)
y,SR=sf.read(os.path.join(d,'take_48.wav'),dtype='float32')
rows=[]
for ln in open(os.path.join(d,'vo_el.txt'),encoding='utf-8'):
    ln=ln.strip()
    if ln:
        p=[s.strip() for s in ln.split('||')]; rows.append((p[0],float(p[1]) if len(p)>1 and p[1] else .4))
assert len(rows)==len(B),(len(rows),len(B))
# silences (inner) via RMS on 10 ms frames
hop=int(.01*SR); n=len(y)//hop
rms=np.array([np.sqrt(np.mean(y[i*hop:(i+1)*hop]**2)+1e-12) for i in range(n)]); db=20*np.log10(rms)
quiet=db<-38
def silences(a,b,mind=.10):
    out=[];i=int(a/.01);e=int(b/.01);s=None
    for k in range(i,e):
        if quiet[k] and s is None: s=k
        if (not quiet[k] or k==e-1) and s is not None:
            if (k-s)*.01>=mind and s>i+3 and k<e-3: out.append((s*.01,k*.01))
            s=None
    return out
PAD_H,PAD_T=.05,.10
out=[];t=0.;meta=[];words=[]
PUN='،۔؟:,.!?'
for i,((text,pause),(a,b)) in enumerate(zip(rows,B)):
    toks=text.split(); k_in=sum(1 for tk in toks[:-1] if tk[-1] in PUN)
    sil=sorted(sorted(silences(a,b),key=lambda s:s[0]-s[1])[:k_in])   # K longest, in time order
    c0=max(0,a-PAD_H); c1=min(len(y)/SR,b+PAD_T)
    clip=y[int(c0*SR):int(c1*SR)].copy(); nf=int(.012*SR); clip[:nf]*=np.linspace(0,1,nf); clip[-nf:]*=np.linspace(1,0,nf)
    t0=t+(a-c0)           # timeline time of speech start
    # parts: split points
    pts=[a]+[x for s in sil for x in s]+[b]
    parts=[];cur=[]
    for tk in toks:
        cur.append(tk)
        if tk[-1] in PUN and len(parts)<len(sil): parts.append(cur);cur=[]
    parts.append(cur)
    assert len(parts)==len(sil)+1,(i,len(parts),len(sil))
    for pi,pt in enumerate(parts):
        ps=pts[2*pi]; pe=pts[2*pi+1]
        wts=[max(1,len(re.sub('['+PUN+']','',x))) for x in pt]; tot=sum(wts); c=0.
        for x,w in zip(pt,wts):
            kx=re.sub('['+PUN+']','',x)
            words.append([kx,round(t0+(ps-a)+(pe-ps)*c/tot,3),round(t0+(ps-a)+(pe-ps)*(c+w)/tot,3)]); c+=w
    meta.append({'i':i,'text':text,'start':round(t0,3),'end':round(t0+(b-a),3),'pause':pause,'inner_silences':[(round(s,2),round(e,2)) for s,e in sil]})
    out.append(clip); t+=len(clip)/SR
    if i<len(rows)-1:
        g=max(.05,pause-PAD_T-PAD_H); out.append(np.zeros(int(g*SR),dtype=np.float32)); t+=g
wav=np.concatenate(out); raw=os.path.join(d,'vo_raw.wav'); sf.write(raw,wav,SR)
af='highpass=f=75,acompressor=threshold=-21dB:ratio=2.0:attack=10:release=140:makeup=2,deesser=i=0.2'
pol=os.path.join(d,'vo_pol.wav'); subprocess.run(['ffmpeg','-y','-v','error','-i',raw,'-af',af,'-ar','48000','-ac','1',pol],check=True)
z,sr=sf.read(pol); pk=np.abs(z).max()
if pk>.9: z=z*(.9/pk)
sf.write(os.path.join(d,'vo.wav'),z,sr)
json.dump(meta,open(os.path.join(d,'vo_lines.json'),'w'),indent=1,ensure_ascii=False)
json.dump(words,open(os.path.join(d,'vo_words.json'),'w'),ensure_ascii=False)
print('total %.2fs'%(len(z)/sr))
for m in meta: print('%6.2f-%6.2f  %s  sil=%s'%(m['start'],m['end'],m['text'],m['inner_silences']))

#!/usr/bin/env python3
"""tts_piper.py DIR [speaker]: Hindi/Urdu rows with the Piper hi_IN female voice (sherpa-onnx). vo.txt rows: words in Devanagari,
optionally 'devanagari|Key' to name a word for the reel timeline; `text ||pause ||speed`. Writes vo.wav (48k), vo_lines.json, vo_words.json."""
import sys, os, json, re, subprocess
import numpy as np, soundfile as sf
import onnxruntime as ort
from kokoro_onnx import Kokoro
P='/home/claude/tts/piper/vits-piper-hi_IN-priyamvada-medium/'
def main():
    d=sys.argv[1]; sid=int(sys.argv[2]) if len(sys.argv)>2 else 0
    J=json.load(open(P+'hi_IN-priyamvada-medium.onnx.json')); IDM=J['phoneme_id_map']; SR=J['audio']['sample_rate']
    sess=ort.InferenceSession(P+'hi_IN-priyamvada-medium.onnx',providers=['CPUExecutionProvider'])
    kk=Kokoro('/home/claude/tts/kokoro-v1.0.onnx','/home/claude/tts/voices-v1.0.bin')
    def synth(text,speed,ns=.667,nw=.8):
        ph=kk.tokenizer.phonemize(text,'hi').strip()
        ids=list(IDM['^'])
        for c in ph:
            if c in IDM: ids+=IDM[c]+IDM['_']
        ids+=IDM['$']
        a=np.array([ids],dtype=np.int64)
        y=sess.run(None,{'input':a,'input_lengths':np.array([len(ids)],dtype=np.int64),'scales':np.array([ns,1.0/speed,nw],dtype=np.float32)})[0]
        return np.asarray(y).reshape(-1).astype(np.float32)
    rows=[]
    for ln in open(os.path.join(d,'vo.txt'),encoding='utf-8'):
        ln=ln.strip()
        if not ln: continue
        p=[s.strip() for s in ln.split('||')]
        rows.append((p[0],float(p[1]) if len(p)>1 and p[1] else .3,float(p[2]) if len(p)>2 and p[2] else 1.0))
    out,t,meta,words=[],0.,[],[]
    for i,(text,pause,speed) in enumerate(rows):
        toks=text.split(); disp=[];keys=[]
        for tk in toks:
            if '|' in tk: a,b=tk.split('|',1)
            else: a=b=tk
            disp.append(a); keys.append(re.sub(r'[।?,:.!]','',b))
        clean=' '.join(re.sub(r'\|[^\s]*','',tk) if '|' in tk else tk for tk in toks)
        y=synth(clean,speed)
        idx=np.where(np.abs(y)>0.004)[0]
        if len(idx): y=y[max(0,idx[0]-int(.03*SR)):min(len(y),idx[-1]+int(.03*SR))]
        dur=len(y)/SR
        meta.append({'i':i,'text':clean,'start':round(t,3),'end':round(t+dur,3),'pause':pause,'speed':speed})
        wts=[max(1,len(re.sub(r'[।?,:.!]','',x))) for x in disp]; tot=sum(wts); c=0.
        for k,w in zip(keys,wts):
            words.append([k,round(t+dur*c/tot,3),round(t+dur*(c+w)/tot,3)]); c+=w
        out.append(y); t+=dur
        if i<len(rows)-1: out.append(np.zeros(int(pause*SR),dtype=np.float32)); t+=pause
    wav=np.concatenate(out); raw=os.path.join(d,'vo_raw.wav'); sf.write(raw,wav,SR)
    af='highpass=f=80,equalizer=f=3200:t=q:w=1.2:g=1.5,acompressor=threshold=-20dB:ratio=2.0:attack=10:release=140:makeup=2,deesser=i=0.3'
    pol=os.path.join(d,'vo_pol.wav'); subprocess.run(['ffmpeg','-y','-v','error','-i',raw,'-af',af,'-ar','48000','-ac','1',pol],check=True)
    y,sr=sf.read(pol); pk=np.abs(y).max()
    if pk>.9: y=y*(.9/pk)
    sf.write(os.path.join(d,'vo.wav'),y,sr)
    json.dump(meta,open(os.path.join(d,'vo_lines.json'),'w'),indent=1,ensure_ascii=False)
    json.dump(words,open(os.path.join(d,'vo_words.json'),'w'),ensure_ascii=False)
    print('total %.2fs sr=%d'%(len(y)/sr,SR))
    for m in meta: print('%6.2f-%6.2f  %s'%(m['start'],m['end'],m['text']))
if __name__=='__main__': main()

#!/usr/bin/env python3
"""tts_mix.py DIR [voice]: Urdu/English code-mixed rows. Urdu-script words -> espeak 'ur' phonemes, Latin words -> 'en-us' phonemes,
all spoken by one Kokoro Hindi voice. Writes vo.wav, vo_lines.json, vo_words.json (word times estimated from phoneme length), row_N.wav."""
import sys, os, json, re, subprocess
import numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
M='/home/claude/tts/'; SR=24000
LOAN_D={'ایڈ','ایڈز','لیڈز','آڈیئنس'}
PUN={'۔':'.','؟':'?','،':',',':':':','.':'.','?':'?',',':','}
def trim(x,thr=0.004,pad=0.03):
    idx=np.where(np.abs(x)>thr)[0]
    return x if len(idx)==0 else x[max(0,idx[0]-int(pad*SR)):min(len(x),idx[-1]+int(pad*SR))]
def main():
    d=sys.argv[1]; voice=sys.argv[2] if len(sys.argv)>2 else 'hm_omega'
    k=Kokoro(M+'kokoro-v1.0.onnx',M+'voices-v1.0.bin')
    rows=[]
    for ln in open(os.path.join(d,'vo.txt'),encoding='utf-8'):
        ln=ln.strip()
        if not ln: continue
        p=[s.strip() for s in ln.split('||')]
        rows.append((p[0],float(p[1]) if len(p)>1 and p[1] else .3,float(p[2]) if len(p)>2 and p[2] else .96,float(p[3]) if len(p)>3 and p[3] else 0.))
    out,t,meta,words=[],0.,[],[]
    for i,(text,pause,speed,gain) in enumerate(rows):
        toks=text.split(); phs=[]; disp=[]
        for tk in toks:
            core=re.sub(r'[۔؟،:,.?!]','',tk); tail=''.join(PUN[c] for c in tk if c in PUN)
            if not core: continue
            if re.search(r'[A-Za-z]',core): ph=k.tokenizer.phonemize(core.lower(),'en-us').strip()
            else:
                ph=k.tokenizer.phonemize(core,'ur').strip().replace('ʂ','s')
                if core in LOAN_D: ph=ph.replace('ɖ','d')
            ph=ph.replace('mˈɛɾə','mˈɛtə').replace('mˈiːɾə','mˈɛtə')
            phs.append(ph+tail); disp.append(core)
        ph=' '.join(phs)
        y,_=k.create(ph,voice=voice,speed=speed,lang='hi',is_phonemes=True)
        y=trim(np.asarray(y,dtype=np.float32)); sf.write(os.path.join(d,f'row_{i}.wav'),y,SR)
        dur=len(y)/SR
        meta.append({'i':i,'text':text,'ph':ph,'start':round(t,3),'end':round(t+dur,3),'pause':pause,'speed':speed,'gain':gain})
        wts=[max(1,len(re.sub(r'[.?,:]','',x))) for x in phs]; tot=sum(wts); c=0.
        for w,wt in zip(disp,wts):
            words.append([w,round(t+dur*c/tot,3),round(t+dur*(c+wt)/tot,3)]); c+=wt
        out.append(y); t+=dur
        if i<len(rows)-1: out.append(np.zeros(int(pause*SR),dtype=np.float32)); t+=pause
    wav=np.concatenate(out); raw=os.path.join(d,'vo_raw.wav'); sf.write(raw,wav,SR)
    af=('highpass=f=80,equalizer=f=3200:t=q:w=1.2:g=1.5,acompressor=threshold=-20dB:ratio=2.0:attack=10:release=140:makeup=2,deesser=i=0.3,aecho=0.9:0.85:19|33:0.07|0.04')
    pol=os.path.join(d,'vo_pol.wav'); subprocess.run(['ffmpeg','-y','-v','error','-i',raw,'-af',af,'-ar','48000','-ac','1',pol],check=True)
    y,sr=sf.read(pol); y=y.astype(np.float64); g=np.ones(len(y))
    for m in meta:
        a,b=int((m['start']-.02)*sr),int((m['end']+.04)*sr); g[max(a,0):b]=10**(m['gain']/20)
    k2=int(.02*sr); g=np.convolve(g,np.ones(k2)/k2,mode='same'); y=y*g; pk=np.abs(y).max()
    if pk>.9: y=y*(.9/pk)
    sf.write(os.path.join(d,'vo.wav'),y,sr)
    json.dump(meta,open(os.path.join(d,'vo_lines.json'),'w'),indent=1,ensure_ascii=False)
    json.dump(words,open(os.path.join(d,'vo_words.json'),'w'),ensure_ascii=False)
    print('total %.2fs'%(len(y)/sr))
    for m in meta: print('%6.2f-%6.2f  %s'%(m['start'],m['end'],m['text']))
if __name__=='__main__': main()

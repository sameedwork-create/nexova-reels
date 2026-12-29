#!/usr/bin/env python3
"""Day 34 build: python3 build34.py TAKE_DIR  -> d34/{vo.wav,vo_lines.json,vo_words.json,reel.js,audio2.json}"""
import sys, json, shutil, os, subprocess, numpy as np
take=sys.argv[1]; D='/home/claude/reel/d34'; SR=48000
for f in ['vo.wav','vo_lines.json','vo_words.json']: shutil.copy(f'/home/claude/reel/{take}/{f}',f'{D}/{f}')
W=json.load(open(f'{D}/vo_words.json')); L=json.load(open(f'{D}/vo_lines.json'))
assert len(W)==85,len(W)
ends=[m['end'] for m in L]; starts=[m['start'] for m in L]
PANS=[round(ends[1]+.03,2),round(ends[3]+.03,2),round(ends[4]+.03,2),round(ends[5]+.03,2),round(ends[6]+.03,2)]
CARD=round(ends[7]+.05,2); TOTAL=round(ends[8]+.95,2)
head=open('/home/claude/nexova-reels/tools/hand/reel_src_day22_hand.js').read().split('\n')[:30]
head='\n'.join(head).replace('5400','6480').replace('5200','6280')
head=head.replace('Reel: "REELS GET THE LOWEST REACTION RATE" (Day 2)','Reel: "AD KA CLICK KAHAN JAYE?" (Day 34, Hinglish)')
body=open(f'{D}/body.js').read().replace('__WORDS__',json.dumps(W,ensure_ascii=False)).replace('__TOTAL__',str(TOTAL)).replace('__PANS__',','.join(map(str,PANS))).replace('__CARD__',str(CARD))
open(f'{D}/reel.js','w').write(head+'\n'+body)
# ---- SFX only inside the gaps between rows, spans checked against the word times
lib='/home/claude/reel/sfxlib/wav/'
def rd(p):
    out=subprocess.run(['ffmpeg','-v','error','-i',p,'-f','f32le','-ac','1','-ar',str(SR),'-'],capture_output=True,check=True).stdout
    return np.frombuffer(out,dtype='<f4').astype(np.float64)
def peakpos(wav,mx):
    y=rd(lib+wav)[:int(mx*SR)]; env=np.convolve(np.abs(y),np.ones(int(.01*SR))/int(.01*SR),mode='same'); return float(np.argmax(env))/SR
def place(wav,gap_start,mx,db,fade=.1,pad=.05):
    pp=peakpos(wav,mx); start=gap_start+pad; t=start+pp-.033
    return {'t':round(t,3),'wav':wav,'db':db,'max':mx,'fade':fade,'align':'peak'},(start,start+mx)
sfx=[];spans=[]
wh=['SFX_20_Cinematic_Whooshes_pack_09.wav','SFX_20_Cinematic_Whooshes_pack_11.wav','SFX_20_Cinematic_Whooshes_pack_14.wav']
gap_ends=[ends[1],ends[3],ends[4],ends[5],ends[6]]
for i,ge in enumerate(gap_ends):
    e,sp=place(wh[i%3],ge,.3,-22); sfx.append(e); spans.append(sp)
e,sp=place('SFX_Bass_Impact_FREE_00.wav',ends[7],.3,-17,.2,.05); sfx.append(e); spans.append(sp)
bad=0
for (a,b) in spans:
    for w in W:
        if w[1]<b and w[2]>a: print('OVERLAP sfx %.2f-%.2f with word %s %.2f-%.2f'%(a,b,w[0],w[1],w[2])); bad+=1
print('sfx spans',[(round(a,2),round(b,2)) for a,b in spans],'overlaps',bad)
json.dump({'total':TOTAL,'music':None,'sfx':sfx,'silence':[],'music_duck_db':-14,'sfx_duck_db':-4,'vo_gain':1.0},open(f'{D}/audio2.json','w'),indent=1)
print('TOTAL',TOTAL,'PANS',PANS,'CARD',CARD)

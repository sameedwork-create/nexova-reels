import json
d='/home/claude/reel/d29/'
src=open(d+'reel_src.js').read()
W=json.load(open(d+'vo_words.json')); L=json.load(open(d+'vo_lines.json'))
st=lambda i:L[i]['start']
cuts=[round(st(1)-.35,2),round(st(2)-.35,2),round(st(3)-.35,2),round(st(4)-.35,2),round(st(5)-.35,2),round(L[5]['end']+1.0,2)]
json.dump(cuts,open(d+'cuts.json','w'))
WT=[round(w[1],3) for w in W]
src=src.replace('__WT__',json.dumps(WT)).replace('__CUTS__',json.dumps(cuts))
open(d+'reel.js','w').write(src)
print(cuts, len(WT))

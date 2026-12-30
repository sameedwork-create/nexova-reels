import json
d='/home/claude/reel/d35/'
src=open(d+'reel_src.js').read()
W=json.load(open(d+'vo_words.json')); L=json.load(open(d+'vo_lines.json'))
st=lambda i:L[i]['start']
cuts=[round(st(i)-.35,2) for i in range(1,7)]+[round(L[6]['end']+1.0,2)]
json.dump(cuts,open(d+'cuts.json','w'))
WT=[round(w[1],3) for w in W]
src=src.replace('__WT__',json.dumps(WT)).replace('__CUTS__',json.dumps(cuts))
open(d+'reel.js','w').write(src)
print(cuts,len(WT))

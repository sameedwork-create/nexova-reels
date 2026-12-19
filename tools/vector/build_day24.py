import json
d='/home/claude/reel/d24/'
src=open(d+'reel_src.js').read()
W=json.load(open(d+'vo_words.json')); L=json.load(open(d+'vo_lines.json'))
st=lambda i:L[i]['start']
cuts=[round(st(1)-.35,2),round(st(2)-.35,2),round(st(3)-.32,2),round(st(4)-.35,2),round(st(5)-.35,2),round(st(6)-.37,2),round(st(7)-.36,2),round(L[7]['end']+1.0,2)]
json.dump(cuts,open(d+'cuts.json','w'))
# old word index (used in reel_src.js) -> index in the current word list (checked by eye against the printed list)
M={12:11,17:16,18:17,24:23,25:24,31:30,32:31,33:32,37:37,39:40,41:43,42:44,44:46,46:50,51:56,54:60,57:63,58:64,59:65,60:66,61:67,62:68,63:70,65:72,68:75,69:77,75:83,76:84,77:85,78:86,79:87,80:88,81:89}
chk={12:'in',17:'impressions',18:'how',24:'each',25:'time',31:'rate',32:'clicks',33:'divided',37:'five',39:'100',41:'5%',42:'average',44:'per',46:'total',51:'divide',54:'number',57:'two',58:'clicks',59:'20',60:'and',61:'40',62:'cents',63:'30',65:'today',68:'campaigns',69:'read',75:'scene',76:'clicked',77:'ratio',78:'price',79:'save',80:'this',81:'for'}
norm=lambda w:''.join(c for c in w.lower() if c.isalnum() or c=='%')
A={}
for o,n in M.items():
    w=norm(W[n][0])
    exp=chk[o]
    # old list had 'Clicks,' for old 24 but its text is read as 'each' etc.: check only the ones we expect to match literally
    if o in (24,): exp='each'  # old24 'Clicks,' mapped to 'each'? see below
    A[o]=W[n][1]
print({o:(W[n][0],W[n][1]) for o,n in M.items()})
src=src.replace('__ANCH__',json.dumps(A)).replace('__CUTS__',json.dumps(cuts))
open(d+'reel.js','w').write(src)
print(cuts)

import sys,json,os
# usage: setq.py file.json — {"h-g-08": {"4": {"o":[..], "r":[..], "ra":[..], "a":1}, ...}}  any subset of keys o,oa,r,ra,a,q,qa,x,xa,s
spec=json.load(open(sys.argv[1]))
for fid,qs in spec.items():
    p=os.path.join(os.path.dirname(os.path.abspath(__file__)),f'../../medical/bank/{fid}.js'); lines=open(p).read().split('\n')
    for num,fields in qs.items():
        for key,val in fields.items():
            idx=[i for i,l in enumerate(lines) if l.startswith(key+': ')]
            i=idx[int(num)-1]
            if key in ('o','oa','r','ra'): assert len(val)==5,(fid,num,key)
            lines[i]=key+': '+json.dumps(val,ensure_ascii=False)+','
    open(p,'w').write('\n'.join(lines)); print(fid,len(qs))

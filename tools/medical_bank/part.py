import sys,re,os
# usage: part.py <chapter-id> <n>  -> set parts: n on that chapter line
cid,n=sys.argv[1],int(sys.argv[2])
p=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../medical/bank/chapters.js'); s=open(p).read().split('\n')
i=[k for k,l in enumerate(s) if f'id: "{cid}"' in l][0]; l=s[i]
l=re.sub(r', parts: \d+','',l); l=l.replace(f'id: "{cid}",',f'id: "{cid}", parts: {n},')
s[i]=l; open(p,'w').write('\n'.join(s)); print(l)

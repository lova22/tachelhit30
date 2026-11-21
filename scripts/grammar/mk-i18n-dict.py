import json,re,sys
TIFR=re.compile(r'(?:[ⴰ-⵿]|⟦g:[^⟧]*⟧)+(?:[\u00a0 ]+(?:[ⴰ-⵿]|⟦g:[^⟧]*⟧)+)*')
def build(unitsfile,modfile,outfile):
    src=list(json.load(open(unitsfile)).keys()); bad=0
    ns={}
    if modfile.endswith('.tsv'):
        rows=[]
        for ln in open(modfile,encoding='utf8').read().split('\n'):
            if not ln.strip() or ln.startswith('#'): continue
            f=ln.split('\t'); assert len(f)==4,('tsv fields',ln[:60])
            rows.append(f)
        assert len(rows)==len(src),('tsv rows',len(rows),len(src))
        for i,(r,s) in enumerate(zip(rows,src),1): assert int(r[0])==i,('tsv idx',r[0],i)
        ns['T']=[tuple(r[1:]) for r in rows]
    else:
        exec(open(modfile,encoding='utf8').read(),ns)
    if 'T' in ns:
        assert all(len(x)==3 for x in ns['T']),'T rows need 3 items'
        ns['EN']=[x[0] for x in ns['T']]; ns['ES']=[x[1] for x in ns['T']]; ns['AR']=[x[2] for x in ns['T']]
    for lang in [l for l in ('EN','ES','AR') if l in ns]:
        L=ns[lang]; assert len(L)==len(src),(lang,len(L),len(src))
        D={}
        for s,t in zip(src,L):
            if t=='=': D[s]=s; continue
            if re.findall(r'\(\d{2,3}\)',s)!=re.findall(r'\(\d{2,3}\)',t): print('NUMDRIFT',lang,repr(s[:50]),'=>',repr(t[:50]))
            runs=TIFR.findall(s)
            ph=sorted(set(int(x) for x in re.findall(r'\{(\d+)\}',t)))
            if ph!=list(range(1,len(runs)+1)): print('MISMATCH',lang,len(runs),ph,repr(s[:70]),'=>',t[:70]); bad+=1; continue
            D[s]=re.sub(r'\{(\d+)\}',lambda m:runs[int(m.group(1))-1],t)
        for k,v in ns.get('OV',{}).items():
            if lang in v: D[k]=v[lang]
        import os
        o=outfile%lang.lower(); old=json.load(open(o,encoding='utf8')) if os.path.exists(o) else {}
        old.update(D); json.dump(old,open(o,'w',encoding='utf8'),ensure_ascii=False,indent=0)
    print('bad',bad)
build(sys.argv[1],sys.argv[2],sys.argv[3])

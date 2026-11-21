#!/usr/bin/env python3
"""Translation layer of the grammar books (French -> en / es / ar).
Everything Amazigh (Tifinagh, transcription, examples) stays as printed; only the French wording is translated.
  i18n.py units  <sections.json> <dict.json> [sid-prefix ...]   -> prints the strings still to translate
  i18n.py build  <book> <lang> <sections.json> <dict.json> <out.sql> [sid-prefix ...]
The dictionary maps a French source string to its translation (one file per book and language, in scripts/grammar/i18n/).
Section titles are stored under the key "title:<sid>"."""
import json,sys,re,os
TIF=re.compile(r'[ⴰ-⵿]+')
def needs(s):
    t=TIF.sub(' ',s); t=re.sub(r'⟦[^⟧]*⟧',' ',t)
    return bool(re.search(r'[A-Za-zÀ-ÿ]{2,}',t))
def units(b):
    t=b['t']
    if t in('p','li','fn'): yield b['x']
    elif t=='tbl':
        for r in b['rows']:
            for c in (r if isinstance(r,list) else [r]): yield c
    elif t=='rt':
        for c in b['cells']:
            for l in c.get('l',[]):
                for s in l: yield s
def sel(S,pref): return [s for s in S if not pref or any(s['id']==p or s['id'].startswith(p+'.') for p in pref)]
SID=''; BI=0; RC=''
def tr(D,s):
    if not needs(s): return s
    if RC and f'{SID}:{BI}:{RC}|{s}' in D: return D[f'{SID}:{BI}:{RC}|{s}']   # table cell override "<sid>:<block>:<row>:<col>|<string>"
    # overrides for homonyms (e.g. "vol" = theft vs flight): key "<sid>:<block index>|<string>" or "<sid>|<string>"
    for k in (f'{SID}:{BI}|{s}',f'{SID}|{s}'):
        if k in D: return D[k]
    return D[s]
def trb(b,D):
    t=b['t']; n=dict(b)
    if t in('p','li','fn'): n['x']=tr(D,b['x'])
    elif t=='tbl':
        global RC
        rows=[]
        for ri,r in enumerate(b['rows']):
            if isinstance(r,list):
                row=[]
                for ci,c in enumerate(r): RC=f'{ri}:{ci}'; row.append(tr(D,c))
                rows.append(row)
            else: RC=''; rows.append(tr(D,r))
        RC=''; n['rows']=rows
    elif t=='rt': n['cells']=[dict(c,l=[[tr(D,s) for s in l] for l in c.get('l',[])]) for c in b['cells']]
    return n
if __name__=='__main__':
    cmd=sys.argv[1]
    if cmd=='units':
        S=json.load(open(sys.argv[2])); D=json.load(open(sys.argv[3])) if os.path.exists(sys.argv[3]) else {}
        out={}
        for s in sel(S,sys.argv[4:]):
            k='title:'+s['id']
            if k not in D: out[k]=s['title']
            for b in s['blocks']:
                for u in units(b):
                    if needs(u) and u not in D: out[u]=''
        print(json.dumps(out,ensure_ascii=False,indent=0)); sys.stderr.write(f'{len(out)} strings to translate\n')
    elif cmd=='build':
        bid,lang,src,dic,out=sys.argv[2:7]; pref=sys.argv[7:]
        S=json.load(open(src)); D=json.load(open(dic))
        q=lambda s:"'"+str(s).replace("'","''")+"'"
        sys.path.insert(0,os.path.dirname(__file__))
        import importlib.util
        spec=importlib.util.spec_from_file_location('bs',os.path.join(os.path.dirname(__file__),'bodyof.py')); bs=importlib.util.module_from_spec(spec); spec.loader.exec_module(bs)
        o=[]; sel_=sel(S,pref)
        o.append(f"DELETE FROM grammar_blocks WHERE book={q(bid)} AND lang={q(lang)} AND sid IN ("+','.join(q(s['id']) for s in sel_)+");")
        for s in sel_:
            SID=s['id']
            if 'title:'+s['id'] in D: o.append(f"UPDATE grammar_sections SET title_{lang}={q(D['title:'+s['id']])} WHERE book={q(bid)} AND sid={q(s['id'])};")
            for j,b in enumerate(s['blocks']):
                BI=j
                o.append(f"INSERT INTO grammar_blocks (book,sid,lang,position,kind,body) VALUES ({q(bid)},{q(s['id'])},{q(lang)},{j},{q(b['t'])},{q(bs.bodyof(trb(b,D)))});")
        open(out,'w',encoding='utf-8').write('\n'.join(o)+'\n'); print(len(o),'statements ->',out)

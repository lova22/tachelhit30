import json,re,sys
P=json.load(open(sys.argv[1])); OUT=sys.argv[2]; OFFSET=int(sys.argv[3]) if len(sys.argv)>3 else 1
first,last=int(sys.argv[4]),int(sys.argv[5])   # body pdf page range (1-based inclusive)
HEAD=re.compile(r'^(\d+(?:\.\d+){1,4})\.?\s+(.{2,120})$')
def txt(l): return ''.join(s for x,s in l['segs']) if len(l['segs'])==1 else None
sections=[];cur=None;blocks=None
PRINTED={}
for p in P:
    for l in p['lines']:
        r=''.join(x for _,x in l['segs']).strip()
        if re.fullmatch(r'\d{1,3}',r) and l['y']>560: PRINTED[p['pdf']]=int(r)
def newsec(num,title,level,page):
    global cur,blocks
    cur={'id':num,'title':title.strip(),'level':level,'page':PRINTED.get(page,page-OFFSET),'blocks':[]};blocks=cur['blocks'];sections.append(cur)
pend_chap=None
for p in P[first-1:last]:
    pn=p['pdf'];L=[l for l in p['lines'] if l['segs'] and ''.join(s for x,s in l['segs']).strip()]
    L=[l for l in L if l['y']>45]                       # running head
    L=[l for l in L if not (re.fullmatch(r'\d{1,3}',''.join(s for x,s in l['segs']).strip()) and l['y']>560)]  # page number
    i=0;para=None;tbl=None;lasty=None
    while i<len(L):
        l=L[i];t=txt(l);raw=''.join(s for x,s in l['segs']).strip()
        # chapter heading
        m=re.fullmatch(r'Chapitre (\d+)',raw)
        if m and l['size']>=13.5:
            title=''.join(s for x,s in L[i+1]['segs']).strip(); i+=1
            newsec(m.group(1),title,1,pn);para=tbl=None;i+=1;continue
        if t and l['bold'] and HEAD.match(t.strip()) and l['size']>=10.5:
            mm=HEAD.match(t.strip());num=mm.group(1);title=re.sub(r'\s+',' ',mm.group(2))
            # headings sometimes wrap to next bold line
            newsec(num,title,num.count('.')+1,pn);para=tbl=None;i+=1;continue
        if cur is None: i+=1;continue
        if l['size']<=10.2:                                   # footnote
            cur['blocks'].append({'t':'fn','x':re.sub(r'\s+',' ',raw)});para=tbl=None;i+=1;continue
        prose=any(len(sg.split())>=5 and not sg.strip().startswith('"') for x,sg in l['segs'])
        if prose and len(l['segs'])>=2:
            l=dict(l);l['segs']=[(l['segs'][0][0],' '.join(sg for x,sg in l['segs']))]
        if len(l['segs'])>=2 and not (l['segs'][0][1].strip().startswith('•')):
            row=[s.strip() for x,s in l['segs']]
            if tbl is None or lasty is None or l['y']-lasty>26:
                tbl={'t':'tbl','rows':[]};cur['blocks'].append(tbl)
            tbl['rows'].append(row);para=None;lasty=l['y'];i+=1;continue
        # single-seg (or bullet) line
        s=re.sub(r'\s+',' ',raw)
        x0=l['segs'][0][0]
        if tbl is not None and x0>=80 and lasty is not None and l['y']-lasty<=26 and ('"' in s or '—' in s):
            tbl['rows'].append([s]);lasty=l['y'];i+=1;continue
        tbl=None
        bullet=s.startswith('•')
        if bullet:
            para={'t':'li','x':s.lstrip('•').strip()};cur['blocks'].append(para)
        else:
            newp = para is None or para['t']!='p' or (x0>=l['segs'][0][0] and x0>=75 and l['size']>=10.5 and lasty is not None and (l['y']-lasty)>0 and x0-57>=15) or (lasty is not None and l['y']-lasty>l['size']*1.9)
            if para is not None and para['t']=='li' and x0>=70 and not bullet: para['x']+=' '+s;lasty=l['y'];i+=1;continue
            if newp or para is None:
                para={'t':'p','x':s};cur['blocks'].append(para)
            else: para['x']+=' '+s
        lasty=l['y'];i+=1
json.dump(sections,open(OUT,'w'),ensure_ascii=False,indent=0)
print(len(sections),'sections;',sum(len(s['blocks']) for s in sections),'blocks')
for s in sections[:12]:print(s['id'],s['level'],s['page'],s['title'][:50],len(s['blocks']))

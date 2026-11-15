import pdfplumber, json, re, sys
# Tifinaghe-IRCAM glyph name by PDF code -> Unicode
NAME2U={'a':'ⴰ','YA':'ⴰ','b':'ⴱ','YAB':'ⴱ','g':'ⴳ','YAG':'ⴳ','aring':'ⴳⵯ','d':'ⴷ','YAD':'ⴷ','adieresis':'ⴹ','YADD':'ⴹ','e':'ⴻ',
'f':'ⴼ','YAF':'ⴼ','k':'ⴽ','YAK':'ⴽ','ae':'ⴽⵯ','h':'ⵀ','YAH':'ⵀ','p':'ⵃ','YAHH':'ⵃ','o':'ⵄ',"YA'":'ⵄ','x':'ⵅ','YAKH':'ⵅ',
'q':'ⵇ','YAQ':'ⵇ','i':'ⵉ','YI':'ⵉ','j':'ⵊ','YAJ':'ⵊ','l':'ⵍ','YAL':'ⵍ','m':'ⵎ','YAM':'ⵎ','n':'ⵏ','YAN':'ⵏ','u':'ⵓ','YOU':'ⵓ',
'r':'ⵔ','YAR':'ⵔ','edieresis':'ⵕ','YARR':'ⵕ','v':'ⵖ','YAGH':'ⵖ','s':'ⵙ','YAS':'ⵙ','atilde':'ⵚ','c':'ⵛ','YACH':'ⵛ','t':'ⵜ','YAT':'ⵜ',
'idieresis':'ⵟ','w':'ⵡ','YAW':'ⵡ','y':'ⵢ','YAY':'ⵢ','z':'ⵣ','Z':'ⵣ','ccedilla':'ⵥ','YAZZ':'ⵥ',
'space':' ','comma':',','period':'.','hyphen':'-','slash':'/','colon':':','parenleft':'(','parenright':')','question':'?','exclam':'!','plus':'+',
'underscore':'_','greater':'>','ellipsis':'…','emdash':'—','one':'1','two':'2','four':'4','bracketleft':'[','bracketright':']',
'oacute':'\x00oacute','ograve':'\x00ograve','Aacute':'\x00Aacute','Ugrave':'\x00Ugrave','germandbls':'\x00germandbls','asciicircum':'','dieresis':''}
DIFF={32:'space',40:'parenleft',41:'parenright',44:'comma',45:'hyphen',46:'period',47:'slash',58:'colon',63:'question',65:'YA',66:'YAB',67:'YACH',68:'YAD',70:'YAF',72:'YAH',73:'YI',76:'YAL',77:'YAM',78:'YAN',79:"YA'",82:'YAR',83:'YAS',84:'YAT',85:'YOU',86:'YAGH',87:'YAW',88:'YAKH',89:'YAY',94:'asciicircum',95:'underscore',128:'YADD',130:'YAZZ',138:'adieresis',139:'atilde',140:'aring',141:'ccedilla',145:'edieresis',149:'idieresis',151:'oacute',152:'ograve',167:'germandbls',190:'ae',201:'ellipsis',231:'Aacute',232:'YARR',244:'Ugrave'}
for i,ch in enumerate('abcdefghijklmnopqrstuvwxyz'):DIFF[97+i]=ch
def tif(ch):
    t=ch['text']
    if len(t)!=1:return '?'
    try:code=t.encode('mac_roman')[0]
    except Exception:return t
    n=DIFF.get(code)
    u=NAME2U.get(n)
    if u is None: return t
    return '⟦g:'+u[1:]+'⟧' if u.startswith('\x00') else u
UNK={}
SUP=dict(zip('0123456789','⁰¹²³⁴⁵⁶⁷⁸⁹'))
def conv(c):
    f=c['fontname']
    if 'Tifinaghe-IRCAM' in f and 'Izuren' not in f:
        r=tif(c)
        if r.startswith('⟦'): UNK[r]=UNK.get(r,0)+1
        return r
    if 'latin-ircam' in f:
        return {'v':'ɣ'}.get(c['text'],c['text'])
    if 'Izuren' in f:
        return {'a':'ⴰ','z':'ⵣ','g':'ⴳ','l':'ⵍ'}.get(c['text'],c['text'])
    return c['text']
def lines(pg,skip=None):
    out=[];cur=[];ct=None
    for c in sorted([c for c in pg.chars if not (skip and id(c) in skip)],key=lambda c:(c['top'],c['x0'])):
        if ct is None or abs(c['top']-ct)>3.2:
            if cur:out.append(cur)
            cur=[c];ct=c['top']
        else:
            cur.append(c)
    if cur:out.append(cur)
    res=[]
    for ln in out:
        ln.sort(key=lambda c:c['x0'])
        mx=max([c['size'] for c in ln if c['text'].strip()] or [0])
        segs=[];s='';last=None;x0=ln[0]['x0']
        prev=None
        for c in ln:
            if last is not None:
                gap=c['x0']-last
                istif=lambda k:'Tifinaghe-IRCAM' in k['fontname']
                brk=gap>11
                if not brk and prev is not None and gap>1.2:
                    if c['text'] in '"“' and istif(prev): brk=True                  # Tifinagh word then its "meaning"
                    elif c['text']=='—' and gap>3: brk=True                           # arrow column
                    elif prev['text']=='>' and gap>3: brk=True
                if brk:
                    segs.append((x0,s));s='';x0=c['x0']
                elif gap>1.2 and prev is not None and prev['text']!=' ' and c['text']!=' ' and prev['fontname']!=c['fontname'] and prev['text'] not in '(' and c['text'] not in ',.;:)':
                    s+=' '
            s+=(SUP[c['text']] if (c['text'] in SUP and mx and c['size']<0.8*mx and 'Tifinaghe' not in c['fontname']) else conv(c));last=c['x1'];prev=c
        segs.append((x0,s))
        sizes=[c['size'] for c in ln if c['text'].strip()]
        bold=sum('Bold' in c['fontname'] for c in ln)>len(ln)/2
        res.append({'y':round(ln[0]['top']),'segs':[(round(x),t) for x,t in segs],'size':round(max(sizes) if sizes else 0,1),'bold':bold})
    return res

class _Pg:
    def __init__(self,chars): self.chars=chars
def ruled_tables(pg,ymin=60,ymax=620):
    """Tables drawn with ruling lines: rebuilt from the printed grid (macro cells with row/col spans)."""
    res=[];skip=set()
    for t in pg.find_tables():
        x0,y0,x1,y1=t.bbox
        if y0<ymin or y1>ymax or len(t.rows)<2: continue
        cells=[c for c in t.cells if c]
        xs=sorted({round(v) for c in cells for v in (c[0],c[2])});ys=sorted({round(v) for c in cells for v in (c[1],c[3])})
        def snap(v,arr):
            return min(range(len(arr)),key=lambda i:abs(arr[i]-v))
        # merge near-equal edges
        def dedup(arr):
            o=[]
            for v in arr:
                if not o or v-o[-1]>2: o.append(v)
            return o
        xs=dedup(xs);ys=dedup(ys)
        out=[]
        for c in cells:
            cc0,cc1,rr0,rr1=snap(c[0],xs),snap(c[2],xs),snap(c[1],ys),snap(c[3],ys)
            if cc1<=cc0 or rr1<=rr0: continue
            inside=[ch for ch in pg.chars if c[0]-1<=(ch['x0']+ch['x1'])/2<=c[2]+1 and c[1]-1<=(ch['top']+ch['bottom'])/2<=c[3]+1]
            for ch in inside: skip.add(id(ch))
            ls=lines(_Pg(inside)) if inside else []
            out.append({'r':rr0,'c':cc0,'rs':rr1-rr0,'cs':cc1-cc0,'l':[[tx.strip() for xx,tx in l['segs'] if tx.strip()] for l in ls]})
        res.append({'y':round(y0),'y1':round(y1),'x0':round(x0),'x1':round(x1),'nr':len(ys)-1,'nc':len(xs)-1,'cells':out})
    return res,skip
if __name__=='__main__':
    pdf=pdfplumber.open(sys.argv[1]);out=[]
    for i,pg in enumerate(pdf.pages):
        try: rt,skip=ruled_tables(pg)
        except Exception as e: rt,skip=[],set()
        out.append({'pdf':i+1,'lines':lines(pg,skip),'rt':rt})
    json.dump(out,open(sys.argv[2],'w'),ensure_ascii=False)
    print(len(out),'pages; unknown glyphs:',UNK)

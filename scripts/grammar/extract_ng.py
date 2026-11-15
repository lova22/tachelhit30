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
def lines(pg):
    chars=[c for c in pg.chars if c['text'].strip()!='' or True]
    chars.sort(key=lambda c:(round(c['top']/3),c['x0']))
    out=[];cur=[];ct=None
    for c in sorted(pg.chars,key=lambda c:(c['top'],c['x0'])):
        if ct is None or abs(c['top']-ct)>3.2:
            if cur:out.append(cur)
            cur=[c];ct=c['top']
        else:
            cur.append(c)
    if cur:out.append(cur)
    res=[]
    for ln in out:
        ln.sort(key=lambda c:c['x0'])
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
            s+=conv(c);last=c['x1'];prev=c
        segs.append((x0,s))
        sizes=[c['size'] for c in ln if c['text'].strip()]
        bold=sum('Bold' in c['fontname'] for c in ln)>len(ln)/2
        res.append({'y':round(ln[0]['top']),'segs':[(round(x),t) for x,t in segs],'size':round(max(sizes) if sizes else 0,1),'bold':bold})
    return res
if __name__=='__main__':
    pdf=pdfplumber.open(sys.argv[1]);out=[]
    for i,pg in enumerate(pdf.pages):
        out.append({'pdf':i+1,'lines':lines(pg)})
    json.dump(out,open(sys.argv[2],'w'),ensure_ascii=False)
    print(len(out),'pages; unknown glyphs:',UNK)

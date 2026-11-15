#!/usr/bin/env python3
"""Build db/grammar-seed/*.sql from parsed section files.  usage: build-seed.py <book id> <title> <authors> <year> <variety> <position> <sections.json> <out.sql> [lang]"""
import json,sys
bid,title,authors,year,variety,pos,src,out=sys.argv[1:9]
lang=sys.argv[9] if len(sys.argv)>9 else 'fr'
S=json.load(open(src))
def bodyof(b):
    t=b['t']
    if t=='tbl': return json.dumps(b['rows'],ensure_ascii=False)
    if t=='rt': return json.dumps({'nr':b['nr'],'nc':b['nc'],'cells':b['cells']},ensure_ascii=False,separators=(',',':'))
    if t=='img': return json.dumps({'src':b['src'],'w':b['w'],'h':b['h']})
    if t=='h': return json.dumps({'x':b['x'],'id':b.get('id')},ensure_ascii=False)
    if t=='a': return b['x']
    if t=='pg': return str(b['x'])+'|'+str(b.get('pdf',''))
    return b['x']
q=lambda s:"'"+str(s).replace("'","''")+"'"
o=[]
if lang=='fr':
    o.append(f"INSERT OR REPLACE INTO grammar_books (id,title,authors,publisher,year,variety,position) VALUES ({q(bid)},{q(title)},{q(authors)},'Institut Royal de la Culture Amazighe (IRCAM)',{year},{q(variety)},{pos});")
    o.append(f"DELETE FROM grammar_blocks WHERE book={q(bid)} AND lang='fr';")
    o.append(f"DELETE FROM grammar_sections WHERE book={q(bid)};")
if lang=='ar':
    o.append(f"DELETE FROM grammar_blocks WHERE book={q(bid)} AND lang='ar';")
for i,s in enumerate(S):
    sid=s['id'];parent='.'.join(sid.split('.')[:-1])
    if lang=='fr':
        o.append(f"INSERT INTO grammar_sections (book,sid,parent,level,position,printed_page,title_fr) VALUES ({q(bid)},{q(sid)},{q(parent)},{s['level']},{i},{s['page']},{q(s['title'])});")
    for j,b in enumerate(s['blocks']):
        body=bodyof(b)
        o.append(f"INSERT INTO grammar_blocks (book,sid,lang,position,kind,body) VALUES ({q(bid)},{q(sid)},{q(lang)},{j},{q(b['t'])},{q(body)});")
open(out,'w',encoding='utf-8').write('\n'.join(o)+'\n')
print(len(o),'statements ->',out)

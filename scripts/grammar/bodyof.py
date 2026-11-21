import json
def bodyof(b):
    t=b['t']
    if t=='tbl': return json.dumps(b['rows'],ensure_ascii=False)
    if t=='rt': return json.dumps({'nr':b['nr'],'nc':b['nc'],'cells':b['cells']},ensure_ascii=False,separators=(',',':'))
    if t=='img': return json.dumps({'src':b['src'],'w':b['w'],'h':b['h']})
    if t=='h': return json.dumps({'x':b['x'],'id':b.get('id')},ensure_ascii=False)
    if t=='a': return b['x']
    if t=='pg': return str(b['x'])+'|'+str(b.get('pdf',''))
    return b['x']

#!/usr/bin/env python3
"""Rebuild /tmp/em_final.json (source for i18n.py, book `em`) from the French seed already loaded in a local D1 sqlite file.
usage: em-export.py <local-d1.sqlite> [out.json]"""
import sqlite3,json,sys
c=sqlite3.connect(sys.argv[1]); out=[]
for sid,lv,pg,t in c.execute("select sid,level,printed_page,title_fr from grammar_sections where book='em' order by position").fetchall():
    bl=[]
    for k,body in c.execute("select kind,body from grammar_blocks where book='em' and lang='fr' and sid=? order by id",(sid,)):
        if k in('p','li','fn'): bl.append({'t':k,'x':body})
        elif k=='tbl': bl.append({'t':k,'rows':json.loads(body)})
        elif k in('rt','img'): d=json.loads(body); d['t']=k; bl.append(d)
        else: bl.append({'t':k,'raw':body})
    out.append({'id':sid,'title':t,'level':lv,'page':pg,'blocks':bl})
json.dump(out,open(sys.argv[2] if len(sys.argv)>2 else '/tmp/em_final.json','w'),ensure_ascii=False)

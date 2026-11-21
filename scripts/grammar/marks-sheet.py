#!/usr/bin/env python3
"""Review sheet for the […] gaps (Tifinagh words the OCR could not read) in the Arabic edition of ng.
  marks-sheet.py out <local.sqlite> marks.csv      -> sheet to fill (column 'tifinagh')
  marks-sheet.py in marks.csv                      -> appends the filled rows to scripts/grammar/ar-fixes.tsv
Then run fix-ar-ocr.py again and apply 010. Leave 'tifinagh' empty for a gap that stays unresolved."""
import sqlite3, re, sys, csv
def ctx(b, i, n=18, side=1):
    s = re.sub(r'⟦i:[^⟧]*⟧', '⟦img⟧', b)
    return s
if sys.argv[1] == 'out':
    db = sqlite3.connect(sys.argv[2]); w = csv.writer(open(sys.argv[3], 'w', newline='', encoding='utf-8-sig'))
    w.writerow(['n', 'pdf_page', 'sid', 'pos', 'k', 'text_before', 'text_after', 'tifinagh', 'old_key'])
    rows = db.execute("select sid,position,kind,body from grammar_blocks where book='ng' and lang='ar' order by cast(sid as int),position").fetchall()
    page = 0; n = 0
    for sid, pos, k, b in rows:
        if k == 'pg': page = int(b.split('|')[1]); continue
        if k not in ('p', 'li', 'fn') or '[…]' not in b: continue
        parts = b.split('[…]')
        for j in range(len(parts) - 1):
            n += 1
            before = ''.join(parts[:j + 1]) if False else parts[j]
            after = parts[j + 1]
            key = parts[j][-14:] + '[…]' + after[:10]
            vis = lambda s: re.sub(r'⟦i:[^⟧]*⟧', '⟦صورة⟧', s)
            w.writerow([n, page, sid, pos, j + 1, vis(parts[j][-50:]), vis(after[:50]), '', key])
    print(n, 'gaps ->', sys.argv[3])
else:
    new = []
    for r in csv.DictReader(open(sys.argv[2], encoding='utf-8-sig')):
        t = r['tifinagh'].strip()
        if t:
            key = r['old_key']; new.append(f"{r['sid']}\t{r['pos']}\t{key}\t{key.replace('[…]', t, 1)}\n")
    open('scripts/grammar/ar-fixes.tsv', 'a', encoding='utf8').writelines(new); print(len(new), 'rows added')

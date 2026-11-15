#!/usr/bin/env python3
"""Turn the extracted IRCAM conjugation data into D1 seed files (db/conjugation-seed/*.sql).
Input folder: the extraction output (conj_tables.json, lessons.json, lesson_tables.json, arabic_index1_status.json, index_amz_fr_ar.json).
Usage: python3 scripts/build-conjugation-seed.py <extraction_dir>
"""
import json, re, sys, os
src = sys.argv[1]
out = os.path.join(os.path.dirname(__file__), '..', 'db', 'conjugation-seed')
os.makedirs(out, exist_ok=True)
J = lambda n: json.load(open(os.path.join(src, n), encoding='utf-8'))
q = lambda s: "'" + str(s).replace("'", "''") + "'"
def write(name, stmts):
    with open(os.path.join(out, name), 'w', encoding='utf-8') as f:
        f.write('\n'.join(stmts) + '\n')
tab = J('conj_tables.json')
st = []
for t in tab['types']:
    pp = t['pdf_pages'][0]
    st.append(f"INSERT OR REPLACE INTO conj_verb_types (type, model_lemma, printed_page, pdf_page) VALUES ({t['type']}, {q(t.get('lemma') or '')}, {pp-1}, {pp});")
st.append("INSERT OR REPLACE INTO conj_verb_types (type, model_lemma, status) VALUES (31, '', 'no_table');")
write('001-types.sql', st)
st = []
for r in tab['records']:
    st.append(f"INSERT INTO conj_forms (type, tense, person, gender, form, pdf_page, status) VALUES ({r['type']}, {q(r['tense'])}, {q(r['person'])}, {q(r['gender'])}, {q(r['form'])}, {r['pdf_page']}, {q(r['status'])});")
write('002-forms.sql', st)
clean = J('idx1_clean.json')   # built by clean_idx1.py from the index + vision-checked Arabic
st = []
for vid, e in enumerate(clean, 1):
    st.append(f"INSERT OR REPLACE INTO conj_verbs (id, lemma, variants, types, printed_page, pdf_page) VALUES ({vid}, {q(e['lemma'])}, {q(e.get('variants',''))}, {q(e['types'])}, {e['printed_page']}, {e['pdf_page']});")
    for s_ in e['senses']:
        n = s_['n']
        if s_['fr']:
            st.append(f"INSERT OR REPLACE INTO conj_verb_gloss (verb_id, lang, sense, gloss, source, status) VALUES ({vid}, 'fr', {n}, {q(s_['fr'])}, 'ircam', {q('check' if e['flags'] else 'extracted')});")
        if s_['ar']:
            st.append(f"INSERT OR REPLACE INTO conj_verb_gloss (verb_id, lang, sense, gloss, source, status) VALUES ({vid}, 'ar', {n}, {q(s_['ar'])}, 'ircam', {q(e['ar_status'])});")
write('003-verbs.sql', st)
st = []
for k, l in enumerate(J('lessons.json')):
    pp = '-'.join(str(x) for x in dict.fromkeys(l['printed_pages']))
    st.append(f"INSERT OR REPLACE INTO conj_lessons (id, position, title_fr, body_fr, printed_pages) VALUES ({l['lesson']}, {k+1}, {q(l['title_fr'])}, {q(l['text'])}, {q(pp)});")
for t in J('lesson_tables.json'):
    st.append(f"INSERT OR REPLACE INTO conj_lesson_tables (id, printed_page, title, data) VALUES ({q(t['id'])}, {t.get('printed_page') or 'NULL'}, {q(t.get('title_fr') or t.get('heading') or '')}, {q(json.dumps(t, ensure_ascii=False))});")
for a in tab.get('anomalies', []):
    st.append(f"INSERT INTO conj_notes (pdf_page, note) VALUES ({a[0]}, {q(a[2])});")
write('004-lessons.sql', st)
print('seed files written to', out)

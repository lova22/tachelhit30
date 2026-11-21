#!/usr/bin/env python3
"""Proofreading pass for the OCR of the Arabic edition (book ng, lang ar).
Reads the blocks from a sqlite file (local D1 with 004 applied), applies the safe rules below and the manual
corrections in ar-fixes.tsv (sid<TAB>position<TAB>old<TAB>new), and writes UPDATE statements.
usage: fix-ar-ocr.py <local.sqlite> <out.sql>"""
import sqlite3, re, sys, collections
db = sqlite3.connect(sys.argv[1]); out = sys.argv[2]
W = re.compile(r'[ء-يٱ-ۓ]+')
rows = db.execute("select sid,position,kind,body from grammar_blocks where book='ng' and lang='ar' order by sid,position").fetchall()
cnt = collections.Counter()
for r in rows:
    if r[2] in ('p', 'li', 'fn'): cnt.update(W.findall(r[3]))
YA = {'التى': 'التي', 'الذى': 'الذي', 'هى': 'هي', 'وهى': 'وهي', 'فهى': 'فهي', 'يلى': 'يلي', 'الفعلى': 'الفعلي', 'الأصلى': 'الأصلي',
      'النفى': 'النفي', 'للنفى': 'للنفي', 'المعجمى': 'المعجمي', 'بيداغوجى': 'بيداغوجي', 'اسمى': 'اسمي', 'فى': 'في', 'اللذان': 'اللذان'}
# nisba adjectives written with final alef maqsura: the word with ي is frequent, the one with ى is not
for w in list(cnt):
    if w.endswith('ى') and len(w) > 3 and cnt[w[:-1] + 'ي'] >= 3 and cnt[w] <= 3: YA[w] = w[:-1] + 'ي'
# whole-word OCR errors found by reading the rare words of the edition (h read as m, doubled letters, comma noise glued to a word)
COMMA = 'قطعا معا دائما أبدا اشتقاقها إيجابيا بأكملها بيداغوجيا بينها تصور ثابتا جزئيا دلالاتها دلالتها شفويا صائتا صحيحا صرفا صرفيا ضروريا ضعف ظاهرا عنها عنهما عموما عددا كتابيا لجنتها لفصلهما لهما متغيراتها مثلا مصحوبا معطوفا نسبيا واحدا ودراستها وعموما يتقدمها بالنحو بمصر والتبغير'.split()
COMMA_M = {'أبدام': 'أبدا', 'تباعام': 'تباعا', 'صامتانم': 'صامتان', 'عنهام': 'عنها', 'هنام': 'هنا', 'قرابةم': 'قرابة', 'متصلام': 'متصلا', 'والعلةم': 'والعلة', 'واللاحقةم': 'واللاحقة', 'الأمازيغيةم': 'الأمازيغية', 'الضميرل': 'الضمير', 'محددةل': 'محددة'}
FIXW = {w + 'ء': w + '،' for w in COMMA}
FIXW.update({k: v + '،' for k, v in COMMA_M.items()})
_PAIRS = """وبمكن=ويمكن أختى=أختي
جلتين=جملتين ففى=ففي الحرقي=الحرفي إحدي=إحدى الحملة=الجملة مباشراء=مباشرا، سخطء=سخط،
الملة=الجملة الجحملة=الجملة حرق=حرفي تكاملى=تكاملي أحماء=أسماء يأني=يأتي نفى=نفي تلى=تلي
الحذر=الجذر الجرد=المجرد الخرف=الحرف الحرق=الحرف ثماثل=تماثل الصائق=الصائتي الصائتق=الصائتي أسفلهم=أسفله، تبتدئٌ=تبتدئ
الاسممي=الاسمي الجذدع=الجذع تقدع=تقدم إلحخ=إلخ ترتيبى=ترتيبي وبمكنه=ويمكنه تحاور=تجاور يجدده=يحدده الفعة=الفئة فثتين=فئتين باستثاء=باستثناء وباستثاء=وباستثناء المنتفصا=المنفصل
أمماء=أسماء جع=جمع بحذه=بهذه بالسبة=بالنسبة بجرد=مجرد بجردة=مجردة بحال=مجال بجاورة=مجاورة للها=لها
التق=التي والق=والتي الظاهرق=الظاهرة الممائل=المماثل بجدها=يحدها فواعد=قواعد لتهجحي=لتهجي متمائلين=متماثلين
ولحت=ولجت التركيي=التركيبي ولمتتاليات=والمتتاليات المترع=المنزع الصائتىق=الصائتي وتمم=وأهم الممائلة=المماثلة فحمت=فخمت لحايدة=المحايدة لفونولجيا=لفونولوجيا
ييتدئ=يبتدئ يبدا=يبدأ تبدا=تبدأ تبداً=تبدأ المبدا=المبدأ مبدا=مبدأ المبتدا=المبتدأ يأحذ=يأخذ يأخحذ=يأخذ تأحذ=تأخذ يدحل=يدخل خحلاله=خلاله وييدو=ويبدو
التفخيي=التفخيم الترتيي=الترتيبي التعجي=التعجب التعحب=التعجب التكسي=التكسير شأنما=شأنها مضموتها=مضمونها بدوتما=بدونها بكوثما=بكونها ذاتما=ذاتها صورتما=صورتها
علاماتما=علاماتها وحدتما=وحدتها فونيماتما=فونيماتها تبيانما=تبيانها لأنما=لأنها فإنما=فإنها نماية=نهاية أنما=أنها أنمما=أنهما ليجات=لهجات تميئة=تهيئة شوليته=شموليته
جربتهما=تجربتهما بترجتنا=بترجمتنا القرا=القراء القرارت=القرارات الاحتلافات=الاختلافات باحتلاف=باختلاف الأمازيغة=الأمازيغية الأدى=الأدنى ثقاقي=ثقافي الفغة=اللغة
اللئغ=اللثغ اللفعول=المفعول اللجدول=الجدول العخصر=العنصر العخصرين=العنصرين الهمدف=الهدف الههمس=الهمس المتنحرف=المنحرف المشخمات=المفخمات المفحمة=المفخمة
الممائلات=المماثلات المزرجيات=المزجيات المدبحة=المدبجة والمدبحة=والمدبجة مدبحة=مدبجة والممائلة=والمماثلة ممائلة=مماثلة بجموعة=مجموعة ججتمعة=مجتمعة مججهور=مجهور
الججرد=الجرد الجحرد=الجرد بجحملة=بجملة الجهور=المجهور جلة=جملة التبثير=التبئير للتبثير=للتبئير تبثير=تبئير التتكير=التنكير والتتكير=والتنكير تتكير=تنكير
التبغير=التبئير تبغير=تبئير الترامن=التزامن اجملة=الجملة المعجمر=المعجمي الظطرف=الظرف سيروة=سيرورة فتأيي=فتأتي وقدتم=وقد_تم إذاكان=إذا_كان أوالتبادل=أو_التبادل
أوالعلة=أو_العلة أوالمكان=أو_المكان أوبديلاتها=أو_بديلاتها أوتفخيم=أو_تفخيم أوصفة=أو_صفة أوضمير=أو_ضمير أوغير=أو_غير"""
FIXW.update(dict(x.split('=') for x in _PAIRS.split()))
for _k in list(FIXW): FIXW[_k] = FIXW[_k].replace('_', ' ')
def fix(t):
    t = re.sub(r'ق[\u064B-\u0652]+(?=\s)', 'في', t)
    t = t.replace('الكلمة الى ', 'الكلمة التي ').replace('خاص بما', 'خاص بها')
    t = t.replace('تبتدئٌ', 'تبتدئ').replace('تُشتق بما', 'تُشتق بها').replace('يُسبق بما', 'يُسبق بها').replace('صيغة الجرد', 'صيغة المجرد')
    t = t.replace('المبتدأً', 'المبتدأ').replace('ومن م ', 'ومن ثم ')
    t = t.replace('ابتداً', 'ابتدأ').replace('يُلجاً', 'يُلجأ').replace('يبدأً', 'يبدأ').replace('تبدأً', 'تبدأ')
    t = t.replace('مبداً', 'مبدأ').replace('المبداً', 'المبدأ').replace('تبداً', 'تبدأ')
    t = re.sub(r'(?<=،) ء(?= )', '', t)
    t = re.sub(r'^(?:\. |© |، |ه )', '• ', t)
    t = W.sub(lambda m: FIXW.get(m.group(0), m.group(0)), t)
    t = W.sub(lambda m: YA.get(m.group(0), m.group(0)), t)
    # » is the Arabic comma misread (the book has no « » quotes); before a full stop it is only noise
    t = re.sub(r'»(?=\.)', '', t)
    t = re.sub(r'\s*»\s*؛', '،', t)
    t = re.sub(r'\s*»', '،', t)
    t = t.replace('؛', '،')  # the book prints commas; every semicolon in the OCR is a misread comma
    t = re.sub(r'(?<=ي)[\u064D\u0650](?=[\s.،:]|$)', '', t)  # stray kasra/kasratan on a final ya (ويأتيٍ)
    t = re.sub(r'،\s*،', '،', t)
    t = re.sub(r'\u064D(?=[\s.،:]|$)', 'ي', t)  # remaining final kasratan = a ya the OCR lost (الزمانٍ)
    # a comma read as a hamza: bالنحوء -> بالنحو،
    def hamza(m):
        w = m.group(0)
        if w.endswith('ء') and cnt.get(w, 0) <= 2 and cnt.get(w[:-1], 0) >= 3: return w[:-1] + '،'
        return w
    t = W.sub(hamza, t)
    t = re.sub(r'،(?=\S)', '، ', t); t = re.sub(r'\s+،', '،', t)
    # Tifinagh words the OCR could not read come out as (c) # and digit runs: mark the gap, the original page is linked
    def junk(m):
        tok = m.group(0)
        if re.fullmatch(r'[(\[\],.،؟:"“”\-]*(?:19|20)\d\d[)\],.،؟:"”]*', tok): return tok
        core = re.sub(r'[©#]+|\d{3,}|(?<=\d)[©#]|[\]\[]|\d*(?=[©#])', '\u0001', tok)
        core = re.sub(r'\u0001+', '\u0001', core)
        return core.replace('\u0001', '[…]')
    parts = re.split(r'(⟦[^⟧]*⟧)', t)
    t = ''.join(x if x.startswith('⟦') else re.sub(r'[^\s⟦⟧]*(?:[©#]|\d{3,})[^\s⟦⟧]*', junk, x) for x in parts)
    t = re.sub(r'(?:\[…\][\s,\-]*){2,}', '[…] ', t)
    t = re.sub(r'\[…\](?=[\u0621-\u064A])', '[…] ', t)
    return t.strip() if False else t
manual = collections.defaultdict(list)
try:
    for l in open('scripts/grammar/ar-fixes.tsv', encoding='utf8'):
        l = l.rstrip('\n')
        if l and not l.startswith('#'):
            sid, pos, old, new = l.split('\t'); manual[(sid, int(pos))].append((old, new))
except FileNotFoundError: pass
q = lambda s: "'" + s.replace("'", "''") + "'"
n = 0; sql = []
for sid, pos, kind, body in rows:
    if kind not in ('p', 'li', 'fn'): continue
    nb = fix(fix(body))  # two passes: some rules depend on the result of others
    for old, new in manual.get((sid, pos), []):
        if old not in nb: print('MISSING', sid, pos, old[:30], file=sys.stderr)
        nb = nb.replace(old, new)
    if nb != body:
        n += 1; sql.append(f"UPDATE grammar_blocks SET body={q(nb)} WHERE book='ng' AND lang='ar' AND sid={q(sid)} AND position={pos};")
open(out, 'w', encoding='utf8').write('\n'.join(sql) + '\n')
print(n, 'blocks changed')

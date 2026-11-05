# Builds public/illus/t1..t10.svg: one calm, flat illustration per Tourist Express lesson, in the site palette.
# Fixed colours (they are used as <img>, so they cannot read CSS variables); designed to sit on both light and dark cards.
import os
IND='#3338B0';DEEP='#151A3C';GOLD='#E8B33A';GOLD2='#F6D98A';TERRA='#C4553A';SOFT='#E9EAFB';CREAM='#FBF0CF';LINE='#C9CDEA';WHITE='#FFFFFF';SKIN='#D9A57B';SKIN2='#B9835C';
def frame(body,accent=GOLD):
    # 480x320 canvas. Soft panel, Amazigh diamond band along the bottom, scene on top.
    diamonds=''.join(f'<path d="M{x} 292l12 12-12 12-12-12z" fill="{IND if i%2==0 else accent}" opacity="{0.9 if i%2==0 else 1}"/>' for i,x in enumerate(range(24,480,24)))
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 320" role="img">
<defs><linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F4F5FD"/><stop offset="1" stop-color="#E3E6F8"/></linearGradient>
<clipPath id="c"><rect width="480" height="320"/></clipPath></defs>
<g clip-path="url(#c)"><rect width="480" height="320" fill="url(#bg)"/>
<circle cx="400" cy="70" r="46" fill="{GOLD2}" opacity=".55"/><circle cx="400" cy="70" r="30" fill="{GOLD}" opacity=".9"/>
<path d="M0 262h480v58H0z" fill="{DEEP}"/><path d="M0 262h480" stroke="{GOLD}" stroke-width="3"/>
{diamonds}
{body}</g></svg>'''
def person(x,y,s=1,body=IND,skin=SKIN,hair=DEEP,arm='down',flip=False):
    t=f'translate({x} {y}) scale({-s if flip else s} {s})'
    a={'down':f'<path d="M-30 -62c-14 18-18 38-16 52" stroke="{body}" stroke-width="16" stroke-linecap="round" fill="none"/><path d="M30 -62c14 18 18 38 16 52" stroke="{body}" stroke-width="16" stroke-linecap="round" fill="none"/>',
       'wave':f'<path d="M-30 -62c-14 18-18 38-16 52" stroke="{body}" stroke-width="16" stroke-linecap="round" fill="none"/><path d="M30 -66c20 -12 34 -34 30 -58" stroke="{body}" stroke-width="16" stroke-linecap="round" fill="none"/><circle cx="60" cy="-128" r="9" fill="{skin}"/>'}[arm]
    return f'<g transform="{t}">{a}<path d="M-34 0v-52c0-18 14-30 34-30s34 12 34 30V0z" fill="{body}"/><rect x="-10" y="-96" width="20" height="16" rx="6" fill="{skin}"/><circle cx="0" cy="-112" r="22" fill="{skin}"/><path d="M-23 -114c0-16 10-26 23-26s23 10 23 26c-8-8-14-10-23-10s-15 2-23 10z" fill="{hair}"/></g>'
def bubble(x,y,w,h,txt,fill=WHITE,ink=DEEP,tail='l'):
    tx=x+18 if tail=='l' else x+w-18
    return f'<g><rect x="{x}" y="{y}" width="{w}" height="{h}" rx="16" fill="{fill}" stroke="{LINE}" stroke-width="2"/><path d="M{tx} {y+h-2}l{-8 if tail=="l" else 8} 16 {24 if tail=="l" else -24} -16z" fill="{fill}" stroke="{LINE}" stroke-width="2"/><rect x="{tx-12}" y="{y+h-6}" width="26" height="8" fill="{fill}"/>{txt}</g>'
S={}
# t1 greetings: two people, each with a bubble carrying the Yaz symbol and a heart-ish smile
S['t1']=frame(person(150,262,1.25,IND,SKIN,DEEP,'wave')+person(330,262,1.25,TERRA,SKIN2,DEEP,'down',True)+
  bubble(84,40,92,64,f'<text x="130" y="86" text-anchor="middle" font-family="Noto Sans Tifinagh,sans-serif" font-size="38" fill="{IND}">ⵣ</text>')+
  bubble(290,64,92,64,f'<path d="M318 94q18 18 36 0" stroke="{TERRA}" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="324" cy="86" r="4" fill="{TERRA}"/><circle cx="348" cy="86" r="4" fill="{TERRA}"/>',tail='r'))
# t2 names: ID badge + map pin
S['t2']=frame(f'<g transform="translate(90 60)"><rect width="210" height="150" rx="18" fill="{WHITE}" stroke="{LINE}" stroke-width="3"/><rect width="210" height="38" rx="18" fill="{IND}"/><rect y="20" width="210" height="18" fill="{IND}"/><circle cx="105" cy="19" r="6" fill="{GOLD}"/><circle cx="52" cy="92" r="26" fill="{SKIN}"/><path d="M26 92c0-18 12-28 26-28s26 10 26 28c-6-6-12-8-26-8s-20 2-26 8z" fill="{DEEP}"/><path d="M16 146c4-22 20-34 36-34s32 12 36 34z" fill="{TERRA}"/><rect x="100" y="70" width="86" height="10" rx="5" fill="{LINE}"/><rect x="100" y="92" width="62" height="10" rx="5" fill="{LINE}"/><text x="186" y="136" text-anchor="end" font-family="Noto Sans Tifinagh,sans-serif" font-size="26" fill="{IND}">ⵣ</text></g>'+
  f'<g transform="translate(330 110)"><path d="M40 0c-26 0-44 18-44 42 0 30 44 74 44 74s44-44 44-74C84 18 66 0 40 0z" fill="{TERRA}"/><circle cx="40" cy="42" r="16" fill="{WHITE}"/></g><ellipse cx="370" cy="236" rx="38" ry="8" fill="{DEEP}" opacity=".18"/>')
# t3 do not understand: big bubble with question mark + ear
S['t3']=frame(f'<g transform="translate(70 40)"><rect width="190" height="130" rx="26" fill="{WHITE}" stroke="{LINE}" stroke-width="3"/><path d="M50 128l-14 40 44-30z" fill="{WHITE}" stroke="{LINE}" stroke-width="3"/><rect x="40" y="118" width="60" height="14" fill="{WHITE}"/><text x="95" y="100" text-anchor="middle" font-family="Georgia,serif" font-weight="700" font-size="92" fill="{IND}">?</text></g>'+
  f'<g transform="translate(340 150)"><path d="M0 40c0-34 20-58 50-58s50 22 50 52c0 26-14 36-26 46-8 8-8 18-20 24-14 6-30-4-30-22" fill="{SKIN}" stroke="{SKIN2}" stroke-width="3"/><path d="M26 30c4-14 16-20 28-16s16 16 8 30c-6 10-14 12-14 24" fill="none" stroke="{SKIN2}" stroke-width="6" stroke-linecap="round"/></g>'+
  f'<g fill="{GOLD}"><circle cx="300" cy="90" r="7"/><circle cx="318" cy="64" r="5"/><circle cx="286" cy="62" r="4"/></g>')
# t4 numbers & money
def coin(x,y,r,t=''):return f'<g><ellipse cx="{x}" cy="{y+6}" rx="{r}" ry="{r*0.3}" fill="{GOLD}"/><ellipse cx="{x}" cy="{y}" rx="{r}" ry="{r*0.3}" fill="{GOLD2}" stroke="{GOLD}" stroke-width="2"/></g>'
S['t4']=frame(
  f'<g transform="translate(60 120) rotate(-6)"><rect width="230" height="120" rx="12" fill="{CREAM}" stroke="{GOLD}" stroke-width="3"/><rect x="12" y="12" width="206" height="96" rx="8" fill="none" stroke="{GOLD}" stroke-width="2" stroke-dasharray="6 6"/><circle cx="115" cy="60" r="32" fill="{IND}"/><text x="115" y="74" text-anchor="middle" font-family="Georgia,serif" font-weight="700" font-size="40" fill="{WHITE}">10</text><text x="30" y="40" font-family="Georgia,serif" font-weight="700" font-size="22" fill="{IND}">1</text><text x="200" y="100" text-anchor="end" font-family="Georgia,serif" font-weight="700" font-size="22" fill="{IND}">5</text></g>'+
  ''.join(coin(360,236-i*12,44) for i in range(5))+f'<text x="360" y="162" text-anchor="middle" font-family="Georgia,serif" font-weight="700" font-size="34" fill="{DEEP}">1 · 2 · 3</text>')
# t5 corner shop: striped awning, shelf, water bottle
aw=''.join(f'<path d="M{70+i*50} 70h50v38q-25 14-50 0z" fill="{IND if i%2==0 else WHITE}"/>' for i in range(6))
S['t5']=frame(f'<rect x="70" y="108" width="300" height="154" fill="{CREAM}"/><rect x="70" y="40" width="300" height="34" rx="6" fill="{TERRA}"/>{aw}<rect x="90" y="150" width="150" height="8" rx="4" fill="{DEEP}"/><rect x="90" y="204" width="150" height="8" rx="4" fill="{DEEP}"/>'+
  ''.join(f'<rect x="{102+i*34}" y="{120}" width="22" height="30" rx="6" fill="{[GOLD,TERRA,IND,GOLD][i%4]}"/>' for i in range(4))+''.join(f'<rect x="{102+i*34}" y="{174}" width="22" height="30" rx="6" fill="{[TERRA,IND,GOLD,TERRA][i%4]}"/>' for i in range(4))+
  f'<g transform="translate(300 150)"><rect x="-4" y="-14" width="24" height="12" rx="3" fill="{DEEP}"/><path d="M-12 0h40v90a10 10 0 0 1-10 10h-20a10 10 0 0 1-10-10z" fill="#BFE3F2" stroke="{IND}" stroke-width="3"/><rect x="-12" y="30" width="40" height="30" fill="{IND}" opacity=".85"/><path d="M-6 10v20" stroke="{WHITE}" stroke-width="4" stroke-linecap="round"/></g>')
# t6 souk: lantern + rug + hanging price tag
S['t6']=frame(f'<path d="M0 262V196q60-30 120 0t120 0 120 0 120 0v66z" fill="{TERRA}" opacity=".9"/><path d="M0 232q60-30 120 0t120 0 120 0 120 0v30H0z" fill="{IND}"/>'+
  f'<path d="M240 20v38" stroke="{DEEP}" stroke-width="4"/><g transform="translate(240 58)"><path d="M-30 0h60l8 20h-76z" fill="{GOLD}"/><path d="M-38 20h76l-4 70q-34 14-68 0z" fill="{GOLD2}" stroke="{GOLD}" stroke-width="3"/>'+''.join(f'<path d="M{x} 26v58" stroke="{GOLD}" stroke-width="3"/>' for x in (-18,0,18))+f'<circle cx="0" cy="58" r="12" fill="{GOLD}"/><path d="M-26 96h52l-8 10h-36z" fill="{GOLD}"/></g>'+
  f'<g transform="translate(70 120) rotate(-8)"><path d="M0 0h96l18 22-18 22H0z" fill="{WHITE}" stroke="{LINE}" stroke-width="3"/><circle cx="14" cy="22" r="5" fill="{LINE}"/><text x="58" y="30" text-anchor="middle" font-family="Georgia,serif" font-weight="700" font-size="24" fill="{TERRA}">%</text></g>'+
  f'<g transform="translate(330 140)"><circle r="40" fill="{WHITE}" stroke="{LINE}" stroke-width="3"/><path d="M-18 6l12 12 24-26" stroke="{IND}" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>')
# t7 directions: signpost
S['t7']=frame(f'<rect x="236" y="40" width="14" height="222" fill="{DEEP}"/><path d="M110 70h120l22 22-22 22H110z" fill="{IND}"/><path d="M370 140H254l-22 22 22 22h116z" fill="{TERRA}"/><path d="M130 92h70m-18-14 18 14-18 14" stroke="{WHITE}" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M350 162h-70m18-14-18 14 18 14" stroke="{WHITE}" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'+
  f'<path d="M60 250c40-20 60-4 96-24s50-44 90-34" stroke="{GOLD}" stroke-width="5" fill="none" stroke-dasharray="2 12" stroke-linecap="round" opacity=".0"/><g transform="translate(110 190)"><path d="M0 0c-20 0-32 14-32 32 0 22 32 54 32 54s32-32 32-54C32 14 20 0 0 0z" fill="{GOLD}"/><circle cy="30" r="11" fill="{WHITE}"/></g><ellipse cx="110" cy="276" rx="26" ry="6" fill="{DEEP}" opacity=".0"/>')
# t8 cafe: tea glass + teapot
S['t8']=frame(f'<g transform="translate(70 110)"><path d="M30 0h90l-8 40c-2 6-6 8-12 8H50c-6 0-10-2-12-8z" fill="none"/><ellipse cx="75" cy="146" rx="90" ry="12" fill="{DEEP}" opacity=".15"/><path d="M60 26a14 14 0 0 1 30 0z" fill="{GOLD}"/><path d="M30 50c0-10 8-18 18-18h54c10 0 18 8 18 18l-10 90H40z" fill="{GOLD2}" stroke="{GOLD}" stroke-width="4"/><path d="M146 66q40 4 30 44" fill="none" stroke="{GOLD}" stroke-width="10" stroke-linecap="round"/><path d="M30 60q-24 6-26 30" fill="none" stroke="{GOLD}" stroke-width="8" stroke-linecap="round"/><path d="M42 84h108M40 108h106" stroke="{GOLD}" stroke-width="4"/></g>'+
  f'<g transform="translate(300 130)"><path d="M0 0h74l-10 110q-1 8-9 8H19q-8 0-9-8z" fill="#F7DE9A" stroke="{TERRA}" stroke-width="4"/><path d="M5 34h64l-6 76H11z" fill="#B7692F" opacity=".75"/><path d="M0 0h74" stroke="{TERRA}" stroke-width="6" stroke-linecap="round"/><path d="M40 -10c-6 8 6 14 0 24" stroke="{IND}" stroke-width="5" fill="none" stroke-linecap="round" opacity=".5"/><path d="M26 -12c-5 7 5 11 0 20" stroke="{IND}" stroke-width="5" fill="none" stroke-linecap="round" opacity=".35"/></g>')
# t9 taxi: side view
S['t9']=frame(f'<path d="M0 250h480" stroke="{DEEP}" stroke-width="0"/><g transform="translate(70 120)"><path d="M10 100V74c0-8 6-14 14-14h24l28-34c4-5 10-8 16-8h92c6 0 12 3 16 8l30 34h22c10 0 16 6 16 16v24z" fill="{GOLD}"/><path d="M88 62l20-26c3-4 7-6 12-6h38v32zM172 62V30h26c5 0 9 2 12 6l22 26z" fill="#CDEBF7" stroke="{DEEP}" stroke-width="3"/><rect x="132" y="-14" width="52" height="20" rx="6" fill="{DEEP}"/><text x="158" y="1" text-anchor="middle" font-family="Georgia,serif" font-weight="700" font-size="14" fill="{GOLD}">TAXI</text><rect x="0" y="86" width="260" height="16" rx="6" fill="{TERRA}"/><circle cx="62" cy="108" r="26" fill="{DEEP}"/><circle cx="62" cy="108" r="11" fill="{LINE}"/><circle cx="206" cy="108" r="26" fill="{DEEP}"/><circle cx="206" cy="108" r="11" fill="{LINE}"/><rect x="238" y="72" width="22" height="12" rx="4" fill="{WHITE}"/></g>'+f'<path d="M30 250h420" stroke="{GOLD}" stroke-width="3" stroke-dasharray="14 10" opacity="0"/>')
# t10 hotel + health: key + cross + bed
S['t10']=frame(f'<g transform="translate(50 150)"><rect x="0" y="56" width="200" height="46" rx="10" fill="{IND}"/><rect x="0" y="30" width="16" height="106" rx="6" fill="{DEEP}"/><rect x="184" y="64" width="16" height="72" rx="6" fill="{DEEP}"/><rect x="24" y="36" width="70" height="28" rx="12" fill="{WHITE}" stroke="{LINE}" stroke-width="3"/><rect x="16" y="64" width="168" height="32" rx="8" fill="{TERRA}"/></g>'+
  f'<g transform="translate(300 80)"><rect width="110" height="110" rx="26" fill="{WHITE}" stroke="{LINE}" stroke-width="3"/><path d="M55 26v58M26 55h58" stroke="{TERRA}" stroke-width="22" stroke-linecap="round"/></g>'+
  f'<g transform="translate(330 215)"><circle cx="16" cy="16" r="16" fill="{GOLD}"/><circle cx="16" cy="16" r="7" fill="{DEEP}"/><path d="M30 16h58v14h-12v12H62V30H30z" fill="{GOLD}" transform="translate(0 -2)"/></g>')
os.makedirs('public/illus',exist_ok=True)
for k,v in S.items(): open(f'public/illus/{k}.svg','w',encoding='utf8').write(v)
print(len(S))

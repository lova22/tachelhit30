var mem={};
var store={get:function(k,d){try{var v=localStorage.getItem('t30c_'+k);return v?JSON.parse(v):d;}catch(e){return k in mem?mem[k]:d;}},
  set:function(k,v){mem[k]=v;try{localStorage.setItem('t30c_'+k,JSON.stringify(v));}catch(e){}}};
function fresh(){return {user:null,plan:null,progress:{},cards:{},xp:0,streak:{n:0,last:''},script:'latin',rate:{},track:'tourist',
  role:'learner',lpage:'home',tpage:'overview',receipts:[],certs:{},activity:{},edits:{},status:{},audioNames:{},welcomed:false,goal:0,placed:null,freeIds:null,editId:'t1',ttrack:'all',acad:null,vlab:'ini',gopen:'g1'};}
/* FREE_MODE: everything is open and no price is shown. Set to false (here AND in functions/_lib/free-mode.js) to bring plans and prices back. */
var FREE_MODE=true;
/* SHOW_ACADEMY: false hides the Standard Amazigh Academy (sa1-sa4, grammar, verb lab) and the Darija bridge (sd). Nothing is deleted; set to true to bring them back. */
var SHOW_ACADEMY=false;
if(!SHOW_ACADEMY){for(var hi=TRACKS.length-1;hi>=0;hi--){if(TRACKS[hi].acad)TRACKS.splice(hi,1);}
  for(var hj=LESSONS.length-1;hj>=0;hj--){var hk=LESSONS[hj].track;if(hk==='sd'||/^sa/.test(hk))LESSONS.splice(hj,1);}
  GRAMMAR.length=0;VERBS.length=0;}
var S=store.get('state',null)||fresh();
freeAccess();
var F=fresh();for(var fk in F){if(!(fk in S))S[fk]=F[fk];}
S.view=S.user?'app':'landing';
if(!trackOf(S.track))S.track='tourist';
if(!SHOW_ACADEMY&&(S.lpage==='grammar'||S.lpage==='verbs'))S.lpage='home';
function save(){var c={};for(var k in S){if(k!=='view')c[k]=S[k];}store.set('state',c);if(typeof queueState==='function')queueState();}
var NOCOLLECT=false; /* editor: skip re-reading the (stale) form once after add/move/remove */
var AUD={}; /* audio URLs: blob URLs (this tab) or /api/audio/<key> (server) */
var REC=null,SERVER_AUDIO=false;
/* Content manager access: decided by the server (/api/me checks the signed-in email against ADMIN_EMAILS). Never stored in the browser. */
var ADMIN=false;
function checkAdmin(){
  if(!(S.user&&S.user.real)){ADMIN=false;return Promise.resolve();}
  return fetch('/api/me',{credentials:'same-origin',cache:'no-store'}).then(function(r){return r.ok?r.json():null;}).then(function(j){
    ADMIN=!!(j&&j.admin);hydrate();if(!ADMIN&&S.role==='teacher'){S.role='learner';}render();}).catch(function(){ADMIN=false;});}
function akey(k){return k.replace(':','_');} /* lessonId:index -> lessonId_index */
try{localStorage.removeItem('t30c_admkey');}catch(e){} /* old builds kept an admin key in the browser; it is no longer used */
/* PUT a recording to the server. Resolves true only if the server answered 200. */
function sendAudio(k,blob){if(!ADMIN)return Promise.resolve(false);
  return fetch('/api/audio/'+akey(k),{method:'PUT',credentials:'same-origin',headers:{'Content-Type':(blob.type||'audio/webm').split(';')[0]},body:blob}).then(function(r){return r.ok;}).catch(function(){return false;});}
/* On load: ask the server which phrases have a recording; learners play them from /api/audio/<key>. */
function loadServerAudio(){fetch('/api/audio').then(function(r){return r.ok?r.json():null;}).then(function(j){if(!j||!j.keys)return;SERVER_AUDIO=j.configured!==false;
  var on={},vers=j.versions||{};
  /* old keys (t1_0) map to t1:p0; new keys (t1_p0) win when both exist */
  j.keys.slice().sort(function(a,b){return (/_\d+$/.test(b)?1:0)-(/_\d+$/.test(a)?1:0);}).forEach(function(n){var m=/^([a-z0-9]+)_([a-z0-9]+)$/.exec(n);if(!m)return;var k=m[1]+':'+(/^\d+$/.test(m[2])?'p'+m[2]:m[2]);on[k]=1;AUD[k]='/api/audio/'+n+(vers[n]?'?v='+vers[n]:'');S.audioNames[k]=S.audioNames[k]||'server';});
  for(var nk in S.audioNames){if(S.audioNames[nk]==='server'&&!on[nk]){delete S.audioNames[nk];}}
  render();}).catch(function(){});}

/* ---------- server: accounts and progress sync ---------- */
var API={cfg:{auth:false}};
var SOCIALS=[['google','Google'],['apple','Apple'],['facebook','Facebook'],['microsoft','Microsoft']];
function api(path,body){var o={credentials:'same-origin',headers:{}};
  if(body!==undefined){o.method='POST';o.headers['Content-Type']='application/json';o.body=JSON.stringify(body);}
  return fetch(path,o).then(function(r){return r.json().catch(function(){return null;}).then(function(j){return {ok:r.ok,status:r.status,data:j};});});}
/* What the member has paid for is decided by the server; the browser only mirrors it. */
function payLive(){var p=API.cfg.pay||{};return !!(p.stripe||p.paypal);}
function payOpen(){var p=API.cfg.pay||{};return !!(p.stripe||p.paypal||p.demo);}
/* Signed in on the real site while no payment method is switched on: show "Coming soon" instead of a checkout that cannot work. */
function comingSoon(){return !!(API.cfg.auth&&S.user&&S.user.real&&!payOpen());}
/* In free mode the app behaves as if the learner owned every plan; the server grants the same (functions/_lib/billing.js). */
function freeAccess(){if(FREE_MODE){S.plan='full';if(!S.acad)S.acad={cycle:'acad_year',since:Date.now(),renews:null};}}
function syncAccess(){
  if(!S.user||!S.user.real)return Promise.resolve();
  return api('/api/access').then(function(r){
    if(!r.ok||!r.data)return;
    S.plan=r.data.plan||null;
    S.acad=r.data.acad?{cycle:r.data.acad.cycle,since:(S.acad&&S.acad.since)||Date.now(),renews:r.data.acad.renews||null}:null;
    freeAccess();save();if(S.view==='app')render();hydrate();
  }).catch(function(){});}
function syncProgress(){
  if(!S.user||!S.user.real)return Promise.resolve();
  return api('/api/progress').then(function(r){
    if(!r.ok||!r.data)return;
    var server={};
    r.data.progress.forEach(function(p){server[p.lesson_id]=p;var l=S.progress[p.lesson_id];
      if(!l||!l.done||(l.score||0)<p.score)S.progress[p.lesson_id]={done:true,score:p.score,at:p.completed_at};});
    var up=[];
    for(var id in S.progress){var l=S.progress[id];if(l.done&&(!server[id]||server[id].score<l.score))up.push({lessonId:id,score:l.score,at:l.at});}
    save();if(S.view==='app')render();
    return up.length?api('/api/progress',{items:up}):null;
  }).catch(function(){});}

/* ---------- study state (cards, certificates, points, streak, activity) follows the member to every device ---------- */
var STATE_KEYS=['cards','certs','activity','rate','xp','streak','goal'],SYNCED=false,PUSHED='',PUSHT=0;
function stateSlice(){var o={};STATE_KEYS.forEach(function(k){o[k]=S[k];});return o;}
function mergeState(a,b){ /* a = this device, b = server; the result keeps the newest card, best certificate and busiest day */
  var o={cards:{},certs:{},activity:{},rate:{},xp:Math.max(a.xp||0,b.xp||0),streak:{n:0,last:''},goal:a.goal||b.goal||0},k;
  [a.cards||{},b.cards||{}].forEach(function(src){for(var k in src){var c=src[k],d=o.cards[k];
    if(!d||(c.at||0)>(d.at||0)||((c.at||0)===(d.at||0)&&(c.box||0)>(d.box||0)))o.cards[k]=c;}});
  [a.certs||{},b.certs||{}].forEach(function(src){for(var k in src){if(!o.certs[k]||src[k].score>o.certs[k].score)o.certs[k]=src[k];}});
  [a.activity||{},b.activity||{}].forEach(function(src){for(k in src){o.activity[k]=Math.max(o.activity[k]||0,src[k]||0);}});
  [a.rate||{},b.rate||{}].forEach(function(src){for(k in src)o.rate[k]=src[k];});
  var sa=a.streak||{n:0,last:''},sb=b.streak||{n:0,last:''};
  o.streak=(dnum(sa.last)>dnum(sb.last)||(sa.last===sb.last&&sa.n>=sb.n))?{n:sa.n||0,last:sa.last||''}:{n:sb.n||0,last:sb.last||''};
  return o;}
function applyState(m){STATE_KEYS.forEach(function(k){S[k]=m[k];});}
function syncState(){
  if(!S.user||!S.user.real)return Promise.resolve();
  return api('/api/state').then(function(r){
    if(!r.ok||!r.data)return;
    var m=r.data.state?mergeState(stateSlice(),r.data.state):stateSlice();
    applyState(m);SYNCED=true;PUSHED=r.data.state&&JSON.stringify(m)===JSON.stringify(r.data.state)?JSON.stringify(m):'';
    save();if(S.view==='app')render();
  }).catch(function(){});}
function queueState(){
  if(!SYNCED||!S.user||!S.user.real)return;
  var cur=JSON.stringify(stateSlice());if(cur===PUSHED)return;
  clearTimeout(PUSHT);PUSHT=setTimeout(function(){
    var body=stateSlice(),str=JSON.stringify(body);
    api('/api/state',{state:body}).then(function(r){if(r.ok)PUSHED=str;}).catch(function(){});},1500);}

/* ---------- content ---------- */
/* Stable phrase ids: pid[i] belongs to vocab[i] and never changes when phrases are reordered or removed. Original content gets p0,p1,... (the old positions, so old recordings keep matching). */
LESSONS.forEach(function(L){if(!L.pid||L.pid.length!==L.vocab.length)L.pid=L.vocab.map(function(v,i){return 'p'+i;});});
function newPid(L,used){var p;do{p='n'+Math.random().toString(36).slice(2,8);}while(used.indexOf(p)>-1);return p;}
var ORIGINAL={};LESSONS.forEach(function(L){ORIGINAL[L.id]=JSON.parse(JSON.stringify(L));});
var BY={};
function applyEdits(){LESSONS.forEach(function(L,i){var o=JSON.parse(JSON.stringify(ORIGINAL[L.id])),e=S.edits[L.id];if(e){for(var k in e)o[k]=e[k];if(e.vocab&&(!e.pid||e.pid.length!==e.vocab.length))o.pid=e.vocab.map(function(v,i){return 'p'+i;});}
  for(var k2 in o)L[k2]=o[k2];BY[L.id]=L;});
  LESSONS.forEach(function(L,i){L.n=LESSONS.filter(function(x,j){return x.track===L.track&&j<=i;}).length;});}
applyEdits();
/* ---------- paid lesson text lives on the server ----------
   The page only carries lesson titles and the free lessons. A member's plan is checked by /api/lesson, /api/lessons
   and /api/ref; these helpers fetch what the member owns. */
var TL={};            /* track -> promise: each track is fetched once */
var REFLOADED=false;
function nv(L){return L.loaded===false?L.nv:L.vocab.length;}
function applyBody(b){var O=ORIGINAL[b.id];if(!O)return;for(var k in b)O[k]=b[k];O.loaded=true;O.nv=O.vocab.length;O.pid=O.vocab.map(function(v,i){return 'p'+i;});}
function ownedFetch(url){return fetch(url,{credentials:'same-origin',cache:'no-store'}).then(function(r){if(!r.ok){var e=new Error('http '+r.status);e.status=r.status;throw e;}return r.json();});}
function loadTrack(t){if(!TL[t]){TL[t]=ownedFetch('/api/lessons?track='+encodeURIComponent(t)).then(function(j){(j.lessons||[]).forEach(applyBody);applyEdits();render();}).catch(function(){delete TL[t];});}return TL[t];}
function ensureLesson(id){var L=BY[id];if(!L)return Promise.reject({status:404});if(L.loaded!==false)return Promise.resolve(L);
  return ownedFetch('/api/lesson/'+encodeURIComponent(id)).then(function(b){applyBody(b);applyEdits();return BY[id];});}
function loadRef(){if(REFLOADED)return;REFLOADED=true;
  ownedFetch('/api/ref').then(function(j){GRAMMAR.forEach(function(g){var x=j.grammar&&j.grammar[g.id];if(x){g.rules=x.rules;if(x.table)g.table=x.table;}});
    VERBS.forEach(function(v){var x=j.verbs&&j.verbs[v.v];if(x){for(var k in x)v[k]=x[k];}});render();}).catch(function(){REFLOADED=false;});}
function hydrate(){if(!(S.user&&S.user.real))return;TRACKS.forEach(function(t){if(ADMIN||ownedTrack(t.id))loadTrack(t.id);});if(ADMIN||S.acad)loadRef();}
function trackLessons(t){return LESSONS.filter(function(L){return L.track===t;});}
function trackOf(id){for(var i=0;i<TRACKS.length;i++)if(TRACKS[i].id===id)return TRACKS[i];}
var PLANS={tourist:{name:'Tourist Express',price:19,was:null,covers:['tourist']},full:{name:'Complete course',price:29,was:49,covers:['tourist','beg','int','adv']}};
function isAcad(t){var x=trackOf(t);return !!(x&&x.acad);}
var COMM=TRACKS.filter(function(t){return !t.acad;}),ACADT=TRACKS.filter(function(t){return t.acad;});
var ACAD_PLANS={acad_month:{name:'Standard Amazigh Academy · monthly',price:12,per:'month'},acad_year:{name:'Standard Amazigh Academy · yearly',price:99,per:'year'}};
function acadCount(){return LESSONS.filter(function(L){return isAcad(L.track);}).length;}
function commCount(){return LESSONS.length-acadCount();}
function planLabel(){if(FREE_MODE)return 'Free access';var a=S.plan?PLANS[S.plan].name:'Free preview';return S.acad?(S.plan?a+' · Academy':'Academy'):a;}
var DEFAULT_FREE=LESSONS.filter(function(L){return L.free;}).map(function(L){return L.id;});
function freeIds(){return S.freeIds||DEFAULT_FREE;}
function isFree(L){return freeIds().indexOf(L.id)>-1;}
function unlocked(L){if(FREE_MODE||isFree(L))return true;if(isAcad(L.track))return !!S.acad;if(!S.plan)return false;return PLANS[S.plan].covers.indexOf(L.track)>-1;}
/* Which tracks the learner sees: only what they own. A free-preview learner (owns nothing) sees the tracks that have free lessons. */
var PCARDS=[['t1','s-salamu εalaykum','Peace be upon you (hello)'],['t2','isminu ...','My name is ...'],['t3','ur fhmġ','I don’t understand'],['t4','εšra','Ten'],['t5','taqrεit n waman','A bottle of water'],['t6','iġla bzzaf','It’s too expensive'],['t7','sir nišan','Go straight'],['t8','l-kas n watay s n-nεnaε','A glass of mint tea'],['t9','bdd ġid εafak','Stop here, please'],['t10','is darun kra n l-bit?','Do you have a room?']];
var LIMG={t1:1,t2:1,t3:1,t4:1,t5:1,t6:1,t7:1,t8:1,t9:1,t10:1}; /* lessons that have an illustration in /illus/<id>.svg; add ids here when new artwork is added */
function pinUrl(c){var u='https://azulamazigh.com/',d='Say "'+c[1]+'" ('+c[2]+') in Tashelhit, the Amazigh language of Souss, Morocco. Free lessons with audio. #Tashelhit #Amazigh #Morocco #LearnLanguages #TravelMorocco';return 'https://www.pinterest.com/pin/create/button/?url='+encodeURIComponent(u+'app/#phrases')+'&media='+encodeURIComponent(u+'pins/'+c[0]+'.png')+'&description='+encodeURIComponent(d);}
function limg(L,cls){return L&&LIMG[L.id]?'<img class="'+cls+'" src="/illus/'+L.id+'.svg" alt="" width="480" height="320" loading="lazy">':'';}
var PICK=null; /* track the learner opened on purpose (e.g. "Try Tifinagh free"); not saved */
function ownedTrack(t){if(FREE_MODE)return true;return isAcad(t)?!!S.acad:(S.plan?PLANS[S.plan].covers.indexOf(t)>-1:false);}
function visibleTracks(){var own=TRACKS.filter(function(t){return ownedTrack(t.id);});if(own.length)return own;
  return TRACKS.filter(function(t){return !t.acad&&trackLessons(t.id).some(isFree);});}
function totalItems(){var n=0;LESSONS.forEach(function(L){n+=nv(L);});return n;}
function audioCount(L){var n=0;L.vocab.forEach(function(v,i){if(S.audioNames[L.id+':'+L.pid[i]])n++;});return n;}
function statusOf(L){return S.status[L.id]||'draft';}

/* ---------- helpers ---------- */
var TMAP={a:'ⴰ',b:'ⴱ',d:'ⴷ','ḍ':'ⴹ',e:'ⴻ',f:'ⴼ',g:'ⴳ',h:'ⵀ','ḥ':'ⵃ',i:'ⵉ',j:'ⵊ',k:'ⴽ',l:'ⵍ',m:'ⵎ',n:'ⵏ',o:'ⵓ',p:'ⵒ',q:'ⵇ',r:'ⵔ','ṛ':'ⵕ',s:'ⵙ','ṣ':'ⵚ','š':'ⵛ',t:'ⵜ','ṭ':'ⵟ',u:'ⵓ',v:'ⵠ',w:'ⵡ',x:'ⵅ',y:'ⵢ',z:'ⵣ','ẓ':'ⵥ','ε':'ⵄ','ġ':'ⵖ',c:'ⵛ','ɣ':'ⵖ','ɛ':'ⵄ','ʷ':'ⵯ'};
function toTif(s){var o='';s=String(s).toLowerCase();for(var i=0;i<s.length;i++){var c=s.charAt(i);if(c==='-'||c==='\''||c==='‟')continue;o+=TMAP[c]||c;}return o;}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
var ACAD=false,AR=false;
function isAr(t){var x=trackOf(t);return !!(x&&x.ar===true);}
function tx(en,ar){return AR?ar:en;}
function snd(v){return AR&&v[3]?v[0]+' · '+v[3]:v[0];}
function ts(latin){if(ACAD){var tt='<span class="tif" lang="zgh">'+esc(toTif(latin))+'</span>';return S.script==='tifinagh'?tt:'<span class="tifa">'+tt+'<span class="lat">'+esc(latin)+'</span></span>';}return S.script==='tifinagh'?'<span class="tif" lang="zgh">'+esc(toTif(latin))+'</span>':esc(latin);}
function srcName(t){return isAr(t)?'Standard Amazigh explained in Arabic, checked against IRCAM (2008)':isAcad(t)?'IRCAM, La nouvelle grammaire de l’amazighe (2008)':'Peace Corps Tashlheet Textbook';}
function $(s,el){return (el||document).querySelector(s);}
function $$(s,el){return Array.prototype.slice.call((el||document).querySelectorAll(s));}
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t;}return a;}
function skel(s){return String(s).toLowerCase().replace(/gh/g,'ġ').replace(/sh/g,'š').replace(/kh/g,'x').replace(/ɣ/g,'g').replace(/[ɛʷⵯ]/g,'').replace(/c/g,'s').normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/ġ/g,'g').replace(/š/g,'s').replace(/[ε3']/g,'').replace(/[^a-zⴰ-⵿]/g,'');}
function dkey(d){d=d||new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();}
function dnum(k){var a=String(k||'').split('-');return a.length===3?new Date(+a[0],+a[1]-1,+a[2]).getTime():0;}
/* A day counts when a lesson is finished or a review card is graded. The streak is shown as 0 once a whole day has been missed. */
function bumpStreak(){var t=dkey();if(S.streak.last!==t){var y=new Date();y.setDate(y.getDate()-1);S.streak.n=(S.streak.last===dkey(y))?S.streak.n+1:1;S.streak.last=t;}}
function streakNow(){var l=S.streak.last;if(!l)return 0;var y=new Date();y.setDate(y.getDate()-1);return(l===dkey()||l===dkey(y))?S.streak.n:0;}
function goalN(){return S.goal>=1&&S.goal<=3?S.goal:1;}
function fmtDate(t){var d=new Date(t);return d.toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'});}
function toast(m){var t=$('#toast');t.textContent=m;t.classList.add('show');clearTimeout(toast.h);toast.h=setTimeout(function(){t.classList.remove('show');},2600);}
var PLAYSVG='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 2l11 6-11 6z"/></svg>';
function playBtn(key){if(!key)return '';var real=key&&AUD[key];return '<button class="play'+(real?' real':'')+'" data-act="play" data-k="'+esc(key||'')+'" aria-label="'+(real?'Play recording':'Play audio (placeholder)')+'">'+PLAYSVG+'</button>';}
function cardKey(L,i){return L.id+':'+L.pid[i];}
function itemOf(key){var p=key.split(':');var L=BY[p[0]];var i=L?L.pid.indexOf(p[1]):-1;return {L:L,v:i>-1?L.vocab[i]:undefined,i:i};}
/* One-time move of old position keys (t1:3) to stable ids (t1:p3) in cards, ratings and recording names. */
function migrateKeys(){var ch=false;['cards','rate','audioNames'].forEach(function(f){var o=S[f];if(!o)return;Object.keys(o).forEach(function(k){var m=/^([a-z0-9]+):(\d+)$/.exec(k);if(m){var nk=m[1]+':p'+m[2];if(!(nk in o))o[nk]=o[k];delete o[k];ch=true;}});});if(ch)save();}
migrateKeys();
function dueCount(){var n=0,now=Date.now();for(var k in S.cards){if(S.cards[k].due<=now&&itemOf(k).v)n++;}return n;}
function doneIn(t){return trackLessons(t).filter(function(L){return S.progress[L.id]&&S.progress[L.id].done;}).length;}
function doneAll(){var n=0;for(var k in S.progress)if(S.progress[k].done)n++;return n;}
/* ---------- export the phrase bank: CSV (Excel/Sheets), Anki text file, print/PDF ---------- */
function bankRows(){var out=[];Object.keys(S.cards).forEach(function(k){var it=itemOf(k);if(!it.v||it.L.letters)return;var T=trackOf(it.L.track);
  out.push({latin:it.v[0],tif:isAcad(it.L.track)||!isAr(it.L.track)?toTif(it.v[0]):'',en:it.v[1],track:T?T.name:it.L.track,lesson:it.L.title,box:S.cards[k].box});});return out;}
function csvCell(x){x=String(x==null?'':x);return /[",\n\r]/.test(x)?'"'+x.replace(/"/g,'""')+'"':x;}
function saveText(name,text,type){var b=new Blob([text],{type:type+';charset=utf-8'}),a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=name;document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove();},500);}
function exportBank(fmt){var rows=bankRows();if(!rows.length){toast('Nothing to export yet. Finish a lesson first.');return;}
  if(fmt==='csv'){saveText('tachelhit30-phrases.csv','\ufeff'+['Tashelhit,Tifinagh,Meaning,Course,Lesson,Box'].concat(rows.map(function(r){return [r.latin,r.tif,r.en,r.track,r.lesson,r.box].map(csvCell).join(',');})).join('\r\n'),'text/csv');}
  else if(fmt==='anki'){saveText('tachelhit30-anki.txt','#separator:tab\n#html:false\n#tags column:3\n'+rows.map(function(r){var t=function(x){return String(x).replace(/[\t\r\n]+/g,' ');};return [t(r.latin),t(r.en+(r.tif?'  ('+r.tif+')':'')),t(r.track).replace(/\s+/g,'_')].join('\t');}).join('\n')+'\n','text/plain');}
  else if(fmt==='print'){var d=document.getElementById('printarea');if(!d){d=document.createElement('div');d.id='printarea';document.body.appendChild(d);}
    d.innerHTML='<h1>Tachelhit 30: my phrases</h1><table><thead><tr><th>Tashelhit</th><th>Tifinagh</th><th>Meaning</th><th>Course</th></tr></thead><tbody>'+rows.map(function(r){return '<tr><td>'+esc(r.latin)+'</td><td lang="zgh">'+esc(r.tif)+'</td><td>'+esc(r.en)+'</td><td>'+esc(r.track)+'</td></tr>';}).join('')+'</tbody></table>';
    window.print();}}
function lc(s){return s.charAt(0).toLowerCase()+s.slice(1);}
function initials(n){return esc((n||'?').slice(0,1).toUpperCase());}
var ICON={home:'<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',book:'<path d="M4 4h6a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H4zM20 4h-6a3 3 0 0 0-3 3v13a2 2 0 0 1 2-2h7z"/>',
  rev:'<path d="M4 4v6h6M20 20v-6h-6"/><path d="M20 10a8 8 0 0 0-14-4L4 10M4 14a8 8 0 0 0 14 4l2-4"/>',words:'<path d="M5 4h14v16l-7-4-7 4z"/>',cert:'<circle cx="12" cy="9" r="5"/><path d="M9 13l-2 8 5-3 5 3-2-8"/>',
  user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',chart:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',list:'<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
  edit:'<path d="M4 20h4L20 8l-4-4L4 16z"/>',people:'<circle cx="9" cy="8" r="3.5"/><path d="M2 20a7 7 0 0 1 14 0M16 4a3.5 3.5 0 0 1 0 7M18 14a6 6 0 0 1 4 6"/>',cash:'<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="3"/>',gram:'<path d="M5 3h11l3 3v15H5z"/><path d="M9 9h6M9 13h6M9 17h4"/>',verb:'<path d="M4 12h10M10 6l6 6-6 6"/><path d="M20 4v16"/>',key:'<rect x="2" y="6" width="20" height="12" rx="2"/><path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M7 14h10"/>',lockI:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2"/>'};
function ico(n){return '<svg viewBox="0 0 24 24" aria-hidden="true">'+ICON[n]+'</svg>';}

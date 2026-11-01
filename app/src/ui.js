/* ---------- chrome ---------- */
function scriptSeg(){return '<div class="role"><span class="lbl">Script</span><div class="seg" role="group" aria-label="Script"><button data-act="script" data-v="latin" aria-pressed="'+(S.script==='latin')+'">Latin</button><button data-act="script" data-v="tifinagh" aria-pressed="'+(S.script==='tifinagh')+'"><span class="tif" lang="zgh">ⵜⵉⴼⵉⵏⴰⵖ</span></button></div></div>';}
var MENU=false;
function topbar(landing){
  var tt=document.documentElement.getAttribute('data-theme');
  var role=(S.user&&ADMIN)?'<div class="role"><span class="lbl">View as</span><div class="seg" role="group" aria-label="View as"><button data-act="role" data-v="learner" aria-pressed="'+(S.role==='learner')+'">Learner</button><button data-act="role" data-v="teacher" aria-pressed="'+(S.role==='teacher')+'">Content manager</button></div></div>':'';
  return '<a class="skip" href="#main">Skip to content</a><header class="bar'+(MENU?' open':'')+'"><button class="brand" data-act="home" aria-label="Tachelhit 30 home"><span class="logo tif" aria-hidden="true">ⵣ</span>Tachelhit 30</button><span class="spacer"></span>'+
    '<nav class="bar-links" id="barlinks" aria-label="Main">'+role+(landing?'':scriptSeg())+
    SITE_NAV.map(function(n){return '<a class="btn btn-sm" href="'+n.href+'">'+n.label+'</a>';}).join('')+
    '<a class="btn btn-sm" href="/dictionary/">Dictionary</a>'+
    (S.user&&ADMIN?'<a class="btn btn-sm" href="/manage/dictionary/">Dictionary manager</a>':'')+
    '<button class="btn btn-sm" data-act="theme" aria-label="Switch light or dark theme">'+(tt==='dark'?'Light':'Dark')+'</button>'+(S.user?'<button class="btn btn-sm" data-act="logout">Sign out</button>':'')+'</nav>'+
    (S.user?'':'<button class="btn btn-sm btn-primary" data-act="signin">Sign in</button>')+
    '<button class="btn btn-sm menu-btn" data-act="menu" aria-expanded="'+MENU+'" aria-controls="barlinks">Menu</button></header>';
}
function footCols(){
  var sv=SITE_NAV.filter(function(n){return n.href==="/tutoring/"||n.href==="/translation/";});
  return '<div class="cols"><div><h4>Learn</h4><a href="/learn/">Courses</a><a href="/app/">Open the course</a></div>'+
    (sv.length?'<div><h4>Services</h4>'+sv.map(function(n){return '<a href="'+n.href+'">'+n.label+'</a>';}).join('')+'</div>':'')+
    '<div><h4>Free tools</h4><a href="/dictionary/">Amazigh dictionary</a><a href="/tools/alphabet/">Tifinagh alphabet</a><a href="/tools/keyboard/">Tifinagh keyboard</a><a href="/tools/converter/">Latin to Tifinagh</a></div>'+
    '<div><h4>About</h4><a href="/about/">About</a><a href="/contact/">Contact</a><a href="/terms/">Terms of use</a><a href="/refunds/">Refund policy</a><a href="/privacy/">Privacy policy</a></div></div>';
}
/* One footer for every signed-in screen (the landing page has its own, with the sources). */
function siteFooter(){return '<footer class="ftr">'+footCols()+'<div>Tachelhit 30 is an independent project.</div></footer>';}
function proto(){if(!API.cfgLoaded||API.cfg.auth)return '';return '<div class="proto"><b>Prototype</b> · Spoken lessons from the Peace Corps Morocco Tashlheet Textbook (2011); Academy lessons follow IRCAM’s grammar of Standard Amazigh (2008). Checkout is simulated; audio plays only for phrases the content manager has recorded.</div>';}
var MOTIF='<svg class="motif" aria-hidden="true"><defs><pattern id="mt" width="32" height="24" patternUnits="userSpaceOnUse"><path d="M16 2L28 12L16 22L4 12Z" style="fill:none;stroke:var(--accent);stroke-width:1.5"/><path d="M16 8L22 12L16 16L10 12Z" style="fill:var(--gold)"/></pattern></defs><rect width="100%" height="24" style="fill:url(#mt)"/></svg>';
function sidebar(items,cur,actName,sub){
  return '<nav class="side" aria-label="Sections"><div class="who"><span class="avatar">'+initials(S.user.name)+'</span><div><b>'+esc(S.user.name)+'</b><span>'+esc(sub)+'</span></div></div>'+
    items.map(function(it){return '<button class="navi" data-act="'+actName+'" data-v="'+it[0]+'"'+(it[0]===cur?' aria-current="page"':'')+'>'+ico(it[2])+esc(it[1])+(it[3]?'<span class="cnt">'+it[3]+'</span>':'')+'</button>';}).join('')+'</nav>';
}

/* ---------- landing + auth ---------- */
var HERO=[['labas, l-ḥamdullah','Fine, thanks be to God','t1'],['mnšk?','How much?','t4'],['l-ḥsab εafak','The bill, please','t8'],['imik s imik','Little by little','a12']];
var heroI=0;
function heroKey(h){var L=BY[h[2]];return L&&L.vocab?lineKey(L,h[0]):'';}
var IC={'plane': '<path d="M3 11l18-7-7 18-2.5-7.5L3 11z"/>', 'chat': '<path d="M4 5h16v11H9l-5 4V5z"/>', 'letters': '<path d="M6 4v16M18 4v16M6 12h12M9 8l-3 4 3 4M15 8l3 4-3 4" />', 'book': '<path d="M4 5a2 2 0 012-2h13v16H6a2 2 0 00-2 2V5zM8 7h7"/>', 'search': '<circle cx="11" cy="11" r="6"/><path d="M20 20l-4.5-4.5"/>', 'globe': '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>', 'key': '<rect x="3" y="7" width="18" height="11" rx="2"/><path d="M7 11h.01M11 11h.01M15 11h.01M8 15h8"/>', 'swap': '<path d="M4 8h14l-3-3M20 16H6l3 3"/>'};function ic(k){return '<svg viewBox="0 0 24 24" aria-hidden="true" class="ic">'+IC[k]+'</svg>';}
function vLanding(){
  var h=HERO[heroI];
  var chips=HERO.map(function(x,i){return '<button class="chip" data-act="hero" data-i="'+i+'" aria-pressed="'+(i===heroI)+'">'+esc(x[1])+'</button>';}).join('');
  var tracks=COMM.map(function(t){var n=trackLessons(t.id).length;return '<div class="card track'+(t.id==='tourist'?' tour':'')+'"><span class="eyebrow">'+esc(t.level)+' · '+n+' lessons</span><h3 class="lvl">'+esc(t.name)+'</h3><p class="muted">'+esc(t.blurb)+'</p></div>';}).join('');
  var syl=COMM.map(function(t){return '<details'+(t.id==='tourist'?' open':'')+'><summary>'+esc(t.name)+' · '+trackLessons(t.id).length+' lessons</summary><ol>'+trackLessons(t.id).map(function(L){return '<li><b style="color:var(--ink)">'+esc(L.title)+'</b>. '+esc(L.can)+' <span class="src">(book pp. '+esc(L.pages)+')</span></li>';}).join('')+'</ol></details>';}).join('');
  var acards=ACADT.map(function(t){return '<div class="card track acad"><span class="eyebrow">'+esc(t.level)+' · '+esc(t.ch)+' · '+trackLessons(t.id).length+' lessons</span><h3 class="lvl">'+esc(t.short)+'</h3><p class="muted">'+esc(t.blurb)+'</p></div>';}).join('');
  var asyl=ACADT.map(function(t){return '<details><summary>'+esc(t.name)+' · '+trackLessons(t.id).length+' lessons</summary><ol>'+trackLessons(t.id).map(function(L){return '<li><b style="color:var(--ink)">'+esc(L.title)+'</b>. '+esc(L.can)+(L.pages?' <span class="src">(grammar pp. '+esc(L.pages)+')</span>':'')+'</li>';}).join('')+'</ol></details>';}).join('');
  var steps=[['Scene','A short dialogue from the book'],['Key phrases','Every word with its meaning'],['Pattern','The grammar point in one line'],['Practice','Eight mixed exercises'],['Say it','Repeat aloud and rate yourself'],['Culture','The book’s cultural note'],['Mission','One real task for today']].map(function(s){return '<li><b>'+s[0]+'</b><span>'+s[1]+'</span></li>';}).join('');
  var paths_old=[
    ['Travelling, or want to chat','Spoken Tashelhit','Start with the 10-lesson Tourist Express: survival phrases for taxis, shops, cafés and hotels. Then go on to Beginner, Intermediate and Advanced.','tracks','See the four levels'],
    ['Read and write Amazigh','Standard Amazigh Academy','Tifinagh first, following the chapters of IRCAM’s grammar. For students, teachers, researchers and the diaspora.','academy','See the Academy'],
    ['I speak Moroccan Arabic','Bridge through Darija','Standard Amazigh explained in Arabic: the 33 letters by their shapes, then everyday situations.','academy','See the bridge course']
  ].map(function(p,i){return '<article class="card path"><span class="eyebrow">'+p[0]+'</span><h3>'+p[1]+'</h3>'+(i===2?'<p lang="ar" dir="rtl" class="arline">دورة بالعربية لمتحدثي الدارجة</p>':'')+'<p class="muted">'+p[2]+'</p><button class="btn" data-act="scroll" data-to="'+p[3]+'">'+p[4]+'</button></article>';}).join('');
  var tools_old=[['/dictionary/','Amazigh dictionary','More than 17,000 words with Tifinagh, French, Arabic and English.'],['/tools/alphabet/','Tifinagh alphabet','All 33 letters with their Latin sounds.'],['/tools/keyboard/','Tifinagh keyboard','Type Tifinagh on any device.'],['/tools/converter/','Latin to Tifinagh','Convert a word or a sentence in one tap.']].map(function(t){return '<a class="card toollink" href="'+t[0]+'"><h3>'+t[1]+'</h3><p class="muted">'+t[2]+'</p></a>';}).join('');
  var faq=[
    ['Can I try the course before paying?','Yes. The free preview has 3 Tourist Express lessons and 2 Beginner lessons, with spaced review, and needs no card.'],
    ['Is Tashelhit the same as Standard Amazigh?','No. Tashelhit is the spoken language of southern Morocco, and the spoken course teaches how people really talk. Standard Amazigh is the standardised form taught in Moroccan schools and used in writing, in Tifinagh. The Academy teaches it.'],
    ['Do I need to know Arabic?','No. The spoken course is in English. The bridge course is in Arabic, for people who already speak Moroccan Arabic (Darija).'],
    ['What are the lessons based on?','The spoken course follows the Peace Corps Morocco Tashlheet Textbook (2011). The Academy follows IRCAM’s La nouvelle grammaire de l’amazighe (2008), with explanations written for this course.'],
    ['Can I get a refund?','The complete course has a 14-day refund. The full terms are on the refund policy page.']
  ].map(function(q){return '<details><summary>'+q[0]+'</summary><p>'+q[1]+'</p></details>';}).join('');

  var cats=[['plane','Travel phrases','Taxis, shops, cafés and hotels','tracks'],['chat','Daily conversation','Greetings, family, numbers','tracks'],['letters','Tifinagh script','The 33 letters, step by step','academy'],['book','Grammar library','IRCAM grammar, explained','academy'],['globe','Via Darija','Explained in Arabic','academy'],['search','Dictionary','17,000+ words','dict']].map(function(c){return '<button class="cat" data-act="'+(c[3]==='dict'?'go':'scroll')+'" data-to="'+(c[3]==='dict'?'/dictionary/':c[3])+'"><span class="cat-ic">'+ic(c[0])+'</span><b>'+c[1]+'</b><span>'+c[2]+'</span></button>';}).join('');
  var tone={tourist:'t-gold',beg:'t-blue',int:'t-terra',adv:'t-ink'};
  var price={tourist:'$19',beg:'in the $29 course',int:'in the $29 course',adv:'in the $29 course'};
  var ccards=COMM.map(function(t){var n=trackLessons(t.id).length;return '<article class="ccard"><div class="cimg '+tone[t.id]+'"><span class="pill">'+esc(t.level)+'</span><span class="cbig">'+esc(t.name)+'</span><span class="cn">'+n+' lessons</span></div><div class="cbody"><p class="muted">'+esc(t.blurb)+'</p><div class="cfoot"><b>'+(t.id==='tourist'?'$19':'$29 for all 48')+'</b><button class="btn btn-sm '+(t.id==='tourist'?'btn-primary':'')+'" data-act="start">'+(t.id==='tourist'?'Start free':'Try free')+'</button></div></div></article>';}).join('');
  var acc=ACADT.map(function(t,i){return '<article class="ccard"><div class="cimg '+(t.ar?'t-terra':'t-ink')+'"><span class="pill">'+esc(t.level)+'</span><span class="cbig">'+esc(t.short)+'</span><span class="cn">'+trackLessons(t.id).length+' lessons · '+esc(t.ch)+'</span></div><div class="cbody"><p class="muted">'+esc(t.blurb)+'</p></div></article>';}).join('');
  var jr=[['1','Pick a path','Spoken Tashelhit, Standard Amazigh, or the Darija bridge.'],['2','Learn in 5 minutes','One scene, key phrases, a pattern, then exercises.'],['3','Say it aloud','Repeat and rate yourself. Hard phrases come back.'],['4','Keep it','Spaced review and a certificate for each level.']].map(function(x){return '<li><span class="jn">'+x[0]+'</span><b>'+x[1]+'</b><span>'+x[2]+'</span></li>';}).join('');
  var first=trackLessons('tourist').slice(0,3);
  var prev=first.map(function(L,i){return '<div class="pl"><span class="pav t'+(i+1)+'">'+(i+1)+'</span><div><b>Lesson '+(i+1)+': '+esc(L.title)+'</b><span>'+esc(L.can)+'</span></div><div class="pbar"><i style="width:'+[66,0,0][i]+'%"></i></div><em>'+[66,0,0][i]+'%</em></div>';}).join('');
  var tools=[['/dictionary/','Amazigh dictionary','More than 17,000 words with Tifinagh, French, Arabic and English.','search'],['/tools/alphabet/','Tifinagh alphabet','All 33 letters with their Latin sounds.','letters'],['/tools/keyboard/','Tifinagh keyboard','Type Tifinagh on any device.','key'],['/tools/converter/','Latin to Tifinagh','Convert a word or a sentence in one tap.','swap']].map(function(t){return '<a class="card toollink" href="'+t[0]+'"><span class="cat-ic">'+ic(t[3])+'</span><h3>'+t[1]+'</h3><p class="muted">'+t[2]+'</p></a>';}).join('');
  return topbar(true)+proto()+'<main id="main">'+
  '<section class="hero2" aria-labelledby="h-hero"><div class="h2l"><span class="kick">Tashelhit for English speakers</span><h1 id="h-hero">From your first trip to <em>real conversations</em></h1>'+
  '<p class="lead">Short, spoken lessons with audio: '+commCount()+' lessons in four levels, then Standard Amazigh in Tifinagh. Built on the Peace Corps Morocco Tashlheet Textbook and IRCAM’s grammar.</p>'+
  '<div class="cta"><button class="btn btn-primary btn-lg" data-act="start">Try 5 lessons free</button><button class="btn btn-lg" data-act="scroll" data-to="courses">Browse courses</button></div>'+
  '<p class="fine">Free preview, no card needed.</p>'+
  '<ul class="kpis"><li><b>'+commCount()+'</b><span>spoken lessons</span></li><li><b>'+acadCount()+'</b><span>Academy lessons</span></li><li><b>17,000+</b><span>dictionary words</span></li></ul></div>'+
  '<div class="h2r"><div class="blob" aria-hidden="true"><span class="tif">ⵣ</span></div>'+
  '<div class="card phrase"><div class="row" style="justify-content:space-between"><span class="eyebrow">Try it: tap a phrase</span>'+scriptSeg()+'</div><div class="chips">'+chips+'</div>'+
  '<div class="word'+(S.script==='tifinagh'?' tif':'')+'"'+(S.script==='tifinagh'?' lang="zgh"':'')+'>'+(S.script==='tifinagh'?esc(toTif(h[0])):esc(h[0]))+'</div>'+
  '<div style="display:flex;align-items:center;gap:12px">'+playBtn(heroKey(h))+'<span style="font-size:1.1rem;font-weight:600">'+esc(h[1])+'</span></div>'+
  '<div class="tip">From lesson “'+esc(BY[h[2]].title)+'” · '+esc(trackOf(BY[h[2]].track).name)+'</div></div>'+
  '<div class="float f1"><span class="tif" lang="zgh">ⴰ</span> 33 letters</div><div class="float f2">Spaced review</div></div></section>'+
  '<section class="section" aria-labelledby="h-cat"><div class="shead"><h2 id="h-cat">What do you want to learn?</h2></div><div class="catgrid">'+cats+'</div></section>'+
  '<section class="section" id="courses" aria-labelledby="h-courses"><div class="shead"><h2 id="h-courses">Spoken Tashelhit courses</h2><button class="btn btn-sm" data-act="scroll" data-to="syllabus">All '+commCount()+' lessons</button></div><div class="ccards" id="tracks">'+ccards+'</div></section>'+
  '<section class="section previewsec" aria-labelledby="h-prev"><div><span class="kick">Inside a course</span><h2 id="h-prev">A clear path, lesson by lesson</h2><p class="lead">Each lesson is a short scene, key phrases, a grammar pattern and practice. You always see where you are.</p><ol class="journey">'+jr+'</ol></div>'+
  '<div class="card plist" aria-label="Preview of the Tourist Express lessons"><div class="ph2"><b>Tourist Express</b><span class="pill">Preview</span></div>'+prev+'</div></section>'+
  '<section class="section" id="syllabus" aria-labelledby="h-syl"><h2 id="h-syl">All '+commCount()+' lessons</h2>'+syl+'</section>'+
  '<section class="section acadband" id="academy" aria-labelledby="h-acad"><span class="acadmark"><span class="tif" lang="zgh" style="font-size:1.2rem">ⵜⴰⵎⴰⵣⵉⵖⵜ</span> Academic programme</span><div class="shead"><h2 id="h-acad">Standard Amazigh Academy</h2></div>'+
  '<p class="lead" style="max-width:760px">For students, teachers, researchers and the diaspora: Standard Amazigh as taught in Moroccan schools, Tifinagh first, following IRCAM’s <i>La nouvelle grammaire de l’amazighe</i>. '+acadCount()+' lessons, a grammar library, a verb lab and an on-screen Tifinagh keyboard. Includes a bridge explained in Arabic for Darija speakers.</p>'+
  '<div class="ccards" id="acadcards">'+acc+'</div><div style="margin-top:14px">'+asyl+'</div>'+
  '<div class="price" style="margin-top:16px"><div class="card stack acad"><h3>Academy monthly</h3><div class="amt">$12<span class="muted" style="font-size:1rem"> / month</span></div><ul><li>All '+acadCount()+' academic lessons</li><li>Grammar library and verb lab</li><li>Cancel any time</li></ul><button class="btn btn-lg" data-act="buy" data-plan="acad_month">Subscribe monthly</button></div>'+
  '<div class="card stack acad hot"><span class="pill gold" style="align-self:flex-start">2 months free</span><h3>Academy yearly</h3><div class="amt">$99<span class="muted" style="font-size:1rem"> / year</span></div><ul><li>Everything in monthly</li><li>Level certificates I–IV</li><li>Schools: ask for group licences</li></ul><button class="btn btn-primary btn-lg" data-act="buy" data-plan="acad_year">Subscribe yearly</button></div>'+
  '<div class="card stack"><h3>Try it free</h3><div class="amt">$0</div><ul><li>Tifinagh lessons I and II</li><li>Grammar chapters 1–2</li><li>Tifinagh keyboard</li></ul><button class="btn btn-lg" data-act="start">Start free</button></div></div></section>'+
  '<section class="section" id="pricing" aria-labelledby="h-price"><div class="shead"><h2 id="h-price">Spoken course: pay once, keep it</h2></div><div class="price">'+
  '<div class="card stack"><h3>Free preview</h3><div class="amt">$0</div><ul><li>3 Tourist Express lessons</li><li>2 Beginner lessons</li><li>Spaced review</li></ul><button class="btn btn-lg" data-act="start">Start free</button></div>'+
  '<div class="card stack"><h3>Tourist Express</h3><div class="amt">$19</div><ul><li>All 10 survival lessons</li><li>Bargaining, taxis, café, hotel, health</li><li>Phrase review on your phone</li></ul><button class="btn btn-lg" data-act="buy" data-plan="tourist">Get Tourist Express</button></div>'+
  '<div class="card stack hot"><span class="pill gold" style="align-self:flex-start">Launch price</span><h3>Complete course</h3><div class="amt">$29 <s>$49</s></div><ul><li>All 48 lessons, 4 tracks</li><li>Final test and certificate per level</li><li>14-day refund</li></ul><button class="btn btn-primary btn-lg" data-act="buy" data-plan="full">Get the complete course</button></div></div></section>'+
  '<section class="section" aria-labelledby="h-tools"><div class="shead"><h2 id="h-tools">Free tools and the dictionary</h2></div><div class="toolgrid">'+tools+'</div></section>'+
  '<section class="section" id="faq" aria-labelledby="h-faq"><h2 id="h-faq">Questions</h2>'+faq+'</section>'+
  '<section class="ctaband" aria-labelledby="h-go"><div><h2 id="h-go">Ready to say your first words?</h2><p class="muted">Five lessons are free. No card needed.</p></div><button class="btn btn-primary btn-lg" data-act="start">Try 5 lessons free</button></section>'+
  '</main>'+
  '<footer class="ftr">'+footCols()+'<div>Sources: Peace Corps Morocco, Tashlheet Textbook (2011); IRCAM, La nouvelle grammaire de l’amazighe (2008). Academy explanations are written for this course; page numbers refer to the grammar.</div></footer>';
}
function vAuth(){
  var real=API.cfg.auth,up=S.authMode!=='in';
  var head=real?(up?'Create your free account':'Welcome back'):'Create your free account';
  var sub=real?(up?'Save your progress and use it on any device.':'Sign in to pick up where you left off.'):'You will get a sign-in link by email. In this prototype, signing in is instant.';
  var fields='<div><label for="em">Email</label><input class="field" id="em" type="email" required placeholder="you@example.com" autocomplete="email"></div>';
  if(real){
    if(up)fields='<div><label for="nm">Name</label><input class="field" id="nm" required placeholder="Your name" autocomplete="name"></div>'+fields;
    fields+='<div><label for="pw">Password</label><input class="field" id="pw" type="password" required minlength="8" placeholder="At least 8 characters" autocomplete="'+(up?'new-password':'current-password')+'"></div>';
  }
  return topbar()+'<div class="stage" style="max-width:420px;margin-top:20px"><div class="card stack"><h2>'+head+'</h2><p class="muted">'+sub+'</p>'+
  (real&&SOCIALS.some(function(s){return API.cfg[s[0]];})?'<div class="stack">'+SOCIALS.filter(function(s){return API.cfg[s[0]];}).map(function(s){return '<button class="btn btn-lg" data-act="social" data-v="'+s[0]+'">'+(up?'Sign up with ':'Sign in with ')+s[1]+'</button>';}).join('')+'</div><div class="muted" style="text-align:center">or use your email</div>':'')+
  '<form id="authform" class="stack">'+fields+
  '<button class="btn btn-primary btn-lg" type="submit">'+(real?(up?'Create account':'Sign in'):'Continue')+'</button></form>'+
  (real?'<button class="btn btn-sm" data-act="authmode">'+(up?'I already have an account':'Create a new account')+'</button>':'')+
  (API.cfg.auth?'':'<button class="btn" data-act="demo">Continue as demo learner</button>')+'</div></div>';
}

/* ---------- learner area ---------- */
var LNAV=[['home','Home','home'],['courses','My courses','book'],['review','Review','rev'],['words','My words','words'],['grammar','Grammar library','gram'],['verbs','Verb lab','verb'],['keyboard','Tifinagh keyboard','key'],['certs','Certificates','cert'],['account','Account','user']];
function vLearner(){
  var vis=visibleTracks();if(S.user&&vis.length&&!vis.some(function(t){return t.id===S.track;})&&PICK!==S.track)S.track=vis[0].id;
  var due=dueCount();
  var items=LNAV.map(function(x){return x[0]==='review'&&due?[x[0],x[1],x[2],due]:x;});
  var p=S.lpage,body=p==='home'?lHome():p==='courses'?lCourses():p==='words'?lWords():p==='certs'?lCerts():p==='grammar'?lGrammar():p==='verbs'?lVerbs():p==='keyboard'?lKeyboard():lAccount();
  return topbar()+'<div class="shell">'+sidebar(items,p,'lnav',planLabel())+'<main class="main">'+body+'</main></div>';
}
function nextIn(t){var ls=trackLessons(t);for(var i=0;i<ls.length;i++){if(!(S.progress[ls[i].id]&&S.progress[ls[i].id].done))return ls[i];}return null;}
function weekStrip(){var out='',now=new Date();var names=['S','M','T','W','T','F','S'];
  for(var i=6;i>=0;i--){var d=new Date(now);d.setDate(now.getDate()-i);var k=dkey(d),on=S.activity[k]>0;
    out+='<div><i class="'+(on?'on':'')+(i===0?' today':'')+'" title="'+(S.activity[k]||0)+' lessons"></i><span>'+names[d.getDay()]+'</span></div>';}
  return '<div class="week">'+out+'</div>';}
function lHome(){
  var t=S.track,T=trackOf(t),nl=nextIn(t),due=dueCount(),lt=0;for(var k in S.activity){if(k===dkey())lt=S.activity[k];}
  var cont=nl?'<div class="card stack"><span class="eyebrow">Continue · '+esc(T.name)+' · lesson '+nl.n+'</span><h2>'+esc(nl.title)+'</h2><p class="muted">By the end you can '+esc(lc(nl.can))+'</p><div class="row"><button class="btn btn-primary btn-lg" data-act="lesson" data-id="'+nl.id+'">'+(unlocked(nl)?'Start lesson':'Unlock')+'</button>'+(nl.pages?'<span class="src">Book pp. '+esc(nl.pages)+'</span>':'')+'</div></div>'
    :'<div class="card stack"><h2>'+esc(T.name)+' complete</h2><p class="muted">Take the final test on the Certificates page, or pick another track.</p><div><button class="btn btn-primary" data-act="lnav" data-v="certs">Go to certificates</button></div></div>';
  var gn=goalN(),reached=lt>=gn;
  var gbtn=[1,2,3].map(function(n){return '<button class="btn btn-sm'+(n===gn?' btn-primary':'')+'" data-act="goal" data-v="'+n+'" aria-pressed="'+(n===gn)+'">'+n+' a day</button>';}).join('');
  var goal='<div class="card stack"><span class="eyebrow">This week</span>'+weekStrip()+'<div class="row"><b class="num" style="font-size:1.3rem">'+lt+' of '+gn+' lesson'+(gn===1?'':'s')+' today</b><span class="muted">'+(reached?'Daily goal reached. Well done!':(streakNow()>0&&S.streak.last!==dkey()?'Finish a lesson or review cards to keep your '+streakNow()+'-day streak.':'Daily goal: '+gn+' lesson'+(gn===1?'':'s')))+'</span></div><div class="bar-track"><div class="bar-fill'+(reached?' good':'')+'" style="width:'+Math.min(100,Math.round(lt/gn*100))+'%"></div></div><div class="row"><span class="muted">Goal:</span>'+gbtn+'</div></div>';
  var tcard=function(x){var ls=trackLessons(x.id),d=doneIn(x.id),pc=Math.round(d/ls.length*100);
    return '<button class="card stack'+(x.acad?' acad':'')+'" style="text-align:left" data-act="opentrack" data-v="'+x.id+'"><span class="eyebrow">'+esc(x.level)+(x.acad&&!S.acad?(trackLessons(x.id).some(isFree)?' · 2 free lessons':' · Academy plan'):'')+'</span><h3>'+esc(x.acad?x.short:x.name)+'</h3><div class="bar-track"><div class="bar-fill" style="width:'+pc+'%"></div></div><span class="src num">'+d+' of '+ls.length+' lessons'+(S.certs[x.id]?' · certified':'')+'</span></button>';};
  var vis=visibleTracks(),vc=COMM.filter(function(x){return vis.indexOf(x)>-1;}),va=ACADT.filter(function(x){return vis.indexOf(x)>-1;});
  var tracks=vc.map(tcard).join(''),atracks=va.map(tcard).join('');
  var acadCard=S.acad?'<div class="card stack acad"><span class="acadmark">Academy</span><h2>Subscribed · '+(S.acad.cycle==='acad_year'?'yearly':'monthly')+'</h2><p class="muted">All '+acadCount()+' academic lessons, the grammar library and the verb lab are open.</p><div class="row"><button class="btn btn-primary" data-act="lnav" data-v="grammar">Grammar library</button><button class="btn" data-act="lnav" data-v="verbs">Verb lab</button></div></div>'
    :'<div class="card stack acad"><span class="acadmark">Academy</span><h2>Standard Amazigh, the academic way</h2><p class="muted">Tifinagh first, IRCAM grammar, '+acadCount()+' lessons. Separate subscription from $12 a month.</p><div class="row"><button class="btn btn-primary" data-act="buy" data-plan="acad_year">See the Academy plans</button><button class="btn" data-act="opentrack" data-v="sa1">Try Tifinagh free</button></div></div>';
  return '<div class="ph"><div class="t"><span class="eyebrow">Learner dashboard</span><h1 style="font-size:clamp(1.8rem,4.5vw,2.5rem);margin-top:4px">Hello, '+esc(S.user.name)+'</h1></div></div>'+
   '<div class="stats"><div class="stat"><b>'+streakNow()+'</b><span>day streak</span></div><div class="stat"><b>'+S.xp+'</b><span>points</span></div><div class="stat"><b>'+Object.keys(S.cards).length+'</b><span>phrases learned</span></div><div class="stat"><b>'+doneAll()+' / '+LESSONS.length+'</b><span>lessons done</span></div></div>'+
   '<div class="grid2">'+cont+goal+'</div>'+
   '<div class="grid2"><div class="card stack"><span class="eyebrow">Review</span><h2>'+due+' card'+(due===1?'':'s')+' due</h2><p class="muted">Five minutes of review keeps phrases from fading.</p><div><button class="btn" data-act="review"'+(Object.keys(S.cards).length?'':' disabled')+'>'+(due?'Review now':'Practice anyway')+'</button></div></div>'+
   (S.plan==='full'?'<div class="card stack"><span class="eyebrow">Your plan</span><h2>Complete course</h2><p class="muted">All '+commCount()+' spoken lessons unlocked.</p></div>':'<div class="card stack"><span class="eyebrow">Your plan</span><h2>'+(S.plan?'Tourist Express':'Free preview')+'</h2><p class="muted">'+(S.plan?'Add Beginner to Advanced: 38 more lessons.':'5 free lessons. Unlock the rest from $19.')+'</p><div><button class="btn btn-primary" data-act="buy" data-plan="'+(S.plan?'full':'')+'">See plans</button></div></div>')+'</div>'+
   acadCard+
   (vc.length?'<h2 style="margin-top:6px">Spoken Tashelhit</h2><div class="grid3">'+tracks+'</div>':'')+
   (va.length?'<h2 style="margin-top:6px"><span class="acadmark" style="display:flex">Academy</span>Standard Amazigh</h2><div class="grid3">'+atracks+'</div>':'');
}
function lCourses(){
  var t=S.track,T=trackOf(t),ls=trackLessons(t);
  var visT=visibleTracks();
  var sg=function(list,lab){list=list.filter(function(x){return visT.indexOf(x)>-1||x.id===t;});if(!list.length)return '';return '<div class="row"><span class="src" style="min-width:132px;font-weight:700">'+lab+'</span><div class="seg" role="group" aria-label="'+lab+'">'+list.map(function(x){return '<button data-act="track" data-v="'+x.id+'" aria-pressed="'+(x.id===t)+'">'+esc(x.acad?x.short:x.name)+'</button>';}).join('')+'</div></div>';};
  var segs='<div class="stack" style="gap:8px">'+sg(COMM,'Spoken Tashelhit')+sg(ACADT,'Standard Amazigh Academy')+'</div>';
  var lockNote=T.acad&&!S.acad?'<div class="lock"><span style="flex:1;min-width:200px"><b>Academy subscription.</b> The first two Tifinagh lessons are free; the rest open with an Academy plan.</span><button class="btn btn-primary btn-sm" data-act="buy" data-plan="acad_year">See plans</button></div>':'';
  var rows=ls.map(function(L){var p=S.progress[L.id],u=unlocked(L);
    var pill=p&&p.done?'<span class="pill done">Done '+p.score+'%</span>':(isFree(L)?'<span class="pill free">Free</span>':(u?'<span class="pill">Unlocked</span>':'<span class="pill">Locked</span>'));
    return '<div class="lrow"><span class="n">'+L.n+'</span><div class="t"><b>'+esc(L.title)+'</b><span class="muted">'+esc(L.can)+(L.pages?' · pp. '+esc(L.pages):'')+'</span></div>'+pill+'<button class="btn btn-sm" data-act="lesson" data-id="'+L.id+'">'+(p&&p.done?'Replay':(u?'Start':'Unlock'))+'</button></div>';}).join('');
  var pc=Math.round(doneIn(t)/ls.length*100);
  var plc=!T.acad?'<div class="card row"><span style="flex:1;min-width:200px"><b>Not sure where to start?</b> <span class="muted">12 quick questions, about 2 minutes'+(S.placed?'. Last result: '+esc(trackOf(S.placed.track).name):'')+'.</span></span><button class="btn btn-sm" data-act="placement">Find my level</button></div>':'';
  var vary='<details class="card"><summary><b>Which Amazigh is this? Tashelhit, Standard Amazigh and the other varieties</b></summary><p class="muted" style="margin-top:8px"><b>Tashelhit</b> (also written Tashelhiyt or Shilha) is the Amazigh language of south-western Morocco: the Souss, the High Atlas and the Anti-Atlas. The spoken courses (Tourist Express to Advanced) teach it, with the spelling of the Peace Corps textbook.</p><p class="muted"><b>Standard Moroccan Amazigh</b> is the written standard defined by IRCAM. It is written in Tifinagh and drawn from Tashelhit, Central Atlas Tamazight and Tarifit, so some words and sounds differ from everyday Tashelhit. The Academy courses teach it.</p><p class="muted"><b>Tarifit</b> (north) and <b>Central Atlas Tamazight</b> are related but have their own words and pronunciation. This site does not teach them separately. If you meet a word that differs, the meaning is usually the same idea said another way.</p><p class="muted">The Darija bridge course explains Standard Amazigh in Arabic for Moroccan Arabic speakers.</p></details>';
  return '<div class="ph"><div class="t"><span class="eyebrow">My courses</span><h1 style="font-size:clamp(1.7rem,4vw,2.3rem);margin-top:4px">'+esc(T.name)+'</h1></div></div>'+segs+plc+vary+
   '<div class="row"><div class="bar-track" style="flex:1"><div class="bar-fill" style="width:'+pc+'%"></div></div><span class="src num">'+doneIn(t)+' / '+ls.length+'</span></div>'+
   lockNote+'<div class="card'+(T.acad?' acad':'')+'"><p class="muted" style="margin-bottom:6px">'+esc(T.blurb)+(T.acad&&!T.ar?' Page numbers refer to IRCAM’s grammar.':'')+'</p>'+(T.review?'<p class="src" style="margin-bottom:10px"><span class="pill gold">Draft</span> Being reviewed before launch.</p>':'')+rows+'</div>';
}
function lWords(){
  var keys=Object.keys(S.cards).filter(function(k){return itemOf(k).v;});
  if(!keys.length)return '<div class="ph"><div class="t"><span class="eyebrow">My words</span><h1 style="font-size:clamp(1.7rem,4vw,2.3rem);margin-top:4px">Your phrase bank</h1></div></div><div class="card stack"><h3>No phrases yet</h3><p class="muted">Every phrase from a finished lesson lands here, with how well you know it and when it comes back for review.</p><div><button class="btn btn-primary" data-act="lnav" data-v="courses">Start a lesson</button></div></div>';
  var now=Date.now();
  var rows=keys.map(function(k){var it=itemOf(k),c=S.cards[k],L=it.L,v=it.v;ACAD=isAcad(L.track);
    var bars='';for(var i=1;i<=5;i++)bars+='<i class="'+(i<=c.box?'on':'')+'"></i>';
    var due=c.due<=now?'<span class="pill warn">Due now</span>':'<span class="src">in '+Math.max(1,Math.round((c.due-now)/86400000))+' d</span>';
    var hay=(v[0]+' '+v[1]+' '+L.title).toLowerCase();
    return '<tr data-hay="'+esc(hay)+'" data-track="'+L.track+'"><td class="wrap"><b>'+(L.letters?'<span class="big-glyph" style="font-size:1.6rem">'+v[1]+'</span>':ts(v[0]))+'</b></td><td class="wrap">'+esc(L.letters?'sound “'+v[0]+'”':v[1])+'</td><td>'+playBtn(k)+'</td><td><span class="strength" title="Box '+c.box+' of 5">'+bars+'</span></td><td>'+due+'</td><td class="wrap src">'+esc(L.title)+'</td></tr>';}).join('');ACAD=false;
  var chips='<div class="chips"><button class="chip" data-act="wfilter" data-v="all" aria-pressed="true">All</button>'+TRACKS.filter(function(t){return keys.some(function(k){return itemOf(k).L.track===t.id;});}).map(function(t){return '<button class="chip" data-act="wfilter" data-v="'+t.id+'" aria-pressed="false">'+esc(t.acad?t.short:t.name)+'</button>';}).join('')+'</div>';
  return '<div class="ph"><div class="t"><span class="eyebrow">My words</span><h1 style="font-size:clamp(1.7rem,4vw,2.3rem);margin-top:4px">Your phrase bank</h1></div><button class="btn btn-primary" data-act="review">Review due phrases</button></div>'+
   '<div class="card row"><span class="muted" style="flex:1;min-width:180px">Take your phrases with you:</span><button class="btn btn-sm" data-act="wexport" data-v="csv">Excel / CSV</button><button class="btn btn-sm" data-act="wexport" data-v="anki">Anki file</button><button class="btn btn-sm" data-act="wexport" data-v="print">Print / PDF</button></div>'+
   '<div class="card stack"><div><label for="wsearch">Search your phrases</label><input class="field" id="wsearch" placeholder="Search in Tashelhit or English" autocomplete="off"></div>'+chips+'<span class="src num" id="wcount">'+keys.length+' phrases</span></div>'+
   '<div class="tablewrap"><table id="wtable"><thead><tr><th>Phrase</th><th>Meaning</th><th>Audio</th><th>Strength</th><th>Next review</th><th>Lesson</th></tr></thead><tbody>'+rows+'</tbody></table></div>';
}
function certCard(t,earned){var T=trackOf(t),c=S.certs[t];
  return '<div class="cert'+(earned?'':' locked')+'">'+(earned?'':'<span class="wm">PREVIEW</span>')+'<div class="z" aria-hidden="true">ⵣ</div><span class="eyebrow">Certificate of completion</span><h3>'+esc(T.name)+' · '+esc(T.level)+'</h3>'+
   '<div class="muted">awarded to</div><div class="name">'+esc(S.user.name)+'</div><div class="muted">for completing all '+trackLessons(t).length+' lessons and the final test of '+(T.acad?'the Standard Amazigh Academy':'Tachelhit 30')+'</div>'+
   '<div class="row" style="justify-content:center;margin-top:14px;gap:24px"><span><b>'+(c?c.score+'%':'—')+'</b><br><span class="src">final test</span></span><span><b>'+(c?fmtDate(c.at):'—')+'</b><br><span class="src">date</span></span></div>'+
   '<p class="src" style="margin-top:12px">'+(T.acad?'Programme following IRCAM, La nouvelle grammaire de l’amazighe (2008)':'Course content based on the Peace Corps Morocco Tashlheet Textbook (2011)')+'</p></div>';}
function lCerts(){
  var blocks=TRACKS.map(function(t){var ls=trackLessons(t.id),d=doneIn(t.id),all=d===ls.length,c=S.certs[t.id];
    var act=c?'<span class="pill ok">Certified</span>':(all?'<button class="btn btn-primary" data-act="test" data-v="'+t.id+'">Take the final test</button>':'<span class="src num">'+(ls.length-d)+' lessons left before the final test</span>');
    return '<div class="card stack"><div class="row"><div style="flex:1;min-width:180px"><span class="eyebrow">'+esc(t.level)+'</span><h3>'+esc(t.name)+'</h3></div>'+act+'</div><div class="bar-track"><div class="bar-fill'+(all?' good':'')+'" style="width:'+Math.round(d/ls.length*100)+'%"></div></div>'+
      '<details><summary>'+(c?'View certificate':'Preview the certificate')+'</summary><div style="margin-top:12px">'+certCard(t.id,!!c)+'</div></details>'+
      (!c&&!all?'<div><button class="btn btn-sm" data-act="test" data-v="'+t.id+'">Try a practice test now</button></div>':'')+'</div>';}).join('');
  return '<div class="ph"><div class="t"><span class="eyebrow">Certificates</span><h1 style="font-size:clamp(1.7rem,4vw,2.3rem);margin-top:4px">Final tests and certificates</h1></div></div>'+
   '<p class="muted">Each track ends with a 12-question test drawn from all its lessons. Score 80% or more to earn the certificate.</p>'+blocks;
}
function lAccount(){
  var rec=S.receipts.length?'<div class="tablewrap"><table><thead><tr><th>Date</th><th>Plan</th><th>Amount</th><th>Paid with</th></tr></thead><tbody>'+S.receipts.map(function(r){return '<tr><td>'+fmtDate(r.at)+'</td><td>'+esc(r.plan)+'</td><td class="num">$'+r.amount+'</td><td>'+esc(r.method)+'</td></tr>';}).join('')+'</tbody></table></div>':'<p class="muted">No purchases yet.</p>';
  return '<div class="ph"><div class="t"><span class="eyebrow">Account</span><h1 style="font-size:clamp(1.7rem,4vw,2.3rem);margin-top:4px">Your account</h1></div></div>'+
   '<div class="card stack"><h3>Profile</h3><form id="profform" class="formgrid"><div><label for="pname">Name on certificates</label><input class="field" id="pname" value="'+esc(S.user.name)+'"></div><div><label for="pemail">Email</label><input class="field" id="pemail" value="'+esc(S.user.email)+'" disabled></div><div style="align-self:end"><button class="btn btn-primary" type="submit">Save profile</button></div></form></div>'+
   '<div class="card stack"><h3>Plan</h3><div class="row"><b style="flex:1">'+(S.plan?PLANS[S.plan].name:'Free preview')+'</b>'+(S.plan==='full'?'<span class="pill ok">All lessons</span>':'<button class="btn btn-primary btn-sm" data-act="buy" data-plan="'+(S.plan?'full':'')+'">Upgrade</button>')+'</div><h3 style="margin-top:6px">Receipts</h3>'+rec+'</div>'+
   '<div class="card stack acad"><h3>Standard Amazigh Academy</h3><div class="row"><b style="flex:1">'+(S.acad?ACAD_PLANS[S.acad.cycle].name+(S.acad.renews?' · renews '+fmtDate(S.acad.renews):' · active'):'Not subscribed')+'</b>'+(S.acad?'<button class="btn btn-sm" data-act="acadcancel">Cancel subscription</button>':'<button class="btn btn-primary btn-sm" data-act="buy" data-plan="acad_year">Subscribe</button>')+'</div><p class="src">Billed by Stripe or PayPal as a recurring subscription in production. Cancelling keeps access to the end of the paid period.</p></div>'+
   '<div class="card stack"><h3>Preferences</h3><div class="row"><span style="flex:1">Default script</span>'+scriptSeg()+'</div></div>'+
   '<div class="card stack"><h3>Session</h3><div class="row"><button class="btn" data-act="logout">Sign out</button>'+(S.user.real?'':'<button class="btn" data-act="reset">Reset demo data</button>')+'</div></div>'+
   (S.user.real?'<div class="card stack"><h3>Your data</h3><p class="src">Download everything we store about you, or delete your account and your learning data. See the <a href="/privacy/">Privacy policy</a>, <a href="/terms/">Terms</a> and <a href="/refunds/">Refund policy</a>.</p><div class="row"><button class="btn" data-act="export">Download my data</button><button class="btn" data-act="delacct">Delete my account</button></div></div>':'');
}

/* ---------- academy tools ---------- */
var KB=[['ⴰ','a'],['ⴱ','b'],['ⴳ','g'],['ⴳⵯ','gʷ'],['ⴷ','d'],['ⴹ','ḍ'],['ⴻ','e'],['ⴼ','f'],['ⴽ','k'],['ⴽⵯ','kʷ'],['ⵀ','h'],['ⵃ','ḥ'],['ⵄ','ɛ'],['ⵅ','x'],['ⵇ','q'],['ⵉ','i'],['ⵊ','j'],['ⵍ','l'],['ⵎ','m'],['ⵏ','n'],['ⵓ','u'],['ⵔ','r'],['ⵕ','ṛ'],['ⵖ','ɣ'],['ⵙ','s'],['ⵚ','ṣ'],['ⵛ','c'],['ⵜ','t'],['ⵟ','ṭ'],['ⵡ','w'],['ⵢ','y'],['ⵣ','z'],['ⵥ','ẓ']];
function kbHTML(target){return '<div class="kbwrap"><div class="kb" role="group" aria-label="Tifinagh keyboard">'+KB.map(function(k){return '<button type="button" data-act="kb" data-t="'+target+'" data-ch="'+k[0]+'" aria-label="'+k[1]+'"><span class="tif" lang="zgh">'+k[0]+'</span><small>'+esc(k[1])+'</small></button>';}).join('')+
  '<button type="button" class="wide" data-act="kbsp" data-t="'+target+'">Space</button><button type="button" class="wide" data-act="kbdel" data-t="'+target+'">Delete</button></div></div>';}
function acadLock(what){return '<div class="lock"><span style="flex:1;min-width:200px"><b>Part of the Academy subscription.</b> '+what+'</span><button class="btn btn-primary btn-sm" data-act="buy" data-plan="acad_year">See Academy plans</button></div>';}
function lGrammar(){
  var chips='<div class="chips">'+GRAMMAR.map(function(g){return '<button class="chip" data-act="gopen" data-v="'+g.id+'" aria-pressed="'+(S.gopen===g.id)+'">'+g.ch+'. '+esc(g.title)+'</button>';}).join('')+'</div>';
  var cards=GRAMMAR.map(function(g){var open=g.free||(!!S.acad&&!!g.rules),body='';
    if(open){ACAD=true;
      var tbl='';if(g.table){if(g.id==='g1'){tbl='<div class="alpha">'+g.table.reduce(function(a,r){return a.concat(r);},[]).filter(Boolean).map(function(c){var p=c.split(' ');return '<div><span class="tif" lang="zgh">'+p[0]+'</span>'+esc(p[1])+'</div>';}).join('')+'</div>';}
        else{tbl='<div class="tablewrap"><table><thead><tr>'+g.table[0].map(function(h){return '<th>'+esc(h)+'</th>';}).join('')+'</tr></thead><tbody>'+g.table.slice(1).map(function(r){return '<tr>'+r.map(function(c,i){return i===0?'<td>'+esc(c)+'</td>':'<td class="wrap">'+(/[a-zɣɛḍṛṣṭẓḥ]/.test(c)?ts(c):esc(c))+'</td>';}).join('')+'</tr>';}).join('')+'</tbody></table></div>';}}
      ACAD=false;
      body='<p>'+esc(g.sum)+'</p><ul class="ruleslist">'+g.rules.map(function(r){return '<li>'+esc(r)+'</li>';}).join('')+'</ul>'+tbl;
    }else if(S.acad)body='<p>'+esc(g.sum)+'</p><p class="muted">Loading the chapter…</p>';
    else body='<p>'+esc(g.sum)+'</p>'+acadLock('The full chapter with its rules and tables opens with a plan.');
    var ls='<div class="row">'+g.lessons.map(function(id){var L=BY[id];return '<button class="btn btn-sm" data-act="lesson" data-id="'+id+'">'+esc(trackOf(L.track).short)+' · '+L.n+'. '+esc(L.title)+'</button>';}).join('')+'</div>';
    return '<div class="card stack acad" id="gr-'+g.id+'"><div class="row"><span class="eyebrow" style="flex:1">Chapter '+g.ch+' · grammar pp. '+esc(g.pages)+'</span>'+(open?(g.free?'<span class="pill free">Free</span>':''):'<span class="pill">Locked</span>')+'</div><h2>'+esc(g.title)+'</h2>'+body+'<span class="src">Practise it in:</span>'+ls+'</div>';}).join('');
  return '<div class="ph"><div class="t"><span class="acadmark">Academy</span><h1 style="font-size:clamp(1.7rem,4vw,2.3rem);margin-top:4px">Grammar library</h1></div></div>'+
   '<p class="muted">One card per chapter of IRCAM’s <i>La nouvelle grammaire de l’amazighe</i> (2008). The summaries and tables are written for this course; page numbers point to the book for the full treatment.</p>'+chips+cards;
}
var PERS=[['I','','ɣ'],['you (sg.)','t','d'],['he','i',''],['she','t',''],['we','n',''],['you (m. pl.)','t','m'],['you (f. pl.)','t','mt'],['they (m.)','','n'],['they (f.)','','nt']];
function vform(stem,pi){var st=Array.isArray(stem)?(pi<=1?stem[0]:stem[1]):stem,pre=PERS[pi][1],suf=PERS[pi][2];
  if(pre==='i'&&/^[aiu]/.test(st))pre='y';
  if(pre==='t'&&st.indexOf('tt')===0)pre='te';
  return (pre+st+suf).replace(/^(.)\1\1/,'$1e$1$1');}
function lVerbs(){
  var V=VERBS.filter(function(x){return x.v===S.vlab;})[0]||VERBS[0];if(!V.free&&!(S.acad&&V.aor))V=VERBS[0];
  var chips='<div class="chips">'+VERBS.map(function(x){var lk=!x.free&&!(S.acad&&x.aor);return '<button class="chip" data-act="vpick" data-v="'+x.v+'" aria-pressed="'+(x.v===V.v)+'">'+esc(x.v)+' · '+esc(x.en)+(lk?' 🔒':'')+'</button>';}).join('')+'</div>';
  ACAD=true;
  var rows=PERS.map(function(p,i){return '<tr><td><b>'+p[0]+'</b></td><td class="wrap">'+ts('ad '+vform(V.aor,i))+'</td><td class="wrap">'+ts(vform(V.acc,i))+'</td><td class="wrap">'+ts('ur '+vform(V.neg,i))+'</td><td class="wrap">'+ts('ar '+vform(V.ina,i))+'</td></tr>';}).join('');
  var vow=/[aiu]$/.test(V.aor),acc3=Array.isArray(V.acc)?V.acc[1]:V.acc,ina=V.ina;
  var imp=[['one person',V.aor],['men',V.aor+(vow?'t':'at')+' / '+V.aor+'m'],['women',V.aor+(vow?'mt':'amt')+' / '+V.aor+'mt'],['keep doing (one person)',ina]];
  var part=(/^[aiu]/.test(acc3)?'y':'i')+acc3+'n';
  var extra='<div class="grid2"><div class="card stack"><h3>Imperative</h3><div class="tablewrap"><table><tbody>'+imp.map(function(r){return '<tr><td>'+esc(r[0])+'</td><td class="wrap">'+r[1].split(' / ').map(function(x){return ts(x);}).join(' · ')+'</td></tr>';}).join('')+'</tbody></table></div></div>'+
    '<div class="card stack"><h3>Participle (accompli)</h3><div class="tablewrap"><table><tbody><tr><td>singular</td><td>'+ts(part)+'</td></tr><tr><td>plural</td><td>'+ts(acc3+'nin')+'</td></tr><tr><td>“who …?”</td><td>'+ts('wi '+part)+'</td></tr></tbody></table></div>'+
    (V.der?'<h3>Derived forms</h3><div class="tablewrap"><table><tbody>'+V.der.map(function(d){return '<tr><td>'+ts(d[0])+'</td><td class="wrap">'+esc(d[1])+'</td></tr>';}).join('')+'</tbody></table></div>':'')+'</div></div>';
  var head='<div class="card stack acad"><div class="vhead"><span class="tif" lang="zgh">'+esc(toTif(V.v))+'</span><div><h2>'+esc(V.v)+'</h2><span class="muted">'+esc(V.en)+' · aorist '+esc(V.aor)+' · accompli '+esc(Array.isArray(V.acc)?V.acc.join(' / '):V.acc)+' · inaccompli '+esc(V.ina)+'</span></div></div>'+
    '<div class="tablewrap"><table><thead><tr><th>Person</th><th>Future · ad + aorist</th><th>Accompli</th><th>Negative · ur + neg. accompli</th><th>Habit · ar + inaccompli</th></tr></thead><tbody>'+rows+'</tbody></table></div>'+
    '<p class="src">Generated from the verb’s four stems and the person endings (grammar pp. 85–96; this verb: pp. '+esc(V.ref)+'). The spelling adds e where t- meets a stem in tt- (tettini) or three identical letters would meet (nenna). Regional forms may differ.</p></div>';
  ACAD=false;
  return '<div class="ph"><div class="t"><span class="acadmark">Academy</span><h1 style="font-size:clamp(1.7rem,4vw,2.3rem);margin-top:4px">Verb lab</h1></div></div>'+
   '<p class="muted">Pick a verb to see it in every person and stem. ini and ffɣ are free; the others open with the Academy.</p>'+chips+head+extra;
}
function lKeyboard(){
  return '<div class="ph"><div class="t"><span class="acadmark">Free tool</span><h1 style="font-size:clamp(1.7rem,4vw,2.3rem);margin-top:4px">Tifinagh keyboard</h1></div></div>'+
   '<div class="card stack"><label for="kbout">Write in Tifinagh</label><textarea class="field tifout" id="kbout" placeholder="ⵜⴰⵎⴰⵣⵉⵖⵜ" spellcheck="false"></textarea>'+kbHTML('kbout')+'<div class="row"><button class="btn btn-primary" data-act="kbcopy">Copy text</button><button class="btn" data-act="kbclear">Clear</button></div></div>'+
   '<div class="card stack"><label for="kblat">Or type IRCAM Latin and read it in Tifinagh</label><input class="field" id="kblat" placeholder="tamaziɣt" autocomplete="off" spellcheck="false"><div class="tifout" id="kbconv" aria-live="polite"></div><p class="src">Use ɣ, ɛ, ḥ, ṛ, ṣ, ṭ, ḍ, ẓ and ʷ from the keyboard above if your device lacks them; c gives ⵛ and x gives ⵅ.</p></div>';
}

/* ---------- content manager area (internal role id: 'teacher') ---------- */
var TNAV=[['overview','Overview','chart'],['lessons','Lessons','list'],['editor','Lesson editor','edit'],['students','Learners','people'],['sales','Sales','cash'],['settings','Course settings','gear']];
var SAMPLE_LEARNERS=[['Emma Clarke','UK','Complete','beg',62,'Today',9],['Lukas Weber','Germany','Tourist Express','tourist',100,'Yesterday',4],['Sofia Ricci','Italy','Complete','int',35,'Today',21],['Noah Martin','France','Free preview','tourist',30,'3 days ago',0],['Hannah Lee','USA','Tourist Express','tourist',70,'Today',6],['Daan de Vries','Netherlands','Complete','tourist',100,'2 days ago',2],['Olivia Brown','Canada','Free preview','beg',15,'1 week ago',0],['Mateo García','Spain','Complete','adv',12,'Today',33],['Yasmine Amrani','Belgium','Academy yearly','sa2',48,'Today',14],['Pierre Laurent','France','Academy monthly','sa1',83,'Yesterday',5],['Aïcha Benali','Canada','Complete + Academy','sa3',22,'Today',27]];
var SAMPLE_SALES=[['21 Oct 2026','Yasmine Amrani','Academy yearly',99,'Stripe · card'],['20 Oct 2026','Pierre Laurent','Academy monthly',12,'PayPal'],['20 Oct 2026','Emma Clarke','Complete course',29,'Stripe · card'],['19 Oct 2026','Hannah Lee','Tourist Express',19,'PayPal'],['18 Oct 2026','Mateo García','Complete course',29,'Stripe · card'],['16 Oct 2026','Lukas Weber','Tourist Express',19,'Stripe · Apple Pay'],['15 Oct 2026','Daan de Vries','Complete course',29,'PayPal'],['12 Oct 2026','Sofia Ricci','Complete course',29,'Stripe · card']];
var SIGNUPS=[['Sep 1',12],['Sep 8',18],['Sep 15',15],['Sep 22',24],['Sep 29',31],['Oct 6',28],['Oct 13',39],['Oct 20',47]];
function vTeacher(){
  var pending=LESSONS.filter(function(L){return statusOf(L)==='review';}).length;
  var items=TNAV.map(function(x){return x[0]==='lessons'&&pending?[x[0],x[1],x[2],pending]:x;});
  var p=S.tpage,body=p==='overview'?tOverview():p==='lessons'?tLessons():p==='editor'?tEditor():p==='students'?tStudents():p==='sales'?tSales():tSettings();
  return topbar()+'<div class="shell">'+sidebar(items,p,'tnav','Content manager')+'<main class="main">'+body+'</main></div>';
}
function chartSVG(){
  var W=560,H=210,l=40,r=16,t=30,b=34,max=50,bw=(W-l-r)/SIGNUPS.length;
  var y=function(v){return t+(H-t-b)*(1-v/max);};
  var grid='';[0,25,50].forEach(function(v){grid+='<line x1="'+l+'" x2="'+(W-r)+'" y1="'+y(v)+'" y2="'+y(v)+'" style="stroke:var(--line)"/><text x="'+(l-8)+'" y="'+(y(v)+4)+'" text-anchor="end" font-size="11" style="fill:var(--muted)">'+v+'</text>';});
  var bars=SIGNUPS.map(function(s,i){var x=l+i*bw+bw*0.18,w=bw*0.64,last=i===SIGNUPS.length-1;
    return '<rect x="'+x+'" y="'+y(s[1])+'" width="'+w+'" height="'+(y(0)-y(s[1]))+'" rx="4" style="fill:var(--accent);opacity:'+(last?1:0.45)+'"/>'+
      '<text x="'+(x+w/2)+'" y="'+(y(s[1])-6)+'" text-anchor="middle" font-size="11" font-weight="'+(last?700:400)+'" style="fill:var(--ink)">'+s[1]+'</text>'+
      '<text x="'+(x+w/2)+'" y="'+(H-12)+'" text-anchor="middle" font-size="11" style="fill:var(--muted)">'+s[0]+'</text>';}).join('');
  return '<svg viewBox="0 0 '+W+' '+H+'" role="img" aria-label="Weekly sign-ups, sample data">'+grid+bars+'</svg>';
}
function tOverview(){
  var ti=totalItems(),ai=0;LESSONS.forEach(function(L){ai+=audioCount(L);});
  var appr=LESSONS.filter(function(L){return statusOf(L)==='approved';}).length,rev=LESSONS.filter(function(L){return statusOf(L)==='review';}).length;
  var todo=LESSONS.filter(function(L){return statusOf(L)!=='approved';}).slice(0,5).map(function(L){var a=audioCount(L);
    return '<div class="lrow"><div class="t"><b>'+esc(L.title)+'</b><span class="muted">'+esc(trackOf(L.track).name)+' · '+a+'/'+nv(L)+' recordings</span></div>'+pillStatus(statusOf(L))+'<button class="btn btn-sm" data-act="edit" data-id="'+L.id+'">Open</button></div>';}).join('');
  return '<div class="ph"><div class="t"><span class="eyebrow">Content manager</span><h1 style="font-size:clamp(1.7rem,4vw,2.4rem);margin-top:4px">Overview</h1></div></div>'+
   '<div class="card stack"><div class="row"><h3 style="flex:1">Course content</h3><span class="src">Live from this prototype</span></div>'+
   '<div class="grid3"><div class="stack"><div class="row"><b class="num" style="font-size:1.5rem">'+ai+' / '+ti+'</b><span class="muted">phrases recorded</span></div><div class="bar-track"><div class="bar-fill" style="width:'+Math.round(ai/ti*100)+'%"></div></div></div>'+
   '<div class="stack"><div class="row"><b class="num" style="font-size:1.5rem">'+appr+' / '+LESSONS.length+'</b><span class="muted">lessons approved by a native speaker</span></div><div class="bar-track"><div class="bar-fill good" style="width:'+Math.round(appr/LESSONS.length*100)+'%"></div></div></div>'+
   '<div class="stack"><div class="row"><b class="num" style="font-size:1.5rem">'+rev+'</b><span class="muted">lessons waiting for review</span></div></div></div></div>'+
   '<div class="row"><h3 style="flex:1">Learners and sales</h3><span class="sample">Sample data</span></div>'+
   '<div class="stats"><div class="stat"><b>214</b><span>learners signed up</span></div><div class="stat"><b>61</b><span>paying learners</span></div><div class="stat"><b>$1,537</b><span>revenue, last 30 days</span></div><div class="stat"><b>23</b><span>Academy subscribers</span></div><div class="stat"><b>$231</b><span>Academy recurring / month</span></div></div>'+
   '<div class="grid2"><div class="card stack chart"><div class="row"><h3 style="flex:1">Sign-ups per week</h3><span class="sample">Sample</span></div>'+chartSVG()+'<p class="src">In production these numbers come from the database and Stripe / PayPal.</p></div>'+
   '<div class="card"><h3 style="margin-bottom:4px">Next to finish</h3>'+(todo||'<p class="muted">Every lesson is approved.</p>')+'</div></div>';
}
function pillStatus(s){return s==='approved'?'<span class="pill ok">Approved</span>':s==='review'?'<span class="pill warn">In review</span>':'<span class="pill">Draft</span>';}
function tLessons(){
  var tf=S.ttrack;
  var segs='<div class="seg" role="tablist" aria-label="Filter by track"><button data-act="ttrack" data-v="all" aria-pressed="'+(tf==='all')+'">All</button>'+TRACKS.map(function(x){return '<button data-act="ttrack" data-v="'+x.id+'" aria-pressed="'+(tf===x.id)+'">'+esc(x.name)+'</button>';}).join('')+'</div>';
  var rows=LESSONS.filter(function(L){return tf==='all'||L.track===tf;}).map(function(L){var a=audioCount(L),s=statusOf(L);
    return '<tr><td class="num">'+L.n+'</td><td>'+esc(trackOf(L.track).name)+'</td><td class="wrap"><b>'+esc(L.title)+'</b>'+(S.edits[L.id]?' <span class="pill gold">Edited</span>':'')+'</td><td class="num">'+esc(L.pages)+'</td><td class="num">'+nv(L)+'</td><td class="num">'+(a?'<b>'+a+'</b>':'0')+' / '+nv(L)+'</td>'+
     '<td><select class="field" data-act="setstatus" data-id="'+L.id+'" aria-label="Status of '+esc(L.title)+'" style="padding:6px 8px"><option value="draft"'+(s==='draft'?' selected':'')+'>Draft</option><option value="review"'+(s==='review'?' selected':'')+'>In review</option><option value="approved"'+(s==='approved'?' selected':'')+'>Approved</option></select></td>'+
     '<td>'+(isFree(L)?'<span class="pill free">Free</span>':'<span class="src">Paid</span>')+'</td><td><button class="btn btn-sm" data-act="edit" data-id="'+L.id+'">Edit</button></td></tr>';}).join('');
  return '<div class="ph"><div class="t"><span class="eyebrow">Content</span><h1 style="font-size:clamp(1.7rem,4vw,2.4rem);margin-top:4px">Lessons</h1></div></div>'+segs+
   '<div class="tablewrap"><table><thead><tr><th>#</th><th>Track</th><th>Lesson</th><th>Book pp.</th><th>Phrases</th><th>Recorded</th><th>Status</th><th>Access</th><th></th></tr></thead><tbody>'+rows+'</tbody></table></div>'+
   '<p class="src">Status is the native-speaker review workflow: Draft → In review → Approved. Only approved lessons would be published in production.</p>';
}
var draft=null;
function tEditor(){
  var L=BY[S.editId]||LESSONS[0];
  if(L.loaded===false){ensureLesson(L.id).then(function(){render();}).catch(function(){});return '<p class="muted">Loading the lesson…</p>';}
  if(!draft||draft.id!==L.id)draft={id:L.id,title:L.title,can:L.can,pattern:L.pattern,culture:L.culture,mission:L.mission,vocab:L.vocab.map(function(v){return v.slice();}),pid:L.pid.slice()};
  var opts=TRACKS.map(function(t){return '<optgroup label="'+esc(t.name)+'">'+trackLessons(t.id).map(function(x){return '<option value="'+x.id+'"'+(x.id===L.id?' selected':'')+'>'+x.n+'. '+esc(x.title)+'</option>';}).join('')+'</optgroup>';}).join('');
  var vrows=draft.vocab.map(function(v,i){var k=L.id+':'+draft.pid[i],has=!!S.audioNames[k];
    return '<tr><td class="num">'+(i+1)+'</td><td><input class="field" data-vi="'+i+'" data-vf="0" value="'+esc(v[0])+'" aria-label="Tashelhit, phrase '+(i+1)+'" style="min-width:180px"></td><td><input class="field" data-vi="'+i+'" data-vf="1" value="'+esc(v[1])+'" aria-label="Meaning, phrase '+(i+1)+'" style="min-width:180px"></td>'+
     '<td><div class="row audcell">'+(has?playBtn(k)+'<span class="src" style="max-width:120px;overflow:hidden;text-overflow:ellipsis">'+esc(S.audioNames[k])+(AUD[k]?'':' (reload: re-upload)')+'</span>':'<span class="pill warn">No audio</span>')+
     '<button class="btn btn-sm rec'+(REC&&REC.k===k?' on':'')+'" data-act="rec" data-k="'+k+'" aria-label="'+(REC&&REC.k===k?'Stop recording':'Record')+' phrase '+(i+1)+'">'+(REC&&REC.k===k?'■ Stop':'● Record')+'</button>'+
     '<label class="btn btn-sm" style="margin:0">'+(has?'Replace file':'Upload')+'<input type="file" accept="audio/*" data-up="'+k+'" hidden></label></div></td>'+
     '<td><div class="row" style="flex-wrap:nowrap"><button class="btn btn-sm" data-act="vmove" data-i="'+i+'" data-d="-1" aria-label="Move phrase '+(i+1)+' up"'+(i===0?' disabled':'')+'>↑</button><button class="btn btn-sm" data-act="vmove" data-i="'+i+'" data-d="1" aria-label="Move phrase '+(i+1)+' down"'+(i===draft.vocab.length-1?' disabled':'')+'>↓</button><button class="btn btn-sm" data-act="vdel" data-i="'+i+'" aria-label="Remove phrase '+(i+1)+'">Remove</button></div></td></tr>';}).join('');
  return '<div class="ph"><div class="t"><span class="eyebrow">Lesson editor</span><h1 style="font-size:clamp(1.7rem,4vw,2.4rem);margin-top:4px">'+esc(L.title)+'</h1><span class="src">'+esc(trackOf(L.track).name)+' · lesson '+L.n+' · book pp. '+esc(L.pages)+'</span></div>'+
   '<div class="row"><select class="field" data-act="pickedit" aria-label="Choose a lesson">'+opts+'</select>'+pillStatus(statusOf(L))+'</div></div>'+
   '<div class="card stack"><h3>Lesson text</h3><div class="formgrid"><div><label for="ed-title">Title</label><input class="field" id="ed-title" value="'+esc(draft.title)+'"></div><div><label for="ed-can">Goal (“By the end you can …”)</label><input class="field" id="ed-can" value="'+esc(draft.can)+'"></div></div>'+
   '<div><label for="ed-pattern">Pattern</label><textarea class="field" id="ed-pattern">'+esc(draft.pattern)+'</textarea></div><div class="formgrid"><div><label for="ed-culture">Culture note</label><textarea class="field" id="ed-culture">'+esc(draft.culture)+'</textarea></div><div><label for="ed-mission">Mission</label><textarea class="field" id="ed-mission">'+esc(draft.mission)+'</textarea></div></div></div>'+
   '<div class="card stack"><div class="row"><h3 style="flex:1">Phrases and recordings</h3><span class="src num">'+audioCount(L)+' / '+draft.vocab.length+' recorded</span></div>'+
   '<p class="src">Press <b>Record</b>, say the phrase, press <b>Stop</b>, then play it back. A recording is saved to the server when you are signed in as content manager and online; otherwise it stays in this browser tab only. You can also upload an MP3, M4A or WAV file.</p>'+
   '<div class="row"><span class="src">'+(SERVER_AUDIO?'Server storage: connected. Recordings are saved with your content manager sign-in.':'Server storage: not connected (demo mode)')+'</span></div>'+
   '<div class="tablewrap"><table><thead><tr><th>#</th><th>Tashelhit (book transcription)</th><th>Meaning</th><th>Recording</th><th></th></tr></thead><tbody>'+vrows+'</tbody></table></div>'+
   '<div><button class="btn btn-sm" data-act="vadd">Add phrase</button></div></div>'+
   '<div class="row"><button class="btn btn-primary btn-lg" data-act="esave">Save lesson</button><button class="btn btn-lg" data-act="epreview">Preview as learner</button><select class="field" data-act="setstatus" data-id="'+L.id+'" aria-label="Review status"><option value="draft"'+(statusOf(L)==='draft'?' selected':'')+'>Draft</option><option value="review"'+(statusOf(L)==='review'?' selected':'')+'>In review</option><option value="approved"'+(statusOf(L)==='approved'?' selected':'')+'>Approved</option></select>'+(S.edits[L.id]?'<button class="btn" data-act="erevert">Revert to the book version</button>':'')+'</div>';
}
function collectDraft(){if(!draft||!$('#ed-title'))return;
  draft.title=$('#ed-title').value;draft.can=$('#ed-can').value;draft.pattern=$('#ed-pattern').value;draft.culture=$('#ed-culture').value;draft.mission=$('#ed-mission').value;
  $$('[data-vi]').forEach(function(inp){var i=+inp.getAttribute('data-vi'),f=+inp.getAttribute('data-vf');if(draft.vocab[i])draft.vocab[i][f]=inp.value;});}
function tStudents(){
  var rows=SAMPLE_LEARNERS.map(function(s){return '<tr><td><div class="row" style="flex-wrap:nowrap"><span class="avatar" style="width:30px;height:30px;font-size:.85rem">'+esc(s[0].charAt(0))+'</span><b>'+esc(s[0])+'</b></div></td><td>'+esc(s[1])+'</td><td>'+esc(s[2])+'</td><td>'+esc(trackOf(s[3]).name)+'</td><td><div class="row" style="flex-wrap:nowrap"><div class="bar-track" style="width:90px"><div class="bar-fill" style="width:'+s[4]+'%"></div></div><span class="num src">'+s[4]+'%</span></div></td><td class="num">'+s[6]+'</td><td>'+esc(s[5])+'</td></tr>';}).join('');
  var me=S.user?'<tr><td><div class="row" style="flex-wrap:nowrap"><span class="avatar" style="width:30px;height:30px;font-size:.85rem">'+initials(S.user.name)+'</span><b>'+esc(S.user.name)+'</b> <span class="pill done">You</span></div></td><td>—</td><td>'+esc(planLabel())+'</td><td>'+esc(trackOf(S.track).name)+'</td><td><span class="num src">'+doneAll()+' lessons</span></td><td class="num">'+S.streak.n+'</td><td>Today</td></tr>':'';
  return '<div class="ph"><div class="t"><span class="eyebrow">People</span><h1 style="font-size:clamp(1.7rem,4vw,2.4rem);margin-top:4px">Learners</h1></div><span class="sample">Sample data, except your own row</span></div>'+
   '<div class="tablewrap"><table><thead><tr><th>Learner</th><th>Country</th><th>Plan</th><th>Current track</th><th>Progress</th><th>Streak</th><th>Last active</th></tr></thead><tbody>'+me+rows+'</tbody></table></div>'+
   '<p class="src">In production: filter by plan or track, export to CSV, and email learners who stopped for a week.</p>';
}
function tSales(){
  var mine=S.receipts.map(function(r){return '<tr><td>'+fmtDate(r.at)+'</td><td>'+esc(S.user.name)+' <span class="pill done">Test</span></td><td>'+esc(r.plan)+'</td><td class="num">$'+r.amount+'</td><td>'+esc(r.method)+'</td><td><span class="pill ok">Paid</span></td></tr>';}).join('');
  var rows=SAMPLE_SALES.map(function(s){return '<tr><td>'+s[0]+'</td><td>'+esc(s[1])+'</td><td>'+esc(s[2])+'</td><td class="num">$'+s[3]+'</td><td>'+esc(s[4])+'</td><td><span class="pill ok">Paid</span></td></tr>';}).join('');
  return '<div class="ph"><div class="t"><span class="eyebrow">Money</span><h1 style="font-size:clamp(1.7rem,4vw,2.4rem);margin-top:4px">Sales</h1></div><span class="sample">Sample data, except your test purchases</span></div>'+
   '<div class="stats"><div class="stat"><b>$1,537</b><span>last 30 days</span></div><div class="stat"><b>$25.20</b><span>average order</span></div><div class="stat"><b>64%</b><span>choose the complete course</span></div><div class="stat"><b>1</b><span>refund</span></div></div>'+
   '<div class="tablewrap"><table><thead><tr><th>Date</th><th>Customer</th><th>Plan</th><th>Amount</th><th>Payment</th><th>Status</th></tr></thead><tbody>'+mine+rows+'</tbody></table></div>'+
   '<p class="src">In production each Stripe or PayPal payment sends a signed webhook; the server records the order and unlocks the learner’s plan.</p>';
}
function tSettings(){
  var rows=TRACKS.map(function(t){return '<div class="stack"><span class="eyebrow">'+esc(t.name)+'</span>'+trackLessons(t.id).map(function(L){return '<label style="display:flex;gap:10px;align-items:center;font-weight:500;margin:0"><input type="checkbox" data-act="togglefree" data-id="'+L.id+'"'+(isFree(L)?' checked':'')+'> '+L.n+'. '+esc(L.title)+'</label>';}).join('')+'</div>';}).join('');
  return '<div class="ph"><div class="t"><span class="eyebrow">Settings</span><h1 style="font-size:clamp(1.7rem,4vw,2.4rem);margin-top:4px">Course settings</h1></div></div>'+
   '<div class="card stack"><h3>Plans and prices</h3><div class="tablewrap"><table><thead><tr><th>Plan</th><th>Price</th><th>Unlocks</th></tr></thead><tbody><tr><td>Tourist Express</td><td class="num">$19</td><td>Tourist Express (10 lessons)</td></tr><tr><td>Complete course</td><td class="num">$29 launch · $49</td><td>All '+commCount()+' spoken lessons</td></tr><tr><td>Academy monthly</td><td class="num">$12 / month</td><td>'+acadCount()+' academic lessons, grammar library, verb lab</td></tr><tr><td>Academy yearly</td><td class="num">$99 / year</td><td>Same as monthly, plus level certificates</td></tr></tbody></table></div><p class="src">One-time plans use Stripe Checkout in payment mode; Academy plans use subscription mode (Stripe Billing or PayPal Subscriptions) with renewal and cancellation webhooks.</p></div>'+
   '<div class="card stack"><h3>Payment providers</h3><div class="row"><b style="flex:1">Stripe</b><span class="pill">Not connected in prototype</span></div><div class="row"><b style="flex:1">PayPal</b><span class="pill">Not connected in prototype</span></div></div>'+
   '<div class="card stack"><div class="row"><h3 style="flex:1">Free lessons</h3><span class="src">'+freeIds().length+' selected · changes apply to the learner view right away</span></div><div class="grid3">'+rows+'</div></div>';
}

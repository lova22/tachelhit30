/* ---------- lesson engine ---------- */
var STEPS=['scene','phrases','pattern','practice','say','culture','mission'];
var STEPNAME={scene:'Scene',phrases:'Key phrases',pattern:'Pattern',practice:'Practice',say:'Say it',culture:'Culture note',mission:'Mission'};
var STEPNAME_AR={scene:'المشهد',phrases:'الكلمات',pattern:'القاعدة',practice:'تمرين',say:'انطقها',culture:'ملاحظة',mission:'مهمة اليوم'};
var P=null;
function single(s){return s.indexOf(' ')<0&&s.indexOf('.')<0&&s.length<=12;}
function mcFwd(L,i,pool){var w=function(x){return L.vocab[x];};var oth=shuffle(pool.filter(function(x){return x!==i;})).slice(0,3);
  var opts=shuffle([i].concat(oth)).map(function(x){return {html:L.letters?esc(snd(w(x))):esc(w(x)[1]),ok:x===i};});
  return {type:'mc',q:L.letters?tx('Which sound is ','ما صوت ')+'<span class="big-glyph">'+w(i)[1]+'</span>'+tx('?','؟'):tx('What does <b>'+ts(w(i)[0])+'</b> mean?','ما معنى <b>'+ts(w(i)[0])+'</b>؟'),opts:opts};}
function mcRev(L,i,pool){var w=function(x){return L.vocab[x];};var oth=shuffle(pool.filter(function(x){return x!==i;})).slice(0,3);
  var opts=shuffle([i].concat(oth)).map(function(x){return {html:L.letters?'<span class="big-glyph">'+w(x)[1]+'</span>':ts(w(x)[0]),ok:x===i};});
  return {type:'mc',q:L.letters?tx('Which letter makes the sound “'+esc(snd(w(i)))+'”?','أي حرف ينطق «'+esc(snd(w(i)))+'»؟'):tx('Which one means “'+esc(w(i)[1])+'”?','أيّها يعني «'+esc(w(i)[1])+'»؟'),opts:opts};}
function listenEx(L,i,pool){var oth=shuffle(pool.filter(function(x){return x!==i;})).slice(0,3);
  return {type:'mc',play:cardKey(L,i),q:tx('Listen. What does it mean?','استمع. ما معناها؟'),opts:shuffle([i].concat(oth)).map(function(x){return {html:esc(L.vocab[x][1]),ok:x===i};})};}
function drillEx(d){var f=function(x){return d.tif?'<span class="tif" lang="zgh" style="font-size:1.5rem">'+esc(x)+'</span>':(d.raw?esc(x):ts(x));};
  var q=esc(d.q).replace(/\{\{(.+?)\}\}/g,function(m,w){return '<b>'+ts(w)+'</b>';});
  return {type:'mc',q:q,opts:shuffle([d.a].concat(d.o)).map(function(x){return {html:f(x),ok:x===d.a};})};}
function buildEx(L){
  var idx=L.vocab.map(function(v,i){return i;}),ex=[],o=shuffle(idx);
  function at(i){return o[i%o.length];}
  ex.push(mcFwd(L,at(0),idx));ex.push(mcRev(L,at(1),idx));
  var m=o.slice(0,Math.min(4,o.length));ex.push({type:'match',ids:m,right:shuffle(m)});
  ex.push(mcFwd(L,at(2),idx));
  if(L.letters){var sp=L.spell||{w:'aman',m:'water',ans:['ⴰ','ⵎ','ⴰ','ⵏ'],extra:['ⵙ','ⵍ']},tk=sp.ans;ex.push({type:'tiles',q:tx('Spell “'+sp.w+'” ('+sp.m+') in Tifinagh','اكتب «'+sp.w+'» ('+sp.m+') بتيفيناغ'),ans:tk,pool:shuffle(tk.concat(sp.extra)),raw:true});}
  else{var tokens=L.tiles[0].split(/\s+/),cand=[];L.vocab.forEach(function(v){v[0].split(/\s+/).forEach(function(x){if(x.length>1&&x.indexOf('.')<0&&tokens.indexOf(x)<0&&cand.indexOf(x)<0)cand.push(x);});});
    ex.push({type:'tiles',q:tx('Build: “'+esc(L.tiles[1])+'”','رتّب الجملة: «'+esc(L.tiles[1])+'»'),ans:tokens,pool:shuffle(tokens.concat(shuffle(cand).slice(0,2)))});}
  var ti=null;for(var k=0;k<o.length;k++){if(L.letters||single(L.vocab[o[k]][0])){ti=o[k];break;}}if(ti===null)ti=o[0];
  ex.push({type:'type',i:ti,q:L.letters?tx('Type the sound of ','اكتب نطق الحرف ')+'<span class="big-glyph">'+L.vocab[ti][1]+'</span>':tx('Type the Tashelhit for “'+esc(L.vocab[ti][1])+'”','اكتب بالأمازيغية «'+esc(L.vocab[ti][1])+'»')});
  ex.push(mcRev(L,at(3),idx));ex.push(mcFwd(L,at(4),idx));
  if(L.drill){var slots=[3,7,6];L.drill.slice(0,3).forEach(function(d,j){ex[slots[j]]=drillEx(d);});}
  /* Listening: only phrases that have a recording, so nobody is asked about a sound that does not exist. */
  var heard=shuffle(idx.filter(function(i){return AUD[cardKey(L,i)]&&!L.letters;}));
  if(heard.length){ex[1]=listenEx(L,heard[0],idx);if(heard.length>1&&!(L.drill&&L.drill.length>=2))ex[7]=listenEx(L,heard[1],idx);}
  return ex;
}
function startLesson(id,preview){
  var L=BY[id];
  if(!S.user){S.next='lesson:'+id;S.view='auth';render();return;}
  if(!preview&&!unlocked(L)){openCheckout(isAcad(L.track)?'acad_year':(L.track==='tourist'?'tourist':'full'));return;}
  if(L.loaded===false){ /* paid text is fetched on demand; the server checks the plan */
    toast('Loading the lesson…');
    ensureLesson(id).then(function(){startLesson(id,preview);}).catch(function(e){
      if(e&&e.status===401){S.next='lesson:'+id;S.view='auth';render();toast('Please sign in again.');}
      else if(e&&e.status===403){toast('This lesson is not in your plan.');openCheckout(isAcad(L.track)?'acad_year':(L.track==='tourist'?'tourist':'full'));}
      else toast('Could not load the lesson. Check your connection and try again.');});
    return;}
  ACAD=isAcad(L.track);AR=isAr(L.track);
  P={id:id,step:0,ex:buildEx(L),i:0,first:0,state:{},done:false,preview:!!preview};
  S.view='lesson';render();window.scrollTo(0,0);
}
/* A dialogue line plays the recording of the phrase it repeats (matched against the lesson's phrase list). No match: no button. */
function lineKey(L,text){var t=skel(String(text||'').replace(/[?!.,]/g,''));if(!t||!L.vocab)return '';for(var i=0;i<L.vocab.length;i++){if(skel(String(L.vocab[i][0]).replace(/[?!.,]/g,''))===t)return cardKey(L,i);}return '';}
function vLesson(){
  var L=BY[P.id];
  var head='<div class="lhead"><button class="btn btn-sm" data-act="close">'+(P.preview?'Back to editor':tx('Close','إغلاق'))+'</button><div class="dots" aria-label="Lesson progress">'+STEPS.map(function(s,i){return '<i class="'+(i<=P.step?'on':'')+'"></i>';}).join('')+'</div>'+scriptSeg()+'</div>';
  if(P.done)return head+'<div class="stage">'+vDone()+'</div>';
  var s=STEPS[P.step],body='',nav='';
  var eyebrow='<div>'+(P.preview?'<span class="pill gold" style="margin-bottom:6px">Manager preview</span><br>':'')+'<span class="eyebrow">'+esc(trackOf(L.track).name)+' · '+tx('Lesson ','الدرس ')+L.n+' · '+(AR?STEPNAME_AR[s]:(ACAD&&s==='culture'?'Usage note':STEPNAME[s]))+'</span><h2 style="margin-top:6px">'+esc(L.title)+'</h2><span class="src">'+srcName(L.track)+(AR?'':', pp. '+esc(L.pages))+'</span></div>';
  if(s==='scene')eyebrow=limg(L,'l-hero')+eyebrow;
  if(s==='scene'){
    body='<div class="card">'+L.scene.map(function(l){
      if(!l[0])return '<div class="line"><div class="lnote">'+esc(l[1])+'</div></div>';
      var txt=L.letters?'<span class="tif" lang="zgh" style="font-size:2rem">'+esc(l[1])+'</span>':ts(l[1]);
      return '<div class="line"><div class="wh">'+esc(l[0])+'</div><div style="flex:1;min-width:0"><div class="say">'+txt+'</div><div class="muted">'+esc(l[2])+'</div></div>'+playBtn(lineKey(L,l[1]))+'</div>';
    }).join('')+'</div>';
  }else if(s==='phrases'){
    body='<p class="muted">'+(AR?L.vocab.length+' عناصر · في نهاية الدرس ستستطيع أن '+esc(L.can):L.vocab.length+' items · By the end you can '+esc(lc(L.can)))+'</p>'+L.vocab.map(function(v,i){
      return '<div class="card" style="display:flex;gap:14px;align-items:center;padding:14px 18px"><div style="flex:1;min-width:0"><div class="say">'+(L.letters?'<span class="big-glyph">'+v[1]+'</span>':ts(v[0]))+'</div><div class="muted">'+esc(L.letters?tx('sound “'+v[0]+'”','النطق: '+snd(v)):v[1])+'</div>'+(AR&&v[2]?'<div class="mn">'+esc(v[2])+'</div>':'')+'</div>'+playBtn(cardKey(L,i))+'</div>';}).join('');
  }else if(s==='pattern'){body='<div class="card stack"><h3>'+tx('The pattern','القاعدة')+'</h3><p style="font-size:1.12rem">'+esc(L.pattern)+'</p></div>';
  }else if(s==='practice'){body=vEx();
  }else if(s==='say'){
    body='<p class="muted">'+tx('Listen, say each one aloud, then rate yourself. “Again” brings it back in today’s review.','استمع وانطق كل عنصر بصوت عالٍ، ثم قيّم نفسك. «أعد» تعيده إلى مراجعة اليوم.')+'</p>'+
      L.vocab.map(function(v,i){var k=cardKey(L,i),r=S.rate[k];
        return '<div class="card" style="display:flex;gap:12px;align-items:center;flex-wrap:wrap;padding:14px 18px"><div style="flex:1;min-width:140px"><div class="say" style="font-size:1.2rem">'+(L.letters?'<span class="big-glyph">'+v[1]+'</span>':ts(v[0]))+'</div></div>'+playBtn(k)+'<div class="rate"><button class="btn btn-sm" data-act="rate" data-id="'+k+'" data-v="again" aria-pressed="'+(r==='again')+'">'+tx('Again','أعد')+'</button><button class="btn btn-sm" data-act="rate" data-id="'+k+'" data-v="easy" aria-pressed="'+(r==='easy')+'">'+tx('Easy','سهل')+'</button></div></div>';}).join('');
  }else if(s==='culture'){body='<div class="card stack"><h3>'+(AR?'ملاحظة':(ACAD?'Usage note':'Culture note'))+'</h3><p style="font-size:1.12rem">'+esc(L.culture)+'</p></div>';
  }else{body='<div class="card stack"><h3>'+tx('Today’s mission','مهمة اليوم')+'</h3><p style="font-size:1.12rem">'+esc(L.mission)+'</p><label style="display:flex;gap:10px;align-items:center"><input type="checkbox" id="mis" data-act="mission" '+(P.state.mission?'checked':'')+'> '+tx('I will do this today','سأفعل هذا اليوم')+'</label></div>';}
  if(s!=='practice'){var last=P.step===STEPS.length-1;nav='<div class="nav"><button class="btn" data-act="back"'+(P.step?'':' disabled')+'>'+tx('Back','السابق')+'</button><button class="btn btn-primary btn-lg" data-act="next">'+(last?tx('Finish lesson','إنهاء الدرس'):tx('Next','التالي'))+'</button></div>';}
  return head+'<div class="stage">'+eyebrow+body+nav+'</div>';
}
function vEx(){
  var L=BY[P.id],e=P.ex[P.i],st=P.state,out='',fb='';
  if(e.type==='mc'){out=mcHTML(e,st);}
  else if(e.type==='match'){
    out='<div class="q">'+tx('Match each pair','طابق بين الأزواج')+'</div><div class="pair"><div class="col">'+e.ids.map(function(id,i){var m=st.matched&&st.matched.indexOf(id)>-1;
      return '<button class="opt'+(m?' ok':(st.selL===i?' sel':''))+'" data-act="ml" data-i="'+i+'"'+(m?' disabled':'')+'>'+(L.letters?'<span class="big-glyph">'+L.vocab[id][1]+'</span>':ts(L.vocab[id][0]))+'</button>';}).join('')+'</div><div class="col">'+e.right.map(function(id,i){var m=st.matched&&st.matched.indexOf(id)>-1;
      return '<button class="opt'+(m?' ok':'')+(st.wrongR===i?' no':'')+'" data-act="mr" data-i="'+i+'"'+(m?' disabled':'')+'>'+esc(L.letters?snd(L.vocab[id]):L.vocab[id][1])+'</button>';}).join('')+'</div></div>';
  }else if(e.type==='tiles'){var built=st.built||[];
    var tl=function(x){return e.raw?'<span class="tif" lang="zgh" style="font-size:1.4em">'+esc(x)+'</span>':ts(x);};
    out='<div class="q">'+e.q+'</div><div class="tiles" aria-label="Your answer">'+built.map(function(pi,i){return '<button class="tile" data-act="tr" data-i="'+i+'"'+(st.ok?' disabled':'')+'>'+tl(e.pool[pi])+'</button>';}).join('')+'</div>'+
      '<div class="tiles pool">'+e.pool.map(function(x,i){var used=built.indexOf(i)>-1;return '<button class="tile" data-act="ta" data-i="'+i+'"'+(used||st.ok?' disabled':'')+'>'+tl(x)+'</button>';}).join('')+'</div>'+
      (st.ok?'':'<div><button class="btn btn-primary" data-act="check"'+(built.length?'':' disabled')+'>'+tx('Check','تحقّق')+'</button></div>');
  }else{out='<div class="q">'+e.q+'</div><form id="typeform"><input class="field" id="ans" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="'+tx('Type your answer','اكتب جوابك')+'"'+(st.ok?' disabled':'')+' value="'+esc(st.val||'')+'"><p class="src" style="margin-top:6px">'+(AR?'اكتب بالحروف اللاتينية (gh لـ ɣ، sh لـ c، 3 لـ ɛ، والنقاط اختيارية) أو اضغط مفاتيح تيفيناغ.':ACAD?'Type in IRCAM Latin (gh for ɣ, sh for c, 3 for ɛ; dots optional) or tap the Tifinagh keys.':'Type gh for ġ, sh for š, 3 for ε. Dots are optional.')+'</p>'+(ACAD&&!L.letters&&!st.ok?kbHTML('ans'):'')+(st.ok?'':'<div style="margin-top:10px"><button class="btn btn-primary" type="submit">'+tx('Check','تحقّق')+'</button></div>')+'</form>';}
  fb=fbHTML(st);
  var cont=st.ok?'<div class="nav"><span></span><button class="btn btn-primary btn-lg" data-act="exnext">'+(P.i===P.ex.length-1?tx('Continue','متابعة'):tx('Next exercise','التمرين التالي'))+'</button></div>':'';
  return '<div class="muted" style="font-weight:600">'+tx('Exercise '+(P.i+1)+' of '+P.ex.length,'تمرين '+(P.i+1)+' من '+P.ex.length)+'</div><div class="card stack">'+out+fb+'</div>'+cont;
}
function mcHTML(e,st){return '<div class="q">'+e.q+'</div>'+(e.play?'<div class="row"><span class="listen">'+playBtn(e.play)+'</span><span class="muted">'+tx('Tap to listen again','اضغط للاستماع مرة أخرى')+'</span></div>':'')+'<div class="opts">'+e.opts.map(function(o,i){var cls=st.chosen&&st.chosen.indexOf(i)>-1?(o.ok?' ok':' no'):'';
  return '<button class="opt'+cls+'" data-act="mc" data-i="'+i+'"'+(st.ok?' disabled':'')+'>'+o.html+'</button>';}).join('')+'</div>';}
function fbHTML(st){if(st.msg==='ok')return '<div class="fb ok">'+tx('Correct.','صحيح.')+'</div>';if(st.msg==='no')return '<div class="fb no">'+tx('Not quite. Try again.','ليس تماماً. حاول مرة أخرى.')+'</div>';if(st.msg&&st.msg.indexOf('reveal:')===0)return '<div class="fb no">'+st.msg.slice(7)+'</div>';return '';}
function exMiss(reveal){var st=P.state;st.missed=true;st.tries=(st.tries||0)+1;if(st.tries>=2&&reveal){st.ok=true;st.msg='reveal:'+reveal;}else st.msg='no';render();}
function exOk(){var st=P.state;st.ok=true;st.msg='ok';if(!st.missed)P.first++;render();}
function vDone(){var r=P.result,L=BY[P.id],ls=trackLessons(L.track),nx=ls[L.n];
  if(P.preview)return '<div class="card stack big"><h2>Preview finished</h2><p class="muted">Nothing was saved to the learner’s progress.</p><div><button class="btn btn-primary btn-lg" data-act="close">Back to editor</button></div></div>';
  return '<div class="card stack big"><div class="em tif" aria-hidden="true">ⵣ</div><h2>'+tx('Lesson complete','انتهى الدرس')+'</h2><p style="font-size:1.12rem">'+tx(r.score+'% correct on the first try · +'+r.xp+' points','نسبة الصواب من المحاولة الأولى '+r.score+'% · +'+r.xp+' نقطة')+'</p>'+
    '<p class="muted">'+tx(r.cards+' phrase'+(r.cards===1?'':'s')+' added to your phrase bank.','أُضيفت '+r.cards+' عناصر إلى بنك الكلمات.')+'</p><div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">'+(nx?'<button class="btn btn-primary btn-lg" data-act="lesson" data-id="'+nx.id+'">'+tx('Next: ','التالي: ')+esc(nx.title)+'</button>':'<button class="btn btn-primary btn-lg" data-act="tocerts">Final test</button>')+'<button class="btn btn-lg" data-act="dash">Dashboard</button></div></div>';}
function finishLesson(){
  var L=BY[P.id],score=Math.round(P.first/P.ex.length*100),xp=P.first*10+20;
  if(P.preview){P.result={score:score,xp:0,cards:0};P.done=true;render();return;}
  S.xp+=xp;S.progress[P.id]={done:true,score:score,at:Date.now()};
  var added=0,now=Date.now();
  var have={};for(var ck in S.cards){var ci=itemOf(ck);if(ci.v)have[ci.v[0].toLowerCase()+'|'+ci.v[1].toLowerCase()]=1;}
  L.vocab.forEach(function(v,i){var k=cardKey(L,i);if(!S.cards[k]&&!have[v[0].toLowerCase()+'|'+v[1].toLowerCase()]){have[v[0].toLowerCase()+'|'+v[1].toLowerCase()]=1;added++;var easy=S.rate[k]==='easy';S.cards[k]={box:easy?2:1,due:easy?now+86400000:now,at:now};}});
  var t=dkey();S.activity[t]=(S.activity[t]||0)+1;
  bumpStreak();
  P.result={score:score,xp:xp,cards:added};P.done=true;save();if(S.user&&S.user.real)api('/api/progress',{lessonId:P.id,score:score}).catch(function(){});render();window.scrollTo(0,0);
}

/* ---------- final test ---------- */
var T=null;
function startTest(track,again){
  if(trackLessons(track).some(function(L){return L.loaded===false;})){
    if(again){toast('Could not load the lessons for this test.');return;}
    toast('Loading the lessons…');loadTrack(track).then(function(){startTest(track,true);});return;}
  ACAD=isAcad(track);AR=isAr(track);var pool=[];trackLessons(track).forEach(function(L){if(L.letters)return;L.vocab.forEach(function(v,i){pool.push([L,i]);});});
  var qs=shuffle(pool).slice(0,12).map(function(p,j){var idx=p[0].vocab.map(function(v,i){return i;});return j%2?mcRev(p[0],p[1],idx):mcFwd(p[0],p[1],idx);});
  var real=doneIn(track)===trackLessons(track).length;ACAD=isAcad(track);AR=isAr(track);
  T={track:track,qs:qs,i:0,correct:0,state:{},done:false,real:real};S.view='test';render();window.scrollTo(0,0);
}
function vTest(){
  var Tr=trackOf(T.track);
  var head='<div class="lhead"><button class="btn btn-sm" data-act="tocerts">Leave test</button><div class="dots">'+T.qs.map(function(q,i){return '<i class="'+(i<T.i||(i===T.i&&T.state.ok)?'on':'')+'"></i>';}).join('')+'</div></div>';
  if(T.done){var sc=Math.round(T.correct/T.qs.length*100),pass=sc>=80;
    return head+'<div class="stage"><div class="card stack big"><span class="eyebrow">'+esc(Tr.name)+' · final test'+(T.real?'':' · practice')+'</span><h2>'+(pass?'You passed':'Not yet')+'</h2><p style="font-size:1.2rem" class="num">'+sc+'% · '+T.correct+' of '+T.qs.length+' correct</p>'+
      '<p class="muted">'+(pass?(T.real?'Your certificate is ready.':'Finish every lesson in this track to take the real test and earn the certificate.'):'You need 80%. Review your phrases and try again.')+'</p><div class="row" style="justify-content:center"><button class="btn btn-primary btn-lg" data-act="tocerts">'+(pass&&T.real?'See my certificate':'Back to certificates')+'</button><button class="btn btn-lg" data-act="test" data-v="'+T.track+'">Try again</button></div></div></div>';}
  var e=T.qs[T.i],st=T.state;
  return head+'<div class="stage"><div><span class="eyebrow">'+esc(Tr.name)+' · final test'+(T.real?'':' (practice)')+'</span><h2 style="margin-top:6px">Question '+(T.i+1)+' of '+T.qs.length+'</h2><span class="src">One try per question. 80% to pass.</span></div>'+
   '<div class="card stack">'+mcHTML(e,st).replace(/data-act="mc"/g,'data-act="tmc"')+(st.ok?(st.right?'<div class="fb ok">Correct.</div>':'<div class="fb no">Not this time.</div>'):'')+'</div>'+
   (st.ok?'<div class="nav"><span></span><button class="btn btn-primary btn-lg" data-act="tnext">'+(T.i===T.qs.length-1?'See result':'Next question')+'</button></div>':'')+'</div>';
}

/* ---------- review ---------- */
var R=null,INTERVAL=[0,0,1,3,7,14];
function startReview(){var now=Date.now(),ids=Object.keys(S.cards).filter(function(k){return itemOf(k).v;});
  var due=ids.filter(function(k){return S.cards[k].due<=now;});
  R={q:shuffle(due.length?due:ids).slice(0,20),i:0,show:false,practice:!due.length,graded:0};S.view='review';render();}
function vReview(){
  var head='<header class="bar"><button class="btn btn-sm" data-act="dash">Close</button><span class="spacer"></span>'+scriptSeg()+'</header>';
  if(R.i>=R.q.length)return head+'<div class="stage"><div class="card stack big"><h2>Review finished</h2><p class="muted">'+R.graded+' card'+(R.graded===1?'':'s')+' reviewed.</p><div><button class="btn btn-primary btn-lg" data-act="dash">Back to dashboard</button></div></div></div>';
  var k=R.q[R.i],it=itemOf(k),v=it.v,c=S.cards[k],L=it.L;ACAD=isAcad(L.track);AR=isAr(L.track);
  var front=L.letters?'<div class="big-glyph" style="font-size:3.4rem">'+v[1]+'</div>':'<div class="say" style="font-size:1.7rem">'+esc(v[1])+'</div>';
  var back=L.letters?'<div class="say">'+esc(snd(v))+'</div>':'<div class="say" style="font-size:2rem">'+ts(v[0])+'</div>';
  return head+'<div class="stage"><div class="muted" style="font-weight:600">'+(R.practice?'Practice mode · ':'')+'Card '+(R.i+1)+' of '+R.q.length+' · '+esc(L.title)+'</div><div class="card stack big">'+limg(L,'fc-img')+
    '<span class="eyebrow">Box '+c.box+' of 5</span>'+front+(R.show?'<div style="display:flex;gap:12px;align-items:center;justify-content:center;flex-wrap:wrap">'+back+playBtn(k)+'</div>':'')+'</div>'+
    (R.show?'<div class="nav"><button class="btn btn-lg" data-act="grade" data-v="again">'+tx('Again','أعد')+'</button><button class="btn btn-primary btn-lg" data-act="grade" data-v="good">'+tx('Got it','فهمتها')+'</button></div>':'<div class="nav"><span></span><button class="btn btn-primary btn-lg" data-act="reveal">'+tx('Show answer','أظهر الجواب')+'</button></div>')+'</div>';
}

/* ---------- checkout ---------- */
var chosenPlan='full',chosenMethod='card';
var chosenAcad='acad_year';
function openSoon(plan){var m=$('#modal');m.hidden=false;
  var nm=plan&&ACAD_PLANS[plan]?ACAD_PLANS[plan].name:(plan&&PLANS[plan]?PLANS[plan].name:'Paid plans');
  m.innerHTML='<div class="scrim"><div class="modal" role="dialog" aria-modal="true" aria-labelledby="mt1"><span class="pill gold" style="align-self:flex-start">Coming soon</span><h2 id="mt1">Paid plans open soon</h2><p class="muted">'+(plan&&(ACAD_PLANS[plan]||PLANS[plan])?esc(nm)+' is not on sale yet.':'Paid plans are not on sale yet.')+' Leave your email and we will write to you once, when it opens. Nothing is charged.</p><div><label for="soonmail">Email</label><input class="field" id="soonmail" type="email" autocomplete="email" value="'+esc((S.user&&S.user.email)||'')+'"></div><input id="soonhp" type="text" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;left:-9999px"><button class="btn btn-primary btn-lg" data-act="soonsend" data-v="'+esc(plan||'')+'">Notify me</button><button class="btn" data-act="mclose">Close</button></div></div>';
  var b=$('#soonmail');if(b)b.focus();}
function openAcad(plan){
  if(comingSoon()){openSoon(plan);return;}
  if(plan&&ACAD_PLANS[plan])chosenAcad=plan;
  var m=$('#modal');m.hidden=false;
  if(S.acad){m.innerHTML='<div class="scrim"><div class="modal" role="dialog" aria-modal="true" aria-labelledby="mt1"><h2 id="mt1">You are subscribed to the Academy</h2><p class="muted">'+esc(ACAD_PLANS[S.acad.cycle].name)+'. Manage it from your account page.</p><button class="btn btn-primary" data-act="mclose">Close</button></div></div>';return;}
  var plans=['acad_month','acad_year'].map(function(p){var x=ACAD_PLANS[p];
    return '<button class="plan" data-act="apick" data-v="'+p+'" aria-pressed="'+(chosenAcad===p)+'"><span><b>'+(p==='acad_year'?'Yearly':'Monthly')+'</b><br><span class="muted" style="font-size:.9rem">'+(p==='acad_year'?'Two months free, level certificates':'Cancel any time')+'</span></span><span class="p">$'+x.price+'<span class="muted" style="font-size:.85rem"> / '+x.per+'</span></span></button>';}).join('');
  m.innerHTML='<div class="scrim"><div class="modal" role="dialog" aria-modal="true" aria-labelledby="mt1"><span class="pill gold" style="align-self:flex-start">'+(payLive()?'Secure checkout · subscription':'Test checkout · subscription')+'</span><h2 id="mt1">Standard Amazigh Academy</h2><p class="muted" style="font-size:.95rem">'+acadCount()+' academic lessons, grammar library, verb lab and Tifinagh keyboard. Separate from the spoken course.</p>'+plans+
    '<div><label>Pay with</label><div class="seg" role="group" aria-label="Payment method"><button data-act="amethod" data-v="card" aria-pressed="'+(chosenMethod==='card')+'">Card (Stripe)</button><button data-act="amethod" data-v="paypal" aria-pressed="'+(chosenMethod==='paypal')+'">PayPal</button></div></div>'+
    '<p class="muted" style="font-size:.9rem">'+(payLive()?'You will finish on Stripe or PayPal. Access opens as soon as the payment is confirmed.':'In production this opens a Stripe or PayPal subscription. Here, no payment is taken.')+'</p>'+
    '<button class="btn btn-primary btn-lg" data-act="apay" id="paybtn">'+(payLive()?'Subscribe · $':'Start test subscription · $')+ACAD_PLANS[chosenAcad].price+' / '+ACAD_PLANS[chosenAcad].per+'</button><button class="btn" data-act="mclose">Cancel</button></div></div>';
  var b=$('#paybtn');if(b)b.focus();
}
function openCheckout(plan){
  if(FREE_MODE){toast('Everything is free right now.');return;}
  if(!S.user){S.next='checkout:'+(plan||'full');S.view='auth';render();return;}
  if(comingSoon()){openSoon(plan);return;}
  if(plan&&ACAD_PLANS[plan]){openAcad(plan);return;}
  if(plan)chosenPlan=plan;if(S.plan==='tourist'&&chosenPlan==='tourist')chosenPlan='full';
  var m=$('#modal');m.hidden=false;
  if(S.plan==='full'){m.innerHTML='<div class="scrim"><div class="modal" role="dialog" aria-modal="true" aria-labelledby="mt1"><h2 id="mt1">You have the complete course</h2><button class="btn btn-primary" data-act="mclose">Close</button></div></div>';return;}
  var plans=['tourist','full'].filter(function(p){return !(S.plan==='tourist'&&p==='tourist');}).map(function(p){var x=PLANS[p];
    return '<button class="plan" data-act="pick" data-v="'+p+'" aria-pressed="'+(chosenPlan===p)+'"><span><b>'+x.name+'</b><br><span class="muted" style="font-size:.9rem">'+(p==='tourist'?'10 survival lessons':'All 48 lessons, 4 tracks')+'</span></span><span class="p">$'+x.price+(x.was?' <s class="muted" style="font-size:.9rem">$'+x.was+'</s>':'')+'</span></button>';}).join('');
  m.innerHTML='<div class="scrim"><div class="modal" role="dialog" aria-modal="true" aria-labelledby="mt1"><span class="pill gold" style="align-self:flex-start">'+(payLive()?'Secure checkout':'Test checkout')+'</span><h2 id="mt1">Choose your plan</h2>'+plans+
    '<div><label>Pay with</label><div class="seg" role="group" aria-label="Payment method"><button data-act="method" data-v="card" aria-pressed="'+(chosenMethod==='card')+'">Card (Stripe)</button><button data-act="method" data-v="paypal" aria-pressed="'+(chosenMethod==='paypal')+'">PayPal</button></div></div>'+
    '<p class="muted" style="font-size:.9rem">'+(payLive()?'You will finish on Stripe or PayPal. Access opens as soon as the payment is confirmed.':'In production this opens Stripe Checkout or PayPal. Here, no payment is taken.')+'</p>'+
    '<button class="btn btn-primary btn-lg" data-act="pay" id="paybtn">'+(payLive()?'Pay · $':'Complete test purchase · $')+PLANS[chosenPlan].price+'</button><button class="btn" data-act="mclose">Cancel</button></div></div>';
  var b=$('#paybtn');if(b)b.focus();
}
function startPay(plan,btn){
  var r=API.cfg.pay||{},prov=chosenMethod==='paypal'?'paypal':'stripe';
  if(!r[prov]&&r.demo)prov='demo';
  if(!r[prov]){toast((prov==='paypal'?'PayPal':'Card')+' payments are not open yet. Please check back soon.');return;}
  btn.disabled=true;var old=btn.textContent;btn.textContent='Processing...';
  api('/api/checkout',{plan:plan,provider:prov}).then(function(x){
    if(x.ok&&x.data&&x.data.url){location.href=x.data.url;return;}
    if(x.ok&&x.data&&x.data.ok){syncAccess().then(function(){welcome(plan);});return;}
    btn.disabled=false;btn.textContent=old;toast('Payment could not be started. Nothing was charged.');
  }).catch(function(){btn.disabled=false;btn.textContent=old;toast('No connection. Nothing was charged.');});
}
function welcome(plan){
  var ac=plan.indexOf('acad')===0,m=$('#modal');m.hidden=false;
  if(ac&&!isAcad(S.track))S.track='sa1';else if(plan==='tourist')S.track='tourist';save();
  m.innerHTML='<div class="scrim"><div class="modal" role="dialog" aria-modal="true"><h2>'+(ac?'Welcome to the Academy':'You are in')+'</h2><p class="muted">'+(ac?'All academic lessons, the grammar library and the verb lab are open.':esc(PLANS[plan].name)+' is unlocked.')+'</p><button class="btn btn-primary btn-lg" data-act="mdone">Go to my dashboard</button></div></div>';
  render();var b=m.querySelector('button');if(b)b.focus();
}
/* ---------- placement test: 12 quick questions (4 per level) -> where to start. Nothing is unlocked by it. ---------- */
var PL=null;
function placeStart(){PL={i:0,sc:{beg:0,int:0,adv:0},qs:PLACEMENT.map(function(q){return {q:q,opts:shuffle([q.a].concat(q.o))};}),res:null};PL.qs=shuffle(PL.qs).sort(function(a,b){return ['beg','int','adv'].indexOf(a.q.lvl)-['beg','int','adv'].indexOf(b.q.lvl);});
  var m=$('#modal');m.hidden=false;placeRender();}
function placeRec(){var s=PL.sc,rec,why;
  if(s.beg<=1){rec='tourist';why='Start with the Tourist Express phrases, then Beginner.';}
  else if(s.beg<3){rec='beg';why='You know some words already. Beginner will fill the gaps.';}
  else if(s.int<3){rec='int';why='You are past the basics. Intermediate is the right level.';}
  else if(s.adv<3){rec='adv';why='Intermediate is easy for you. Start with Advanced.';}
  else{rec='adv';why='Very good. Advanced fits, and you can take the final test when you are ready.';}
  return {rec:rec,why:why};}
function placeRender(){var m=$('#modal');if(!PL){m.hidden=true;return;}
  if(PL.i>=PL.qs.length){var r=placeRec(),T=trackOf(r.rec),tot=PL.sc.beg+PL.sc.int+PL.sc.adv;S.placed={track:r.rec,at:Date.now()};save();
    m.innerHTML='<div class="scrim"><div class="modal" role="dialog" aria-modal="true" aria-labelledby="mt2"><h2 id="mt2">Your level: '+esc(T.name)+'</h2><p class="muted">'+tot+' of '+PL.qs.length+' correct. '+esc(r.why)+'</p><button class="btn btn-primary btn-lg" data-act="pgo" data-v="'+r.rec+'">Open '+esc(T.name)+'</button><button class="btn" data-act="pclose">Not now</button></div></div>';return;}
  var q=PL.qs[PL.i];
  m.innerHTML='<div class="scrim"><div class="modal" role="dialog" aria-modal="true" aria-labelledby="mt2"><span class="src">Question '+(PL.i+1)+' of '+PL.qs.length+'</span><h2 id="mt2">What does <b>'+esc(q.q.q)+'</b> mean?</h2>'+q.opts.map(function(o,i){return '<button class="btn" data-act="pq" data-v="'+i+'">'+esc(o)+'</button>';}).join('')+'<button class="btn btn-sm" data-act="pskip">I do not know</button><button class="btn btn-sm" data-act="pclose">Stop</button></div></div>';}
function placeAnswer(i){var q=PL.qs[PL.i];if(i>=0&&q.opts[i]===q.q.a)PL.sc[q.q.lvl]++;PL.i++;placeRender();}
function closeModal(){var m=$('#modal');m.hidden=true;m.innerHTML='';}

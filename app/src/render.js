/* ---------- render ---------- */
function fixDir(){var rx=/[؀-ۿ]/;
  $$('#app h1,#app h2,#app h3,#app p,#app li,#app td,#app th,#app summary,#app label,#app button,#app b,#app span,#app div.q,#app div.say,#app div.muted,#app div.lnote,#app div.mn,#app div.wh').forEach(function(el){
    if(el.hasAttribute('dir')||!rx.test(el.textContent))return;
    if(el.querySelector('div,p,ul,ol,table,h1,h2,h3,button,li,td'))return;
    el.setAttribute('dir','auto');el.classList.add('rtl');});}
function render(){
  if(S.view==='app'&&S.role==='teacher'&&ADMIN&&S.tpage==='editor'){if(NOCOLLECT)NOCOLLECT=false;else collectDraft();}
  var h;ACAD=(S.view==='lesson'&&P&&isAcad(BY[P.id].track))||(S.view==='test'&&T&&isAcad(T.track));AR=!!((S.view==='lesson'&&P&&isAr(BY[P.id].track))||(S.view==='test'&&T&&isAr(T.track)));
  if(S.view==='landing')h=vLanding();else if(S.view==='auth')h=vAuth();
  else if(S.view==='lesson')h=vLesson();else if(S.view==='review')h=vReview();else if(S.view==='test')h=vTest();
  else h=(S.role==='teacher'&&ADMIN)?vTeacher():vLearner();
  if(S.view==='landing'){}
  else if(S.view==='lesson'||S.view==='test'||S.view==='review')h='<div class="wrap focus" id="main">'+h+'</div>';
  else h=topbar()+((S.view==='app')?subbar():'')+'<main id="main" class="wrap appmain">'+h+'</main>'+siteFooter();
  $('#app').innerHTML=h;fixDir();document.documentElement.lang=AR?'ar':UIL;
  var af=$('#authform');if(af)af.addEventListener('submit',function(e){e.preventDefault();authSubmit();});
  var pf=$('#profform');if(pf)pf.addEventListener('submit',function(e){e.preventDefault();var n=$('#pname').value.trim();if(n){S.user.name=n;save();render();toast('Profile saved.');}});
  var tf=$('#typeform');if(tf){tf.addEventListener('submit',function(e){e.preventDefault();var v=$('#ans').value;P.state.val=v;var e0=P.ex[P.i],L=BY[P.id],w=L.vocab[e0.i];
    var ok=skel(v)!==''&&(skel(v)===skel(w[0])||(!L.letters&&skel(v)===skel(toTif(w[0]))));
    if(ok)exOk();else exMiss(tx('The answer is “'+esc(w[0])+'”.','الجواب: «'+esc(w[0])+'».'));});var a=$('#ans');if(a&&!a.disabled&&!$('.kbwrap'))a.focus();}
  var ws=$('#wsearch');if(ws)ws.addEventListener('input',filterWords);
  ['ans','kbout'].forEach(function(id){var el=$('#'+id);if(!el)return;['click','keyup','select','input'].forEach(function(evn){el.addEventListener(evn,function(){el._caret=el.selectionStart;el._caretEnd=el.selectionEnd;});});});
  /* The Tifinagh keys must not take focus, or the phone keyboard slides up and hides them. */
  document.querySelectorAll('.kb button').forEach(function(bt){bt.addEventListener('pointerdown',function(ev){ev.preventDefault();});});
  var kl=$('#kblat');if(kl)kl.addEventListener('input',function(){var o=$('#kbconv');if(o)o.textContent=toTif(kl.value);});
  $$('input[data-up]').forEach(function(inp){inp.addEventListener('change',function(){var f=inp.files&&inp.files[0];if(!f)return;var k=inp.getAttribute('data-up');
    if(AUD[k]&&AUD[k].indexOf('blob:')===0)try{URL.revokeObjectURL(AUD[k]);}catch(e){}AUD[k]=URL.createObjectURL(f);S.audioNames[k]=f.name;render();toast('Recording added. Press play to check it.');
    sendAudio(k,f).then(function(ok){toast(ok?'Saved to the server.':'File kept in this browser tab only (sign in as content manager and be online to save it).');});});});
  recBar();save();
}
/* Floating Stop bar: stays on screen while recording, so Stop is always reachable on a phone. */
function recBar(){var b=document.getElementById('recbar');
  if(!REC){if(b)b.remove();return;}
  if(!b){b=document.createElement('div');b.id='recbar';b.setAttribute('role','status');document.body.appendChild(b);}
  var L=BY[(REC.k||'').split(':')[0]];
  b.innerHTML='<span class="recdot" aria-hidden="true"></span><span class="rectxt">Recording'+(L?' · '+esc(L.title):'')+'</span><button type="button" class="recstop" data-act="rec" data-k="'+esc(REC.k)+'" aria-label="Stop recording">■ Stop</button>';}
var wTrack='all';
function filterWords(){var q=($('#wsearch')||{}).value||'';q=q.toLowerCase().trim();var n=0;
  $$('#wtable tbody tr').forEach(function(tr){var ok=(wTrack==='all'||tr.getAttribute('data-track')===wTrack)&&(!q||tr.getAttribute('data-hay').indexOf(q)>-1||skel(tr.getAttribute('data-hay')).indexOf(skel(q))>-1);tr.hidden=!ok;if(ok)n++;});
  var c=$('#wcount');if(c)c.textContent=n+' phrase'+(n===1?'':'s');}
function authSubmit(){
  var em=$('#em').value.trim();
  if(!API.cfg.auth){login(em);return;}
  var up=S.authMode!=='in',nm=up?$('#nm').value.trim():'',pw=$('#pw').value;
  api(up?'/api/auth/sign-up/email':'/api/auth/sign-in/email',up?{name:nm||em.split('@')[0],email:em,password:pw}:{email:em,password:pw}).then(function(r){
    if(!r.ok||!r.data||!r.data.user){toast((r.data&&r.data.message)||'Could not sign in. Check your details and try again.');return;}
    S.user={email:r.data.user.email,name:r.data.user.name,real:true,created:Date.parse(r.data.user.createdAt)||0};S.role='learner';S.lpage='home';save();
    syncProgress();syncState();checkAdmin();afterLogin();
  }).catch(function(){toast('No connection. Try again.');});
}
function login(email){if(!email)return;S.user={email:email,name:email.split('@')[0]};S.role='learner';S.lpage='home';toast('Signed in. In production a magic link is emailed.');afterLogin();}
function afterLogin(){var n=S.next;S.next=null;S.view='app';render();
  if(n&&n.indexOf('checkout:')===0)openCheckout(n.slice(9));else if(n&&n.indexOf('lesson:')===0)startLesson(n.slice(7));else maybeWelcome();}
/* First visit after creating an account (within a day, once per browser): say what the account has and ask the goal. Nobody is sent to pay. */
function maybeWelcome(){if(!(S.user&&S.user.real&&!S.welcomed&&S.user.created&&Date.now()-S.user.created<86400000))return;
  S.welcomed=true;save();var m=$('#modal');m.hidden=false;var nm=esc((S.user.name||'').split(' ')[0]||'there');
  m.innerHTML='<div class="scrim"><div class="modal" role="dialog" aria-modal="true" aria-labelledby="mt1"><h2 id="mt1">Welcome, '+nm+'!</h2><p class="muted">Your account is ready ('+esc(S.user.email)+'). You start on the free preview: '+freeIds().length+' free lessons, no payment needed. '+(comingSoon()?'Paid plans open soon; nothing is charged.':'You can upgrade any time from your account page.')+'</p><b>What do you want to do?</b>'+
    '<button class="btn btn-primary" data-act="wgoal" data-v="tourist">I am travelling to Morocco</button><button class="btn" data-act="wgoal" data-v="beg">Learn spoken Tashelhit from the start</button>'+(SHOW_ACADEMY?'<button class="btn" data-act="wgoal" data-v="sa1">Study Standard Amazigh (Tifinagh)</button>':'')+'<button class="btn" data-act="placement">I know some already: find my level</button><button class="btn" data-act="wgoal" data-v="">Just look around</button></div></div>';
  var b=m.querySelector('button');if(b)b.focus();}
function toApp(page){S.view='app';if(page)S.lpage=page;render();window.scrollTo(0,0);}
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!$('#modal').hidden)closeModal();});
document.addEventListener('change',function(ev){var t=ev.target;var a=t.getAttribute&&t.getAttribute('data-act');if(!a)return;
  if(a==='setstatus'){S.status[t.getAttribute('data-id')]=t.value;render();toast('Status: '+t.options[t.selectedIndex].text+'.');}
  else if(a==='pickedit'){collectDraft();S.editId=t.value;draft=null;render();}
  else if(a==='togglefree'){var ids=freeIds().slice(),id=t.getAttribute('data-id'),i=ids.indexOf(id);if(t.checked&&i<0)ids.push(id);if(!t.checked&&i>-1)ids.splice(i,1);S.freeIds=ids;save();render();}
  else if(a==='mission'&&P){P.state.mission=t.checked;}
});
document.addEventListener('click',function(ev){
  var t=ev.target.closest('[data-act]');if(!t||t.tagName==='SELECT'||(t.tagName==='INPUT'&&t.type==='checkbox'))return;
  var a=t.getAttribute('data-act'),id=t.getAttribute('data-id'),v=t.getAttribute('data-v'),i=parseInt(t.getAttribute('data-i'),10);
  if(a==='rec'){var rk=t.getAttribute('data-k');
    if(REC&&REC.k===rk){REC.mr.stop();return;}
    if(REC){toast('Stop the current recording first.');return;}
    if(!navigator.mediaDevices||!window.MediaRecorder){toast('This browser cannot record. Upload a file instead.');return;}
    navigator.mediaDevices.getUserMedia({audio:true}).then(function(stream){var chunks=[],mr=new MediaRecorder(stream);REC={k:rk,mr:mr};
      mr.ondataavailable=function(e){if(e.data&&e.data.size)chunks.push(e.data);};
      mr.onstop=function(){stream.getTracks().forEach(function(x){x.stop();});var blob=new Blob(chunks,{type:mr.mimeType||'audio/webm'});REC=null;
        if(AUD[rk]&&AUD[rk].indexOf('blob:')===0)try{URL.revokeObjectURL(AUD[rk]);}catch(e){}
        AUD[rk]=URL.createObjectURL(blob);S.audioNames[rk]='recording';render();
        var pl0=$('#player');if(pl0){pl0.src=AUD[rk];pl0.play().catch(function(){});} /* play it back right away */
        sendAudio(rk,blob).then(function(ok){toast(ok?'Saved to the server.':'Recorded. Kept in this browser tab only (sign in as content manager and be online to save it).');});};
      mr.start();render();}).catch(function(){toast('Microphone permission was refused.');});return;}
  if(a==='play'){var k=t.getAttribute('data-k'),pl=$('#player');
    if(k&&AUD[k]){pl.src=AUD[k];pl.play().catch(function(){});t.classList.add('on');pl.onended=function(){t.classList.remove('on');};}
    else{t.classList.add('on');setTimeout(function(){t.classList.remove('on');},900);if(!play.t){play.t=1;toast(ADMIN?'No recording yet. Add one in the Content manager view.':'No recording for this phrase yet.');}}return;}
  if(a==='home'){MENU=false;closeModal();S.view=S.user?'app':'landing';if(S.user)S.lpage='home';render();window.scrollTo(0,0);}
  else if(a==='script'){S.script=v;render();}
  else if(a==='theme'){var cur=document.documentElement.getAttribute('data-theme');var dark=cur?cur==='dark':window.matchMedia('(prefers-color-scheme: dark)').matches;document.documentElement.setAttribute('data-theme',dark?'light':'dark');try{localStorage.setItem('t30_theme',dark?'light':'dark');}catch(e){}render();}
  else if(a==='role'){if(v==='teacher'&&!ADMIN)return;S.role=v;S.view='app';draft=null;render();window.scrollTo(0,0);}
  else if(a==='lnav'){if(v==='review'){if(!Object.keys(S.cards).length){toast('Finish a lesson first: its phrases come here for review.');return;}startReview();return;}S.lpage=v;wTrack='all';toApp();}
  else if(a==='tnav'){collectDraft();S.tpage=v;render();window.scrollTo(0,0);}
  else if(a==='opentrack'){S.track=v;PICK=v;toApp('courses');}
  else if(a==='signin'){if(S.user)toApp();else{S.authMode='in';S.view='auth';MENU=false;render();window.scrollTo(0,0);}}
  else if(a==='menu'){MENU=!MENU;render();var mb=$('.menu-btn');if(mb)mb.focus();}
  else if(a==='auth'||a==='start'){if(S.user)toApp();else{S.authMode='up';S.view='auth';render();window.scrollTo(0,0);}}
  else if(a==='demo'){login('demo@learner.test');}
  else if(a==='authmode'){S.authMode=S.authMode==='in'?'up':'in';render();}
  else if(a==='social'){var pv=v,pn=SOCIALS.filter(function(s){return s[0]===pv;})[0][1];
    if(!API.cfg[pv]){toast(pn+' sign-in is not connected yet. Use your email, or the demo learner, for now.');return;}
    api('/api/auth/sign-in/social',{provider:pv,callbackURL:'/app/'}).then(function(r){if(r.data&&r.data.url)location.href=r.data.url;else toast(pn+' sign-in is not available right now.');}).catch(function(){toast('No connection. Try again.');});}
  else if(a==='hero'){heroI=i;render();}
  else if(a==='go'){location.href=t.getAttribute('data-to');}
  else if(a==='scroll'){var el=document.getElementById(t.getAttribute('data-to'));if(el)el.scrollIntoView({behavior:'smooth'});}
  else if(a==='buy'){openCheckout(t.getAttribute('data-plan')||null);}
  else if(a==='pick'){chosenPlan=v;openCheckout();}
  else if(a==='method'){chosenMethod=v;openCheckout();}
  else if(a==='mclose'){closeModal();}
  else if(a==='pay'&&S.user&&S.user.real){startPay(chosenPlan,t);}
  else if(a==='pay'){t.disabled=true;t.textContent='Processing...';setTimeout(function(){var amt=PLANS[chosenPlan].price;
      S.plan=chosenPlan;S.receipts.unshift({at:Date.now(),plan:PLANS[chosenPlan].name,amount:amt,method:chosenMethod==='card'?'Stripe · card':'PayPal'});if(chosenPlan==='tourist')S.track='tourist';save();
      var m=$('#modal');m.innerHTML='<div class="scrim"><div class="modal" role="dialog" aria-modal="true"><h2>You are in</h2><p class="muted">'+PLANS[S.plan].name+' unlocked. A receipt is in your account. In production the Stripe or PayPal webhook unlocks access.</p><button class="btn btn-primary btn-lg" data-act="mdone">Go to my dashboard</button></div></div>';render();var b=m.querySelector('button');if(b)b.focus();},900);}
  else if(a==='export'){fetch('/api/account/export',{credentials:'same-origin',cache:'no-store'}).then(function(r){if(!r.ok)throw new Error('x');return r.blob();}).then(function(b){var u=URL.createObjectURL(b),l=document.createElement('a');l.href=u;l.download='tachelhit30-my-data.json';document.body.appendChild(l);l.click();l.remove();setTimeout(function(){URL.revokeObjectURL(u);},1000);toast('Your data was downloaded.');}).catch(function(){toast('Could not download your data. Sign in again and retry.');});}
  else if(a==='delacct'){var m=$('#modal');m.hidden=false;m.innerHTML='<div class="scrim"><div class="modal" role="dialog" aria-modal="true" aria-labelledby="mt1"><h2 id="mt1">Delete your account?</h2><p class="muted">This permanently removes your account, progress, reviews, certificates and purchase records. It cannot be undone. An active Academy subscription must be cancelled first, so you are never billed after deleting.</p><div><label for="delpw">Password (leave empty if you signed in with Google)</label><input class="field" id="delpw" type="password" autocomplete="current-password"></div><button class="btn btn-primary btn-lg" data-act="delgo" id="delbtn">Delete everything</button><button class="btn" data-act="mclose">Keep my account</button></div></div>';var f=$('#delpw');if(f)f.focus();}
  else if(a==='delgo'){var pw=($('#delpw')||{}).value||'',body={};if(pw)body.password=pw;t.disabled=true;
    api('/api/auth/delete-user',body).then(function(x){if(x.ok){try{localStorage.removeItem('t30c_state');}catch(e){}location.replace('/app/');return;}
      t.disabled=false;toast((x.data&&x.data.message)?x.data.message:'Could not delete the account. Sign in again and retry.');}).catch(function(){t.disabled=false;toast('No connection. Nothing was deleted.');});}
  else if(a==='soonsend'){var em=($('#soonmail')||{}).value||'',hp=($('#soonhp')||{}).value||'';
    api('/api/waitlist',{email:em,plan:v||null,website:hp}).then(function(x){if(x.ok){closeModal();toast('Thank you. We will write to you when it opens.');}else toast(x.status===400?'Please check the email address.':'Could not save your email right now. Try again later.');});}
  else if(a==='wexport'){exportBank(v);}
  else if(a==='placement'){closeModal();placeStart();}
  else if(a==='pq'){placeAnswer(+v);}
  else if(a==='pskip'){placeAnswer(-1);}
  else if(a==='pclose'){PL=null;closeModal();}
  else if(a==='pgo'){PL=null;closeModal();S.track=v;PICK=v;toApp('courses');}
  else if(a==='wgoal'){closeModal();if(v){S.track=v;PICK=v;toApp('courses');}else toApp('home');}
  else if(a==='mdone'){closeModal();toApp('home');}
  else if(a==='apick'){chosenAcad=v;openAcad();}
  else if(a==='amethod'){chosenMethod=v;openAcad();}
  else if(a==='apay'&&S.user&&S.user.real){startPay(chosenAcad,t);}
  else if(a==='apay'){t.disabled=true;t.textContent='Processing...';setTimeout(function(){var x=ACAD_PLANS[chosenAcad],rn=new Date();if(chosenAcad==='acad_year')rn.setFullYear(rn.getFullYear()+1);else rn.setMonth(rn.getMonth()+1);
      S.acad={cycle:chosenAcad,since:Date.now(),renews:rn.getTime()};S.receipts.unshift({at:Date.now(),plan:x.name,amount:x.price,method:chosenMethod==='card'?'Stripe · subscription':'PayPal · subscription'});if(!isAcad(S.track))S.track='sa1';save();
      var m=$('#modal');m.innerHTML='<div class="scrim"><div class="modal" role="dialog" aria-modal="true"><h2>Welcome to the Academy</h2><p class="muted">All academic lessons, the grammar library and the verb lab are open. In production the subscription webhook grants and renews access.</p><button class="btn btn-primary btn-lg" data-act="mdone">Go to my dashboard</button></div></div>';render();var b=m.querySelector('button');if(b)b.focus();},900);}
  else if(a==='acadcancel'&&S.user&&S.user.real){toast('Cancel from your Stripe or PayPal account. Write to us if you need help.');}
  else if(a==='acadcancel'){S.acad=null;save();render();toast('Test subscription cancelled.');}
  else if(a==='kb'||a==='kbsp'||a==='kbdel'){var el=$('#'+t.getAttribute('data-t'));if(!el||el.disabled)return;var st0=el._caret!=null?Math.min(el._caret,el.value.length):el.value.length,en0=el._caretEnd!=null&&el._caret!=null?Math.min(el._caretEnd,el.value.length):st0,val=el.value;
    if(a==='kbdel'){if(st0===en0&&st0>0){var cut=val.charAt(st0-1)==='ⵯ'?2:1;el.value=val.slice(0,st0-cut)+val.slice(en0);st0-=cut;}else{el.value=val.slice(0,st0)+val.slice(en0);}en0=st0;}
    else{var ch=a==='kbsp'?' ':t.getAttribute('data-ch');el.value=val.slice(0,st0)+ch+val.slice(en0);st0=en0=st0+ch.length;}
    el._caret=st0;el._caretEnd=en0;if(P&&el.id==='ans')P.state.val=el.value;}
  else if(a==='kbcopy'){var o2=$('#kbout');if(!o2)return;try{navigator.clipboard.writeText(o2.value).then(function(){toast('Copied.');},function(){o2.select();toast('Select and copy the text.');});}catch(e){o2.select();toast('Select and copy the text.');}}
  else if(a==='kbsys'){var o4=$('#kbout');if(!o4)return;var sysOn=o4.getAttribute('inputmode')==='none';o4.setAttribute('inputmode',sysOn?'text':'none');t.classList.toggle('btn-primary',sysOn);o4.blur();if(sysOn)o4.focus();}
  else if(a==='kbclear'){var o3=$('#kbout');if(o3)o3.value='';}
  else if(a==='vpick'){var vb=VERBS.filter(function(x){return x.v===v;})[0];if(vb&&!vb.free&&!S.acad){openCheckout('acad_year');return;}S.vlab=v;render();}
  else if(a==='gopen'){S.gopen=v;render();var ge=document.getElementById('gr-'+v);if(ge)ge.scrollIntoView({behavior:'smooth',block:'start'});}
  else if(a==='logout'){if(S.user&&S.user.real){clearTimeout(PUSHT);var pb=stateSlice();(SYNCED&&JSON.stringify(pb)!==PUSHED?api('/api/state',{state:pb}):Promise.resolve()).catch(function(){}).then(function(){return api('/api/auth/sign-out',{});}).catch(function(){});var F2=fresh();STATE_KEYS.concat(['progress','plan','acad','receipts']).forEach(function(k){S[k]=F2[k];});SYNCED=false;PUSHED='';}S.user=null;ADMIN=false;S.role='learner';closeModal();S.view='landing';render();}
  else if(a==='reset'){var sc=S.script;S=fresh();S.script=sc;S.view='landing';applyEdits();draft=null;closeModal();render();toast('Demo data cleared.');}
  else if(a==='track'){S.track=v;PICK=v;render();}
  else if(a==='ttrack'){S.ttrack=v;render();}
  else if(a==='wfilter'){wTrack=v;$$('[data-act=wfilter]').forEach(function(b){b.setAttribute('aria-pressed',b===t?'true':'false');});filterWords();}
  else if(a==='lesson'){startLesson(id);}
  else if(a==='dash'){P=null;R=null;T=null;toApp('home');}
  else if(a==='tocerts'){T=null;P=null;toApp('certs');}
  else if(a==='test'){startTest(v);}
  else if(a==='tmc'){var st=T.state;if(st.ok)return;st.chosen=[i];st.ok=true;st.right=!!T.qs[T.i].opts[i].ok;
    if(!st.right){var ci=-1;T.qs[T.i].opts.forEach(function(o,j){if(o.ok)ci=j;});st.chosen.push(ci);}if(st.right)T.correct++;render();}
  else if(a==='tnext'){if(T.i===T.qs.length-1){T.done=true;var sc=Math.round(T.correct/T.qs.length*100);if(T.real&&sc>=80&&!S.certs[T.track]){S.certs[T.track]={score:sc,at:Date.now()};save();}}else{T.i++;T.state={};}render();window.scrollTo(0,0);}
  else if(a==='close'){if(P&&P.preview){P=null;S.view='app';S.role='teacher';S.tpage='editor';render();return;}P=null;toApp();}
  else if(a==='next'){if(P.step===STEPS.length-1)finishLesson();else{P.step++;P.state={};render();window.scrollTo(0,0);}}
  else if(a==='back'){if(P.step>0){P.step--;render();}}
  else if(a==='rate'){S.rate[id]=(S.rate[id]===v?null:v);render();}
  else if(a==='mc'){var e=P.ex[P.i],st2=P.state;st2.chosen=st2.chosen||[];if(st2.chosen.indexOf(i)>-1)return;st2.chosen.push(i);if(e.opts[i].ok)exOk();else{st2.missed=true;st2.msg='no';render();}}
  else if(a==='ml'){P.state.selL=i;P.state.wrongR=null;render();}
  else if(a==='mr'){var e2=P.ex[P.i],s2=P.state;if(s2.selL==null){toast('Pick an item on the left first.');return;}
    var lid=e2.ids[s2.selL],rid=e2.right[i];s2.matched=s2.matched||[];
    if(lid===rid){s2.matched.push(lid);s2.selL=null;s2.wrongR=null;if(s2.matched.length===e2.ids.length)exOk();else render();}
    else{s2.missed=true;s2.wrongR=i;render();}}
  else if(a==='ta'){var s3=P.state;s3.built=s3.built||[];s3.built.push(i);render();}
  else if(a==='tr'){P.state.built.splice(i,1);render();}
  else if(a==='check'){var e4=P.ex[P.i],b2=(P.state.built||[]).map(function(pi){return e4.pool[pi];});
    if(b2.join('|')===e4.ans.join('|'))exOk();else{P.state.built=[];exMiss(tx('The answer is: ','الجواب: ')+(e4.raw?'<span class="tif" lang="zgh">'+e4.ans.join('')+'</span>':ts(e4.ans.join(' '))));}}
  else if(a==='exnext'){if(P.i===P.ex.length-1){P.step++;P.state={};}else{P.i++;P.state={};}render();window.scrollTo(0,0);}
  else if(a==='review'){startReview();}
  else if(a==='goal'){S.goal=+v;save();render();}
  else if(a==='reveal'){R.show=true;render();}
  else if(a==='grade'){var k2=R.q[R.i],c=S.cards[k2];
    if(v==='good'){c.box=Math.min(c.box+1,5);c.due=Date.now()+INTERVAL[c.box]*86400000;toast(INTERVAL[c.box]?'Next review in '+INTERVAL[c.box]+' day'+(INTERVAL[c.box]===1?'':'s')+'.':'Back later today.');}
    else{c.box=1;c.due=Date.now();}
    c.at=Date.now();bumpStreak();save();R.graded++;R.i++;R.show=false;render();}
  else if(a==='edit'){collectDraft();S.editId=id;draft=null;S.tpage='editor';render();window.scrollTo(0,0);}
  else if(a==='vadd'){collectDraft();draft.vocab.push(['','']);draft.pid.push(newPid(BY[draft.id],draft.pid));NOCOLLECT=true;render();}
  else if(a==='vmove'){collectDraft();var d=+t.getAttribute('data-d'),j=i+d;if(j<0||j>=draft.vocab.length)return;[draft.vocab,draft.pid].forEach(function(arr){var x=arr[i];arr[i]=arr[j];arr[j]=x;});NOCOLLECT=true;render();}
  else if(a==='vdel'){collectDraft();if(draft.vocab.length<=4){toast('A lesson needs at least 4 phrases for its exercises.');return;}draft.vocab.splice(i,1);draft.pid.splice(i,1);NOCOLLECT=true;render();}
  else if(a==='esave'){collectDraft();var keep=draft.vocab.map(function(v){return !!(v[0].trim()&&v[1].trim());}),clean=draft.vocab.filter(function(v,x){return keep[x];}),cpid=draft.pid.filter(function(p,x){return keep[x];});
    if(clean.length<4){toast('Fill in at least 4 phrases before saving.');return;}
    S.edits[draft.id]={title:draft.title.trim()||ORIGINAL[draft.id].title,can:draft.can,pattern:draft.pattern,culture:draft.culture,mission:draft.mission,vocab:clean,pid:cpid};
    applyEdits();draft=null;save();render();toast('Lesson saved. Learners see the change right away.');}
  else if(a==='erevert'){delete S.edits[S.editId];applyEdits();draft=null;save();render();toast('Restored the book version.');}
  else if(a==='epreview'){collectDraft();startLesson(S.editId,true);}
});
function play(){}
var PLAN_IDS=['tourist','full','acad_month','acad_year'];
function bootAuth(){
  api('/api/config').then(function(c){
    if(c.ok&&c.data)API.cfg=c.data;
    API.cfgLoaded=true;
    if(S.view==='auth'||S.view==='landing')render();
    if(!API.cfg.auth)return;
    return api('/api/auth/get-session').then(function(s){
      var u=s.ok&&s.data&&s.data.user;
      if(u){S.user={email:u.email,name:u.name,real:true,created:Date.parse(u.createdAt)||0};if(S.view==='landing'||S.view==='auth')S.view='app';save();render();maybeWelcome();syncProgress();syncState();checkAdmin();
        var qs=new URLSearchParams(location.search),paid=qs.get('paid');
        syncAccess().then(function(){if(paid&&PLAN_IDS.indexOf(paid)>-1)welcome(paid);else if(qs.get('canceled'))toast('Payment canceled. Nothing was charged.');});
        if(paid||qs.get('canceled'))history.replaceState(null,'','/app/');}
      else if(S.user&&S.user.real){S.user=null;S.view='landing';save();render();}
    });
  }).catch(function(){});
}
if(/[?&]signin=1/.test(location.search)&&!S.user){S.authMode='in';S.view='auth';}
else if(/[?&]signup=1/.test(location.search)&&!S.user){S.authMode='up';S.view='auth';}
render();
loadServerAudio();
if('serviceWorker' in navigator){window.addEventListener('load',function(){navigator.serviceWorker.register('/sw.js').catch(function(){});});}
bootAuth();

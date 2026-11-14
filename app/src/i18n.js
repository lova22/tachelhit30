/* ---------- UI language: English by default, French / Arabic from ?lang= or the saved choice.
   Audio, lesson keys and saved progress are language-independent: only visible text is swapped. ---------- */
var UIL=(function(){var m=/[?&]lang=(fr|ar|es|en)\b/.exec(location.search),v=m&&m[1];
  try{if(v)localStorage.setItem('t30c_lang',v);else v=localStorage.getItem('t30c_lang');}catch(e){}
  return /^(fr|ar|es)$/.test(v)?v:'en';})();
var I18N=null,I18N_DONE=typeof WeakSet==='function'?new WeakSet():null;
function i18nLookup(k){
  if(!I18N)return null;
  if(Object.prototype.hasOwnProperty.call(I18N.s,k))return I18N.s[k];
  var p=I18N.p||[];
  for(var i=0;i<p.length;i++){var m=p[i][0].exec(k);if(m)return p[i][1].replace(/\$(t?)(\d)/g,function(_,t,d){var v=m[+d];if(v==null)return '';if(t){var r=i18nLookup(v);return r==null?v:r;}return v;});}
  return null;}
function i18nText(n){
  if(I18N_DONE.has(n))return;
  var raw=n.nodeValue,k=raw.replace(/\s+/g,' ').trim();if(!k)return;
  var t=i18nLookup(k);
  if(t!=null){var a=/^\s*/.exec(raw)[0],b=/\s*$/.exec(raw)[0];n.nodeValue=a+t+b;}
  I18N_DONE.add(n);}
var I18N_ATTR=['aria-label','placeholder','title','alt','data-tip'];
function i18nLink(el){
  var h=el.getAttribute&&el.nodeName==='A'&&el.getAttribute('href');
  if(!h||h.charAt(0)!=='/')return;
  var m=/^([^?#]*)(.*)$/.exec(h),to=I18N_LINKS[UIL]&&I18N_LINKS[UIL][m[1]];
  if(to)el.setAttribute('href',to+m[2]);}
function i18nAttrs(el){
  i18nLink(el);
  for(var i=0;i<I18N_ATTR.length;i++){var a=I18N_ATTR[i],v=el.getAttribute&&el.getAttribute(a);
    if(v){var t=i18nLookup(v.replace(/\s+/g,' ').trim());if(t!=null)el.setAttribute(a,t);}}}
function i18nTree(root){
  if(!I18N||!root)return;
  if(root.nodeType===3){if(root.parentNode&&!/^(SCRIPT|STYLE)$/.test(root.parentNode.nodeName))i18nText(root);return;}
  if(root.nodeType!==1)return;
  var w=document.createTreeWalker(root,5),n,t=[];
  i18nAttrs(root);
  while((n=w.nextNode())){
    if(n.nodeType===3){if(!/^(SCRIPT|STYLE)$/.test(n.parentNode.nodeName))t.push(n);}
    else i18nAttrs(n);}
  t.forEach(i18nText);}
function i18nStart(dict){
  I18N=dict;
  document.documentElement.lang=UIL;document.documentElement.dir=UIL==='ar'?'rtl':'ltr';
  var t=i18nLookup(document.title);if(t!=null)document.title=t;
  var md=document.querySelector('meta[name=description]');if(md){var d=i18nLookup(md.content);if(d!=null)md.content=d;}
  i18nTree(document.body);
  new MutationObserver(function(ms){ms.forEach(function(m){for(var i=0;i<m.addedNodes.length;i++)i18nTree(m.addedNodes[i]);});})
    .observe(document.body,{childList:true,subtree:true});
  document.documentElement.classList.remove('i18n-wait');}
if(UIL!=='en'){
  var _s=document.createElement('script');_s.src=I18N_FILES[UIL];_s.onload=function(){i18nStart(window.T30I18N&&window.T30I18N[UIL]);};
  _s.onerror=function(){document.documentElement.classList.remove('i18n-wait');};
  document.head.appendChild(_s);
  setTimeout(function(){document.documentElement.classList.remove('i18n-wait');},2500);}

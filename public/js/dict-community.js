// "Suggest a word" and "Report a problem" forms, the "Edit" link for the manager, and the empty-section links.
(function () {
  var LG = (document.documentElement.lang || 'en').slice(0, 2);
  var TX = {
    en: { add: 'Suggest a word', report: 'Report a problem with this word', word: 'The word (Latin letters or Tifinagh)', meaning: 'Its meaning, in any language (and where it is used, if you know)', wrong: 'What is wrong or missing? A correction, a better meaning, a spelling…', email: 'Your email (optional, only if you want an answer)', site: 'Website', send: 'Send', req: 'Please fill in the required fields.', sending: 'Sending…', thanks: 'Thank you! We will check it. Nothing is published before it is reviewed.', rate: 'You have already sent several messages. Please try again later.', bad: 'That email address looks incorrect.', fail: 'Sorry, sending failed. Please try again.', suggest: 'I can suggest ', edit: 'Edit this word (manager)' },
    fr: { add: 'Proposer un mot', report: 'Signaler un problème avec ce mot', word: 'Le mot (lettres latines ou tifinagh)', meaning: 'Son sens, dans la langue de votre choix (et où il est utilisé, si vous le savez)', wrong: 'Qu’est-ce qui est faux ou manquant ? Une correction, un meilleur sens, une orthographe…', email: 'Votre e-mail (facultatif, seulement si vous voulez une réponse)', site: 'Site web', send: 'Envoyer', req: 'Veuillez remplir les champs obligatoires.', sending: 'Envoi…', thanks: 'Merci ! Nous allons le vérifier. Rien n’est publié avant relecture.', rate: 'Vous avez déjà envoyé plusieurs messages. Veuillez réessayer plus tard.', bad: 'Cette adresse e-mail semble incorrecte.', fail: 'Désolé, l’envoi a échoué. Veuillez réessayer.', suggest: 'Je peux proposer ', edit: 'Modifier ce mot (gestionnaire)' },
    es: { add: 'Proponer una palabra', report: 'Informar de un problema con esta palabra', word: 'La palabra (letras latinas o tifinagh)', meaning: 'Su significado, en el idioma que prefieras (y dónde se usa, si lo sabes)', wrong: '¿Qué es incorrecto o falta? Una corrección, un significado mejor, una ortografía…', email: 'Tu correo electrónico (opcional, solo si quieres una respuesta)', site: 'Sitio web', send: 'Enviar', req: 'Rellena los campos obligatorios.', sending: 'Enviando…', thanks: '¡Gracias! Lo revisaremos. No se publica nada antes de su revisión.', rate: 'Ya has enviado varios mensajes. Inténtalo de nuevo más tarde.', bad: 'Esa dirección de correo electrónico no parece correcta.', fail: 'Lo sentimos, el envío ha fallado. Inténtalo de nuevo.', suggest: 'Puedo proponer ', edit: 'Editar esta palabra (gestor)' },
    ar: { add: 'اقترح كلمة', report: 'أبلغ عن مشكلة في هذه الكلمة', word: 'الكلمة (بالحروف اللاتينية أو تيفيناغ)', meaning: 'معناها بأي لغة (ومكان استعمالها إن كنت تعرفه)', wrong: 'ما الخطأ أو النقص؟ تصحيح أو معنى أفضل أو إملاء…', email: 'بريدك الإلكتروني (اختياري، فقط إن أردت ردًا)', site: 'موقع إلكتروني', send: 'أرسل', req: 'يرجى ملء الحقول المطلوبة.', sending: 'جارٍ الإرسال…', thanks: 'شكرًا! سنتحقق منها. لا يُنشر شيء قبل مراجعته.', rate: 'أرسلت عدة رسائل بالفعل. حاول مرة أخرى لاحقًا.', bad: 'عنوان البريد الإلكتروني لا يبدو صحيحًا.', fail: 'عذرًا، لم تُرسَل الرسالة. حاول مرة أخرى.', suggest: 'يمكنني أن أقترح ', edit: 'تعديل هذه الكلمة (المدير)' }
  };
  var T = TX[LG] || TX.en;
  function el(t, props, kids) { var e = document.createElement(t); Object.keys(props || {}).forEach(function (k) { if (k === 'text') e.textContent = props[k]; else e.setAttribute(k, props[k]); }); (kids || []).forEach(function (c) { e.append(c); }); return e; }
  function field(label, name, opts) {
    opts = opts || {};
    var l = el('label', { text: label }), i = el(opts.area ? 'textarea' : 'input', { name: name });
    if (!opts.area) i.type = opts.type || 'text'; if (opts.max) i.maxLength = opts.max; if (opts.req) i.required = true; if (opts.ph) i.placeholder = opts.ph;
    if (opts.area) i.rows = 3; l.append(i); return l;
  }
  function build(box, kind) {
    var slug = box.getAttribute('data-slug') || '', word = box.getAttribute('data-word') || '';
    box.textContent = '';
    var det = el('details', { class: 'fb' });
    det.append(el('summary', { class: 'btn btn-sm', text: kind === 'add' ? T.add : T.report }));
    var f = el('form', { class: 'fbform', novalidate: '' });
    if (kind === 'add') { f.append(field(T.word, 'word', { max: 120, req: true })); f.append(field(T.meaning, 'text', { area: true, max: 1000, req: true })); }
    else f.append(field(T.wrong, 'text', { area: true, max: 1000, req: true }));
    f.append(field(T.email, 'email', { type: 'email', max: 254 }));
    var hp = field(T.site, 'website', { max: 50 }); hp.className = 'hp'; hp.setAttribute('aria-hidden', 'true'); hp.querySelector('input').tabIndex = -1; hp.querySelector('input').autocomplete = 'off'; f.append(hp);
    var msg = el('p', { class: 'sub', role: 'status', 'aria-live': 'polite' });
    var btn = el('button', { class: 'btn btn-primary', type: 'submit', text: T.send });
    f.append(btn, msg);
    f.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var d = {}; new FormData(f).forEach(function (v, k) { d[k] = v; });
      d.kind = kind; d.slug = slug; if (kind === 'report') d.word = word;
      if (String(d.text || '').trim().length < 3 || (kind === 'add' && !String(d.word || '').trim())) { msg.textContent = T.req; return; }
      btn.disabled = true; msg.textContent = T.sending;
      fetch('/api/dictionary-feedback', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(d) })
        .then(function (r) { return r.json().then(function (j) { return { ok: r.ok, j: j }; }); })
        .then(function (x) {
          if (x.ok) { f.reset(); msg.textContent = T.thanks; }
          else { btn.disabled = false; msg.textContent = x.j && x.j.error === 'rate' ? T.rate : x.j && x.j.error === 'bad email' ? T.bad : T.fail; }
        }).catch(function () { btn.disabled = false; msg.textContent = T.fail; });
    });
    det.append(f); box.append(det); return det;
  }
  document.querySelectorAll('.fbbox').forEach(function (b) { build(b, 'report'); });
  var add = document.getElementById('suggest-word'); if (add) build(add, 'add');
  document.querySelectorAll('[data-open-report]').forEach(function (a) {
    a.addEventListener('click', function (ev) {
      var box = document.getElementById('report'); if (!box) return; ev.preventDefault();
      var det = box.querySelector('details'); if (det) det.open = true;
      var ta = box.querySelector('textarea'); if (ta) { if (!ta.value) ta.value = T.suggest + a.getAttribute('data-open-report') + ': '; ta.focus(); }
      box.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  });
  // The content manager gets a shortcut to edit the word being read.
  var slugBox = document.querySelector('.fbbox');
  if (slugBox) fetch('/api/me').then(function (r) { return r.json(); }).then(function (me) {
    if (me && me.admin) { var a = el('a', { class: 'btn btn-sm', href: '/manage/dictionary/?status=all&q=' + encodeURIComponent(slugBox.getAttribute('data-word') || ''), text: T.edit }); slugBox.after(a); }
  }).catch(function () {});
})();

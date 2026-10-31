// "Suggest a word" and "Report a problem" forms, the "Edit" link for the manager, and the empty-section links.
(function () {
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
    det.append(el('summary', { class: 'btn btn-sm', text: kind === 'add' ? 'Suggest a word' : 'Report a problem with this word' }));
    var f = el('form', { class: 'fbform', novalidate: '' });
    if (kind === 'add') { f.append(field('The word (Latin letters or Tifinagh)', 'word', { max: 120, req: true })); f.append(field('Its meaning, in any language (and where it is used, if you know)', 'text', { area: true, max: 1000, req: true })); }
    else f.append(field('What is wrong or missing? A correction, a better meaning, a spelling…', 'text', { area: true, max: 1000, req: true }));
    f.append(field('Your email (optional, only if you want an answer)', 'email', { type: 'email', max: 254 }));
    var hp = field('Website', 'website', { max: 50 }); hp.className = 'hp'; hp.setAttribute('aria-hidden', 'true'); hp.querySelector('input').tabIndex = -1; hp.querySelector('input').autocomplete = 'off'; f.append(hp);
    var msg = el('p', { class: 'sub', role: 'status', 'aria-live': 'polite' });
    var btn = el('button', { class: 'btn btn-primary', type: 'submit', text: 'Send' });
    f.append(btn, msg);
    f.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var d = {}; new FormData(f).forEach(function (v, k) { d[k] = v; });
      d.kind = kind; d.slug = slug; if (kind === 'report') d.word = word;
      if (String(d.text || '').trim().length < 3 || (kind === 'add' && !String(d.word || '').trim())) { msg.textContent = 'Please fill in the required fields.'; return; }
      btn.disabled = true; msg.textContent = 'Sending…';
      fetch('/api/dictionary-feedback', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(d) })
        .then(function (r) { return r.json().then(function (j) { return { ok: r.ok, j: j }; }); })
        .then(function (x) {
          if (x.ok) { f.reset(); msg.textContent = 'Thank you! We will check it. Nothing is published before it is reviewed.'; }
          else { btn.disabled = false; msg.textContent = x.j && x.j.error === 'rate' ? 'You have sent several messages already. Please try again later.' : x.j && x.j.error === 'bad email' ? 'That email address does not look right.' : 'Sorry, it did not send. Please try again.'; }
        }).catch(function () { btn.disabled = false; msg.textContent = 'Sorry, it did not send. Please try again.'; });
    });
    det.append(f); box.append(det); return det;
  }
  document.querySelectorAll('.fbbox').forEach(function (b) { build(b, 'report'); });
  var add = document.getElementById('suggest-word'); if (add) build(add, 'add');
  document.querySelectorAll('[data-open-report]').forEach(function (a) {
    a.addEventListener('click', function (ev) {
      var box = document.getElementById('report'); if (!box) return; ev.preventDefault();
      var det = box.querySelector('details'); if (det) det.open = true;
      var ta = box.querySelector('textarea'); if (ta) { if (!ta.value) ta.value = 'I can suggest ' + a.getAttribute('data-open-report') + ': '; ta.focus(); }
      box.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  });
  // The content manager gets a shortcut to edit the word being read.
  var slugBox = document.querySelector('.fbbox');
  if (slugBox) fetch('/api/me').then(function (r) { return r.json(); }).then(function (me) {
    if (me && me.admin) { var a = el('a', { class: 'btn btn-sm', href: '/manage/dictionary/?status=all&q=' + encodeURIComponent(slugBox.getAttribute('data-word') || ''), text: 'Edit this word (manager)' }); slugBox.after(a); }
  }).catch(function () {});
})();

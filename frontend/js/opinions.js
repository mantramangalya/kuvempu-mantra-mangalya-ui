/* "What people says?" - Home + Community pages. Data: data/people-opinion-about-mm.json, photos: images/people-opinion-about-mm/ */
(function () {
  'use strict';
  var kn = { "op.title": "ಜನರ ಅಭಿಪ್ರಾಯ", "op.more": "ಇನ್ನಷ್ಟು ಓದಿ", "op.close": "ಮುಚ್ಚಿ", "op.soon": "ಶೀಘ್ರದಲ್ಲೇ ಬರಲಿದೆ", "op.soon.detail": "ಜನರ ಅಭಿಪ್ರಾಯಗಳು ಇಲ್ಲಿ ಕಾಣಿಸುತ್ತವೆ." },
      en = { "op.title": "What people says?", "op.more": "Read more", "op.close": "Close", "op.soon": "Coming soon", "op.soon.detail": "People's opinions will appear here." };
  window.MM_I18N = window.MM_I18N || { kn: {}, en: {} };
  Object.keys(kn).forEach(function (k) { window.MM_I18N.kn[k] = kn[k]; window.MM_I18N.en[k] = en[k]; });

  function start() {
    var M = window.MM, B = window.MM_BROWSE, box = document.getElementById('opinBox');
    if (!M || !B || !box) return;
    var t = M.t, esc = M.esc, $ = M.$, items = null, modal = null, opener = null;
    function pick(o) { return B.pick(o); }
    function text(s) { var v = Array.isArray(s.message) ? s.message : pick(s.message); if (Array.isArray(v)) v = v.join('\n'); return String(v == null ? '' : v); }
    function fmt(txt, multi) {
      var h = esc(txt).replace(/\r\n?/g, '\n');
      h = h.replace(/&quot;([^\n]*?)&quot;/g, '<strong class="says-quote">&quot;$1&quot;</strong>').replace(/“([^\n]*?)”/g, '<strong class="says-quote">“$1”</strong>');
      return multi ? h.replace(/\n/g, '<br>') : h.replace(/\n+/g, ' ');
    }
    function byline(s) {
      var f = s.image ? String(pick(s.image)).trim().replace(/^\/+/, '').split('/').pop() : '';
      var av = '<span class="says-av">' + (f ? '<img src="' + esc(M.ROOT + 'images/people-opinion-about-mm/' + encodeURIComponent(f)) + '" alt="" loading="lazy" data-says-img>' : '') + '<i class="bi bi-person-fill"></i></span>';
      return '<div class="says-by-wrap">' + av + '<div class="says-by"><b>' + esc(pick(s.name)) + '</b>' +
        (s.profession ? '<span><i class="bi bi-briefcase-fill"></i><em>' + esc(pick(s.profession)) + '</em></span>' : '') +
        (s.place ? '<span><i class="bi bi-geo-alt-fill"></i><em>' + esc(pick(s.place)) + '</em></span>' : '') + '</div></div>';
    }
    document.addEventListener('error', function (e) { var im = e.target; if (im && im.tagName === 'IMG' && im.hasAttribute('data-says-img') && im.closest('#opinBox,.opin-modal')) im.remove(); }, true);
    function close() { if (!modal || modal.hidden) return; modal.hidden = true; document.body.style.overflow = ''; if (opener && opener.focus) opener.focus(); }
    function open(i, from) {
      var s = items[i]; if (!s) return;
      if (!modal) {
        modal = document.createElement('div'); modal.className = 'modal'; modal.hidden = true; modal.setAttribute('role', 'dialog'); modal.setAttribute('aria-modal', 'true'); document.body.appendChild(modal);
        modal.addEventListener('click', function (e) { if (e.target === modal || e.target.closest('.modal-x')) close(); });
        document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
      }
      opener = from;
      modal.innerHTML = '<div class="modal-box sm says-modal opin-modal"><button type="button" class="modal-x" aria-label="' + esc(t('op.close')) + '"><i class="bi bi-x-lg"></i></button><i class="bi bi-quote says-q"></i><p class="says-full">' + fmt(text(s), true) + '</p>' + byline(s) + '</div>';
      modal.hidden = false; document.body.style.overflow = 'hidden'; $('.modal-x', modal).focus();
    }
    box.addEventListener('click', function (e) { var b = e.target.closest('[data-opin]'); if (b) open(+b.getAttribute('data-opin'), b); });
    function draw() {
      if (items === null) return;
      if (!items.length) { box.innerHTML = '<div class="placeholder-box"><i class="bi bi-hourglass-split"></i><b>' + esc(t('op.soon')) + '</b><br>' + esc(t('op.soon.detail')) + '</div>'; return; }
      B.paged(box, items, 5, function (s) {
        return '<article class="qcard opin"><i class="bi bi-quote qcard-i"></i><p class="says-msg">' + fmt(text(s), false) + '</p><button type="button" class="says-more" data-opin="' + items.indexOf(s) + '">' + esc(t('op.more')) + ' <i class="bi bi-arrow-right-short"></i></button>' + byline(s) + '</article>';
      }, 'list');
    }
    fetch(M.ROOT + 'data/people-opinion-about-mm.json').then(function (r) { if (!r.ok) throw 0; return r.json(); }).catch(function () { return null; }).then(function (j) {
      items = ((j && j.items) || []).filter(function (x) { return x && x.message; }); draw();
    });
    document.addEventListener('mm:lang', function () { draw(); if (modal && !modal.hidden) close(); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();

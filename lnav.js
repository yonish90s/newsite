/* תפריט צד שמאלי במחשב: קיצורים לפעולות שכבר קיימות באתר (לא משנה את הלוגיקה שלהן).
   נטען כסקריפט רגיל, מופיע רק בתצוגת מחשב (מעל 900px). אפשר לפתוח ולסגור; המצב נשמר בדפדפן. */
(function () {
  if (window.__bwLnav) return;
  window.__bwLnav = true;

  var isEn = function () { return document.documentElement.lang === 'en'; };
  var call = function (name, arg) { if (typeof window[name] === 'function') window[name](arg); };
  var KEY = 'bwl_closed';

  function saved() { try { return localStorage.getItem(KEY) === '1'; } catch (e) { return false; } }
  function save(v) { try { localStorage.setItem(KEY, v ? '1' : '0'); } catch (e) {} }
  function setClosed(v) {
    document.documentElement.classList.toggle('bwl-closed', !!v);
    save(!!v);
    var t = document.querySelector('#bw-lnav .bwl-toggle');
    if (t) { t.textContent = v ? '›' : '‹'; t.setAttribute('aria-label', v ? 'פתיחת התפריט' : 'סגירת התפריט'); t.title = t.getAttribute('aria-label'); }
  }

  var ITEMS = [
    { id: 'home', ic: '⌂', he: 'בית', en: 'Home', go: function () { call('navigateToPage', 'page-home-feed'); } },
    { id: 'msg', ic: '✉', he: 'הודעות', en: 'Messages', go: function () { call('openMessages'); } },
    { id: 'saved', ic: '★', he: 'שמורים', en: 'Saved', go: function () { call('openFavoritesPage'); } },
    { id: 'sub', ic: '◆', he: 'מנוי', en: 'Subscription', go: function () { call('subPageOpen'); } }
  ];

  /* ממלא את התפריט בכל עמודי האתר, לפי כפתורי הניווט הקיימים (נלחצים דרך הכפתור המקורי) */
  function fillPages(nav) {
    var box = nav.querySelector('.bwl-pages');
    if (!box) return;
    var src = Array.prototype.slice.call(document.querySelectorAll('.hdr-desk-nav button, .lib-desk-nav button'));
    var seen = {};
    var list = [];
    src.forEach(function (b) {
      var t = (b.textContent || '').trim();
      if (!t) return;
      /* מדלגים על עמודים שכבר מופיעים בתפריט, ועל כפתורים שמובילים לאותו מקום */
      var key = (b.dataset.t || '') + '|' + (b.getAttribute('onclick') || '');
      if (!b.dataset.t && !b.getAttribute('onclick')) key = 'label:' + t;
      if (seen[key]) return;
      seen[key] = 1;
      var NOT_PAGES = ['Accept', 'More ▾', 'More', 'Back', 'View', 'תצוגה', 'Lang'];
      var known = NOT_PAGES.indexOf(t) !== -1 || ITEMS.some(function (i) { return i.he === t || i.en === t; });
      if (known) return;
      list.push({ label: t, el: b });
    });
    box._pages = list;
    box.innerHTML = '';
    list.forEach(function (p, i) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'bwl-row bwl-page';
      btn.setAttribute('data-pg', String(i));
      var ic = document.createElement('span'); ic.className = 'bwl-ic bwl-word'; ic.textContent = (p.label.split(/\s+/)[0] || '').slice(0, 9);
      var tx = document.createElement('span'); tx.textContent = p.label;
      btn.appendChild(ic); btn.appendChild(tx);
      box.appendChild(btn);
    });
  }

  function build() {
    if (document.getElementById('bw-lnav') || !document.body) return;
    var en = isEn();
    var nav = document.createElement('nav');
    nav.id = 'bw-lnav';
    nav.setAttribute('aria-label', en ? 'Main menu' : 'תפריט ראשי');
    var html = '<div class="bwl-brand"><img class="bwl-logo" src="./logo.png?v=3" alt="" width="28" height="28"><span>' + (en ? 'Ideas for Products' : 'רעיונות למוצרים') + '</span></div>' +
      '<button type="button" class="bwl-new" data-act="upload">+ ' + (en ? 'New listing' : 'פרסום מודעה') + '</button>';
    ITEMS.forEach(function (i) {
      html += '<button type="button" class="bwl-row" data-id="' + i.id + '"><span class="bwl-ic">' + i.ic + '</span><span>' + (en ? i.en : i.he) + '</span></button>';
    });
    var silhouette = '<svg viewBox="0 0 40 40" width="28" height="28" aria-hidden="true"><rect width="40" height="40" rx="10" fill="#b8c2ff"/><circle cx="20" cy="15" r="6.5" fill="#1e2a6b"/><path d="M8 36c1.5-7 6.5-10 12-10s10.5 3 12 10z" fill="#1e2a6b"/></svg>';
    html += '<div class="bwl-pages"></div>';
    var TOOLS = [
      { sel: '#dm-pill', ic: '✈', en: 'Direct messages', he: 'הודעות ישירות' },
      { sel: '#global-chat-fab', ic: '💬', en: 'Public chat', he: 'צ׳אט ציבורי' },
      { sel: '.a11y-launcher', ic: '♿', en: 'Accessibility', he: 'נגישות' },
      { sel: '#site-ai-fab', ic: '✦', en: 'Free AI assistant', he: 'עוזר AI חינמי' }
    ];
    TOOLS.forEach(function (t) {
      html += '<button type="button" class="bwl-row" data-proxy="' + t.sel + '"><span class="bwl-ic">' + t.ic + '</span><span>' + (en ? t.en : t.he) + '</span></button>';
    });
    html += '<div class="bwl-acct-row">' +
      '<button type="button" class="bwl-row bwl-acct" data-act="acct"><span class="bwl-av">' + silhouette + '</span><span class="bwl-who"><b>' + (en ? 'My Organization' : 'הארגון שלי') + '</b><small>' + (en ? 'Free Plan' : 'תוכנית חינמית') + '</small></span></button>' +
      '<button type="button" class="bwl-toggle" data-act="close" aria-label="' + (en ? 'Close menu' : 'סגירת התפריט') + '" title="' + (en ? 'Close menu' : 'סגירת התפריט') + '">‹</button></div>';
    nav.innerHTML = html;
    nav.addEventListener('click', function (e) {
      var b = e.target.closest('button');
      if (!b) return;
      if (b.dataset.act === 'close') { setClosed(!document.documentElement.classList.contains('bwl-closed')); return; }
      if (b.dataset.pg !== undefined) {
        var box = nav.querySelector('.bwl-pages');
        var page = box && box._pages ? box._pages[+b.dataset.pg] : null;
        if (page && page.el) page.el.click();
        return;
      }
      if (b.dataset.proxy) { var real = document.querySelector(b.dataset.proxy); if (real) real.click(); return; }
      if (b.dataset.act === 'upload') { call('mkPubOpen'); return; }
      if (b.dataset.act === 'acct') { e.stopPropagation(); call('bufAcctPopToggle'); return; }
      for (var k = 0; k < ITEMS.length; k++) { if (ITEMS[k].id === b.dataset.id) { ITEMS[k].go(); return; } }
    });
    document.body.appendChild(nav);
    fillPages(nav);
    setTimeout(function () { fillPages(nav); }, 1500);
    setTimeout(function () { fillPages(nav); }, 4000);

    var open = document.createElement('button');
    open.id = 'bwl-open';
    open.type = 'button';
    open.setAttribute('aria-label', en ? 'Open menu' : 'פתיחת התפריט');
    open.title = en ? 'Open menu' : 'פתיחת התפריט';
    open.textContent = '›';
    open.addEventListener('click', function () { setClosed(false); });
    document.body.appendChild(open);

    setClosed(saved());
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build);
  else build();
})();

/* מחשב: במקום שורת הסינונים בדף הבית מוצג חלון חיפוש יפה (עותק של חיפוש השורה העליונה) */
(function () {
  if (window.__bwHSearch) return;
  window.__bwHSearch = true;
  function place() {
    /* תיבת הפרסום המהיר (lv-hero) מוצגת רק בדף הבית, שבו מופיעה שורת הסינונים */
    var hero = document.querySelector('.lv-hero');
    var homeBar = document.querySelector('.home-ctrl-bar');
    document.documentElement.classList.toggle('bwl-nohero', !!hero && !homeBar);
    if (window.innerWidth < 901) return;
    var bar = document.querySelector('.home-ctrl-bar');
    if (!bar || bar.previousElementSibling && bar.previousElementSibling.classList.contains('bwl-hsearch')) return;
    var src = document.querySelector('header.apple-nav .hdr-search');
    if (!src) return;
    var f = src.cloneNode(true);
    f.classList.add('bwl-hsearch');
    f.removeAttribute('id');
    f.querySelectorAll('[id]').forEach(function (el) { el.removeAttribute('id'); });
    var inp = f.querySelector('input');
    if (inp) inp.value = '';
    f.setAttribute('onsubmit', '');
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var o = document.getElementById('hdr-search-q');
      if (o && inp) o.value = inp.value;
      if (typeof window.hdrSearchGo === 'function') window.hdrSearchGo();
    });
    bar.parentNode.insertBefore(f, bar);
  }
  new MutationObserver(place).observe(document.documentElement, { childList: true, subtree: true });
  place();
})();

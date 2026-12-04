/* תפריט צד שמאלי במחשב: מבנה קצר וקבוע - בית · חיפוש · + מודעה חדשה · הודעות · שמורים · הפרופיל שלי · כלים למוכרים.
   נטען כסקריפט רגיל, מופיע רק בתצוגת מחשב (מעל 900px). אפשר לפתוח ולסגור; המצב נשמר בדפדפן. */
(function () {
  if (window.__bwLnav) return;
  window.__bwLnav = true;

  var call = function (name, arg) { if (typeof window[name] === 'function') window[name](arg); };
  var KEY = 'bwl_closed';

  /* אייקוני קו בסגנון אחיד */
  var PATHS = {
    home: '<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/>',
    plus: '<rect x="3" y="3" width="18" height="18" rx="4"/><path d="M12 8v8M8 12h8"/>',
    msg: '<path d="M21 15a2 2 0 0 1-2 2H8l-5 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
    saved: '<path d="M6 3h12v18l-6-4-6 4z"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 3 2.5 15 0 18M12 3c-2.5 3-2.5 15 0 18"/>',
    access: '<circle cx="12" cy="5" r="2"/><path d="M4 8h16M12 8v6l-3 6M12 14l3 6"/>'
  };
  function svg(name) {
    return '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (PATHS[name] || '') + '</svg>';
  }

  function langNow() {
    try { return (localStorage.getItem('user_language_chosen') === '1' && localStorage.getItem('user_language') === 'he') ? 'he' : 'en'; } catch (e) { return 'en'; }
  }
  function saved() { try { return localStorage.getItem(KEY) === '1'; } catch (e) { return false; } }
  function save(v) { try { localStorage.setItem(KEY, v ? '1' : '0'); } catch (e) {} }
  function setClosed(v) {
    document.documentElement.classList.toggle('bwl-closed', !!v);
    save(!!v);
    var t = document.querySelector('#bw-lnav .bwl-toggle');
    if (t) { t.textContent = v ? '›' : '‹'; t.setAttribute('aria-label', v ? 'פתיחת התפריט' : 'סגירת התפריט'); t.title = t.getAttribute('aria-label'); }
  }

  /* מוצא כפתור ניווט קיים לפי שם (הכפתורים המקוריים נשארים בדף ונלחצים דרכם) */
  function navBtn(labels) {
    var all = document.querySelectorAll('.hdr-desk-nav button, .lib-desk-nav button');
    for (var i = 0; i < all.length; i++) {
      var t = (all[i].textContent || '').trim();
      if (labels.indexOf(t) !== -1) return all[i];
    }
    return null;
  }
  function clickNav(labels) { var b = navBtn(labels); if (b) b.click(); }

  /* המבנה החדש: 7 פריטים בלבד */
  var ITEMS = [
    { id: 'new', ic: 'plus', he: '+ מודעה חדשה', go: function () { call('mkPubOpen'); } },
    { id: 'home', ic: 'home', he: 'בית', go: function () { call('navigateToPage', 'page-home-feed'); } },
    { id: 'search', ic: 'search', he: 'חיפוש', go: function () { call('openSiteSearch'); } },
    { id: 'msg', ic: 'msg', he: 'הודעות', go: function () { call('openMessages'); } },
    { id: 'saved', ic: 'saved', he: 'שמורים', go: function () { call('openFavoritesPage'); } },
    { id: 'me', ic: 'user', he: 'הפרופיל שלי', go: function () { clickNav(['Personal']); } },
    { id: 'tools', ic: 'gear', he: 'כלים למוכרים', go: function () { clickNav(['Inventory & Store', 'Factories & 3D', 'Distributors & Couriers']); } }
  ];

  function build() {
    if (document.getElementById('bw-lnav') || !document.body) return;
    var nav = document.createElement('nav');
    nav.id = 'bw-lnav';
    nav.setAttribute('aria-label', 'תפריט ראשי');
    var html = '<button type="button" class="bwl-brand" data-act="home" aria-label="לדף הבית" title="דף הבית" style="cursor:pointer;background:transparent;border:0;padding:0;font:inherit;color:inherit;text-align:inherit;"><img class="bwl-logo" src="./logo.png?v=3" alt="" width="28" height="28"><span>רעיונות למוצרים</span></button>';
    ITEMS.forEach(function (i) {
      var cls = i.id === 'new' ? 'bwl-row bwl-new' : 'bwl-row';
      html += '<button type="button" class="' + cls + '" data-id="' + i.id + '"><span class="bwl-ic">' + svg(i.ic) + '</span><span>' + i.he + '</span></button>';
    });
    var silhouette = '<svg viewBox="0 0 40 40" width="28" height="28" aria-hidden="true"><rect width="40" height="40" rx="10" fill="#b8c2ff"/><circle cx="20" cy="15" r="6.5" fill="#1e2a6b"/><path d="M8 36c1.5-7 6.5-10 12-10s10.5 3 12 10z" fill="#1e2a6b"/></svg>';
    var curLang = langNow();
    html += '<button type="button" class="bwl-row bwl-lang" data-act="lang" aria-label="שינוי שפה"><span class="bwl-ic">' + svg('globe') + '</span><span>' + (curLang === 'en' ? 'English' : 'עברית') + '</span></button>';
    html += '<div class="bwl-acct-row">' +
      '<button type="button" class="bwl-row bwl-acct" data-act="acct" aria-label="חשבון"><span class="bwl-av">' + silhouette + '</span><span class="bwl-who"><b>הארגון שלי</b><small>תוכנית חינמית</small></span></button>' +
      '<button type="button" class="bwl-toggle" data-act="close" aria-label="סגירת התפריט" title="סגירת התפריט">‹</button></div>';
    nav.innerHTML = html;
    nav.addEventListener('click', function (e) {
      var b = e.target.closest('button');
      if (!b) return;
      if (b.dataset.act === 'home') { if (typeof window.goToHomePage === 'function') window.goToHomePage(); else call('navigateToPage', 'page-home-feed'); return; }
      if (b.dataset.act === 'lang') { var nl = langNow() === 'en' ? 'he' : 'en'; try { localStorage.setItem('user_language', nl); localStorage.setItem('user_language_chosen', '1'); } catch (err) {} location.reload(); return; }
      if (b.dataset.act === 'close') { setClosed(!document.documentElement.classList.contains('bwl-closed')); return; }
      if (b.dataset.act === 'acct') { e.stopPropagation(); call('bufAcctPopToggle'); return; }
      for (var k = 0; k < ITEMS.length; k++) { if (ITEMS[k].id === b.dataset.id) { ITEMS[k].go(); return; } }
    });
    document.body.appendChild(nav);

    var open = document.createElement('button');
    open.id = 'bwl-open';
    open.type = 'button';
    open.setAttribute('aria-label', 'פתיחת התפריט');
    open.title = 'פתיחת התפריט';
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
    var bar = document.querySelector('#mainContent .lv-hero') || document.querySelector('#mainContent .home-ctrl-bar') || document.querySelector('.home-ctrl-bar');
    if (!bar || document.querySelector('#mainContent .bwl-hsearch') || (bar.previousElementSibling && bar.previousElementSibling.classList.contains('bwl-hsearch'))) return;
    var src = document.querySelector('header.apple-nav .hdr-search');
    if (!src) return;
    var f = src.cloneNode(true);
    f.classList.add('bwl-hsearch');
    f.removeAttribute('id');
    f.querySelectorAll('[id]').forEach(function (el) { el.removeAttribute('id'); });
    var inp = f.querySelector('input');
    if (inp) inp.value = '';
    f.setAttribute('onsubmit', '');
    /* מקלידים כאן - מיד נפתחות תוצאות החיפוש */
    if (inp) inp.addEventListener('input', function () {
      var v = inp.value;
      var o = document.getElementById('hdr-search-q');
      if (o) o.value = v;
      var bar2 = document.getElementById('site-search');
      if ((!bar2 || getComputedStyle(bar2).display === 'none') && typeof window.openSiteSearch === 'function') window.openSiteSearch();
      if (typeof window.siteSearchInput === 'function') window.siteSearchInput(v);
    });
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

/* מחשב: הפרסום המהיר דורש תמונה. בלי תמונה - הודעה, ו-Enter לא שולח לצ'אט אלא לפרסום */
(function () {
  if (window.__bwQuickGuard) return;
  window.__bwQuickGuard = true;
  function isDesk() { return window.innerWidth >= 901 && !!document.querySelector('.lv-q-row'); }
  function filesCount() { var f = document.getElementById('lv-q-img'); return f && f.files ? f.files.length : 0; }
  function needPhoto() {
    if (filesCount()) return false;
    var msg = document.getElementById('bwl-q-err');
    if (!msg) { msg = document.createElement('div'); msg.id = 'bwl-q-err'; msg.className = 'bwl-q-err'; var row = document.querySelector('.lv-q-row'); if (row) row.parentNode.insertBefore(msg, row.nextSibling); }
    msg.textContent = 'Add at least one photo to post (up to 4)';
    return true;
  }
  document.addEventListener('submit', function (e) {
    var f = e.target;
    if (!f || !f.classList || !f.classList.contains('lv-ask') || !isDesk()) return;
    e.preventDefault(); e.stopImmediatePropagation();
    if (needPhoto()) return;
    if (typeof window.lvQuickPost === 'function') window.lvQuickPost();
  }, true);
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('.lv-q-send');
    if (!b || !isDesk()) return;
    if (needPhoto()) { e.preventDefault(); e.stopImmediatePropagation(); }
  }, true);
})();
